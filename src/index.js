
/*
 * QuickAdd for SiYuan
 * Plugin entry source: compose modules and manage the plugin lifecycle.
 */
const siyuan = require("siyuan");
const {configureHost} = require("./host");
configureHost(siyuan);
const {Plugin, Setting} = siyuan;
const DATA_FILE = "settings.json";
const {configureI18n, t} = require("./i18n");
const diagnostics = require("./window-diagnostics");

const {
    escapeHtml,
    toast,
    formatDate,
    sanitizeTitle,
    joinHPath,
} = require("./utils");
const {
    configureVars,
    collectInputs,
    collectInputsFromAction,
    renderVars,
    renderGoLite,
    goLayoutToJs,
    stripIalIds,
} = require("./vars");
const {
    configureContext,
    buildContext,
    resolveTargetDoc,
} = require("./context");
const {
    configureActions,
    runActionInternal,
    runActionWithContext,
    executeMultiSelection,
    executeCapture,
    executeTemplate,
    executeMacro,
    runAction,
    rememberActionDocument,
    normalizeTags,
    prepareTemplateFolderChoice,
    resolveTemplateLocation,
    runActionByIdForGlobal,
    findActionById,
    listAllActions,
    executePluginAction,
    openDocumentWindow,
    runActionWithOpenPreference,
    runActionDetailed,
} = require("./actions");
const {
    configureUI,
    QuickAddUI,
} = require("./ui");
const {
    defaultSettings,
    normalizeSettings,
    normalizeAction,
} = require("./settings");
const {
    createDoc,
    displayNotebookPath,
    resolveFolderChoicePath,
    listDocPathsUnder,
    listNotebooks,
} = require("./api");
const {
    normalizeHotkey,
    toSiYuanHotkey,
} = require("./hotkeys");

let App = null;
const getApp = () => App;
configureVars({
    resolveStepAction: require("./actions").resolveStepAction,
    getActions: () => (App ? listAllActions(App) : []),
});
configureContext({ui: QuickAddUI});
configureActions({getApp, ui: QuickAddUI});
configureUI({getApp});

const runActionById = require("./actions").runActionById;
const typeBodyHtml = QuickAddUI.typeBodyHtml;
const {openGlobalPanel, isAppWindowFocused} = require("./global-panel");

function isDetachedDocumentWindow() {
    try {
        const loc = globalThis.window && globalThis.window.location;
        if (!loc) return false;
        if (typeof loc.pathname === "string" && loc.pathname.endsWith("/window.html")) return true;
        const doc = globalThis.document;
        return !!(doc && typeof doc.getElementById === "function" && doc.body && doc.body.classList
            && doc.body.classList.contains("body--window") && !doc.getElementById("toolbar"));
    } catch (e) {
        return false;
    }
}

class QuickAddPlugin extends Plugin {
    constructor(options) {
        super(options);
        this.settings = defaultSettings();
        this._commands = new Map();
        // 外部插件注入的动作只存内存（按 owner 分组管理），绝不写入 settings.json
        this.externalActions = new Map();
        this.externalOwners = new Map();
        this._actionChangeListeners = new Set();
        this.apiVersion = 1;
    }

    async onload() {
        App = this;
        this.attachShortcutRestore();
        configureI18n(this.i18n, globalThis.window?.siyuan?.config?.lang);
        const saved = await this.loadData(DATA_FILE);
        this.settings = normalizeSettings(saved);
        if (!saved) {
            await this.saveData(DATA_FILE, this.settings);
        }
        // 独立文档窗口（window.html）无顶栏/命令面板 UI，只保留轻量数据与实例接口，避免重复挂载全局监听
        if (isDetachedDocumentWindow()) {
            console.log("[quickadd] loaded in detached window (minimal mode)", this.settings.actions.length, "actions");
            return;
        }
        this.setupTopBar();
        this.setupSetting();
        this.registerShortcut({
            langKey: "quickadd-open",
            langText: t("openPanel"),
            callback: () => QuickAddUI.openPanel(),
        }, "ctrl+alt+q");
        this.registerShortcut({
            langKey: "quickadd-settings",
            langText: t("openSettings"),
            callback: () => this.openSetting(),
        }, "");
        this.setupGlobalPanel();
        this.refreshCommands();
        this.refreshSlash();
        this.startShortcutRestore();
        console.log("[quickadd] loaded", this.settings.actions.length, "actions");
    }

