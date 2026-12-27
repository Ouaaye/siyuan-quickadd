# QuickAdd for SiYuan

English · [简体中文](README.zh-CN.md)

Inspired by [Obsidian QuickAdd](https://github.com/chhoumann/quickadd), this SiYuan plugin lets you capture an idea, create a note, or run a sequence of actions with one click or shortcut.

> QuickAdd `1.3.1` targets SiYuan on Windows, macOS, Linux, and HarmonyOS. Windows desktop is tested; macOS and Linux still need testing.
>
> **HarmonyOS is only partially supported**: SiYuan on HarmonyOS uses a mobile architecture (not Electron) and does not support separate app windows. Core features (the toolbar ⚡ panel, Capture, Create document, Macro, action management, and variables) work on HarmonyOS, but the **global shortcut floating panel relies on an Electron `BrowserWindow` and cannot be supported on HarmonyOS by design**.

## Actions

| Action | What it does |
| --- | --- |
| **Capture** | Insert Markdown at the cursor or write it to the current document, a specified document, or today's daily note. |
| **Create document** | Create a document from inline Markdown or a SiYuan template file. Configure the title and location, or choose a location each time you run the action. |
| **Macro** | Run several actions in order. Enter each variable once. |
| **Choose actions** | Pick one action or select several and run them in the configured order. |

Click the lightning icon in the toolbar or press `Ctrl+Alt+Q` to open the QuickAdd panel. Use the arrow keys to select an action, `Enter` to run it, and `Esc` to close the panel. You can also search for QuickAdd in the command palette (`Alt+Shift+P` by default) or type `/` in the editor.

Customize the panel shortcut and individual action shortcuts in SiYuan under **Settings → Shortcuts → Plugins**.

You can also bind a **global shortcut** for **Open QuickAdd global panel** there (unbound by default; desktop only, not supported on HarmonyOS). When SiYuan is not focused, pressing that global shortcut opens a small always-on-top floating window to run actions. Actions that choose a location at runtime ask for the save location first (**Next**), then for the title and other inputs (with **Back** to change the location while keeping your typed title). When SiYuan is already focused, the same shortcut opens the normal QuickAdd panel instead. The floating window defaults to `560×675` (minimum `360×380`) and remembers the size and position you resize or move it to, both larger and smaller.

QuickAdd restores missing shortcut entries after SiYuan 3.8.x configuration synchronization and preserves custom bindings. If the default shortcut still does not fire, confirm or reassign it under **Settings → Shortcuts → Plugins → QuickAdd**.

## Installation

Install **QuickAdd** from the SiYuan Bazaar. For a manual installation, extract `package.zip` into `<workspace>/data/plugins/siyuan-quickadd` so `plugin.json` sits directly inside that directory. The [manual installation section](README.zh-CN.md#安装) shows the `petals.json` entry and reload steps.

## Quick start

Open QuickAdd from the toolbar. A fresh installation includes two example actions:

- **Quick capture** appends a line in the form `- HH:mm Content` to the current document.
- **New note** creates a document at the notebook root using the date and your title.

Use **Manage actions** to add, edit, reorder, enable, disable, import, or export actions. Saved action names, group names, and templates keep their original wording when you switch the interface language.

Open QuickAdd settings from the command palette by searching **Open QuickAdd settings**, by right-clicking the ⚡ toolbar button, or from the gear beside QuickAdd under **Settings → Bazaar → Downloaded → Plugins**.

## Variables

Use variables in content, titles, and paths. In the action editor, compact variable chips appear directly under supported inputs (hover for a tooltip; click a chip to insert at the cursor, or copy it when no input was focused), and the **Variable reference table** at the bottom of the form can be expanded for the full grouped table.

| Variable | Value |
| --- | --- |
| `{{date}}` / `{{DATE}}` | Current date, for example `2026-11-08` |
| `{{date:YYYY-MM-DD}}` | Custom format. Supported tokens include `YYYY YY MM M DD D HH H mm m ss s SSS ddd dddd`. Use `[text]` to include literal text. |
| `{{time}}` / `{{TIME}}` | Current time, for example `09:30` |
| `{{datetime}}` | Current date and time |
| `{{input:prompt}}` / `{{VALUE:prompt}}` | Ask for a value before running. Identical prompts share one answer. |
| `{{input}}` / `{{VALUE}}` | Ask for a value with the default prompt |
| `{{title}}` / `{{TITLE}}` | Current context document title (the new document's own title inside its body) |
| `{{docId}}`, `{{docPath}}`, `{{notebook}}` | Current document information |
| `{{created:alias}}` | Document ID recorded by an earlier step with Step alias (`as`) in the same run. **The alias name is fully user-defined** (e.g. `as: doc1` -> `{{created:doc1}}`, or `as: summary` -> `{{created:summary}}`). Recommended for cross-step links, independent of creation order |
| `{{planid}}` / `{{reviewid}}` | Legacy fixed-name variables kept for backward compatibility: prefer steps whose `as` is `plan` / `review`, falling back to the 1st / 2nd created document without an `as` when neither alias is set. For custom aliases, use `{{created:yourAlias}}` instead |
| `{{firstCreatedId}}` | ID of the first newly created document in this run (reused existing documents do not count) |
| `{{lastCreatedId}}`, `{{lastCreatedTitle}}`, `{{lastCreatedPath}}` | ID, title, and full logical path of the most recently created document |
| `{{clipboard}}` / `{{CLIPBOARD}}` | System clipboard |
| `{{selection}}` | Selected text |
| `{{random:6}}` | Six-character random string |
| `{{cursor}}` | Cursor marker removed when the template is rendered |

- **Where syntax applies**: QuickAdd variables (`{{date:YYYY-MM-DD}}`, `{{input:...}}`, `{{created:alias}}`) work in titles, paths, template bodies, and capture content. SiYuan template syntax `{{now | date "2006-01-02"}}`, `{{.title}}`, and `{{.id}}` works **only in template titles and template bodies** — it is **not supported** in capture content or capture paths.
- When referencing `{{planid}}` / `{{reviewid}}` / `{{created:alias}}` for a document, write them in **later steps** of the macro. To link the document to itself inside its own template body, use `{{docid}}`.

## Capture targets

- **Current document** supports appending, prepending, inserting after the current block, and inserting as a child of the current block.
- **Document created or opened in this macro** uses the document from an earlier macro step.
- **Cursor position** inserts text directly in the editor with undo support.
- **Document at a specified path** can create the document if it is missing.
- **Today's daily note** follows the notebook's SiYuan daily-note settings.
- **Specified document ID** targets an exact document.

## Document templates

Write inline Markdown or choose a file from `data/templates`. QuickAdd expands its variables before SiYuan renders its own template syntax. If a document with the same title already exists, QuickAdd opens it by default. You can also configure the action to create another document.

Choose a fixed notebook and parent path, create beside or under the current document, use the current notebook root, or choose a location every time. In the location picker, paths are shown as a tree: click `▸` to expand or collapse subpaths, click a name to select it and reveal its next level, use **Up one level** to go back, or type to search. Confirm with `Enter` or the confirm button to continue to title input; press `Esc` to cancel without creating anything. Missing parent documents are created on save.

Same-title documents default to **Open the existing document** (reuse), and you can choose **Create another document** (duplicate).

### Title, body, and step aliases

- **Title field**: supports QuickAdd variables (`{{date:YYYY-MM-DD}}`, `{{input:Topic}}`) and SiYuan template date syntax such as `{{now | date "2006-01-02"}}` (variables are expanded before date syntax, so quotes and `|` inside date layouts are not converted to full-width characters). **Leaving the title empty creates SiYuan's default untitled document** (the title no longer defaults to `datetime` and never fails on empty input). Inside the title field, `{{title}}` / `{{.title}}` mean the **runtime context title** (e.g. current document name), so `{{title}} Weekly Notes` works as expected.
- **`{{title}}` and `{{docid}}` (and `{{.title}}` / `{{.id}}`) inside the body**: documents are created in two steps — an empty document is created first to obtain its real ID and title, then the rendered body is appended. Inside a new document's body they refer to **that document itself**, not a previous document. If appending the body fails, the newly created empty document is removed automatically so no orphan shell is left behind.
- **Step alias `as` (custom name, recommended)**: in any template action's **Step alias (as)** field, pick any name that fits your workflow (for example `doc1`, `day`, `summary`), and reference it in later steps with `{{created:doc1}}`. `{{planid}}` / `{{reviewid}}` are kept only for legacy compatibility (mapping to `plan` / `review` aliases, or falling back to the 1st / 2nd created document without `as`); for any other alias, use `{{created:yourAlias}}`.
- **Created vs. reused documents & scope**: each top-level run (and each selected action in a multi-select run) resets the run scope (`createdMap`, `planId`, `reviewId`, `firstCreatedId`) so a second run never links back to the first run's documents. Nested macros within a run share the same scope. Only documents that were **actually created** populate `firstCreatedId`, `lastCreated*` and positional `planId`/`reviewId` slots, and only they create positional `createdMap` entries — reused existing documents do not steal those slots. However:
  - If the step has an explicit `as`, a reused document's ID **is** written to `createdMap[as]` (and to `{{planid}}`/`{{reviewid}}` for `plan`/`review`).
  - The macro's **current-document context** (`ctx.docId`, `{{docid}}`, `{{title}}`, and capture `target: "current"`) always updates to the most recently processed document, **decoupled from opening a tab**: `openAfter` (and the global panel's silent mode) only controls whether `openTab` is called. Even with `openAfter: false`, subsequent `target: "current"` captures write into that processed/reused document.
- **Untitled document paths**: on notebooks without `structuredPaths` (created via `createDocWithMd`), QuickAdd verifies the real title and `hpath` with immediate APIs (not SQL) so `{{docPath}}` / `{{lastCreatedPath}}` end with the document name rather than the parent folder path.

Inside a macro, later capture actions can target the document created or opened by an earlier step. Later steps can also refer to the most recently processed (created or reused) document as the current document.

## Choose actions

Use single selection to run one action, or multiple selection to run several in the order listed in the configuration. The picker groups actions by their assigned group. Selected actions share context and prompt values, so a later action can use a document created by an earlier one.

By default, execution stops on the first failure. Turn off **Stop when an action fails** to continue and see a summary. Canceling runs nothing. Choose actions entries cannot be nested in a macro or another Choose actions entry.

## Development

Install the development dependencies once, then build, test, package, or deploy from the repository root:

```powershell
npm install
npm test
npm run package
npm run deploy -- -Target "C:\path\to\workspace\data\plugins\siyuan-quickadd"
```

`npm run build` bundles `src/index.js` and its local modules into the single runtime file `index.js`, leaving only `require("siyuan")` for the host. `npm test` rebuilds and runs the regression tests. `npm run package` rebuilds before creating `package.zip`; `npm run deploy` rebuilds before copying the runtime files to the specified plugin directory. Restart SiYuan to load the new files. The root `index.js` is generated; edit files under `src/` instead.

## Known limitations

- **HarmonyOS is only partially supported**: SiYuan on HarmonyOS runs on a mobile architecture (non-Electron) without multi-window support or `window.require` / Electron modules. Basic actions work, but the **global shortcut floating panel is not supported on HarmonyOS by design**. Mobile phones/tablets have not been tested.

## Version history

### v1.3.1

This release focuses on bug fixes and UI refinements with no breaking schema changes; existing configurations can be upgraded directly.

- **Document creation & cross-step reference fixes**
  - Fixed `{{planid}}` / `{{reviewid}}` retaining stale IDs across runs so running the same macro twice linked back to round-one documents. The run scope is now reset on each top-level run (and at the start of each selected action in multi-select runs); nested macros within one run share it.
  - Template actions gain an optional **Step alias (`as`) with a fully user-defined name**, referenced later as `{{created:yourAlias}}` — unaffected by helper documents inserted in between. `{{planid}}` / `{{reviewid}}` are kept as fixed-name legacy compatibility variables (matching `as: "plan"` / `"review"`, or falling back to the 1st / 2nd newly created document when those aliases aren't used), so existing macro setups keep working unchanged. Steps with an explicit `as` no longer fill the positional fallback slots.
  - Exposed `{{firstCreatedId}}`, `{{lastCreatedId}}`, `{{lastCreatedTitle}}`, and `{{lastCreatedPath}}` variables.
  - **Two-step document creation**: documents are created empty first to obtain their real ID and title, then the rendered body is appended. `{{docid}}` / `{{.id}}` / `{{title}}` inside the body now correctly refer to **this new document itself** (fixing `{{docid}}` pointing to an earlier document and empty `{{title}}` for untitled documents). If appending fails, the empty document is rolled back and deleted automatically.
  - **Fixed `onExists: "duplicate"` ("Create another document") being ignored on `structuredPaths` notebooks**: previously it reused the existing same-title document and appended duplicate content. It now creates a new leaf node every time while still keeping parent folder documents unique.
  - **More consistent context behavior**: reusing an existing same-title document (`onExists`) now also updates the macro's current-document context, and `openAfter: false` (not opening a tab) is decoupled from context updates — subsequent `target: "current"` captures write to the most recently processed document. Reused documents no longer pollute `firstCreatedId` / `lastCreatedId` (unless an explicit `as` is set).
  - Fixed untitled documents on notebooks without `structuredPaths` falling back to the parent folder path for `{{docPath}}`; the path now ends with the document name. An empty title consistently creates SiYuan's built-in untitled document.

- **Title & variable enhancements**
  - Template titles support SiYuan date syntax such as `{{now | date "2006-01-02"}}` without quotes or `|` turning into full-width characters. Note: `{{title}}` in the title field means the runtime context title, while `{{title}}` inside the body means this new document's title.

- **Location picker missing folders fix**
  - Fixed SiYuan 3.8.x's SQL API defaulting to 64 rows when no `LIMIT` is given, which truncated folder lists in notebooks with many documents and hid folders further down (e.g. ranked 90+). Folder listings now query all matching paths across pickers and the global floating panel.

- **Action editor & dialog UI refinements**
  - Common fields (title, template body, capture content, paths) now show compact variable chips right below the input: hover for a short tooltip, click to insert at the cursor (or copy to clipboard when no input is focused).
  - A collapsible **Variable reference table** at the bottom of the form (collapsed by default, remembering its state while switching action types) documents variables by group and clarifies scope — e.g. SiYuan `{{now | date ...}}` syntax is not supported in capture fields.
  - Removed duplicated hint text, unified button hierarchy and sizes across dialogs (one solid primary button per dialog), and rebuilt dialog padding, footer separation, and form/list spacing on a consistent scale that works well in both light and dark themes.

### v1.3.0

- Added a **global shortcut floating panel (desktop only; not supported on HarmonyOS)**. Bind it under **Settings → Shortcuts → Plugins → QuickAdd → Open QuickAdd global panel** (unbound by default). When SiYuan is not in the foreground, pressing the shortcut opens a standalone floating window: pick a configured command to quickly create a note in its preset folder and open it in a new window, or customize the note's save location right in the panel. Actions that choose a location at runtime run in two steps: pick the save location and click **Next** (or press `Enter`) to fill in the title and other variables; click **Back** (or press `Esc`) to return and adjust the path without losing what you typed. When SiYuan is already focused, the shortcut opens the regular QuickAdd panel instead. The floating window defaults to `560×675` (minimum `360×380`) and remembers its width, height (whether enlarged or shrunk), and screen position the next time it opens.
- Unified the location picker in the main panel and the global shortcut floating panel with the same tree interaction:
  - Clicking the triangle `▸` / `▾` only expands or collapses subpaths without changing the selected path; clicking a path name selects it and reveals its next level instead of jumping straight to title input.
  - **← Up one level** steps back to the parent folder, with **Expand all / Collapse all** right beside it. Keyword search is supported and still finds deeply nested paths while they are collapsed.
  - Confirm a location with `Enter` (or `Enter` on an arrow-key-highlighted row) or the footer confirm button to continue to title and other variable inputs.
- Improved keyboard and mouse interaction in the panel: a stationary mouse resting over the list when the panel opens no longer causes "ghost hover" that steals the selection or breaks `↑` / `↓` navigation. Hover selection only takes over when the mouse actually moves.

### v1.2.0

- Fixed startup on native HarmonyOS SiYuan by shipping a single bundle with no Node.js runtime dependencies. [Issue #3](https://github.com/Ouaaye/siyuan-quickadd/issues/3)
- Fixed the default-shortcut regression introduced in v1.1.0: that release removed the direct `keydown` handler and relied on SiYuan's plugin keymap, which SiYuan 3.8.x overwrites during startup configuration synchronization. QuickAdd now restores missing shortcut entries while preserving custom bindings from **Settings → Shortcuts → Plugins**.
- Fixed SiYuan 3.8.x loading the older plugin when `workspaceDir` is unavailable, which hid the toolbar button and settings entry; added **Open QuickAdd settings** to the command palette and toolbar context menu.
- Fixed repeated shortcut presses opening multiple QuickAdd panels; an existing panel is now focused instead.
- Added HarmonyOS native clipboard support and declared the `harmony` backend in the plugin manifest.
- Windows desktop remains tested. HarmonyOS native verification is pending.

### v1.1.0

- Added an English interface for the action panel, editor, and notifications. QuickAdd follows SiYuan's interface language and preserves saved names, groups, and templates. [Issue #1](https://github.com/Ouaaye/siyuan-quickadd/issues/1)
- Added customizable shortcuts for the QuickAdd panel and individual actions in SiYuan's shortcut settings.
- Updated the search field so the icon and input share a background and the outer border shows the theme color on focus.
- Updated Bazaar compatibility to list the desktop app on Windows, macOS, and Linux. Windows has been tested. macOS and Linux still need testing.

### v1.0.3

- Added a per-run save-location picker for Create document actions, with support for switching notebooks and choosing or entering a path.
- Added path search, arrow-key navigation, `Enter` to confirm, and `Esc` to cancel.
- Kept the existing fixed-location, current-document, and child-path modes compatible with saved actions.
