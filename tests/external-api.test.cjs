const assert = require("node:assert/strict");
const test = require("node:test");
const Module = require("node:module");

const openedTabs = [];
const openedWindows = [];
const toasts = [];
let activeEditorValue = null;

let nextDocSeq = 100;
let createDocCounter = 0;

function resetToasts() {
    toasts.length = 0;
}

function mockFetch(path) {
    if (path === "/api/notebook/lsNotebooks") {
        return Promise.resolve({code: 0, data: {notebooks: [{id: "nb-1", name: "测试本"}]}});
    }
    if (path === "/api/block/getBlockInfo") {
        return Promise.resolve({code: 0, data: {rootTitle: "当前文档", box: "nb-1", rootID: "mock-root"}});
    }
    if (path === "/api/filetree/getHPathByID") {
        return Promise.resolve({code: 0, data: "/当前文档"});
    }
    if (path === "/api/filetree/getIDsByHPath") {
        return Promise.resolve({code: 0, data: []});
    }
    if (path === "/api/notebook/getNotebookConf") {
        return Promise.resolve({code: 0, data: {
            documentCapabilities: {structuredPaths: false},
        }});
    }
    if (path === "/api/filetree/createDocWithMd") {
        createDocCounter++;
        return Promise.resolve({code: 0, data: nextDocSeq === 100 ? "new-doc-123" : "doc-" + (nextDocSeq++)});
    }
    return Promise.resolve({code: 0, data: {}});
}

const originalLoad = Module._load;
Module._load = function loadWithSiYuanMock(request, parent, isMain) {
    if (request === "siyuan") {
        return {
            Plugin: class {
                constructor(options) {
                    Object.assign(this, options || {});
                    this.commands = [];
                    this.topBarIcons = [];
                    this.protyleSlash = [];
                }
                addCommand(cmd) { this.commands.push(cmd); }
                addTopBar() {}
                removeTopBar() {}
                async loadData() { return null; }
                async saveData() {}
                eventBus = {on() {}, off() {}};
            },
            Setting: class { addItem() {} close() {} },
            Dialog: class {},
            showMessage: (message, timeout, type) => { toasts.push({message, timeout, type}); },
            fetchSyncPost: (path) => mockFetch(path),
            openTab: (opts) => { openedTabs.push(opts); },
            openWindow: (opts) => { openedWindows.push(opts); },
            getActiveEditor: () => activeEditorValue,
            insertContent() {},
        };
    }
    return originalLoad.call(this, request, parent, isMain);
};

const QuickAddPlugin = require("../index.js");
Module._load = originalLoad;

const {normalizeSettings, defaultSettings, typeBodyHtml, QuickAddUI, configureActions, listAllActions, actionWantsToOpen} = QuickAddPlugin.__test;
const originalOpenPanel = QuickAddUI.openPanel;
const originalAskInputs = QuickAddUI.askInputs;

function makePlugin(settingsOverrides) {
    const instance = new QuickAddPlugin({});
    instance.settings = normalizeSettings(Object.assign({
        actions: [],
        notifyOnRun: false,
        showSlash: true,
    }, settingsOverrides || {}));
    configureActions({getApp: () => instance, ui: QuickAddUI});
    return instance;
}

test("openInNewWindow defaults to false and normalizes strictly", () => {
    assert.equal(defaultSettings().openInNewWindow, false);
    assert.equal(normalizeSettings({}).openInNewWindow, false);
    assert.equal(normalizeSettings({openInNewWindow: true}).openInNewWindow, true);
    assert.equal(normalizeSettings({openInNewWindow: "yes"}).openInNewWindow, false);
});

test("openInNewWindow opens one window instead of tabs for focused execution", async () => {
    openedTabs.length = 0;
    openedWindows.length = 0;
    globalThis.window = {
        siyuan: {ws: {app: {plugins: []}}, config: {keymap: {plugin: {}}, lang: "zh_CN"}},
        getSelection: () => ({toString: () => ""}),
    };
    const action = normalizeSettings({}).actions[1]; // demo template
    action.template.title = "窗口测试";
    action.template.folder = "/";
    action.template.content = "正文";
    const instance = makePlugin({actions: [action], openInNewWindow: true});
    globalThis.App = instance;
    const ok = await instance.executeAction(action.id, {silent: true});
    assert.equal(ok, true);
    assert.equal(openedTabs.length, 0, "should not open tab when openInNewWindow is true");
    assert.equal(openedWindows.length, 1);
    assert.equal(openedWindows[0].doc.id, "new-doc-123");

    openedTabs.length = 0;
    openedWindows.length = 0;
    instance.settings.openInNewWindow = false;
    await instance.executeAction(action.id, {silent: true});
    assert.equal(openedWindows.length, 0);
    assert.equal(openedTabs.length, 1, "default behavior still opens tab");
});