    onunload() {
        diagnostics.stopDiagnostics();
        this.teardownGlobalPanel();
        this.detachShortcutRestore();
        if (this._shortcutTimer && globalThis.window?.clearInterval) {
            globalThis.window.clearInterval(this._shortcutTimer);
        }
        this._shortcutTimer = null;
        try {
            this.removeTopBar("quickadd");
        } catch (e) { /* ignore */ }
        try {
            this.setting?.close();
        } catch (e) { /* ignore */ }
        this.protyleSlash = [];
        this.externalActions.clear();
        this.externalOwners.clear();
        this._actionChangeListeners.clear();
        App = null;
    }

    setupGlobalPanel() {
        this._globalPanel = null;
        const desktopRequire = globalThis.window && globalThis.window.require;
        try {
            const electron = desktopRequire && desktopRequire("electron");
            const ipcRenderer = electron && electron.ipcRenderer;
            if (ipcRenderer) {
                this._globalPanelRunIpc = (_event, message) => {
                    if (!message || !message.actionId) return;
                    void this.runGlobalAction(
                        String(message.actionId),
                        Number(message.winId) || 0,
                        message.vars && typeof message.vars === "object" ? message.vars : {},
                        message.location && typeof message.location === "object" ? message.location : null,
                    );
                };
                ipcRenderer.on("qa-global-run", this._globalPanelRunIpc);
                this._globalPanelLocationIpc = (_event, message) => {
                    if (!message || !message.actionId) return;
                    void this.replyGlobalLocation(message);
                };
                ipcRenderer.on("qa-global-location", this._globalPanelLocationIpc);
                this._globalPanelIpcRenderer = ipcRenderer;
            }
        } catch (e) {
            console.warn("[quickadd] global panel unavailable", e);
        }
        this.registerShortcut({
            langKey: "quickadd-global-panel",
            langText: t("openGlobalPanel"),
            hotkey: "",
            globalCallback: () => {
                if (isAppWindowFocused()) {
                    void QuickAddUI.openPanel();
                    return;
                }
                if (this._globalPanel && !this._globalPanel.isDestroyed()) {
                    if (this._globalPanel.isMinimized()) {
                        this._globalPanel.restore();
                    }
                    this._globalPanel.show();
                    this._globalPanel.focus();
                    return;
                }
                const panel = openGlobalPanel(
                    () => listAllActions(this),
                    () => QuickAddUI.openPanel(),
                );
                this._globalPanel = panel;
                if (panel) {
                    const panelId = panel.id;
                    panel.once("closed", () => {
                        try {
                            if (this._globalPanel && this._globalPanel.id === panelId) {
                                this._globalPanel = null;
                            }
                        } catch (e) {
                            this._globalPanel = null;
                        }
                    });
                }
            },
        }, "");
    }

    teardownGlobalPanel() {
        if (this._globalPanelIpcRenderer && this._globalPanelRunIpc) {
            this._globalPanelIpcRenderer.removeListener("qa-global-run", this._globalPanelRunIpc);
        }
        if (this._globalPanelIpcRenderer && this._globalPanelLocationIpc) {
            this._globalPanelIpcRenderer.removeListener("qa-global-location", this._globalPanelLocationIpc);
        }
        this._globalPanelIpcRenderer = null;
        this._globalPanelRunIpc = null;
        this._globalPanelLocationIpc = null;
        try {
            if (this._globalPanel && !this._globalPanel.isDestroyed()) this._globalPanel.close();
        } catch (e) { /* ignore */ }
        this._globalPanel = null;
    }

