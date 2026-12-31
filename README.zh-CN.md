# QuickAdd for SiYuan

[English](README.md) · 简体中文

受 [Obsidian QuickAdd](https://github.com/chhoumann/quickadd) 启发开发的思源笔记插件，帮你把「随手记一条想法」「按模板新建笔记」「连续执行一串操作」浓缩成一次点击或一个快捷键。

> 当前版本 `1.4.1`。支持 Windows、macOS、Linux 和鸿蒙版思源（Windows 桌面端已实测，macOS / Linux 待验证）。
>
> **关于鸿蒙端**：鸿蒙版思源采用移动端架构，不支持独立多窗口，因此「全局快捷键悬浮面板」在鸿蒙上不可用；顶栏面板、记录、新建文档、宏、变量等核心功能均可正常使用。

> 📢 **性能测试反馈征集** — v1.4.1 新增可选的新窗口性能诊断。如果你遇到过白屏、转圈或加载缓慢，欢迎参与测试。使用流畅的朋友也欢迎提供对照数据。[查看参与方式](#window-diagnostics)

---

## 安装与上手

### 1. 安装

- **集市安装（推荐）**：在思源「设置 → 集市 → 插件」中搜索 **QuickAdd** 直接安装。
- **手动安装**：将 `package.zip` 解压到 `<工作空间>/data/plugins/siyuan-quickadd/`（确保 `plugin.json` 直接在该目录下），重启思源或在集市刷新插件即可。

<details>
<summary>手动安装如需配置 petals.json，可参考此处</summary>

在 `data/storage/petal/petals.json` 中加入（或更新）以下条目后重启思源：

```json
{
  "name": "siyuan-quickadd",
  "displayName": "QuickAdd 快速添加",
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

### 2. 打开与触发方式

安装启用后，顶栏会出现一个 **⚡ 闪电图标**。新装自带两个示例动作，点开就能试：
- **快速记录**：把 `- HH:mm 内容` 追加到当前文档末尾。
- **新建笔记**：在当前笔记本根目录下按「日期 + 标题」新建一篇文档。

平时可以通过以下任意方式呼出 QuickAdd：
- **顶栏图标**：点击 ⚡ 打开面板（方向键 `↑` `↓` 选择，`Enter` 执行，`Esc` 关闭）。
- **快捷键**：默认按 `Ctrl+Alt+Q` 打开面板；也可以在思源「设置 → 快捷键 → 插件 → QuickAdd 快速添加」中修改面板快捷键，或给单个动作绑定专属快捷键。
- **斜杠菜单 / 命令面板**：在编辑器输入 `/`，或按 `Alt+Shift+P` 打开命令面板搜索 `QuickAdd`。
- **全局悬浮小窗（仅桌面端）**：在「设置 → 快捷键 → 插件 → QuickAdd 快速添加 → 打开 QuickAdd 全局面板」绑定一个全局快捷键（默认未绑定）。当思源不在前台时按下它，会弹出一个悬浮小窗让你直接记笔记；如果思源正在前台，则会正常打开主面板。小窗的尺寸（默认 `560×675`）和位置会自动记住。

> 如果升级或同步后发现默认快捷键不生效，去「设置 → 快捷键 → 插件 → QuickAdd 快速添加」看一眼或重新绑定即可，插件会保留你的自定义键位。

---

## 核心功能说明

点击 ⚡ 面板里的「管理动作」（或右键 ⚡ 图标 → 打开设置），可以新增、编辑、排序、启停以及导入导出动作。QuickAdd 支持以下 5 种动作类型：

### 1. 记录（Capture）

把一段文本快速写入指定位置，适合收集灵感、任务或摘录。支持以下目标位置：
- **当前文档**：插入到文末、文首、当前块之后，或作为当前块的子块。
- **光标处**：直接插在当前光标位置（支持 `Ctrl+Z` 撤销）。
- **今天的日记**：自动写入当前笔记本今天的日记。
- **指定路径 / 指定文档 ID**：固定写到某篇文档（按路径填写时，文档不存在会自动创建）。
- **宏中新建/打开的文档**：配合「宏」使用，直接写进前面步骤刚建好的文档里。

### 2. 新建文档（Template）

用预设内容或思源模板快速生成一篇新笔记：
- **内容来源**：可以直接写一段带变量的 Markdown，也可以选用 `data/templates` 目录下的思源模板文件（支持 `{{.title}}`、`{{.now | date "2006-01-02"}}` 等思源原生语法）。
- **标题设置**：支持变量和日期格式，留空则会创建思源默认的「未命名文档」。
- **同名文档处理**：默认遇到同名文档时直接「打开已有文档」，也可以改成「仍然新建」来创建新文档。

**保存位置支持 5 种模式：**

| 位置模式             | 适合场景                                     |
| -------------------- | -------------------------------------------- |
| 指定笔记本 + 父路径  | 固定归档到某个目录，比如「学习笔记 / 编程」  |
| 当前文档所在目录     | 在当前文档同级快速新建一篇                   |
| 作为当前文档的子文档 | 顺手往下拆分子主题                           |
| 当前笔记本根目录     | 临时收集箱                                   |
| 每次执行时选择位置   | 同一个动作在不同笔记本、不同目录之间灵活切换 |

> 小提示：在位置选择器里，点 `▸` 可以展开/折叠子目录，点目录名选中它，支持直接输入关键字搜索，按 `Enter` 确认位置后再填标题。如果在「指定父路径」模式下勾选了「执行时先选择子路径」，还可以现场挑子目录或直接输入新名称自动建一层目录。

### 3. 宏（Macro）

把多个动作串成一条流水线，按顺序自动执行。比如：**先新建一篇周报 → 再往里面追加几条待办**。
- **变量只填一次**：如果多个步骤里都用到了同样的输入提示（如 `{{input:主题}}`），执行时只会弹窗问一次。
- **跨步骤引用文档**：
  - 给前面的「新建文档」步骤填一个**步骤别名**（比如填 `plan` 或 `总结`），后面的步骤就能用 `{{created:plan}}` 或 `{{created:总结}}` 拿到这篇文档的 ID。
  - 如果只想往刚刚建好（或刚打开）的文档里写内容，后续「记录」动作的目标选「宏中新建/打开的文档」或「当前文档」即可。

### 4. 选择动作（Choose actions）

把一组相关动作打包成一个入口菜单，运行时再决定要执行哪几个：
- 支持**单选**（选一个立即执行）或**多选**（勾选多个后按配置顺序依次执行）。
- 支持按动作的「分组」归类展示，各步骤之间同样共享上下文和输入变量。
- 默认遇到失败会停止，关闭「出错时停止」则会继续执行并在最后汇总结果。

### 5. 运行插件命令（Run plugin command）

在 QuickAdd 的面板、快捷键或宏里直接调用其他思源插件的功能。
- **插件名称**：填目标插件 `plugin.json` 里的 `name`（如 `siyuan-annotation`）。
- **动作 ID**：填目标插件暴露的动作名，或标准命令的 `langKey` / 完整命令 ID（不要直接复制命令面板里「插件名: 命令」这种显示文字）。
- **调用方式**：默认 `auto` 会优先调插件的扩展接口，没有的话自动回退到思源标准命令；也可以手动指定只用 `api` 或 `command`。

---

## 常用变量

在标题、保存路径、记录内容和内联模板中都能使用变量。编辑器各输入框下方自带快捷标签，悬停看说明、点击直接插入；表单底部还可以展开「变量速查总表」。

| 变量                                                                 | 说明                                    | 示例 / 备注                                                       |
| -------------------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------- |
| `{{date}}`                                                           | 当前日期                                | `2026-11-08`                                                      |
| `{{date:格式}}`                                                      | 自定义日期格式                          | 如 `{{date:YYYY年MM月DD日}}`，用 `[文字]` 保留原样字符            |
| `{{time}}`                                                           | 当前时间                                | `09:30`                                                           |
| `{{datetime}}`                                                       | 日期和时间                              | `2026-11-08 09:30`                                                |
| `{{input:提示语}}`                                                   | 执行前弹窗让你输入                      | 同名提示语在一次执行中只问一次；简写 `{{input}}` 默认提示「内容」 |
| `{{clipboard}}`                                                      | 系统剪贴板内容                          | —                                                                 |
| `{{selection}}`                                                      | 编辑器当前选中的文字                    | —                                                                 |
| `{{title}}`                                                          | 当前文档标题                            | 在「新建文档」的正文里代表这篇新文档自己的标题                    |
| `{{docId}}` / `{{docPath}}` / `{{notebook}}`                         | 当前文档 ID / 逻辑路径 / 笔记本         | —                                                                 |
| `{{created:别名}}`                                                   | 宏里前面步骤新建文档的 ID               | 需先在对应模板步骤中填写「步骤别名」                              |
| `{{firstCreatedId}}`                                                 | 本轮宏第一个新建文档的 ID               | 复用已有文档不计入                                                |
| `{{lastCreatedId}}` / `{{lastCreatedTitle}}` / `{{lastCreatedPath}}` | 本轮最近一次新建文档的 ID / 标题 / 路径 | —                                                                 |
| `{{random:6}}`                                                       | 6 位随机字符                            | —                                                                 |
| `{{cursor}}`                                                         | 光标占位符                              | 渲染时会被移除                                                    |

> **注意**：`{{date:...}}`、`{{input:...}}` 等 QuickAdd 变量哪里都能用；但思源原生模板语法（如 `{{now | date "2006-01-02"}}`、`{{.title}}`、`{{.id}}`）**仅在「新建文档」的标题和模板正文中有效**，「记录」动作的正文和路径不支持。
>
> 另外，旧版固定的 `{{planid}}` / `{{reviewid}}` 仍可继续使用（兼容 `plan`/`review` 别名或第 1/2 个新建文档），新配置推荐直接用 `{{created:你的别名}}`。

---

## 插件设置

右键顶栏 ⚡ 图标、在命令面板搜索「打开 QuickAdd 设置」，或在集市已下载列表中点齿轮即可打开设置：

- **显示顶栏按钮 / 显示斜杠菜单 / 执行后提示**：按个人习惯开关即可。
- **焦点窗口内新建笔记也弹出新窗口**（默认关闭）：开启后，在主窗口内用 QuickAdd 新建笔记时也会像全局小窗一样以独立新窗口打开，而不是在当前标签页打开（宏或批量执行时最多只弹第一个新建的文档）。如果新窗口因系统缓存偶尔卡住，插件会在 12 秒后自动清缓存重试一次。

> 说明：在「新窗口打开」的独立文档窗口里，QuickAdd 会以轻量模式运行，不会重复注册斜杠菜单和快捷键，避免多个窗口同时响应。

<a id="window-diagnostics"></a>

## 🔍 新窗口性能诊断（实验性功能）

有时用 QuickAdd 新建笔记，独立窗口很快就弹出来了，却要等白屏和转圈结束才能输入。我用思源原生功能打开已有笔记时也偶尔遇到过，过一段时间又恢复了。一个人的测试环境有限，希望借助大家的使用体验，找出哪些情况下更容易出现延迟。

### 如何参与反馈

1. 在思源桌面端打开 **QuickAdd 设置 → 新窗口性能诊断**（默认关闭）。照常用 QuickAdd 在独立窗口里新建笔记，流畅时也可以先留一条记录。
2. 遇到卡顿时，记下大致时间。如果方便，用思源原生的「在新窗口打开」打开一篇已有笔记，看看是否同样慢。诊断只跟踪 QuickAdd 发起的开窗，原生操作请用文字描述。
3. 等编辑器就绪或采样结束，回到设置中的 **新窗口诊断记录**，点击 **复制记录**。在 [反馈帖 #4](https://github.com/Ouaaye/siyuan-quickadd/issues/4) 下回复即可。最好选一条流畅和一条卡顿的记录，**只有流畅样本也非常欢迎！**

~~~text
操作系统：
思源版本：
QuickAdd 版本：
内存（可选）：
思源连续运行时间：
是否经常休眠：
触发方式：
体验（流畅、偶尔卡顿、经常卡顿、长时间白屏）：
大致等待时间：
思源原生开窗是否也慢：
重启思源后是否改善：
补充说明：
诊断记录：
~~~

### 记录内容与隐私

- 记录包含 UTC 时间、触发入口、主页面已运行分钟数，以及动作执行、请求开窗、检测到窗口、页面加载、思源初始化、遮罩消失、编辑区就绪和尝试自动重载等时间点。
- 毫秒数从动作开始累计，可能包含填写表单的时间。用 **readyMs - openMs** 可估算从请求开窗到检测到思源就绪、遮罩消失且编辑区可编辑的耗时。采样存在时间误差。
- 检测到窗口后最多采样 30 秒，就绪后提前停止。出现 timeout 或 reloadMs 的记录也很有帮助。
- 本机最多保留最近 30 条，最新在前。可随时关闭诊断或清空记录。插件不会自动上传数据，也不记录笔记标题、正文或文档 ID。
- **复制会包含全部记录。** 反馈帖公开可见，提交前请检查时间等信息，只粘贴愿意分享的行。

感谢每一位愿意参与测试和反馈的朋友！❤️

---

## 开发者接口（v1.4.0+）

如果你在开发其他思源插件，可以通过 `window.siyuan.ws.app.plugins.find(p => p.name === "siyuan-quickadd")` 获取 QuickAdd 实例，用来触发动作或向 QuickAdd 面板注入动作。

- `executeAction(actionId, options?) => Promise<boolean>`：执行指定动作（支持 `options.vars` 预填变量、`options.silent` 静默提示、`options.force` 强制运行已禁用动作；`multi` 多选暂不支持 `vars`）。
- `executeActionDetailed(actionId, options?) => Promise<{ok, cancelled, docId, message, error, actionId, toasted}>`：返回结构化结果和新建文档的 `docId`，适合在代码里串联后续操作。
- `listActions({includeHidden}?)`：列出所有动作摘要（包含已禁用的动作，默认不含 `hidden: true` 的内部动作）。
- `registerActions(ownerId, actions, {apiVersion: 1})`：向 QuickAdd 内存注册外部动作（不写入用户配置文件，返回 `dispose` 注销函数；支持 `inputs: [{key, label}]` 统一弹窗收集参数，支持 `hidden: true` 做纯内部桥接）。
- `unregisterActions(ownerId)` / `onActionsChanged(callback)` / `getApiVersion()`：注销动作、监听动作列表变化、获取当前 API 版本（当前为 `1`）。

> 结果提示受「执行后提示」（`notifyOnRun`）设置控制；传 `options.silent: true` 可一并静默。

<details>
<summary>展开查看完整调用与注入代码示例</summary>

### 1. 安全获取 QuickAdd 实例

```js
function getQuickAdd(expectedApiVersion = 1) {
  const plugins = window.siyuan?.ws?.app?.plugins || [];
  const qa = plugins.find(p => p && p.name === "siyuan-quickadd");
  if (!qa || typeof qa.executeActionDetailed !== "function") return null;
  if (typeof qa.getApiVersion === "function" && qa.getApiVersion() !== expectedApiVersion) return null;
  return qa;
}
```

### 2. 调用动作并获取新建的 `docId`

```js
async function createNoteAndFollowUp() {
  const qa = getQuickAdd();
  if (!qa) return false;

  const res = await qa.executeActionDetailed("act-template-demo", {
    vars: { "标题": "来自其他插件的笔记" },
    silent: true,
  });

  if (!res.ok) {
    if (res.cancelled) console.log("用户取消了输入");
    else console.error("QuickAdd 执行失败：", res.error);
    return false;
  }

  console.log("新建或复用的文档 ID：", res.docId);
  return true;
}
```

### 3. 向 QuickAdd 注入动作（含重载自愈）

> 外部动作只保存在内存中：当用户在集市重载 QuickAdd 时，内存表会清空，建议在监听 `ws-main` 的 `reloadPlugin` 事件时自动补注册。`run(ctx, action)` 返回 `true`/`undefined` 表示成功，`false` 表示失败，或返回 `{ message, docId }`。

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
          name: "我的插件：把选中文字存为笔记",
          icon: "🖍️",
          group: "扩展动作",
          inputs: [{ key: "title", label: "笔记标题" }],
          run: async (ctx) => {
            if (!ctx.selection) {
              showMessage("请先选中一段文字", 3000, "error");
              return false;
            }
            const docId = "20261229-xxxxxxx"; // 替换为实际创建逻辑
            return { message: "已创建笔记", docId };
          },
        },
      ], { apiVersion: 1 });
      return true;
    } catch (e) {
      console.warn("注册到 QuickAdd 失败：", e.message || e);
      return false;
    }
  }
};
```

</details>

---

## 本地开发

在仓库根目录安装依赖后即可构建、测试或打包（源码位于 `src/`，根目录 `index.js` 为构建产物，请勿直接修改）：

```powershell
npm install
npm test
npm run package
npm run deploy -- -Target "C:\path\to\workspace\data\plugins\siyuan-quickadd"
```

---

## 更新日志

### v1.4.1

本次为新窗口性能诊断测试版本，欢迎大家参与测试与反馈。

- 新增可选的新窗口性能诊断，默认关闭，可在设置中开启。
- 支持查看、复制和清空最近 30 条本地记录。
- 正在排查独立窗口偶发白屏和加载缓慢问题。[查看参与方式](#window-diagnostics) · [提交反馈](https://github.com/Ouaaye/siyuan-quickadd/issues/4)

### v1.4.0
- 新增「运行插件命令」动作类型，支持调用其他插件暴露的接口或思源标准命令。
- 开放对外插件接口（`executeAction`、`executeActionDetailed`、`listActions`、`registerActions` 等），支持外部插件联动与动作注入。
- 新增「焦点窗口内新建笔记也弹出新窗口」设置项，以及新窗口卡顿自动清缓存重载机制。
- 重新更新了一下说明文档。

### v1.3.1
- 新增模板「步骤别名（`as`）」与 `{{created:别名}}`、`{{firstCreatedId}}`、`{{lastCreated*}}` 等跨步骤变量，解决连续运行宏时文档 ID 串链问题。
- 新建文档改为先建空文档再写正文，正文中的 `{{docid}}` 和 `{{title}}` 现在能正确指向新文档自身；修复同名「仍然新建」在部分笔记本失效及目录选择器超过 64 条被截断的问题。
- 编辑器输入框下方增加常用变量快捷标签与可折叠的「变量速查总表」，并统一优化弹窗排版与按钮样式。

<details>
<summary>查看更早版本记录（v1.3.0 / v1.2.0 / v1.1.0 / v1.0.3）</summary>

- **v1.3.0**：新增桌面端「全局快捷键悬浮面板」；统一主面板与悬浮窗的树形路径选择器，支持展开折叠与关键字搜索；修复面板刚打开时的鼠标幽灵悬停问题。
- **v1.2.0**：改为单文件打包，修复鸿蒙原生思源启动失败问题；自动恢复思源 3.8.x 同步覆盖的默认快捷键；新增「打开 QuickAdd 设置」命令入口；修复重复按快捷键打开多个面板的问题。
- **v1.1.0**：新增英文界面，支持在思源快捷键设置中自定义面板与单个动作的快捷键。
- **v1.0.3**：新建文档新增「每次执行时选择位置（可跨笔记本）」模式。

</details>