test("plugin action type invokes target plugin executeAction with rendered vars", async () => {
    globalThis.window = {
        siyuan: {
            ws: {
                app: {
                    plugins: [{
                        name: "siyuan-annotation",
                        async executeAction(actionId, vars) {
                            this.lastCall = {actionId, vars};
                            return true;
                        },
                    }],
                },
            },
            config: {keymap: {plugin: {}}, lang: "zh_CN"},
        },
        getSelection: () => ({toString: () => "选中的文字"}),
    };
    const targetPlugin = globalThis.window.siyuan.ws.app.plugins[0];
    const action = {
        id: "p1",
        name: "打开批注",
        type: "plugin",
        plugin: {name: "siyuan-annotation", actionId: "open-annotations", vars: {note: "{{input:备注}}"}},
    };
    assert.equal(normalizeSettings({actions: [action]}).actions[0].type, "plugin");
    const instance = makePlugin({actions: [action]});
    assert.equal(await instance.executeAction("p1", {vars: {备注: "来自外部"}, silent: true}), true);
    assert.equal(targetPlugin.lastCall.actionId, "open-annotations");
    assert.equal(targetPlugin.lastCall.vars.note, "来自外部");

    // 缺失插件 / 返回 false
    globalThis.window.siyuan.ws.app.plugins = [];
    assert.equal(await instance.executeAction("p1", {vars: {备注: "x"}, silent: true}), false);
    globalThis.window.siyuan.ws.app.plugins = [{
        name: "siyuan-annotation",
        async executeAction() { return false; },
    }];
    assert.equal(await instance.executeAction("p1", {vars: {备注: "x"}, silent: true}), false);
});

test("plugin action editor exposes fields and normalizes vars", () => {
    const html = typeBodyHtml({
        type: "plugin",
        plugin: {name: "siyuan-annotation", actionId: "open-annotations", vars: {color: "yellow"}},
    }, [], []);
    assert.match(html, /data-field="plugin\.name"/);
    assert.match(html, /value="siyuan-annotation"/);
    assert.match(html, /value="open-annotations"/);
    assert.match(html, /color=yellow/);
});

test("external actions live in memory, support hidden, owner isolation and cleanup", async () => {
    globalThis.window = {
        siyuan: {ws: {app: {plugins: []}}, config: {keymap: {plugin: {}}, lang: "zh_CN"}},
        getSelection: () => ({toString: () => ""}),
    };
    const instance = makePlugin({actions: []});
    const originalSettings = JSON.stringify(instance.settings);
    let ran = 0;

    const dispose = instance.registerActions("demo-plugin", [
        {id: "hello", name: "可见动作", run: async () => { ran++; return {message: "hi"}; }},
        {id: "secret", name: "隐藏动作", hidden: true, run: async () => { ran += 10; return true; }},
    ]);

    assert.equal(JSON.stringify(instance.settings), originalSettings, "settings must not be polluted");
    assert.equal(instance.externalActions.size, 2);
    assert.equal(instance.getVisibleExternalActions().length, 1);
    assert.equal(instance.listActions().length, 1);
    assert.equal(instance.listActions({includeHidden: true}).length, 2);

    assert.equal(await instance.executeAction("ext:demo-plugin:hello"), true);
    assert.equal(await instance.executeAction("ext:demo-plugin:secret"), true);
    assert.equal(ran, 11);

    // 重复注册同一 owner 幂等替换
    instance.registerActions("demo-plugin", [
        {id: "hello", name: "替换后的动作", run: async () => true},
    ]);
    assert.equal(instance.externalActions.size, 1);
    assert.equal(instance.listActions()[0].name, "替换后的动作");

    // 版本与冲突校验
    assert.throws(() => instance.registerActions("demo-plugin", [], {apiVersion: 99}), /v99/);
    instance.registerActions("other-plugin", [{id: "x", name: "X", run: async () => true}]);
    // 命名空间按 owner 隔离：ext:other-plugin:x 与 ext:demo-plugin:x 不冲突
    assert.doesNotThrow(() => instance.registerActions("demo-plugin", [{id: "x", name: "不冲突", run: async () => true}]));
    // 同一批重复 id 抛错，不影响其他 owner 已注册的动作
    assert.throws(() => instance.registerActions("demo-plugin", [
        {id: "dup", name: "A", run: async () => true},
        {id: "dup", name: "B", run: async () => true},
    ]));
    assert.equal(instance.externalActions.has("ext:demo-plugin:x"), true, "failed batch must not evict existing batch");

    // 首批返回的旧 dispose 在重注册后已失效（M1），显式按 owner 注销
    dispose();
    instance.unregisterActions("demo-plugin");
    assert.equal(instance.listActions({includeHidden: true}).length, 1);
    assert.equal(instance.listActions()[0].id, "ext:other-plugin:x");
});

