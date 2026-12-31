
const {t} = require("./i18n");
const {beginTiming, observeWindow} = require("./window-diagnostics");
const {hostRequire} = require("./host");
const {openTab} = hostRequire();
const {
    trimSlashes,
    joinHPath,
    sanitizeTitle,
    toast,
    delay,
} = require("./utils");
const {
    defaultActionCapture,
    defaultActionTemplate,
    defaultActionPlugin,
    normalizeAction,
} = require("./settings");
const {
    collectInputs,
    collectInputsFromAction,
    renderVars,
    renderGoLite,
    stripIalIds,
} = require("./vars");
const {
    postOk,
    getIDsByHPath,
    createDoc,
    createUntitledDoc,
    renderKernelTemplate,
} = require("./api");
const {
    buildContext,
    pickNotebookId,
    resolveTargetDoc,
    insertMarkdown,
} = require("./context");

let getApp = () => null;
let ui = null;

function configureActions(options) {
    const config = options || {};
    getApp = typeof config.getApp === "function" ? config.getApp : () => null;
    ui = config.ui || ui;
}

function normalizeTags(input) {
    const text = String(input || "").trim();
    if (!text) {
        return "";
    }
    if (/#/.test(text)) {
        return text;
    }
    return text.split(/[,，\s]+/).filter(Boolean).map((tag) => "#" + tag.replace(/^#+|#+$/g, "") + "#").join(" ");
}

function openDocument(id, ctx) {
    try {
        openTab({app: getApp() && getApp().app ? getApp().app : window.siyuan.ws.app, doc: {id: id, action: ["cb-get-all"]}});
    } catch (e) {
        console.error("[quickadd] openTab failed", e);
    }
    void ctx;
}

/* 与全局一致的新窗口打开：非桌面端或缺少 openWindow 时退回 openTab；带新窗口卡死自动恢复守护 */
function openDocumentWindow(id, timing) {
    if (!id) {
        return false;
    }
    timing?.mark("actionDoneMs");
    let beforeIds = null;
    try {
        const desktopRequire = typeof window !== "undefined" && window.require;
        const remote = desktopRequire && desktopRequire("@electron/remote");
        if (remote && remote.BrowserWindow) {
            beforeIds = new Set(remote.BrowserWindow.getAllWindows().map((w) => w.id));
        }
    } catch (e) {
        beforeIds = null;
    }
    timing?.mark("openMs");
    let usedWindow = false;
    try {
        const hostOpenWindow = hostRequire().openWindow;
        if (typeof hostOpenWindow === "function") {
            hostOpenWindow({doc: {id: id}});
            usedWindow = true;
        }
    } catch (e) {
        console.error("[quickadd] openWindow failed", e);
    }
    if (!usedWindow) {
        console.warn("[quickadd] openWindow unavailable, fallback to openTab");
        timing?.status("tab-fallback");
        openDocument(id);
        return false;
    }
    if (beforeIds) {
        watchDetachedWindow(beforeIds, id, timing);
    } else {
        timing?.status("unobservable");
    }
    return true;
}

/* 守护由 QuickAdd 打开的新窗口：12 秒内编辑器未就绪时，清坏缓存并无缓存重载一次（只处理、可恢复） */
function watchDetachedWindow(beforeIds, docId, timing) {
    const desktopRequire = typeof window !== "undefined" && window.require;
    let remote = null;
    try {
        remote = desktopRequire && desktopRequire("@electron/remote");
    } catch (e) {
        return;
    }
    if (!remote || !remote.BrowserWindow) return;
    const findNewWindow = () => {
        try {
            return remote.BrowserWindow.getAllWindows().find((w) =>
                !beforeIds.has(w.id) && !w.isDestroyed() && /window\.html/i.test(w.webContents.getURL() || ""));
        } catch (e) {
            return null;
        }
    };
    let attempts = 0;
    const pollFind = setInterval(() => {
        const win = findNewWindow();
        attempts++;
        if (!win && attempts < 16) return; // 最多等 8 秒窗口出现
        clearInterval(pollFind);
        if (win) {
            if (timing) observeWindow(win, docId, timing, WINDOW_PROBE_SCRIPT);
            runWindowHealthCheck(win, false, docId, timing);
        } else {
            timing?.status("window-not-found");
        }
    }, 500);
}

/* 探针：读取页面内状态与当前文档根块 ID（读不到时 docId 为空串，不参与误伤判断） */
const WINDOW_PROBE_SCRIPT = "(() => {" +
    " const el = document.querySelector('.protyle:not(.fn__none) .protyle-wysiwyg') || document.querySelector('.protyle-wysiwyg');" +
    " return {" +
    " pageLoaded: document.readyState === 'complete'," +
    " visibleEditor: !!(el && el.isContentEditable && el.getClientRects().length)," +
    " hasLoading: !!document.getElementById('loading')," +
    " ready: !!(window.siyuan && window.siyuan.isReady)," +
    " editor: !!document.querySelector('.protyle-wysiwyg')," +
    " docId: (el && el.getAttribute('data-node-id')) || ''" +
    " }; })()";

function runWindowHealthCheck(win, isRetry, docId, timing) {
    setTimeout(async () => {
        try {
            if (!win || win.isDestroyed()) return;
            const wc = win.webContents;
            if (!wc || wc.isDestroyed()) return;
            // 读取页面内状态；若渲染进程卡死或仍在 loading 遮罩/无文档编辑器，视为异常
            let healthy = false;
            let finished = false;
            let probedDocId = "";
            const timeout = new Promise((resolve) => setTimeout(() => { finished = true; resolve(false); }, 2500));
            const probe = (async () => {
                if (!wc || wc.isDestroyed() || finished) return false;
                try {
                    const state = await wc.executeJavaScript(WINDOW_PROBE_SCRIPT, true);
                    if (state) {
                        healthy = state.editor || (state.ready && !state.hasLoading);
                        probedDocId = String(state.docId || "");
                    }
                } catch (e) {
                    healthy = false;
                }
            })();
            await Promise.race([probe, timeout]);
            if (win.isDestroyed() || healthy) return;
            // 窗口里显示的已是另一篇文档（并发打开的其他窗口）：不介入，避免清缓存重载误伤
            if (docId && probedDocId && probedDocId !== String(docId)) {
                return;
            }
            if (!isRetry) {
                console.warn("[quickadd] detached window did not become ready in 12s; clearing session cache and reloading");
                try {
                    if (wc.session && typeof wc.session.clearCache === "function") {
                        await wc.session.clearCache();
                    }
                } catch (e) { /* ignore */ }
                if (win.isDestroyed() || !wc || wc.isDestroyed()) return;
                timing?.mark("reloadMs");
                try { wc.reloadIgnoringCache(); } catch (e) { /* ignore */ }
                toast(t("detachedWindowRecovering"), "info", 6000);
                runWindowHealthCheck(win, true, docId);
            } else {
                toast(t("detachedWindowStillStuck"), "error", 8000);
            }
        } catch (e) { /* ignore */ }
    }, 12000);
}

function listAllActions(app) {
    const current = app || getApp();
    const own = (current && current.settings && Array.isArray(current.settings.actions))
        ? current.settings.actions : [];
    const external = current && typeof current.getVisibleExternalActions === "function"
        ? current.getVisibleExternalActions() : [];
    return own.concat(external.filter((item) => !item._ext || !item._ext.hidden));
}

function findActionById(id, options) {
    const app = getApp();
    const own = (app && app.settings && Array.isArray(app.settings.actions)) ? app.settings.actions : [];
    const wanted = String(id || "");
    let found = own.find((item) => item.id === wanted);
    if (!found && app && app.externalActions instanceof Map) {
        found = app.externalActions.get(wanted);
    }
    const opts = options || {};
    if (found && opts.enabledOnly && found.enabled === false) {
        return null;
    }
    return found || null;
}

/* 顶层单次执行开始时重置本轮作用域记录，避免跨执行残留旧的 planId/reviewId。
 * 注意：保留预置的 lastCreatedId 等字段，以免外部预置“最近文档”后单独执行 capture 报错。 */
function resetExecutionScope(ctx) {
    if (!ctx) {
        return;
    }
    ctx.createdMap = {};
    ctx.planId = "";
    ctx.reviewId = "";
    ctx.firstCreatedId = "";
}

/* reveal / openAfter 仅控制是否调用 openTab 打开标签页，不影响上下文状态更新：
 * 宏内的“当前文档上下文”始终指向最近处理的文档（含 onExists 复用的已有文档）。
 * options.created === false 表示复用已有文档：不占用 firstCreatedId/lastCreatedId/planId/reviewId 新建槽位，
 * 但显式配置了 as 时仍写入 createdMap[as]，便于后续步骤引用该目标。 */
function rememberActionDocument(ctx, target, reveal, options) {
    if (!ctx || !target || !target.id) {
        return;
    }
    void reveal;
    const opts = options || {};
    const isCreated = opts.created !== false;
    const alias = String(opts.as || "").trim();
    if (isCreated) {
        ctx.firstCreatedId = ctx.firstCreatedId || target.id;
        // 显式配置了 as 的步骤只写 createdMap[alias]，不占隐式 planId/reviewId 位置猜测槽位
        if (!alias) {
            if (!ctx.planId) {
                ctx.planId = target.id;
            } else if (!ctx.reviewId && target.id !== ctx.planId) {
                ctx.reviewId = target.id;
            }
        }
        ctx.lastCreatedId = target.id;
        ctx.lastCreatedTitle = target.title || "";
        ctx.lastCreatedPath = target.path || "";
        ctx.lastCreatedNotebook = target.notebook || "";
    }
    ctx.createdMap = ctx.createdMap || {};
    if (alias) {
        ctx.createdMap[alias] = target.id;
    }
    ctx.currentDocId = target.id;
    ctx.docId = target.id;
    ctx.docTitle = target.title || "";
    ctx.title = ctx.docTitle;
    ctx.docPath = target.path || ctx.docPath || "";
    ctx.notebookId = target.notebook || ctx.notebookId;
}

async function executeCapture(action, ctx) {
    const capture = action.capture || defaultActionCapture();
    let markdown = renderVars(capture.content, ctx);
    if (capture.target === "cursor") {
        const docId = await insertMarkdown(null, "cursor", markdown, ctx);
        return {docId: docId, message: t("insertedAtCursor")};
    }
    const target = await resolveTargetDoc(capture, ctx);
    let position = capture.position || "append";
    if (["after-block", "child-block"].includes(position)
        && (target.id !== ctx.docId || capture.target === "macro-created")) {
        position = "append";
    }
    await insertMarkdown(target, position, markdown, ctx);
    if (capture.openAfter && !ctx.suppressOpen) {
        openDocument(target.id, ctx);
    }
    return {docId: target.id, message: t("capturedAt", {name: target.title || target.id})};
}

async function readWorkspaceFile(relPath) {
    const clean = "/" + trimSlashes(relPath);
    const token = (window.siyuan && window.siyuan.config && window.siyuan.config.api && window.siyuan.config.api.token) || "";
    const response = await fetch("/api/file/getFile", {
        method: "POST",
        headers: {"Content-Type": "application/json", "Authorization": "Token " + token},
        body: JSON.stringify({path: clean}),
    });
    if (!response.ok) {
        throw new Error(t("templateReadFailed", {status: response.status}));
    }
    return await response.text();
}

function parentFolderOf(hpath) {
    const value = String(hpath || "");
    const index = value.lastIndexOf("/");
    if (index <= 0) {
        return "/";
    }
    return value.slice(0, index);
}

async function prepareTemplateFolderChoice(action, ctx) {
    if (ctx && ctx.templateFolderChoices && ctx.templateFolderChoices[action.id]) {
        return true;
    }
    const tpl = action.template || defaultActionTemplate();
    const location = tpl.location || "notebook";
    if (location !== "notebook" && location !== "runtime") {
        return true;
    }
    if (location === "notebook" && !tpl.chooseFolder) {
        return true;
    }
    const folderInputs = collectInputs(tpl.folder, []);
    if (folderInputs.length) {
        const folderVars = await ui.askInputs(folderInputs, action.name);
        if (folderVars === null) {
            return false;
        }
        ctx.vars = Object.assign({}, ctx.vars || {}, folderVars);
    }
    const basePath = tpl.folder ? renderVars(tpl.folder, ctx) : "/";
    if (location === "runtime") {
        const pickedLocation = await ui.pickLocation({
            notebook: tpl.notebook || ctx.notebookId || "",
            basePath: basePath,
            title: t("chooseLocation"),
        });
        if (pickedLocation == null) {
            return false;
        }
        ctx.templateFolderChoices = ctx.templateFolderChoices || {};
        ctx.templateFolderChoices[action.id] = pickedLocation;
        return true;
    }
    const notebook = tpl.notebook || await pickNotebookId(ctx);
    const picked = await ui.pickFolder({
        notebook: notebook,
        basePath: basePath,
        title: t("chooseFolder"),
    });
    if (picked == null) {
        return false;
    }
    ctx.templateFolderChoices = ctx.templateFolderChoices || {};
    ctx.templateFolderChoices[action.id] = {notebook: notebook, folder: picked};
    return true;
}

async function resolveTemplateLocation(tpl, ctx, action) {
    const location = tpl.location || "notebook";
    if (location === "current-folder") {
        if (!ctx.docId) {
            throw new Error(t("openDocumentOrSetLocation"));
        }
        return {notebook: ctx.notebookId, folder: ctx.docPath ? parentFolderOf(ctx.docPath) : "/", label: t("currentDocumentFolder")};
    }
    if (location === "current-doc") {
        if (!ctx.docId) {
            throw new Error(t("openDocumentOrSetLocation"));
        }
        return {notebook: ctx.notebookId, folder: ctx.docPath || "/", label: t("underCurrentDocument")};
    }
    if (location === "current-notebook") {
        if (!ctx.notebookId) {
            throw new Error(t("openDocumentOrSetLocation"));
        }
        return {notebook: ctx.notebookId, folder: "/", label: t("currentNotebookRoot")};
    }
    const pickedChoice = action && ctx.templateFolderChoices && ctx.templateFolderChoices[action.id];
    if (pickedChoice) {
        return {notebook: pickedChoice.notebook, folder: pickedChoice.folder, label: t("runtimeLocation")};
    }
    if (location === "runtime") {
        const notebook = tpl.notebook || ctx.notebookId || "";
        const folder = tpl.folder ? renderVars(tpl.folder, ctx) : "/";
        const pickedLocation = await ui.pickLocation({
            notebook: notebook,
            basePath: folder,
            title: t("chooseLocation"),
        });
        if (pickedLocation == null) {
            const error = new Error(t("locationCanceled"));
            error.cancelled = true;
            throw error;
        }
        return {
            notebook: pickedLocation.notebook,
            folder: pickedLocation.folder,
            label: t("runtimeLocation"),
        };
    }
    const notebook = tpl.notebook || await pickNotebookId(ctx);
    const folder = tpl.folder ? renderVars(tpl.folder, ctx) : "/";
    if (tpl.chooseFolder) {
        const picked = await ui.pickFolder({
            notebook: notebook,
            basePath: folder,
            title: t("chooseFolder"),
        });
        if (picked == null) {
            const error = new Error(t("pathCanceled"));
            error.cancelled = true;
            throw error;
        }
        return {notebook: notebook, folder: picked, label: t("runtimeLocation")};
    }
    return {notebook: notebook, folder: folder, label: t("specifiedPath")};
}

async function executeTemplate(action, ctx) {
    const tpl = action.template || defaultActionTemplate();
    const target = await resolveTemplateLocation(tpl, ctx, action);
    const notebook = target.notebook;
    if (!notebook) {
        throw new Error(t("notebookRequired"));
    }
    const folder = target.folder || "/";
    // 标题先替换 QuickAdd 变量，再渲染思源模板语法（{{now | date "..."}}），最后 sanitizeTitle，
    // 避免引号/竖线在 renderGoLite 之前被转成全角。标题中的 {{title}} 指运行时上下文标题。
    const title = sanitizeTitle(renderGoLite(renderVars(tpl.title == null ? "" : tpl.title, ctx), ctx));
    const untitled = !title;
    const hpath = untitled ? folder : joinHPath(folder, title);
    const alias = String(tpl.as || "").trim();
    const shouldOpen = tpl.openAfter !== false && !ctx.suppressOpen;
    if (!untitled) {
        const existing = await getIDsByHPath(notebook, hpath);
        if (existing.length && tpl.onExists !== "duplicate") {
            rememberActionDocument(ctx, {
                id: existing[0],
                title: title,
                path: hpath,
                notebook: notebook,
            }, shouldOpen, {created: false, as: alias});
            if (shouldOpen) {
                openDocument(existing[0], ctx);
            }
            return {docId: existing[0], message: t("openedExisting")};
        }
    }
    // 两步创建：先建空文档拿到自身 ID/真实标题/路径，再渲染正文并 appendBlock，
    // 确保正文中的 {{docid}} / {{.id}} / {{title}} 指本篇文档自身而非旧上下文。
    const source = tpl.source === "file" ? "file" : "inline";
    let createdId = "";
    let createdInfo = null;
    if (source === "file" && !String(tpl.file || "").trim()) {
        throw new Error(t("templateFileRequired"));
    }
    try {
        if (untitled) {
            createdInfo = await createUntitledDoc(notebook, folder, "");
            createdId = createdInfo.id;
        } else {
            createdId = await createDoc(notebook, hpath, "", {allowDuplicate: tpl.onExists === "duplicate"});
        }
        if (!createdId) {
            throw new Error(t("documentCreationFailed"));
        }
        const kernelLang = (typeof window !== "undefined" && window.siyuan && window.siyuan.languages
            && window.siyuan.languages._kernel) || {};
        const finalTitle = untitled
            ? ((createdInfo && createdInfo.title) || kernelLang[16] || "Untitled")
            : title;
        const finalPath = untitled
            ? ((createdInfo && createdInfo.path) || joinHPath(folder, finalTitle))
            : hpath;
        const childCtx = Object.assign({}, ctx, {
            id: createdId,
            docId: createdId,
            docTitle: finalTitle,
            title: finalTitle,
            docPath: finalPath,
            notebookId: notebook,
        });
        if (source === "file") {
            const file = String(tpl.file || "").trim();
            const dataDir = window.siyuan.config.system.dataDir;
            const absPath = dataDir.replace(/[\\/]+$/, "") + "/templates/" + trimSlashes(file);
            let raw = "";
            try {
                raw = await readWorkspaceFile("/data/templates/" + trimSlashes(file));
            } catch (e) {
                raw = "";
            }
            const prepared = raw ? renderGoLite(renderVars(raw, childCtx), childCtx) : "";
            let content = "";
            let isDom = true;
            try {
                content = await renderKernelTemplate(absPath, createdId, prepared || undefined);
            } catch (e) {
                if (!prepared) {
                    throw e;
                }
                content = stripIalIds(prepared);
                isDom = false;
            }
            if (content && String(content).trim()) {
                await postOk("/api/block/appendBlock", {dataType: isDom ? "dom" : "markdown", data: content, parentID: createdId});
            }
        } else {
            const markdown = renderGoLite(renderVars(tpl.content || "", childCtx), childCtx);
            if (markdown && String(markdown).trim()) {
                await postOk("/api/block/appendBlock", {dataType: "markdown", data: markdown, parentID: createdId});
            }
        }
        const tags = normalizeTags(renderVars(tpl.tags || "", childCtx));
        if (tags) {
            try {
                await postOk("/api/attr/setBlockAttrs", {id: createdId, attrs: {tags: tags}});
            } catch (e) { /* ignore */ }
        }
        rememberActionDocument(ctx, {
            id: createdId,
            title: finalTitle,
            path: finalPath,
            notebook: notebook,
        }, shouldOpen, {created: true, as: alias});
        if (shouldOpen) {
            openDocument(createdId, ctx);
        }
        return {docId: createdId, message: t("createdDocument", {name: finalTitle})};
    } catch (e) {
        if (createdId) {
            try {
                await postOk("/api/filetree/removeDocByID", {id: createdId});
            } catch (ignore) { /* ignore */ }
        }
        throw e;
    }
}

function cancelledActionError() {
    const error = new Error(t("canceled"));
    error.cancelled = true;
    return error;
}

async function prepareActionInputs(action, ctx) {
    const vars = Object.assign({}, ctx.vars || {});
    const inputs = collectInputsFromAction(action)
        .filter((item) => !Object.prototype.hasOwnProperty.call(vars, item.key));
    if (!inputs.length) {
        ctx.vars = vars;
        return true;
    }
    const result = await ui.askInputs(inputs, action.name);
    if (result === null) {
        return false;
    }
    ctx.vars = Object.assign({}, vars, result);
    return true;
}

/* ------------------------------------------------------------------ */
/* 选择动作：统一单项执行入口                                          */
/* 宏和“多选执行”都复用这里，确保同一个上下文可以连续传递             */
/* ------------------------------------------------------------------ */

async function runActionWithContext(action, ctx, stack, options) {
    if (!action) {
        return null;
    }
    // options.force 仅由外部 API 顶层入口传入（默认 false），用于越过 disabled 拦截；宏/多选子步骤调用点不传
    if (action.enabled === false && !(options && options.force === true)) {
        return null;
    }
    // stack 为空表示顶层入口；嵌套 executeMacro 传入非空 nextChain，共享同一轮作用域
    if (!stack || !stack.length) {
        resetExecutionScope(ctx);
    }
    if (action._ext && typeof action._ext.run === "function") {
        if (Array.isArray(action.inputs) && action.inputs.length) {
            const ready = await prepareActionInputs(action, ctx);
            if (!ready) {
                throw cancelledActionError();
            }
        }
        return runActionInternal(action, ctx, stack || []);
    }
    if (action.type === "multi") {
        throw new Error(t("nestedChooseAction"));
    }
    if (action.type === "template") {
        const ready = await prepareTemplateFolderChoice(action, ctx);
        if (!ready) {
            throw cancelledActionError();
        }
    }
    if (action.type !== "macro") {
        const inputsReady = await prepareActionInputs(action, ctx);
        if (!inputsReady) {
            throw cancelledActionError();
        }
    }
    return runActionInternal(action, ctx, stack || []);
}

/* ------------------------------------------------------------------ */
/* 选择动作：批量执行链                                                */
/* 按 children 配置顺序串行执行；stopOnError=false 时收集失败继续跑    */
/* ------------------------------------------------------------------ */

async function executeMultiSelection(actions, ctx, options) {
    const opts = options || {};
    const stopOnError = opts.stopOnError !== false;
    const queue = (actions || []).filter((action) => action && action.enabled !== false);
    if (!queue.length) {
        throw new Error(t("selectAtLeastOne"));
    }

    const results = [];
    const errors = [];
    for (let index = 0; index < queue.length; index++) {
        const action = queue[index];
        resetExecutionScope(ctx);
        try {
            const result = await runActionWithContext(action, ctx, []);
            results.push({action, result, index});
        } catch (rawError) {
            if (rawError && rawError.cancelled) {
                throw rawError;
            }
            const error = rawError instanceof Error ? rawError : new Error(String(rawError));
            error.actionName = action.name;
            error.completedCount = results.length;
            errors.push({action, error, index});
            if (stopOnError) {
                throw error;
            }
        }
    }
    return {
        results,
        errors,
        lastResult: results.length ? results[results.length - 1].result : null,
    };
}

async function executeMacro(action, ctx, stack) {
    const chain = stack || [];
    if (chain.includes(action.id)) {
        throw new Error(t("macroCycle", {name: action.name}));
    }
    const nextChain = chain.concat(action.id);
    const steps = (action.macro && action.macro.steps) || [];
    if (!steps.length) {
        throw new Error(t("emptyMacro"));
    }
    let last = null;
    for (let i = 0; i < steps.length; i++) {
        const step = steps[i];
        const child = resolveStepAction(step);
        if (!child || child.enabled === false) {
            continue;
        }
        if (child.type === "multi") {
            continue;
        }
        last = await runActionWithContext(child, ctx, nextChain);
    }
    return last || {message: t("macroFinished")};
}

function resolveStepAction(step, actions) {
    if (!step) {
        return null;
    }
    if (step.action && typeof step.action === "object") {
        return normalizeAction(step.action);
    }
    if (Array.isArray(actions)) {
        return actions.find((item) => item.id === step.actionId) || null;
    }
    return findActionById(step.actionId) || null;
}

/* 外部插件动作：支持直接执行注入的运行时动作（run 函数），不走普通表单配置 */
async function runExternalAction(action, ctx) {
    const ext = action._ext || {};
    const result = await ext.run(ctx, action);
    if (result === false) {
        throw new Error(t("actionRunFailed", {name: action.name}));
    }
    return {
        docId: (result && typeof result === "object" && result.docId) || "",
        message: (result && typeof result === "object" && result.message) || t("pluginActionOk"),
    };
}

/* 按 langKey 或全局 ID 匹配插件用 addCommand 注册的标准思源命令并执行 */
function findSiYuanCommand(pluginInstance, actionId) {
    const commands = Array.isArray(pluginInstance && pluginInstance.commands) ? pluginInstance.commands : [];
    const wanted = String(actionId || "").trim();
    const pluginName = String(pluginInstance && pluginInstance.name || "");
    const fullPrefix = "plugin/" + pluginName + "/";
    const encPrefix = "plugin/" + encodeURIComponent(pluginName) + "/";
    return commands.find((cmd) => {
        if (!cmd) return false;
        const langKey = String(cmd.langKey || "");
        return langKey === wanted
            || (fullPrefix + langKey) === wanted
            || (encPrefix + encodeURIComponent(langKey)) === wanted;
    }) || null;
}

async function runSiYuanCommand(command) {
    if (command.enabled && command.enabled() === false) {
        const error = new Error(t("pluginCommandDisabled"));
        error.disabled = true;
        throw error;
    }
    // 与思源命令面板调用行为一致：优先 callback（常规命令回调）；支持 Promise 返回值
    const result = typeof command.callback === "function"
        ? command.callback()
        : (typeof command.editorCallback === "function" ? command.editorCallback(getAppActiveEditorOrNull(), null) : undefined);
    const settled = await Promise.resolve(result);
    return {ok: settled !== false, raw: settled, viaCommand: true};
}

function getAppActiveEditorOrNull() {
    try {
        const host = hostRequire();
        return typeof host.getActiveEditor === "function" ? (host.getActiveEditor(true) || host.getActiveEditor(false) || null) : null;
    } catch (e) {
        return null;
    }
}

async function executePluginAction(action, ctx) {
    const cfg = Object.assign(defaultActionPlugin(), action.plugin || {});
    if (!cfg.name || !cfg.actionId) {
        throw new Error(t("pluginActionIncomplete"));
    }
    const mode = ["auto", "api", "command"].includes(cfg.mode) ? cfg.mode : "auto";
    const host = typeof window !== "undefined" ? window : globalThis;
    const plugins = (host.siyuan && host.siyuan.ws && host.siyuan.ws.app && host.siyuan.ws.app.plugins) || [];
    const target = plugins.find((item) => item && item.name === cfg.name);
    if (!target) {
        throw new Error(t("pluginNotInstalled", {plugin: cfg.name}));
    }
    const vars = {};
    Object.keys(cfg.vars || {}).forEach((key) => {
        vars[key] = typeof cfg.vars[key] === "string" ? renderVars(cfg.vars[key], ctx) : cfg.vars[key];
    });
    try {
        let ok;
        let raw = null;
        let via = "";
        if (mode !== "command" && (typeof target.executeAction === "function" || typeof target.executeCommand === "function")) {
            if (typeof target.executeAction === "function") {
                raw = await target.executeAction(cfg.actionId, vars, {source: "quickadd", vars});
                via = "executeAction";
            } else {
                raw = await target.executeCommand(cfg.actionId, vars, {source: "quickadd", vars});
                via = "executeCommand";
            }
            ok = raw !== false;
        } else if (mode === "api") {
            throw new Error(t("pluginNoExecuteApi", {plugin: cfg.name}));
        }
        if (ok === undefined) {
            // 回退到思源标准命令：按 langKey 查找 plugin.commands 并执行 callback
            const cmd = findSiYuanCommand(target, cfg.actionId);
            if (!cmd) {
                throw new Error(t("pluginNoExecuteApi", {plugin: cfg.name}) + " / " + t("pluginCommandNotFound", {plugin: cfg.name, action: cfg.actionId}));
            }
            const cmdResult = await runSiYuanCommand(cmd);
            ok = cmdResult.ok;
            raw = cmdResult.raw;
            via = "command";
        }
        if (ok === false) {
            const err = new Error(t("pluginActionFailed", {plugin: cfg.name, action: cfg.actionId}));
            err.actionFailed = true;
            throw err;
        }
        return {
            docId: (raw && typeof raw === "object" && raw.docId) || "",
            raw: raw,
            via: via,
            message: (raw && typeof raw === "object" && raw.message) || t("pluginActionOk"),
        };
    } catch (e) {
        if (e && (e.actionFailed || e.disabled || e.cancelled || (e.message && e.message.indexOf(cfg.name) !== -1))) {
            throw e;
        }
        throw new Error(t("pluginActionError", {name: (e && e.message) || String(e)}));
    }
}

async function runActionInternal(action, ctx, stack) {
    if (!action) {
        return null;
    }
    if (action._ext && typeof action._ext.run === "function") {
        return runExternalAction(action, ctx);
    }
    if (action.type === "capture") {
        return executeCapture(action, ctx);
    }
    if (action.type === "template") {
        return executeTemplate(action, ctx);
    }
    if (action.type === "plugin") {
        return executePluginAction(action, ctx);
    }

    if (action.type === "macro") {
        return executeMacro(action, ctx, stack);
    }
    if (action.type === "multi") {
        throw new Error(t("unsupportedNestedChooseAction"));
    }
    return null;
}

function macroWantsToOpen(action, seen) {
    if (!action || seen.has(action.id)) {
        return false;
    }
    seen.add(action.id);
    return ((action.macro && action.macro.steps) || []).some((step) => {
        const child = resolveStepAction(step);
        if (!child || child.type === "multi") {
            return false;
        }
        if (child.type === "macro") {
            return macroWantsToOpen(child, seen);
        }
        return actionWantsToOpen(child);
    });
}

/* 判断动作原本是否会在面板执行时打开文档：开关只把 openTab 换成 openWindow，绝不把 openAfter:false 变成打开 */
function actionWantsToOpen(action) {
    if (!action) {
        return false;
    }
    if (action._ext) {
        return true; // 外部 run 返回了 docId 才表示产生了目标文档
    }
    if (action.type === "template") {
        return (action.template || {}).openAfter !== false;
    }
    if (action.type === "capture") {
        const cap = action.capture || {};
        return cap.openAfter === true && cap.target !== "cursor";
    }
    if (action.type === "macro") {
        return macroWantsToOpen(action, new Set());
    }
    return false;
}

async function openDocumentWindowWhenReady(id, timing) {
    timing?.mark("actionDoneMs");
    if (!id) {
        return false;
    }
    // 等思源 Dialog.destroy 的延迟清理与焦点恢复（约 200ms）完成，避免新窗口和主窗口抢焦点
    try {
        const host = typeof window !== "undefined" ? window : globalThis;
        for (let i = 0; i < 8; i++) {
            const dialogs = (host.siyuan && Array.isArray(host.siyuan.dialogs)) ? host.siyuan.dialogs : [];
            if (!dialogs.length) {
                break;
            }
            await delay(50);
        }
        await delay(220);
    } catch (e) { /* ignore */ }
    // 确认内核能查到该文档块信息再让新窗口加载，避免刚建完立即 openWindow 读到未就绪元数据
    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            const info = await postOk("/api/block/getBlockInfo", {id});
            if (info && info.rootID) {
                break;
            }
        } catch (e) { /* retry */ }
        await delay(120 * (attempt + 1));
    }
    return openDocumentWindow(id, timing);
}

