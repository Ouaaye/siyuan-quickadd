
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
    getActions: () => (App && App.settings && App.settings.actions) || [],
});
configureContext({ui: QuickAddUI});
configureActions({getApp, ui: QuickAddUI});
configureUI({getApp});

const runActionById = require("./actions").runActionById;
const typeBodyHtml = QuickAddUI.typeBodyHtml;
const {openGlobalPanel, isAppWindowFocused} = require("./global-panel");

class QuickAddPlugin extends Plugin {
    constructor(options) {
        super(options);
        this.settings = defaultSettings();
        this._commands = new Map();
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
                    () => this.settings.actions,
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
            const action = this.settings.actions.find((item) => item.id === String(message.actionId));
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
        let result;
        try {
            const choice = await this.resolveGlobalLocation(location);
            result = await runActionByIdForGlobal(actionId, vars, choice);
        } catch (e) {
            result = {ok: false, msg: (e && e.message) || String(e)};
        }
        if (result.ok && result.docId) {
            try {
                if (typeof siyuan.openWindow === "function") {
                    siyuan.openWindow({doc: {id: result.docId}});
                }
            } catch (e) {
                console.error("[quickadd] global document window failed", e);
            }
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
        this.refreshSlash();
        this.refreshCommands();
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
                const current = App && App.settings.actions.find((item) => item.id === id);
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
        this.protyleSlash = [panelEntry].concat(this.settings.actions.filter((action) => action.enabled !== false).map((action) => ({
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

    setupSetting() {
        this.setting = new Setting({
            confirmCallback: async () => {
                await this.saveSettings();
                this.syncTopBar();
            },
        });
        const makeSwitch = (key) => () => {
            const input = document.createElement("input");
            input.type = "checkbox";
            input.className = "b3-switch fn__flex-center";
            input.checked = this.settings[key] !== false;
            input.addEventListener("change", () => {
                this.settings[key] = input.checked;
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
};
