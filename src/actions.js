
const {t} = require("./i18n");
const {hostRequire} = require("./host");
const {openTab} = hostRequire();
const {
    trimSlashes,
    joinHPath,
    sanitizeTitle,
    toast,
} = require("./utils");
const {
    defaultActionCapture,
    defaultActionTemplate,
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

async function runActionWithContext(action, ctx, stack) {
    if (!action || action.enabled === false) {
        return null;
    }
    // stack 为空表示顶层入口；嵌套 executeMacro 传入非空 nextChain，共享同一轮作用域
    if (!stack || !stack.length) {
        resetExecutionScope(ctx);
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
    const id = step.actionId;
    const source = Array.isArray(actions) ? actions : ((getApp() && getApp().settings && getApp().settings.actions) || []);
    return source.find((item) => item.id === id) || null;
}

async function runActionInternal(action, ctx, stack) {
    if (!action) {
        return null;
    }
    if (action.type === "capture") {
        return executeCapture(action, ctx);
    }
    if (action.type === "template") {
        return executeTemplate(action, ctx);
    }

    if (action.type === "macro") {
        return executeMacro(action, ctx, stack);
    }
    if (action.type === "multi") {
        throw new Error(t("unsupportedNestedChooseAction"));
    }
    return null;
}

async function runAction(action) {
    if (!action) {
        return;
    }
    if (action.type === "multi") {
        const multi = action.multi || {};
        const children = (multi.children || [])
            .map((id) => getApp().settings.actions.find((item) => item.id === id))
            .filter((item) => item && item.enabled !== false && item.type !== "multi");
        if (!children.length) {
            toast(t("emptyChooseAction"), "error");
            return;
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
                return;
            }
            const outcome = await executeMultiSelection(selected, ctx, {
                stopOnError: multi.stopOnError !== false,
            });
            getApp().markRecent(action.id);
            if (multiple && outcome.errors.length) {
                toast(t("actionsRunWithFailures", {count: outcome.results.length, failed: outcome.errors.length}), "error", 6000);
            } else if (getApp().settings.notifyOnRun !== false) {
                if (multiple) {
                    toast(t("actionsRun", {count: outcome.results.length}));
                } else if (outcome.lastResult && outcome.lastResult.message) {
                    toast(outcome.lastResult.message);
                }
            }
        } catch (e) {
            if (e && e.cancelled) {
                return;
            }
            console.error("[quickadd] multi action failed", e);
            const prefix = e && e.actionName ? "「" + e.actionName + "」执行失败：" : "";
            toast(prefix + ((e && e.message) || String(e)), "error", 6000);
        }
        return;
    }
    try {
        const ctx = await buildContext(action);
        const result = await runActionWithContext(action, ctx, []);
        getApp().markRecent(action.id);
        if (getApp().settings.notifyOnRun !== false && result && result.message) {
            toast(result.message);
        }
    } catch (e) {
        if (e && e.cancelled) {
            return;
        }
        console.error("[quickadd] run failed", e);
        toast((e && e.message) || String(e), "error", 6000);
    }
}

function runActionById(id) {
    const action = getApp() && getApp().settings.actions.find((item) => item.id === id);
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
    const action = app.settings.actions.find((item) => item.id === id && item.enabled !== false);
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

/* ------------------------------------------------------------------ */

module.exports = {
    configureActions,
    normalizeTags,
    openDocument,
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
};