test("openInNewWindow respects openAfter:false and hidden actions stay out of slash/listAll", async () => {
    openedTabs.length = 0;
    openedWindows.length = 0;
    globalThis.window = {
        siyuan: {ws: {app: {plugins: []}}, config: {keymap: {plugin: {}}, lang: "zh_CN"}},
        getSelection: () => ({toString: () => ""}),
    };
    const tpl = normalizeSettings({}).actions[1];
    tpl.template.title = "静默新建";
    tpl.template.openAfter = false;
    const instance = makePlugin({actions: [tpl], openInNewWindow: true});
    assert.equal(await instance.executeAction(tpl.id, {vars: {标题: "静默新建"}, silent: true}), true);
    assert.equal(openedTabs.length, 0);
    assert.equal(openedWindows.length, 0, "openAfter:false must not open a window");

    instance.registerActions("anno", [
        {id: "vis", name: "可见外部", run: async () => true},
        {id: "hid", name: "隐藏外部", hidden: true, run: async () => true},
    ]);
    assert.equal(listAllActions(instance).some((a) => a.id === "ext:anno:hid"), false);
    instance.refreshSlash();
    assert.equal(instance.protyleSlash.some((item) => item.id === "qa-ext:anno:hid"), false);
    assert.equal(instance.protyleSlash.some((item) => item.id === "qa-ext:anno:vis"), true);
});

test("QuickAdd onload/unload exposes public API and clears external registry on unload", async () => {
    globalThis.window = {
        siyuan: {ws: {app: {plugins: []}}, config: {keymap: {plugin: {}}, lang: "zh_CN"}},
        getSelection: () => ({toString: () => ""}),
    };
    const instance = makePlugin();
    instance.setupTopBar = () => {};
    instance.setupSetting = () => {};
    instance.setupGlobalPanel = () => {};
    instance.startShortcutRestore = () => {};
    instance.teardownGlobalPanel = () => {};
    instance.detachShortcutRestore = () => {};
    await instance.onload();
    assert.equal(typeof instance.executeAction, "function");
    assert.equal(typeof instance.registerActions, "function");
    assert.equal(typeof instance.unregisterActions, "function");
    assert.equal(typeof instance.listActions, "function");
    assert.equal(instance.getApiVersion(), 1);

    instance.registerActions("a", [{id: "1", name: "A", hidden: true, run: async () => true}]);
    assert.equal(instance.externalActions.size, 1);
    instance.onunload();
    assert.equal(instance.externalActions.size, 0);
});

function makeTpl(id, title, openAfter = true) {
    return {
        id,
        name: id,
        type: "template",
        enabled: true,
        template: {location: "notebook", notebook: "nb-1", folder: "/", title, source: "inline", content: "hi", openAfter},
    };
}

function setupEnv(instance) {
    globalThis.window = {
        siyuan: {ws: {app: {plugins: []}}, config: {keymap: {plugin: {}}, lang: "zh_CN"}},
        getSelection: () => ({toString: () => ""}),
    };
    instance.markRecent = () => {};
    instance.refreshSlash = () => {};
    openedTabs.length = 0;
    openedWindows.length = 0;
    resetToasts();
    activeEditorValue = null;
    nextDocSeq = 200;
    createDocCounter = 0;
}

test("H1: macro in new-window mode opens exactly one window with first created doc", async () => {
    const t1 = makeTpl("t1", "M1", true);
    const t2 = makeTpl("t2", "M2", true);
    const macro = {id: "m1", name: "宏1", type: "macro", enabled: true, macro: {steps: [{actionId: "t1"}, {actionId: "t2"}]}};
    const instance = makePlugin({actions: [t1, t2, macro], openInNewWindow: true});
    setupEnv(instance);
    assert.equal(await instance.executeAction("m1", {silent: true}), true);
    assert.equal(openedTabs.length, 0);
    assert.equal(openedWindows.length, 1, "macro should open exactly 1 window");
    assert.equal(openedWindows[0].doc.id, "doc-200");

    // Control: switch OFF -> 2 tabs 0 windows
    openedTabs.length = 0;
    openedWindows.length = 0;
    instance.settings.openInNewWindow = false;
    assert.equal(await instance.executeAction("m1", {silent: true}), true);
    assert.equal(openedWindows.length, 0);
    assert.equal(openedTabs.length, 2);
});

