const assert = require("node:assert/strict");
const test = require("node:test");
const {configureHost} = require("../src/host");

configureHost({showMessage() {}});

const {openGlobalPanel, isAppWindowFocused} = require("../src/global-panel");

function createFixture(initialStore = {}) {
    const calls = [];
    const events = new Map();
    const onceEvents = new Map();
    const store = new Map(Object.entries(initialStore));
    let created = null;

    function FakeWindow(options) {
        created = this;
        this.options = options;
        this.id = 7;
        this.url = "";
        this.visible = false;
        this.focused = false;
        this.destroyed = false;
        this.webContents = {id: 70};
        this.loadURL = (url) => {
            this.url = url;
            calls.push({type: "loadURL", enabled: calls.some((item) => item.type === "enable")});
        };
        this.once = (name, callback) => {
            if (!onceEvents.has(name)) onceEvents.set(name, []);
            onceEvents.get(name).push(callback);
        };
        this.on = (name, callback) => {
            if (!events.has(name)) events.set(name, []);
            events.get(name).push(callback);
        };
        this.isDestroyed = () => this.destroyed;
        this.show = () => {
            this.visible = true;
            calls.push({type: "show"});
        };
        this.focus = () => {
            this.focused = true;
            calls.push({type: "focus"});
        };
        this.getBounds = () => ({x: 120, y: 140, width: 380, height: 430});
        this.isMinimized = () => false;
        this.restore = () => {};
        this.loadURLDone = () => (onceEvents.get("ready-to-show") || []).forEach((callback) => callback());
        this.emit = (name) => (events.get(name) || []).forEach((callback) => callback());
    }

    const remote = {
        getCurrentWindow: () => ({id: 2}),
        BrowserWindow: FakeWindow,
        screen: {
            getDisplayMatching: () => ({workArea: {x: 0, y: 0, width: 1920, height: 1080}}),
        },
        require: (name) => {
            assert.equal(name, "@electron/remote/main");
            return {
                enable: (webContents) => {
                    calls.push({type: "enable", webContents});
                },
            };
        },
    };
    globalThis.window = {
        require: (name) => {
            assert.equal(name, "@electron/remote");
            return remote;
        },
    };
    globalThis.document = {documentElement: {}};
    globalThis.getComputedStyle = () => ({
        length: 2,
        0: "--b3-theme-surface",
        1: "--b3-theme-background",
        getPropertyValue: () => "#123456",
    });
    globalThis.localStorage = {
        getItem: (key) => (store.has(key) ? store.get(key) : null),
        setItem: (key, value) => store.set(key, String(value)),
        removeItem: (key) => store.delete(key),
    };
    return {
        calls,
        get created() {
            return created;
        },
        store,
    };
}

test("global panel enables remote before loading and embeds inputs with a single key handler", () => {
    const fixture = createFixture();
    const win = openGlobalPanel(() => ([
        {
            id: "capture-one",
            name: "记录",
            enabled: true,
            type: "capture",
            capture: {content: "{{input:内容}}"},
        },
    ]));

    assert.ok(win);
    assert.deepEqual(fixture.calls.slice(0, 2).map((item) => item.type), ["enable", "loadURL"]);
    assert.equal(fixture.calls[1].enabled, true);
    assert.equal(win.options.alwaysOnTop, true);
    assert.equal(win.options.show, false);
    assert.equal(win.options.backgroundColor, "#123456");

    const html = decodeURIComponent(win.url.split(",")[1]);
    assert.match(html, /qa-global-run/);
    assert.match(html, /qa-global-result/);
    assert.match(html, /"inputs":\[\{"key":"内容","label":"内容"\}\]/);

    fixture.created.loadURLDone();
    assert.equal(win.visible, true);
    assert.equal(win.focused, true);
});

test("global panel defaults to 560x675 and remembers resized bounds in both directions", () => {
    const fresh = createFixture();
    const defaultWin = openGlobalPanel(() => [], () => {});
    assert.equal(defaultWin.options.width, 560);
    assert.equal(defaultWin.options.height, 675);

    // 调小到默认尺寸（560×675）以下也会记住（只受 minWidth 360 / minHeight 380 限制）
    const smaller = {x: 120, y: 140, width: 380, height: 430};
    const fixture = createFixture({
        "qa.global.panel.bounds": JSON.stringify(smaller),
    });
    const win = openGlobalPanel(() => [], () => {});

    assert.equal(win.options.x, 120);
    assert.equal(win.options.y, 140);
    assert.equal(win.options.width, 380);
    assert.equal(win.options.height, 430);
    fixture.created.emit("close");
    assert.deepEqual(JSON.parse(fixture.store.get("qa.global.panel.bounds")), smaller);
    assert.ok(fresh);
});

test("global panel falls back when desktop remote is unavailable", () => {
    let unavailable = false;
    globalThis.window = {require: undefined};
    const result = openGlobalPanel(() => [], () => {
        unavailable = true;
    });
    assert.equal(result, null);
    assert.equal(unavailable, true);
});

test("detects whether the SiYuan window is focused", () => {
    const fixture = createFixture();

    globalThis.document = {documentElement: {}, hasFocus: () => true};
    assert.equal(isAppWindowFocused(), true);

    globalThis.document = {documentElement: {}, hasFocus: () => false};
    assert.equal(isAppWindowFocused(), false);

    globalThis.document = {documentElement: {}};
    assert.equal(isAppWindowFocused(), false);

    globalThis.window = {
        require: () => ({
            getCurrentWindow: () => ({isFocused: () => true}),
        }),
    };
    assert.equal(isAppWindowFocused(), true);
    assert.ok(fixture);
});

test("global panel exposes location only for templates that ask at runtime", () => {
    const fixture = createFixture();
    const win = openGlobalPanel(() => ([
        {
            id: "fixed",
            name: "固定路径",
            enabled: true,
            type: "template",
            template: {location: "notebook", notebook: "nb", folder: "/a", chooseFolder: false},
        },
        {
            id: "runtime",
            name: "运行时选择",
            enabled: true,
            type: "template",
            template: {location: "runtime", notebook: "", folder: "/b"},
        },
        {
            id: "choose",
            name: "选择文件夹",
            enabled: true,
            type: "template",
            template: {location: "notebook", notebook: "nb", folder: "/c", chooseFolder: true},
        },
    ]));

    assert.ok(fixture);
    const html = decodeURIComponent(win.url.split(",")[1]);
    assert.match(html, /"id":"fixed"[^}]*"location":null/);
    assert.match(html, /"id":"runtime"[^}]*"location":\{"notebook":"","folder":"\/b"\}/);
    assert.match(html, /"id":"choose"[^}]*"location":\{"notebook":"nb","folder":"\/c"\}/);
});

test("global panel page script parses and wires the location channel", () => {
    createFixture();
    const win = openGlobalPanel(() => [], () => {});
    const html = decodeURIComponent(win.url.split(",")[1]);
    const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
    assert.doesNotThrow(() => new Function(script));
    assert.match(html, /qa-global-location/);
    assert.match(html, /qa-global-location-result/);
    assert.match(html, /qa-lp-host/);
    assert.match(html, /createLocationPicker/);
});
