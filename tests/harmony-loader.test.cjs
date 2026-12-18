const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const bundle = fs.readFileSync(path.resolve(__dirname, "..", "index.js"), "utf8");

function loadWithoutWindowRequire(DialogClass) {
    class Plugin {
        constructor(options) {
            this.name = options.name;
            this.app = options.app;
            this.i18n = options.i18n;
            this.topBarIcons = [];
            this.commands = [];
            this.protyleSlash = [];
            this.eventBus = {
                handlers: new Map(),
                on(type, handler) {
                    this.handlers.set(type, handler);
                },
                off(type, handler) {
                    if (this.handlers.get(type) === handler) {
                        this.handlers.delete(type);
                    }
                },
                emit(type, detail) {
                    const handler = this.handlers.get(type);
                    if (handler) {
                        handler({detail});
                    }
                },
            };
        }

        async loadData() {
            return null;
        }

        async saveData() {
            return {code: 0};
        }

        addTopBar() {}
        addCommand(command) {
            this.commands.push(command);
        }
        removeTopBar() {}
        openSetting() {
            this.settingOpened = true;
        }
    }

    class Setting {
        addItem() {}
        close() {}
    }

    const siyuan = {
        Plugin,
        Setting,
        Dialog: DialogClass || class {},
        Menu: class {},
        fetchSyncPost: async () => ({code: 0, data: {}}),
        showMessage() {},
        openTab() {},
        getActiveEditor() {
            return null;
        },
        insertContent() {},
    };
    const window = {
        require: undefined,
        siyuan: {
            config: {lang: "zh_CN", system: {}, keymap: {plugin: {}}},
            ws: {app: {}},
            storage: {},
        },
        getSelection() {
            return "";
        },
    };
    window.window = window;
    const document = {
        createElement() {
            return {addEventListener() {}};
        },
        getElementById() {
            return null;
        },
        addEventListener() {},
    };
    const context = {
        window,
        document,
        navigator: {},
        console,
        setTimeout,
        clearTimeout,
        Date,
        Math,
        JSON,
        Promise,
        Map,
        Set,
        Uint8Array,
        URL,
        Blob,
        TextEncoder,
        TextDecoder,
        fetch: async () => ({}),
    };
    context.globalThis = context;
    context.self = context;

    const foreignRequires = [];
    const hostRequire = (name) => {
        if (name === "siyuan") {
            return siyuan;
        }
        foreignRequires.push(name);
        throw new Error(`Unexpected runtime require: ${name}`);
    };
    const moduleObj = {exports: {}};
    const factory = vm.runInNewContext(
        `(function anonymous(require, module, exports){${bundle}\n})`,
        context,
        {timeout: 5000},
    );
    factory(hostRequire, moduleObj, moduleObj.exports);
    return {Plugin, document, exported: moduleObj.exports, foreignRequires, window};
}

function createPanelDialogFixture() {
    const opened = [];
    class Dialog {
        constructor(options) {
            const list = {
                innerHTML: "",
                querySelectorAll() {
                    return [];
                },
            };
            const input = {
                value: "",
                focusCount: 0,
                addEventListener() {},
                focus() {
                    this.focusCount++;
                },
            };
            this.element = {
                addEventListener() {},
                querySelector(selector) {
                    if (selector === ".qa-search-input") {
                        return input;
                    }
                    if (selector === ".qa-list") {
                        return list;
                    }
                    return null;
                },
            };
            this.input = input;
            this.options = options;
            this.destroyed = false;
            opened.push(this);
        }

        destroy() {
            if (this.destroyed) {
                return;
            }
            this.destroyed = true;
            this.options?.destroyCallback?.();
        }
    }
    return {Dialog, opened};
}

test("published bundle only requests the SiYuan host module", () => {
    const requires = Array.from(bundle.matchAll(/\brequire\(\s*["']([^"']+)["']\s*\)/g), (match) => match[1]);
    assert.deepEqual(Array.from(new Set(requires)), ["siyuan"]);
    assert.doesNotMatch(bundle, /\bcreateRequire\b/);
});