test("H1b: macro all openAfter:false opens nothing, nested macros and cyclic intent graph do not hang", async () => {
    const t1 = makeTpl("t1", "M1", false);
    const mA = {id: "mA", name: "宏A", type: "macro", enabled: true, macro: {steps: [{actionId: "mB"}, {actionId: "t1"}]}};
    const mB = {id: "mB", name: "宏B", type: "macro", enabled: true, macro: {steps: [{actionId: "t1"}]}};
    const instance = makePlugin({actions: [t1, mA, mB], openInNewWindow: true});
    setupEnv(instance);
    // mA -> mB(empty) -> t1(openAfter:false): all closed, opens nothing
    assert.equal(await instance.executeAction("mA", {silent: true}), true);
    assert.equal(openedWindows.length, 0);
    assert.equal(openedTabs.length, 0);

    // actionWantsToOpen intent walk on cyclic graph must terminate (seen set)
    assert.equal(actionWantsToOpen(mA), false);
    mB.macro.steps = [{actionId: "mA"}];
    assert.equal(actionWantsToOpen(mA), false, "cyclic intent graph must terminate without hang");

    // Non-cyclic nested macro A -> B -> t2 (openAfter:true) -> 1 window
    const t2 = makeTpl("t2", "M2", true);
    instance.settings.actions.push(t2);
    instance.settings.actions.find(a => a.id === "mB").macro.steps = [{actionId: "t2"}];
    instance.settings.actions.find(a => a.id === "mA").macro.steps = [{actionId: "mB"}];
    assert.equal(await instance.executeAction("mA", {silent: true}), true);
    assert.equal(openedWindows.length, 1);
});

test("H2: multi ending with plugin action still opens one window for template doc", async () => {
    const t1 = makeTpl("t1", "X", true);
    const p1 = {id: "p1", name: "P", type: "plugin", enabled: true, plugin: {name: "demo", actionId: "act", vars: {}}};
    globalThis.window = {siyuan: {ws: {app: {plugins: [{name: "demo", executeAction: async () => true}]}}}};
    const inst = makePlugin({
        actions: [t1, p1, {id: "multi1", name: "多选", type: "multi", enabled: true, multi: {children: ["t1", "p1"], mode: "many", stopOnError: true}}],
        openInNewWindow: true,
    });
    setupEnv(inst);
    globalThis.window.siyuan.ws.app.plugins = [{name: "demo", executeAction: async () => true}];
    try {
        QuickAddUI.openPanel = async () => [t1, p1];
        assert.equal(await inst.executeAction("multi1", {silent: true}), true);
        assert.equal(openedTabs.length, 0);
        assert.equal(openedWindows.length, 1);
        assert.equal(openedWindows[0].doc.id, "doc-200");

        // Reversed order [p1, t1]: still exactly one window, for the template doc, and no tabs
        openedWindows.length = 0;
        openedTabs.length = 0;
        inst.settings.actions.find(a => a.id === "multi1").multi.children = ["p1", "t1"];
        QuickAddUI.openPanel = async () => [p1, t1];
        assert.equal(await inst.executeAction("multi1", {silent: true}), true);
        assert.equal(openedWindows.length, 1);
        assert.equal(openedTabs.length, 0, "no tab should open when openInNewWindow is true");
        assert.equal(openedWindows[0].doc.id, "doc-201", "reversed order opens the template's newly created doc");
    } finally {
        QuickAddUI.openPanel = originalOpenPanel;
    }
});

test("H3: executeAction on multi returns false on cancel and false on partial failure", async () => {
    const t1 = makeTpl("t1", "X", true);
    const badPlugin = {id: "badp", name: "坏插件", type: "plugin", enabled: true, plugin: {name: "missing-plugin-xyz", actionId: "x", vars: {}}};
    const multi = {id: "m1", name: "多选", type: "multi", enabled: true, multi: {children: ["t1", "badp"], mode: "many", stopOnError: false}};
    const inst = makePlugin({actions: [t1, badPlugin, multi], openInNewWindow: false});
    setupEnv(inst);
    try {
        // Cancel
        QuickAddUI.openPanel = async () => null;
        assert.equal(await inst.executeAction("m1", {silent: true}), false);
        // Success when picking t1 only
        QuickAddUI.openPanel = async () => [t1];
        assert.equal(await inst.executeAction("m1", {silent: true}), true);
        // Partial failure with stopOnError: false
        QuickAddUI.openPanel = async () => [t1, badPlugin];
        assert.equal(await inst.executeAction("m1", {silent: true}), false);
    } finally {
        QuickAddUI.openPanel = originalOpenPanel;
    }
});

test("M1: stale dispose from older batch does not unregister newer batch", () => {
    const inst = makePlugin({actions: []});
    setupEnv(inst);
    const d1 = inst.registerActions("p", [{id: "a", name: "A1", run: async () => true}]);
    const d2 = inst.registerActions("p", [{id: "b", name: "B2", run: async () => true}]);
    d1(); // stale dispose should be a no-op
    assert.equal(inst.externalActions.has("ext:p:b"), true);
    assert.equal(inst.externalActions.has("ext:p:a"), false);
    d2();
    assert.equal(inst.externalActions.size, 0);
});

