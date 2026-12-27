
const {t} = require("./i18n");
const {hostRequire} = require("./host");
const {fetchSyncPost} = hostRequire();
const {delay, trimSlashes, joinHPath, formatDate} = require("./utils");

async function post(path, payload) {
    return fetchSyncPost(path, payload || {});
}

async function postOk(path, payload) {
    const response = await post(path, payload);
    if (!response || response.code !== 0) {
        throw new Error((response && response.msg) || t("requestFailed", {path}));
    }
    return response.data;
}

const documentCapabilitiesCache = new Map();

async function getDocumentCapabilities(notebook) {
    if (documentCapabilitiesCache.has(notebook)) {
        return documentCapabilitiesCache.get(notebook);
    }
    const data = await postOk("/api/notebook/getNotebookConf", {notebook: notebook});
    const capabilities = (data && data.documentCapabilities) || null;
    if (capabilities && capabilities.structuredPaths && capabilities.indexState === "ready") {
        documentCapabilitiesCache.set(notebook, capabilities);
    }
    return capabilities;
}

async function listNotebooks() {
    const data = await postOk("/api/notebook/lsNotebooks", {});
    const notebooks = (data && data.notebooks) || [];
    return notebooks.filter((item) => !item.closed);
}

async function listTemplateFiles() {
    const out = [];
    const walk = async (dir, prefix) => {
        let items = [];
        try {
            items = await postOk("/api/file/readDir", {path: dir});
        } catch (e) {
            return;
        }
        for (const item of items || []) {
            if (item.isDir) {
                await walk(dir + "/" + item.name, prefix + item.name + "/");
            } else if (/\.md$/i.test(item.name)) {
                out.push(prefix + item.name);
            }
        }
    };
    await walk("/data/templates", "");
    return out.sort((a, b) => a.localeCompare(b, "zh"));
}

function displayNotebookPath(notebookName, hpath) {
    const notebook = trimSlashes(notebookName);
    const path = trimSlashes(hpath);
    if (!notebook) {
        return hpath === "/" ? "/" : "/" + path;
    }
    return path ? notebook + "/" + path : notebook;
}

function resolveFolderChoicePath(basePath, input, notebookName) {
    const base = joinHPath(basePath || "/");
    let text = String(input || "").trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    const notebook = trimSlashes(notebookName);
    if (notebook) {
        if (text === notebook) {
            text = "";
        } else if (text.startsWith(notebook + "/")) {
            text = text.slice(notebook.length + 1);
        }
    }
    const baseRel = trimSlashes(base);
    if (baseRel && (text === baseRel || text.startsWith(baseRel + "/"))) {
        return "/" + text;
    }
    const parts = text.split("/").filter(Boolean);
    if (parts.some((part) => part === "." || part === "..")) {
        throw new Error(t("invalidPathSegments"));
    }
    return joinHPath(base, parts.join("/"));
}

