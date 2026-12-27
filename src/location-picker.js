/*
 * 共享的“保存位置”选择器。
 * 主窗口对话框与全局小窗共用同一份源码与同一份 CSS：
 * 主窗口 require 后直接调用，小窗把 createLocationPicker.toString() 与
 * LOCATION_PICKER_CSS 内联进页面，避免两边样式和行为再次漂移。
 *
 * 交互约定（两端一致）：
 * - 点击三角 ▸/▾：只展开/折叠子路径，不改变选中路径；
 * - 点击路径行：选中该路径并展开其子层级，不直接确认；
 * - 「上一级」按钮：返回所选路径的父级；
 * - Enter（未按方向键时）或外部确认按钮（调用 confirm()）：确认当前路径；
 * - 方向键移动高亮后按 Enter：直接确认高亮的路径。
 *
 * 注意：createLocationPicker 必须自包含，不能引用本模块作用域内的任何变量。
 */

const LOCATION_PICKER_CSS = [
    ".qa-lp,.qa-lp *{box-sizing:border-box}",
    ".qa-lp-host{display:flex;flex-direction:column;flex:1;min-height:0}",
    ".qa-lp{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}",
    ".qa-lp-row{display:flex;align-items:center;gap:8px;flex:0 0 auto}",
    ".qa-lp-label{flex:0 0 auto;font-size:12px;font-weight:600;opacity:.8}",
    ".qa-lp-select{flex:1;min-width:0;height:34px;padding:0 8px;border:1px solid var(--b3-border-color,#ddd);border-radius:6px;background:var(--b3-theme-background,transparent);color:inherit;font:inherit;outline:none}",
    ".qa-lp-base{flex:0 0 auto;font-size:12px;line-height:20px;opacity:.7;margin:0}",
    ".qa-lp-base code{padding:1px 4px;border-radius:3px;background:rgba(127,127,127,.14);font-family:var(--b3-font-family-code,monospace)}",
    ".qa-lp-input{width:100%;height:36px;flex:0 0 auto;padding:0 10px;border:1px solid var(--b3-border-color,#ddd);border-radius:6px;background:var(--b3-theme-background,transparent);color:inherit;font:inherit;outline:none}",
    ".qa-lp-select:focus,.qa-lp-input:focus{border-color:var(--b3-theme-primary,#2674b8)}",
    ".qa-lp-toolbar{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;width:100%;height:28px;min-height:28px;margin:0;padding:0;gap:8px;flex:0 0 auto}",
    ".qa-lp-tool-btn{display:inline-flex;align-items:center;justify-content:center;height:26px;min-height:26px;max-height:26px;padding:0 10px;margin:0;border:1px solid var(--b3-border-color,#ddd);border-radius:5px;background:transparent;color:inherit;font-family:inherit;font-size:12px;font-weight:400;line-height:24px;text-align:center;box-shadow:none;appearance:none;cursor:pointer;flex:0 0 auto;width:auto}",
    ".qa-lp-tool-btn.qa-lp-tool-right{margin-left:auto}",
    ".qa-lp-tool-btn:hover:not(:disabled){border-color:var(--b3-theme-primary,#2674b8);color:var(--b3-theme-primary,#2674b8)}",
    ".qa-lp-tool-btn:disabled{opacity:.45;cursor:default}",
    ".qa-lp-hint{flex:0 0 auto;font-size:12px;line-height:18px;opacity:.6;margin:0}",
    ".qa-lp-list{flex:1;min-height:120px;overflow-y:auto;overflow-x:hidden;border:1px solid var(--b3-border-color,#ddd);border-radius:6px;padding:4px;display:flex;flex-direction:column;gap:2px;margin:0;width:100%}",
    ".qa-lp-item{display:flex;flex-direction:row;align-items:center;width:100%;gap:6px;padding:6px 8px;margin:0;border-radius:6px;cursor:pointer;font-size:13px;line-height:20px}",
    ".qa-lp-item:hover{background:var(--b3-list-hover,rgba(127,127,127,.12))}",
    ".qa-lp-item.is-active{background:var(--b3-list-hover,rgba(127,127,127,.2))}",
    ".qa-lp-item.is-selected .qa-lp-name{font-weight:600;color:var(--b3-theme-primary,#2674b8)}",
    ".qa-lp-toggle{flex:0 0 auto;width:20px;height:22px;display:inline-flex;align-items:center;justify-content:center;border-radius:4px;font-size:11px;opacity:.65;user-select:none;cursor:pointer}",
    ".qa-lp-toggle:hover{background:rgba(127,127,127,.16);opacity:1}",
    ".qa-lp-toggle.is-leaf{opacity:.25;cursor:default}",
    ".qa-lp-mark{flex:0 0 auto;width:18px;text-align:center;opacity:.55}",
    ".qa-lp-name{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".qa-lp-meta{flex:0 0 auto;font-size:11px;opacity:.5;font-family:var(--b3-font-family-code,monospace)}",
    ".qa-lp-item.is-new .qa-lp-name{color:var(--b3-theme-primary,#2674b8)}",
    ".qa-lp-item.is-new .qa-lp-mark{color:var(--b3-theme-primary,#2674b8);font-weight:700;opacity:1}",
    ".qa-lp-empty{padding:24px 12px;font-size:12px;text-align:center;opacity:.6}",
].join("");