    sendToPanel(panelId, channel, payload) {
        if (!panelId) return;
        try {
            const desktopRequire = globalThis.window && globalThis.window.require;
            const remote = desktopRequire && desktopRequire("@electron/remote");
            if (!remote || !remote.BrowserWindow) return;
            const panel = remote.BrowserWindow.getAllWindows().find((item) => item.id === panelId);
            if (panel && !panel.isDestroyed()) {
                panel.webContents.send(channel, Object.assign({}, payload || {}, {winId: panelId}));
            }
        } catch (e) {
            console.warn("[quickadd] global panel message unavailable", e);
        }
    }

    replyGlobalResult(panelId, result) {
        this.sendToPanel(panelId, "qa-global-result", result);
    }

    async replyGlobalLocation(message) {
        const panelId = Number(message.winId) || 0;
        const requestId = message.requestId;
        try {
            const action = findActionById(String(message.actionId));
            if (!action) throw new Error(t("missingAction"));
            const notebooks = await listNotebooks();
            if (!notebooks.length) throw new Error(t("noNotebooks"));
            const wanted = String(message.notebook || (action.template && action.template.notebook) || "");
            const notebook = notebooks.find((item) => item.id === wanted) || notebooks[0];
            const template = action.template || {};
            const basePath = template.folder ? (renderVars(template.folder, {vars: message.vars || {}}) || "/") : "/";
            const paths = await listDocPathsUnder(notebook.id, "/").catch(() => ["/"]);
            this.sendToPanel(panelId, "qa-global-location-result", {
                requestId: requestId,
                ok: true,
                notebooks: notebooks.map((item) => ({id: item.id, name: item.name})),
                notebook: notebook.id,
                basePath: basePath,
                paths: paths,
            });
        } catch (e) {
            this.sendToPanel(panelId, "qa-global-location-result", {
                requestId: requestId,
                ok: false,
                msg: (e && e.message) || String(e),
            });
        }
    }

    async resolveGlobalLocation(location) {
        if (!location || !location.notebook) return null;
        const notebooks = await listNotebooks();
        const notebook = notebooks.find((item) => item.id === location.notebook);
        if (!notebook) throw new Error(t("noNotebooks"));
        const folder = resolveFolderChoicePath("/", String(location.folder || "/"), notebook.name);
        return {notebook: notebook.id, folder: folder};
    }

    async runGlobalAction(actionId, panelId, vars, location) {
        const timing = diagnostics.beginTiming(this.settings, "global");
        let result;
        try {
            const choice = await this.resolveGlobalLocation(location);
            result = await runActionByIdForGlobal(actionId, vars, choice);
        } catch (e) {
            result = {ok: false, msg: (e && e.message) || String(e)};
        }
        if (result.ok && result.docId) {
            openDocumentWindow(result.docId, timing);
        }
        this.replyGlobalResult(panelId, result);
    }

    attachShortcutRestore() {
        this._shortcutWsHandler = (event) => {
            const message = event && event.detail;
            if (!message || message.cmd !== "setConf") {
                return;
            }
            setTimeout(() => this.restoreShortcuts(), 0);
        };
        if (this.eventBus && typeof this.eventBus.on === "function") {
            this.eventBus.on("ws-main", this._shortcutWsHandler);
        }
    }

    detachShortcutRestore() {
        if (this._shortcutWsHandler && this.eventBus && typeof this.eventBus.off === "function") {
            this.eventBus.off("ws-main", this._shortcutWsHandler);
        }
        this._shortcutWsHandler = null;
    }

    startShortcutRestore() {
        this.restoreShortcuts();
        if (globalThis.window?.setInterval) {
            this._shortcutTimer = globalThis.window.setInterval(() => this.restoreShortcuts(), 500);
        }
    }

    restoreShortcuts() {
        const keymap = globalThis.window?.siyuan?.config?.keymap;
        if (!keymap || !Array.isArray(this.commands)) {
            return;
        }
        keymap.plugin = keymap.plugin || {};
        keymap.plugin[this.name] = keymap.plugin[this.name] || {};
        const pluginKeymap = keymap.plugin[this.name];
        this.commands.forEach((command) => {
            let entry = pluginKeymap[command.langKey];
            if (!entry || typeof entry.default !== "string" || typeof entry.custom !== "string") {
                entry = {default: command.hotkey || "", custom: command.hotkey || ""};
                pluginKeymap[command.langKey] = entry;
            }
            command.customHotkey = entry.custom || "";
        });
    }

