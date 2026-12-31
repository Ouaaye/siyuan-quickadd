# QuickAdd for SiYuan

English · [简体中文](README.zh-CN.md)

Inspired by [Obsidian QuickAdd](https://github.com/chhoumann/quickadd), this SiYuan plugin lets you capture ideas, create templated notes, or run multi-step workflows with one click or shortcut.

> Current version: `1.4.1`. Targets SiYuan on Windows, macOS, Linux, and HarmonyOS (tested on Windows desktop; macOS and Linux still need testing).
>
> **HarmonyOS note**: Because SiYuan on HarmonyOS uses a mobile architecture without multi-window support, the **global shortcut floating panel** is not available there. All core features (toolbar panel, Capture, Create document, Macro, variables, and action management) work as expected.

> 📢 **Help us investigate slow windows** — v1.4.1 adds optional window diagnostics. Fast samples are welcome too. [How to participate](#window-diagnostics)

---

## Installation & Quick Start

### 1. Install

- **From Bazaar (recommended)**: Search for **QuickAdd** in **Settings → Bazaar → Plugins** and install it.
- **Manual install**: Extract `package.zip` into `<workspace>/data/plugins/siyuan-quickadd/` so `plugin.json` sits directly inside that folder, then restart SiYuan or refresh plugins in Bazaar.

<details>
<summary>Optional: petals.json entry for manual installation</summary>

Add (or update) this entry in `data/storage/petal/petals.json` and restart SiYuan:

```json
{
  "name": "siyuan-quickadd",
  "displayName": "QuickAdd",
  "version": "1.4.1",
  "enabled": true,
  "incompatible": false,
  "disabledInPublish": false,
  "userDisabledInPublish": false,
  "disallowInstall": false,
  "js": "",
  "css": "",
  "i18n": null,
  "kernel": { "js": "", "existed": false, "incompatible": true }
}
```

</details>

### 2. Ways to open QuickAdd

Once enabled, a **⚡ lightning icon** appears in the toolbar. A fresh install includes two example actions:
- **Quick capture**: appends `- HH:mm Content` to the end of the current document.
- **New note**: creates a document at the notebook root using the current date and your title.

You can trigger QuickAdd from anywhere:
- **Toolbar**: click ⚡ to open the panel (`↑` / `↓` to select, `Enter` to run, `Esc` to close).
- **Shortcuts**: press `Ctrl+Alt+Q` by default. Customize the panel shortcut or bind shortcuts to individual actions under **Settings → Shortcuts → Plugins → QuickAdd**.
- **Slash menu / Command palette**: type `/` in the editor, or press `Alt+Shift+P` and search for `QuickAdd`.
- **Global floating panel (desktop only)**: bind a global shortcut to **Open QuickAdd global panel** in plugin shortcut settings (unbound by default). Pressing it when SiYuan is in the background opens a small always-on-top window to capture or create notes; when SiYuan is already focused, it opens the regular QuickAdd panel. Window size (default `560×675`) and position are remembered automatically.

> If a shortcut stops working after SiYuan settings sync, check or reassign it in **Settings → Shortcuts → Plugins → QuickAdd**—your custom bindings are preserved.

---

## Core Features

Open **Manage actions** from the ⚡ panel (or right-click ⚡ → **Open QuickAdd settings**) to add, edit, reorder, enable/disable, or import/export actions. Five action types are supported:

### 1. Capture

Insert Markdown into a target document—great for quick thoughts, tasks, or clippings:
- **Current document**: append, prepend, insert after the current block, or insert as a child block.
- **Cursor position**: insert directly at the cursor (supports undo).
- **Today's daily note**: uses your notebook's SiYuan daily-note settings.
- **Specified path / document ID**: write to a fixed document (missing documents at a path are created automatically).
- **Document created or opened in this macro**: target a document produced by an earlier step in a macro.

### 2. Create document

Create a new note from inline Markdown or a template file in `data/templates`:
- **Content**: supports QuickAdd variables as well as SiYuan's native template syntax (`{{.title}}`, `{{.now | date "2006-01-02"}}`, etc.).
- **Title**: supports variables and date formats; leaving it empty creates SiYuan's default untitled document.
- **If a same-title document exists**: opens the existing document by default, or you can configure it to create another one.

**5 ways to choose the save location:**

| Location mode | Best for |
| --- | --- |
| Fixed notebook + parent path | Archiving notes into a dedicated folder (e.g. `Study / Coding`) |
| Same folder as current document | Quickly adding a sibling note |
| Subdocument of current document | Breaking down subtopics |
| Current notebook root | Quick inbox notes |
| Choose location every time | Reusing one action across multiple notebooks and folders |

> Tip: In the location picker, click `▸` to expand/collapse folders, click a folder name to select it, or type to search. Press `Enter` to confirm the location before entering the title. If you enable **Choose subpath when running** under a fixed parent path, you can pick an existing subfolder or type a new name to create it on the fly.

### 3. Macro

Chain multiple actions together in order—for example, **create a weekly note, then append a checklist to it**.
- **Ask once**: if multiple steps share the same prompt (like `{{input:Topic}}`), QuickAdd only asks you once per run.
- **Pass documents between steps**:
  - Give a template step a **Step alias (`as`)** (e.g. `plan` or `summary`), then reference its document ID in later steps with `{{created:plan}}` or `{{created:summary}}`.
  - To write into the most recently created or opened document, set a later Capture step's target to **Document created or opened in this macro** or **Current document**.

### 4. Choose actions

Group several actions into one picker so you can decide what to run on the fly:
- **Single-select** runs one chosen action immediately; **multi-select** runs checked actions in their configured order.
- Actions are grouped by their **Group** field, sharing context and prompt answers across the run.
- Execution stops on the first error by default; turn off **Stop when an action fails** to continue and see a summary at the end.

### 5. Run plugin command

Trigger actions or commands from other SiYuan plugins directly inside QuickAdd panels, shortcuts, or macros:
- **Plugin name**: the `name` from the target plugin's `plugin.json` (e.g. `siyuan-annotation`).
- **Action ID**: the target plugin's action ID, command `langKey`, or full command ID (`plugin/<name>/<langKey>`). Avoid pasting the display label from the command palette (`Plugin: Command`), as it will not match.
- **Mode**: `auto` (default) calls `executeAction` / `executeCommand` if available and falls back to SiYuan's standard `addCommand` commands; you can also force `api` or `command`.

---

## Variables

Variables work in titles, paths, capture content, and inline templates. Clickable variable chips appear right below inputs in the action editor, and a collapsible **Variable reference table** sits at the bottom of the form.

| Variable | Description | Example / Notes |
| --- | --- | --- |
| `{{date}}` | Current date | `2026-11-08` |
| `{{date:format}}` | Custom date format | e.g. `{{date:YYYY-MM-DD}}`; wrap literal text in `[text]` |
| `{{time}}` | Current time | `09:30` |
| `{{datetime}}` | Current date and time | `2026-11-08 09:30` |
| `{{input:prompt}}` | Ask for input before running | Identical prompts share one answer; `{{input}}` uses the default prompt |
| `{{clipboard}}` | System clipboard text | — |
| `{{selection}}` | Currently selected text | — |
| `{{title}}` | Current document title | Inside a new document's body, refers to that new document's own title |
| `{{docId}}` / `{{docPath}}` / `{{notebook}}` | Current document ID / logical path / notebook | — |
| `{{created:alias}}` | Document ID from an earlier macro step | Set **Step alias (`as`)** on that template step first |
| `{{firstCreatedId}}` | ID of the first newly created document in this run | Reused existing documents do not count |
| `{{lastCreatedId}}` / `{{lastCreatedTitle}}` / `{{lastCreatedPath}}` | ID / title / path of the most recently created document | — |
| `{{random:6}}` | 6-character random string | — |
| `{{cursor}}` | Cursor marker | Removed when rendered |

> **Note**: QuickAdd variables (`{{date:...}}`, `{{input:...}}`, etc.) work everywhere. SiYuan native template syntax (`{{now | date "2006-01-02"}}`, `{{.title}}`, `{{.id}}`) works **only in template titles and template bodies**, not in Capture content or paths.
>
> Legacy `{{planid}}` / `{{reviewid}}` variables are still supported for backward compatibility, though `{{created:yourAlias}}` is recommended for new setups.

---

## Settings

Open settings by right-clicking the ⚡ toolbar icon, searching **Open QuickAdd settings** in the command palette, or clicking the gear next to QuickAdd in **Settings → Bazaar → Downloaded → Plugins**:

- **Show toolbar button / Show slash menu / Notify after run**: toggle to fit your workflow.
- **Open new notes in a new window from focused SiYuan too** (off by default): opens newly created notes in a separate window instead of a tab even when triggered from the main window (macros and multi-select runs open at most one window). If a new window hangs while loading due to a stale cache, QuickAdd automatically clears the session cache and reloads it once after 12 seconds.

> Note: Inside detached document windows ("open in new window"), QuickAdd runs in minimal mode without registering duplicate slash menus, commands, or shortcuts.

<a id="window-diagnostics"></a>

## 🔍 New window diagnostics (experimental)

Sometimes a new window appears immediately, but the editor stays blank or keeps spinning before I can type. I’ve occasionally seen this with SiYuan’s own window command too. The delay comes and goes, so reports from different setups would help narrow down the cause.

### How to participate

1. On desktop, enable **QuickAdd settings → New window diagnostics** (off by default). Use QuickAdd to create notes in separate windows as usual. A fast run makes a useful baseline.
2. If loading stalls, note the time. Try **Open in new window** on an existing note in SiYuan. Only QuickAdd windows are timed, so please describe how the native command compares.
3. Once the editor is ready or sampling ends, go to **Window timings → Copy records** in settings. Reply to [issue #4](https://github.com/Ouaaye/siyuan-quickadd/issues/4) with one fast and one slow sample if possible. **Fast samples alone are welcome too!**

~~~text
OS:
SiYuan version:
QuickAdd version:
RAM (optional):
SiYuan uptime:
Frequent sleep and resume:
How you opened the window:
Experience:
Approximate delay:
Is SiYuan’s own Open in new window slow too?:
Does restarting SiYuan help?:
Additional details:
Selected records:
~~~

### What gets recorded and how to share it

- Records include UTC time, trigger, main page age in minutes and timings for action completion, window request and detection, page load, SiYuan startup, overlay removal, editor readiness and any automatic reload attempt.
- Timings are cumulative milliseconds from action start and can include time spent filling in forms. Use **readyMs - openMs** to estimate the delay until SiYuan is ready, the overlay is gone and the editor is editable. Sampling introduces some uncertainty.
- Sampling stops at readiness or 30 seconds after window detection. Rows with timeout or reloadMs are useful too.
- QuickAdd keeps the latest 30 records locally, newest first. You can disable diagnostics or clear records anytime. Nothing is uploaded automatically. Note titles, contents and document IDs are excluded.
- **Copy includes all records.** The issue is public. Review timestamps and paste only the lines you want to share.

Thank you for helping us investigate! ❤️

---

## Plugin API (v1.4.0+)

Other plugins can access the QuickAdd instance via `window.siyuan.ws.app.plugins.find(p => p.name === "siyuan-quickadd")` to trigger actions or register in-memory actions:

- `executeAction(actionId, options?) => Promise<boolean>`: run an action by ID (supports `options.vars`, `options.silent`, `options.force`; `multi` actions do not support `vars`).
- `executeActionDetailed(actionId, options?) => Promise<{ok, cancelled, docId, message, error, actionId, toasted}>`: returns structured status and the created `docId` for chaining.
- `listActions({includeHidden}?)`: list action metadata (includes disabled actions; omits `hidden: true` actions by default).
- `registerActions(ownerId, actions, {apiVersion: 1})`: register in-memory actions (never written to `settings.json`; returns a `dispose` function; supports `inputs: [{key, label}]` and `hidden: true`).
- `unregisterActions(ownerId)` / `onActionsChanged(callback)` / `getApiVersion()`: remove actions by owner, subscribe to changes, or check the API version (currently `1`).

> Result toasts obey the **Notify after run** (`notifyOnRun`) setting; pass `options.silent: true` to suppress them as well.

<details>
<summary>Expand for full code examples (calling &amp; contributing actions)</summary>

### 1. Safely get QuickAdd

```js
function getQuickAdd(expectedApiVersion = 1) {
  const plugins = window.siyuan?.ws?.app?.plugins || [];
  const qa = plugins.find(p => p && p.name === "siyuan-quickadd");
  if (!qa || typeof qa.executeActionDetailed !== "function") return null;
  if (typeof qa.getApiVersion === "function" && qa.getApiVersion() !== expectedApiVersion) return null;
  return qa;
}
```

### 2. Run an action and chain on `docId`

```js
async function runQuickAddTemplateThenFollowUp() {
  const qa = getQuickAdd();
  if (!qa) return false;

  const res = await qa.executeActionDetailed("act-template-demo", {
    vars: { "Title": "My new note" },
    silent: true,
  });

  if (!res.ok) {
    if (res.cancelled) console.log("User cancelled the prompt");
    else console.error("QuickAdd failed:", res.error);
    return false;
  }

  console.log("Created or reused docId:", res.docId);
  return true;
}
```

### 3. Contribute actions to QuickAdd (with reload recovery)

> External actions live in memory only. When the user reloads QuickAdd in Bazaar settings, QuickAdd's in-memory table is cleared, so listen for `ws-main` `reloadPlugin` events to re-register. Returning `true`/`undefined` from `run(ctx, action)` means success, `false` means failure, and `{ message, docId }` shows a custom toast and passes the resulting `docId`.

```js
const { Plugin, showMessage } = require("siyuan");

module.exports = class MyPlugin extends Plugin {
  onload() {
    this.registerWithQuickAdd();
    this._onWsMain = (event) => {
      const data = event?.detail;
      if (data?.cmd !== "reloadPlugin") return;
      const changed = [...(data.data?.reloadPlugins || []), ...(data.data?.dataChangePlugins || [])];
      if (changed.includes("siyuan-quickadd")) {
        setTimeout(() => this.registerWithQuickAdd(), 300);
      }
    };
    this.eventBus.on("ws-main", this._onWsMain);
  }

  onLayoutReady() {
    this.registerWithQuickAdd();
  }

  onunload() {
    this._qaDispose?.();
    if (this._onWsMain) this.eventBus.off("ws-main", this._onWsMain);
  }

  registerWithQuickAdd() {
    const qa = (window.siyuan?.ws?.app?.plugins || []).find(p => p?.name === "siyuan-quickadd");
    if (!qa?.registerActions) return false;
    try {
      this._qaDispose?.();
      this._qaDispose = qa.registerActions("my-plugin", [
        {
          id: "write-note",
          name: "My Plugin: turn selection into a note",
          icon: "🖍️",
          group: "Extensions",
          inputs: [{ key: "title", label: "Note title" }],
          run: async (ctx) => {
            if (!ctx.selection) {
              showMessage("Nothing selected", 3000, "error");
              return false;
            }
            const docId = "20261229-xxxxxxx"; // replace with your own creation logic
            return { message: "Note created", docId };
          },
        },
      ], { apiVersion: 1 });
      return true;
    } catch (e) {
      console.warn("Failed to register with QuickAdd:", e.message || e);
      return false;
    }
  }
};
```

</details>

---

## Development

Install dependencies once, then build, test, package, or deploy from the repo root (edit files under `src/`; the root `index.js` is generated):

```powershell
npm install
npm test
npm run package
npm run deploy -- -Target "C:\path\to\workspace\data\plugins\siyuan-quickadd"
```

---

## Changelog

### v1.4.1

This test release adds optional diagnostics for slow or blank windows.

- Enable new window diagnostics in settings (off by default).
- View, copy or clear the latest 30 local records.
- [How to participate](#window-diagnostics) · [Share feedback](https://github.com/Ouaaye/siyuan-quickadd/issues/4)

### v1.4.0
- Added **Run plugin command** action type to invoke other plugins' APIs or standard SiYuan commands.
- Added the public plugin API (`executeAction`, `executeActionDetailed`, `listActions`, `registerActions`, `unregisterActions`, `onActionsChanged`, `getApiVersion`).
- Added **Open new notes in a new window from focused SiYuan too** setting and automatic cache-recovery reload for hung document windows.

### v1.3.1
- Added **Step alias (`as`)** and `{{created:alias}}`, `{{firstCreatedId}}`, `{{lastCreated*}}` variables, and isolated macro run scopes so repeated runs never link back to previous runs.
- Switched document creation to a two-step flow so `{{docid}}` and `{{title}}` inside bodies refer to the new document itself; fixed `onExists: "duplicate"` and the 64-row folder truncation in location pickers.
- Added clickable variable chips below inputs, a collapsible variable reference table, and cleaner dialog spacing.

<details>
<summary>Earlier releases (v1.3.0 / v1.2.0 / v1.1.0 / v1.0.3)</summary>

- **v1.3.0**: Added the desktop **global shortcut floating panel**; unified the tree-style location picker with search and keyboard navigation; fixed ghost hover when opening the panel.
- **v1.2.0**: Bundled into a single `index.js` for HarmonyOS compatibility; auto-restored default shortcuts after SiYuan 3.8.x config sync; added **Open QuickAdd settings** command.
- **v1.1.0**: Added English UI and customizable shortcuts under **Settings → Shortcuts → Plugins**.
- **v1.0.3**: Added per-run save-location picker across notebooks.

</details>