function createLocationPicker(root, options) {
    var opts = options || {};
    var labels = opts.labels || {};
    var doc = root.ownerDocument;
    var joinPath = function (value) {
        var parts = String(value == null ? "" : value).split("/").filter(function (item) {
            return item.trim().length > 0;
        });
        return "/" + parts.join("/");
    };
    var parentPathOf = function (value) {
        var normalized = joinPath(value);
        if (normalized === "/") {
            return "/";
        }
        var index = normalized.lastIndexOf("/");
        return index <= 0 ? "/" : normalized.slice(0, index);
    };
    var make = function (tag, className, text) {
        var node = doc.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text != null) {
            node.textContent = String(text);
        }
        return node;
    };

    var notebooks = (opts.notebooks || []).filter(function (item) {
        return item && item.id;
    });
    var notebook = String(opts.notebook || (notebooks[0] && notebooks[0].id) || "");
    var basePath = joinPath(opts.basePath || "/");
    var paths = [basePath].concat((Array.isArray(opts.paths) ? opts.paths : []).filter(function (item) {
        return item && item !== basePath;
    }));
    var selectedFolder = basePath;
    var expanded = {};
    var activeIndex = 0;
    var navigated = false;
    var loading = false;
    var disabled = false;
    var destroyed = false;
    var visibleRows = [];

    root.textContent = "";
    root.classList.add("qa-lp");

    var select = null;
    if (opts.showNotebook !== false) {
        var row = make("div", "qa-lp-row");
        row.appendChild(make("span", "qa-lp-label", labels.notebook || ""));
        select = make("select", "qa-lp-select");
        select.addEventListener("mousedown", function () {
            try {
                window.__qaNativeMenu = Date.now();
            } catch (e) { /* ignore */ }
        });
        select.addEventListener("focus", function () {
            try {
                window.__qaNativeMenu = Date.now();
            } catch (e) { /* ignore */ }
        });
        select.addEventListener("change", function () {
            try {
                window.__qaNativeMenu = Date.now();
            } catch (e) { /* ignore */ }
            notebook = select.value;
            reload("", false);
        });
        row.appendChild(select);
        root.appendChild(row);
    }

    var baseLine = make("div", "qa-lp-base");
    baseLine.appendChild(doc.createTextNode((labels.defaultLocation || "") + ": "));
    var baseCode = make("code");
    baseLine.appendChild(baseCode);
    root.appendChild(baseLine);

    var input = make("input", "qa-lp-input");
    input.type = "text";
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");
    input.placeholder = labels.locationPlaceholder || "";
    root.appendChild(input);

    var toolbar = make("div", "qa-lp-toolbar");
    var upBtn = make("button", "qa-lp-tool-btn", "← " + (labels.upOneLevel || "上一级"));
    upBtn.type = "button";
    var expandAllBtn = make("button", "qa-lp-tool-btn", labels.expandAll || "展开全部");
    expandAllBtn.type = "button";
    toolbar.appendChild(upBtn);
    toolbar.appendChild(expandAllBtn);
    root.appendChild(toolbar);

    root.appendChild(make("div", "qa-lp-hint", labels.locationHint || ""));

    var list = make("div", "qa-lp-list");
    root.appendChild(list);

    function notebookName(id) {
        var target = id || notebook;
        for (var i = 0; i < notebooks.length; i += 1) {
            if (notebooks[i].id === target) {
                return notebooks[i].name || "";
            }
        }
        return "";
    }

    function labelOf(path) {
        var name = notebookName();
        if (!name) {
            return path;
        }
        return path === "/" ? name : name + path;
    }

    function segmentName(path) {
        var normalized = joinPath(path);
        if (normalized === "/") {
            return notebookName() || "/";
        }
        return normalized.slice(normalized.lastIndexOf("/") + 1);
    }

    function resolveText(text) {
        if (typeof opts.resolvePath === "function") {
            return opts.resolvePath(text, basePath);
        }
        var raw = String(text || "").trim().replace(/\\/g, "/");
        var name = notebookName();
        if (name && (raw === name || raw.indexOf(name + "/") === 0)) {
            raw = raw.slice(name.length);
        }
        return joinPath(raw || basePath);
    }

    function currentFolder() {
        var raw = input.value.trim();
        if (!raw) {
            return joinPath(selectedFolder || basePath);
        }
        if (selectedFolder && raw === selectedFolder) {
            return joinPath(selectedFolder);
        }
        try {
            return resolveText(raw);
        } catch (e) {
            return joinPath(selectedFolder || basePath);
        }
    }

    function depthOf(path) {
        return path.split("/").filter(Boolean).length;
    }

    function allKnownPaths() {
        var map = {};
        var listToAdd = [basePath].concat(paths);
        listToAdd.forEach(function (item) {
            var full = joinPath(item);
            var parts = full.split("/").filter(Boolean);
            var cur = "";
            map["/"] = true;
            for (var i = 0; i < parts.length; i += 1) {
                cur += "/" + parts[i];
                map[cur] = true;
            }
        });
        map[basePath] = true;
        return Object.keys(map);
    }

    function buildChildrenMap(all) {
        var childrenMap = {};
        all.forEach(function (path) {
            if (path === "/") {
                return;
            }
            var parent = parentPathOf(path);
            if (!childrenMap[parent]) {
                childrenMap[parent] = [];
            }
            childrenMap[parent].push(path);
        });
        Object.keys(childrenMap).forEach(function (key) {
            childrenMap[key].sort(function (a, b) {
                return a.localeCompare(b, "zh", {numeric: true, sensitivity: "base"});
            });
        });
        return childrenMap;
    }

    function isExpanded(path) {
        if (Object.prototype.hasOwnProperty.call(expanded, path)) {
            return !!expanded[path];
        }
        // 默认只列出顶层路径，子层级一律收起，由用户手动展开
        return path === "/";
    }

    function revealPath(target) {
        var cur = parentPathOf(target);
        expanded["/"] = true;
        while (cur && cur !== "/") {
            expanded[cur] = true;
            cur = parentPathOf(cur);
        }
        expanded[parentPathOf(target)] = true;
    }

    function resetExpandedForBase() {
        expanded = {"/": true};
    }

    function isSearching() {
        var raw = input.value.trim();
        return !!raw && raw !== selectedFolder;
    }

    function computeRows() {
        var all = allKnownPaths();
        var knownMap = {};
        all.forEach(function (item) { knownMap[item] = true; });
        var childrenMap = buildChildrenMap(all);
        var rows = [];

        if (isSearching()) {
            var keyword = input.value.trim().toLocaleLowerCase();
            var errorText = "";
            var customPath = "";
            try {
                customPath = resolveText(input.value.trim());
            } catch (e) {
                errorText = (e && e.message) || labels.invalidPath || "";
            }
            var matches = all.filter(function (path) {
                return path.toLocaleLowerCase().indexOf(keyword) >= 0
                    || labelOf(path).toLocaleLowerCase().indexOf(keyword) >= 0;
            });
            matches.sort(function (a, b) {
                return depthOf(a) - depthOf(b) || a.localeCompare(b, "zh", {numeric: true, sensitivity: "base"});
            });
            matches.forEach(function (path) {
                rows.push({path: path, isNew: false, hasChildren: !!(childrenMap[path] && childrenMap[path].length), depth: depthOf(path), errorText: ""});
            });
            if (customPath && !knownMap[customPath]) {
                rows.unshift({path: customPath, isNew: true, hasChildren: false, depth: depthOf(customPath), errorText: ""});
            } else if (errorText && !rows.length) {
                rows.errorText = errorText;
            }
            rows.errorText = rows.errorText || errorText;
            return rows;
        }

        function walk(path, depth) {
            var hasChildren = !!(childrenMap[path] && childrenMap[path].length);
            rows.push({path: path, isNew: false, hasChildren: hasChildren, depth: depth, expanded: isExpanded(path)});
            if (isExpanded(path) && childrenMap[path]) {
                childrenMap[path].forEach(function (child) {
                    walk(child, depth + 1);
                });
            }
        }
        walk(basePath, 0);
        return rows;
    }

    function scrollActiveToView() {
        var active = list.querySelector(".is-active");
        if (!active || typeof active.getBoundingClientRect !== "function") {
            return;
        }
        var listRect = list.getBoundingClientRect();
        var itemRect = active.getBoundingClientRect();
        var pad = 4;
        if (itemRect.top < listRect.top + pad) {
            list.scrollTop += itemRect.top - (listRect.top + pad);
        } else if (itemRect.bottom > listRect.bottom - pad) {
            list.scrollTop += itemRect.bottom - (listRect.bottom - pad);
        }
    }

    function render(revealActive) {
        if (destroyed) {
            return;
        }
        if (select) {
            if (select.options.length !== notebooks.length) {
                select.textContent = "";
                notebooks.forEach(function (item) {
                    var option = make("option", "", item.name);
                    option.value = item.id;
                    select.appendChild(option);
                });
            }
            select.value = notebook;
        }
        var name = notebookName();
        baseCode.textContent = name ? (basePath === "/" ? name : name + basePath) : basePath;

        var rows = computeRows();
        visibleRows = rows;
        if (activeIndex > visibleRows.length - 1) {
            activeIndex = Math.max(0, visibleRows.length - 1);
        }
        if (activeIndex < 0) {
            activeIndex = 0;
        }

        var curFolder = currentFolder();
        var parentOfCur = parentPathOf(curFolder);
        upBtn.disabled = disabled || loading || curFolder === "/" || parentOfCur === curFolder;
        upBtn.title = parentOfCur === "/" ? "" : parentOfCur;

        var anyCollapsed = rows.some(function (item) { return item.hasChildren && !item.expanded; });
        expandAllBtn.disabled = disabled || loading || isSearching();
        expandAllBtn.textContent = anyCollapsed ? (labels.expandAll || "展开全部") : (labels.collapseAll || "收起全部");

        list.textContent = "";
        if (loading) {
            list.appendChild(make("div", "qa-lp-empty", labels.loadingPaths || ""));
        } else if (!rows.length) {
            list.appendChild(make("div", "qa-lp-empty", rows.errorText || labels.noMatchingPaths || ""));
        } else {
            rows.forEach(function (rowInfo, index) {
                var path = rowInfo.path;
                var isSelected = path === selectedFolder || path === curFolder;
                var isActive = index === activeIndex && navigated || !navigated && isSelected;
                var classes = "qa-lp-item";
                if (isActive) {
                    classes += " is-active";
                }
                if (isSelected) {
                    classes += " is-selected";
                }
                if (rowInfo.isNew) {
                    classes += " is-new";
                }
                var item = make("div", classes);
                item.title = labelOf(path);

                if (!rowInfo.isNew) {
                    var indent = isSearching() ? 0 : Math.max(0, rowInfo.depth - depthOf(basePath) - 1);
                    if (indent > 0) {
                        var spacer = make("span", "");
                        spacer.style.flex = "0 0 auto";
                        spacer.style.width = (Math.min(indent, 12) * 14) + "px";
                        item.appendChild(spacer);
                    }
                    var toggle = make("span", "qa-lp-toggle" + (rowInfo.hasChildren ? "" : " is-leaf"),
                        rowInfo.hasChildren ? (rowInfo.expanded ? "▾" : "▸") : "·");
                    if (rowInfo.hasChildren) {
                        toggle.title = rowInfo.expanded ? (labels.collapseFolder || "折叠子路径") : (labels.expandFolder || "展开子路径");
                        toggle.addEventListener("mousedown", function (event) {
                            event.preventDefault();
                            event.stopPropagation();
                            expanded[path] = !isExpanded(path);
                            render();
                        });
                    }
                    item.appendChild(toggle);
                } else {
                    item.appendChild(make("span", "qa-lp-mark", "＋"));
                }

                var displayName = rowInfo.isNew
                    ? String(labels.createPath || "{path}").replace("{path}", labelOf(path))
                    : (isSearching() || rowInfo.isNew ? labelOf(path) : segmentName(path));
                item.appendChild(make("span", "qa-lp-name", displayName));

                var metaText = "";
                if (rowInfo.isNew) {
                    metaText = labels.createWithEnter || "";
                } else if (path === selectedFolder) {
                    metaText = labels.selectedLabel || "已选";
                } else if (path === basePath) {
                    metaText = labels.defaultLocation || "";
                } else if (isSearching()) {
                    metaText = labels.existingPath || "";
                }
                item.appendChild(make("span", "qa-lp-meta", metaText));

                item.addEventListener("mousedown", function (event) {
                    event.preventDefault();
                    selectPath(path, true);
                });
                list.appendChild(item);
            });
            if (revealActive) {
                scrollActiveToView();
            }
        }
        if (typeof opts.onChange === "function") {
            opts.onChange({notebook: notebook, folder: currentFolder()});
        }
    }

    function selectPath(path, expandChildren) {
        if (loading || !path) {
            return;
        }
        selectedFolder = joinPath(path);
        input.value = selectedFolder;
        navigated = false;
        if (expandChildren) {
            expanded[selectedFolder] = true;
            revealPath(selectedFolder);
        }
        var rows = computeRows();
        var found = rows.findIndex(function (item) { return item.path === selectedFolder; });
        activeIndex = found >= 0 ? found : 0;
        render();
    }

    function confirmSelection(folder) {
        if (loading || disabled || destroyed) {
            return;
        }
        var target = folder ? joinPath(folder) : currentFolder();
        selectedFolder = target;
        input.value = target;
        if (typeof opts.onEnter === "function") {
            opts.onEnter({notebook: notebook, folder: target});
        }
    }

    function applyLoaded(result) {
        if (Array.isArray(result)) {
            paths = [basePath].concat(result.filter(function (item) {
                return item && item !== basePath;
            }));
            return;
        }
        if (!result || typeof result !== "object") {
            return;
        }
        if (Array.isArray(result.notebooks) && result.notebooks.length) {
            notebooks = result.notebooks.filter(function (item) {
                return item && item.id;
            });
        }
        if (result.notebook) {
            notebook = String(result.notebook);
        }
        if (typeof result.basePath === "string" && result.basePath) {
            basePath = joinPath(result.basePath);
            selectedFolder = basePath;
            input.value = basePath;
        }
        var source = Array.isArray(result.paths) ? result.paths : [basePath];
        paths = [basePath].concat(source.filter(function (item) {
            return item && item !== basePath;
        }));
    }

    function reload(nextNotebook, keepInput) {
        if (!opts.loadPaths) {
            if (nextNotebook) {
                notebook = String(nextNotebook);
            }
            render();
            return Promise.resolve();
        }
        if (nextNotebook) {
            notebook = String(nextNotebook);
        }
        if (!keepInput) {
            basePath = "/";
            selectedFolder = "/";
            input.value = "";
        }
        resetExpandedForBase();
        activeIndex = 0;
        navigated = false;
        loading = true;
        render();
        return Promise.resolve(opts.loadPaths(notebook)).then(function (result) {
            if (destroyed) {
                return;
            }
            loading = false;
            applyLoaded(result);
            resetExpandedForBase();
            render();
            if (typeof opts.onLoaded === "function") {
                opts.onLoaded({notebook: notebook, basePath: basePath});
            }
        }).catch(function (error) {
            loading = false;
            render();
            if (typeof opts.onError === "function") {
                opts.onError(error);
            }
        });
    }

    upBtn.addEventListener("click", function () {
        if (loading) {
            return;
        }
        var cur = currentFolder();
        var parent = parentPathOf(cur);
        if (parent !== cur) {
            selectedFolder = parent;
            input.value = parent;
            revealPath(parent);
            activeIndex = 0;
            navigated = false;
            render();
        }
        input.focus();
    });

    expandAllBtn.addEventListener("click", function () {
        if (loading) {
            return;
        }
        var anyCollapsed = visibleRows.some(function (item) { return item.hasChildren && !item.expanded; });
        var all = allKnownPaths();
        all.forEach(function (path) {
            expanded[path] = anyCollapsed;
        });
        render();
    });

    input.addEventListener("input", function () {
        activeIndex = 0;
        navigated = false;
        render();
    });
    root.addEventListener("keydown", function (event) {
        if (destroyed || event.isComposing || event.keyCode === 229) {
            return;
        }
        if (select && event.target === select && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            return;
        }
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (event.stopPropagation) {
                event.stopPropagation();
            }
            if (visibleRows.length) {
                navigated = true;
                activeIndex = Math.min(activeIndex + 1, visibleRows.length - 1);
                render(true);
            }
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (event.stopPropagation) {
                event.stopPropagation();
            }
            if (visibleRows.length) {
                navigated = true;
                activeIndex = Math.max(activeIndex - 1, 0);
                render(true);
            }
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (event.stopPropagation) {
                event.stopPropagation();
            }
            if (event.repeat || loading || disabled) {
                return;
            }
            if (navigated && visibleRows[activeIndex]) {
                confirmSelection(visibleRows[activeIndex].path);
                return;
            }
            confirmSelection(currentFolder());
        }
    });

    resetExpandedForBase();
    render();
    if (opts.loadPaths) {
        void reload(notebook, true);
    }

    return {
        element: root,
        focus: function () {
            if (!input.disabled) {
                input.focus();
            }
        },
        confirm: function () {
            confirmSelection(currentFolder());
        },
        goUp: function () {
            if (upBtn.click) {
                upBtn.click();
            }
        },
        setDisabled: function (value) {
            disabled = !!value;
            if (select) {
                select.disabled = disabled;
            }
            input.disabled = disabled;
            list.style.pointerEvents = disabled ? "none" : "";
            list.style.opacity = disabled ? ".6" : "";
            render();
        },
        setNotebooks: function (list, current) {
            notebooks = (list || []).filter(function (item) {
                return item && item.id;
            });
            if (current) {
                notebook = String(current);
            }
            if (!notebooks.some(function (item) { return item.id === notebook; })) {
                notebook = notebooks[0] ? notebooks[0].id : "";
            }
            render();
        },
        setBasePath: function (path) {
            basePath = joinPath(path || "/");
            selectedFolder = basePath;
            render();
        },
        setBasePathAndValue: function (path) {
            basePath = joinPath(path || "/");
            selectedFolder = basePath;
            input.value = basePath;
            activeIndex = 0;
            resetExpandedForBase();
            render();
        },
        setPaths: function (list) {
            paths = [basePath].concat((Array.isArray(list) ? list : []).filter(function (item) {
                return item && item !== basePath;
            }));
            activeIndex = 0;
            render();
        },
        getValue: function () {
            return {notebook: notebook, folder: currentFolder()};
        },
        getNotebookName: function () {
            return notebookName();
        },
        setValue: function (path) {
            selectPath(path || basePath, false);
        },
        reload: function (nextNotebook, keepInput) {
            return reload(nextNotebook, keepInput);
        },
        isReady: function () {
            return !loading && !disabled && !!notebook;
        },
        destroy: function () {
            destroyed = true;
        },
    };
}

function locationPickerSource() {
    return "(" + createLocationPicker.toString() + ")";
}

module.exports = {createLocationPicker, locationPickerSource, LOCATION_PICKER_CSS};