    onLayoutReady() {
        this.restoreShortcuts();
    }

    async saveSettings() {
        this.settings = normalizeSettings(this.settings);
        await this.saveData(DATA_FILE, this.settings);
        this.refreshCommands();
        this._emitActionsChanged();
    }

    markRecent(id) {
        this.settings.recent = this.settings.recent || {};
        this.settings.recent[id] = Date.now();
        const entries = Object.entries(this.settings.recent).sort((a, b) => b[1] - a[1]).slice(0, 30);
        this.settings.recent = Object.fromEntries(entries);
        void this.saveData(DATA_FILE, this.settings);
    }

    setupTopBar() {
        if (!this.settings.showTopBar) {
            return;
        }
        this.addTopBar({
            id: "quickadd",
            title: "QuickAdd",
            icon: `<svg viewBox="0 0 32 32" width="16" height="16"><path fill="currentColor" d="M18.9 2 5.4 19.1h7.2L11 30l13.6-17.6h-7.3L18.9 2z"/></svg>`,
            callback: () => QuickAddUI.openPanel(),
            contextMenu: (menu) => {
                menu.addItem({icon: "iconSettings", label: t("openSettings"), click: () => this.openSetting()});
                menu.addItem({icon: "iconList", label: t("manage"), click: () => QuickAddUI.openManager()});
                menu.addItem({icon: "iconAdd", label: t("newAction"), click: () => QuickAddUI.openEditor(null)});
            },
        });
    }

    refreshCommands() {
        const alive = new Set();
        this.settings.actions.forEach((action) => {
            alive.add(action.id);
            let command = this._commands.get(action.id);
            if (!command) {
                const id = action.id;
                command = {
                    langKey: "qa-" + id,
                    langText: t("runAction", {name: action.name}),
                    callback: () => runActionById(id),
                };
                this.registerShortcut(command, action.hotkey);
                this._commands.set(action.id, command);
            }
            const id = action.id;
            command.langText = t("runAction", {name: action.name});
            command.enabled = () => {
                const current = findActionById(id);
                return !!current && current.enabled !== false;
            };
        });
        this._commands.forEach((command, id) => {
            if (!alive.has(id)) {
                command.enabled = () => false;
            }
        });
    }

    refreshSlash() {
        if (!this.settings.showSlash) {
            this.protyleSlash = [];
            return;
        }
        const panelEntry = {
            id: "qa-open-panel",
            filter: ["qa", "quickadd", "快速添加", "面板"],
            html: `<div class="b3-list-item__first"><span class="qa-emoji">⚡</span><span class="b3-list-item__text">${escapeHtml(t("panel"))}</span><span class="b3-list-item__meta">QuickAdd</span></div>`,
            callback: () => {
                void QuickAddUI.openPanel();
            },
        };
        this.protyleSlash = [panelEntry].concat(listAllActions(this).filter((action) => action.enabled !== false).map((action) => ({
            id: "qa-" + action.id,
            filter: ["qa", "quickadd", action.name],
            html: `<div class="b3-list-item__first">${QuickAddUI.icon(action)}<span class="b3-list-item__text">${escapeHtml(action.name)}</span><span class="b3-list-item__meta">QuickAdd</span></div>`,
            callback: () => {
                void runActionById(action.id);
            },
        })));
    }

    registerShortcut(command, previousHotkey) {
        command.hotkey = toSiYuanHotkey(previousHotkey);
        const keymap = globalThis.window?.siyuan?.config?.keymap?.plugin?.[this.name]?.[command.langKey];
        if (command.hotkey && keymap && !keymap.bindings && keymap.default === keymap.custom &&
            (!keymap.default || keymap.default === previousHotkey)) {
            keymap.custom = command.hotkey;
        }
        this.addCommand(command);
    }

    actionShortcut(actionId) {
        return this._commands.get(actionId)?.customHotkey || "";
    }