async function openActionResultWindow(action, result, ctx, timing) {
    if (!actionWantsToOpen(action)) {
        return;
    }
    const docId = ctx.firstCreatedId || (result && result.docId) || "";
    if (docId) {
        await openDocumentWindowWhenReady(docId, timing);
    }
}

async function runActionWithOpenPreference(action, presetVars, options) {
    const app = getApp();
    const timing = beginTiming(app?.settings, "focused");
    const useWindow = !!(app && app.settings && app.settings.openInNewWindow === true);
    const ctx = await buildContext(action);
    if (presetVars && typeof presetVars === "object") {
        ctx.vars = Object.assign({}, presetVars);
    }
    const runOptions = options && options.force === true ? {force: true} : undefined;
    if (!useWindow) {
        const result = await runActionWithContext(action, ctx, [], runOptions);
        return {result, ctx, useWindow: false};
    }
    ctx.suppressOpen = true;
    const result = await runActionWithContext(action, ctx, [], runOptions);
    await openActionResultWindow(action, result, ctx, timing);
    return {result, ctx, useWindow: true};
}

/* report（可选）用于向调用方如实回报结果：{cancelled, failed, toasted}
 * cancelled: 用户在面板/输入中途取消；failed: 执行失败；toasted: 内部是否已弹过提示 toast */