async function listDocPathsUnder(notebook, folder) {
    const base = joinHPath(folder || "/");
    if (!notebook) {
        return [base];
    }
    const box = String(notebook).replace(/'/g, "''");
    const pathSql = base.replace(/'/g, "''");
    const likeSql = pathSql.replace(/\\/g, "\\\\").replace(/%/g, "\\%").replace(/_/g, "\\_");
    const where = base === "/" ? "" : ` and (hpath = '${pathSql}' or hpath like '${likeSql}/%' escape '\\')`;
    const rows = await postOk("/api/query/sql", {
        stmt: `select hpath from blocks where type = 'd' and box = '${box}'${where} order by hpath asc limit -1`,
    });
    const paths = new Set([base]);
    (rows || []).forEach((row) => {
        const hpath = row && row.hpath ? String(row.hpath) : "";
        if (hpath && (base === "/" || hpath === base || hpath.startsWith(base + "/"))) {
            paths.add(hpath);
        }
    });
    const rest = Array.from(paths).filter((item) => item !== base)
        .sort((a, b) => a.localeCompare(b, "zh", {numeric: true, sensitivity: "base"}));
    return [base].concat(rest);
}

async function getIDsByHPath(notebook, hpath) {
    const data = await postOk("/api/filetree/getIDsByHPath", {notebook: notebook, path: hpath});
    return Array.isArray(data) ? data : [];
}

function isDocumentMetadataPending(error) {
    return /document metadata is not ready|indexing/i.test(String((error && error.message) || error || ""));
}

async function findDocIds(notebook, hpath) {
    try {
        return await getIDsByHPath(notebook, hpath);
    } catch (e) {
        return [];
    }
}

async function waitForDocPath(notebook, hpath, timeout) {
    const deadline = Date.now() + (timeout || 1800);
    do {
        const ids = await findDocIds(notebook, hpath);
        if (ids.length) {
            return ids[0];
        }
        if (Date.now() >= deadline) {
            break;
        }
        await delay(60);
    } while (true);
    return "";
}

function newNodeId() {
    const alphabet = "0123456789abcdefghijklmnopqrstuvwxyz";
    let suffix = "";
    try {
        const bytes = new Uint8Array(7);
        window.crypto.getRandomValues(bytes);
        suffix = Array.from(bytes, (value) => alphabet[value % alphabet.length]).join("");
    } catch (e) {
        for (let index = 0; index < 7; index++) {
            suffix += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        }
    }
    return formatDate(new Date(), "YYYYMMDDHHmmss") + "-" + suffix;
}

async function createDocStructured(notebook, hpath, markdown) {
    const parts = trimSlashes(hpath).split("/").filter(Boolean);
    if (!parts.length) {
        throw new Error(t("emptyDocumentPath"));
    }
    const resolution = await postOk("/api/filetree/resolveDocPath", {
        notebook: notebook,
        start: {kind: "root"},
        segments: parts,
    });
    if (resolution && resolution.status === "resolved" && resolution.resolved && resolution.resolved.id) {
        return resolution.resolved.id;
    }
    if (!resolution || !["missing", "resolved"].includes(resolution.status)) {
        throw new Error(t("ambiguousPath", {path: hpath}));
    }

    let parentId = resolution.resolved && resolution.resolved.id ? resolution.resolved.id : null;
    let startIndex = Number(resolution.nextIndex);
    if (!Number.isInteger(startIndex) || startIndex < 0 || startIndex >= parts.length) {
        startIndex = resolution.resolved && Array.isArray(resolution.resolved.segments)
            ? resolution.resolved.segments.length
            : 0;
    }
    let createdId = "";
    for (let index = startIndex; index < parts.length; index++) {
        const id = newNodeId();
        const data = await postOk("/api/filetree/createDocByParent", {
            notebook: notebook,
            parentID: parentId,
            id: id,
            title: {format: "plain", text: parts[index]},
            markdown: index === parts.length - 1 ? (markdown == null ? "" : String(markdown)) : "",
        });
        createdId = data && data.id ? data.id : id;
        parentId = createdId;
    }
    if (!createdId) {
        throw new Error(t("createPathFailed", {path: hpath}));
    }
    return createdId;
}

async function createDocRaw(notebook, hpath, markdown) {
    const capabilities = await getDocumentCapabilities(notebook);
    if (capabilities && capabilities.structuredPaths) {
        if (capabilities.indexState !== "ready") {
            throw new Error("document metadata is not ready: 笔记本索引尚未就绪");
        }
        if (Array.isArray(capabilities.titleFormats) && !capabilities.titleFormats.includes("plain")) {
            throw new Error(t("unsupportedPlainTitle"));
        }
        return await createDocStructured(notebook, hpath, markdown);
    }
    return await postOk("/api/filetree/createDocWithMd", {
        notebook: notebook,
        path: hpath,
        markdown: markdown == null ? "" : String(markdown),
    });
}

async function createDocStep(notebook, hpath, markdown) {
    let lastError = null;
    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            return await createDocRaw(notebook, hpath, markdown);
        } catch (e) {
            lastError = e;
            const ids = await findDocIds(notebook, hpath);
            if (ids.length) {
                return ids[0];
            }
            if (!isDocumentMetadataPending(e) || attempt === 4) {
                throw e;
            }
            await delay(100 * (attempt + 1));
        }
    }
    throw lastError || new Error(t("documentCreationFailed"));
}