    /* ------------------------------------------------------------------ */
    /* 对外开放接口（供其他插件调用 / 注入动作）                              */
    /* 契约对称批注插件：实例上暴露 executeAction(actionId, options): Promise<boolean> */
    /* ------------------------------------------------------------------ */

    getApiVersion() {
        return this.apiVersion;
    }

    /* 列出可被外部调用的动作摘要；默认不含 hidden 动作 */
    listActions(options) {
        const opts = options || {};
        const own = (this.settings && Array.isArray(this.settings.actions)) ? this.settings.actions : [];
        const ext = Array.from(this.externalActions.values());
        return own.concat(ext)
            .filter((action) => opts.includeHidden || !action._ext || !action._ext.hidden)
            .map((action) => ({
                id: action.id,
                name: action.name,
                type: action.type,
                group: action.group || "",
                icon: action.icon || "",
                enabled: action.enabled !== false,
                external: !!action._ext,
                owner: action._ext ? action._ext.owner : "",
                hidden: !!(action._ext && action._ext.hidden),
            }));
    }

    _emitActionsChanged() {
        this.refreshSlash();
        this._actionChangeListeners.forEach((fn) => {
            try { fn(this.listActions({includeHidden: true})); } catch (e) { console.error("[quickadd] action listener error", e); }
        });
    }

    /* 订阅动作列表变化（自建动作保存、外部动作注入/注销），返回取消订阅函数 */
    onActionsChanged(callback) {
        if (typeof callback !== "function") {
            return () => {};
        }
        this._actionChangeListeners.add(callback);
        return () => {
            this._actionChangeListeners.delete(callback);
        };
    }

    /* 详细版执行：返回 {ok, cancelled, docId, message, error, actionId, toasted}。
     * 非多选动作不弹提示（notifyOnRun 开启且非 silent 时仅弹动作自带的成功消息）；
     * 多选（multi）动作会走面板执行路径（runAction），其选择面板/结果提示由面板流程内部弹出，
     * 以 toasted 标记本次调用是否已弹过提示，供 executeAction 避免重复提示。适合插件间编程调用。 */
    async executeActionDetailed(actionId, options) {
        const opts = options || {};
        const id = String(actionId || "").trim();
        const action = findActionById(id);
        if (!action) {
            return {ok: false, cancelled: false, docId: "", message: "", error: t("missingAction"), actionId: id, toasted: false};
        }
        if (action.enabled === false && !opts.force) {
            return {ok: false, cancelled: false, docId: "", message: "", error: t("actionDisabledError", {name: action.name}), actionId: id, toasted: false};
        }
        try {
            if (action.type === "multi" && !(action._ext && typeof action._ext.run === "function")) {
                const report = {cancelled: false, failed: false, toasted: false};
                const ok = (await runAction(action, report)) === true;
                const cancelled = !ok && report.cancelled === true;
                let error = "";
                if (!ok) {
                    error = cancelled ? t("canceled") : t("actionFailedGeneric");
                }
                return {ok, cancelled, docId: "", message: "", error, actionId: id, toasted: report.toasted === true};
            }
            const detail = await runActionDetailed(action, opts.vars, {force: opts.force === true});
            if (!detail.ok) {
                return {ok: false, cancelled: false, docId: "", message: "", error: detail.error || t("actionFailedGeneric"), actionId: id, toasted: false};
            }
            let toasted = false;
            if (this.settings.notifyOnRun !== false && !opts.silent && detail.message) {
                toast(detail.message);
                toasted = true;
            }
            return {ok: true, cancelled: false, docId: detail.docId, message: detail.message, error: "", actionId: id, toasted};
        } catch (e) {
            const cancelled = !!(e && e.cancelled);
            console.error("[quickadd] executeActionDetailed failed", id, e);
            return {
                ok: false,
                cancelled,
                docId: "",
                message: "",
                error: (e && e.message) || String(e),
                actionId: id,
                toasted: false,
            };
        }
    }

