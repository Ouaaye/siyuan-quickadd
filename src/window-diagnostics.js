const STORAGE_KEY = ["siyuan-quickadd", "window-diagnostics", "v1"].join(":");
const active = new Set();
let records = [];
let loaded = false;
let generation = 0;

function history() {
    if (!loaded) {
        loaded = true;
        try {
            const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
            if (Array.isArray(saved)) records = saved.slice(0, 30);
        } catch { /* Storage may be disabled. Keep this session in memory. */ }
    }
    return records;
}

function save() {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch { /* The settings view can still display in-memory records. */ }
}

function beginTiming(settings, source) {
    if (!settings?.windowDiagnostics) return null;
    const start = performance.now();
    const session = generation;
    const row = {time: new Date().toISOString(), source, pageAgeMin: Math.floor(start / 60000)};
    return {
        get stopped() { return session !== generation; },
        mark(key) {
            if (this.stopped) return;
            row[key] ??= Math.round(performance.now() - start);
            if (key === "openMs") {
                records = [row, ...history()].slice(0, 30);
                save();
            } else if (key === "reloadMs") save();
        },
        status(value) {
            if (this.stopped) return;
            row.status = value;
            save();
        },
    };
}

// Sample independently of the recovery timer. Only one probe can be pending per window.
function observeWindow(win, docId, timing, script) {
    if (timing.stopped) return;
    timing.mark("detectedMs");
    let pending = false;
    function stop(status) {
        clearInterval(timer);
        active.delete(stop);
        timing.status(status);
    }
    async function sample() {
        try {
            if (win.isDestroyed()) return stop("closed");
            if (pending) return;
            pending = true;
            const state = await win.webContents.executeJavaScript(script);
            if (!active.has(stop)) return;
            if (state.docId && state.docId !== docId) return stop("different-document");
            if (state.pageLoaded) timing.mark("pageLoadedMs");
            if (state.ready) timing.mark("siyuanReadyMs");
            if (state.ready && !state.hasLoading) timing.mark("loadingGoneMs");
            if (state.visibleEditor) timing.mark("editorMs");
            if (state.ready && !state.hasLoading && state.visibleEditor) {
                timing.mark("readyMs");
                stop("ready");
            }
        } catch { /* Navigation can interrupt a probe. */ }
        pending = false;
    }
    const deadline = performance.now() + 30000;
    const timer = setInterval(() => {
        if (performance.now() >= deadline) stop("timeout");
        else sample();
    }, 250);
    active.add(stop);
    sample();
}

function stopDiagnostics() {
    for (const stop of active) stop("stopped");
    generation++;
}

function clearHistory() {
    stopDiagnostics();
    history();
    records = [];
    save();
}

function createLogView(t) {
    const box = document.createElement("div");
    const log = document.createElement("textarea");
    log.className = "b3-text-field fn__block";
    log.readOnly = true;
    log.rows = 5;
    log.placeholder = t("emptyWindowLog");
    const refresh = () => {
        log.value = history().map(row => JSON.stringify(row)).join("\n");
    };
    refresh();
    box.appendChild(log);
    function button(label, handler) {
        const element = document.createElement("button");
        element.className = "b3-button b3-button--outline";
        element.textContent = t(label);
        element.onclick = handler;
        box.appendChild(element);
    }
    button("copyWindowLog", async () => {
        refresh();
        if (!log.value) return;
        log.select();
        try { await navigator.clipboard.writeText(log.value); } catch { /* Selected for manual copy. */ }
    });
    button("clearWindowLog", () => {
        clearHistory();
        refresh();
    });
    return box;
}

module.exports = {beginTiming, observeWindow, stopDiagnostics, createLogView};
