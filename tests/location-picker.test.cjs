const assert = require("node:assert/strict");
const test = require("node:test");
const Module = require("node:module");
const vm = require("node:vm");

const originalLoad = Module._load;
Module._load = function loadWithSiYuanMock(request, parent, isMain) {
    if (request === "siyuan") {
        return {
            Plugin: class {},
            Dialog: class {},
            Menu: class {},
            showMessage() {},
            fetchSyncPost() { return Promise.resolve({code: 0, data: {}}); },
            openTab() {},
            getActiveEditor() { return null; },
            insertContent() {},
            Setting: class {},
        };
    }
    return originalLoad.call(this, request, parent, isMain);
};

const QuickAddPlugin = require(process.env.QA_BUNDLE || "../index.js");
const {configureHost} = require("../src/host");
configureHost({
    Plugin: class {},
    Dialog: class {},
    Menu: class {},
    showMessage() {},
    fetchSyncPost() { return Promise.resolve({code: 0, data: {}}); },
    openTab() {},
    getActiveEditor() { return null; },
    insertContent() {},
    Setting: class {},
});
const {locationPickerSource} = require("../src/location-picker");
Module._load = originalLoad;

class FakeElement {
    constructor(tag, doc) {
        this.tagName = tag.toUpperCase();
        this.ownerDocument = doc;
        this.children = [];
        this.parentNode = null;
        this.listeners = {};
        this.className = "";
        this.style = {};
        this.value = "";
        this.textContent = "";
        this.title = "";
        this.type = "";
        this.disabled = false;
        this.dataset = {};
        this._innerHTML = "";
        this._textContent = "";
        this.classList = {add: (cls) => { this.className = (this.className ? this.className + " " : "") + cls; }};
    }
    set textContent(value) {
        this._textContent = String(value);
        if (value === "") this.children = [];
    }
    get textContent() {
        return this._textContent;
    }
    set innerHTML(html) {
        this._innerHTML = String(html || "");
        this.children = [];
        parseHtmlInto(this, this._innerHTML, this.ownerDocument);
    }
    get innerHTML() {
        return this._innerHTML;
    }
    get options() {
        return this.children.filter((child) => child.tagName === "OPTION");
    }
    appendChild(node) {
        node.parentNode = this;
        this.children.push(node);
        return node;
    }
    insertBefore(node, ref) {
        node.parentNode = this;
        const idx = this.children.indexOf(ref);
        if (idx < 0) this.children.push(node);
        else this.children.splice(idx, 0, node);
        return node;
    }
    setAttribute(name, value) {
        this[name] = String(value);
        if (name.indexOf("data-") === 0) {
            const key = name.slice(5).replace(/-([a-z])/g, (m, c) => c.toUpperCase());
            this.dataset[key] = String(value);
        }
    }
    getAttribute(name) {
        return this[name] != null ? String(this[name]) : null;
    }
    addEventListener(type, fn) {
        (this.listeners[type] = this.listeners[type] || []).push(fn);
    }
    closest(selector) {
        let cur = this;
        while (cur) {
            if (selector === "li" && cur.tagName === "LI") return cur;
            cur = cur.parentNode;
        }
        return null;
    }
    dispatch(type, event) {
        let stopped = false;
        const e = Object.assign({
            target: this,
            preventDefault() {},
            stopPropagation() { stopped = true; },
        }, event || {});
        e.target = e.target || this;
        let node = this;
        while (node && !stopped) {
            (node.listeners[type] || []).forEach((fn) => fn(e));
            const onHandler = node["on" + type];
            if (onHandler) onHandler(e);
            if (e.bubbles === false) break;
            node = node.parentNode;
        }
    }
    click() {
        if (this.disabled) return;
        this.dispatch("click", {});
    }
    focus() {}
    select() {}
    scrollIntoView() {}
    getBoundingClientRect() {
        if (this.className.split(/\s+/).includes("qa-lp-item") && this.parentNode) {
            const rows = this.parentNode.children.filter((c) => c.className && c.className.split(/\s+/).includes("qa-lp-item"));
            const idx = Math.max(0, rows.indexOf(this));
            const parentTop = (this.parentNode._rectTop != null) ? this.parentNode._rectTop : 100;
            const scrollTop = this.parentNode.scrollTop || 0;
            return {top: parentTop + idx * 32 - scrollTop, bottom: parentTop + (idx + 1) * 32 - scrollTop};
        }
        const top = this._rectTop || 0;
        return {top: top, bottom: top + (this._rectHeight || 0)};
    }
    querySelectorAll(selector) {
        const results = [];
        const matchesSelector = (el, sel) => {
            const attrIdx = sel.indexOf("[");
            if (attrIdx > 0) {
                const tag = sel.slice(0, attrIdx);
                return el.tagName === tag.toUpperCase() && matchesSelector(el, sel.slice(attrIdx));
            }
            if (sel.startsWith(".")) {
                return el.className.split(/\s+/).includes(sel.slice(1));
            }
            if (sel.startsWith("[")) {
                const inner = sel.slice(1, -1);
                const eq = inner.indexOf("=");
                if (eq >= 0) {
                    const attr = inner.slice(0, eq);
                    const val = inner.slice(eq + 1).replace(/^['"]|['"]$/g, "");
                    return el.getAttribute(attr) === val;
                }
                if (inner === "data-key") return el.dataset.key !== undefined;
                return el.getAttribute(inner) !== null && el.getAttribute(inner) !== undefined;
            }
            return el.tagName === sel.toUpperCase();
        };
        const match = (el) => matchesSelector(el, selector);
        const walk = (el) => {
            el.children.forEach((child) => {
                if (match(child)) results.push(child);
                walk(child);
            });
        };
        walk(this);
        return results;
    }
    querySelector(selector) {
        return this.querySelectorAll(selector)[0] || null;
    }
}

class FakeDocument {
    constructor() {
        this.documentElement = new FakeElement("html", this);
        this.body = new FakeElement("body", this);
        this.documentElement.appendChild(this.body);
    }
    createElement(tag) {
        return new FakeElement(tag, this);
    }
    createTextNode(text) {
        const node = new FakeElement("#text", this);
        node.textContent = String(text);
        return node;
    }
    querySelector(selector) {
        return this.body.querySelector(selector) || this.documentElement.querySelector(selector);
    }
    querySelectorAll(selector) {
        return this.body.querySelectorAll(selector).concat(this.documentElement.querySelectorAll(selector));
    }
}

function decodeEntities(text) {
    return String(text)
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
}

function parseHtmlInto(parent, html, doc) {
    const re = /<(\/?)([a-zA-Z0-9]+)((?:\s+[^<>]*?)?)\s*(\/?)>/g;
    let lastIndex = 0;
    const stack = [parent];
    let match;
    while ((match = re.exec(html)) !== null) {
        const text = html.slice(lastIndex, match.index);
        if (text.trim()) {
            const t = doc.createTextNode(decodeEntities(text));
            stack[stack.length - 1].appendChild(t);
        }
        lastIndex = re.lastIndex;
        const closing = match[1] === "/";
        const tag = match[2];
        const attrText = match[3] || "";
        const selfClose = match[4] === "/" || tag === "input";
        if (closing) {
            if (stack.length > 1) stack.pop();
            continue;
        }
        const el = doc.createElement(tag);
        const attrRe = /([a-zA-Z0-9-]+)(?:="([^"]*)")?/g;
        let am;
        while ((am = attrRe.exec(attrText)) !== null) {
            const name = am[1];
            const value = am[2] === undefined ? "" : decodeEntities(am[2]);
            if (name === "class") el.className = value;
            else if (name === "id") el.id = value;
            else if (name === "title") el.title = value;
            else if (name === "data-key") { el.dataset.key = value; el["data-key"] = value; }
            else el.setAttribute(name, value);
        }
        stack[stack.length - 1].appendChild(el);
        if (!selfClose) stack.push(el);
    }
    const tail = html.slice(lastIndex);
    if (tail.trim()) {
        stack[stack.length - 1].appendChild(doc.createTextNode(decodeEntities(tail)));
    }
}

function mountPicker(opts) {
    const doc = new FakeDocument();
    const root = new FakeElement("div", doc);
    doc.body.appendChild(root);
    const createLocationPicker = new Function("return " + locationPickerSource())();
    const picker = createLocationPicker(root, opts);
    return {picker, root, doc};
}

function itemRows(root) {
    return root.querySelectorAll(".qa-lp-item");
}

function itemByTitle(root, title) {
    return itemRows(root).find((el) => el.title === title || el.title.endsWith(title));
}

const SAMPLE_PATHS = [
    "/",
    "/my",
    "/my/demo1",
    "/my/demo1/demo1-1",
    "/my/demo1/demo1-1/deep",
    "/my/demo2",
    "/other",
];

const BASE_LABELS = {
    notebook: "笔记本",
    defaultLocation: "默认位置",
    upOneLevel: "上一级",
    expandAll: "展开全部",
    collapseAll: "收起全部",
    selectedLabel: "已选",
};

test("默认折叠下级路径，手动展开/收起子路径且不改变选中路径", () => {
    const picked = [];
    const {picker, root} = mountPicker({
        notebooks: [{id: "nb1", name: "我的笔记本"}],
        notebook: "nb1",
        basePath: "/",
        paths: SAMPLE_PATHS,
        labels: BASE_LABELS,
        onChoose: (v) => picked.push(v.folder),
    });
    assert.ok(itemByTitle(root, "我的笔记本/my"));
    assert.ok(itemByTitle(root, "我的笔记本/other"));
    assert.equal(itemByTitle(root, "我的笔记本/my/demo1"), undefined, "默认不自动展开下级路径 my");
    assert.equal(itemByTitle(root, "我的笔记本/my/demo1/demo1-1"), undefined, "默认不显示孙路径");
    assert.equal(picker.getValue().folder, "/");

    const my = itemByTitle(root, "我的笔记本/my");
    my.querySelector(".qa-lp-toggle").dispatch("mousedown");
    assert.ok(itemByTitle(root, "我的笔记本/my/demo1"), "手动展开 my 后显示 demo1");
    assert.equal(itemByTitle(root, "我的笔记本/my/demo1/demo1-1"), undefined, "demo1 的下级仍保持收起");
    assert.equal(picker.getValue().folder, "/", "点三角不改变当前选中路径");

    itemByTitle(root, "我的笔记本/my").querySelector(".qa-lp-toggle").dispatch("mousedown");
    assert.equal(itemByTitle(root, "我的笔记本/my/demo1"), undefined, "再次点三角收起 my");
    assert.equal(picked.length, 0, "点三角不触发确认");
});

test("点击路径行只选中并展开子层级，Enter 或外部 confirm 才确认", () => {
    const confirmed = [];
    const {picker, root} = mountPicker({
        notebook: "nb1",
        basePath: "/",
        paths: SAMPLE_PATHS,
        labels: BASE_LABELS,
        onEnter: (v) => confirmed.push(v.folder),
    });
    itemByTitle(root, "my").querySelector(".qa-lp-toggle").dispatch("mousedown");
    itemByTitle(root, "my/demo1").dispatch("mousedown");
    assert.equal(confirmed.length, 0, "点击行不直接确认");
    assert.equal(picker.getValue().folder, "/my/demo1");
    assert.ok(itemByTitle(root, "/my/demo1/demo1-1"), "选中 demo1 后展开露出 demo1-1");
    assert.equal(itemByTitle(root, "/my/demo1/demo1-1/deep"), undefined, "更深一层仍保持折叠");

    picker.confirm();
    assert.deepEqual(confirmed, ["/my/demo1"]);
});

test("上一级按钮与返回上级函数可以从子路径退回父目录", () => {
    const {picker, root} = mountPicker({
        notebook: "nb1",
        basePath: "/",
        paths: SAMPLE_PATHS,
        labels: BASE_LABELS,
    });
    picker.setValue("/my/demo1/demo1-1");
    assert.equal(picker.getValue().folder, "/my/demo1/demo1-1");
    picker.goUp();
    assert.equal(picker.getValue().folder, "/my/demo1");
    picker.goUp();
    assert.equal(picker.getValue().folder, "/my");
});

test("关键字搜索仍能找到深层路径并确认", () => {
    const confirmed = [];
    const {root} = mountPicker({
        notebook: "nb1",
        basePath: "/",
        paths: SAMPLE_PATHS,
        labels: BASE_LABELS,
        onEnter: (v) => confirmed.push(v.folder),
    });
    const input = root.querySelector(".qa-lp-input");
    input.value = "deep";
    input.dispatch("input");
    const hit = itemByTitle(root, "/my/demo1/demo1-1/deep");
    assert.ok(hit, "折叠状态下的深层路径在搜索时也能找到");
    hit.dispatch("mousedown");
    input.dispatch("keydown", {key: "Enter", keyCode: 13});
    assert.deepEqual(confirmed, ["/my/demo1/demo1-1/deep"]);
});

test("上下方向键切换选中项时滚动区域按需跟随且只滚到刚好可见", () => {
    const {root} = mountPicker({
        notebook: "nb1",
        basePath: "/",
        paths: SAMPLE_PATHS,
        labels: BASE_LABELS,
    });
    const list = root.querySelector(".qa-lp-list");
    list.scrollTop = 0;
    list._rectTop = 100;
    list._rectHeight = 96;
    assert.equal(itemRows(root).length, 3, "默认仅展示顶层 3 行");

    // 展开 my 以获得更多行用于滚动测试
    itemByTitle(root, "my").querySelector(".qa-lp-toggle").dispatch("mousedown");
    assert.equal(itemRows(root).length, 5);
    list.scrollTop = 0;

    const input = root.querySelector(".qa-lp-input");
    const press = (key) => {
        input.dispatch("keydown", {key, keyCode: key === "ArrowDown" ? 40 : 38, bubbles: true});
        return itemRows(root).find((el) => el.className.includes("is-active"));
    };

    // 可视安全范围：top >= 104 且 bottom <= 192（上下各留 4px 内边距）
    let active = press("ArrowDown"); // index 1 -> top 132, bottom 164 (完全可见，不应滚动)
    assert.equal(list.scrollTop, 0, "选中项已在可视区域内时不滚动");

    // 第 3 行底部超出安全区，需要刚好滚到露出一行底边
    press("ArrowDown"); // index 2 -> bottom 196，超出 4px 底边距
    assert.equal(list.scrollTop, 4);
    active = press("ArrowDown"); // index 3 -> bottom = 228 - 4 = 224，超出安全底边 192 共 32
    assert.equal(list.scrollTop, 36, "向下移出可视区域时只向下滚动刚好露出的高度");

    // 继续向下到底部
    press("ArrowDown"); // index 4 -> bottom 260-36=224，再滚 32
    assert.equal(list.scrollTop, 68);
    press("ArrowDown"); // 已在最后一项，不越界
    assert.equal(list.scrollTop, 68);

    // 向上移动到顶部之外 -> 刚好滚动露出顶部
    active = press("ArrowUp"); // index 3 -> top = 100+96-68 = 128 >= 104 (可见)
    assert.equal(list.scrollTop, 68, "向上但仍在可视区域内时不滚动");
    press("ArrowUp"); // index 2 -> top = 100+64-68 = 96 < 104，需要向上滚 8px 到安全顶边
    assert.equal(list.scrollTop, 60);
    active = press("ArrowUp"); // index 1 -> top = 132 - 60 = 72 >= ... 仍在 104 下方? 72 < 104 -> 滚 32
    assert.equal(list.scrollTop, 28, "向上移出可视区域时只向上滚动刚好露出的高度");

    // 非输入框获得焦点时方向键同样生效
    list.dispatch("keydown", {key: "ArrowDown", keyCode: 40, bubbles: true});
    assert.ok(itemRows(root)[2].className.includes("is-active"));

    // 鼠标选中靠后的行后按方向键从该行继续，不跳回第一项
    const otherRow = itemByTitle(root, "other");
    otherRow.dispatch("mousedown");
    list.dispatch("keydown", {key: "ArrowUp", keyCode: 38, bubbles: true});
    const activeAfterMouse = itemRows(root).find((el) => el.className.includes("is-active"));
    assert.equal(activeAfterMouse.title, "/my/demo2");
});

test("选中路径后按 Enter 直接确认且不会重复触发，方向键高亮项即确认项", () => {
    const confirmed = [];
    const {picker, root} = mountPicker({
        notebook: "nb1",
        basePath: "/",
        paths: SAMPLE_PATHS,
        labels: BASE_LABELS,
        onEnter: (v) => confirmed.push(v.folder),
    });
    const input = root.querySelector(".qa-lp-input");

    // 点击行选中后按 Enter（不先按方向键）直接确认所选路径
    itemByTitle(root, "my").dispatch("mousedown");
    input.dispatch("keydown", {key: "Enter", keyCode: 13, bubbles: true});
    assert.deepEqual(confirmed, ["/my"]);

    // 方向键从已选中的 /my 向下移动高亮到 /my/demo1，按 Enter 确认高亮项，且与 getValue() 一致
    input.dispatch("keydown", {key: "ArrowDown", keyCode: 40, bubbles: true});
    assert.equal(root.querySelector(".is-active").title, "/my/demo1");
    input.dispatch("keydown", {key: "Enter", keyCode: 13, bubbles: true});
    assert.deepEqual(confirmed, ["/my", "/my/demo1"]);
    assert.equal(picker.getValue().folder, "/my/demo1");

    // 长按重复事件（event.repeat）不重复提交
    input.dispatch("keydown", {key: "Enter", keyCode: 13, repeat: true, bubbles: true});
    assert.equal(confirmed.length, 2, "长按 repeat 的 Enter 不重复确认");
});

test("locationPickerSource 注入的源码自包含且不含 </script>", () => {
    const src = locationPickerSource();
    assert.ok(!src.includes("</script>"));
    assert.ok(typeof new Function("return " + src)() === "function");
});

test("全局面板内嵌脚本语法有效且按先选位置、后填标题分步渲染", async () => {
    const src = locationPickerSource();
    assert.ok(src.length > 1000);

    const {panelHtml} = require("../src/global-panel");
    const html = panelHtml([
        {
            id: "act1",
            name: "新建笔记",
            inputs: [{key: "标题", label: "标题"}],
            location: {notebook: "", folder: "/"},
            locationInputs: [],
        },
    ], 1, {});

    const scriptMatch = html.match(/<script>([\s\S]*)<\/script>/);
    assert.ok(scriptMatch, "提取到全局面板脚本");

    // 用伪 DOM 在 vm 中执行全局面板脚本，验证完整步骤流转
    const doc = new FakeDocument();
    const searchInput = new FakeElement("input", doc);
    searchInput.className = "qa-search";
    const form = new FakeElement("div", doc);
    form.className = "qa-form";
    form.hidden = true;
    const list = new FakeElement("ul", doc);
    list.className = "qa-list";
    const status = new FakeElement("div", doc);
    status.className = "qa-status";
    doc.body.appendChild(searchInput);
    doc.body.appendChild(form);
    doc.body.appendChild(list);
    doc.body.appendChild(status);

    const sentRuns = [];
    const sentLocReqs = [];
    const winListeners = [];
    const mainWebContents = {send: (channel, payload) => {
        if (channel === "qa-global-run") sentRuns.push(payload);
        if (channel === "qa-global-location") sentLocReqs.push(payload);
    }};
    let locHandler = null;
    const sandbox = {
        document: {
            documentElement: doc.documentElement,
            createElement: (tag) => new FakeElement(tag, doc),
            createTextNode: (t) => { const e = new FakeElement("#text", doc); e.textContent = t; return e; },
            querySelector: (s) => ({".qa-search": searchInput, ".qa-form": form, ".qa-list": list, ".qa-status": status}[s] || doc.querySelector(s)),
            querySelectorAll: (s) => doc.querySelectorAll(s),
            activeElement: null,
        },
        window: {
            require: (name) => {
                if (name === "electron") return {ipcRenderer: {on: (ch, fn) => { if (ch === "qa-global-location-result") locHandler = fn; }}};
                if (name.startsWith("@electron")) return {
                    getCurrentWindow: () => ({id: 99, close() {}, destroy() {}}),
                    BrowserWindow: {getAllWindows: () => [{id: 1, webContents: mainWebContents}]},
                };
                return {};
            },
            close() {},
            addEventListener: (type, fn) => winListeners.push(fn),
        },
        console,
        setTimeout,
        Promise,
        Number,
        String,
        Object,
        Array,
        Error,
    };
    sandbox.window.document = sandbox.document;
    vm.createContext(sandbox);
    vm.runInContext(scriptMatch[1], sandbox);

    // 1. 列表中选中并回车执行动作
    winListeners.forEach((fn) => fn({key: "Enter", preventDefault() {}, stopPropagation() {}}));
    assert.equal(form.hidden, false);
    assert.ok(form.querySelector(".qa-lp-host"), "第 1 步先显示位置选择器");
    assert.equal(form.querySelectorAll('input[data-key]').length, 0, "第 1 步不应出现标题输入框");
    assert.equal(sentLocReqs.length, 1, "向主窗请求路径列表");

    // 2. 主窗回传路径列表
    locHandler({}, {winId: 99, ok: true, requestId: sentLocReqs[0].requestId, notebooks: [{id: "nb1", name: "笔记"}], notebook: "nb1", basePath: "/", paths: SAMPLE_PATHS});
    await new Promise((resolve) => setTimeout(resolve, 20));

    // 3. 确认位置，进入第 2 步标题输入
    form.querySelector("[data-qa-next]").click();
    assert.equal(stepOf(), "inputs");
    assert.equal(form.querySelectorAll('input[data-key]').length, 1, "第 2 步显示标题输入框");
    assert.ok(form.querySelector("[data-qa-back]"), "第 2 步有「上一步」按钮");

    // 4. 输入标题后点击「上一步」回到选路径，再确认路径：标题值保留并最终随位置一起发送
    form.querySelector('input[data-key]').value = "我的新笔记";
    form.querySelector("[data-qa-back]").click();
    assert.ok(form.querySelector(".qa-lp-host"), "上一步回到位置选择器");

    locHandler({}, {winId: 99, ok: true, requestId: sentLocReqs[sentLocReqs.length - 1].requestId, notebooks: [{id: "nb1", name: "笔记"}], notebook: "nb1", basePath: "/", paths: SAMPLE_PATHS});
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.equal(itemByTitle(form, "笔记/my/demo1"), undefined, "重新进入位置选择器时下级默认收起");
    itemByTitle(form, "笔记/my").querySelector(".qa-lp-toggle").dispatch("mousedown");
    const demo1Row = itemByTitle(form, "笔记/my/demo1");
    assert.ok(demo1Row, "第 1 步列表重新渲染出 demo1");
    demo1Row.dispatch("mousedown");
    form.querySelector("[data-qa-next]").click();

    assert.equal(stepOf(), "inputs");
    assert.equal(form.querySelector('input[data-key]').value, "我的新笔记", "返回再确认后已输入的标题被保留");
    form.querySelector("[data-qa-run]").click();
    assert.equal(sentRuns.length, 1);
    assert.equal(sentRuns[0].actionId, "act1");
    assert.equal(JSON.stringify(sentRuns[0].vars), JSON.stringify({标题: "我的新笔记"}));
    assert.equal(sentRuns[0].location.folder, "/my/demo1");

    function stepOf() { return form.querySelector("[data-qa-run]") ? "inputs" : "location"; }
});

test("全局面板列表悬停不重建 DOM 节点，鼠标点击命令能正常触发执行", async () => {
    const {panelHtml} = require("../src/global-panel");
    const html = panelHtml([
        {id: "act-1", name: "命令一", inputs: [], location: null, locationInputs: []},
        {id: "act-2", name: "命令二", inputs: [], location: null, locationInputs: []},
        {id: "act-3", name: "命令三", inputs: [{key: "内容", label: "内容"}], location: null, locationInputs: []},
    ], 1, {});

    const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
    const doc = new FakeDocument();
    const searchInput = new FakeElement("input", doc);
    searchInput.className = "qa-search";
    const form = new FakeElement("div", doc);
    form.className = "qa-form";
    form.hidden = true;
    const list = new FakeElement("ul", doc);
    list.className = "qa-list";
    const status = new FakeElement("div", doc);
    status.className = "qa-status";
    doc.body.appendChild(searchInput);
    doc.body.appendChild(form);
    doc.body.appendChild(list);
    doc.body.appendChild(status);

    const sentRuns = [];
    const winListeners = [];
    const mainWebContents = {send: (channel, payload) => { if (channel === "qa-global-run") sentRuns.push(payload); }};
    const sandbox = {
        document: {
            documentElement: doc.documentElement,
            createElement: (tag) => new FakeElement(tag, doc),
            createTextNode: (t) => { const e = new FakeElement("#text", doc); e.textContent = t; return e; },
            querySelector: (s) => ({".qa-search": searchInput, ".qa-form": form, ".qa-list": list, ".qa-status": status}[s] || doc.querySelector(s)),
            querySelectorAll: (s) => doc.querySelectorAll(s),
            activeElement: null,
        },
        window: {
            require: (name) => {
                if (name === "electron") return {ipcRenderer: {on() {}}};
                if (name.startsWith("@electron")) return {
                    getCurrentWindow: () => ({id: 99, close() {}, destroy() {}}),
                    BrowserWindow: {getAllWindows: () => [{id: 1, webContents: mainWebContents}]},
                };
                return {};
            },
            close() {},
            addEventListener: (type, fn) => { if (type === "keydown") winListeners.push(fn); },
        },
        console,
        setTimeout,
        Promise,
        Array,
        Object,
        Number,
        String,
        Error,
        Date,
    };
    sandbox.window.document = sandbox.document;
    vm.createContext(sandbox);
    vm.runInContext(script, sandbox);

    // 1. 初始渲染后，鼠标移动触发 mouseover 不应重写 innerHTML / 替换 li 节点
    assert.equal(list.children.length, 3);
    const rowBefore = list.children[1];
    list.dispatch("mouseover", {target: rowBefore, clientX: 200, clientY: 100});
    assert.equal(list.children[1], rowBefore, "悬停时列表 li 节点未被替换，mousedown/mouseup/click 才能落在同一元素上");

    // 2. 点击第 2 行立即执行对应动作
    rowBefore.dispatch("click", {target: rowBefore});
    assert.equal(sentRuns.length, 1);
    assert.equal(sentRuns[0].actionId, "act-2");
});