    /* 按动作 ID 执行 QuickAdd 动作（含外部注入的 hidden 动作），成功返回 true，取消/失败返回 false */
    async executeAction(actionId, options) {
        const opts = options || {};
        const result = await this.executeActionDetailed(actionId, opts);
        if (result.ok) {
            this.markRecent(actionId);
            return true;
        }
        // 用户取消与内部已弹过的提示（多选面板路径）不再重复弹错误 toast
        if (!opts.silent && !result.cancelled && !result.toasted) {
            toast(result.error || t("actionFailedGeneric"), "error", 6000);
        }
        return false;
    }

    /* 贡献方注册动作：只存内存、按 owner 隔离；再次注册同一 owner 会整体替换其旧动作（幂等） */
    registerActions(ownerId, actions, options) {
        const opts = options || {};
        const owner = String(ownerId || "").trim();
        if (!owner) {
            throw new Error(t("externalOwnerRequired"));
        }
        if (opts.apiVersion !== undefined && opts.apiVersion !== this.apiVersion) {
            throw new Error(t("externalApiMismatch", {version: opts.apiVersion, supported: this.apiVersion}));
        }
        if (!Array.isArray(actions)) {
            throw new Error(t("externalActionsArrayRequired"));
        }
        const prefix = "ext:" + owner + ":";
        const nextIds = new Set();
        const prepared = [];
        actions.forEach((raw) => {
            if (!raw || typeof raw !== "object") {
                return;
            }
            const localId = String(raw.id || "").trim();
            const name = String(raw.name || "").trim();
            if (!localId || !name) {
                throw new Error(t("externalActionFieldsRequired"));
            }
            const id = localId.startsWith(prefix) ? localId : prefix + localId;
            if (nextIds.has(id)) {
                throw new Error(t("externalActionConflict", {id}));
            }
            const existing = findActionById(id);
            if (existing && !(existing._ext && existing._ext.owner === owner)) {
                throw new Error(t("externalActionConflict", {id}));
            }
            nextIds.add(id);
            const run = typeof raw.run === "function" ? raw.run : null;
            if (!run && !(raw.type === "plugin" && raw.plugin)) {
                throw new Error(t("externalActionRunnerRequired", {id}));
            }
            const item = Object.assign({}, raw, {
                id,
                name,
                icon: raw.icon || "🧩",
                group: raw.group !== undefined ? String(raw.group) : "",
                enabled: raw.enabled !== false,
                hotkey: "",
                type: raw.type === "plugin" ? "plugin" : "capture",
            });
            if (Array.isArray(raw.inputs)) {
                item.inputs = raw.inputs
                    .map((input) => {
                        if (!input || typeof input !== "object") return null;
                        const key = String(input.key || input.name || "").trim();
                        if (!key) return null;
                        return {key, label: String(input.label || key).trim() || key};
                    })
                    .filter(Boolean);
            } else {
                delete item.inputs;
            }
            item._ext = {
                owner,
                hidden: raw.hidden !== undefined ? !!raw.hidden : !!opts.hidden,
                run: run || null,
                dispose: typeof raw.dispose === "function" ? raw.dispose : null,
            };
            if (item.type === "plugin" && item.plugin) {
                item.plugin = Object.assign({}, item.plugin);
            }
            prepared.push(item);
        });

        // 全部校验通过后再替换该 owner 旧注册，避免半截写入
        this.unregisterActions(owner);
        prepared.forEach((item) => this.externalActions.set(item.id, item));
        const batch = new Set(prepared.map((item) => item.id));
        this.externalOwners.set(owner, batch);
        this._emitActionsChanged();
        return () => {
            if (this.externalOwners.get(owner) === batch) {
                this.unregisterActions(owner);
            }
        };
    }

    unregisterActions(ownerId) {
        const owner = String(ownerId || "").trim();
        const ids = this.externalOwners.get(owner);
        let removed = 0;
        if (ids) {
            ids.forEach((id) => {
                const item = this.externalActions.get(id);
                if (item && item._ext && typeof item._ext.dispose === "function") {
                    try {
                        item._ext.dispose();
                    } catch (e) { /* ignore */ }
                }
                if (this.externalActions.delete(id)) {
                    removed++;
                }
            });
            this.externalOwners.delete(owner);
        }
        if (removed) {
            this._emitActionsChanged();
        }
        return removed;
    }