async function runAction(action, report) {
    const rep = report || {};
    const mark = (key) => {
        rep[key] = true;
    };
    if (!action) {
        return;
    }
    const app = getApp();
    if (action.type === "multi") {
        const multi = action.multi || {};
        const children = (multi.children || [])
            .map((id) => findActionById(id))
            .filter((item) => item && item.enabled !== false && item.type !== "multi");
        if (!children.length) {
            toast(t("emptyChooseAction"), "error");
            mark("failed");
            mark("toasted");
            return false;
        }
        try {
            const ctx = await buildContext(action);
            const multiple = multi.mode === "many";
            const picked = await ui.openPanel({
                title: action.name,
                actions: children,
                manage: false,
                preserveOrder: true,
                multiple: multiple,
            });
            const selected = multiple ? picked : (picked ? [picked] : []);
            if (!selected || !selected.length) {
                mark("cancelled");
                return false;
            }
            const useWindow = !!(app.settings && app.settings.openInNewWindow === true);
            if (useWindow) {
                ctx.suppressOpen = true;
            }
            const timing = beginTiming(app.settings, "multi");
            const outcome = await executeMultiSelection(selected, ctx, {
                stopOnError: multi.stopOnError !== false,
            });
            if (useWindow) {
                // 在“想打开”的子动作里找第一个产生了 docId 的结果，避免末尾插件命令无 docId 导致窗口丢失
                const openerResult = outcome.results
                    .filter((item) => actionWantsToOpen(item.action))
                    .find((item) => item.result && item.result.docId);
                if (openerResult) {
                    await openDocumentWindowWhenReady(openerResult.result.docId, timing);
                }
            }
            app.markRecent(action.id);
            if (multiple && outcome.errors.length) {
                toast(t("actionsRunWithFailures", {count: outcome.results.length, failed: outcome.errors.length}), "error", 6000);
                mark("failed");
                mark("toasted");
                return false;
            } else if (app.settings.notifyOnRun !== false) {
                if (multiple) {
                    toast(t("actionsRun", {count: outcome.results.length}));
                } else if (outcome.lastResult && outcome.lastResult.message) {
                    toast(outcome.lastResult.message);
                }
            }
            return true;
        } catch (e) {
            if (e && e.cancelled) {
                mark("cancelled");
                return false;
            }
            console.error("[quickadd] multi action failed", e);
            const prefix = e && e.actionName ? "「" + e.actionName + "」执行失败：" : "";
            toast(prefix + ((e && e.message) || String(e)), "error", 6000);
            mark("failed");
            mark("toasted");
            return false;
        }
    }
    try {
        const {result} = await runActionWithOpenPreference(action);
        if (app && app.settings) {
            app.markRecent(action.id);
            if (app.settings.notifyOnRun !== false && result && result.message) {
                toast(result.message);
            }
        }
    } catch (e) {
        if (e && e.cancelled) {
            mark("cancelled");
            return;
        }
        console.error("[quickadd] run failed", e);
        toast((e && e.message) || String(e), "error", 6000);
        mark("failed");
        mark("toasted");
    }
}

