const zh = require("../i18n/zh_CN.json");
const en = require("../i18n/en_US.json");

let messages = zh;
let fallback = zh;

function configureI18n(hostMessages, language) {
    fallback = /^zh(?:[-_]|$)/i.test(language || "zh") ? zh : en;
    messages = hostMessages || fallback;
}

function t(key, values = {}) {
    const message = messages[key] ?? fallback[key] ?? en[key] ?? key;
    return message.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (placeholder, name) =>
        Object.hasOwn(values, name) ? String(values[name]) : placeholder);
}

module.exports = {configureI18n, t};
