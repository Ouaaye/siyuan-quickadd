
function normalizeHotkey(value) {
    const parts = String(value || "").toLowerCase().replace(/\s+/g, "").split("+").filter(Boolean);
    if (!parts.length) {
        return "";
    }
    const mods = new Set();
    let key = "";
    parts.forEach((part) => {
        if (["ctrl", "control", "ctl"].includes(part)) {
            mods.add("ctrl");
        } else if (["alt", "option", "opt"].includes(part)) {
            mods.add("alt");
        } else if (["shift"].includes(part)) {
            mods.add("shift");
        } else if (["meta", "cmd", "command", "win", "super"].includes(part)) {
            mods.add("meta");
        } else {
            key = part;
        }
    });
    const order = ["ctrl", "alt", "shift", "meta"];
    return order.filter((item) => mods.has(item)).concat(key ? [key] : []).join("+");
}

function toSiYuanHotkey(value) {
    const parts = normalizeHotkey(value).split("+");
    const key = parts.pop();
    const modifiers = {ctrl: "⌃", alt: "⌥", shift: "⇧", meta: "⌘"};
    if (!key || Object.hasOwn(modifiers, key) || !parts.some((part) => part !== "shift")) {
        return "";
    }
    const specialKeys = {
        arrowleft: "←", arrowup: "↑", arrowright: "→", arrowdown: "↓",
        tab: "⇥", backspace: "⌫", delete: "⌦", enter: "↩", space: "Space",
        escape: "Escape", home: "Home", end: "End", pageup: "PageUp", pagedown: "PageDown",
    };
    const nativeKey = Object.hasOwn(specialKeys, key) ? specialKeys[key] : (/^(?:.|f\d{1,2})$/iu.test(key) ? key.toUpperCase() : "");
    return nativeKey ? parts.map((part) => modifiers[part]).join("") + nativeKey : "";
}


module.exports = {
    normalizeHotkey,
    toSiYuanHotkey,
};