    getVisibleExternalActions() {
        const out = [];
        this.externalActions.forEach((item) => {
            if (!item._ext || !item._ext.hidden) {
                out.push(item);
            }
        });
        return out;
    }

    setupSetting() {
        this.setting = new Setting({
            confirmCallback: async () => {
                await this.saveSettings();
                this.syncTopBar();
            },
        });
        const makeSwitch = (key, defaultTrue = true) => () => {
            const input = document.createElement("input");
            input.type = "checkbox";
            input.className = "b3-switch fn__flex-center";
            input.checked = defaultTrue ? this.settings[key] !== false : this.settings[key] === true;
            input.addEventListener("change", () => {
                this.settings[key] = input.checked;
                if (key === "windowDiagnostics" && !input.checked) diagnostics.stopDiagnostics();
            });
            return input;
        };
        this.setting.addItem({
            title: t("showTopBar"),
            description: t("showTopBarHint"),
            createActionElement: makeSwitch("showTopBar"),
            direction: "column",
        });
        this.setting.addItem({
            title: t("showSlash"),
            description: t("showSlashHint"),
            createActionElement: makeSwitch("showSlash"),
            direction: "column",
        });
        this.setting.addItem({
            title: t("notifyOnRun"),
            description: t("notifyOnRunHint"),
            createActionElement: makeSwitch("notifyOnRun"),
            direction: "column",
        });
        this.setting.addItem({
            title: t("openInNewWindow"),
            description: t("openInNewWindowHint"),
            createActionElement: makeSwitch("openInNewWindow", false),
            direction: "column",
        });
        this.setting.addItem({
            title: t("windowDiagnostics"),
            description: t("windowDiagnosticsHint"),
            createActionElement: makeSwitch("windowDiagnostics", false),
            direction: "column",
        });
        this.setting.addItem({
            title: t("windowLog"),
            description: t("windowLogHint"),
            createActionElement: () => diagnostics.createLogView(t),
            direction: "column",
        });
        this.setting.addItem({
            title: t("manage"),
            description: t("manageHint"),
            createActionElement: () => {
                const button = document.createElement("button");
                button.className = "b3-button b3-button--outline";
                button.textContent = t("openManager");
                button.addEventListener("click", () => QuickAddUI.openManager());
                return button;
            },
            direction: "column",
        });
    }

    syncTopBar() {
        const exists = this.topBarIcons.some((item) => item.getAttribute("data-id") === "quickadd");
        if (this.settings.showTopBar && !exists) {
            this.setupTopBar();
        } else if (!this.settings.showTopBar && exists) {
            this.removeTopBar("quickadd");
        }
        this.refreshSlash();
    }
}

module.exports = QuickAddPlugin;
module.exports.__test = {
    buildContext,
    runActionInternal,
    typeBodyHtml,
    executeCapture,
    executeMultiSelection,
    executeMacro,
    executeTemplate,
    runAction,
    runActionWithContext,
    resolveTargetDoc,
    rememberActionDocument,
    createDoc,
    formatDate,
    renderVars,
    renderGoLite,
    goLayoutToJs,
    stripIalIds,
    collectInputs,
    collectInputsFromAction,
    normalizeSettings,
    normalizeAction,
    normalizeTags,
    normalizeHotkey,
    sanitizeTitle,
    joinHPath,
    displayNotebookPath,
    resolveFolderChoicePath,
    listDocPathsUnder,
    prepareTemplateFolderChoice,
    resolveTemplateLocation,
    QuickAddUI,
    defaultSettings,
    executePluginAction,
    listAllActions,
    findActionById,
    runActionWithOpenPreference,
    configureActions,
    actionWantsToOpen: require("./actions").actionWantsToOpen,
    runActionById: require("./actions").runActionById,
    runWindowHealthCheck: require("./actions").runWindowHealthCheck,
    isDetachedDocumentWindow,
};