function runActionById(id) {
    const action = findActionById(id);
    if (!action) {
        toast(t("missingAction"), "error");
        return;
    }
    return runAction(action);
}

async function runActionByIdForGlobal(id, presetVars, locationChoice) {
    const app = getApp();
    if (!app || !app.settings) {
        return {ok: false, msg: t("globalPanelNotReady")};
    }
    const action = findActionById(id, {enabledOnly: true});
    if (!action) {
        return {ok: false, msg: t("missingAction")};
    }
    try {
        const ctx = await buildContext(action);
        ctx.suppressOpen = true;
        if (presetVars && typeof presetVars === "object") {
            ctx.vars = Object.assign({}, presetVars);
        }
        if (locationChoice && locationChoice.notebook) {
            ctx.templateFolderChoices = Object.assign({}, ctx.templateFolderChoices);
            ctx.templateFolderChoices[action.id] = {
                notebook: locationChoice.notebook,
                folder: locationChoice.folder || "/",
            };
        }
        const result = await runActionWithContext(action, ctx, []);
        app.markRecent(action.id);
        return {ok: true, msg: result && result.message || "", docId: ctx.firstCreatedId || result && result.docId || ""};
    } catch (e) {
        if (e && e.cancelled) {
            return {ok: false, cancelled: true, msg: t("canceled")};
        }
        console.error("[quickadd] global action failed", e);
        return {ok: false, msg: (e && e.message) || String(e)};
    }
}