test("Detached window detection returns false in normal environment", () => {
    globalThis.window = {location: {pathname: "/stage/build/app/index.html"}};
    globalThis.document = {getElementById: () => ({}), body: {classList: {contains: () => false}}};
    assert.equal(QuickAddPlugin.__test.isDetachedDocumentWindow(), false);
    globalThis.window = {location: {pathname: "/stage/build/app/window.html"}};
    assert.equal(QuickAddPlugin.__test.isDetachedDocumentWindow(), true);
});

test("plugin action falls back to SiYuan addCommand commands by langKey and full ID", async () => {
    let called = 0;
    globalThis.window = {
        siyuan: {
            ws: {
                app: {
                    plugins: [{
                        name: "demo-std-plugin",
                        commands: [
                            {langKey: "open-annotations", callback: () => { called++; return true; }},
                            {langKey: "disabled-cmd", enabled: () => false, callback: () => { called += 100; }},
                        ],
                    }],
                },
            },
            config: {keymap: {plugin: {}}, lang: "zh_CN"},
        },
        getSelection: () => ({toString: () => ""}),
    };
    const mkAction = (id, actionId, mode) => ({
        id, name: id, type: "plugin", enabled: true,
        plugin: {name: "demo-std-plugin", actionId, mode, vars: {}},
    });
    const inst = makePlugin({
        actions: [
            mkAction("auto1", "open-annotations", "auto"),
            mkAction("byFullId", "plugin/demo-std-plugin/open-annotations", "command"),
            mkAction("disabled1", "disabled-cmd", "command"),
            mkAction("apiOnly", "open-annotations", "api"),
        ],
        openInNewWindow: false,
    });
    inst.markRecent = () => {};

    const r1 = await inst.executeActionDetailed("auto1", {silent: true});
    assert.equal(r1.ok, true);
    assert.equal(called, 1);

    const r2 = await inst.executeActionDetailed("byFullId", {silent: true});
    assert.equal(r2.ok, true);
    assert.equal(called, 2);

    const r3 = await inst.executeActionDetailed("disabled1", {silent: true});
    assert.equal(r3.ok, false);
    assert.equal(called, 2, "disabled command callback must not run");

    const r4 = await inst.executeActionDetailed("apiOnly", {silent: true});
    assert.equal(r4.ok, false, "mode:'api' must not fall back to commands");
    assert.equal(called, 2);
});