async function ensureParentDocs(notebook, hpath) {
    const parts = trimSlashes(hpath).split("/").filter(Boolean);
    if (parts.length <= 1) {
        return;
    }
    for (let index = 1; index < parts.length; index++) {
        const parentPath = joinHPath.apply(null, parts.slice(0, index));
        if (await waitForDocPath(notebook, parentPath, 350)) {
            continue;
        }
        await createDocStep(notebook, parentPath, "");
        await waitForDocPath(notebook, parentPath, 1800);
    }
}

async function createDoc(notebook, hpath, markdown, options) {
    const opts = options || {};
    if (opts.allowDuplicate) {
        // 强制新建叶子文档：绝不通过 findDocIds 返回已有同名文档 ID；父目录复用逻辑不受影响
        return await createLeafDuplicate(notebook, hpath, markdown);
    }
    try {
        return await createDocRaw(notebook, hpath, markdown);
    } catch (e) {
        if (!isDocumentMetadataPending(e)) {
            throw e;
        }
        const existing = await findDocIds(notebook, hpath);
        if (existing.length) {
            return existing[0];
        }
        await ensureParentDocs(notebook, hpath);
        return await createDocStep(notebook, hpath, markdown);
    }
}

async function createLeafDuplicate(notebook, hpath, markdown) {
    const capabilities = await getDocumentCapabilities(notebook);
    if (capabilities && capabilities.structuredPaths) {
        if (capabilities.indexState !== "ready") {
            throw new Error("document metadata is not ready: 笔记本索引尚未就绪");
        }
        if (Array.isArray(capabilities.titleFormats) && !capabilities.titleFormats.includes("plain")) {
            throw new Error(t("unsupportedPlainTitle"));
        }
        const normalized = joinHPath(hpath);
        const leafTitle = trimSlashes(normalized).split("/").filter(Boolean).pop();
        const folder = parentHPath(normalized);
        // 只对父目录解析/创建（父目录同名照旧复用），跳过对完整 hpath 的 resolveDocPath
        let parentId = await resolveFolderParentId(notebook, folder);
        let lastError = null;
        for (let attempt = 0; attempt < 5; attempt++) {
            try {
                const data = await postOk("/api/filetree/createDocByParent", {
                    notebook: notebook,
                    parentID: parentId,
                    id: newNodeId(),
                    title: {format: "plain", text: leafTitle},
                    markdown: markdown == null ? "" : String(markdown),
                });
                const createdId = data && data.id;
                if (!createdId) {
                    throw new Error(t("documentCreationFailed"));
                }
                return createdId;
            } catch (e) {
                lastError = e;
                if (!isDocumentMetadataPending(e) || attempt === 4) {
                    throw e;
                }
                await delay(100 * (attempt + 1));
                // 元数据未就绪时重新解析父目录 ID，绝不复用已有同名叶子
                parentId = await resolveFolderParentId(notebook, folder).catch(() => parentId);
            }
        }
        throw lastError || new Error(t("documentCreationFailed"));
    }
    // 非结构化分支：重试只针对 createDocWithMd 本身，绝不走 findDocIds 复用旧文档
    let lastError = null;
    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            return await postOk("/api/filetree/createDocWithMd", {
                notebook: notebook,
                path: hpath,
                markdown: markdown == null ? "" : String(markdown),
            });
        } catch (e) {
            lastError = e;
            if (!isDocumentMetadataPending(e) || attempt === 4) {
                throw e;
            }
            await delay(100 * (attempt + 1));
        }
    }
    throw lastError || new Error(t("documentCreationFailed"));
}

function parentHPath(hpath) {
    const value = String(hpath || "");
    const index = value.lastIndexOf("/");
    return index <= 0 ? "/" : value.slice(0, index);
}