test("plugin loads when window.require and workspaceDir are unavailable", async () => {
    const loaded = loadWithoutWindowRequire();
    assert.equal(typeof loaded.exported, "function");
    assert.ok(loaded.exported.prototype instanceof loaded.Plugin);

    const plugin = new loaded.exported({name: "siyuan-quickadd", app: {}, i18n: {}});
    await plugin.onload();

    assert.equal(plugin.settings.actions.length, 2);
    assert.ok(plugin.protyleSlash.length > 0);
    const openCommand = plugin.commands.find((command) => command.langKey === "quickadd-open");
    const settingsCommand = plugin.commands.find((command) => command.langKey === "quickadd-settings");
    assert.ok(openCommand && openCommand.hotkey);
    assert.ok(settingsCommand);
    settingsCommand.callback();
    assert.equal(plugin.settingOpened, true);
    assert.deepEqual(loaded.foreignRequires, []);
});

test("plugin restores keymaps wiped by SiYuan config synchronization", async () => {
    const loaded = loadWithoutWindowRequire();
    let intervalCallback = null;
    let clearedTimer = null;
    loaded.window.setInterval = (callback) => {
        intervalCallback = callback;
        return 42;
    };
    loaded.window.clearInterval = (timer) => {
        clearedTimer = timer;
    };
    const plugin = new loaded.exported({name: "siyuan-quickadd", app: {}, i18n: {}});
    await plugin.onload();

    const openCommand = plugin.commands.find((command) => command.langKey === "quickadd-open");
    const keymapRoot = loaded.window.siyuan.config.keymap;
    keymapRoot.plugin = {};
    openCommand.customHotkey = "";
    assert.equal(typeof intervalCallback, "function");
    intervalCallback();
    assert.equal(keymapRoot.plugin["siyuan-quickadd"]["quickadd-open"].custom, openCommand.hotkey);

    keymapRoot.plugin = {};
    openCommand.customHotkey = "";
    plugin.eventBus.emit("ws-main", {cmd: "setConf"});
    await new Promise((resolve) => setTimeout(resolve, 10));

    const restored = keymapRoot.plugin["siyuan-quickadd"];
    assert.equal(restored["quickadd-open"].default, openCommand.hotkey);
    assert.equal(restored["quickadd-open"].custom, openCommand.hotkey);
    assert.equal(openCommand.customHotkey, openCommand.hotkey);
    assert.equal(restored["quickadd-settings"].custom, "");

    restored["quickadd-open"].custom = "⌥⌘K";
    plugin.onLayoutReady();
    assert.equal(restored["quickadd-open"].custom, "⌥⌘K");
    assert.equal(openCommand.customHotkey, "⌥⌘K");
    plugin.onunload();
    assert.equal(clearedTimer, 42);
});

test("openPanel reuses the active panel across repeated calls", async () => {
    const fixture = createPanelDialogFixture();
    const loaded = loadWithoutWindowRequire(fixture.Dialog);
    const plugin = new loaded.exported({name: "siyuan-quickadd", app: {}, i18n: {}});
    await plugin.onload();

    const {QuickAddUI} = loaded.exported.__test;
    const first = QuickAddUI.openPanel();
    const second = QuickAddUI.openPanel();
    assert.equal(second, first);
    assert.equal(fixture.opened.length, 1);
    assert.ok(fixture.opened[0].input.focusCount > 0);

    fixture.opened[0].destroy();
    await first;
    const third = QuickAddUI.openPanel();
    assert.notEqual(third, first);
    assert.equal(fixture.opened.length, 2);
    fixture.opened[1].destroy();
    await third;
});

test("Harmony native clipboard is used when available", async () => {
    const loaded = loadWithoutWindowRequire();
    loaded.window.JSHarmony = {
        readClipboard() {
            return "来自鸿蒙剪贴板";
        },
    };
    const context = await loaded.exported.__test.buildContext({});
    assert.equal(context.clipboard, "来自鸿蒙剪贴板");
});