test("executeActionDetailed returns docId of created document and error details on failure", async () => {
    const tpl = makeTpl("tpl-detailed", "详细返回", true);
    const badPlugin = {id: "bad-det", name: "坏", type: "plugin", enabled: true, plugin: {name: "no-such-plugin", actionId: "x"}};
    const inst = makePlugin({actions: [tpl, badPlugin], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;

    const res = await inst.executeActionDetailed("tpl-detailed", {silent: true});
    assert.equal(res.ok, true);
    assert.equal(res.docId, "doc-200", "executeActionDetailed should return created docId");
    assert.ok(res.message.length > 0);

    const err = await inst.executeActionDetailed("bad-det", {silent: true});
    assert.equal(err.ok, false);
    assert.equal(err.cancelled, false);
    assert.match(err.error, /no-such-plugin/);

    // Boolean wrapper still works and matches true/false
    assert.equal(await inst.executeAction("tpl-detailed", {silent: true}), true);
    assert.equal(await inst.executeAction("bad-det", {silent: true}), false);
});

test("external action inputs are collected via QuickAdd prompt and onActionsChanged notifies", async () => {
    const inst = makePlugin({actions: [], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;

    let notified = 0;
    const unsub = inst.onActionsChanged(() => { notified++; });
    let receivedVars = null;

    inst.registerActions("writer", [{
        id: "note",
        name: "写笔记",
        inputs: [{key: "title", label: "标题"}, {key: "body", label: "内容"}],
        run: async (ctx) => { receivedVars = Object.assign({}, ctx.vars); return {message: "ok"}; },
    }], {apiVersion: 1});

    assert.equal(notified, 1, "registerActions should emit onActionsChanged");

    try {
        // Mock askInputs to return user values (verifying inputs collected via standard prompt path)
        QuickAddUI.askInputs = async (inputs) => {
            assert.deepEqual(inputs.map(i => i.key), ["title", "body"]);
            return {title: "我的标题", body: "我的正文"};
        };
        const r = await inst.executeActionDetailed("ext:writer:note", {silent: true});
        assert.equal(r.ok, true);
        assert.deepEqual(receivedVars, {title: "我的标题", body: "我的正文"});

        // User cancels prompt -> cancelled: true
        QuickAddUI.askInputs = async () => null;
        const c = await inst.executeActionDetailed("ext:writer:note", {silent: true});
        assert.equal(c.ok, false);
        assert.equal(c.cancelled, true);
    } finally {
        QuickAddUI.askInputs = originalAskInputs;
    }

    inst.unregisterActions("writer");
    assert.equal(notified, 2);
    unsub();
    inst.registerActions("writer", [{id: "x", name: "X", run: async () => true}]);
    assert.equal(notified, 2, "unsubscribed listener must not fire");
});

test("F1: force runs disabled actions at top level only and never reports false success", async () => {
    const disabled = makeTpl("tpl-disabled", "禁用模板", true);
    disabled.enabled = false;
    const inner = makeTpl("tpl-inner", "宏内禁用", true);
    inner.enabled = false;
    const macro = {id: "m-force", name: "宏", type: "macro", enabled: true, macro: {steps: [{actionId: "tpl-inner"}]}};
    const inst = makePlugin({actions: [disabled, inner, macro], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;

    // Disabled without force: blocked with actionDisabledError text, zero execution
    const blocked = await inst.executeActionDetailed("tpl-disabled", {silent: true});
    assert.equal(blocked.ok, false);
    assert.equal(blocked.cancelled, false);
    assert.match(blocked.error, /禁用/);
    assert.equal(createDocCounter, 0, "disabled action must not execute without force");

    // Disabled with force: actually executes and reports real docId
    const forced = await inst.executeActionDetailed("tpl-disabled", {force: true, silent: true});
    assert.equal(forced.ok, true);
    assert.equal(forced.docId, "doc-200");
    assert.equal(createDocCounter, 1, "force must actually run the disabled action");
    assert.equal(await inst.executeAction("tpl-disabled", {force: true, silent: true}), true);
    assert.equal(createDocCounter, 2);
    assert.equal(await inst.executeActionDetailed("tpl-disabled", {force: false, silent: true}).then(r => r.ok), false);

    // force is top-level only: disabled steps inside a macro stay skipped even when macro runs with force
    openedTabs.length = 0;
    const before = createDocCounter;
    const macroRes = await inst.executeActionDetailed("m-force", {force: true, silent: true});
    assert.equal(macroRes.ok, true);
    assert.equal(createDocCounter, before, "disabled macro step must not run under parent force");
    assert.equal(openedTabs.length, 0);
});

test("F2: executeActionDetailed distinguishes multi cancel from multi failure", async () => {
    const t1 = makeTpl("t1", "X", true);
    const badPlugin = {id: "badp", name: "坏插件", type: "plugin", enabled: true, plugin: {name: "missing-plugin-xyz", actionId: "x"}};
    const multi = {id: "m1", name: "多选", type: "multi", enabled: true, multi: {children: ["t1", "badp"], mode: "many", stopOnError: false}};
    const inst = makePlugin({actions: [t1, badPlugin, multi], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;
    try {
        // User cancels panel -> cancelled: true
        QuickAddUI.openPanel = async () => null;
        const cancel = await inst.executeActionDetailed("m1", {silent: true});
        assert.equal(cancel.ok, false);
        assert.equal(cancel.cancelled, true);
        assert.match(cancel.error, /取消/);

        // Partial failure -> cancelled: false (user did not cancel)
        QuickAddUI.openPanel = async () => [t1, badPlugin];
        const partial = await inst.executeActionDetailed("m1", {silent: true});
        assert.equal(partial.ok, false);
        assert.equal(partial.cancelled, false, "partial failure must not be reported as user cancel");
        assert.ok(partial.error.length > 0);

        // Full success -> ok true, cancelled false
        QuickAddUI.openPanel = async () => [t1];
        const okRes = await inst.executeActionDetailed("m1", {silent: true});
        assert.equal(okRes.ok, true);
        assert.equal(okRes.cancelled, false);
    } finally {
        QuickAddUI.openPanel = originalOpenPanel;
    }
});

test("G1/G2: cancelled stays silent and multi failure toasts only once", async () => {
    const badPlugin = {id: "badp", name: "坏插件", type: "plugin", enabled: true, plugin: {name: "missing-plugin-xyz", actionId: "x"}};
    const multi = {id: "m1", name: "多选", type: "multi", enabled: true, multi: {children: ["badp", "badp2"], mode: "many", stopOnError: false}};
    const badPlugin2 = {id: "badp2", name: "坏插件2", type: "plugin", enabled: true, plugin: {name: "missing-plugin-xyz-2", actionId: "x"}};
    const inst = makePlugin({actions: [badPlugin, badPlugin2, multi], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;
    inst.registerActions("cancel-src", [{
        id: "ask",
        name: "要输入",
        inputs: [{key: "title", label: "标题"}],
        run: async () => true,
    }]);
    try {
        // G1: user cancels an input prompt with non-silent executeAction -> no error toast
        QuickAddUI.askInputs = async () => null;
        resetToasts();
        assert.equal(await inst.executeAction("ext:cancel-src:ask"), false);
        assert.equal(toasts.length, 0, "cancel must not toast an error");

        // Non-cancelled failure still toasts once via executeAction
        resetToasts();
        assert.equal(await inst.executeAction("badp"), false);
        assert.equal(toasts.length, 1);
        assert.equal(toasts[0].type, "error");

        // silent: true still suppresses the executeAction fallback toast
        resetToasts();
        assert.equal(await inst.executeAction("badp", {silent: true}), false);
        assert.equal(toasts.length, 0);

        // G2: multi partial failure toasts only the internal summary, not a second fallback toast
        resetToasts();
        QuickAddUI.openPanel = async () => [badPlugin, badPlugin2];
        const detailed = await inst.executeActionDetailed("m1");
        assert.equal(detailed.ok, false);
        assert.equal(detailed.toasted, true);
        assert.equal(toasts.length, 1, "multi failure must toast exactly once");
        resetToasts();
        assert.equal(await inst.executeAction("m1"), false);
        assert.equal(toasts.length, 1, "executeAction must not add a second toast for multi failure");

        // G2: multi cancel is not toasted by executeAction either
        resetToasts();
        QuickAddUI.openPanel = async () => null;
        assert.equal(await inst.executeAction("m1"), false);
        assert.equal(toasts.length, 0);
    } finally {
        QuickAddUI.openPanel = originalOpenPanel;
        QuickAddUI.askInputs = originalAskInputs;
    }
});

test("multi mode:one executes the single picked action", async () => {
    const t1 = makeTpl("t1", "单挑模板", true);
    const t2 = makeTpl("t2", "另一个", true);
    const multi = {id: "m-one", name: "单选", type: "multi", enabled: true, multi: {children: ["t1", "t2"], mode: "one", stopOnError: true}};
    const inst = makePlugin({actions: [t1, t2, multi], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;
    try {
        let capturedMultiple = null;
        QuickAddUI.openPanel = async (opts) => {
            capturedMultiple = opts.multiple;
            return t1;
        };
        assert.equal(await inst.executeAction("m-one", {silent: true}), true);
        assert.equal(capturedMultiple, false, "mode:one must open a single-select panel");
        assert.equal(openedTabs.length, 1);
        assert.equal(openedTabs[0].doc.id, "doc-200");
        assert.equal(createDocCounter, 1);

        // mode:one cancel via null pick -> cancelled
        openedTabs.length = 0;
        QuickAddUI.openPanel = async () => null;
        const c = await inst.executeActionDetailed("m-one", {silent: true});
        assert.equal(c.ok, false);
        assert.equal(c.cancelled, true);
        assert.equal(openedTabs.length, 0);
    } finally {
        QuickAddUI.openPanel = originalOpenPanel;
    }
});

test("plugin action fallback runs editorCallback-only commands with active editor", async () => {
    const editorSentinel = {kind: "editor-stub"};
    let seenEditor = null;
    let calls = 0;
    globalThis.window = {
        siyuan: {
            ws: {
                app: {
                    plugins: [{
                        name: "ed-only-plugin",
                        commands: [
                            {
                                langKey: "ed-false",
                                editorCallback: (editor) => { calls++; seenEditor = editor; return false; },
                            },
                            {
                                langKey: "ed-true",
                                editorCallback: (editor) => { calls++; seenEditor = editor; return true; },
                            },
                        ],
                    }],
                },
            },
            config: {keymap: {plugin: {}}, lang: "zh_CN"},
        },
        getSelection: () => ({toString: () => ""}),
    };
    const mkAction = (id, actionId) => ({
        id, name: id, type: "plugin", enabled: true,
        plugin: {name: "ed-only-plugin", actionId, mode: "command", vars: {}},
    });
    const inst = makePlugin({
        actions: [mkAction("edFalse", "ed-false"), mkAction("edTrue", "ed-true")],
        openInNewWindow: false,
    });
    activeEditorValue = editorSentinel;
    inst.settings.notifyOnRun = false;

    const r1 = await inst.executeActionDetailed("edFalse", {silent: true});
    assert.equal(r1.ok, false, "editorCallback returning false must fail");
    assert.equal(calls, 1);
    assert.equal(seenEditor, editorSentinel, "active editor must be passed to editorCallback");

    const r2 = await inst.executeActionDetailed("edTrue", {silent: true});
    assert.equal(r2.ok, true);
    assert.equal(calls, 2);
    assert.equal(seenEditor, editorSentinel);
});

test("cyclic macro executed through runActionById reports a cycle error instead of hanging", async () => {
    const cy1 = {id: "cy1", name: "循环1", type: "macro", enabled: true, macro: {steps: [{actionId: "cy2"}]}};
    const cy2 = {id: "cy2", name: "循环2", type: "macro", enabled: true, macro: {steps: [{actionId: "cy1"}]}};
    const inst = makePlugin({actions: [cy1, cy2], openInNewWindow: false});
    setupEnv(inst);
    inst.settings.notifyOnRun = false;
    const {runActionById} = QuickAddPlugin.__test;
    await runActionById("cy1");
    assert.equal(toasts.length, 1, "cyclic macro should toast exactly one error");
    assert.match(toasts[0].message, /循环/);
    assert.equal(toasts[0].type, "error");
});

test("G5: window health guard does not touch a window showing another document", async (t) => {
    const {runWindowHealthCheck} = QuickAddPlugin.__test;
    setupEnv(makePlugin({actions: []}));
    t.mock.timers.enable({apis: ["setTimeout"]});
    const flush = async () => { for (let i = 0; i < 10; i++) await new Promise((r) => setImmediate(r)); };
    const makeWin = (states) => {
        let idx = 0;
        const calls = {clearCache: 0, reload: 0, probes: 0};
        return {
            calls,
            isDestroyed: () => false,
            webContents: {
                isDestroyed: () => false,
                executeJavaScript: async () => {
                    calls.probes++;
                    const s = states[Math.min(idx, states.length - 1)];
                    if (idx < states.length - 1) idx++;
                    return s;
                },
                session: {clearCache: async () => { calls.clearCache++; }},
                reloadIgnoringCache: () => { calls.reload++; },
            },
        };
    };

    // Unhealthy window showing a different document -> never clear cache / reload
    resetToasts();
    let win = makeWin([{editor: false, ready: false, hasLoading: true, docId: "other-doc"}]);
    runWindowHealthCheck(win, false, "expected-doc");
    t.mock.timers.tick(12000);
    await flush();
    assert.equal(win.calls.probes, 1);
    assert.equal(win.calls.clearCache, 0);
    assert.equal(win.calls.reload, 0);
    assert.equal(toasts.length, 0);

    // Unhealthy window with matching docId -> clear cache + reload once; healthy retry ends quietly
    resetToasts();
    win = makeWin([
        {editor: false, ready: false, hasLoading: true, docId: "expected-doc"},
        {editor: true, ready: true, hasLoading: false, docId: "expected-doc"},
    ]);
    runWindowHealthCheck(win, false, "expected-doc");
    t.mock.timers.tick(12000);
    await flush();
    assert.equal(win.calls.clearCache, 1);
    assert.equal(win.calls.reload, 1);
    assert.equal(toasts.length, 1);
    assert.equal(toasts[0].type, "info");
    t.mock.timers.tick(12000);
    await flush();
    assert.equal(win.calls.clearCache, 1);
    assert.equal(toasts.length, 1);

    // docId unreadable (empty) -> conservative behavior: still intervene as before
    resetToasts();
    win = makeWin([
        {editor: false, ready: false, hasLoading: true, docId: ""},
        {editor: true, ready: true, hasLoading: false, docId: ""},
    ]);
    runWindowHealthCheck(win, false, "expected-doc");
    t.mock.timers.tick(12000);
    await flush();
    assert.equal(win.calls.clearCache, 1);
    assert.equal(win.calls.reload, 1);

    // Retry still unhealthy -> one error toast, no second reload
    resetToasts();
    win = makeWin([{editor: false, ready: false, hasLoading: true, docId: "expected-doc"}]);
    runWindowHealthCheck(win, false, "expected-doc");
    t.mock.timers.tick(12000);
    await flush();
    t.mock.timers.tick(12000);
    await flush();
    assert.equal(win.calls.reload, 1);
    assert.equal(toasts.length, 2);
    assert.equal(toasts[1].type, "error");
    t.mock.timers.reset();
});

test("onActionsChanged payload lists visible and hidden external summaries", () => {
    const inst = makePlugin({actions: []});
    setupEnv(inst);
    let payload = null;
    const unsub = inst.onActionsChanged((list) => { payload = list; });
    inst.registerActions("shape", [
        {id: "vis", name: "可见", group: "G", icon: "★", run: async () => true},
        {id: "hid", name: "隐藏", hidden: true, run: async () => true},
    ]);
    assert.ok(Array.isArray(payload));
    const vis = payload.find((item) => item.id === "ext:shape:vis");
    const hid = payload.find((item) => item.id === "ext:shape:hid");
    assert.ok(vis && hid, "payload should include hidden actions too");
    assert.deepEqual(Object.keys(vis).sort(), ["enabled", "external", "group", "hidden", "icon", "id", "name", "owner", "type"].sort());
    assert.equal(vis.external, true);
    assert.equal(vis.owner, "shape");
    assert.equal(vis.hidden, false);
    assert.equal(vis.group, "G");
    assert.equal(vis.icon, "★");
    assert.equal(vis.enabled, true);
    assert.equal(hid.hidden, true);
    unsub();
});