async function resolveFolderParentId(notebook, folder) {
    const normalized = joinHPath(folder || "/");
    if (normalized === "/") {
        return null;
    }
    const segments = trimSlashes(normalized).split("/").filter(Boolean);
    const resolution = await postOk("/api/filetree/resolveDocPath", {
        notebook: notebook,
        start: {kind: "root"},
        segments: segments,
    });
    if (resolution && resolution.status === "resolved" && resolution.resolved && resolution.resolved.id) {
        return resolution.resolved.id;
    }
    // 目标父目录尚未建为文档时，按现有规则补齐父目录文档后再解析身份
    await createDoc(notebook, normalized, "");
    const retry = await postOk("/api/filetree/resolveDocPath", {
        notebook: notebook,
        start: {kind: "root"},
        segments: segments,
    });
    if (retry && retry.status === "resolved" && retry.resolved && retry.resolved.id) {
        return retry.resolved.id;
    }
    throw new Error(t("createPathFailed", {path: normalized}));
}

async function createUntitledDoc(notebook, folder, markdown) {
    const base = joinHPath(folder || "/");
    const capabilities = await getDocumentCapabilities(notebook).catch(() => null);
    if (capabilities && capabilities.structuredPaths) {
        const parentId = await resolveFolderParentId(notebook, base);
        let lastError = null;
        for (let attempt = 0; attempt < 5; attempt++) {
            try {
                const data = await postOk("/api/filetree/createDocByParent", {
                    notebook: notebook,
                    parentID: parentId,
                    id: newNodeId(),
                    title: {format: "plain", text: ""},
                    markdown: markdown == null ? "" : String(markdown),
                });
                const doc = (data && data.document) || {};
                return {
                    id: data && data.id || doc.id || "",
                    title: (doc.title && doc.title.text) || "",
                    path: doc.displayPath || "",
                };
            } catch (e) {
                lastError = e;
                if (!isDocumentMetadataPending(e) || attempt === 4) {
                    throw e;
                }
                await delay(100 * (attempt + 1));
            }
        }
        throw lastError || new Error(t("documentCreationFailed"));
    }
    const kernelLang = (typeof window !== "undefined" && window.siyuan && window.siyuan.languages
        && window.siyuan.languages._kernel) || {};
    const untitledName = kernelLang[16] || "未命名文档";
    const id = await postOk("/api/filetree/createDocWithMd", {
        notebook: notebook,
        path: joinHPath(base, untitledName),
        titleEmpty: true,
        markdown: markdown == null ? "" : String(markdown),
    });
    // createDocWithMd 仅返回 id；用即时接口核实标题与完整逻辑路径（不走有延迟的 SQL）
    let actualTitle = untitledName;
    let actualPath = "";
    try {
        const info = await postOk("/api/block/getBlockInfo", {id: id});
        if (info && info.rootTitle) {
            actualTitle = info.rootTitle;
        }
    } catch (e) { /* ignore */ }
    try {
        const hpath = await postOk("/api/filetree/getHPathByID", {id: id});
        if (hpath && typeof hpath === "string") {
            actualPath = hpath;
        }
    } catch (e) { /* ignore */ }
    if (!actualPath) {
        actualPath = joinHPath(base, actualTitle || untitledName);
    }
    return {id: id, title: actualTitle, path: actualPath};
}

async function createDailyNote(notebook) {
    const appId = (window.siyuan && window.siyuan.ws && window.siyuan.ws.app && window.siyuan.ws.app.appId) || "";
    const data = await postOk("/api/filetree/createDailyNote", {notebook: notebook, app: appId});
    return data && data.id;
}

async function renderKernelTemplate(absPath, id, content) {
    const payload = {path: absPath, id: id};
    if (typeof content === "string") {
        payload.content = content;
        payload.preview = true;
    }
    const data = await postOk("/api/template/render", payload);
    return (data && data.content) || "";
}

module.exports = {
    post,
    postOk,
    getDocumentCapabilities,
    listNotebooks,
    listTemplateFiles,
    displayNotebookPath,
    resolveFolderChoicePath,
    listDocPathsUnder,
    getIDsByHPath,
    isDocumentMetadataPending,
    findDocIds,
    waitForDocPath,
    newNodeId,
    createDocStructured,
    createDocRaw,
    createDocStep,
    ensureParentDocs,
    createDoc,
    createUntitledDoc,
    createDailyNote,
    renderKernelTemplate,
};
