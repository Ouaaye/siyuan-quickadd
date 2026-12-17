# QuickAdd for SiYuan

English · [简体中文](README.zh-CN.md)

Inspired by [Obsidian QuickAdd](https://github.com/chhoumann/quickadd), this SiYuan plugin lets you capture an idea, create a note, or run a sequence of actions with one click or shortcut.

> QuickAdd `1.1.0` targets SiYuan's Electron desktop app on Windows, macOS, and Linux. Windows has been tested. macOS and Linux still need testing.

## Actions

| Action | What it does |
| --- | --- |
| **Capture** | Insert Markdown at the cursor or write it to the current document, a specified document, or today's daily note. |
| **Create document** | Create a document from inline Markdown or a SiYuan template file. Configure the title and location, or choose a location each time you run the action. |
| **Macro** | Run several actions in order. Enter each variable once. |
| **Choose actions** | Pick one action or select several and run them in the configured order. |

Click the lightning icon in the toolbar or press `Ctrl+Alt+Q` to open the QuickAdd panel. Use the arrow keys to select an action, `Enter` to run it, and `Esc` to close the panel. You can also search for QuickAdd in the command palette (`Alt+Shift+P` by default) or type `/` in the editor.

Customize the panel shortcut and individual action shortcuts in SiYuan under **Settings → Shortcuts → Plugins**.

## Installation

Install **QuickAdd** from the SiYuan Bazaar. For a manual installation, extract `package.zip` into `<workspace>/data/plugins/siyuan-quickadd` so `plugin.json` sits directly inside that directory. The [manual installation section](README.zh-CN.md#安装) shows the `petals.json` entry and reload steps.

## Quick start

Open QuickAdd from the toolbar. A fresh installation includes two example actions:

- **Quick capture** appends a line in the form `- HH:mm Content` to the current document.
- **New note** creates a document at the notebook root using the date and your title.

Use **Manage actions** to add, edit, reorder, enable, disable, import, or export actions. Saved action names, group names, and templates keep their original wording when you switch the interface language.

## Variables

Use variables in content, titles, and paths.

| Variable | Value |
| --- | --- |
| `{{date}}` / `{{DATE}}` | Current date, for example `2026-11-08` |
| `{{date:YYYY-MM-DD}}` | Custom format. Supported tokens include `YYYY YY MM M DD D HH H mm m ss s SSS ddd dddd`. Use `[text]` to include literal text. |
| `{{time}}` / `{{TIME}}` | Current time, for example `09:30` |
| `{{datetime}}` | Current date and time |
| `{{input:prompt}}` / `{{VALUE:prompt}}` | Ask for a value before running. Identical prompts share one answer. |
| `{{input}}` / `{{VALUE}}` | Ask for a value with the default prompt |
| `{{title}}` / `{{TITLE}}` | Current document title, or the new title when creating a document |
| `{{docId}}`, `{{docPath}}`, `{{notebook}}` | Current document information |
| `{{clipboard}}` / `{{CLIPBOARD}}` | System clipboard |
| `{{selection}}` | Selected text |
| `{{random:6}}` | Six-character random string |
| `{{cursor}}` | Cursor marker removed when the template is rendered |

## Capture targets

- **Current document** supports appending, prepending, inserting after the current block, and inserting as a child of the current block.
- **Document created or opened in this macro** uses the document from an earlier macro step.
- **Cursor position** inserts text directly in the editor with undo support.
- **Document at a specified path** can create the document if it is missing.
- **Today's daily note** follows the notebook's SiYuan daily-note settings.
- **Specified document ID** targets an exact document.

## Document templates

Write inline Markdown or choose a file from `data/templates`. QuickAdd expands its variables before SiYuan renders its own template syntax. If a document with the same title already exists, QuickAdd opens it by default. You can also configure the action to create another document.

Choose a fixed notebook and parent path, create beside or under the current document, use the current notebook root, or choose a location every time. In the location picker, search for an existing path or enter a new one. Use the arrow keys to navigate, `Enter` to confirm, and `Esc` to cancel. Missing parent documents are created on save.

Inside a macro, later capture actions can target the document created or opened by an earlier step. If the earlier step opens the document, subsequent steps can also refer to it as the current document.

## Choose actions

Use single selection to run one action, or multiple selection to run several in the order listed in the configuration. The picker groups actions by their assigned group. Selected actions share context and prompt values, so a later action can use a document created by an earlier one.

By default, execution stops on the first failure. Turn off **Stop when an action fails** to continue and see a summary. Canceling runs nothing. Choose actions entries cannot be nested in a macro or another Choose actions entry.

## Development

Run these commands from the repository root on Windows. The npm scripts require no dependency installation or build step.

```powershell
node --check index.js
node --test tests/macro-inputs.test.cjs
npm run package
npm run deploy -- -Target "C:\path\to\workspace\data\plugins\siyuan-quickadd"
```

`npm run package` creates `package.zip` in the repository root. `npm run deploy` copies the runtime files to the specified installed plugin directory. Restart SiYuan to load the new files.

## Known limitations

- The native HarmonyOS version has a known startup issue. [Issue #3](https://github.com/Ouaaye/siyuan-quickadd/issues/3)
- Mobile clients have not been tested. This release targets SiYuan's Electron desktop app.

## Version history

### v1.1.0

- Added an English interface for the action panel, editor, and notifications. QuickAdd follows SiYuan's interface language and preserves saved names, groups, and templates. [Issue #1](https://github.com/Ouaaye/siyuan-quickadd/issues/1)
- Added customizable shortcuts for the QuickAdd panel and individual actions in SiYuan's shortcut settings.
- Updated the search field so the icon and input share a background and the outer border shows the theme color on focus.
- Updated Bazaar compatibility to list the desktop app on Windows, macOS, and Linux. Windows has been tested. macOS and Linux still need testing.

### v1.0.3

- Added a per-run save-location picker for Create document actions, with support for switching notebooks and choosing or entering a path.
- Added path search, arrow-key navigation, `Enter` to confirm, and `Esc` to cancel.
- Kept the existing fixed-location, current-document, and child-path modes compatible with saved actions.