/* 供外部 API 使用：直接执行非 multi 动作并返回完整执行结果（不弹 toast、不标 recent）
 * options.force=true 时允许执行 enabled:false 的动作（仅顶层一次，不传递给宏/多选子步骤） */
async function runActionDetailed(action, presetVars, options) {
    const {result, ctx} = await runActionWithOpenPreference(action, presetVars, options);
    const docId = ctx.firstCreatedId || (result && result.docId) || "";
    const ok = !!(result || docId);
    return {
        ok,
        docId,
        message: (result && result.message) || "",
        result: result || null,
        actionId: action ? action.id : "",
        error: ok ? "" : (action && action.enabled === false ? t("actionDisabledError", {name: action.name}) : t("actionFailedGeneric")),
    };
}

/* ------------------------------------------------------------------ */

module.exports = {
    configureActions,
    normalizeTags,
    openDocument,
    openDocumentWindow,
    listAllActions,
    findActionById,
    actionWantsToOpen,
    executePluginAction,
    findSiYuanCommand,
    rememberActionDocument,
    executeCapture,
    readWorkspaceFile,
    parentFolderOf,
    prepareTemplateFolderChoice,
    resolveTemplateLocation,
    executeTemplate,
    resetExecutionScope,
    cancelledActionError,
    prepareActionInputs,
    runActionWithContext,
    executeMultiSelection,
    executeMacro,
    resolveStepAction,
    runActionInternal,
    runAction,
    runActionById,
    runActionByIdForGlobal,
    runActionWithOpenPreference,
    runActionDetailed,
    watchDetachedWindow,
    runWindowHealthCheck,
};
