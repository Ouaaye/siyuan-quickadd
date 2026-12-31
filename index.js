var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// src/host.js
var require_host = __commonJS({
  "src/host.js"(exports2, module2) {
    var siyuan2 = null;
    function configureHost2(host) {
      siyuan2 = host;
    }
    function hostRequire() {
      if (!siyuan2) {
        throw new Error("QuickAdd host API is not configured");
      }
      return siyuan2;
    }
    module2.exports = {
      configureHost: configureHost2,
      hostRequire
    };
  }
});

// i18n/zh_CN.json
var require_zh_CN = __commonJS({
  "i18n/zh_CN.json"(exports2, module2) {
    module2.exports = {
      windowDiagnostics: "\u65B0\u7A97\u53E3\u6027\u80FD\u8BCA\u65AD",
      windowDiagnosticsHint: "\u4EC5\u8BB0\u5F55 QuickAdd \u6253\u5F00\u7684\u65B0\u7A97\u53E3\u3002\u672C\u673A\u4FDD\u7559\u6700\u8FD1 30 \u6761\uFF0C\u4E0D\u542B\u7B14\u8BB0\u6807\u9898\u3001\u6B63\u6587\u6216 ID\u3002\u5173\u95ED\u540E\u505C\u6B62\u91C7\u6837\u3002",
      windowLog: "\u65B0\u7A97\u53E3\u8BCA\u65AD\u8BB0\u5F55",
      windowLogHint: "\u6700\u65B0\u5728\u524D\u3002\u5404\u9879\u4E3A\u52A8\u4F5C\u5F00\u59CB\u540E\u7684\u7D2F\u8BA1\u6BEB\u79D2\u6570\uFF0C\u53EF\u80FD\u5305\u542B\u624B\u52A8\u8F93\u5165\u65F6\u95F4\u3002openMs \u4E3A\u8BF7\u6C42\u5F00\u7A97\uFF0CreadyMs \u4E3A\u68C0\u6D4B\u5230\u601D\u6E90\u5C31\u7EEA\u3001\u52A0\u8F7D\u906E\u7F69\u6D88\u5931\u4E14\u7F16\u8F91\u533A\u53EF\u7F16\u8F91\u3002pageAgeMin \u4E3A\u4E3B\u9875\u9762\u5DF2\u8FD0\u884C\u5206\u949F\u6570\u3002",
      emptyWindowLog: "\u6682\u65E0\u8BCA\u65AD\u8BB0\u5F55",
      copyWindowLog: "\u590D\u5236\u8BB0\u5F55",
      clearWindowLog: "\u6E05\u7A7A\u8BB0\u5F55",
      openPanel: "\u6253\u5F00 QuickAdd \u9762\u677F",
      openGlobalPanel: "\u6253\u5F00 QuickAdd \u5168\u5C40\u9762\u677F",
      globalPanelNotReady: "QuickAdd \u5C1A\u672A\u51C6\u5907\u597D",
      globalPanelRunning: "\u6267\u884C\u4E2D\u2026",
      globalPanelFailed: "\u6267\u884C\u5931\u8D25",
      openSettings: "\u6253\u5F00 QuickAdd \u8BBE\u7F6E",
      manage: "\u52A8\u4F5C\u7BA1\u7406",
      newAction: "\u65B0\u5EFA\u52A8\u4F5C",
      editAction: "\u7F16\u8F91\u52A8\u4F5C",
      save: "\u4FDD\u5B58",
      cancel: "\u53D6\u6D88",
      delete: "\u5220\u9664",
      empty: "\u8FD8\u6CA1\u6709\u52A8\u4F5C",
      run: "\u6267\u884C",
      showTopBar: "\u663E\u793A\u9876\u680F\u6309\u94AE",
      showTopBarHint: "\u5728\u9876\u680F\u663E\u793A QuickAdd \u95EA\u7535\u6309\u94AE",
      showSlash: "\u663E\u793A\u659C\u6760\u83DC\u5355",
      showSlashHint: "\u5728\u7F16\u8F91\u5668\u8F93\u5165 / \u65F6\u5217\u51FA\u6240\u6709\u52A8\u4F5C",
      notifyOnRun: "\u6267\u884C\u540E\u63D0\u793A",
      notifyOnRunHint: "\u52A8\u4F5C\u6267\u884C\u5B8C\u6210\u540E\u663E\u793A\u7ED3\u679C\u63D0\u793A",
      openInNewWindow: "\u7126\u70B9\u7A97\u53E3\u5185\u65B0\u5EFA\u7B14\u8BB0\u4E5F\u5F39\u51FA\u65B0\u7A97\u53E3",
      openInNewWindowHint: "\u5F00\u542F\u540E\uFF0C\u5728\u601D\u6E90\u7A97\u53E3\u5185\u901A\u8FC7\u9762\u677F/\u5FEB\u6377\u952E/\u659C\u6760\u6267\u884C\u65B0\u5EFA\u6587\u6863\u3001\u8BB0\u5F55\u7B49\u52A8\u4F5C\u65F6\uFF0C\u4E0E\u5168\u5C40\u9762\u677F\u4E00\u81F4\uFF1A\u4E0D\u5728\u6807\u7B7E\u680F\u6253\u5F00\uFF0C\u800C\u662F\u5F39\u51FA\u65B0\u7A97\u53E3\u663E\u793A\u6587\u6863\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF0C\u4FDD\u6301\u6807\u7B7E\u9875\u6253\u5F00\uFF09\u3002\u72EC\u7ACB\u7A97\u53E3\u9996\u6B21\u5F39\u51FA\u7EA6\u9700 1\u20132 \u79D2\u52A0\u8F7D\uFF1B\u82E5\u672C\u673A\u6D4F\u89C8\u5668\u7F13\u5B58\u635F\u574F\u5BFC\u81F4\u7A97\u53E3\u957F\u65F6\u95F4\u65E0\u54CD\u5E94\uFF0C\u63D2\u4EF6\u4F1A\u81EA\u52A8\u6E05\u7F13\u5B58\u91CD\u8F7D\u4E00\u6B21\u3002",
      detachedWindowRecovering: "\u68C0\u6D4B\u5230\u65B0\u7A97\u53E3\u52A0\u8F7D\u8D85\u65F6\uFF0C\u6B63\u5728\u81EA\u52A8\u6E05\u7406\u7F13\u5B58\u5E76\u91CD\u65B0\u52A0\u8F7D\u2026",
      detachedWindowStillStuck: "\u65B0\u7A97\u53E3\u4ECD\u672A\u80FD\u6B63\u5E38\u52A0\u8F7D\uFF1A\u53EF\u80FD\u662F\u672C\u673A\u7F13\u5B58\u635F\u574F\u3002\u8BF7\u5B8C\u5168\u9000\u51FA\u601D\u6E90\u540E\u5220\u9664 SiYuan-Electron/Cache \u4E0E Code Cache \u76EE\u5F55\u518D\u91CD\u542F\u3002",
      manageHint: "\u65B0\u589E\u3001\u7F16\u8F91\u3001\u6392\u5E8F\u3001\u5BFC\u5165\u5BFC\u51FA\u52A8\u4F5C",
      openManager: "\u6253\u5F00\u52A8\u4F5C\u7BA1\u7406",
      capture: "\u8BB0\u5F55",
      template: "\u65B0\u5EFA\u6587\u6863",
      macro: "\u5B8F",
      multi: "\u9009\u62E9\u52A8\u4F5C",
      pluginAction: "\u8FD0\u884C\u63D2\u4EF6\u547D\u4EE4",
      pluginName: "\u63D2\u4EF6\u540D\u79F0",
      pluginNameHint: "\u76EE\u6807\u63D2\u4EF6 plugin.json \u4E2D\u7684 name\uFF0C\u4F8B\u5982 siyuan-annotation",
      pluginActionId: "\u52A8\u4F5C ID (actionId)",
      pluginActionIdHint: "\u8C03\u7528\u76EE\u6807\u63D2\u4EF6\u5B9E\u4F8B\u4E0A\u7684 executeAction(actionId, vars, context)\uFF0C\u4F8B\u5982 open-annotations\u3001annotate-selection\u3001choose-notebook",
      pluginActionVars: "\u4F20\u7ED9\u52A8\u4F5C\u7684\u53C2\u6570\uFF08\u53EF\u9009\uFF09",
      pluginActionVarsHint: "\u6BCF\u884C\u4E00\u4E2A key=value\uFF1B\u652F\u6301 {{input:\u63D0\u793A\u8BED}} \u7B49 QuickAdd \u53D8\u91CF\uFF08\u4F1A\u5408\u5E76\u4E00\u6B21\u5F39\u7A97\u8F93\u5165\uFF09\u3002\u7559\u7A7A\u5219\u53EA\u4F20\u7A7A\u5BF9\u8C61\u3002",
      pluginActionIncomplete: "\u8BF7\u586B\u5199\u76EE\u6807\u63D2\u4EF6\u540D\u79F0\u548C\u52A8\u4F5C ID",
      pluginNotInstalled: "\u672A\u5B89\u88C5\u6216\u672A\u542F\u7528\u63D2\u4EF6\uFF1A{plugin}",
      pluginNoExecuteApi: "\u63D2\u4EF6 {plugin} \u672A\u66B4\u9732 executeAction \u63A5\u53E3\uFF0C\u4E14\u672A\u627E\u5230\u5BF9\u5E94\u547D\u4EE4",
      pluginCommandNotFound: "\u672A\u627E\u5230\u547D\u4EE4\uFF1A{plugin} / {action}\uFF08\u586B langKey \u6216\u5B8C\u6574\u547D\u4EE4 ID\uFF09",
      pluginCommandDisabled: "\u76EE\u6807\u601D\u6E90\u547D\u4EE4\u5F53\u524D\u5904\u4E8E\u7981\u7528\u72B6\u6001",
      pluginMode: "\u8C03\u7528\u65B9\u5F0F",
      pluginModeAuto: "\u81EA\u52A8\uFF08\u4F18\u5148 executeAction\uFF0C\u56DE\u9000\u601D\u6E90\u547D\u4EE4\uFF09",
      pluginModeApi: "\u4EC5\u8C03\u7528\u63D2\u4EF6\u63A5\u53E3 executeAction",
      pluginModeCommand: "\u4EC5\u8FD0\u884C\u601D\u6E90\u547D\u4EE4\uFF08plugin.commands\uFF09",
      pluginActionFailed: "\u63D2\u4EF6 {plugin} \u7684\u52A8\u4F5C {action} \u6267\u884C\u672A\u6210\u529F",
      pluginActionOk: "\u5DF2\u6267\u884C\u63D2\u4EF6\u52A8\u4F5C",
      pluginActionError: "\u63D2\u4EF6\u52A8\u4F5C\u6267\u884C\u51FA\u9519\uFF1A{name}",
      actionRunFailed: "\u52A8\u4F5C\u300C{name}\u300D\u6267\u884C\u672A\u6210\u529F",
      externalActionsSection: "\u5916\u90E8\u63D2\u4EF6\u63D0\u4F9B\u7684\u52A8\u4F5C",
      externalTag: "\u6765\u81EA {owner}",
      externalActionReadOnly: "\u7531\u8D21\u732E\u63D2\u4EF6\u6CE8\u518C/\u6CE8\u9500\uFF0C\u53EA\u8BFB\uFF1B\u91CD\u542F\u6216\u91CD\u8F7D\u540E\u7531\u5BF9\u65B9\u91CD\u65B0\u6CE8\u518C",
      externalOwnerRequired: "\u6CE8\u518C\u5916\u90E8\u52A8\u4F5C\u9700\u8981\u975E\u7A7A\u7684 ownerId\uFF08\u5EFA\u8BAE\u7528\u63D2\u4EF6\u540D\uFF09",
      actionDisabledError: "\u52A8\u4F5C\u300C{name}\u300D\u5DF2\u88AB\u7981\u7528\uFF08\u53EF\u7528 force: true \u5F3A\u5236\u6267\u884C\uFF09",
      actionFailedGeneric: "\u52A8\u4F5C\u6267\u884C\u5931\u8D25\u6216\u5DF2\u53D6\u6D88",
      externalApiMismatch: "\u5916\u90E8\u52A8\u4F5C\u63A5\u53E3\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u8D21\u732E\u65B9\u4F7F\u7528 v{version}\uFF0C\u5F53\u524D\u652F\u6301 v{supported}",
      externalActionsArrayRequired: "\u5916\u90E8\u52A8\u4F5C\u5217\u8868\u5FC5\u987B\u662F\u6570\u7EC4",
      externalActionFieldsRequired: "\u6BCF\u4E2A\u5916\u90E8\u52A8\u4F5C\u5FC5\u987B\u5305\u542B\u975E\u7A7A id \u548C name",
      externalActionConflict: "\u5916\u90E8\u52A8\u4F5C ID \u51B2\u7A81\uFF1A{id}",
      externalActionRunnerRequired: "\u5916\u90E8\u52A8\u4F5C {id} \u5FC5\u987B\u63D0\u4F9B run(ctx, action) \u51FD\u6570\u6216 type:'plugin' \u914D\u7F6E",
      ungrouped: "\u672A\u5206\u7EC4",
      enterValues: "\u586B\u5199\u5185\u5BB9",
      enterValuesHint: "\u586B\u5B8C\u540E\u76F4\u63A5\u6309 Enter \u6267\u884C\uFF0CEsc \u53D6\u6D88\u3002",
      chooseNotebook: "\u9009\u62E9\u7B14\u8BB0\u672C",
      chooseFolder: "\u9009\u62E9\u4FDD\u5B58\u8DEF\u5F84",
      chooseLocation: "\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E",
      invalidPath: "\u8DEF\u5F84\u65E0\u6548",
      noMatchingPaths: "\u6CA1\u6709\u5339\u914D\u7684\u8DEF\u5F84",
      createWithEnter: "Enter \u521B\u5EFA",
      currentParentPath: "\u5F53\u524D\u7236\u8DEF\u5F84",
      existingPath: "\u5DF2\u6709\u8DEF\u5F84",
      noNotebooks: "\u6CA1\u6709\u53EF\u7528\u7684\u7B14\u8BB0\u672C",
      notebook: "\u7B14\u8BB0\u672C",
      defaultLocation: "\u9ED8\u8BA4\u4F4D\u7F6E",
      folderPlaceholder: "\u9009\u62E9\u5DF2\u6709\u8DEF\u5F84\uFF0C\u6216\u8F93\u5165\u65B0\u7684\u5B50\u8DEF\u5F84\u2026",
      folderHint: "\u8F93\u5165\u5DF2\u6709\u540D\u79F0\u4F1A\u590D\u7528\u8DEF\u5F84\uFF1B\u8F93\u5165\u65B0\u540D\u79F0\u4F1A\u521B\u5EFA\u65B0\u5C42\u7EA7\u3002\u2191\u2193 \u9009\u62E9\uFF0CEnter \u786E\u8BA4\uFF0CEsc \u53D6\u6D88\u3002",
      locationPlaceholder: "\u9009\u62E9\u5DF2\u6709\u8DEF\u5F84\uFF0C\u6216\u8F93\u5165\u65B0\u7684\u8DEF\u5F84\u2026",
      saveLocation: "\u4FDD\u5B58\u4F4D\u7F6E",
      locationHint: "\u70B9 \u25B8 \u5C55\u5F00\u5B50\u8DEF\u5F84\uFF0C\u70B9\u540D\u79F0\u9009\u4E2D\uFF08\u4E0D\u76F4\u63A5\u8FDB\u5165\u4E0B\u4E00\u6B65\uFF09\uFF1B\u300C\u4E0A\u4E00\u7EA7\u300D\u8FD4\u56DE\u7236\u76EE\u5F55\uFF1BEnter \u6216\u300C\u786E\u5B9A\u300D\u786E\u8BA4\u3002",
      upOneLevel: "\u4E0A\u4E00\u7EA7",
      expandAll: "\u5C55\u5F00\u5168\u90E8",
      collapseAll: "\u6536\u8D77\u5168\u90E8",
      expandFolder: "\u5C55\u5F00\u5B50\u8DEF\u5F84",
      collapseFolder: "\u6298\u53E0\u5B50\u8DEF\u5F84",
      selectedLabel: "\u5DF2\u9009",
      back: "\u4E0A\u4E00\u6B65",
      next: "\u4E0B\u4E00\u6B65",
      selectedLocation: "\u5DF2\u9009\u4F4D\u7F6E",
      loadingPaths: "\u6B63\u5728\u8BFB\u53D6\u8DEF\u5F84\u2026",
      chooseDocument: "\u9009\u62E9\u6587\u6863",
      searchDocuments: "\u8F93\u5165\u6807\u9898\u5173\u952E\u5B57\u641C\u7D22\u6587\u6863\u2026",
      searchDocumentsHint: "\u8F93\u5165\u5173\u952E\u5B57\u5F00\u59CB\u641C\u7D22",
      searching: "\u641C\u7D22\u4E2D\u2026",
      noMatchingDocuments: "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u6587\u6863",
      searchManyActions: "\u641C\u7D22\u52A8\u4F5C\uFF0C\u52FE\u9009\u540E\u53EF\u6279\u91CF\u6267\u884C\u2026",
      searchActions: "\u641C\u7D22\u52A8\u4F5C\uFF0C\u56DE\u8F66\u6267\u884C\u2026",
      searchActionLabel: "\u641C\u7D22\u52A8\u4F5C",
      noMatchingActions: "\u6CA1\u6709\u5339\u914D\u7684\u52A8\u4F5C",
      createFirstAction: "\u8FD8\u6CA1\u6709\u52A8\u4F5C\uFF0C\u70B9\u51FB\u300C\u7BA1\u7406\u52A8\u4F5C\u300D\u521B\u5EFA",
      confirm: "\u786E\u8BA4",
      ok: "\u786E\u5B9A",
      useCurrentNotebook: "\uFF08\u4F7F\u7528\u5F53\u524D\u6587\u6863\u6240\u5728\u7B14\u8BB0\u672C\uFF09",
      currentDocument: "\u5F53\u524D\u6587\u6863",
      macroDocument: "\u5B8F\u4E2D\u65B0\u5EFA/\u6253\u5F00\u7684\u6587\u6863",
      cursor: "\u5149\u6807\u5904",
      documentAtPath: "\u6307\u5B9A\u8DEF\u5F84\u7684\u6587\u6863",
      todayDailyNote: "\u4ECA\u5929\u7684\u65E5\u8BB0",
      specifiedDocumentId: "\u6307\u5B9A\u6587\u6863 ID",
      append: "\u8FFD\u52A0\u5230\u6587\u6863\u672B\u5C3E",
      prepend: "\u63D2\u5165\u5230\u6587\u6863\u5F00\u5934",
      afterBlock: "\u5F53\u524D\u5757\u4E4B\u540E",
      childBlock: "\u4F5C\u4E3A\u5F53\u524D\u5757\u7684\u5B50\u5757",
      currentNotebookFallback: "\u4E3A\u7A7A\u65F6\u4F7F\u7528\u5F53\u524D\u6587\u6863\u6240\u5728\u7B14\u8BB0\u672C",
      documentPath: "\u6587\u6863\u8DEF\u5F84",
      exampleCapturePath: "\u5982 /\u6536\u96C6\u7BB1/\u7075\u611F",
      fullDocumentPathHint: "\u6587\u6863\u5B8C\u6574\u8DEF\u5F84\uFF08hpath\uFF09\uFF0C\u652F\u6301 {{date:...}} \u7B49\u53D8\u91CF\uFF1B\u4E0D\u5B58\u5728\u65F6\u81EA\u52A8\u521B\u5EFA",
      documentId: "\u6587\u6863 ID",
      targetBlockId: "\u76EE\u6807\u6587\u6863\u7684\u5757 ID",
      target: "\u76EE\u6807",
      insertPosition: "\u63D2\u5165\u4F4D\u7F6E",
      cursorIgnoresPosition: "\u76EE\u6807\u4E3A\u300C\u5149\u6807\u5904\u300D\u65F6\u5FFD\u7565\u6B64\u9879",
      captureContent: "\u8BB0\u5F55\u5185\u5BB9",
      captureExample: "- {{time}} {{input:\u5185\u5BB9}}",
      captureFormatHint: "\u652F\u6301 Markdown\uFF1B{{docid}} \u53D6\u6700\u8FD1\u5904\u7406\u7684\u6587\u6863\uFF08\u7D27\u8DDF\u65B0\u5EFA\u6B65\u9AA4\u5199 (({{docid}})) \u5373\u56DE\u94FE\uFF09\uFF1B\u6B64\u5904\u4E0D\u652F\u6301 {{now}} \u8BED\u6CD5",
      openAfterCapture: "\u8BB0\u5F55\u540E\u6253\u5F00\u76EE\u6807\u6587\u6863",
      inlineMarkdown: "\u5185\u8054 Markdown",
      templateFileSource: "\u6A21\u677F\u6587\u4EF6\uFF08data/templates\uFF09",
      openExisting: "\u6253\u5F00\u5DF2\u6709\u6587\u6863",
      createDuplicate: "\u4ECD\u7136\u65B0\u5EFA",
      notebookAndPath: "\u6307\u5B9A\u7B14\u8BB0\u672C + \u7236\u8DEF\u5F84\uFF08\u7EDD\u5BF9\uFF09",
      siblingDocument: "\u5F53\u524D\u6587\u6863\u6240\u5728\u76EE\u5F55\uFF08\u540C\u7EA7\uFF09",
      childDocument: "\u4F5C\u4E3A\u5F53\u524D\u6587\u6863\u7684\u5B50\u6587\u6863",
      currentNotebookRoot: "\u5F53\u524D\u7B14\u8BB0\u672C\u6839\u76EE\u5F55",
      chooseLocationEachTime: "\u6BCF\u6B21\u6267\u884C\u65F6\u9009\u62E9\u4F4D\u7F6E\uFF08\u53EF\u8DE8\u7B14\u8BB0\u672C\uFF09",
      fixedLocationHint: "\u7236\u8DEF\u5F84\u53EA\u5728\u4F60\u9009\u62E9\u7684\u7B14\u8BB0\u672C\u5185\u751F\u6548\uFF1B\u4E0D\u5B58\u5728\u65F6\u4F1A\u81EA\u52A8\u521B\u5EFA\u7236\u6587\u6863\u3002",
      siblingLocationHint: "\u65B0\u6587\u6863\u548C\u5F53\u524D\u6587\u6863\u540C\u7EA7\uFF0C\u7B14\u8BB0\u672C\u81EA\u52A8\u8DDF\u968F\u5F53\u524D\u6587\u6863\u3002",
      childLocationHint: "\u65B0\u6587\u6863\u6210\u4E3A\u5F53\u524D\u6587\u6863\u7684\u5B50\u6587\u6863\uFF0C\u7B14\u8BB0\u672C\u81EA\u52A8\u8DDF\u968F\u5F53\u524D\u6587\u6863\u3002",
      rootLocationHint: "\u65B0\u6587\u6863\u653E\u5728\u5F53\u524D\u7B14\u8BB0\u672C\u7684\u6839\u76EE\u5F55\u3002",
      runtimeLocationHint: "\u6267\u884C\u65F6\u5148\u9009\u62E9\u7B14\u8BB0\u672C\uFF0C\u518D\u9009\u62E9\u6216\u8F93\u5165\u4FDD\u5B58\u8DEF\u5F84\uFF1B\u4E0B\u65B9\u662F\u9009\u62E9\u5668\u7684\u9ED8\u8BA4\u503C\uFF0C\u4E0D\u4F1A\u9650\u5236\u5207\u6362\u3002",
      location: "\u4F4D\u7F6E",
      defaultNotebookHint: "\u9009\u62E9\u5668\u7684\u9ED8\u8BA4\u7B14\u8BB0\u672C\uFF1B\u4E3A\u7A7A\u65F6\u4F7F\u7528\u5F53\u524D\u6587\u6863\u6240\u5728\u7B14\u8BB0\u672C",
      defaultParentPathHint: "\u652F\u6301 {{date:...}}\u3001{{input:...}} \u53D8\u91CF\uFF1B\u6B64\u5904\u4E3A\u9ED8\u8BA4\u4F4D\u7F6E\uFF0C\u6267\u884C\u65F6\u53EF\u518D\u9009\u62E9\u6216\u8F93\u5165\u5176\u4ED6\u8DEF\u5F84",
      selectParentPathHint: "\u652F\u6301 {{date:...}}\u3001{{input:...}} \u53D8\u91CF\uFF1B\u70B9\u300C\u9009\u62E9\u300D\u53EF\u6D4F\u89C8\u76EE\u5F55\uFF0C\u4E5F\u53EF\u76F4\u63A5\u8F93\u5165\u8DEF\u5F84",
      defaultNotebook: "\u9ED8\u8BA4\u7B14\u8BB0\u672C",
      defaultParentPath: "\u9ED8\u8BA4\u7236\u8DEF\u5F84",
      parentPath: "\u7236\u8DEF\u5F84",
      folderExample: "\u5982 /\u6280\u80FD\u5B66\u4E60/\u7F16\u7A0B",
      choose: "\u9009\u62E9",
      chooseChildPathFirst: "\u6267\u884C\u65F6\u5148\u9009\u62E9\u5B50\u8DEF\u5F84\uFF08\u5217\u51FA\u7236\u8DEF\u5F84\u4E0B\u7684\u73B0\u6709\u5C42\u7EA7\uFF0C\u4E5F\u53EF\u8F93\u5165\u65B0\u8DEF\u5F84\uFF09\uFF0C\u518D\u586B\u5199\u6807\u9898\u7B49\u53D8\u91CF",
      selectTemplateFile: "\uFF08\u9009\u62E9\u6A21\u677F\u6587\u4EF6\uFF09",
      templateFile: "\u6A21\u677F\u6587\u4EF6",
      templateFileHint: "\u6765\u81EA <code>data/templates</code>\uFF0C\u652F\u6301\u601D\u6E90\u6A21\u677F\u8BED\u6CD5\uFF08<code>.action{\u2026}</code>\u3001<code>{{.title}}</code>\u3001<code>{{now | date &quot;2006-01-02&quot;}}</code>\uFF09",
      refresh: "\u5237\u65B0",
      openFolder: "\u6253\u5F00\u76EE\u5F55",
      templateContent: "\u6A21\u677F\u5185\u5BB9",
      templateContentPlaceholder: "\u8F93\u5165 Markdown \u6A21\u677F\u5185\u5BB9\uFF08\u53EF\u7559\u7A7A\uFF09",
      templateContentHint: "\u652F\u6301 Markdown\uFF1B\u6B63\u6587\u91CC {{title}}/{{docid}} \u6307\u672C\u7BC7\u81EA\u8EAB\uFF0C\u5F15\u7528\u524D\u9762\u6B65\u9AA4\u5EFA\u7684\u6587\u6863\u7528 {{created:\u522B\u540D}}\uFF08\u5728\u5BF9\u5E94\u6A21\u677F\u586B\u300C\u6B65\u9AA4\u522B\u540D\u300D\uFF09",
      title: "\u6807\u9898",
      titleExample: "{{date:YYYY-MM-DD}} {{input:\u6807\u9898}}",
      titleHint: '\u652F\u6301\u65E5\u671F/\u8F93\u5165\u53D8\u91CF\u53CA {{now | date "..."}}\uFF1B\u6B64\u5904 {{title}} \u6307\u5F53\u524D\u4E0A\u4E0B\u6587\u6807\u9898\uFF0C\u7559\u7A7A\u521B\u5EFA\u672A\u547D\u540D\u6587\u6863',
      contentSource: "\u5185\u5BB9\u6765\u6E90",
      tags: "\u6807\u7B7E",
      tagsExample: "\u5982 \u8BFB\u4E66, \u5F85\u6574\u7406",
      tagsHint: "\u591A\u4E2A\u6807\u7B7E\u7528\u9017\u53F7\u5206\u9694",
      duplicateTitle: "\u540C\u540D\u6587\u6863",
      openAfterCreate: "\u521B\u5EFA\u540E\u6253\u5F00\u65B0\u6587\u6863",
      moveUp: "\u4E0A\u79FB",
      moveDown: "\u4E0B\u79FB",
      remove: "\u79FB\u9664",
      steps: "\u6267\u884C\u6B65\u9AA4",
      noSteps: "\u8FD8\u6CA1\u6709\u6B65\u9AA4",
      pickStep: "\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u52A8\u4F5C\u2026",
      addStep: "\u6DFB\u52A0\u6B65\u9AA4",
      macroHint: "\u5B50\u52A8\u4F5C\u6309\u987A\u5E8F\u6267\u884C\u5E76\u5171\u4EAB\u4E0A\u4E0B\u6587\uFF0C\u53D8\u91CF\u53EA\u586B\u4E00\u6B21\u3002\u6A21\u677F\u81EA\u8EAB\u6B63\u6587\u91CC {{docid}} \u6307\u672C\u7BC7 ID\uFF1B\u540E\u7EED\u6B65\u9AA4\u5F15\u7528\u524D\u9762\u6B65\u9AA4\u5EFA\u7684\u6587\u6863\uFF0C\u63A8\u8350\u7ED9\u8BE5\u6A21\u677F\u586B\u4E00\u4E2A\u300C\u6B65\u9AA4\u522B\u540D\u300D\u518D\u7528 {{created:\u522B\u540D}} \u5F15\u7528\uFF08\u4E0D\u53D7 openAfter \u5F00\u5173\u5F71\u54CD\uFF09\u3002",
      mode: "\u5165\u53E3\u6A21\u5F0F",
      singleActionMode: "\u5355\u9009\u5165\u53E3\uFF1A\u53EA\u6267\u884C\u4E00\u4E2A\u52A8\u4F5C",
      multiActionMode: "\u591A\u9009\u6267\u884C\uFF1A\u53EF\u52FE\u9009\u591A\u4E2A\u52A8\u4F5C",
      multiOrderHint: "\u591A\u9009\u6267\u884C\u4F1A\u6309\u4E0B\u65B9\u201C\u5305\u542B\u7684\u52A8\u4F5C\u201D\u914D\u7F6E\u987A\u5E8F\u4E32\u884C\u8FD0\u884C\uFF0C\u5E76\u5171\u4EAB\u540C\u4E00\u4EFD\u4E0A\u4E0B\u6587\u4E0E\u53D8\u91CF\u3002",
      includedActions: "\u5305\u542B\u7684\u52A8\u4F5C",
      noOtherActions: "\u8FD8\u6CA1\u6709\u5176\u4ED6\u52A8\u4F5C",
      stopOnError: "\u67D0\u4E2A\u52A8\u4F5C\u5931\u8D25\u540E\u505C\u6B62\u540E\u7EED\u52A8\u4F5C",
      singleActionHint: "\u8FD0\u884C\u65F6\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\u52A8\u4F5C\uFF1B\u82E5\u53EA\u9700\u56FA\u5B9A\u987A\u5E8F\uFF0C\u8BF7\u4F7F\u7528\u201C\u5B8F\u201D\u3002",
      multiSelectionHint: "\u591A\u9009\u81F3\u5C11\u9700\u8981\u52FE\u9009\u4E00\u4E2A\u52A8\u4F5C\uFF1B\u53D6\u6D88\u5F39\u7A97\u4E0D\u4F1A\u6267\u884C\u4EFB\u4F55\u5185\u5BB9\u3002",
      newActionName: "\u65B0\u52A8\u4F5C",
      chooseParentDocument: "\u9009\u62E9\u7236\u6587\u6863",
      iconHint: "\u56FE\u6807\uFF08emoji \u6216 iconXxx\uFF09",
      actionName: "\u52A8\u4F5C\u540D\u79F0",
      hotkey: "\u5FEB\u6377\u952E",
      hotkeySettings: "\u4FDD\u5B58\u540E\u53EF\u5728\u601D\u6E90\u7684\u300C\u8BBE\u7F6E \u2192 \u5FEB\u6377\u952E \u2192 \u63D2\u4EF6\u300D\u4E2D\u4FEE\u6539\u3002",
      group: "\u5206\u7EC4",
      groupHint: "\u53EF\u9009\uFF0C\u7528\u4E8E\u9762\u677F\u4E2D\u5F52\u7C7B",
      variables: "\u53EF\u7528\u53D8\u91CF",
      actionNameRequired: "\u8BF7\u586B\u5199\u52A8\u4F5C\u540D\u79F0",
      saved: "\u5DF2\u4FDD\u5B58",
      deleteAction: "\u5220\u9664\u52A8\u4F5C",
      deleted: "\u5DF2\u5220\u9664",
      toggleEnabled: "\u542F\u7528/\u505C\u7528",
      edit: "\u7F16\u8F91",
      close: "\u5173\u95ED",
      import: "\u5BFC\u5165",
      export: "\u5BFC\u51FA",
      panel: "QuickAdd \u9762\u677F",
      openPicker: "\u6253\u5F00\u9762\u677F",
      manageActions: "\u7BA1\u7406\u52A8\u4F5C",
      exportActions: "\u5BFC\u51FA\u52A8\u4F5C (JSON)",
      exportHint: "\u590D\u5236\u4E0B\u9762\u7684 JSON \u4FDD\u5B58\u5373\u53EF\u3002",
      importActions: "\u5BFC\u5165\u52A8\u4F5C (JSON)",
      importHint: "\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684 JSON \u6570\u7EC4\uFF0C\u5BFC\u5165\u540E\u4F1A\u8FFD\u52A0\u5230\u73B0\u6709\u52A8\u4F5C\u3002",
      jsonArrayRequired: "\u9700\u8981 JSON \u6570\u7EC4",
      insertedAtCursor: "\u5DF2\u63D2\u5165\u5230\u5149\u6807\u5904",
      openDocumentOrSetLocation: "\u8BF7\u5148\u6253\u5F00\u4E00\u7BC7\u6587\u6863\uFF0C\u6216\u6539\u7528\u300C\u6307\u5B9A\u7B14\u8BB0\u672C + \u7236\u8DEF\u5F84\u300D",
      currentDocumentFolder: "\u5F53\u524D\u6587\u6863\u6240\u5728\u76EE\u5F55",
      underCurrentDocument: "\u5F53\u524D\u6587\u6863\u4E0B",
      runtimeLocation: "\u8FD0\u884C\u65F6\u9009\u62E9",
      locationCanceled: "\u5DF2\u53D6\u6D88\u9009\u62E9\u4F4D\u7F6E",
      pathCanceled: "\u5DF2\u53D6\u6D88\u9009\u62E9\u8DEF\u5F84",
      specifiedPath: "\u6307\u5B9A\u8DEF\u5F84",
      notebookRequired: "\u672A\u9009\u62E9\u7B14\u8BB0\u672C",
      titleRequired: "\u6807\u9898\u4E3A\u7A7A",
      openedExisting: "\u6587\u6863\u5DF2\u5B58\u5728\uFF0C\u5DF2\u6253\u5F00",
      templateFileRequired: "\u672A\u586B\u5199\u6A21\u677F\u6587\u4EF6",
      canceled: "\u5DF2\u53D6\u6D88",
      nestedChooseAction: "\u9009\u62E9\u52A8\u4F5C\u4E0D\u80FD\u518D\u5D4C\u5957\u9009\u62E9\u52A8\u4F5C",
      selectAtLeastOne: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u52A8\u4F5C",
      emptyMacro: "\u5B8F\u6CA1\u6709\u6B65\u9AA4",
      macroFinished: "\u5B8F\u5DF2\u6267\u884C",
      unsupportedNestedChooseAction: "\u9009\u62E9\u52A8\u4F5C\u4E0D\u80FD\u5728\u5B8F\u6216\u591A\u9009\u6267\u884C\u4E2D\u5D4C\u5957",
      emptyChooseAction: "\u8FD9\u4E2A\u9009\u62E9\u52A8\u4F5C\u8FD8\u6CA1\u6709\u53EF\u6267\u884C\u7684\u5B50\u52A8\u4F5C",
      missingAction: "\u52A8\u4F5C\u4E0D\u5B58\u5728\u6216\u5DF2\u5220\u9664",
      macroDocumentMissing: "\u5B8F\u4E2D\u8FD8\u6CA1\u6709\u65B0\u5EFA\u6216\u6253\u5F00\u6587\u6863",
      openDocumentFirst: "\u8BF7\u5148\u6253\u5F00\u4E00\u7BC7\u6587\u6863",
      dailyNoteFailed: "\u521B\u5EFA\u65E5\u8BB0\u5931\u8D25",
      dailyNote: "\u65E5\u8BB0",
      targetIdRequired: "\u672A\u586B\u5199\u76EE\u6807\u6587\u6863 ID",
      targetNotebookRequired: "\u8BF7\u4E3A\u300C\u6307\u5B9A\u8DEF\u5F84\u300D\u9009\u62E9\u7B14\u8BB0\u672C",
      targetPathRequired: "\u672A\u586B\u5199\u76EE\u6807\u6587\u6863\u8DEF\u5F84",
      contentRequired: "\u5185\u5BB9\u4E3A\u7A7A",
      cursorBlockRequired: "\u8BF7\u5C06\u5149\u6807\u653E\u5728\u8981\u63D2\u5165\u7684\u5757\u4E2D",
      missingTargetDocument: "\u672A\u627E\u5230\u76EE\u6807\u6587\u6863",
      invalidPathSegments: "\u8DEF\u5F84\u4E0D\u80FD\u5305\u542B . \u6216 ..",
      emptyDocumentPath: "\u6587\u6863\u8DEF\u5F84\u4E3A\u7A7A",
      unsupportedPlainTitle: "\u5F53\u524D\u7B14\u8BB0\u672C\u4E0D\u652F\u6301\u7EAF\u6587\u672C\u6587\u6863\u6807\u9898",
      documentCreationFailed: "\u521B\u5EFA\u6587\u6863\u5931\u8D25",
      untitledAction: "\u672A\u547D\u540D\u52A8\u4F5C",
      quickCaptureDemo: "\u5FEB\u901F\u8BB0\u5F55",
      newNoteDemo: "\u65B0\u5EFA\u7B14\u8BB0",
      enteringActionValues: "{action} \xB7 \u586B\u5199\u5185\u5BB9",
      inputPlaceholder: "\u8F93\u5165{label}\u2026",
      createPath: "\u65B0\u5EFA\uFF1A{path}",
      searchFailed: "\u641C\u7D22\u5931\u8D25\uFF1A{error}",
      runCount: "\u6267\u884C {count} \u4E2A",
      actionCount: "\u5171 {count} \u4E2A\u52A8\u4F5C",
      deleteNamedAction: "\u786E\u5B9A\u5220\u9664\u300C{name}\u300D\uFF1F",
      deleteNamedActionPermanently: "\u786E\u5B9A\u5220\u9664\u300C{name}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",
      importedActions: "\u5DF2\u5BFC\u5165 {count} \u4E2A\u52A8\u4F5C",
      openInFileManager: "\u8BF7\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u6253\u5F00\uFF1A{path}",
      runAction: "\u6267\u884C\uFF1A{name}",
      capturedAt: "\u5DF2\u8BB0\u5F55\u5230\u300C{name}\u300D",
      createdDocument: "\u5DF2\u65B0\u5EFA\u300C{name}\u300D",
      templateReadFailed: "\u8BFB\u53D6\u6A21\u677F\u6587\u4EF6\u5931\u8D25\uFF1A{status}",
      macroCycle: "\u5B8F\u51FA\u73B0\u5FAA\u73AF\u8C03\u7528\uFF1A{name}",
      actionsRun: "\u5DF2\u6267\u884C {count} \u4E2A\u52A8\u4F5C",
      actionsRunWithFailures: "\u5DF2\u6267\u884C {count} \u4E2A\u52A8\u4F5C\uFF0C{failed} \u4E2A\u5931\u8D25",
      actionFailed: "\u300C{name}\u300D\u6267\u884C\u5931\u8D25\uFF1A{error}",
      documentNotFound: "\u627E\u4E0D\u5230\u6587\u6863\uFF1A{path}",
      unknownTarget: "\u672A\u77E5\u7684\u76EE\u6807\u7C7B\u578B\uFF1A{target}",
      cursorInsertFailed: "\u65E0\u6CD5\u5728\u5149\u6807\u5904\u63D2\u5165\uFF1A{status}",
      requestFailed: "\u8BF7\u6C42\u5931\u8D25\uFF1A{path}",
      ambiguousPath: "\u65E0\u6CD5\u552F\u4E00\u89E3\u6790\u6587\u6863\u8DEF\u5F84\uFF1A{path}",
      createPathFailed: "\u521B\u5EFA\u6587\u6863\u5931\u8D25\uFF1A{path}",
      move: "\u79FB\u52A8",
      select: "\u9009\u62E9",
      toggleSelection: "\u52FE\u9009",
      promptExample: "\u63D0\u793A\u8BED",
      dateFormatExample: "YYYY\u5E74MM\u6708DD\u65E5",
      promptHint: "\uFF08\u6267\u884C\u65F6\u5F39\u7A97\u586B\u5199\uFF0C\u540C\u4E00\u63D0\u793A\u8BED\u53EA\u586B\u4E00\u6B21\uFF09",
      quickAddSyntax: "\u4E5F\u517C\u5BB9 QuickAdd \u5199\u6CD5\uFF1A",
      defaultPrompt: "\u5185\u5BB9",
      asAlias: "\u6B65\u9AA4\u522B\u540D\uFF08as\uFF09",
      asAliasExample: "step1 / step2",
      asAliasHint: "\u53EF\u9009\u3002\u81EA\u5DF1\u8D77\u4E2A\u540D\u5B57\uFF08\u5982 step1\u3001day\u3001noteA\uFF09\uFF0C\u540E\u7EED\u6B65\u9AA4\u7528 {{created:\u8BE5\u540D\u5B57}} \u5F15\u7528\u672C\u7BC7\u6587\u6863",
      varsHelpScope: "\u540C\u8F6E\u5B8F\u540E\u7EED\u6B65\u9AA4\u5F15\u7528\u524D\u9762\u6587\u6863\u7528 {{created:\u522B\u540D}} / {{planid}} / {{reviewid}}\uFF1B\u6B63\u6587\u91CC {{docid}} \u548C {{title}} \u6307\u672C\u7BC7\u6587\u6863\u81EA\u8EAB\u3002\u540C\u540D\u590D\u7528\u5DF2\u6709\u6587\u6863\u4F1A\u66F4\u65B0\u5F53\u524D\u6587\u6863\u4E0A\u4E0B\u6587\uFF0C\u4F46\u4E0D\u5360\u7528\u65B0\u5EFA\u69FD\u4F4D\u3002",
      varChipTitle: "\u70B9\u51FB\u63D2\u5165\u5230\u6700\u540E\u805A\u7126\u7684\u8F93\u5165\u6846\uFF1B\u672A\u805A\u7126\u8F93\u5165\u6846\u65F6\u590D\u5236\u8BE5\u53D8\u91CF",
      varAliasExampleName: "step1",
      varCopied: "\u53D8\u91CF\u5DF2\u590D\u5236",
      varCopyFallback: "\u8BF7\u624B\u52A8\u590D\u5236\uFF1A{text}",
      varsHelpSummary: "\u53D8\u91CF\u901F\u67E5\u603B\u8868\uFF08\u70B9\u6807\u7B7E\u53EF\u76F4\u63A5\u63D2\u5165\u8F93\u5165\u6846\uFF09",
      varColSyntax: "\u53D8\u91CF\u5199\u6CD5",
      varColMeaning: "\u5E72\u4EC0\u4E48\u7528",
      varColWhere: "\u5728\u54EA\u7528",
      varGroupInput: "\u8F93\u5165\u7C7B\uFF08\u5F39\u7A97\u8BE2\u95EE\uFF09",
      varGroupTimeCtx: "\u65F6\u95F4\u4E0E\u4E0A\u4E0B\u6587",
      varGroupDocRef: "\u6587\u6863\u4E0E\u8DE8\u6B65\u9AA4\u5F15\u7528",
      varGroupGo: "\u601D\u6E90\u6A21\u677F\u65E5\u671F\u8BED\u6CD5\uFF08\u6CE8\u610F\u9002\u7528\u8303\u56F4\uFF09",
      varDescInput: "\u6267\u884C\u524D\u5F39\u7A97\u586B\u5199\uFF1B\u76F8\u540C\u63D0\u793A\u8BED\u5728\u4E00\u6B21\u6267\u884C\u4E2D\u53EA\u5F39\u4E00\u6B21\u7A97\u3002{{input:\u63D0\u793A\u8BED}} \u4E3A\u63A8\u8350\u5199\u6CD5\u3002",
      varDescDateTime: "\u5F53\u524D\u65E5\u671F / \u65F6\u95F4 / \u65E5\u671F\u65F6\u95F4\uFF1Bdate \u652F\u6301 YYYY MM DD HH mm ss \u7B49 JS \u683C\u5F0F\u7B26\uFF08{{date}} \u9ED8\u8BA4 YYYY-MM-DD\uFF09\u3002",
      varDescDocMeta: "\u6700\u8FD1\u5904\u7406\u6587\u6863\u7684\u903B\u8F91\u8DEF\u5F84 / \u6240\u5C5E\u7B14\u8BB0\u672C\uFF08\u5F00\u59CB\u65F6\u4E3A\u5F53\u524D\u6253\u5F00\u7684\u6587\u6863\uFF09\u3002",
      varDescClipSelRandom: "\u7CFB\u7EDF\u526A\u8D34\u677F\u6587\u672C / \u5F53\u524D\u9009\u4E2D\u6587\u5B57 / \u6307\u5B9A\u4F4D\u6570\u968F\u673A\u5B57\u6BCD\u6570\u5B57\u3002",
      varDescTitle: "\u5728\u6A21\u677F\u6807\u9898\u91CC\u6307\u8FD0\u884C\u65F6\u4E0A\u4E0B\u6587\u6807\u9898\uFF1B\u5728\u6A21\u677F\u6B63\u6587\u91CC\u6307\u672C\u7BC7\u65B0\u6587\u6863\u6807\u9898\uFF1B\u5728\u6355\u83B7\u5185\u5BB9\u91CC\u6307\u6700\u8FD1\u5904\u7406\u6587\u6863\u7684\u6807\u9898\u3002",
      varDescDocid: "\u5728\u6A21\u677F\u6B63\u6587\u91CC\u6307\u672C\u7BC7\u6587\u6863\u81EA\u8EAB\u7684 ID\uFF1B\u5728\u540E\u7EED capture \u6216\u6B65\u9AA4\u4E2D\u6307\u6700\u8FD1\u5904\u7406\u7684\u6587\u6863 ID\u3002",
      varDescCreated: "\u7CBE\u786E\u5F15\u7528\u540C\u8F6E\u6267\u884C\u4E2D\u914D\u7F6E\u4E86\u540C\u540D\u300C\u6B65\u9AA4\u522B\u540D (as)\u300D\u6B65\u9AA4\u5904\u7406\u7684\u6587\u6863 ID\uFF08\u63A8\u8350\uFF0C\u4E0D\u53D7\u4E2D\u95F4\u8F85\u52A9\u6587\u6863\u5E72\u6270\uFF09\u3002",
      varDescPlanReview: "\u56FA\u5B9A\u540D\u79F0\u7684\u517C\u5BB9\u65E7\u53D8\u91CF\uFF08\u4FDD\u7559\u7ED9\u8001\u914D\u7F6E\uFF09\uFF1A\u5BF9\u5E94\u522B\u540D plan / review\uFF0C\u6216\u56DE\u9000\u7B2C 1 / \u7B2C 2 \u4E2A\u65B0\u5EFA\u6587\u6863\u3002\u65B0\u914D\u7F6E\u76F4\u63A5\u7528 {{created:\u81EA\u5B9A\u4E49\u522B\u540D}} \u5373\u53EF\u3002",
      varDescFirstCreated: "\u672C\u8F6E\u7B2C\u4E00\u4E2A\u771F\u6B63\u65B0\u5EFA\u6587\u6863\u7684 ID\uFF08\u590D\u7528\u5DF2\u6709\u6587\u6863\u4E0D\u8BA1\u5165\uFF09\u3002",
      varDescLastCreated: "\u672C\u8F6E\u6700\u8FD1\u4E00\u6B21\u65B0\u5EFA\u6587\u6863\u7684 ID / \u6807\u9898 / \u5B8C\u6574\u903B\u8F91\u8DEF\u5F84\uFF08\u4E5F\u53EF\u7528\u6355\u83B7\u76EE\u6807\u300C\u5B8F\u4E2D\u65B0\u5EFA/\u6253\u5F00\u7684\u6587\u6863\u300D\uFF09\u3002",
      varDescNowDate: '\u601D\u6E90 Go \u65E5\u671F\u683C\u5F0F\uFF082006=\u5E74 01=\u6708 02=\u65E5 15=\u65F6 04=\u5206 05=\u79D2\uFF09\uFF0C\u5982 {{now | date "2006-01-02"}}\u3002',
      varDescDotVars: "\u5F53\u524D\u6E32\u67D3\u4E0A\u4E0B\u6587\u7684\u6587\u6863\u6807\u9898 / \u6587\u6863 ID\uFF08\u6A21\u677F\u6B63\u6587\u91CC\u5373\u672C\u7BC7\u6587\u6863\uFF09\u3002",
      varWhereAllVars: "\u6807\u9898\u3001\u8DEF\u5F84\u3001\u6A21\u677F\u6B63\u6587\u3001\u6355\u83B7\u5185\u5BB9",
      varWhereTitleCtx: "\u6807\u9898\u3001\u6A21\u677F\u6B63\u6587\u3001\u6355\u83B7\u5185\u5BB9",
      varWhereDocidScope: "\u6A21\u677F\u6B63\u6587\uFF08\u672C\u7BC7\uFF09\u3001\u6355\u83B7/\u540E\u7EED\u6B65\u9AA4\uFF08\u6700\u8FD1\u5904\u7406\u6587\u6863\uFF09",
      varWhereLaterSteps: "\u540E\u7EED\u6B65\u9AA4\uFF08\u6A21\u677F\u6B63\u6587\u672B\u5C3E\u94FE/\u6355\u83B7\u6B63\u6587\uFF09\uFF1B\u4E0D\u5EFA\u8BAE\u5199\u5728\u8BE5\u6587\u6863\u81EA\u8EAB\u6B63\u6587\u91CC\u53D6\u5B83\u81EA\u5DF1\u7684\u522B\u540D",
      varWhereGoOnly: "\u4EC5\u6A21\u677F\u6807\u9898\u4E0E\u6A21\u677F\u6B63\u6587\u652F\u6301\uFF08capture \u6B63\u6587\u548C\u8DEF\u5F84\u4E0D\u652F\u6301\uFF09",
      varHelpQuickAddNote: "\u517C\u5BB9\u8BF4\u660E\uFF1A\u5927\u5C0F\u5199\u4E0D\u654F\u611F\uFF0C{{DATE}}/{{TIME}}/{{DATETIME}}/{{CLIPBOARD}}/{{TITLE}} \u4E0E\u5BF9\u5E94\u5C0F\u5199\u7B49\u4EF7\uFF1B{{VALUE:\u63D0\u793A\u8BED}} \u662F {{input:\u63D0\u793A\u8BED}} \u7684\u7B49\u4EF7\u65E7\u5199\u6CD5\uFF0C\u5355\u72EC\u5199 {{VALUE}} \u7B49\u4EF7\u4E8E {{input:\u5185\u5BB9}}\u3002",
      varHelpFileTemplateNote: "\u6A21\u677F\u6587\u4EF6\uFF08data/templates\uFF09\u989D\u5916\u652F\u6301\u601D\u6E90\u5185\u6838\u5B8C\u6574\u6A21\u677F\u8BED\u6CD5\uFF08\u5982 .action{...} \u7B49\uFF09\uFF0C\u672C\u63D2\u4EF6\u4F1A\u5148\u66FF\u6362 QuickAdd \u53D8\u91CF\u518D\u4EA4\u7ED9\u5185\u6838\u6E32\u67D3\u3002",
      varTipDate: "\u5F53\u524D\u65E5\u671F\uFF08YYYY MM DD \u683C\u5F0F\u53EF\u81EA\u5B9A\u4E49\uFF09",
      varTipTime: "\u5F53\u524D\u65F6\u95F4\uFF08HH:mm\uFF09",
      varTipInput: "\u5F39\u7A97\u8F93\u5165\uFF1B\u76F8\u540C\u63D0\u793A\u8BED\u4E00\u6B21\u6267\u884C\u53EA\u95EE\u4E00\u6B21",
      varTipNowDate: "\u601D\u6E90\u6A21\u677F\u65E5\u671F\u8BED\u6CD5\uFF08\u4EC5\u6A21\u677F\u6807\u9898/\u6B63\u6587\u652F\u6301\uFF09",
      varTipTitle: "\u6A21\u677F\u6B63\u6587\u91CC\u6307\u672C\u7BC7\u6807\u9898\uFF1B\u6807\u9898\u5B57\u6BB5\u91CC\u6307\u4E0A\u4E0B\u6587\u6807\u9898",
      varTipDocid: "\u6A21\u677F\u6B63\u6587\u91CC\u6307\u672C\u7BC7 ID\uFF1B\u6355\u83B7\u91CC\u6307\u6700\u8FD1\u5904\u7406\u7684\u6587\u6863 ID",
      varTipPlanid: "\u517C\u5BB9\u65E7\u53D8\u91CF\uFF08\u56FA\u5B9A\u540D\uFF09\uFF1A\u5BF9\u5E94\u522B\u540D plan \u6216\u7B2C 1 \u4E2A\u65B0\u5EFA\u6587\u6863",
      varTipReviewid: "\u517C\u5BB9\u65E7\u53D8\u91CF\uFF08\u56FA\u5B9A\u540D\uFF09\uFF1A\u5BF9\u5E94\u522B\u540D review \u6216\u7B2C 2 \u4E2A\u65B0\u5EFA\u6587\u6863",
      varTipCreated: "\u5F15\u7528\u6307\u5B9A\u300C\u6B65\u9AA4\u522B\u540D\u300D\u6B65\u9AA4\u7684\u6587\u6863 ID\uFF08\u540E\u7EED\u6B65\u9AA4\u7528\uFF09",
      varTipLastCreatedId: "\u672C\u8F6E\u6700\u8FD1\u65B0\u5EFA\u6587\u6863\u7684 ID"
    };
  }
});

// i18n/en_US.json
var require_en_US = __commonJS({
  "i18n/en_US.json"(exports2, module2) {
    module2.exports = {
      windowDiagnostics: "New window diagnostics",
      windowDiagnosticsHint: "Track windows opened by QuickAdd. Keeps the last 30 records locally without note titles, text or IDs. Disable to stop sampling.",
      windowLog: "Window timings",
      windowLogHint: "Newest first. Elapsed milliseconds since action start may include user input. openMs marks the window request. readyMs indicates SiYuan is ready, the loading overlay is gone and the editor is editable. pageAgeMin is the main page age in minutes.",
      emptyWindowLog: "No records yet",
      copyWindowLog: "Copy records",
      clearWindowLog: "Clear records",
      openPanel: "Open QuickAdd panel",
      openGlobalPanel: "Open QuickAdd global panel",
      globalPanelNotReady: "QuickAdd is not ready",
      globalPanelRunning: "Running\u2026",
      globalPanelFailed: "Action failed",
      openSettings: "Open QuickAdd settings",
      manage: "Manage actions",
      newAction: "New action",
      editAction: "Edit action",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      empty: "No actions yet",
      run: "Run",
      showTopBar: "Show toolbar button",
      showTopBarHint: "Show the QuickAdd lightning button in the toolbar",
      showSlash: "Show slash menu entries",
      showSlashHint: "List QuickAdd actions when you type / in the editor",
      notifyOnRun: "Show action results",
      notifyOnRunHint: "Show a notification when an action finishes",
      openInNewWindow: "Open new notes in a new window from focused SiYuan too",
      openInNewWindowHint: "When enabled, running create/capture actions from the panel, hotkeys, or slash menu inside SiYuan opens the resulting document in a separate window (like the global panel) instead of a tab (off by default). Detached windows take ~1\u20132s to load; if a corrupted local browser cache freezes the new window, QuickAdd automatically clears cache and reloads it once.",
      detachedWindowRecovering: "New window failed to load in time; clearing cache and reloading automatically\u2026",
      detachedWindowStillStuck: "The new window still failed to load. Your local browser cache may be corrupted: fully quit SiYuan, delete SiYuan-Electron/Cache and Code Cache folders, then restart.",
      manageHint: "Add, edit, reorder, import, and export actions",
      openManager: "Open action manager",
      capture: "Capture",
      template: "Create document",
      macro: "Macro",
      multi: "Choose actions",
      pluginAction: "Run plugin command",
      pluginName: "Plugin name",
      pluginNameHint: "The name field in target plugin's plugin.json, e.g. siyuan-annotation",
      pluginActionId: "Action ID (actionId)",
      pluginActionIdHint: "Calls executeAction(actionId, vars, context) on the target plugin instance, e.g. open-annotations, annotate-selection, choose-notebook",
      pluginActionVars: "Variables passed to action (optional)",
      pluginActionVarsHint: "One key=value per line; supports QuickAdd variables like {{input:Label}} (asked once per run). Leave blank to pass an empty object.",
      pluginActionIncomplete: "Please fill in both plugin name and action ID",
      pluginNotInstalled: "Plugin is not installed or enabled: {plugin}",
      pluginNoExecuteApi: "Plugin {plugin} does not expose executeAction and no matching command was found",
      pluginCommandNotFound: "Command not found: {plugin} / {action} (use langKey or full command ID)",
      pluginCommandDisabled: "The target SiYuan command is currently disabled",
      pluginMode: "Invocation mode",
      pluginModeAuto: "Auto (executeAction first, fallback to SiYuan command)",
      pluginModeApi: "Plugin API only (executeAction)",
      pluginModeCommand: "SiYuan command only (plugin.commands)",
      pluginActionFailed: "Plugin {plugin} action {action} did not succeed",
      pluginActionOk: "Plugin command executed",
      pluginActionError: "Plugin command failed: {name}",
      actionRunFailed: 'Action "{name}" did not succeed',
      externalActionsSection: "Actions provided by other plugins",
      externalTag: "By {owner}",
      externalActionReadOnly: "Registered/unregistered by its plugin (read-only); re-registered on reload",
      externalOwnerRequired: "Registering external actions requires a non-empty ownerId (e.g. plugin name)",
      actionDisabledError: 'Action "{name}" is disabled (pass force: true to run anyway)',
      actionFailedGeneric: "Action failed or was cancelled",
      externalApiMismatch: "External action API version mismatch: contributor uses v{version}, supported v{supported}",
      externalActionsArrayRequired: "External actions must be an array",
      externalActionFieldsRequired: "Each external action must have non-empty id and name",
      externalActionConflict: "External action ID conflict: {id}",
      externalActionRunnerRequired: "External action {id} must provide a run(ctx, action) function or type:'plugin' config",
      ungrouped: "Ungrouped",
      enterValues: "Enter values",
      enterValuesHint: "Press Enter to run or Esc to cancel.",
      chooseNotebook: "Choose a notebook",
      chooseFolder: "Choose a save path",
      chooseLocation: "Choose a save location",
      invalidPath: "Invalid path",
      noMatchingPaths: "No matching paths",
      createWithEnter: "Enter to create",
      currentParentPath: "Current parent path",
      existingPath: "Existing path",
      noNotebooks: "No notebooks available",
      notebook: "Notebook",
      defaultLocation: "Default location",
      folderPlaceholder: "Choose an existing path or enter a new child path\u2026",
      folderHint: "An existing name reuses the path. A new name creates a child path. Use \u2191\u2193 to select, Enter to confirm, or Esc to cancel.",
      locationPlaceholder: "Choose an existing path or enter a new path\u2026",
      saveLocation: "Location",
      locationHint: "Click \u25B8 to expand subpaths, click a name to select it (without moving on). Use Up one level to go back; Enter or Confirm to proceed.",
      upOneLevel: "Up one level",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      expandFolder: "Expand subpaths",
      collapseFolder: "Collapse subpaths",
      selectedLabel: "Selected",
      back: "Back",
      next: "Next",
      selectedLocation: "Selected location",
      loadingPaths: "Loading paths\u2026",
      chooseDocument: "Choose a document",
      searchDocuments: "Search by document title\u2026",
      searchDocumentsHint: "Type to search",
      searching: "Searching\u2026",
      noMatchingDocuments: "No matching documents",
      searchManyActions: "Search and select actions to run\u2026",
      searchActions: "Search actions and press Enter to run\u2026",
      searchActionLabel: "Search actions",
      noMatchingActions: "No matching actions",
      createFirstAction: "No actions yet. Open Manage actions to create one.",
      confirm: "Confirm",
      ok: "OK",
      useCurrentNotebook: "(Use the current document\u2019s notebook)",
      currentDocument: "Current document",
      macroDocument: "Document created or opened in this macro",
      cursor: "Cursor position",
      documentAtPath: "Document at a specified path",
      todayDailyNote: "Today\u2019s daily note",
      specifiedDocumentId: "Specified document ID",
      append: "Append to the document",
      prepend: "Insert at the start of the document",
      afterBlock: "After the current block",
      childBlock: "As a child of the current block",
      currentNotebookFallback: "Leave blank to use the current document\u2019s notebook",
      documentPath: "Document path",
      exampleCapturePath: "e.g. /Inbox/Ideas",
      fullDocumentPathHint: "Full document path (hpath); supports variables like {{date:...}}. Creates the document if missing",
      documentId: "Document ID",
      targetBlockId: "Block ID of the target document",
      target: "Target",
      insertPosition: "Insert position",
      cursorIgnoresPosition: "Ignored when inserting at the cursor",
      captureContent: "Content to capture",
      captureExample: "- {{time}} {{input:Content}}",
      captureFormatHint: "Markdown supported. {{docid}} is the last processed document (write (({{docid}})) after a create step to link back). {{now}} syntax is not supported here",
      openAfterCapture: "Open the target document after capture",
      inlineMarkdown: "Inline Markdown",
      templateFileSource: "Template file (data/templates)",
      openExisting: "Open the existing document",
      createDuplicate: "Create another document",
      notebookAndPath: "Choose a notebook and absolute parent path",
      siblingDocument: "Beside the current document",
      childDocument: "Under the current document",
      currentNotebookRoot: "Root of the current notebook",
      chooseLocationEachTime: "Choose a location each time (any notebook)",
      fixedLocationHint: "The parent path applies within the selected notebook. Missing parent documents are created automatically.",
      siblingLocationHint: "Create the document beside the current document in the same notebook.",
      childLocationHint: "Create the document under the current document in the same notebook.",
      rootLocationHint: "Create the document at the root of the current notebook.",
      runtimeLocationHint: "Choose a notebook and select or enter a path when running the action. The values below are picker defaults.",
      location: "Location",
      defaultNotebookHint: "Default notebook in the picker. Leave blank to use the current document\u2019s notebook.",
      defaultParentPathHint: "Supports {{date:...}} and {{input:...}}; default location, you can still pick another path at runtime",
      selectParentPathHint: "Supports {{date:...}} and {{input:...}}; click Choose to browse folders or type a path directly",
      defaultNotebook: "Default notebook",
      defaultParentPath: "Default parent path",
      parentPath: "Parent path",
      folderExample: "e.g. /Learning/Programming",
      choose: "Choose",
      chooseChildPathFirst: "Choose or enter a child path before filling in the title and other variables.",
      selectTemplateFile: "(Choose a template file)",
      templateFile: "Template file",
      templateFileHint: "From <code>data/templates</code>. Supports SiYuan template syntax (<code>.action{\u2026}</code>, <code>{{.title}}</code>, and <code>{{now | date &quot;2006-01-02&quot;}}</code>).",
      refresh: "Refresh",
      openFolder: "Open folder",
      templateContent: "Template content",
      templateContentPlaceholder: "Enter Markdown template content (optional)",
      templateContentHint: "Markdown supported. Inside the body {{title}}/{{docid}} mean this document itself; reference earlier steps with {{created:alias}} (set Step alias on that template)",
      title: "Title",
      titleExample: "{{date:YYYY-MM-DD}} {{input:Title}}",
      titleHint: 'Supports date/input variables and {{now | date "..."}}; here {{title}} is the context title. Leave empty for an untitled document',
      contentSource: "Content source",
      tags: "Tags",
      tagsExample: "e.g. reading, to-sort",
      tagsHint: "Separate multiple tags with commas",
      duplicateTitle: "When the title already exists",
      openAfterCreate: "Open the new document after creation",
      moveUp: "Move up",
      moveDown: "Move down",
      remove: "Remove",
      steps: "Steps",
      noSteps: "No steps yet",
      pickStep: "Choose an action to add\u2026",
      addStep: "Add step",
      macroHint: "Steps run in order and share context; prompt once per label. {{docid}} in a template's own body is its own ID. To reference documents from earlier steps, give those templates a Step alias and use {{created:alias}} (unaffected by openAfter).",
      mode: "Selection mode",
      singleActionMode: "Single selection: run one action",
      multiActionMode: "Multiple selection: select and run several actions",
      multiOrderHint: "Selected actions run in the order listed below and share the same context and variables.",
      includedActions: "Included actions",
      noOtherActions: "No other actions yet",
      stopOnError: "Stop when an action fails",
      singleActionHint: "Choose one action at runtime. To run actions in a fixed order, use a macro.",
      multiSelectionHint: "Select at least one action. Cancel to exit without running anything.",
      newActionName: "New action",
      chooseParentDocument: "Choose a parent document",
      iconHint: "Icon (emoji or iconXxx)",
      actionName: "Action name",
      hotkey: "Shortcut",
      hotkeySettings: "After saving, set the shortcut in SiYuan\u2019s Settings \u2192 Shortcuts \u2192 Plugins.",
      group: "Group",
      groupHint: "Optional group for organizing actions",
      variables: "Available variables",
      actionNameRequired: "Enter an action name",
      saved: "Saved",
      deleteAction: "Delete action",
      deleted: "Deleted",
      toggleEnabled: "Enable or disable",
      edit: "Edit",
      close: "Close",
      import: "Import",
      export: "Export",
      panel: "QuickAdd panel",
      openPicker: "Open panel",
      manageActions: "Manage actions",
      exportActions: "Export actions (JSON)",
      exportHint: "Copy the JSON below to save it.",
      importActions: "Import actions (JSON)",
      importHint: "Paste a previously exported JSON array to append its actions to your existing ones.",
      jsonArrayRequired: "Expected a JSON array",
      insertedAtCursor: "Inserted at the cursor",
      openDocumentOrSetLocation: "Open a document first or choose a notebook and parent path.",
      currentDocumentFolder: "Current document\u2019s folder",
      underCurrentDocument: "Under the current document",
      runtimeLocation: "Chosen at runtime",
      locationCanceled: "Location selection canceled",
      pathCanceled: "Path selection canceled",
      specifiedPath: "Specified path",
      notebookRequired: "Select a notebook",
      titleRequired: "Enter a title",
      openedExisting: "Opened the existing document",
      templateFileRequired: "Choose a template file",
      canceled: "Canceled",
      nestedChooseAction: "A Choose actions entry cannot contain another Choose actions entry.",
      selectAtLeastOne: "Select at least one action",
      emptyMacro: "This macro has no steps",
      macroFinished: "Macro completed",
      unsupportedNestedChooseAction: "Choose actions entries cannot be run inside a macro or a multiple selection.",
      emptyChooseAction: "This entry has no actions to run",
      missingAction: "This action is missing or was deleted",
      macroDocumentMissing: "This macro has not created or opened a document yet",
      openDocumentFirst: "Open a document first",
      dailyNoteFailed: "Could not create the daily note",
      dailyNote: "Daily note",
      targetIdRequired: "Enter the target document ID",
      targetNotebookRequired: "Select a notebook for the specified path",
      targetPathRequired: "Enter the target document path",
      contentRequired: "Enter some content",
      cursorBlockRequired: "Place the cursor in the block where you want to insert the content",
      missingTargetDocument: "Could not find the target document",
      invalidPathSegments: "Paths cannot contain . or .. segments",
      emptyDocumentPath: "The document path is empty",
      unsupportedPlainTitle: "This notebook does not support plain-text document titles",
      documentCreationFailed: "Could not create the document",
      untitledAction: "Untitled action",
      quickCaptureDemo: "Quick capture",
      newNoteDemo: "New note",
      enteringActionValues: "{action} \xB7 Enter values",
      inputPlaceholder: "Enter {label}\u2026",
      createPath: "Create: {path}",
      searchFailed: "Search failed: {error}",
      runCount: "Run selected ({count})",
      actionCount: "Actions: {count}",
      deleteNamedAction: "Delete \u201C{name}\u201D?",
      deleteNamedActionPermanently: "Delete \u201C{name}\u201D? This action cannot be undone.",
      importedActions: "Actions imported: {count}",
      openInFileManager: "Open this path in your file manager: {path}",
      runAction: "Run: {name}",
      capturedAt: "Captured in \u201C{name}\u201D",
      createdDocument: "Created \u201C{name}\u201D",
      templateReadFailed: "Could not read the template file: {status}",
      macroCycle: "Circular macro reference: {name}",
      actionsRun: "Actions completed: {count}",
      actionsRunWithFailures: "Actions completed: {count}. Failed: {failed}.",
      actionFailed: "\u201C{name}\u201D failed: {error}",
      documentNotFound: "Document not found: {path}",
      unknownTarget: "Unknown target type: {target}",
      cursorInsertFailed: "Could not insert at the cursor: {status}",
      requestFailed: "Request failed: {path}",
      ambiguousPath: "Could not resolve a unique document for: {path}",
      createPathFailed: "Could not create the document: {path}",
      move: "Move",
      select: "Select",
      toggleSelection: "Toggle selection",
      promptExample: "prompt",
      dateFormatExample: "YYYY-MM-DD",
      promptHint: " (Enter a value when prompted. Identical prompts share one value.)",
      quickAddSyntax: "QuickAdd syntax is also supported: ",
      defaultPrompt: "Content",
      asAlias: "Step alias (as)",
      asAliasExample: "step1 / step2",
      asAliasHint: "Optional. Choose any name (e.g. step1, day, noteA); later steps reference this document with {{created:name}}",
      varsHelpScope: "Later macro steps: {{created:alias}} / {{planid}} / {{reviewid}}. Inside a new document body: {{docid}} and {{title}} mean that document itself. On title conflict, reuse updates current doc without taking a new-doc slot.",
      varChipTitle: "Click to insert into the last focused input; click with no input focused to copy",
      varAliasExampleName: "step1",
      varCopied: "Variable copied to clipboard",
      varCopyFallback: "Copy manually: {text}",
      varsHelpSummary: "Variable reference table (click a chip to insert)",
      varColSyntax: "Variable",
      varColMeaning: "What it does",
      varColWhere: "Where it works",
      varGroupInput: "Input prompts",
      varGroupTimeCtx: "Date, time & context",
      varGroupDocRef: "Document & cross-step references",
      varGroupGo: "SiYuan template date syntax (scope note)",
      varDescInput: "Prompts for a value before running; identical prompts ask only once per run. {{input:label}} is the preferred form.",
      varDescDateTime: "Current date / time / date-time; date supports YYYY MM DD HH mm ss tokens ({{date}} defaults to YYYY-MM-DD).",
      varDescDocMeta: "Logical path / notebook of the most recently processed document (initially the open document).",
      varDescClipSelRandom: "Clipboard text / selected text / random alphanumeric string of the given length.",
      varDescTitle: "In a template title: runtime context title. In a template body: this new document's title. In a capture: most recently processed document's title.",
      varDescDocid: "In a template body: this document's own ID. In a later capture or step: most recently processed document ID.",
      varDescCreated: "Exact ID recorded by an earlier step with the matching Step alias (as). Recommended: unaffected by helper docs.",
      varDescPlanReview: "Fixed-name legacy variables (kept for existing setups): map to aliases plan / review, or the 1st / 2nd created document. New setups can just use {{created:customAlias}}.",
      varDescFirstCreated: "ID of the first document actually created in this run (reused existing docs do not count).",
      varDescLastCreated: "ID / title / full logical path of the most recently created document (capture target 'macro-created' works too).",
      varDescNowDate: 'SiYuan Go date layout (2006=year, 01=month, 02=day, 15=hour, 04=minute, 05=second), e.g. {{now | date "2006-01-02"}}.',
      varDescDotVars: "Document title / ID of the rendering context (inside a template body, this document).",
      varWhereAllVars: "Titles, paths, template bodies, capture content",
      varWhereTitleCtx: "Titles, template bodies, capture content",
      varWhereDocidScope: "Template bodies (self); later captures/steps (last processed doc)",
      varWhereLaterSteps: "Later steps (links to earlier docs); not for referencing its own alias inside its own body",
      varWhereGoOnly: "Template title and template body only (NOT supported in capture content or paths)",
      varHelpQuickAddNote: "Compatibility: variable names are case-insensitive ({{DATE}}, {{TIME}}, {{DATETIME}}, {{CLIPBOARD}}, {{TITLE}} match their lowercase forms). {{VALUE:label}} is a legacy alias of {{input:label}}; bare {{VALUE}} is the same as {{input:Content}}.",
      varHelpFileTemplateNote: "Template files (data/templates) also support SiYuan's full kernel template syntax (such as .action{...}); QuickAdd variables are expanded first, then rendered by the kernel.",
      varTipDate: "Current date (customizable with YYYY MM DD)",
      varTipTime: "Current time (HH:mm)",
      varTipInput: "Prompt for input; identical labels ask only once per run",
      varTipNowDate: "SiYuan date syntax (template title/body only)",
      varTipTitle: "In a template body: this doc's title; in a title field: context title",
      varTipDocid: "In a template body: this doc's ID; in capture: last processed doc ID",
      varTipPlanid: "Legacy variable (fixed name): alias 'plan' or 1st created doc",
      varTipReviewid: "Legacy variable (fixed name): alias 'review' or 2nd created doc",
      varTipCreated: "ID of a step with the matching Step alias (for later steps)",
      varTipLastCreatedId: "ID of the most recently created document"
    };
  }
});

// src/i18n.js
var require_i18n = __commonJS({
  "src/i18n.js"(exports2, module2) {
    var zh = require_zh_CN();
    var en = require_en_US();
    var messages = zh;
    var fallback = zh;
    function configureI18n2(hostMessages, language) {
      fallback = /^zh(?:[-_]|$)/i.test(language || "zh") ? zh : en;
      messages = hostMessages || fallback;
    }
    function t2(key, values = {}) {
      const message = messages[key] ?? fallback[key] ?? en[key] ?? key;
      return message.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (placeholder, name) => Object.hasOwn(values, name) ? String(values[name]) : placeholder);
    }
    module2.exports = { configureI18n: configureI18n2, t: t2 };
  }
});

// src/window-diagnostics.js
var require_window_diagnostics = __commonJS({
  "src/window-diagnostics.js"(exports2, module2) {
    var STORAGE_KEY = ["siyuan-quickadd", "window-diagnostics", "v1"].join(":");
    var active = /* @__PURE__ */ new Set();
    var records = [];
    var loaded = false;
    var generation = 0;
    function history() {
      if (!loaded) {
        loaded = true;
        try {
          const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
          if (Array.isArray(saved)) records = saved.slice(0, 30);
        } catch {
        }
      }
      return records;
    }
    function save() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      } catch {
      }
    }
    function beginTiming(settings, source) {
      if (!settings?.windowDiagnostics) return null;
      const start = performance.now();
      const session = generation;
      const row = { time: (/* @__PURE__ */ new Date()).toISOString(), source, pageAgeMin: Math.floor(start / 6e4) };
      return {
        get stopped() {
          return session !== generation;
        },
        mark(key) {
          if (this.stopped) return;
          row[key] ?? (row[key] = Math.round(performance.now() - start));
          if (key === "openMs") {
            records = [row, ...history()].slice(0, 30);
            save();
          } else if (key === "reloadMs") save();
        },
        status(value) {
          if (this.stopped) return;
          row.status = value;
          save();
        }
      };
    }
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
        } catch {
        }
        pending = false;
      }
      const deadline = performance.now() + 3e4;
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
    function createLogView(t2) {
      const box = document.createElement("div");
      const log = document.createElement("textarea");
      log.className = "b3-text-field fn__block";
      log.readOnly = true;
      log.rows = 5;
      log.placeholder = t2("emptyWindowLog");
      const refresh = () => {
        log.value = history().map((row) => JSON.stringify(row)).join("\n");
      };
      refresh();
      box.appendChild(log);
      function button(label, handler) {
        const element = document.createElement("button");
        element.className = "b3-button b3-button--outline";
        element.textContent = t2(label);
        element.onclick = handler;
        box.appendChild(element);
      }
      button("copyWindowLog", async () => {
        refresh();
        if (!log.value) return;
        log.select();
        try {
          await navigator.clipboard.writeText(log.value);
        } catch {
        }
      });
      button("clearWindowLog", () => {
        clearHistory();
        refresh();
      });
      return box;
    }
    module2.exports = { beginTiming, observeWindow, stopDiagnostics, createLogView };
  }
});

// src/utils.js
var require_utils = __commonJS({
  "src/utils.js"(exports2, module2) {
    var { hostRequire } = require_host();
    var { showMessage } = hostRequire();
    var clone = (obj) => JSON.parse(JSON.stringify(obj));
    var pad = (num, size) => String(num).padStart(size || 2, "0");
    var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    function uid() {
      try {
        if (window.crypto && window.crypto.randomUUID) {
          return "a" + window.crypto.randomUUID().replace(/-/g, "").slice(0, 12);
        }
      } catch (e) {
      }
      return "a" + Math.random().toString(16).slice(2, 10) + Date.now().toString(16).slice(-4);
    }
    function escapeHtml2(value) {
      return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function escapeAttr(value) {
      return escapeHtml2(value).replace(/\n/g, "&#10;");
    }
    function trimSlashes(value) {
      return String(value || "").replace(/^\/+|\/+$/g, "");
    }
    function joinHPath2(...parts) {
      return "/" + parts.map(trimSlashes).filter(Boolean).join("/");
    }
    function sanitizeTitle2(title) {
      return String(title || "").replace(/[\\/:*?"<>|]/g, (ch) => ({ "/": "\uFF0F", "\\": "\uFF3C", ":": "\uFF1A", "*": "\uFF0A", "?": "\uFF1F", '"': "\uFF02", "<": "\uFF1C", ">": "\uFF1E", "|": "\uFF5C" })[ch] || ch).replace(/\s+/g, " ").trim().slice(0, 200);
    }
    function toast2(message, type, timeout) {
      try {
        showMessage(String(message), timeout || 3e3, type || "info");
      } catch (e) {
        console.log("[quickadd]", message);
      }
    }
    function today() {
      return /* @__PURE__ */ new Date();
    }
    var WEEK_SHORT = ["\u5468\u65E5", "\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D"];
    var WEEK_LONG = ["\u661F\u671F\u65E5", "\u661F\u671F\u4E00", "\u661F\u671F\u4E8C", "\u661F\u671F\u4E09", "\u661F\u671F\u56DB", "\u661F\u671F\u4E94", "\u661F\u671F\u516D"];
    function formatDate2(date, pattern) {
      const d = date instanceof Date ? date : new Date(date);
      const fmt = pattern == null || pattern === "" ? "YYYY-MM-DD" : String(pattern);
      return fmt.replace(/\[([^\]]*)\]|(YYYY|YY|MM|M|DD|D|HH|H|mm|m|ss|s|SSS|dddd|ddd)/g, (match, literal, token) => {
        if (literal != null) {
          return literal;
        }
        switch (token) {
          case "YYYY":
            return String(d.getFullYear());
          case "YY":
            return String(d.getFullYear()).slice(-2);
          case "MM":
            return pad(d.getMonth() + 1);
          case "M":
            return String(d.getMonth() + 1);
          case "DD":
            return pad(d.getDate());
          case "D":
            return String(d.getDate());
          case "HH":
            return pad(d.getHours());
          case "H":
            return String(d.getHours());
          case "mm":
            return pad(d.getMinutes());
          case "m":
            return String(d.getMinutes());
          case "ss":
            return pad(d.getSeconds());
          case "s":
            return String(d.getSeconds());
          case "SSS":
            return pad(d.getMilliseconds(), 3);
          case "dddd":
            return WEEK_LONG[d.getDay()];
          case "ddd":
            return WEEK_SHORT[d.getDay()];
          default:
            return match;
        }
      });
    }
    module2.exports = {
      clone,
      pad,
      delay,
      uid,
      escapeHtml: escapeHtml2,
      escapeAttr,
      trimSlashes,
      joinHPath: joinHPath2,
      sanitizeTitle: sanitizeTitle2,
      toast: toast2,
      today,
      WEEK_SHORT,
      WEEK_LONG,
      formatDate: formatDate2
    };
  }
});

// src/vars.js
var require_vars = __commonJS({
  "src/vars.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { formatDate: formatDate2 } = require_utils();
    var resolveStepAction = () => null;
    var getActions = () => [];
    function configureVars2(options) {
      const config = options || {};
      resolveStepAction = typeof config.resolveStepAction === "function" ? config.resolveStepAction : () => null;
      getActions = typeof config.getActions === "function" ? config.getActions : () => [];
    }
    var VAR_RE = /\{\{\s*([A-Za-z_][A-Za-z0-9_-]*)(?:\s*:\s*([^{}]*?))?\s*\}\}/g;
    var INPUT_NAMES = ["input", "value", "prompt", "ask"];
    function collectInputs2(template, out) {
      const list = out || [];
      if (!template) {
        return list;
      }
      String(template).replace(VAR_RE, (match, rawName, arg) => {
        const name = rawName.toLowerCase();
        if (INPUT_NAMES.includes(name)) {
          const label = String(arg || "").trim() || "\u5185\u5BB9";
          if (!list.some((item) => item.key === label)) {
            list.push({ key: label, label: String(arg || "").trim() || t2("defaultPrompt") });
          }
        }
        return match;
      });
      return list;
    }
    function collectInputsFromAction2(action, list, stack, actions) {
      const out = list || [];
      const chain = stack || [];
      if (!action || action.id && chain.includes(action.id)) {
        return out;
      }
      const nextChain = action.id ? chain.concat(action.id) : chain;
      if (Array.isArray(action.inputs)) {
        action.inputs.forEach((item) => {
          if (!item) return;
          const key = String(item.key || item.name || item.id || "").trim();
          if (!key || out.some((entry) => entry.key === key)) return;
          out.push({ key, label: String(item.label || key).trim() || key });
        });
      }
      if (action.type === "capture") {
        collectInputs2(action.capture && action.capture.content, out);
      } else if (action.type === "template") {
        const tpl = action.template || {};
        collectInputs2(tpl.title, out);
        collectInputs2(tpl.folder, out);
        if ((tpl.source || "inline") === "inline") {
          collectInputs2(tpl.content, out);
        }
      } else if (action.type === "plugin") {
        const vars = action.plugin && action.plugin.vars || {};
        Object.keys(vars).forEach((key) => {
          if (typeof vars[key] === "string") {
            collectInputs2(vars[key], out);
          }
        });
      } else if (action.type === "macro") {
        (action.macro && action.macro.steps || []).forEach((step) => {
          const child = resolveStepAction(step, actions);
          if (child && child.enabled !== false && child.type !== "multi") {
            collectInputsFromAction2(child, out, nextChain, actions);
          }
        });
      }
      return out;
    }
    function renderVars2(template, ctx) {
      if (!template) {
        return "";
      }
      return String(template).replace(VAR_RE, (match, rawName, arg) => {
        const name = rawName.toLowerCase();
        const now = ctx.now || /* @__PURE__ */ new Date();
        switch (name) {
          case "date":
            return formatDate2(now, arg || "YYYY-MM-DD");
          case "time":
            return formatDate2(now, arg || "HH:mm");
          case "datetime":
            return formatDate2(now, arg || "YYYY-MM-DD HH:mm");
          case "timestamp":
            return String(now.getTime());
          case "title":
          case "doc_title":
            return ctx.title || "";
          case "docid":
          case "doc_id":
            return ctx.docId || "";
          case "created": {
            const alias = String(arg || "").trim();
            const map = ctx.createdMap || {};
            return alias && map[alias] ? String(map[alias]) : "";
          }
          case "planid":
            return ctx.createdMap && ctx.createdMap.plan || ctx.planId || "";
          case "reviewid":
            return ctx.createdMap && ctx.createdMap.review || ctx.reviewId || "";
          case "firstcreatedid":
            return ctx.firstCreatedId || "";
          case "lastcreatedid":
            return ctx.lastCreatedId || "";
          case "lastcreatedtitle":
            return ctx.lastCreatedTitle || "";
          case "lastcreatedpath":
            return ctx.lastCreatedPath || "";
          case "docpath":
          case "doc_path":
            return ctx.docPath || "";
          case "notebook":
          case "notebook_id":
            return ctx.notebookName || ctx.notebookId || "";
          case "clipboard":
            return ctx.clipboard || "";
          case "selection":
          case "selected":
            return ctx.selection || "";
          case "random": {
            const len = Math.max(1, Math.min(64, parseInt(arg, 10) || 6));
            let text = "";
            const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
            for (let i = 0; i < len; i++) {
              text += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return text;
          }
          case "cursor":
            return "";
          default:
            break;
        }
        if (INPUT_NAMES.includes(name)) {
          const label = String(arg || "").trim() || "\u5185\u5BB9";
          const value = ctx.vars && Object.prototype.hasOwnProperty.call(ctx.vars, label) ? ctx.vars[label] : "";
          return value == null ? "" : String(value);
        }
        return match;
      });
    }
    function goLayoutToJs2(layout) {
      return String(layout || "2006-01-02").replace(/2006/g, "YYYY").replace(/01/g, "MM").replace(/02/g, "DD").replace(/15/g, "HH").replace(/04/g, "mm").replace(/05/g, "ss").replace(/1/g, "M").replace(/2/g, "D").replace(/3/g, "H").replace(/4/g, "m").replace(/5/g, "s");
    }
    function renderGoLite2(text, ctx) {
      if (!text) {
        return "";
      }
      const now = ctx && ctx.now || /* @__PURE__ */ new Date();
      let out = String(text);
      out = out.replace(/\{\{\s*\.?now\s*\|\s*date\s*"([^"]*)"\s*\}\}/g, (match, layout) => formatDate2(now, goLayoutToJs2(layout)));
      out = out.replace(/\{\{\s*\.title\s*\}\}/g, ctx && ctx.title || "");
      out = out.replace(/\{\{\s*\.id\s*\}\}/g, ctx && ctx.docId || "");
      out = out.replace(/\{\{\s*\.created\s*\}\}/g, formatDate2(now, "YYYY-MM-DD HH:mm"));
      out = out.replace(/\{\{\s*\.updated\s*\}\}/g, formatDate2(now, "YYYY-MM-DD HH:mm"));
      return out;
    }
    function stripIalIds2(text) {
      return String(text || "").replace(/^\{:\s*id="[^"]*"\}\s*$/gm, "");
    }
    module2.exports = {
      configureVars: configureVars2,
      VAR_RE,
      INPUT_NAMES,
      collectInputs: collectInputs2,
      collectInputsFromAction: collectInputsFromAction2,
      renderVars: renderVars2,
      goLayoutToJs: goLayoutToJs2,
      renderGoLite: renderGoLite2,
      stripIalIds: stripIalIds2
    };
  }
});

// src/api.js
var require_api = __commonJS({
  "src/api.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { hostRequire } = require_host();
    var { fetchSyncPost } = hostRequire();
    var { delay, trimSlashes, joinHPath: joinHPath2, formatDate: formatDate2 } = require_utils();
    async function post(path, payload) {
      return fetchSyncPost(path, payload || {});
    }
    async function postOk(path, payload) {
      const response = await post(path, payload);
      if (!response || response.code !== 0) {
        throw new Error(response && response.msg || t2("requestFailed", { path }));
      }
      return response.data;
    }
    var documentCapabilitiesCache = /* @__PURE__ */ new Map();
    async function getDocumentCapabilities(notebook) {
      if (documentCapabilitiesCache.has(notebook)) {
        return documentCapabilitiesCache.get(notebook);
      }
      const data = await postOk("/api/notebook/getNotebookConf", { notebook });
      const capabilities = data && data.documentCapabilities || null;
      if (capabilities && capabilities.structuredPaths && capabilities.indexState === "ready") {
        documentCapabilitiesCache.set(notebook, capabilities);
      }
      return capabilities;
    }
    async function listNotebooks2() {
      const data = await postOk("/api/notebook/lsNotebooks", {});
      const notebooks = data && data.notebooks || [];
      return notebooks.filter((item) => !item.closed);
    }
    async function listTemplateFiles() {
      const out = [];
      const walk = async (dir, prefix) => {
        let items = [];
        try {
          items = await postOk("/api/file/readDir", { path: dir });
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
    function displayNotebookPath2(notebookName, hpath) {
      const notebook = trimSlashes(notebookName);
      const path = trimSlashes(hpath);
      if (!notebook) {
        return hpath === "/" ? "/" : "/" + path;
      }
      return path ? notebook + "/" + path : notebook;
    }
    function resolveFolderChoicePath2(basePath, input, notebookName) {
      const base = joinHPath2(basePath || "/");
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
        throw new Error(t2("invalidPathSegments"));
      }
      return joinHPath2(base, parts.join("/"));
    }
    async function listDocPathsUnder2(notebook, folder) {
      const base = joinHPath2(folder || "/");
      if (!notebook) {
        return [base];
      }
      const box = String(notebook).replace(/'/g, "''");
      const pathSql = base.replace(/'/g, "''");
      const likeSql = pathSql.replace(/\\/g, "\\\\").replace(/%/g, "\\%").replace(/_/g, "\\_");
      const where = base === "/" ? "" : ` and (hpath = '${pathSql}' or hpath like '${likeSql}/%' escape '\\')`;
      const rows = await postOk("/api/query/sql", {
        stmt: `select hpath from blocks where type = 'd' and box = '${box}'${where} order by hpath asc limit -1`
      });
      const paths = /* @__PURE__ */ new Set([base]);
      (rows || []).forEach((row) => {
        const hpath = row && row.hpath ? String(row.hpath) : "";
        if (hpath && (base === "/" || hpath === base || hpath.startsWith(base + "/"))) {
          paths.add(hpath);
        }
      });
      const rest = Array.from(paths).filter((item) => item !== base).sort((a, b) => a.localeCompare(b, "zh", { numeric: true, sensitivity: "base" }));
      return [base].concat(rest);
    }
    async function getIDsByHPath(notebook, hpath) {
      const data = await postOk("/api/filetree/getIDsByHPath", { notebook, path: hpath });
      return Array.isArray(data) ? data : [];
    }
    function isDocumentMetadataPending(error) {
      return /document metadata is not ready|indexing/i.test(String(error && error.message || error || ""));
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
      return formatDate2(/* @__PURE__ */ new Date(), "YYYYMMDDHHmmss") + "-" + suffix;
    }
    async function createDocStructured(notebook, hpath, markdown) {
      const parts = trimSlashes(hpath).split("/").filter(Boolean);
      if (!parts.length) {
        throw new Error(t2("emptyDocumentPath"));
      }
      const resolution = await postOk("/api/filetree/resolveDocPath", {
        notebook,
        start: { kind: "root" },
        segments: parts
      });
      if (resolution && resolution.status === "resolved" && resolution.resolved && resolution.resolved.id) {
        return resolution.resolved.id;
      }
      if (!resolution || !["missing", "resolved"].includes(resolution.status)) {
        throw new Error(t2("ambiguousPath", { path: hpath }));
      }
      let parentId = resolution.resolved && resolution.resolved.id ? resolution.resolved.id : null;
      let startIndex = Number(resolution.nextIndex);
      if (!Number.isInteger(startIndex) || startIndex < 0 || startIndex >= parts.length) {
        startIndex = resolution.resolved && Array.isArray(resolution.resolved.segments) ? resolution.resolved.segments.length : 0;
      }
      let createdId = "";
      for (let index = startIndex; index < parts.length; index++) {
        const id = newNodeId();
        const data = await postOk("/api/filetree/createDocByParent", {
          notebook,
          parentID: parentId,
          id,
          title: { format: "plain", text: parts[index] },
          markdown: index === parts.length - 1 ? markdown == null ? "" : String(markdown) : ""
        });
        createdId = data && data.id ? data.id : id;
        parentId = createdId;
      }
      if (!createdId) {
        throw new Error(t2("createPathFailed", { path: hpath }));
      }
      return createdId;
    }
    async function createDocRaw(notebook, hpath, markdown) {
      const capabilities = await getDocumentCapabilities(notebook);
      if (capabilities && capabilities.structuredPaths) {
        if (capabilities.indexState !== "ready") {
          throw new Error("document metadata is not ready: \u7B14\u8BB0\u672C\u7D22\u5F15\u5C1A\u672A\u5C31\u7EEA");
        }
        if (Array.isArray(capabilities.titleFormats) && !capabilities.titleFormats.includes("plain")) {
          throw new Error(t2("unsupportedPlainTitle"));
        }
        return await createDocStructured(notebook, hpath, markdown);
      }
      return await postOk("/api/filetree/createDocWithMd", {
        notebook,
        path: hpath,
        markdown: markdown == null ? "" : String(markdown)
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
      throw lastError || new Error(t2("documentCreationFailed"));
    }
    async function ensureParentDocs(notebook, hpath) {
      const parts = trimSlashes(hpath).split("/").filter(Boolean);
      if (parts.length <= 1) {
        return;
      }
      for (let index = 1; index < parts.length; index++) {
        const parentPath = joinHPath2.apply(null, parts.slice(0, index));
        if (await waitForDocPath(notebook, parentPath, 350)) {
          continue;
        }
        await createDocStep(notebook, parentPath, "");
        await waitForDocPath(notebook, parentPath, 1800);
      }
    }
    async function createDoc2(notebook, hpath, markdown, options) {
      const opts = options || {};
      if (opts.allowDuplicate) {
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
          throw new Error("document metadata is not ready: \u7B14\u8BB0\u672C\u7D22\u5F15\u5C1A\u672A\u5C31\u7EEA");
        }
        if (Array.isArray(capabilities.titleFormats) && !capabilities.titleFormats.includes("plain")) {
          throw new Error(t2("unsupportedPlainTitle"));
        }
        const normalized = joinHPath2(hpath);
        const leafTitle = trimSlashes(normalized).split("/").filter(Boolean).pop();
        const folder = parentHPath(normalized);
        let parentId = await resolveFolderParentId(notebook, folder);
        let lastError2 = null;
        for (let attempt = 0; attempt < 5; attempt++) {
          try {
            const data = await postOk("/api/filetree/createDocByParent", {
              notebook,
              parentID: parentId,
              id: newNodeId(),
              title: { format: "plain", text: leafTitle },
              markdown: markdown == null ? "" : String(markdown)
            });
            const createdId = data && data.id;
            if (!createdId) {
              throw new Error(t2("documentCreationFailed"));
            }
            return createdId;
          } catch (e) {
            lastError2 = e;
            if (!isDocumentMetadataPending(e) || attempt === 4) {
              throw e;
            }
            await delay(100 * (attempt + 1));
            parentId = await resolveFolderParentId(notebook, folder).catch(() => parentId);
          }
        }
        throw lastError2 || new Error(t2("documentCreationFailed"));
      }
      let lastError = null;
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          return await postOk("/api/filetree/createDocWithMd", {
            notebook,
            path: hpath,
            markdown: markdown == null ? "" : String(markdown)
          });
        } catch (e) {
          lastError = e;
          if (!isDocumentMetadataPending(e) || attempt === 4) {
            throw e;
          }
          await delay(100 * (attempt + 1));
        }
      }
      throw lastError || new Error(t2("documentCreationFailed"));
    }
    function parentHPath(hpath) {
      const value = String(hpath || "");
      const index = value.lastIndexOf("/");
      return index <= 0 ? "/" : value.slice(0, index);
    }
    async function resolveFolderParentId(notebook, folder) {
      const normalized = joinHPath2(folder || "/");
      if (normalized === "/") {
        return null;
      }
      const segments = trimSlashes(normalized).split("/").filter(Boolean);
      const resolution = await postOk("/api/filetree/resolveDocPath", {
        notebook,
        start: { kind: "root" },
        segments
      });
      if (resolution && resolution.status === "resolved" && resolution.resolved && resolution.resolved.id) {
        return resolution.resolved.id;
      }
      await createDoc2(notebook, normalized, "");
      const retry = await postOk("/api/filetree/resolveDocPath", {
        notebook,
        start: { kind: "root" },
        segments
      });
      if (retry && retry.status === "resolved" && retry.resolved && retry.resolved.id) {
        return retry.resolved.id;
      }
      throw new Error(t2("createPathFailed", { path: normalized }));
    }
    async function createUntitledDoc(notebook, folder, markdown) {
      const base = joinHPath2(folder || "/");
      const capabilities = await getDocumentCapabilities(notebook).catch(() => null);
      if (capabilities && capabilities.structuredPaths) {
        const parentId = await resolveFolderParentId(notebook, base);
        let lastError = null;
        for (let attempt = 0; attempt < 5; attempt++) {
          try {
            const data = await postOk("/api/filetree/createDocByParent", {
              notebook,
              parentID: parentId,
              id: newNodeId(),
              title: { format: "plain", text: "" },
              markdown: markdown == null ? "" : String(markdown)
            });
            const doc = data && data.document || {};
            return {
              id: data && data.id || doc.id || "",
              title: doc.title && doc.title.text || "",
              path: doc.displayPath || ""
            };
          } catch (e) {
            lastError = e;
            if (!isDocumentMetadataPending(e) || attempt === 4) {
              throw e;
            }
            await delay(100 * (attempt + 1));
          }
        }
        throw lastError || new Error(t2("documentCreationFailed"));
      }
      const kernelLang = typeof window !== "undefined" && window.siyuan && window.siyuan.languages && window.siyuan.languages._kernel || {};
      const untitledName = kernelLang[16] || "\u672A\u547D\u540D\u6587\u6863";
      const id = await postOk("/api/filetree/createDocWithMd", {
        notebook,
        path: joinHPath2(base, untitledName),
        titleEmpty: true,
        markdown: markdown == null ? "" : String(markdown)
      });
      let actualTitle = untitledName;
      let actualPath = "";
      try {
        const info = await postOk("/api/block/getBlockInfo", { id });
        if (info && info.rootTitle) {
          actualTitle = info.rootTitle;
        }
      } catch (e) {
      }
      try {
        const hpath = await postOk("/api/filetree/getHPathByID", { id });
        if (hpath && typeof hpath === "string") {
          actualPath = hpath;
        }
      } catch (e) {
      }
      if (!actualPath) {
        actualPath = joinHPath2(base, actualTitle || untitledName);
      }
      return { id, title: actualTitle, path: actualPath };
    }
    async function createDailyNote(notebook) {
      const appId = window.siyuan && window.siyuan.ws && window.siyuan.ws.app && window.siyuan.ws.app.appId || "";
      const data = await postOk("/api/filetree/createDailyNote", { notebook, app: appId });
      return data && data.id;
    }
    async function renderKernelTemplate(absPath, id, content) {
      const payload = { path: absPath, id };
      if (typeof content === "string") {
        payload.content = content;
        payload.preview = true;
      }
      const data = await postOk("/api/template/render", payload);
      return data && data.content || "";
    }
    module2.exports = {
      post,
      postOk,
      getDocumentCapabilities,
      listNotebooks: listNotebooks2,
      listTemplateFiles,
      displayNotebookPath: displayNotebookPath2,
      resolveFolderChoicePath: resolveFolderChoicePath2,
      listDocPathsUnder: listDocPathsUnder2,
      getIDsByHPath,
      isDocumentMetadataPending,
      findDocIds,
      waitForDocPath,
      newNodeId,
      createDocStructured,
      createDocRaw,
      createDocStep,
      ensureParentDocs,
      createDoc: createDoc2,
      createUntitledDoc,
      createDailyNote,
      renderKernelTemplate
    };
  }
});

// src/context.js
var require_context = __commonJS({
  "src/context.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { hostRequire } = require_host();
    var { getActiveEditor, insertContent } = hostRequire();
    var { joinHPath: joinHPath2 } = require_utils();
    var { renderVars: renderVars2 } = require_vars();
    var {
      postOk,
      listNotebooks: listNotebooks2,
      getIDsByHPath,
      createDoc: createDoc2,
      createDailyNote
    } = require_api();
    var ui = null;
    function configureContext2(options) {
      ui = options && options.ui ? options.ui : null;
    }
    function activeEditor() {
      try {
        return getActiveEditor(true) || getActiveEditor(false) || null;
      } catch (e) {
        return null;
      }
    }
    function getSelectionBlockId() {
      try {
        const selection = window.getSelection();
        if (!selection || !selection.rangeCount) {
          return null;
        }
        let node = selection.anchorNode;
        if (!node) {
          return null;
        }
        const element = node.nodeType === 1 ? node : node.parentElement;
        const block = element && element.closest ? element.closest("[data-node-id]") : null;
        return block ? block.getAttribute("data-node-id") : null;
      } catch (e) {
        return null;
      }
    }
    async function readClipboard() {
      try {
        if (window.JSHarmony && window.JSHarmony.readClipboard) {
          return String(window.JSHarmony.readClipboard() || "");
        }
      } catch (e) {
      }
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          return await navigator.clipboard.readText();
        }
      } catch (e) {
      }
      try {
        if (window.JSAndroid && window.JSAndroid.readClipboard) {
          return window.JSAndroid.readClipboard();
        }
      } catch (e) {
      }
      return "";
    }
    async function buildContext2(action) {
      const editor = activeEditor();
      const protyle = editor && editor.protyle ? editor.protyle : editor;
      let docId = "";
      let docTitle = "";
      let notebookId = "";
      let docPath = "";
      if (protyle) {
        docId = protyle.block && protyle.block.rootID || "";
        notebookId = protyle.notebookId || "";
        try {
          docTitle = (protyle.title && protyle.title.editElement && protyle.title.editElement.textContent || "").trim();
        } catch (e) {
        }
        if (!docTitle && protyle.background && protyle.background.ial) {
          docTitle = protyle.background.ial.title || "";
        }
      }
      if (docId) {
        try {
          const info = await postOk("/api/block/getBlockInfo", { id: docId });
          if (info) {
            docTitle = info.rootTitle || docTitle;
            notebookId = info.box || notebookId;
          }
          try {
            docPath = await postOk("/api/filetree/getHPathByID", { id: docId });
          } catch (e) {
          }
        } catch (e) {
        }
      }
      let notebookName = "";
      if (notebookId) {
        try {
          const notebooks = await listNotebooks2();
          const found = notebooks.find((item) => item.id === notebookId);
          notebookName = found ? found.name : "";
        } catch (e) {
        }
      }
      const selection = (() => {
        try {
          return String(window.getSelection() || "");
        } catch (e) {
          return "";
        }
      })();
      return {
        action,
        now: /* @__PURE__ */ new Date(),
        protyle,
        docId,
        docTitle,
        title: docTitle,
        docPath,
        notebookId,
        notebookName,
        selection,
        clipboard: await readClipboard(),
        vars: {},
        createdMap: {},
        firstCreatedId: "",
        planId: "",
        reviewId: "",
        lastCreatedId: "",
        lastCreatedTitle: "",
        lastCreatedPath: "",
        lastCreatedNotebook: "",
        stepResults: []
      };
    }
    async function pickNotebookId(ctx) {
      if (ctx && ctx.notebookId) {
        return ctx.notebookId;
      }
      const notebooks = await listNotebooks2();
      if (!notebooks.length) {
        throw new Error(t2("noNotebooks"));
      }
      if (notebooks.length === 1) {
        return notebooks[0].id;
      }
      return await ui.pickNotebook(notebooks);
    }
    async function resolveTargetDoc2(capture, ctx) {
      const target = capture.target || "current";
      if (target === "macro-created") {
        if (!ctx.lastCreatedId) {
          throw new Error(t2("macroDocumentMissing"));
        }
        return {
          id: ctx.lastCreatedId,
          title: ctx.lastCreatedTitle,
          notebook: ctx.lastCreatedNotebook,
          path: ctx.lastCreatedPath
        };
      }
      if (target === "current" || target === "cursor") {
        if (!ctx.docId) {
          throw new Error(t2("openDocumentFirst"));
        }
        return { id: ctx.docId, title: ctx.docTitle, notebook: ctx.notebookId };
      }
      if (target === "daily") {
        const notebook = capture.notebook || await pickNotebookId(ctx);
        const id = await createDailyNote(notebook);
        if (!id) {
          throw new Error(t2("dailyNoteFailed"));
        }
        return { id, title: t2("dailyNote"), notebook, isDaily: true };
      }
      if (target === "docId") {
        const id = String(capture.docId || "").trim();
        if (!id) {
          throw new Error(t2("targetIdRequired"));
        }
        return { id, title: "", notebook: "" };
      }
      if (target === "path") {
        const notebook = capture.notebook || ctx.notebookId;
        if (!notebook) {
          throw new Error(t2("targetNotebookRequired"));
        }
        const hpath = joinHPath2(renderVars2(capture.path, ctx));
        if (hpath === "/") {
          throw new Error(t2("targetPathRequired"));
        }
        let ids = await getIDsByHPath(notebook, hpath);
        if (!ids.length && capture.createIfMissing !== false) {
          const created = await createDoc2(notebook, hpath, "");
          ids = [created];
        }
        if (!ids.length) {
          throw new Error(t2("documentNotFound", { path: hpath }));
        }
        return { id: ids[0], title: hpath.split("/").filter(Boolean).pop() || "", notebook, created: ids.length && !ids[0] ? false : void 0 };
      }
      throw new Error(t2("unknownTarget", { target }));
    }
    async function insertMarkdown(target, position, markdown, ctx) {
      const data = String(markdown == null ? "" : markdown);
      if (!data.trim()) {
        throw new Error(t2("contentRequired"));
      }
      if (position === "cursor") {
        const result = insertContent({ data, dataType: "markdown", editor: ctx.protyle });
        if (result && result.status && result.status !== "inserted") {
          throw new Error(t2("cursorInsertFailed", { status: result.status }));
        }
        return target && target.id;
      }
      if (position === "after-block" || position === "child-block") {
        const blockId = getSelectionBlockId();
        if (!blockId) {
          throw new Error(t2("cursorBlockRequired"));
        }
        if (position === "after-block") {
          await postOk("/api/block/insertBlock", { dataType: "markdown", data, previousID: blockId });
        } else {
          await postOk("/api/block/appendBlock", { dataType: "markdown", data, parentID: blockId });
        }
        return target && target.id;
      }
      if (!target || !target.id) {
        throw new Error(t2("missingTargetDocument"));
      }
      if (position === "prepend") {
        await postOk("/api/block/prependBlock", { dataType: "markdown", data, parentID: target.id });
      } else {
        await postOk("/api/block/appendBlock", { dataType: "markdown", data, parentID: target.id });
      }
      return target.id;
    }
    module2.exports = {
      configureContext: configureContext2,
      activeEditor,
      getSelectionBlockId,
      readClipboard,
      buildContext: buildContext2,
      pickNotebookId,
      resolveTargetDoc: resolveTargetDoc2,
      insertMarkdown
    };
  }
});

// src/settings.js
var require_settings = __commonJS({
  "src/settings.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { uid } = require_utils();
    function defaultActionCapture() {
      return {
        target: "current",
        notebook: "",
        path: "",
        docId: "",
        createIfMissing: true,
        position: "append",
        content: "- {{time}} {{input:\u5185\u5BB9}}"
      };
    }
    function defaultActionTemplate() {
      return {
        location: "notebook",
        notebook: "",
        folder: "/",
        chooseFolder: false,
        title: "{{date:YYYY-MM-DD}} {{input:\u6807\u9898}}",
        source: "inline",
        content: "",
        file: "",
        tags: "",
        onExists: "open",
        openAfter: true,
        as: ""
      };
    }
    function defaultActionMulti() {
      return {
        children: [],
        mode: "one",
        stopOnError: true
      };
    }
    function defaultActionPlugin() {
      return {
        name: "",
        actionId: "",
        mode: "auto",
        vars: {}
      };
    }
    function defaultSettings2() {
      return {
        version: 1,
        showTopBar: true,
        showSlash: true,
        notifyOnRun: true,
        openInNewWindow: false,
        windowDiagnostics: false,
        actions: [
          {
            id: "act-capture-demo",
            name: t2("quickCaptureDemo"),
            type: "capture",
            icon: "\u26A1",
            hotkey: "",
            enabled: true,
            capture: defaultActionCapture()
          },
          {
            id: "act-template-demo",
            name: t2("newNoteDemo"),
            type: "template",
            icon: "\u{1F4DD}",
            hotkey: "",
            enabled: true,
            template: Object.assign(defaultActionTemplate(), {
              content: "## {{input:\u6807\u9898}}\n\n> \u521B\u5EFA\u4E8E {{datetime}}\n\n"
            })
          }
        ],
        recent: {}
      };
    }
    function normalizeAction2(raw) {
      const action = Object.assign({
        id: uid(),
        name: t2("untitledAction"),
        type: "capture",
        icon: "\u26A1",
        hotkey: "",
        enabled: true
      }, raw || {});
      if (!["capture", "template", "macro", "multi", "plugin"].includes(action.type)) {
        action.type = "capture";
      }
      if (!action.id) {
        action.id = uid();
      }
      action.name = String(action.name || t2("untitledAction"));
      action.enabled = action.enabled !== false;
      action.icon = String(action.icon || "\u26A1");
      action.hotkey = String(action.hotkey || "");
      action.group = String(action.group || "").trim();
      if (action.type === "capture") {
        action.capture = Object.assign(defaultActionCapture(), action.capture || {});
      } else if (action.type === "template") {
        action.template = Object.assign(defaultActionTemplate(), action.template || {});
        action.template.as = String(action.template.as || "").trim();
        if (!["inline", "file"].includes(action.template.source)) {
          action.template.source = "inline";
        }
        delete action.template.docId;
      } else if (action.type === "macro") {
        action.macro = Object.assign({ steps: [] }, action.macro || {});
        if (!Array.isArray(action.macro.steps)) {
          action.macro.steps = [];
        }
      } else if (action.type === "multi") {
        action.multi = Object.assign(defaultActionMulti(), action.multi || {});
        if (!Array.isArray(action.multi.children)) {
          action.multi.children = [];
        }
        action.multi.children = Array.from(new Set(action.multi.children.map((id) => String(id || "").trim()).filter(Boolean)));
        if (!["one", "many"].includes(action.multi.mode)) {
          action.multi.mode = "one";
        }
        action.multi.stopOnError = action.multi.stopOnError !== false;
      } else if (action.type === "plugin") {
        const rawPlugin = Object.assign(defaultActionPlugin(), action.plugin || {});
        action.plugin = {
          name: String(rawPlugin.name || "").trim(),
          actionId: String(rawPlugin.actionId || "").trim(),
          mode: ["auto", "api", "command"].includes(rawPlugin.mode) ? rawPlugin.mode : "auto",
          vars: rawPlugin.vars && typeof rawPlugin.vars === "object" && !Array.isArray(rawPlugin.vars) ? Object.assign({}, rawPlugin.vars) : {}
        };
      }
      return action;
    }
    function normalizeSettings2(raw) {
      const base = defaultSettings2();
      const data = Object.assign({}, base, raw || {});
      if (!Array.isArray(data.actions)) {
        data.actions = base.actions;
      }
      data.actions = data.actions.map(normalizeAction2);
      data.recent = data.recent && typeof data.recent === "object" ? data.recent : {};
      data.showTopBar = data.showTopBar !== false;
      data.showSlash = data.showSlash !== false;
      data.notifyOnRun = data.notifyOnRun !== false;
      data.openInNewWindow = data.openInNewWindow === true;
      data.windowDiagnostics = data.windowDiagnostics === true;
      return data;
    }
    module2.exports = {
      defaultActionCapture,
      defaultActionTemplate,
      defaultActionMulti,
      defaultActionPlugin,
      defaultSettings: defaultSettings2,
      normalizeAction: normalizeAction2,
      normalizeSettings: normalizeSettings2
    };
  }
});

// src/actions.js
var require_actions = __commonJS({
  "src/actions.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { beginTiming, observeWindow } = require_window_diagnostics();
    var { hostRequire } = require_host();
    var { openTab } = hostRequire();
    var {
      trimSlashes,
      joinHPath: joinHPath2,
      sanitizeTitle: sanitizeTitle2,
      toast: toast2,
      delay
    } = require_utils();
    var {
      defaultActionCapture,
      defaultActionTemplate,
      defaultActionPlugin,
      normalizeAction: normalizeAction2
    } = require_settings();
    var {
      collectInputs: collectInputs2,
      collectInputsFromAction: collectInputsFromAction2,
      renderVars: renderVars2,
      renderGoLite: renderGoLite2,
      stripIalIds: stripIalIds2
    } = require_vars();
    var {
      postOk,
      getIDsByHPath,
      createDoc: createDoc2,
      createUntitledDoc,
      renderKernelTemplate
    } = require_api();
    var {
      buildContext: buildContext2,
      pickNotebookId,
      resolveTargetDoc: resolveTargetDoc2,
      insertMarkdown
    } = require_context();
    var getApp2 = () => null;
    var ui = null;
    function configureActions2(options) {
      const config = options || {};
      getApp2 = typeof config.getApp === "function" ? config.getApp : () => null;
      ui = config.ui || ui;
    }
    function normalizeTags2(input) {
      const text = String(input || "").trim();
      if (!text) {
        return "";
      }
      if (/#/.test(text)) {
        return text;
      }
      return text.split(/[,，\s]+/).filter(Boolean).map((tag) => "#" + tag.replace(/^#+|#+$/g, "") + "#").join(" ");
    }
    function openDocument(id, ctx) {
      try {
        openTab({ app: getApp2() && getApp2().app ? getApp2().app : window.siyuan.ws.app, doc: { id, action: ["cb-get-all"] } });
      } catch (e) {
        console.error("[quickadd] openTab failed", e);
      }
      void ctx;
    }
    function openDocumentWindow2(id, timing) {
      if (!id) {
        return false;
      }
      timing?.mark("actionDoneMs");
      let beforeIds = null;
      try {
        const desktopRequire = typeof window !== "undefined" && window.require;
        const remote = desktopRequire && desktopRequire("@electron/remote");
        if (remote && remote.BrowserWindow) {
          beforeIds = new Set(remote.BrowserWindow.getAllWindows().map((w) => w.id));
        }
      } catch (e) {
        beforeIds = null;
      }
      timing?.mark("openMs");
      let usedWindow = false;
      try {
        const hostOpenWindow = hostRequire().openWindow;
        if (typeof hostOpenWindow === "function") {
          hostOpenWindow({ doc: { id } });
          usedWindow = true;
        }
      } catch (e) {
        console.error("[quickadd] openWindow failed", e);
      }
      if (!usedWindow) {
        console.warn("[quickadd] openWindow unavailable, fallback to openTab");
        timing?.status("tab-fallback");
        openDocument(id);
        return false;
      }
      if (beforeIds) {
        watchDetachedWindow(beforeIds, id, timing);
      } else {
        timing?.status("unobservable");
      }
      return true;
    }
    function watchDetachedWindow(beforeIds, docId, timing) {
      const desktopRequire = typeof window !== "undefined" && window.require;
      let remote = null;
      try {
        remote = desktopRequire && desktopRequire("@electron/remote");
      } catch (e) {
        return;
      }
      if (!remote || !remote.BrowserWindow) return;
      const findNewWindow = () => {
        try {
          return remote.BrowserWindow.getAllWindows().find((w) => !beforeIds.has(w.id) && !w.isDestroyed() && /window\.html/i.test(w.webContents.getURL() || ""));
        } catch (e) {
          return null;
        }
      };
      let attempts = 0;
      const pollFind = setInterval(() => {
        const win = findNewWindow();
        attempts++;
        if (!win && attempts < 16) return;
        clearInterval(pollFind);
        if (win) {
          if (timing) observeWindow(win, docId, timing, WINDOW_PROBE_SCRIPT);
          runWindowHealthCheck(win, false, docId, timing);
        } else {
          timing?.status("window-not-found");
        }
      }, 500);
    }
    var WINDOW_PROBE_SCRIPT = "(() => { const el = document.querySelector('.protyle:not(.fn__none) .protyle-wysiwyg') || document.querySelector('.protyle-wysiwyg'); return { pageLoaded: document.readyState === 'complete', visibleEditor: !!(el && el.isContentEditable && el.getClientRects().length), hasLoading: !!document.getElementById('loading'), ready: !!(window.siyuan && window.siyuan.isReady), editor: !!document.querySelector('.protyle-wysiwyg'), docId: (el && el.getAttribute('data-node-id')) || '' }; })()";
    function runWindowHealthCheck(win, isRetry, docId, timing) {
      setTimeout(async () => {
        try {
          if (!win || win.isDestroyed()) return;
          const wc = win.webContents;
          if (!wc || wc.isDestroyed()) return;
          let healthy = false;
          let finished = false;
          let probedDocId = "";
          const timeout = new Promise((resolve) => setTimeout(() => {
            finished = true;
            resolve(false);
          }, 2500));
          const probe = (async () => {
            if (!wc || wc.isDestroyed() || finished) return false;
            try {
              const state = await wc.executeJavaScript(WINDOW_PROBE_SCRIPT, true);
              if (state) {
                healthy = state.editor || state.ready && !state.hasLoading;
                probedDocId = String(state.docId || "");
              }
            } catch (e) {
              healthy = false;
            }
          })();
          await Promise.race([probe, timeout]);
          if (win.isDestroyed() || healthy) return;
          if (docId && probedDocId && probedDocId !== String(docId)) {
            return;
          }
          if (!isRetry) {
            console.warn("[quickadd] detached window did not become ready in 12s; clearing session cache and reloading");
            try {
              if (wc.session && typeof wc.session.clearCache === "function") {
                await wc.session.clearCache();
              }
            } catch (e) {
            }
            if (win.isDestroyed() || !wc || wc.isDestroyed()) return;
            timing?.mark("reloadMs");
            try {
              wc.reloadIgnoringCache();
            } catch (e) {
            }
            toast2(t2("detachedWindowRecovering"), "info", 6e3);
            runWindowHealthCheck(win, true, docId);
          } else {
            toast2(t2("detachedWindowStillStuck"), "error", 8e3);
          }
        } catch (e) {
        }
      }, 12e3);
    }
    function listAllActions2(app) {
      const current = app || getApp2();
      const own = current && current.settings && Array.isArray(current.settings.actions) ? current.settings.actions : [];
      const external = current && typeof current.getVisibleExternalActions === "function" ? current.getVisibleExternalActions() : [];
      return own.concat(external.filter((item) => !item._ext || !item._ext.hidden));
    }
    function findActionById2(id, options) {
      const app = getApp2();
      const own = app && app.settings && Array.isArray(app.settings.actions) ? app.settings.actions : [];
      const wanted = String(id || "");
      let found = own.find((item) => item.id === wanted);
      if (!found && app && app.externalActions instanceof Map) {
        found = app.externalActions.get(wanted);
      }
      const opts = options || {};
      if (found && opts.enabledOnly && found.enabled === false) {
        return null;
      }
      return found || null;
    }
    function resetExecutionScope(ctx) {
      if (!ctx) {
        return;
      }
      ctx.createdMap = {};
      ctx.planId = "";
      ctx.reviewId = "";
      ctx.firstCreatedId = "";
    }
    function rememberActionDocument2(ctx, target, reveal, options) {
      if (!ctx || !target || !target.id) {
        return;
      }
      void reveal;
      const opts = options || {};
      const isCreated = opts.created !== false;
      const alias = String(opts.as || "").trim();
      if (isCreated) {
        ctx.firstCreatedId = ctx.firstCreatedId || target.id;
        if (!alias) {
          if (!ctx.planId) {
            ctx.planId = target.id;
          } else if (!ctx.reviewId && target.id !== ctx.planId) {
            ctx.reviewId = target.id;
          }
        }
        ctx.lastCreatedId = target.id;
        ctx.lastCreatedTitle = target.title || "";
        ctx.lastCreatedPath = target.path || "";
        ctx.lastCreatedNotebook = target.notebook || "";
      }
      ctx.createdMap = ctx.createdMap || {};
      if (alias) {
        ctx.createdMap[alias] = target.id;
      }
      ctx.currentDocId = target.id;
      ctx.docId = target.id;
      ctx.docTitle = target.title || "";
      ctx.title = ctx.docTitle;
      ctx.docPath = target.path || ctx.docPath || "";
      ctx.notebookId = target.notebook || ctx.notebookId;
    }
    async function executeCapture2(action, ctx) {
      const capture = action.capture || defaultActionCapture();
      let markdown = renderVars2(capture.content, ctx);
      if (capture.target === "cursor") {
        const docId = await insertMarkdown(null, "cursor", markdown, ctx);
        return { docId, message: t2("insertedAtCursor") };
      }
      const target = await resolveTargetDoc2(capture, ctx);
      let position = capture.position || "append";
      if (["after-block", "child-block"].includes(position) && (target.id !== ctx.docId || capture.target === "macro-created")) {
        position = "append";
      }
      await insertMarkdown(target, position, markdown, ctx);
      if (capture.openAfter && !ctx.suppressOpen) {
        openDocument(target.id, ctx);
      }
      return { docId: target.id, message: t2("capturedAt", { name: target.title || target.id }) };
    }
    async function readWorkspaceFile(relPath) {
      const clean = "/" + trimSlashes(relPath);
      const token = window.siyuan && window.siyuan.config && window.siyuan.config.api && window.siyuan.config.api.token || "";
      const response = await fetch("/api/file/getFile", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Token " + token },
        body: JSON.stringify({ path: clean })
      });
      if (!response.ok) {
        throw new Error(t2("templateReadFailed", { status: response.status }));
      }
      return await response.text();
    }
    function parentFolderOf(hpath) {
      const value = String(hpath || "");
      const index = value.lastIndexOf("/");
      if (index <= 0) {
        return "/";
      }
      return value.slice(0, index);
    }
    async function prepareTemplateFolderChoice2(action, ctx) {
      if (ctx && ctx.templateFolderChoices && ctx.templateFolderChoices[action.id]) {
        return true;
      }
      const tpl = action.template || defaultActionTemplate();
      const location = tpl.location || "notebook";
      if (location !== "notebook" && location !== "runtime") {
        return true;
      }
      if (location === "notebook" && !tpl.chooseFolder) {
        return true;
      }
      const folderInputs = collectInputs2(tpl.folder, []);
      if (folderInputs.length) {
        const folderVars = await ui.askInputs(folderInputs, action.name);
        if (folderVars === null) {
          return false;
        }
        ctx.vars = Object.assign({}, ctx.vars || {}, folderVars);
      }
      const basePath = tpl.folder ? renderVars2(tpl.folder, ctx) : "/";
      if (location === "runtime") {
        const pickedLocation = await ui.pickLocation({
          notebook: tpl.notebook || ctx.notebookId || "",
          basePath,
          title: t2("chooseLocation")
        });
        if (pickedLocation == null) {
          return false;
        }
        ctx.templateFolderChoices = ctx.templateFolderChoices || {};
        ctx.templateFolderChoices[action.id] = pickedLocation;
        return true;
      }
      const notebook = tpl.notebook || await pickNotebookId(ctx);
      const picked = await ui.pickFolder({
        notebook,
        basePath,
        title: t2("chooseFolder")
      });
      if (picked == null) {
        return false;
      }
      ctx.templateFolderChoices = ctx.templateFolderChoices || {};
      ctx.templateFolderChoices[action.id] = { notebook, folder: picked };
      return true;
    }
    async function resolveTemplateLocation2(tpl, ctx, action) {
      const location = tpl.location || "notebook";
      if (location === "current-folder") {
        if (!ctx.docId) {
          throw new Error(t2("openDocumentOrSetLocation"));
        }
        return { notebook: ctx.notebookId, folder: ctx.docPath ? parentFolderOf(ctx.docPath) : "/", label: t2("currentDocumentFolder") };
      }
      if (location === "current-doc") {
        if (!ctx.docId) {
          throw new Error(t2("openDocumentOrSetLocation"));
        }
        return { notebook: ctx.notebookId, folder: ctx.docPath || "/", label: t2("underCurrentDocument") };
      }
      if (location === "current-notebook") {
        if (!ctx.notebookId) {
          throw new Error(t2("openDocumentOrSetLocation"));
        }
        return { notebook: ctx.notebookId, folder: "/", label: t2("currentNotebookRoot") };
      }
      const pickedChoice = action && ctx.templateFolderChoices && ctx.templateFolderChoices[action.id];
      if (pickedChoice) {
        return { notebook: pickedChoice.notebook, folder: pickedChoice.folder, label: t2("runtimeLocation") };
      }
      if (location === "runtime") {
        const notebook2 = tpl.notebook || ctx.notebookId || "";
        const folder2 = tpl.folder ? renderVars2(tpl.folder, ctx) : "/";
        const pickedLocation = await ui.pickLocation({
          notebook: notebook2,
          basePath: folder2,
          title: t2("chooseLocation")
        });
        if (pickedLocation == null) {
          const error = new Error(t2("locationCanceled"));
          error.cancelled = true;
          throw error;
        }
        return {
          notebook: pickedLocation.notebook,
          folder: pickedLocation.folder,
          label: t2("runtimeLocation")
        };
      }
      const notebook = tpl.notebook || await pickNotebookId(ctx);
      const folder = tpl.folder ? renderVars2(tpl.folder, ctx) : "/";
      if (tpl.chooseFolder) {
        const picked = await ui.pickFolder({
          notebook,
          basePath: folder,
          title: t2("chooseFolder")
        });
        if (picked == null) {
          const error = new Error(t2("pathCanceled"));
          error.cancelled = true;
          throw error;
        }
        return { notebook, folder: picked, label: t2("runtimeLocation") };
      }
      return { notebook, folder, label: t2("specifiedPath") };
    }
    async function executeTemplate2(action, ctx) {
      const tpl = action.template || defaultActionTemplate();
      const target = await resolveTemplateLocation2(tpl, ctx, action);
      const notebook = target.notebook;
      if (!notebook) {
        throw new Error(t2("notebookRequired"));
      }
      const folder = target.folder || "/";
      const title = sanitizeTitle2(renderGoLite2(renderVars2(tpl.title == null ? "" : tpl.title, ctx), ctx));
      const untitled = !title;
      const hpath = untitled ? folder : joinHPath2(folder, title);
      const alias = String(tpl.as || "").trim();
      const shouldOpen = tpl.openAfter !== false && !ctx.suppressOpen;
      if (!untitled) {
        const existing = await getIDsByHPath(notebook, hpath);
        if (existing.length && tpl.onExists !== "duplicate") {
          rememberActionDocument2(ctx, {
            id: existing[0],
            title,
            path: hpath,
            notebook
          }, shouldOpen, { created: false, as: alias });
          if (shouldOpen) {
            openDocument(existing[0], ctx);
          }
          return { docId: existing[0], message: t2("openedExisting") };
        }
      }
      const source = tpl.source === "file" ? "file" : "inline";
      let createdId = "";
      let createdInfo = null;
      if (source === "file" && !String(tpl.file || "").trim()) {
        throw new Error(t2("templateFileRequired"));
      }
      try {
        if (untitled) {
          createdInfo = await createUntitledDoc(notebook, folder, "");
          createdId = createdInfo.id;
        } else {
          createdId = await createDoc2(notebook, hpath, "", { allowDuplicate: tpl.onExists === "duplicate" });
        }
        if (!createdId) {
          throw new Error(t2("documentCreationFailed"));
        }
        const kernelLang = typeof window !== "undefined" && window.siyuan && window.siyuan.languages && window.siyuan.languages._kernel || {};
        const finalTitle = untitled ? createdInfo && createdInfo.title || kernelLang[16] || "Untitled" : title;
        const finalPath = untitled ? createdInfo && createdInfo.path || joinHPath2(folder, finalTitle) : hpath;
        const childCtx = Object.assign({}, ctx, {
          id: createdId,
          docId: createdId,
          docTitle: finalTitle,
          title: finalTitle,
          docPath: finalPath,
          notebookId: notebook
        });
        if (source === "file") {
          const file = String(tpl.file || "").trim();
          const dataDir = window.siyuan.config.system.dataDir;
          const absPath = dataDir.replace(/[\\/]+$/, "") + "/templates/" + trimSlashes(file);
          let raw = "";
          try {
            raw = await readWorkspaceFile("/data/templates/" + trimSlashes(file));
          } catch (e) {
            raw = "";
          }
          const prepared = raw ? renderGoLite2(renderVars2(raw, childCtx), childCtx) : "";
          let content = "";
          let isDom = true;
          try {
            content = await renderKernelTemplate(absPath, createdId, prepared || void 0);
          } catch (e) {
            if (!prepared) {
              throw e;
            }
            content = stripIalIds2(prepared);
            isDom = false;
          }
          if (content && String(content).trim()) {
            await postOk("/api/block/appendBlock", { dataType: isDom ? "dom" : "markdown", data: content, parentID: createdId });
          }
        } else {
          const markdown = renderGoLite2(renderVars2(tpl.content || "", childCtx), childCtx);
          if (markdown && String(markdown).trim()) {
            await postOk("/api/block/appendBlock", { dataType: "markdown", data: markdown, parentID: createdId });
          }
        }
        const tags = normalizeTags2(renderVars2(tpl.tags || "", childCtx));
        if (tags) {
          try {
            await postOk("/api/attr/setBlockAttrs", { id: createdId, attrs: { tags } });
          } catch (e) {
          }
        }
        rememberActionDocument2(ctx, {
          id: createdId,
          title: finalTitle,
          path: finalPath,
          notebook
        }, shouldOpen, { created: true, as: alias });
        if (shouldOpen) {
          openDocument(createdId, ctx);
        }
        return { docId: createdId, message: t2("createdDocument", { name: finalTitle }) };
      } catch (e) {
        if (createdId) {
          try {
            await postOk("/api/filetree/removeDocByID", { id: createdId });
          } catch (ignore) {
          }
        }
        throw e;
      }
    }
    function cancelledActionError() {
      const error = new Error(t2("canceled"));
      error.cancelled = true;
      return error;
    }
    async function prepareActionInputs(action, ctx) {
      const vars = Object.assign({}, ctx.vars || {});
      const inputs = collectInputsFromAction2(action).filter((item) => !Object.prototype.hasOwnProperty.call(vars, item.key));
      if (!inputs.length) {
        ctx.vars = vars;
        return true;
      }
      const result = await ui.askInputs(inputs, action.name);
      if (result === null) {
        return false;
      }
      ctx.vars = Object.assign({}, vars, result);
      return true;
    }
    async function runActionWithContext2(action, ctx, stack, options) {
      if (!action) {
        return null;
      }
      if (action.enabled === false && !(options && options.force === true)) {
        return null;
      }
      if (!stack || !stack.length) {
        resetExecutionScope(ctx);
      }
      if (action._ext && typeof action._ext.run === "function") {
        if (Array.isArray(action.inputs) && action.inputs.length) {
          const ready = await prepareActionInputs(action, ctx);
          if (!ready) {
            throw cancelledActionError();
          }
        }
        return runActionInternal2(action, ctx, stack || []);
      }
      if (action.type === "multi") {
        throw new Error(t2("nestedChooseAction"));
      }
      if (action.type === "template") {
        const ready = await prepareTemplateFolderChoice2(action, ctx);
        if (!ready) {
          throw cancelledActionError();
        }
      }
      if (action.type !== "macro") {
        const inputsReady = await prepareActionInputs(action, ctx);
        if (!inputsReady) {
          throw cancelledActionError();
        }
      }
      return runActionInternal2(action, ctx, stack || []);
    }
    async function executeMultiSelection2(actions, ctx, options) {
      const opts = options || {};
      const stopOnError = opts.stopOnError !== false;
      const queue = (actions || []).filter((action) => action && action.enabled !== false);
      if (!queue.length) {
        throw new Error(t2("selectAtLeastOne"));
      }
      const results = [];
      const errors = [];
      for (let index = 0; index < queue.length; index++) {
        const action = queue[index];
        resetExecutionScope(ctx);
        try {
          const result = await runActionWithContext2(action, ctx, []);
          results.push({ action, result, index });
        } catch (rawError) {
          if (rawError && rawError.cancelled) {
            throw rawError;
          }
          const error = rawError instanceof Error ? rawError : new Error(String(rawError));
          error.actionName = action.name;
          error.completedCount = results.length;
          errors.push({ action, error, index });
          if (stopOnError) {
            throw error;
          }
        }
      }
      return {
        results,
        errors,
        lastResult: results.length ? results[results.length - 1].result : null
      };
    }
    async function executeMacro2(action, ctx, stack) {
      const chain = stack || [];
      if (chain.includes(action.id)) {
        throw new Error(t2("macroCycle", { name: action.name }));
      }
      const nextChain = chain.concat(action.id);
      const steps = action.macro && action.macro.steps || [];
      if (!steps.length) {
        throw new Error(t2("emptyMacro"));
      }
      let last = null;
      for (let i = 0; i < steps.length; i++) {
        const step = steps[i];
        const child = resolveStepAction(step);
        if (!child || child.enabled === false) {
          continue;
        }
        if (child.type === "multi") {
          continue;
        }
        last = await runActionWithContext2(child, ctx, nextChain);
      }
      return last || { message: t2("macroFinished") };
    }
    function resolveStepAction(step, actions) {
      if (!step) {
        return null;
      }
      if (step.action && typeof step.action === "object") {
        return normalizeAction2(step.action);
      }
      if (Array.isArray(actions)) {
        return actions.find((item) => item.id === step.actionId) || null;
      }
      return findActionById2(step.actionId) || null;
    }
    async function runExternalAction(action, ctx) {
      const ext = action._ext || {};
      const result = await ext.run(ctx, action);
      if (result === false) {
        throw new Error(t2("actionRunFailed", { name: action.name }));
      }
      return {
        docId: result && typeof result === "object" && result.docId || "",
        message: result && typeof result === "object" && result.message || t2("pluginActionOk")
      };
    }
    function findSiYuanCommand(pluginInstance, actionId) {
      const commands = Array.isArray(pluginInstance && pluginInstance.commands) ? pluginInstance.commands : [];
      const wanted = String(actionId || "").trim();
      const pluginName = String(pluginInstance && pluginInstance.name || "");
      const fullPrefix = "plugin/" + pluginName + "/";
      const encPrefix = "plugin/" + encodeURIComponent(pluginName) + "/";
      return commands.find((cmd) => {
        if (!cmd) return false;
        const langKey = String(cmd.langKey || "");
        return langKey === wanted || fullPrefix + langKey === wanted || encPrefix + encodeURIComponent(langKey) === wanted;
      }) || null;
    }
    async function runSiYuanCommand(command) {
      if (command.enabled && command.enabled() === false) {
        const error = new Error(t2("pluginCommandDisabled"));
        error.disabled = true;
        throw error;
      }
      const result = typeof command.callback === "function" ? command.callback() : typeof command.editorCallback === "function" ? command.editorCallback(getAppActiveEditorOrNull(), null) : void 0;
      const settled = await Promise.resolve(result);
      return { ok: settled !== false, raw: settled, viaCommand: true };
    }
    function getAppActiveEditorOrNull() {
      try {
        const host = hostRequire();
        return typeof host.getActiveEditor === "function" ? host.getActiveEditor(true) || host.getActiveEditor(false) || null : null;
      } catch (e) {
        return null;
      }
    }
    async function executePluginAction2(action, ctx) {
      const cfg = Object.assign(defaultActionPlugin(), action.plugin || {});
      if (!cfg.name || !cfg.actionId) {
        throw new Error(t2("pluginActionIncomplete"));
      }
      const mode = ["auto", "api", "command"].includes(cfg.mode) ? cfg.mode : "auto";
      const host = typeof window !== "undefined" ? window : globalThis;
      const plugins = host.siyuan && host.siyuan.ws && host.siyuan.ws.app && host.siyuan.ws.app.plugins || [];
      const target = plugins.find((item) => item && item.name === cfg.name);
      if (!target) {
        throw new Error(t2("pluginNotInstalled", { plugin: cfg.name }));
      }
      const vars = {};
      Object.keys(cfg.vars || {}).forEach((key) => {
        vars[key] = typeof cfg.vars[key] === "string" ? renderVars2(cfg.vars[key], ctx) : cfg.vars[key];
      });
      try {
        let ok;
        let raw = null;
        let via = "";
        if (mode !== "command" && (typeof target.executeAction === "function" || typeof target.executeCommand === "function")) {
          if (typeof target.executeAction === "function") {
            raw = await target.executeAction(cfg.actionId, vars, { source: "quickadd", vars });
            via = "executeAction";
          } else {
            raw = await target.executeCommand(cfg.actionId, vars, { source: "quickadd", vars });
            via = "executeCommand";
          }
          ok = raw !== false;
        } else if (mode === "api") {
          throw new Error(t2("pluginNoExecuteApi", { plugin: cfg.name }));
        }
        if (ok === void 0) {
          const cmd = findSiYuanCommand(target, cfg.actionId);
          if (!cmd) {
            throw new Error(t2("pluginNoExecuteApi", { plugin: cfg.name }) + " / " + t2("pluginCommandNotFound", { plugin: cfg.name, action: cfg.actionId }));
          }
          const cmdResult = await runSiYuanCommand(cmd);
          ok = cmdResult.ok;
          raw = cmdResult.raw;
          via = "command";
        }
        if (ok === false) {
          const err = new Error(t2("pluginActionFailed", { plugin: cfg.name, action: cfg.actionId }));
          err.actionFailed = true;
          throw err;
        }
        return {
          docId: raw && typeof raw === "object" && raw.docId || "",
          raw,
          via,
          message: raw && typeof raw === "object" && raw.message || t2("pluginActionOk")
        };
      } catch (e) {
        if (e && (e.actionFailed || e.disabled || e.cancelled || e.message && e.message.indexOf(cfg.name) !== -1)) {
          throw e;
        }
        throw new Error(t2("pluginActionError", { name: e && e.message || String(e) }));
      }
    }
    async function runActionInternal2(action, ctx, stack) {
      if (!action) {
        return null;
      }
      if (action._ext && typeof action._ext.run === "function") {
        return runExternalAction(action, ctx);
      }
      if (action.type === "capture") {
        return executeCapture2(action, ctx);
      }
      if (action.type === "template") {
        return executeTemplate2(action, ctx);
      }
      if (action.type === "plugin") {
        return executePluginAction2(action, ctx);
      }
      if (action.type === "macro") {
        return executeMacro2(action, ctx, stack);
      }
      if (action.type === "multi") {
        throw new Error(t2("unsupportedNestedChooseAction"));
      }
      return null;
    }
    function macroWantsToOpen(action, seen) {
      if (!action || seen.has(action.id)) {
        return false;
      }
      seen.add(action.id);
      return (action.macro && action.macro.steps || []).some((step) => {
        const child = resolveStepAction(step);
        if (!child || child.type === "multi") {
          return false;
        }
        if (child.type === "macro") {
          return macroWantsToOpen(child, seen);
        }
        return actionWantsToOpen(child);
      });
    }
    function actionWantsToOpen(action) {
      if (!action) {
        return false;
      }
      if (action._ext) {
        return true;
      }
      if (action.type === "template") {
        return (action.template || {}).openAfter !== false;
      }
      if (action.type === "capture") {
        const cap = action.capture || {};
        return cap.openAfter === true && cap.target !== "cursor";
      }
      if (action.type === "macro") {
        return macroWantsToOpen(action, /* @__PURE__ */ new Set());
      }
      return false;
    }
    async function openDocumentWindowWhenReady(id, timing) {
      timing?.mark("actionDoneMs");
      if (!id) {
        return false;
      }
      try {
        const host = typeof window !== "undefined" ? window : globalThis;
        for (let i = 0; i < 8; i++) {
          const dialogs = host.siyuan && Array.isArray(host.siyuan.dialogs) ? host.siyuan.dialogs : [];
          if (!dialogs.length) {
            break;
          }
          await delay(50);
        }
        await delay(220);
      } catch (e) {
      }
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          const info = await postOk("/api/block/getBlockInfo", { id });
          if (info && info.rootID) {
            break;
          }
        } catch (e) {
        }
        await delay(120 * (attempt + 1));
      }
      return openDocumentWindow2(id, timing);
    }
    async function openActionResultWindow(action, result, ctx, timing) {
      if (!actionWantsToOpen(action)) {
        return;
      }
      const docId = ctx.firstCreatedId || result && result.docId || "";
      if (docId) {
        await openDocumentWindowWhenReady(docId, timing);
      }
    }
    async function runActionWithOpenPreference2(action, presetVars, options) {
      const app = getApp2();
      const timing = beginTiming(app?.settings, "focused");
      const useWindow = !!(app && app.settings && app.settings.openInNewWindow === true);
      const ctx = await buildContext2(action);
      if (presetVars && typeof presetVars === "object") {
        ctx.vars = Object.assign({}, presetVars);
      }
      const runOptions = options && options.force === true ? { force: true } : void 0;
      if (!useWindow) {
        const result2 = await runActionWithContext2(action, ctx, [], runOptions);
        return { result: result2, ctx, useWindow: false };
      }
      ctx.suppressOpen = true;
      const result = await runActionWithContext2(action, ctx, [], runOptions);
      await openActionResultWindow(action, result, ctx, timing);
      return { result, ctx, useWindow: true };
    }
    async function runAction2(action, report) {
      const rep = report || {};
      const mark = (key) => {
        rep[key] = true;
      };
      if (!action) {
        return;
      }
      const app = getApp2();
      if (action.type === "multi") {
        const multi = action.multi || {};
        const children = (multi.children || []).map((id) => findActionById2(id)).filter((item) => item && item.enabled !== false && item.type !== "multi");
        if (!children.length) {
          toast2(t2("emptyChooseAction"), "error");
          mark("failed");
          mark("toasted");
          return false;
        }
        try {
          const ctx = await buildContext2(action);
          const multiple = multi.mode === "many";
          const picked = await ui.openPanel({
            title: action.name,
            actions: children,
            manage: false,
            preserveOrder: true,
            multiple
          });
          const selected = multiple ? picked : picked ? [picked] : [];
          if (!selected || !selected.length) {
            mark("cancelled");
            return false;
          }
          const useWindow = !!(app.settings && app.settings.openInNewWindow === true);
          if (useWindow) {
            ctx.suppressOpen = true;
          }
          const timing = beginTiming(app.settings, "multi");
          const outcome = await executeMultiSelection2(selected, ctx, {
            stopOnError: multi.stopOnError !== false
          });
          if (useWindow) {
            const openerResult = outcome.results.filter((item) => actionWantsToOpen(item.action)).find((item) => item.result && item.result.docId);
            if (openerResult) {
              await openDocumentWindowWhenReady(openerResult.result.docId, timing);
            }
          }
          app.markRecent(action.id);
          if (multiple && outcome.errors.length) {
            toast2(t2("actionsRunWithFailures", { count: outcome.results.length, failed: outcome.errors.length }), "error", 6e3);
            mark("failed");
            mark("toasted");
            return false;
          } else if (app.settings.notifyOnRun !== false) {
            if (multiple) {
              toast2(t2("actionsRun", { count: outcome.results.length }));
            } else if (outcome.lastResult && outcome.lastResult.message) {
              toast2(outcome.lastResult.message);
            }
          }
          return true;
        } catch (e) {
          if (e && e.cancelled) {
            mark("cancelled");
            return false;
          }
          console.error("[quickadd] multi action failed", e);
          const prefix = e && e.actionName ? "\u300C" + e.actionName + "\u300D\u6267\u884C\u5931\u8D25\uFF1A" : "";
          toast2(prefix + (e && e.message || String(e)), "error", 6e3);
          mark("failed");
          mark("toasted");
          return false;
        }
      }
      try {
        const { result } = await runActionWithOpenPreference2(action);
        if (app && app.settings) {
          app.markRecent(action.id);
          if (app.settings.notifyOnRun !== false && result && result.message) {
            toast2(result.message);
          }
        }
      } catch (e) {
        if (e && e.cancelled) {
          mark("cancelled");
          return;
        }
        console.error("[quickadd] run failed", e);
        toast2(e && e.message || String(e), "error", 6e3);
        mark("failed");
        mark("toasted");
      }
    }
    function runActionById2(id) {
      const action = findActionById2(id);
      if (!action) {
        toast2(t2("missingAction"), "error");
        return;
      }
      return runAction2(action);
    }
    async function runActionByIdForGlobal2(id, presetVars, locationChoice) {
      const app = getApp2();
      if (!app || !app.settings) {
        return { ok: false, msg: t2("globalPanelNotReady") };
      }
      const action = findActionById2(id, { enabledOnly: true });
      if (!action) {
        return { ok: false, msg: t2("missingAction") };
      }
      try {
        const ctx = await buildContext2(action);
        ctx.suppressOpen = true;
        if (presetVars && typeof presetVars === "object") {
          ctx.vars = Object.assign({}, presetVars);
        }
        if (locationChoice && locationChoice.notebook) {
          ctx.templateFolderChoices = Object.assign({}, ctx.templateFolderChoices);
          ctx.templateFolderChoices[action.id] = {
            notebook: locationChoice.notebook,
            folder: locationChoice.folder || "/"
          };
        }
        const result = await runActionWithContext2(action, ctx, []);
        app.markRecent(action.id);
        return { ok: true, msg: result && result.message || "", docId: ctx.firstCreatedId || result && result.docId || "" };
      } catch (e) {
        if (e && e.cancelled) {
          return { ok: false, cancelled: true, msg: t2("canceled") };
        }
        console.error("[quickadd] global action failed", e);
        return { ok: false, msg: e && e.message || String(e) };
      }
    }
    async function runActionDetailed2(action, presetVars, options) {
      const { result, ctx } = await runActionWithOpenPreference2(action, presetVars, options);
      const docId = ctx.firstCreatedId || result && result.docId || "";
      const ok = !!(result || docId);
      return {
        ok,
        docId,
        message: result && result.message || "",
        result: result || null,
        actionId: action ? action.id : "",
        error: ok ? "" : action && action.enabled === false ? t2("actionDisabledError", { name: action.name }) : t2("actionFailedGeneric")
      };
    }
    module2.exports = {
      configureActions: configureActions2,
      normalizeTags: normalizeTags2,
      openDocument,
      openDocumentWindow: openDocumentWindow2,
      listAllActions: listAllActions2,
      findActionById: findActionById2,
      actionWantsToOpen,
      executePluginAction: executePluginAction2,
      findSiYuanCommand,
      rememberActionDocument: rememberActionDocument2,
      executeCapture: executeCapture2,
      readWorkspaceFile,
      parentFolderOf,
      prepareTemplateFolderChoice: prepareTemplateFolderChoice2,
      resolveTemplateLocation: resolveTemplateLocation2,
      executeTemplate: executeTemplate2,
      resetExecutionScope,
      cancelledActionError,
      prepareActionInputs,
      runActionWithContext: runActionWithContext2,
      executeMultiSelection: executeMultiSelection2,
      executeMacro: executeMacro2,
      resolveStepAction,
      runActionInternal: runActionInternal2,
      runAction: runAction2,
      runActionById: runActionById2,
      runActionByIdForGlobal: runActionByIdForGlobal2,
      runActionWithOpenPreference: runActionWithOpenPreference2,
      runActionDetailed: runActionDetailed2,
      watchDetachedWindow,
      runWindowHealthCheck
    };
  }
});

// src/location-picker.js
var require_location_picker = __commonJS({
  "src/location-picker.js"(exports2, module2) {
    var LOCATION_PICKER_CSS = [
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
      ".qa-lp-empty{padding:24px 12px;font-size:12px;text-align:center;opacity:.6}"
    ].join("");
    function createLocationPicker(root, options) {
      var opts = options || {};
      var labels = opts.labels || {};
      var doc = root.ownerDocument;
      var joinPath = function(value) {
        var parts = String(value == null ? "" : value).split("/").filter(function(item) {
          return item.trim().length > 0;
        });
        return "/" + parts.join("/");
      };
      var parentPathOf = function(value) {
        var normalized = joinPath(value);
        if (normalized === "/") {
          return "/";
        }
        var index = normalized.lastIndexOf("/");
        return index <= 0 ? "/" : normalized.slice(0, index);
      };
      var make = function(tag, className, text) {
        var node = doc.createElement(tag);
        if (className) {
          node.className = className;
        }
        if (text != null) {
          node.textContent = String(text);
        }
        return node;
      };
      var notebooks = (opts.notebooks || []).filter(function(item) {
        return item && item.id;
      });
      var notebook = String(opts.notebook || notebooks[0] && notebooks[0].id || "");
      var basePath = joinPath(opts.basePath || "/");
      var paths = [basePath].concat((Array.isArray(opts.paths) ? opts.paths : []).filter(function(item) {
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
        select.addEventListener("mousedown", function() {
          try {
            window.__qaNativeMenu = Date.now();
          } catch (e) {
          }
        });
        select.addEventListener("focus", function() {
          try {
            window.__qaNativeMenu = Date.now();
          } catch (e) {
          }
        });
        select.addEventListener("change", function() {
          try {
            window.__qaNativeMenu = Date.now();
          } catch (e) {
          }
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
      var upBtn = make("button", "qa-lp-tool-btn", "\u2190 " + (labels.upOneLevel || "\u4E0A\u4E00\u7EA7"));
      upBtn.type = "button";
      var expandAllBtn = make("button", "qa-lp-tool-btn", labels.expandAll || "\u5C55\u5F00\u5168\u90E8");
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
        listToAdd.forEach(function(item) {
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
        all.forEach(function(path) {
          if (path === "/") {
            return;
          }
          var parent = parentPathOf(path);
          if (!childrenMap[parent]) {
            childrenMap[parent] = [];
          }
          childrenMap[parent].push(path);
        });
        Object.keys(childrenMap).forEach(function(key) {
          childrenMap[key].sort(function(a, b) {
            return a.localeCompare(b, "zh", { numeric: true, sensitivity: "base" });
          });
        });
        return childrenMap;
      }
      function isExpanded(path) {
        if (Object.prototype.hasOwnProperty.call(expanded, path)) {
          return !!expanded[path];
        }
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
        expanded = { "/": true };
      }
      function isSearching() {
        var raw = input.value.trim();
        return !!raw && raw !== selectedFolder;
      }
      function computeRows() {
        var all = allKnownPaths();
        var knownMap = {};
        all.forEach(function(item) {
          knownMap[item] = true;
        });
        var childrenMap = buildChildrenMap(all);
        var rows = [];
        if (isSearching()) {
          var keyword = input.value.trim().toLocaleLowerCase();
          var errorText = "";
          var customPath = "";
          try {
            customPath = resolveText(input.value.trim());
          } catch (e) {
            errorText = e && e.message || labels.invalidPath || "";
          }
          var matches = all.filter(function(path) {
            return path.toLocaleLowerCase().indexOf(keyword) >= 0 || labelOf(path).toLocaleLowerCase().indexOf(keyword) >= 0;
          });
          matches.sort(function(a, b) {
            return depthOf(a) - depthOf(b) || a.localeCompare(b, "zh", { numeric: true, sensitivity: "base" });
          });
          matches.forEach(function(path) {
            rows.push({ path, isNew: false, hasChildren: !!(childrenMap[path] && childrenMap[path].length), depth: depthOf(path), errorText: "" });
          });
          if (customPath && !knownMap[customPath]) {
            rows.unshift({ path: customPath, isNew: true, hasChildren: false, depth: depthOf(customPath), errorText: "" });
          } else if (errorText && !rows.length) {
            rows.errorText = errorText;
          }
          rows.errorText = rows.errorText || errorText;
          return rows;
        }
        function walk(path, depth) {
          var hasChildren = !!(childrenMap[path] && childrenMap[path].length);
          rows.push({ path, isNew: false, hasChildren, depth, expanded: isExpanded(path) });
          if (isExpanded(path) && childrenMap[path]) {
            childrenMap[path].forEach(function(child) {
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
            notebooks.forEach(function(item) {
              var option = make("option", "", item.name);
              option.value = item.id;
              select.appendChild(option);
            });
          }
          select.value = notebook;
        }
        var name = notebookName();
        baseCode.textContent = name ? basePath === "/" ? name : name + basePath : basePath;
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
        var anyCollapsed = rows.some(function(item) {
          return item.hasChildren && !item.expanded;
        });
        expandAllBtn.disabled = disabled || loading || isSearching();
        expandAllBtn.textContent = anyCollapsed ? labels.expandAll || "\u5C55\u5F00\u5168\u90E8" : labels.collapseAll || "\u6536\u8D77\u5168\u90E8";
        list.textContent = "";
        if (loading) {
          list.appendChild(make("div", "qa-lp-empty", labels.loadingPaths || ""));
        } else if (!rows.length) {
          list.appendChild(make("div", "qa-lp-empty", rows.errorText || labels.noMatchingPaths || ""));
        } else {
          rows.forEach(function(rowInfo, index) {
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
                spacer.style.width = Math.min(indent, 12) * 14 + "px";
                item.appendChild(spacer);
              }
              var toggle = make(
                "span",
                "qa-lp-toggle" + (rowInfo.hasChildren ? "" : " is-leaf"),
                rowInfo.hasChildren ? rowInfo.expanded ? "\u25BE" : "\u25B8" : "\xB7"
              );
              if (rowInfo.hasChildren) {
                toggle.title = rowInfo.expanded ? labels.collapseFolder || "\u6298\u53E0\u5B50\u8DEF\u5F84" : labels.expandFolder || "\u5C55\u5F00\u5B50\u8DEF\u5F84";
                toggle.addEventListener("mousedown", function(event) {
                  event.preventDefault();
                  event.stopPropagation();
                  expanded[path] = !isExpanded(path);
                  render();
                });
              }
              item.appendChild(toggle);
            } else {
              item.appendChild(make("span", "qa-lp-mark", "\uFF0B"));
            }
            var displayName = rowInfo.isNew ? String(labels.createPath || "{path}").replace("{path}", labelOf(path)) : isSearching() || rowInfo.isNew ? labelOf(path) : segmentName(path);
            item.appendChild(make("span", "qa-lp-name", displayName));
            var metaText = "";
            if (rowInfo.isNew) {
              metaText = labels.createWithEnter || "";
            } else if (path === selectedFolder) {
              metaText = labels.selectedLabel || "\u5DF2\u9009";
            } else if (path === basePath) {
              metaText = labels.defaultLocation || "";
            } else if (isSearching()) {
              metaText = labels.existingPath || "";
            }
            item.appendChild(make("span", "qa-lp-meta", metaText));
            item.addEventListener("mousedown", function(event) {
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
          opts.onChange({ notebook, folder: currentFolder() });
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
        var found = rows.findIndex(function(item) {
          return item.path === selectedFolder;
        });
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
          opts.onEnter({ notebook, folder: target });
        }
      }
      function applyLoaded(result) {
        if (Array.isArray(result)) {
          paths = [basePath].concat(result.filter(function(item) {
            return item && item !== basePath;
          }));
          return;
        }
        if (!result || typeof result !== "object") {
          return;
        }
        if (Array.isArray(result.notebooks) && result.notebooks.length) {
          notebooks = result.notebooks.filter(function(item) {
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
        paths = [basePath].concat(source.filter(function(item) {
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
        return Promise.resolve(opts.loadPaths(notebook)).then(function(result) {
          if (destroyed) {
            return;
          }
          loading = false;
          applyLoaded(result);
          resetExpandedForBase();
          render();
          if (typeof opts.onLoaded === "function") {
            opts.onLoaded({ notebook, basePath });
          }
        }).catch(function(error) {
          loading = false;
          render();
          if (typeof opts.onError === "function") {
            opts.onError(error);
          }
        });
      }
      upBtn.addEventListener("click", function() {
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
      expandAllBtn.addEventListener("click", function() {
        if (loading) {
          return;
        }
        var anyCollapsed = visibleRows.some(function(item) {
          return item.hasChildren && !item.expanded;
        });
        var all = allKnownPaths();
        all.forEach(function(path) {
          expanded[path] = anyCollapsed;
        });
        render();
      });
      input.addEventListener("input", function() {
        activeIndex = 0;
        navigated = false;
        render();
      });
      root.addEventListener("keydown", function(event) {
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
        focus: function() {
          if (!input.disabled) {
            input.focus();
          }
        },
        confirm: function() {
          confirmSelection(currentFolder());
        },
        goUp: function() {
          if (upBtn.click) {
            upBtn.click();
          }
        },
        setDisabled: function(value) {
          disabled = !!value;
          if (select) {
            select.disabled = disabled;
          }
          input.disabled = disabled;
          list.style.pointerEvents = disabled ? "none" : "";
          list.style.opacity = disabled ? ".6" : "";
          render();
        },
        setNotebooks: function(list2, current) {
          notebooks = (list2 || []).filter(function(item) {
            return item && item.id;
          });
          if (current) {
            notebook = String(current);
          }
          if (!notebooks.some(function(item) {
            return item.id === notebook;
          })) {
            notebook = notebooks[0] ? notebooks[0].id : "";
          }
          render();
        },
        setBasePath: function(path) {
          basePath = joinPath(path || "/");
          selectedFolder = basePath;
          render();
        },
        setBasePathAndValue: function(path) {
          basePath = joinPath(path || "/");
          selectedFolder = basePath;
          input.value = basePath;
          activeIndex = 0;
          resetExpandedForBase();
          render();
        },
        setPaths: function(list2) {
          paths = [basePath].concat((Array.isArray(list2) ? list2 : []).filter(function(item) {
            return item && item !== basePath;
          }));
          activeIndex = 0;
          render();
        },
        getValue: function() {
          return { notebook, folder: currentFolder() };
        },
        getNotebookName: function() {
          return notebookName();
        },
        setValue: function(path) {
          selectPath(path || basePath, false);
        },
        reload: function(nextNotebook, keepInput) {
          return reload(nextNotebook, keepInput);
        },
        isReady: function() {
          return !loading && !disabled && !!notebook;
        },
        destroy: function() {
          destroyed = true;
        }
      };
    }
    function locationPickerSource() {
      return "(" + createLocationPicker.toString() + ")";
    }
    module2.exports = { createLocationPicker, locationPickerSource, LOCATION_PICKER_CSS };
  }
});

// src/ui.js
var require_ui = __commonJS({
  "src/ui.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { hostRequire } = require_host();
    var siyuan2 = hostRequire();
    var { Dialog } = siyuan2;
    var {
      clone,
      escapeHtml: escapeHtml2,
      escapeAttr,
      trimSlashes,
      joinHPath: joinHPath2,
      toast: toast2
    } = require_utils();
    var {
      postOk,
      listNotebooks: listNotebooks2,
      listTemplateFiles,
      displayNotebookPath: displayNotebookPath2,
      resolveFolderChoicePath: resolveFolderChoicePath2,
      listDocPathsUnder: listDocPathsUnder2
    } = require_api();
    var {
      defaultActionCapture,
      defaultActionTemplate,
      defaultActionMulti,
      defaultActionPlugin,
      normalizeAction: normalizeAction2
    } = require_settings();
    var {
      resolveStepAction,
      runAction: runAction2
    } = require_actions();
    var { createLocationPicker, LOCATION_PICKER_CSS } = require_location_picker();
    function ensureLocationPickerStyles(doc) {
      const target = doc || (typeof document !== "undefined" ? document : null);
      if (!target || target.getElementById("qa-location-picker-style")) {
        return;
      }
      const style = target.createElement("style");
      style.id = "qa-location-picker-style";
      style.textContent = LOCATION_PICKER_CSS;
      (target.head || target.documentElement).appendChild(style);
    }
    function locationPickerLabels() {
      return {
        notebook: t2("notebook"),
        defaultLocation: t2("defaultLocation"),
        locationPlaceholder: t2("locationPlaceholder"),
        locationHint: t2("locationHint"),
        loadingPaths: t2("loadingPaths"),
        noMatchingPaths: t2("noMatchingPaths"),
        existingPath: t2("existingPath"),
        createPath: t2("createPath"),
        createWithEnter: t2("createWithEnter"),
        invalidPath: t2("invalidPath"),
        upOneLevel: t2("upOneLevel"),
        expandAll: t2("expandAll"),
        collapseAll: t2("collapseAll"),
        expandFolder: t2("expandFolder"),
        collapseFolder: t2("collapseFolder"),
        selectedLabel: t2("selectedLabel")
      };
    }
    var getApp2 = () => null;
    function configureUI2(options) {
      getApp2 = options && typeof options.getApp === "function" ? options.getApp : () => null;
    }
    var QuickAddUI2 = {};
    QuickAddUI2.icon = function(action) {
      const icon = String(action && action.icon || "\u26A1").trim();
      if (/^icon[A-Z]/.test(icon)) {
        return `<svg class="qa-svg"><use xlink:href="#${escapeAttr(icon)}"></use></svg>`;
      }
      if (/^<svg/.test(icon)) {
        return icon;
      }
      return `<span class="qa-emoji">${escapeHtml2(icon)}</span>`;
    };
    QuickAddUI2.typeLabel = function(type) {
      return { capture: t2("capture"), template: t2("template"), macro: t2("macro"), multi: t2("multi"), plugin: t2("pluginAction") }[type] || type;
    };
    function listCandidateActions() {
      const app = getApp2();
      if (app && typeof app.getVisibleExternalActions === "function") {
        const own = app.settings && app.settings.actions || [];
        return own.concat(app.getVisibleExternalActions());
      }
      return app && app.settings && app.settings.actions || [];
    }
    function serializePluginVars(vars) {
      return Object.keys(vars || {}).map((key) => key + "=" + String(vars[key] == null ? "" : vars[key])).join("\n");
    }
    function parsePluginVars(text) {
      const vars = {};
      String(text || "").split(/\r?\n/).forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) {
          return;
        }
        const eq = trimmed.indexOf("=");
        if (eq <= 0) {
          return;
        }
        const key = trimmed.slice(0, eq).trim();
        const value = trimmed.slice(eq + 1).trim();
        if (key) {
          vars[key] = value;
        }
      });
      return vars;
    }
    QuickAddUI2.groupActions = function(actions) {
      const groups = [];
      const byName = /* @__PURE__ */ new Map();
      (actions || []).forEach((action) => {
        const name = String(action && action.group || "").trim() || t2("ungrouped");
        let group = byName.get(name);
        if (!group) {
          group = { name, actions: [] };
          byName.set(name, group);
          groups.push(group);
        }
        group.actions.push(action);
      });
      return groups.sort((a, b) => {
        if (a.name === t2("ungrouped")) {
          return 1;
        }
        if (b.name === t2("ungrouped")) {
          return -1;
        }
        return 0;
      });
    };
    QuickAddUI2.dialogShell = function(title, bodyHtml, footHtml, options) {
      const opts = options || {};
      const foot = footHtml ? `<div class="b3-dialog__action qa-dialog-action">${footHtml}</div>` : "";
      return new Dialog({
        title,
        width: opts.width || "620px",
        height: opts.height || "",
        content: `<div class="b3-dialog__content qa-dialog">${bodyHtml}</div>${foot}`,
        destroyCallback: opts.destroyCallback,
        disableClose: opts.disableClose
      });
    };
    QuickAddUI2.askInputs = function(inputs, actionName) {
      return new Promise((resolve) => {
        let settled = false;
        const fields = inputs.map((item, index) => `<div class="qa-var-row">
    <label class="qa-var-label" for="qa-var-${index}">${escapeHtml2(item.label)}</label>
    <input class="b3-text-field qa-var-input" id="qa-var-${index}" data-key="${escapeAttr(item.key)}"
        placeholder="${escapeAttr(t2("inputPlaceholder", { label: item.label }))}" autocomplete="off" spellcheck="false">
</div>`).join("");
        const dialog = new Dialog({
          title: actionName ? t2("enteringActionValues", { action: actionName }) : t2("enterValues"),
          width: "460px",
          content: `<div class="b3-dialog__content qa-dialog qa-prompt">
  <div class="qa-hint">${escapeHtml2(t2("enterValuesHint"))}</div>
  ${fields}
</div>
<div class="b3-dialog__action qa-dialog-action">
  <button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button>
  <span class="fn__flex-1"></span>
  <button class="b3-button b3-button--text qa-submit qa-btn-primary">${escapeHtml2(t2("run"))}</button>
</div>`,
          destroyCallback: () => {
            if (!settled) {
              settled = true;
              resolve(null);
            }
          }
        });
        const submit = () => {
          if (settled) {
            return;
          }
          const result = {};
          dialog.element.querySelectorAll(".qa-var-input").forEach((input) => {
            result[input.getAttribute("data-key")] = input.value;
          });
          settled = true;
          resolve(result);
          dialog.destroy();
        };
        dialog.element.querySelector(".qa-submit").addEventListener("click", submit);
        dialog.element.querySelector(".b3-button--cancel").addEventListener("click", () => dialog.destroy());
        dialog.element.addEventListener("keydown", (event) => {
          if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229 && !event.shiftKey) {
            event.preventDefault();
            submit();
          }
        });
        let focusedOnce = false;
        const focusFirst = () => {
          if (settled || !dialog.element.isConnected) {
            return;
          }
          const first = dialog.element.querySelector(".qa-var-input");
          if (!first) {
            return;
          }
          first.focus({ preventScroll: true });
          if (!focusedOnce) {
            first.select();
            focusedOnce = true;
          }
        };
        [0, 50, 150, 350, 700, 1200].forEach((delay) => setTimeout(focusFirst, delay));
      });
    };
    QuickAddUI2.pickNotebook = function(notebooks) {
      return new Promise((resolve) => {
        let settled = false;
        const rows = notebooks.map((item) => `<div class="qa-pick-item" data-id="${escapeAttr(item.id)}">
    <svg class="qa-svg"><use xlink:href="#iconNotebook"></use></svg>
    <span class="qa-pick-item__name">${escapeHtml2(item.name)}</span>
    <span class="qa-pick-item__meta">${escapeHtml2(item.id)}</span>
</div>`).join("");
        const dialog = new Dialog({
          title: t2("chooseNotebook"),
          width: "520px",
          content: `<div class="b3-dialog__content qa-dialog"><div class="qa-pick-list">${rows}</div></div>`,
          destroyCallback: () => {
            if (!settled) {
              settled = true;
              resolve(null);
            }
          }
        });
        dialog.element.querySelectorAll(".qa-pick-item").forEach((row) => {
          row.addEventListener("click", () => {
            settled = true;
            resolve(row.getAttribute("data-id"));
            dialog.destroy();
          });
        });
      });
    };
    function openLocationPickerDialog(options) {
      const opts = options || {};
      const notebookId = String(opts.notebook || "");
      const basePath = joinHPath2(opts.basePath || "/");
      const showNotebook = opts.showNotebook !== false;
      const notebooksPromise = opts.notebooks ? Promise.resolve(opts.notebooks) : listNotebooks2().catch(() => []);
      const loadAllPaths = async (targetNotebook) => {
        const rootFolder = showNotebook ? "/" : basePath;
        const list = await listDocPathsUnder2(targetNotebook, rootFolder).catch(() => [basePath]);
        return [basePath].concat((list || []).filter((item) => item && item !== basePath));
      };
      return notebooksPromise.then((notebooks) => {
        const notebook = notebooks.find((item) => item.id === notebookId) || notebooks[0] || null;
        const preferred = notebook ? notebook.id : notebookId;
        const loadPaths = opts.loadPaths || (async (targetNotebook) => {
          return {
            notebook: targetNotebook,
            basePath,
            paths: await loadAllPaths(targetNotebook)
          };
        });
        return Promise.resolve().then(() => new Promise((resolve) => {
          let settled = false;
          let picker = null;
          const dialog = new Dialog({
            title: opts.title || (showNotebook ? t2("chooseLocation") : t2("chooseFolder")),
            width: "640px",
            height: showNotebook ? "600px" : "560px",
            content: `<div class="b3-dialog__content qa-dialog"><div class="qa-lp-host" style="display:flex;flex-direction:column;flex:1;min-height:0;width:100%"></div></div>
<div class="b3-dialog__action qa-dialog-action">
  <button class="b3-button b3-button--cancel qa-lp-cancel">${escapeHtml2(t2("cancel"))}</button>
  <span class="fn__flex-1"></span>
  <button class="b3-button b3-button--text qa-lp-confirm qa-btn-primary">${escapeHtml2(t2("confirm"))}</button>
</div>`,
            destroyCallback: () => {
              if (picker && picker.destroy) {
                picker.destroy();
              }
              if (!settled) {
                settled = true;
                resolve(null);
              }
            }
          });
          ensureLocationPickerStyles(dialog.element.ownerDocument);
          const finish = (value) => {
            if (settled) {
              return;
            }
            settled = true;
            resolve(value);
            dialog.destroy();
          };
          const currentNotebookName = () => {
            const currentId = picker ? picker.getValue().notebook : preferred;
            const found = notebooks.find((item) => item.id === currentId) || notebook;
            return found ? found.name : "";
          };
          picker = createLocationPicker(dialog.element.querySelector(".qa-lp-host"), {
            labels: locationPickerLabels(),
            notebooks,
            notebook: preferred,
            basePath,
            paths: [basePath],
            showNotebook,
            loadPaths,
            resolvePath: (text, base) => {
              const raw = String(text || "").trim().replace(/\\/g, "/");
              if (raw.startsWith("/")) {
                return joinHPath2(raw);
              }
              return resolveFolderChoicePath2(base || "/", text, currentNotebookName());
            },
            onEnter: (value) => finish(value)
          });
          dialog.element.querySelector(".qa-lp-confirm").addEventListener("mousedown", (event) => {
            event.preventDefault();
          });
          dialog.element.querySelector(".qa-lp-confirm").addEventListener("click", () => {
            if (!picker.isReady()) {
              return;
            }
            finish(picker.getValue());
          });
          dialog.element.querySelector(".qa-lp-cancel").addEventListener("click", () => dialog.destroy());
          setTimeout(() => picker.focus(), 30);
        }));
      });
    }
    QuickAddUI2.pickFolder = async function(options) {
      const opts = options || {};
      const picked = await openLocationPickerDialog({
        title: opts.title || t2("chooseFolder"),
        notebook: opts.notebook || "",
        basePath: opts.basePath || "/",
        showNotebook: false
      });
      return picked ? picked.folder : null;
    };
    QuickAddUI2.pickLocation = async function(options) {
      const opts = options || {};
      const notebooks = await listNotebooks2().catch(() => []);
      if (!notebooks.length) {
        toast2(t2("noNotebooks"), "error");
        return null;
      }
      const preferred = notebooks.some((item) => item.id === String(opts.notebook || "")) ? String(opts.notebook) : notebooks[0].id;
      return openLocationPickerDialog({
        title: opts.title || t2("chooseLocation"),
        notebooks,
        notebook: preferred,
        basePath: opts.basePath || "/",
        showNotebook: true
      });
    };
    QuickAddUI2.pickDoc = function(options) {
      const opts = options || {};
      return new Promise((resolve) => {
        let settled = false;
        const dialog = new Dialog({
          title: opts.title || t2("chooseDocument"),
          width: "640px",
          height: "560px",
          content: `<div class="b3-dialog__content qa-dialog">
  <input class="b3-text-field fn__block qa-doc-search" placeholder="${escapeAttr(t2("searchDocuments"))}">
  <div class="qa-pick-list qa-doc-list"><div class="qa-empty">${escapeHtml2(t2("searchDocumentsHint"))}</div></div>
</div>`,
          destroyCallback: () => {
            if (!settled) {
              settled = true;
              resolve(null);
            }
          }
        });
        const input = dialog.element.querySelector(".qa-doc-search");
        const list = dialog.element.querySelector(".qa-doc-list");
        let timer = null;
        const search = async () => {
          const keyword = input.value.trim();
          if (!keyword) {
            list.innerHTML = `<div class="qa-empty">${escapeHtml2(t2("searchDocumentsHint"))}</div>`;
            return;
          }
          list.innerHTML = `<div class="qa-empty">${escapeHtml2(t2("searching"))}</div>`;
          try {
            let stmt = `select id, content, hpath, box from blocks where type = 'd' and content like '%${keyword.replace(/'/g, "''")}%'`;
            if (opts.notebook) {
              stmt += ` and box = '${String(opts.notebook).replace(/'/g, "''")}'`;
            }
            stmt += " order by updated desc limit 30";
            const rows = await postOk("/api/query/sql", { stmt });
            if (!Array.isArray(rows) || !rows.length) {
              list.innerHTML = `<div class="qa-empty">${escapeHtml2(t2("noMatchingDocuments"))}</div>`;
              return;
            }
            list.innerHTML = rows.map((row) => `<div class="qa-pick-item" data-id="${escapeAttr(row.id)}" data-hpath="${escapeAttr(row.hpath || "")}" data-box="${escapeAttr(row.box || "")}">
    <svg class="qa-svg"><use xlink:href="#iconFile"></use></svg>
    <span class="qa-pick-item__name">${escapeHtml2(row.content || row.id)}</span>
    <span class="qa-pick-item__meta">${escapeHtml2(row.hpath || "")}</span>
</div>`).join("");
            list.querySelectorAll(".qa-pick-item").forEach((row) => {
              row.addEventListener("click", () => {
                settled = true;
                resolve({
                  id: row.getAttribute("data-id"),
                  hpath: row.getAttribute("data-hpath") || "",
                  content: row.querySelector(".qa-pick-item__name").textContent,
                  notebook: row.getAttribute("data-box") || ""
                });
                dialog.destroy();
              });
            });
          } catch (e) {
            list.innerHTML = `<div class="qa-empty">${escapeHtml2(t2("searchFailed", { error: e.message }))}</div>`;
          }
        };
        input.addEventListener("input", () => {
          clearTimeout(timer);
          timer = setTimeout(search, 260);
        });
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
            clearTimeout(timer);
            search();
          }
        });
        setTimeout(() => input.focus(), 30);
      });
    };
    var activePanel = null;
    QuickAddUI2.openPanel = function(options) {
      if (activePanel) {
        const searchInput = activePanel.dialog?.element?.querySelector?.(".qa-search-input");
        if (searchInput && typeof searchInput.focus === "function") {
          searchInput.focus({ preventScroll: true });
        }
        return activePanel.promise;
      }
      let resolvePanel;
      const promise = new Promise((resolve) => {
        resolvePanel = resolve;
      });
      const state = { dialog: null, multiple: false, promise };
      let keyboardNav = true;
      let pointerX = -1;
      let pointerY = -1;
      const pointerReadyAt = Date.now() + 250;
      activePanel = state;
      const opts = options || {};
      const multiple = opts.multiple === true;
      const app = getApp2();
      const fallbackActions = app && typeof app.getVisibleExternalActions === "function" ? (app.settings && app.settings.actions || []).concat(app.getVisibleExternalActions()) : app && app.settings && app.settings.actions || [];
      const source = opts.actions || fallbackActions;
      const actions = source.filter((item) => item.enabled !== false);
      const recent = getApp2() && getApp2().settings.recent || {};
      const ordered = actions.slice().sort((a, b) => {
        if (opts.preserveOrder) {
          return 0;
        }
        const ra = recent[a.id] || 0;
        const rb = recent[b.id] || 0;
        return rb - ra;
      });
      const selectedIds = new Set((opts.initialSelectedIds || []).filter((id) => actions.some((action) => action.id === id)));
      let activeIndex = 0;
      let filtered = ordered;
      let settled = false;
      let dialog = null;
      const release = () => {
        if (activePanel === state) {
          activePanel = null;
        }
      };
      const finish = (value) => {
        if (settled) {
          return;
        }
        settled = true;
        release();
        resolvePanel(value);
        if (dialog) {
          dialog.destroy();
        }
      };
      dialog = new Dialog({
        title: opts.title || "QuickAdd",
        width: "560px",
        height: "520px",
        content: `<div class="b3-dialog__content qa-panel">
  <div class="qa-search">
    <svg class="qa-svg"><use xlink:href="#iconSearch"></use></svg>
    <input class="qa-search-input" aria-label="${escapeAttr(t2("searchActionLabel"))}" placeholder="${escapeAttr(multiple ? t2("searchManyActions") : t2("searchActions"))}" autocomplete="off">
  </div>
  <div class="qa-list" role="${multiple ? "group" : "listbox"}"></div>
  <div class="qa-panel-foot">
    <span class="qa-kbd-hint">${multiple ? `<kbd>\u2191</kbd><kbd>\u2193</kbd> ${escapeHtml2(t2("move"))} \xB7 <kbd>Space</kbd> ${escapeHtml2(t2("toggleSelection"))} \xB7 <kbd>Enter</kbd> ${escapeHtml2(t2("run"))} \xB7 <kbd>Esc</kbd> ${escapeHtml2(t2("close"))}` : `<kbd>\u2191</kbd><kbd>\u2193</kbd> ${escapeHtml2(t2("select"))} \xB7 <kbd>Enter</kbd> ${escapeHtml2(t2("run"))} \xB7 <kbd>Esc</kbd> ${escapeHtml2(t2("close"))}`}</span>
    <span class="fn__flex-1"></span>
    ${multiple ? `<button class="b3-button b3-button--cancel qa-picker-cancel">${escapeHtml2(t2("cancel"))}</button>
    <button class="b3-button b3-button--text qa-picker-confirm qa-btn-primary" disabled>${escapeHtml2(t2("runCount", { count: 0 }))}</button>` : opts.manage === false ? "" : `<button class="b3-button b3-button--text qa-manage">${escapeHtml2(t2("manageActions"))}</button>`}
  </div>
</div>`,
        destroyCallback: () => {
          release();
          if (!settled) {
            settled = true;
            resolvePanel(multiple ? [] : null);
          }
        }
      });
      state.dialog = dialog;
      state.multiple = multiple;
      const listElement = dialog.element.querySelector(".qa-list");
      const input = dialog.element.querySelector(".qa-search-input");
      const confirmButton = dialog.element.querySelector(".qa-picker-confirm");
      const actionRowHtml = (action, index) => {
        const shortcut = getApp2().actionShortcut(action.id);
        const hotkey = shortcut ? `<span class="qa-item__hotkey">${escapeHtml2(shortcut)}</span>` : "";
        const group = action.group ? `<span class="qa-item__group">${escapeHtml2(action.group)}</span>` : "";
        const checked = selectedIds.has(action.id);
        return `<div class="qa-item${index === activeIndex ? " qa-item--active" : ""}${checked ? " qa-item--selected" : ""}" data-index="${index}" role="option" aria-selected="${checked}">
    ${multiple ? `<input class="qa-picker-check" type="checkbox" tabindex="-1"${checked ? " checked" : ""}>` : ""}
    <span class="qa-item__icon">${QuickAddUI2.icon(action)}</span>
    <span class="qa-item__name">${escapeHtml2(action.name)}</span>
    ${group}
    <span class="qa-item__type">${QuickAddUI2.typeLabel(action.type)}</span>
    ${hotkey}
</div>`;
      };
      const updateSelectionUi = () => {
        if (!confirmButton) {
          return;
        }
        const count = selectedIds.size;
        confirmButton.textContent = t2("runCount", { count });
        confirmButton.disabled = count === 0;
      };
      const render = () => {
        if (!filtered.length) {
          listElement.innerHTML = `<div class="qa-empty">${actions.length ? t2("noMatchingActions") : t2("createFirstAction")}</div>`;
          updateSelectionUi();
          return;
        }
        const indexById = new Map(filtered.map((action, index) => [action.id, index]));
        if (multiple) {
          listElement.innerHTML = QuickAddUI2.groupActions(filtered).map((group) => `<section class="qa-action-group">
  <div class="qa-action-group__title">
    <span>${escapeHtml2(group.name)}</span>
    <span class="qa-action-group__count">${group.actions.length}</span>
  </div>
  <div class="qa-action-group__body">${group.actions.map((action) => actionRowHtml(action, indexById.get(action.id))).join("")}</div>
</section>`).join("");
        } else {
          listElement.innerHTML = filtered.map((action, index) => actionRowHtml(action, index)).join("");
        }
        listElement.querySelectorAll(".qa-item").forEach((item) => {
          item.addEventListener("mouseenter", (event) => {
            const clientX = event && typeof event.clientX === "number" ? event.clientX : -1;
            const clientY = event && typeof event.clientY === "number" ? event.clientY : -1;
            const moved = pointerX >= 0 && clientX >= 0 && (Math.abs(clientX - pointerX) > 3 || Math.abs(clientY - pointerY) > 3);
            if (!moved && (keyboardNav || Date.now() < pointerReadyAt)) {
              return;
            }
            if (clientX >= 0) {
              pointerX = clientX;
              pointerY = clientY;
            }
            keyboardNav = false;
            activeIndex = Number(item.getAttribute("data-index"));
            listElement.querySelectorAll(".qa-item").forEach((row) => row.classList.remove("qa-item--active"));
            item.classList.add("qa-item--active");
          });
          item.addEventListener("click", (event) => {
            const index = Number(item.getAttribute("data-index"));
            const action = filtered[index];
            if (!action) {
              return;
            }
            activeIndex = index;
            if (multiple) {
              event.preventDefault();
              if (selectedIds.has(action.id)) {
                selectedIds.delete(action.id);
              } else {
                selectedIds.add(action.id);
              }
              render();
              return;
            }
            run(index);
          });
        });
        updateSelectionUi();
      };
      const run = (index) => {
        const action = filtered[index];
        if (!action) {
          return;
        }
        finish(action);
        if (opts.onPick) {
          opts.onPick(action);
        } else {
          runAction2(action);
        }
      };
      const confirmSelection = () => {
        if (!multiple) {
          run(activeIndex);
          return;
        }
        const selected = ordered.filter((action) => selectedIds.has(action.id));
        if (selected.length) {
          finish(selected);
        }
      };
      const update = () => {
        const keyword = input.value.trim().toLowerCase();
        filtered = ordered.filter((action) => {
          if (!keyword) {
            return true;
          }
          return (action.name + " " + (action.group || "") + " " + QuickAddUI2.typeLabel(action.type)).toLowerCase().includes(keyword);
        });
        activeIndex = 0;
        render();
      };
      dialog.element.addEventListener("mousemove", (event) => {
        if (!event || typeof event.clientX !== "number" || !event.buttons && event.movementX === void 0) {
          return;
        }
        if (pointerX >= 0 && (Math.abs(event.clientX - pointerX) > 3 || Math.abs(event.clientY - pointerY) > 3)) {
          keyboardNav = false;
        }
        pointerX = event.clientX;
        pointerY = event.clientY;
      }, true);
      input.addEventListener("input", update);
      dialog.element.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          keyboardNav = true;
          if (filtered.length) {
            activeIndex = Math.min(filtered.length - 1, activeIndex + 1);
            render();
            listElement.querySelector(".qa-item--active")?.scrollIntoView({ block: "nearest" });
          }
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          keyboardNav = true;
          if (filtered.length) {
            activeIndex = Math.max(0, activeIndex - 1);
            render();
            listElement.querySelector(".qa-item--active")?.scrollIntoView({ block: "nearest" });
          }
        } else if (event.key === " " && multiple) {
          event.preventDefault();
          const action = filtered[activeIndex];
          if (action) {
            if (selectedIds.has(action.id)) {
              selectedIds.delete(action.id);
            } else {
              selectedIds.add(action.id);
            }
            render();
          }
        } else if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
          event.preventDefault();
          confirmSelection();
        }
      });
      const manage = dialog.element.querySelector(".qa-manage");
      if (manage) {
        manage.addEventListener("click", () => {
          finish(null);
          QuickAddUI2.openManager();
        });
      }
      dialog.element.querySelector(".qa-picker-cancel")?.addEventListener("click", () => finish([]));
      confirmButton?.addEventListener("click", confirmSelection);
      render();
      setTimeout(() => input.focus(), 30);
      return promise;
    };
    QuickAddUI2.confirm = function(title, message, okText) {
      return new Promise((resolve) => {
        let settled = false;
        const dialog = new Dialog({
          title: title || t2("confirm"),
          width: "420px",
          content: `<div class="b3-dialog__content qa-dialog"><div class="qa-confirm-text">${escapeHtml2(message)}</div></div>
<div class="b3-dialog__action qa-dialog-action">
  <button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button>
  <span class="fn__flex-1"></span>
  <button class="b3-button b3-button--text qa-ok qa-btn-primary">${escapeHtml2(okText || t2("ok"))}</button>
</div>`,
          destroyCallback: () => {
            if (!settled) {
              settled = true;
              resolve(false);
            }
          }
        });
        dialog.element.querySelector(".qa-ok").addEventListener("click", () => {
          settled = true;
          resolve(true);
          dialog.destroy();
        });
        dialog.element.querySelector(".b3-button--cancel").addEventListener("click", () => dialog.destroy());
      });
    };
    function setByPath(target, path, value) {
      const parts = path.split(".");
      let cursor = target;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!cursor[parts[i]] || typeof cursor[parts[i]] !== "object") {
          cursor[parts[i]] = {};
        }
        cursor = cursor[parts[i]];
      }
      cursor[parts[parts.length - 1]] = value;
    }
    function selectHtml(field, current, options, extra) {
      const items = options.map((item) => `<option value="${escapeAttr(item.value)}"${String(item.value) === String(current || "") ? " selected" : ""}>${escapeHtml2(item.label)}</option>`).join("");
      return `<select class="b3-select fn__block" data-field="${escapeAttr(field)}" ${extra || ""}>${items}</select>`;
    }
    function inputHtml(field, current, placeholder, type) {
      return `<input class="b3-text-field fn__block" type="${type || "text"}" data-field="${escapeAttr(field)}" value="${escapeAttr(current || "")}" placeholder="${escapeAttr(placeholder || "")}">`;
    }
    function textareaHtml(field, current, placeholder, rows) {
      return `<textarea class="b3-text-field fn__block qa-code" rows="${rows || 6}" data-field="${escapeAttr(field)}" placeholder="${escapeAttr(placeholder || "")}">${escapeHtml2(current || "")}</textarea>`;
    }
    function checkboxHtml(field, current, label) {
      return `<label class="qa-check"><input type="checkbox" data-field="${escapeAttr(field)}" data-bool="1"${current ? " checked" : ""}><span>${escapeHtml2(label)}</span></label>`;
    }
    function varTipKeyFor(varText) {
      const text = String(varText || "").replace(/^\{\{\s*|\s*\}\}$/g, "").trim().toLowerCase();
      if (text.startsWith("input:")) return "varTipInput";
      if (text.startsWith("date:")) return "varTipDate";
      if (text.startsWith("now | date") || text.startsWith("now|date")) return "varTipNowDate";
      const map = {
        title: "varTipTitle",
        docid: "varTipDocid",
        time: "varTipTime",
        planid: "varTipPlanid",
        reviewid: "varTipReviewid",
        lastcreatedid: "varTipLastCreatedId"
      };
      if (text.startsWith("created:")) return "varTipCreated";
      return map[text] || null;
    }
    function varChipHtml(varText) {
      const text = String(varText || "");
      const tipKey = varTipKeyFor(text);
      const tip = (tipKey ? t2(tipKey) + " \xB7 " : "") + t2("varChipTitle");
      return `<button type="button" class="qa-var-chip" data-var="${escapeAttr(text)}" title="${escapeAttr(tip)}">${escapeHtml2(text)}</button>`;
    }
    function inlineVarHints(kind) {
      const inputSample = t2("promptExample");
      const aliasSample = t2("varAliasExampleName");
      let chips = [];
      switch (kind) {
        case "template.title":
          chips = ["{{date:YYYY-MM-DD}}", "{{time}}", `{{input:${inputSample}}}`, '{{now | date "2006-01-02"}}'];
          break;
        case "template.content":
          chips = ["{{title}}", "{{docid}}", `{{input:${inputSample}}}`, `{{created:${aliasSample}}}`, "{{firstCreatedId}}", "{{date:YYYY-MM-DD}}"];
          break;
        case "capture.content":
          chips = ["{{docid}}", "{{time}}", `{{input:${inputSample}}}`, `{{created:${aliasSample}}}`, "{{lastCreatedId}}"];
          break;
        case "template.folder":
        case "capture.path":
          chips = ["{{date:YYYY-MM-DD}}", `{{input:${inputSample}}}`];
          break;
        default:
          return "";
      }
      return `<div class="qa-var-hints" data-var-hints="${escapeAttr(kind)}">${chips.map(varChipHtml).join("")}</div>`;
    }
    function helpPanelHtml(isOpen) {
      const inputSample = t2("promptExample");
      const aliasSample = t2("varAliasExampleName");
      const group = (title, rows) => `<tr class="qa-help__group"><td colspan="3">${escapeHtml2(title)}</td></tr>` + rows.map(
        ([vars, descKey, whereKey]) => `<tr><td class="qa-help__vars">${(Array.isArray(vars) ? vars : [vars]).map(varChipHtml).join("")}</td><td>${escapeHtml2(t2(descKey))}</td><td>${escapeHtml2(t2(whereKey))}</td></tr>`
      ).join("");
      return `<details class="qa-help"${isOpen ? " open" : ""}>
  <summary>${escapeHtml2(t2("varsHelpSummary"))}</summary>
  <div class="qa-help__body">
    <table class="qa-help__table">
      <thead><tr><th>${escapeHtml2(t2("varColSyntax"))}</th><th>${escapeHtml2(t2("varColMeaning"))}</th><th>${escapeHtml2(t2("varColWhere"))}</th></tr></thead>
      <tbody>
        ${group(t2("varGroupInput"), [
        [`{{input:${inputSample}}}`, "varDescInput", "varWhereAllVars"]
      ])}
        ${group(t2("varGroupTimeCtx"), [
        [["{{date:YYYY-MM-DD}}", "{{time}}", "{{datetime}}"], "varDescDateTime", "varWhereAllVars"],
        [["{{docPath}}", "{{notebook}}"], "varDescDocMeta", "varWhereAllVars"],
        [["{{clipboard}}", "{{selection}}", "{{random:6}}"], "varDescClipSelRandom", "varWhereAllVars"]
      ])}
        ${group(t2("varGroupDocRef"), [
        ["{{title}}", "varDescTitle", "varWhereTitleCtx"],
        ["{{docid}}", "varDescDocid", "varWhereDocidScope"],
        [`{{created:${aliasSample}}}`, "varDescCreated", "varWhereLaterSteps"],
        [["{{planid}}", "{{reviewid}}"], "varDescPlanReview", "varWhereLaterSteps"],
        ["{{firstCreatedId}}", "varDescFirstCreated", "varWhereLaterSteps"],
        [["{{lastCreatedId}}", "{{lastCreatedTitle}}", "{{lastCreatedPath}}"], "varDescLastCreated", "varWhereLaterSteps"]
      ])}
        ${group(t2("varGroupGo"), [
        [['{{now | date "2006-01-02"}}'], "varDescNowDate", "varWhereGoOnly"],
        [["{{.title}}", "{{.id}}"], "varDescDotVars", "varWhereGoOnly"]
      ])}
      </tbody>
    </table>
    <div class="qa-help__note">${escapeHtml2(t2("varHelpQuickAddNote"))}</div>
    <div class="qa-help__note">${escapeHtml2(t2("varHelpFileTemplateNote"))}</div>
  </div>
</details>`;
    }
    QuickAddUI2.field = function(label, inner, hint) {
      return `<div class="qa-field">
  <div class="qa-field__label">${escapeHtml2(label)}</div>
  ${inner}
  ${hint ? `<div class="qa-field__hint">${hint}</div>` : ""}
</div>`;
    };
    QuickAddUI2.notebookOptions = function(notebooks, current) {
      return [{ value: "", label: t2("useCurrentNotebook") }].concat(notebooks.map((item) => ({ value: item.id, label: item.name }))).map((item) => `<option value="${escapeAttr(item.value)}"${String(item.value) === String(current || "") ? " selected" : ""}>${escapeHtml2(item.label)}</option>`).join("");
    };
    QuickAddUI2.typeBodyHtml = function(draft, notebooks, templateFiles) {
      const action = draft;
      if (action.type === "capture") {
        const cap = action.capture;
        const targetOptions = [
          { value: "current", label: t2("currentDocument") },
          { value: "macro-created", label: t2("macroDocument") },
          { value: "cursor", label: t2("cursor") },
          { value: "path", label: t2("documentAtPath") },
          { value: "daily", label: t2("todayDailyNote") },
          { value: "docId", label: t2("specifiedDocumentId") }
        ];
        const positionOptions = [
          { value: "append", label: t2("append") },
          { value: "prepend", label: t2("prepend") },
          { value: "after-block", label: t2("afterBlock") },
          { value: "child-block", label: t2("childBlock") }
        ];
        let extra = "";
        if (cap.target === "path" || cap.target === "daily") {
          extra += QuickAddUI2.field(t2("notebook"), `<select class="b3-select fn__block" data-field="capture.notebook">${QuickAddUI2.notebookOptions(notebooks, cap.notebook)}</select>`, t2("currentNotebookFallback"));
        }
        if (cap.target === "path") {
          extra += QuickAddUI2.field(t2("documentPath"), inputHtml("capture.path", cap.path, t2("exampleCapturePath")) + inlineVarHints("capture.path"), t2("fullDocumentPathHint"));
        }
        if (cap.target === "docId") {
          extra += QuickAddUI2.field(t2("documentId"), inputHtml("capture.docId", cap.docId, t2("targetBlockId")), "");
        }
        return QuickAddUI2.field(t2("target"), selectHtml("capture.target", cap.target, targetOptions)) + extra + QuickAddUI2.field(t2("insertPosition"), selectHtml("capture.position", cap.position, positionOptions), t2("cursorIgnoresPosition")) + QuickAddUI2.field(t2("captureContent"), textareaHtml("capture.content", cap.content, t2("captureExample"), 7) + inlineVarHints("capture.content"), t2("captureFormatHint")) + checkboxHtml("capture.openAfter", cap.openAfter, t2("openAfterCapture"));
      }
      if (action.type === "template") {
        const tpl = action.template || defaultActionTemplate();
        const source = tpl.source === "file" ? "file" : "inline";
        const sourceOptions = [
          { value: "inline", label: t2("inlineMarkdown") },
          { value: "file", label: t2("templateFileSource") }
        ];
        const existsOptions = [
          { value: "open", label: t2("openExisting") },
          { value: "duplicate", label: t2("createDuplicate") }
        ];
        const locationOptions = [
          { value: "notebook", label: t2("notebookAndPath") },
          { value: "current-folder", label: t2("siblingDocument") },
          { value: "current-doc", label: t2("childDocument") },
          { value: "current-notebook", label: t2("currentNotebookRoot") },
          { value: "runtime", label: t2("chooseLocationEachTime") }
        ];
        const location = tpl.location || "notebook";
        const locationHint = {
          notebook: t2("fixedLocationHint"),
          "current-folder": t2("siblingLocationHint"),
          "current-doc": t2("childLocationHint"),
          "current-notebook": t2("rootLocationHint"),
          runtime: t2("runtimeLocationHint")
        }[location] || "";
        let locHtml = QuickAddUI2.field(t2("location"), selectHtml("template.location", location, locationOptions), escapeHtml2(locationHint));
        if (location === "notebook" || location === "runtime") {
          const notebookHint = location === "runtime" ? t2("defaultNotebookHint") : t2("currentNotebookFallback");
          const folderHint = location === "runtime" ? t2("defaultParentPathHint") : t2("selectParentPathHint");
          locHtml += QuickAddUI2.field(location === "runtime" ? t2("defaultNotebook") : t2("notebook"), `<select class="b3-select fn__block" data-field="template.notebook">${QuickAddUI2.notebookOptions(notebooks, tpl.notebook)}</select>`, notebookHint);
          locHtml += QuickAddUI2.field(location === "runtime" ? t2("defaultParentPath") : t2("parentPath"), `<div class="fn__flex" style="align-items:center;gap:8px"><input class="b3-text-field fn__flex-1" data-field="template.folder" value="${escapeAttr(tpl.folder || "")}" placeholder="${escapeAttr(t2("folderExample"))}"><button class="b3-button b3-button--outline qa-pick-folder">${escapeHtml2(t2("choose"))}</button></div>` + inlineVarHints("template.folder"), folderHint);
        }
        if (location === "notebook") {
          locHtml += checkboxHtml("template.chooseFolder", tpl.chooseFolder === true, t2("chooseChildPathFirst"));
        }
        let sourceHtml = "";
        if (source === "file") {
          const files = (templateFiles || []).slice();
          const current = tpl.file || "";
          if (current && !files.includes(current)) {
            files.unshift(current);
          }
          const optionHtml = [{ value: "", label: t2("selectTemplateFile") }].concat(files.map((file) => ({ value: file, label: file }))).map((item) => `<option value="${escapeAttr(item.value)}"${String(item.value) === String(current) ? " selected" : ""}>${escapeHtml2(item.label)}</option>`).join("");
          sourceHtml = QuickAddUI2.field(t2("templateFile"), `<div class="fn__flex" style="align-items:center;gap:8px"><select class="b3-select fn__flex-1" data-field="template.file">${optionHtml}</select><button class="b3-button b3-button--outline qa-refresh-templates">${escapeHtml2(t2("refresh"))}</button><button class="b3-button b3-button--outline qa-open-templates">${escapeHtml2(t2("openFolder"))}</button></div>`, t2("templateFileHint"));
        } else {
          sourceHtml = QuickAddUI2.field(t2("templateContent"), textareaHtml("template.content", tpl.content, t2("templateContentPlaceholder"), 8) + inlineVarHints("template.content"), t2("templateContentHint"));
        }
        return locHtml + QuickAddUI2.field(t2("title"), inputHtml("template.title", tpl.title, t2("titleExample")) + inlineVarHints("template.title"), t2("titleHint")) + QuickAddUI2.field(t2("asAlias"), inputHtml("template.as", tpl.as || "", t2("asAliasExample")), t2("asAliasHint")) + QuickAddUI2.field(t2("contentSource"), selectHtml("template.source", source, sourceOptions)) + sourceHtml + QuickAddUI2.field(t2("tags"), inputHtml("template.tags", tpl.tags, t2("tagsExample")), t2("tagsHint")) + QuickAddUI2.field(t2("duplicateTitle"), selectHtml("template.onExists", tpl.onExists || "open", existsOptions)) + checkboxHtml("template.openAfter", tpl.openAfter !== false, t2("openAfterCreate"));
      }
      if (action.type === "plugin") {
        const cfg = Object.assign(defaultActionPlugin(), action.plugin || {});
        const installed = (typeof window !== "undefined" && window.siyuan && window.siyuan.ws && window.siyuan.ws.app && window.siyuan.ws.app.plugins || []).map((item) => item && item.name).filter(Boolean);
        const listOptions = Array.from(new Set(installed)).map((name) => `<option value="${escapeAttr(name)}"></option>`).join("");
        return QuickAddUI2.field(t2("pluginName"), `<input class="b3-text-field fn__block" data-field="plugin.name" list="qa-plugin-list" value="${escapeAttr(cfg.name)}" placeholder="siyuan-annotation"><datalist id="qa-plugin-list">${listOptions}</datalist>`, t2("pluginNameHint")) + QuickAddUI2.field(t2("pluginMode"), selectHtml("plugin.mode", cfg.mode || "auto", [
          { value: "auto", label: t2("pluginModeAuto") },
          { value: "api", label: t2("pluginModeApi") },
          { value: "command", label: t2("pluginModeCommand") }
        ])) + QuickAddUI2.field(t2("pluginActionId"), inputHtml("plugin.actionId", cfg.actionId, "open-annotations"), t2("pluginActionIdHint")) + QuickAddUI2.field(t2("pluginActionVars"), textareaHtml("plugin.varsText", serializePluginVars(cfg.vars), "notebook=20260101-xxxx\ncontent={{input:\u6279\u6CE8\u5185\u5BB9}}", 4), t2("pluginActionVarsHint"));
      }
      if (action.type === "macro") {
        const steps = action.macro && action.macro.steps || [];
        const rows = steps.map((step, index) => {
          const child = resolveStepAction(step);
          if (!child) {
            return "";
          }
          return `<div class="qa-step" data-step-index="${index}">
    <span class="qa-step__index">${index + 1}</span>
    <span class="qa-step__icon">${QuickAddUI2.icon(child)}</span>
    <span class="qa-step__name">${escapeHtml2(child.name)}</span>
    <span class="qa-step__type">${QuickAddUI2.typeLabel(child.type)}</span>
    <span class="fn__flex-1"></span>
    <button class="b3-button b3-button--text qa-step-up" title="${escapeAttr(t2("moveUp"))}">\u2191</button>
    <button class="b3-button b3-button--text qa-step-down" title="${escapeAttr(t2("moveDown"))}">\u2193</button>
    <button class="b3-button b3-button--text qa-step-del" title="${escapeAttr(t2("remove"))}">\u2715</button>
</div>`;
        }).join("");
        const candidates = listCandidateActions().filter((item) => item.id !== action.id && item.type !== "multi");
        const addOptions = candidates.map((item) => `<option value="${escapeAttr(item.id)}">${escapeHtml2(item.name)}\uFF08${QuickAddUI2.typeLabel(item.type)}\uFF09</option>`).join("");
        return `<div class="qa-field">
  <div class="qa-field__label">${escapeHtml2(t2("steps"))}</div>
  <div class="qa-steps">${rows || `<div class="qa-empty">${escapeHtml2(t2("noSteps"))}</div>`}</div>
  <div class="fn__flex qa-step-add">
    <select class="b3-select fn__flex-1 qa-step-select"><option value="">${escapeHtml2(t2("pickStep"))}</option>${addOptions}</select>
    <span class="fn__space"></span>
    <button class="b3-button b3-button--outline qa-step-add-btn">${escapeHtml2(t2("addStep"))}</button>
  </div>
  <div class="qa-field__hint">${escapeHtml2(t2("macroHint"))}</div>
</div>`;
      }
      if (action.type === "multi") {
        const multi = Object.assign(defaultActionMulti(), action.multi || {});
        const children = multi.children || [];
        const candidates = listCandidateActions().filter((item) => item.id !== action.id && item.type !== "multi");
        const childRow = (item) => `<label class="qa-check qa-check--row">
  <input type="checkbox" data-child-id="${escapeAttr(item.id)}"${children.includes(item.id) ? " checked" : ""}>
  <span class="qa-step__icon">${QuickAddUI2.icon(item)}</span>
  <span>${escapeHtml2(item.name)}</span>
  <span class="qa-item__type">${QuickAddUI2.typeLabel(item.type)}</span>
</label>`;
        const groupRows = QuickAddUI2.groupActions(candidates).map((group) => `<div class="qa-child-group">
  <div class="qa-action-group__title">
    <span>${escapeHtml2(group.name)}</span>
    <span class="qa-action-group__count">${group.actions.length}</span>
  </div>
  <div class="qa-child-group__body">${group.actions.map(childRow).join("")}</div>
</div>`).join("");
        return `<div class="qa-field">
  <div class="qa-field__label">${escapeHtml2(t2("mode"))}</div>
  ${selectHtml("multi.mode", multi.mode || "one", [
          { value: "one", label: t2("singleActionMode") },
          { value: "many", label: t2("multiActionMode") }
        ])}
  <div class="qa-field__hint">${escapeHtml2(t2("multiOrderHint"))}</div>
</div>
<div class="qa-field">
  <div class="qa-field__label">${escapeHtml2(t2("includedActions"))}</div>
  <div class="qa-children">${groupRows || `<div class="qa-empty">${escapeHtml2(t2("noOtherActions"))}</div>`}</div>
  ${multi.mode === "many" ? checkboxHtml("multi.stopOnError", multi.stopOnError !== false, t2("stopOnError")) : `<div class="qa-field__hint">${escapeHtml2(t2("singleActionHint"))}</div>`}
  <div class="qa-field__hint">${escapeHtml2(t2("multiSelectionHint"))}</div>
</div>`;
      }
      return "";
    };
    QuickAddUI2.openEditor = async function(action, options) {
      const opts = options || {};
      const notebooks = await listNotebooks2().catch(() => []);
      let templateFiles = await listTemplateFiles().catch(() => []);
      const isNew = !action;
      let draft = normalizeAction2(clone(action || { name: t2("newActionName"), type: "capture", capture: defaultActionCapture() }));
      let dialog = null;
      let helpOpen = false;
      let lastFieldInput = null;
      const renderBody = () => {
        const body = dialog.element.querySelector(".qa-editor-body");
        body.innerHTML = QuickAddUI2.typeBodyHtml(draft, notebooks, templateFiles) + helpPanelHtml(helpOpen);
        const helpDetails = body.querySelector("details.qa-help");
        if (helpDetails) {
          helpDetails.open = helpOpen;
          helpDetails.addEventListener("toggle", () => {
            helpOpen = helpDetails.open;
          });
        }
        const rerenderOn = (selector) => {
          const element = body.querySelector(selector);
          if (element) {
            element.addEventListener("change", () => {
              collectForm();
              renderBody();
            });
          }
        };
        rerenderOn('[data-field="capture.target"]');
        rerenderOn('[data-field="template.source"]');
        rerenderOn('[data-field="template.location"]');
        rerenderOn('[data-field="multi.mode"]');
        rerenderOn('[data-field="plugin.mode"]');
        const pickFolder = body.querySelector(".qa-pick-folder");
        if (pickFolder) {
          pickFolder.addEventListener("click", async () => {
            collectForm();
            const doc = await QuickAddUI2.pickDoc({ title: t2("chooseParentDocument"), notebook: draft.template.notebook });
            if (doc) {
              draft.template.folder = doc.hpath || "/";
              if (draft.template.location === "runtime" && doc.notebook) {
                draft.template.notebook = doc.notebook;
              }
              renderBody();
            }
          });
        }
        const refreshTemplates = body.querySelector(".qa-refresh-templates");
        if (refreshTemplates) {
          refreshTemplates.addEventListener("click", async () => {
            collectForm();
            templateFiles = await listTemplateFiles().catch(() => []);
            renderBody();
          });
        }
        const openTemplates = body.querySelector(".qa-open-templates");
        if (openTemplates) {
          openTemplates.addEventListener("click", () => {
            const file = draft.template.file ? "/data/templates/" + trimSlashes(draft.template.file) : "/data/templates";
            if (siyuan2.openPath) {
              siyuan2.openPath(file);
            } else {
              toast2(t2("openInFileManager", { path: file }));
            }
          });
        }
        const addBtn = body.querySelector(".qa-step-add-btn");
        if (addBtn) {
          addBtn.addEventListener("click", () => {
            collectForm();
            const select = body.querySelector(".qa-step-select");
            if (!select || !select.value) {
              return;
            }
            draft.macro = draft.macro || { steps: [] };
            draft.macro.steps.push({ actionId: select.value });
            renderBody();
          });
        }
        body.querySelectorAll(".qa-step-up").forEach((btn) => btn.addEventListener("click", () => {
          collectForm();
          const index = Number(btn.closest(".qa-step").getAttribute("data-step-index"));
          if (index > 0) {
            const steps = draft.macro.steps;
            [steps[index - 1], steps[index]] = [steps[index], steps[index - 1]];
            renderBody();
          }
        }));
        body.querySelectorAll(".qa-step-down").forEach((btn) => btn.addEventListener("click", () => {
          collectForm();
          const index = Number(btn.closest(".qa-step").getAttribute("data-step-index"));
          const steps = draft.macro.steps;
          if (index < steps.length - 1) {
            [steps[index + 1], steps[index]] = [steps[index], steps[index + 1]];
            renderBody();
          }
        }));
        body.querySelectorAll(".qa-step-del").forEach((btn) => btn.addEventListener("click", () => {
          collectForm();
          const index = Number(btn.closest(".qa-step").getAttribute("data-step-index"));
          draft.macro.steps.splice(index, 1);
          renderBody();
        }));
      };
      const collectForm = () => {
        dialog.element.querySelectorAll("[data-field]").forEach((element) => {
          const field = element.getAttribute("data-field");
          let value = element.type === "checkbox" ? element.checked : element.value;
          if (element.hasAttribute("data-bool")) {
            value = element.checked;
          }
          setByPath(draft, field, value);
        });
        const typeSelect = dialog.element.querySelector('[data-field="type"]');
        if (typeSelect) {
          draft.type = typeSelect.value;
        }
        if (draft.type === "multi") {
          const childBoxes = dialog.element.querySelectorAll("[data-child-id]");
          draft.multi = draft.multi || defaultActionMulti();
          draft.multi.children = Array.from(childBoxes).filter((box) => box.checked).map((box) => box.getAttribute("data-child-id"));
        }
        if (draft.plugin) {
          draft.plugin.vars = parsePluginVars(draft.plugin.varsText !== void 0 ? draft.plugin.varsText : serializePluginVars(draft.plugin.vars));
          delete draft.plugin.varsText;
        }
      };
      dialog = QuickAddUI2.dialogShell(opts.title || (isNew ? t2("newAction") : t2("editAction")), `<div class="qa-editor">
  <div class="qa-editor-head">
    <input class="b3-text-field qa-icon-input" data-field="icon" value="${escapeAttr(draft.icon)}" title="${escapeAttr(t2("iconHint"))}">
    <input class="b3-text-field fn__flex-1 qa-name-input" data-field="name" value="${escapeAttr(draft.name)}" placeholder="${escapeAttr(t2("actionName"))}">
    <select class="b3-select qa-type-select">${["capture", "template", "macro", "multi", "plugin"].map((type) => `<option value="${type}"${draft.type === type ? " selected" : ""}>${QuickAddUI2.typeLabel(type)}</option>`).join("")}</select>
  </div>
  <div class="qa-field qa-field--inline">
    <div class="qa-field__label">${escapeHtml2(t2("hotkey"))}</div>
    <span class="qa-field__hint">${escapeHtml2(t2("hotkeySettings"))}</span>
  </div>
  <div class="qa-field qa-field--inline">
    <div class="qa-field__label">${escapeHtml2(t2("group"))}</div>
    <input class="b3-text-field fn__flex-1" data-field="group" value="${escapeAttr(draft.group || "")}" placeholder="${escapeAttr(t2("groupHint"))}">
  </div>
  <div class="qa-editor-body"></div>
</div>`, `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button>
${isNew ? "" : `<button class="b3-button b3-button--warning qa-delete">${escapeHtml2(t2("delete"))}</button>`}
<span class="fn__flex-1"></span>
<button class="b3-button b3-button--text qa-save qa-btn-primary">${escapeHtml2(t2("save"))}</button>`, { width: "680px", height: opts.height || "76vh" });
      dialog.element.addEventListener("focusin", (event) => {
        const target = event.target;
        if (!target || !target.getAttribute) {
          return;
        }
        const field = target.getAttribute("data-field") || "";
        if ((target.tagName === "INPUT" || target.tagName === "TEXTAREA") && (field.indexOf("template.") === 0 || field.indexOf("capture.") === 0)) {
          lastFieldInput = target;
        }
      });
      dialog.element.addEventListener("mousedown", (event) => {
        if (event.target && event.target.closest && event.target.closest(".qa-var-chip")) {
          event.preventDefault();
        }
      });
      dialog.element.addEventListener("click", (event) => {
        const chip = event.target && event.target.closest ? event.target.closest(".qa-var-chip") : null;
        if (!chip) {
          return;
        }
        event.preventDefault();
        const text = chip.getAttribute("data-var") || chip.textContent || "";
        const root = dialog.element;
        const validTarget = lastFieldInput && root.contains(lastFieldInput) && (lastFieldInput.tagName === "INPUT" || lastFieldInput.tagName === "TEXTAREA");
        if (validTarget) {
          const value = String(lastFieldInput.value || "");
          const start = typeof lastFieldInput.selectionStart === "number" ? lastFieldInput.selectionStart : value.length;
          const end = typeof lastFieldInput.selectionEnd === "number" ? lastFieldInput.selectionEnd : start;
          lastFieldInput.value = value.slice(0, start) + text + value.slice(end);
          const cursor = start + text.length;
          try {
            lastFieldInput.focus();
            lastFieldInput.setSelectionRange(cursor, cursor);
          } catch (e) {
          }
          lastFieldInput.dispatchEvent(new Event("input", { bubbles: true }));
          lastFieldInput.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
        const done = () => toast2(t2("varCopied"), "info", 1800);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, () => toast2(t2("varCopyFallback", { text }), "info", 4e3));
          } else {
            toast2(t2("varCopyFallback", { text }), "info", 4e3);
          }
        } catch (e) {
          toast2(t2("varCopyFallback", { text }), "info", 4e3);
        }
      });
      renderBody();
      dialog.element.querySelector(".qa-type-select").addEventListener("change", (event) => {
        collectForm();
        draft.type = event.target.value;
        if (draft.type === "template" && !draft.template) {
          draft.template = defaultActionTemplate();
        }
        if (draft.type === "capture" && !draft.capture) {
          draft.capture = defaultActionCapture();
        }
        if (draft.type === "macro" && !draft.macro) {
          draft.macro = { steps: [] };
        }
        if (draft.type === "multi" && !draft.multi) {
          draft.multi = defaultActionMulti();
        }
        if (draft.type === "plugin" && !draft.plugin) {
          draft.plugin = defaultActionPlugin();
        }
        renderBody();
      });
      dialog.element.querySelector(".qa-save").addEventListener("click", async () => {
        collectForm();
        draft.name = String(draft.name || "").trim();
        if (!draft.name) {
          toast2(t2("actionNameRequired"), "error");
          return;
        }
        draft = normalizeAction2(draft);
        if (isNew) {
          getApp2().settings.actions.push(draft);
        } else {
          const index = getApp2().settings.actions.findIndex((item) => item.id === draft.id);
          if (index >= 0) {
            getApp2().settings.actions[index] = draft;
          } else {
            getApp2().settings.actions.push(draft);
          }
        }
        await getApp2().saveSettings();
        dialog.destroy();
        toast2(t2("saved"));
        if (opts.onSaved) {
          opts.onSaved();
        }
      });
      const deleteButton = dialog.element.querySelector(".qa-delete");
      if (deleteButton) {
        deleteButton.addEventListener("click", async () => {
          const ok = await QuickAddUI2.confirm(t2("deleteAction"), t2("deleteNamedActionPermanently", { name: draft.name }), t2("delete"));
          if (!ok) {
            return;
          }
          getApp2().settings.actions = getApp2().settings.actions.filter((item) => item.id !== draft.id);
          await getApp2().saveSettings();
          dialog.destroy();
          toast2(t2("deleted"));
          if (opts.onSaved) {
            opts.onSaved();
          }
        });
      }
      dialog.element.querySelector(".b3-button--cancel").addEventListener("click", () => dialog.destroy());
      setTimeout(() => dialog.element.querySelector(".qa-name-input")?.focus(), 30);
    };
    QuickAddUI2.openManager = function() {
      let dialog = null;
      const render = () => {
        const actions = getApp2().settings.actions;
        const external = typeof getApp2().getVisibleExternalActions === "function" ? getApp2().getVisibleExternalActions() : [];
        const rows = actions.map((action, index) => {
          const shortcut = getApp2().actionShortcut(action.id);
          return `<div class="qa-manager-row" data-id="${escapeAttr(action.id)}">
  <input class="b3-switch qa-switch" type="checkbox"${action.enabled !== false ? " checked" : ""} title="${escapeAttr(t2("toggleEnabled"))}">
  <span class="qa-item__icon">${QuickAddUI2.icon(action)}</span>
  <span class="qa-manager-name">${escapeHtml2(action.name)}</span>
  <span class="qa-item__type">${QuickAddUI2.typeLabel(action.type)}</span>
  ${shortcut ? `<span class="qa-item__hotkey">${escapeHtml2(shortcut)}</span>` : ""}
  <span class="fn__flex-1"></span>
  <button class="b3-button b3-button--text qa-up" title="${escapeAttr(t2("moveUp"))}"${index === 0 ? " disabled" : ""}>\u2191</button>
  <button class="b3-button b3-button--text qa-down" title="${escapeAttr(t2("moveDown"))}"${index === actions.length - 1 ? " disabled" : ""}>\u2193</button>
  <button class="b3-button b3-button--text qa-edit">${escapeHtml2(t2("edit"))}</button>
  <button class="b3-button b3-button--text qa-remove">${escapeHtml2(t2("delete"))}</button>
</div>`;
        }).join("");
        const externalRows = external.map((action) => `<div class="qa-manager-row qa-manager-row--external">
  <span class="qa-item__type" title="${escapeAttr(t2("externalActionReadOnly"))}">${escapeHtml2(t2("externalTag", { owner: action._ext && action._ext.owner || "" }))}</span>
  <span class="qa-item__icon">${QuickAddUI2.icon(action)}</span>
  <span class="qa-manager-name">${escapeHtml2(action.name)}</span>
  <span class="qa-item__type">${QuickAddUI2.typeLabel(action.type)}</span>
  <span class="fn__flex-1"></span>
  <span class="qa-field__hint">${escapeHtml2(t2("externalActionReadOnly"))}</span>
</div>`).join("");
        dialog.element.querySelector(".qa-manager-list").innerHTML = rows || `<div class="qa-empty">${escapeHtml2(t2("empty"))}</div>`;
        const extContainer = dialog.element.querySelector(".qa-manager-external");
        if (extContainer) {
          extContainer.innerHTML = externalRows ? `<div class="qa-manager-head" style="margin-top:12px"><span class="qa-field__label">${escapeHtml2(t2("externalActionsSection"))}</span></div>${externalRows}` : "";
        }
        dialog.element.querySelector(".qa-manager-count").textContent = t2("actionCount", { count: actions.length });
        dialog.element.querySelectorAll(".qa-manager-row").forEach((row) => {
          const id = row.getAttribute("data-id");
          const action = id && getApp2().settings.actions.find((item) => item.id === id);
          const toggle = row.querySelector(".qa-switch");
          if (!action || !toggle) {
            return;
          }
          toggle.addEventListener("change", async (event) => {
            action.enabled = event.target.checked;
            await getApp2().saveSettings();
          });
          row.querySelector(".qa-edit").addEventListener("click", () => QuickAddUI2.openEditor(action, { onSaved: render }));
          row.querySelector(".qa-remove").addEventListener("click", async () => {
            const ok = await QuickAddUI2.confirm(t2("deleteAction"), t2("deleteNamedAction", { name: action.name }), t2("delete"));
            if (ok) {
              getApp2().settings.actions = getApp2().settings.actions.filter((item) => item.id !== id);
              await getApp2().saveSettings();
              render();
            }
          });
          row.querySelector(".qa-up").addEventListener("click", async () => {
            const index = getApp2().settings.actions.findIndex((item) => item.id === id);
            if (index > 0) {
              const list = getApp2().settings.actions;
              [list[index - 1], list[index]] = [list[index], list[index - 1]];
              await getApp2().saveSettings();
              render();
            }
          });
          row.querySelector(".qa-down").addEventListener("click", async () => {
            const index = getApp2().settings.actions.findIndex((item) => item.id === id);
            const list = getApp2().settings.actions;
            if (index >= 0 && index < list.length - 1) {
              [list[index + 1], list[index]] = [list[index], list[index + 1]];
              await getApp2().saveSettings();
              render();
            }
          });
        });
      };
      dialog = QuickAddUI2.dialogShell(t2("manage"), `<div class="qa-manager">
  <div class="qa-manager-head">
    <span class="qa-manager-count"></span>
    <span class="fn__flex-1"></span>
    <button class="b3-button b3-button--outline qa-new">${escapeHtml2(t2("newAction"))}</button>
  </div>
  <div class="qa-manager-list"></div>
  <div class="qa-manager-external"></div>
</div>`, `<button class="b3-button b3-button--outline qa-import">${escapeHtml2(t2("import"))}</button>
<button class="b3-button b3-button--outline qa-export">${escapeHtml2(t2("export"))}</button>
<span class="fn__flex-1"></span>
<button class="b3-button b3-button--cancel">${escapeHtml2(t2("close"))}</button>
<button class="b3-button b3-button--text qa-run qa-btn-primary">${escapeHtml2(t2("openPicker"))}</button>`, { width: "720px", height: "70vh" });
      render();
      dialog.element.querySelector(".qa-new").addEventListener("click", () => QuickAddUI2.openEditor(null, { onSaved: render }));
      dialog.element.querySelector(".qa-run").addEventListener("click", () => {
        dialog.destroy();
        QuickAddUI2.openPanel();
      });
      dialog.element.querySelector(".b3-button--cancel").addEventListener("click", () => dialog.destroy());
      dialog.element.querySelector(".qa-export").addEventListener("click", () => {
        QuickAddUI2.openTextDialog(t2("exportActions"), JSON.stringify(getApp2().settings.actions, null, 2), t2("exportHint"), null);
      });
      dialog.element.querySelector(".qa-import").addEventListener("click", () => {
        QuickAddUI2.openTextDialog(t2("importActions"), "", t2("importHint"), async (text) => {
          const parsed = JSON.parse(text);
          if (!Array.isArray(parsed)) {
            throw new Error(t2("jsonArrayRequired"));
          }
          parsed.forEach((item) => getApp2().settings.actions.push(normalizeAction2(item)));
          await getApp2().saveSettings();
          render();
          toast2(t2("importedActions", { count: parsed.length }));
        });
      });
    };
    QuickAddUI2.openTextDialog = function(title, value, hint, onSubmit) {
      let dialog = null;
      dialog = QuickAddUI2.dialogShell(title, `<div class="qa-dialog">
  <div class="qa-hint">${escapeHtml2(hint || "")}</div>
  <textarea class="b3-text-field fn__block qa-code qa-json" rows="16" spellcheck="false">${escapeHtml2(value || "")}</textarea>
</div>`, onSubmit ? `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button><span class="fn__flex-1"></span><button class="b3-button b3-button--text qa-ok qa-btn-primary">${escapeHtml2(t2("import"))}</button>` : `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("close"))}</button>`, { width: "660px", height: "70vh" });
      dialog.element.querySelector(".b3-button--cancel").addEventListener("click", () => dialog.destroy());
      const ok = dialog.element.querySelector(".qa-ok");
      if (ok) {
        ok.addEventListener("click", async () => {
          try {
            await onSubmit(dialog.element.querySelector(".qa-json").value);
            dialog.destroy();
          } catch (e) {
            toast2(e.message || String(e), "error", 6e3);
          }
        });
      }
      const area = dialog.element.querySelector(".qa-json");
      if (area) {
        setTimeout(() => {
          area.focus();
          area.select();
        }, 30);
      }
    };
    module2.exports = {
      configureUI: configureUI2,
      QuickAddUI: QuickAddUI2,
      inlineVarHints,
      helpPanelHtml
    };
  }
});

// src/hotkeys.js
var require_hotkeys = __commonJS({
  "src/hotkeys.js"(exports2, module2) {
    function normalizeHotkey2(value) {
      const parts = String(value || "").toLowerCase().replace(/\s+/g, "").split("+").filter(Boolean);
      if (!parts.length) {
        return "";
      }
      const mods = /* @__PURE__ */ new Set();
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
    function toSiYuanHotkey2(value) {
      const parts = normalizeHotkey2(value).split("+");
      const key = parts.pop();
      const modifiers = { ctrl: "\u2303", alt: "\u2325", shift: "\u21E7", meta: "\u2318" };
      if (!key || Object.hasOwn(modifiers, key) || !parts.some((part) => part !== "shift")) {
        return "";
      }
      const specialKeys = {
        arrowleft: "\u2190",
        arrowup: "\u2191",
        arrowright: "\u2192",
        arrowdown: "\u2193",
        tab: "\u21E5",
        backspace: "\u232B",
        delete: "\u2326",
        enter: "\u21A9",
        space: "Space",
        escape: "Escape",
        home: "Home",
        end: "End",
        pageup: "PageUp",
        pagedown: "PageDown"
      };
      const nativeKey = Object.hasOwn(specialKeys, key) ? specialKeys[key] : /^(?:.|f\d{1,2})$/iu.test(key) ? key.toUpperCase() : "";
      return nativeKey ? parts.map((part) => modifiers[part]).join("") + nativeKey : "";
    }
    module2.exports = {
      normalizeHotkey: normalizeHotkey2,
      toSiYuanHotkey: toSiYuanHotkey2
    };
  }
});

// src/global-panel.js
var require_global_panel = __commonJS({
  "src/global-panel.js"(exports2, module2) {
    var { t: t2 } = require_i18n();
    var { collectInputs: collectInputs2, collectInputsFromAction: collectInputsFromAction2 } = require_vars();
    var { locationPickerSource, LOCATION_PICKER_CSS } = require_location_picker();
    var PANEL_BOUNDS_KEY = "qa.global.panel.bounds";
    var PANEL_WIDTH = 560;
    var PANEL_HEIGHT = 675;
    function desktopRemote() {
      try {
        const desktopRequire = globalThis.window && globalThis.window.require;
        return desktopRequire ? desktopRequire("@electron/remote") : null;
      } catch (e) {
        return null;
      }
    }
    function isAppWindowFocused2() {
      try {
        if (globalThis.document && typeof globalThis.document.hasFocus === "function") {
          return globalThis.document.hasFocus();
        }
      } catch (e) {
      }
      try {
        const remote = desktopRemote();
        const win = remote && remote.getCurrentWindow && remote.getCurrentWindow();
        if (win && typeof win.isFocused === "function") {
          return !!win.isFocused();
        }
      } catch (e) {
      }
      return false;
    }
    function collectThemeVars() {
      const vars = {};
      try {
        const styles = globalThis.getComputedStyle(globalThis.document.documentElement);
        for (let i = 0; i < styles.length; i++) {
          const name = styles[i];
          if (name && name.indexOf("--b3-") === 0) {
            vars[name] = styles.getPropertyValue(name).trim();
          }
        }
      } catch (e) {
      }
      return vars;
    }
    function readPanelBounds() {
      try {
        if (!globalThis.localStorage) return null;
        const raw = globalThis.localStorage.getItem(PANEL_BOUNDS_KEY);
        if (!raw) return null;
        const value = JSON.parse(raw);
        if (!value || !["x", "y", "width", "height"].every((key) => Number.isFinite(value[key]))) {
          return null;
        }
        if (value.width < 320 || value.height < 260) return null;
        return value;
      } catch (e) {
        return null;
      }
    }
    function savePanelBounds(bounds) {
      try {
        if (!globalThis.localStorage || !bounds) return;
        if (!["x", "y", "width", "height"].every((key) => Number.isFinite(bounds[key]))) return;
        globalThis.localStorage.setItem(PANEL_BOUNDS_KEY, JSON.stringify({
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height
        }));
      } catch (e) {
      }
    }
    function panelHtml(actions, mainWindowId, theme) {
      const data = JSON.stringify(actions).replace(/</g, "\\u003c");
      const themeData = JSON.stringify(theme || {}).replace(/</g, "\\u003c");
      const labels = JSON.stringify({
        run: t2("run"),
        cancel: t2("cancel"),
        back: t2("back"),
        next: t2("next"),
        selectedLocation: t2("selectedLocation"),
        running: t2("globalPanelRunning"),
        failed: t2("globalPanelFailed"),
        loadingPaths: t2("loadingPaths"),
        notebook: t2("notebook"),
        defaultLocation: t2("defaultLocation"),
        locationPlaceholder: t2("locationPlaceholder"),
        locationHint: t2("locationHint"),
        noMatchingPaths: t2("noMatchingPaths"),
        existingPath: t2("existingPath"),
        createPath: t2("createPath"),
        createWithEnter: t2("createWithEnter"),
        invalidPath: t2("invalidPath"),
        upOneLevel: t2("upOneLevel"),
        expandAll: t2("expandAll"),
        collapseAll: t2("collapseAll"),
        expandFolder: t2("expandFolder"),
        collapseFolder: t2("collapseFolder"),
        selectedLabel: t2("selectedLabel"),
        inputPlaceholder: t2("inputPlaceholder", { label: "__QA_LABEL__" })
      }).replace(/</g, "\\u003c");
      return `<!doctype html><meta charset="utf-8"><style>
    *{box-sizing:border-box}[hidden]{display:none!important}
    html,body{height:100%}
    body{margin:0;padding:10px 12px;display:flex;flex-direction:column;gap:6px;overflow:hidden;background:var(--b3-theme-background,#fff);color:var(--b3-theme-on-background,#333);font:14px sans-serif}
    .qa-search{flex:0 0 auto;width:100%;height:38px;padding:0 11px;border:1px solid var(--b3-border-color,#ddd);border-radius:6px;background:transparent;color:inherit;font:inherit;outline:none}
    .qa-search:focus{border-color:var(--b3-theme-primary,#2674b8)}
    .qa-list{list-style:none;margin:0;padding:0;flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:2px}
    .qa-list li{padding:9px 11px;border-radius:6px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .qa-list li.active{background:var(--b3-list-hover,rgba(127,127,127,.14))}
    .qa-form{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
    .qa-form-title{flex:0 0 auto;margin:0;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .qa-loc-summary{flex:0 0 auto;font-size:12px;opacity:.78;padding:4px 8px;border-radius:5px;background:rgba(127,127,127,.1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .qa-field{flex:0 0 auto;display:flex;flex-direction:column;gap:4px;min-height:0}
    .qa-field.is-grow{flex:1;min-height:0}
    .qa-field-label{font-size:12px;font-weight:600;opacity:.72}
    .qa-field input{width:100%;height:36px;padding:0 10px;border:1px solid var(--b3-border-color,#ddd);border-radius:6px;background:transparent;color:inherit;font:inherit;outline:none}
    .qa-field input:focus{border-color:var(--b3-theme-primary,#2674b8)}
    .qa-actions{flex:0 0 auto;display:flex;gap:8px;justify-content:flex-end;margin-top:2px}
    .qa-actions button{height:34px;padding:0 14px;border:1px solid var(--b3-border-color,#ddd);border-radius:6px;background:transparent;color:inherit;font:inherit;cursor:pointer}
    .qa-actions button[data-qa-next],.qa-actions button[data-qa-run]{background:var(--b3-theme-primary,#2674b8);border-color:var(--b3-theme-primary,#2674b8);color:#fff}
    .qa-actions button:disabled{opacity:.5;cursor:default}
    .qa-status{flex:0 0 auto;min-height:18px;font-size:12px;color:#d04a4a}
    ${LOCATION_PICKER_CSS}
    </style><input class="qa-search" autofocus placeholder="${t2("searchActions").replace(/"/g, "&quot;")}"><div class="qa-form" hidden></div><ul class="qa-list"></ul><div class="qa-status"></div><script>
    const createLocationPicker=${locationPickerSource()};
    (()=>{
    const actions=${data}, labels=${labels}, theme=${themeData}, mainId=${mainWindowId};
    for(const key of Object.keys(theme))document.documentElement.style.setProperty(key,theme[key]);
    const input=document.querySelector('.qa-search'), list=document.querySelector('.qa-list'), form=document.querySelector('.qa-form'), status=document.querySelector('.qa-status');
    const req=window.require; const electron=req&&req('electron'); const ipc=electron&&electron.ipcRenderer; const remote=req&&req('@electron'+'/remote');
    let shown=actions, index=0, busy=false, active=null, picker=null, step='list', draft=null;
    let keyboardNav=true, pointerX=-1, pointerY=-1;
    const pointerReadyAt=Date.now()+250;
    let locationSeq=0, pendingLocation=null;
    const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const currentWin=()=>remote.getCurrentWindow();
    const mainWindow=()=>{try{return remote.BrowserWindow.getAllWindows().find(item=>item.id===mainId)||null}catch(e){return null}};
    const sendRun=(actionId,vars,location)=>{try{const win=mainWindow(); if(!win)return false; win.webContents.send('qa-global-run',{actionId:String(actionId),winId:currentWin().id,vars:vars||{},location:location||null}); return true;}catch(e){return false;}};
    const requestLocation=(actionId,notebook,vars)=>{try{const win=mainWindow(); if(!win)return 0; const requestId=++locationSeq; win.webContents.send('qa-global-location',{actionId:String(actionId),winId:currentWin().id,notebook:String(notebook||''),vars:vars||{},requestId:requestId}); return requestId;}catch(e){return 0;}};
    const close=()=>{try{window.close()}catch(e){}try{const win=remote&&currentWin();if(win&&!win.isDestroyed())win.destroy()}catch(e){}};
    const showStatus=text=>{status.textContent=text||''};
    const render=()=>{list.innerHTML=shown.map((action,i)=>'<li class="'+(i===index?'active':'')+'" data-index="'+i+'" data-id="'+esc(action.id)+'">'+esc(action.name)+'</li>').join('');};
    const highlightRow=nextIndex=>{index=nextIndex; Array.prototype.forEach.call(list.children,el=>{el.className=Number(el.dataset.index)===index?'active':'';});};
    list.addEventListener('mouseover',event=>{const item=event.target&&event.target.closest?event.target.closest('li'):null; if(!item)return; const clientX=event.clientX||0, clientY=event.clientY||0; const moved=pointerX>=0&&(Math.abs(clientX-pointerX)>3||Math.abs(clientY-pointerY)>3); if(!moved&&(keyboardNav||Date.now()<pointerReadyAt))return; pointerX=clientX; pointerY=clientY; keyboardNav=false; const i=Number(item.dataset.index); if(i>=0&&i<shown.length){highlightRow(i);}});
    window.addEventListener('mousemove',event=>{const x=event.clientX||0, y=event.clientY||0; if(pointerX>=0&&(Math.abs(x-pointerX)>3||Math.abs(y-pointerY)>3)){keyboardNav=false;} pointerX=x; pointerY=y;},true);
    const setBusy=value=>{busy=value; input.disabled=value; list.style.pointerEvents=value?'none':''; form.querySelectorAll('input,button').forEach(el=>{el.disabled=value}); if(picker)picker.setDisabled(value);};
    const releaseForm=()=>{if(picker&&picker.destroy)picker.destroy(); picker=null; if(pendingLocation){const p=pendingLocation; pendingLocation=null; try{p.reject(new Error(''));}catch(e){}}};
    const backToList=()=>{step='list'; releaseForm(); busy=false; input.disabled=false; list.style.pointerEvents=''; active=null; draft=null; form.hidden=true; form.innerHTML=''; input.hidden=false; list.hidden=false; showStatus(''); input.focus(); render();};
    const placeholderFor=label=>labels.inputPlaceholder.split('__QA_LABEL__').join(label);
    const fieldsHtml=fields=>fields.map((item,i)=>'<div class="qa-field"><label class="qa-field-label" for="qa-input-'+i+'">'+esc(item.label)+'</label><input id="qa-input-'+i+'" data-key="'+esc(item.key)+'" autocomplete="off" spellcheck="false" placeholder="'+esc(placeholderFor(item.label))+'"></div>').join('');
    const readVars=()=>{const vars={}; form.querySelectorAll('input[data-key]').forEach(el=>{vars[el.dataset.key]=el.value;}); return vars;};
    const fillVars=vars=>{if(!vars)return; form.querySelectorAll('input[data-key]').forEach(el=>{if(Object.prototype.hasOwnProperty.call(vars,el.dataset.key))el.value=vars[el.dataset.key];});};
    const focusFirstField=()=>{const first=form.querySelector('input[data-key]'); if(first){first.focus();}else if(picker){picker.focus();}else{input.focus();}};
    const notebookLabel=id=>{const n=picker&&picker.getNotebookName?picker.getNotebookName():''; return n||id||'';};
    const backToLocationStep=()=>{draft.inputVars=Object.assign({},draft.inputVars,readVars()); showLocationStep(true);};

    // \u7B2C 1 \u6B65\uFF1A\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E\uFF08\u4E0E\u4E3B\u9762\u677F\u4E00\u81F4\uFF1A\u5148\u9009\u4F4D\u7F6E\uFF0C\u518D\u586B\u6807\u9898\u7B49\u53D8\u91CF\uFF09
    const showLocationStep=restore=>{step='transition'; releaseForm(); step='location'; input.hidden=true; list.hidden=true; form.hidden=false; showStatus('');
      const folderInputs=active.locationInputs||[];
      form.innerHTML='<div class="qa-field is-grow" style="display:flex;flex-direction:column"><div class="qa-lp-host" style="display:flex;flex-direction:column;flex:1;min-height:0;width:100%"></div></div>'+fieldsHtml(folderInputs)+'<div class="qa-actions"><button type="button" data-qa-cancel>'+esc(labels.cancel)+'</button><button type="button" data-qa-next>'+esc(labels.next)+'</button></div>';
      form.querySelector('[data-qa-cancel]').onclick=backToList;
      form.querySelector('[data-qa-next]').onmousedown=e=>{e.preventDefault();};
      form.querySelector('[data-qa-next]').onclick=confirmLocationStep;
      if(restore)fillVars(draft.folderVars);
      let savedFolder=restore&&draft.location?draft.location.folder:null;
      const nextBtn=form.querySelector('[data-qa-next]');
      nextBtn.disabled=true;
      const loadPaths=nb=>new Promise((resolve,reject)=>{
        const reqId=requestLocation(active.id,nb,{});
        if(!reqId){reject(new Error(labels.failed)); return;}
        if(pendingLocation){const old=pendingLocation; pendingLocation=null; try{old.reject(new Error(''));}catch(e){}}
        pendingLocation={requestId:reqId,resolve:resolve,reject:reject};
      });
      picker=createLocationPicker(form.querySelector('.qa-lp-host'),{labels:labels,notebooks:[],notebook:(restore&&draft.location&&draft.location.notebook)||active.location.notebook||'',basePath:'/',paths:[],showNotebook:true,
        loadPaths:loadPaths,
        onLoaded:()=>{if(step!=='location'||!picker)return; nextBtn.disabled=false; if(savedFolder!==null){picker.setValue(savedFolder); savedFolder=null;} picker.focus();},
        onError:err=>{if(step!=='location')return; nextBtn.disabled=false; if(err&&err.message)showStatus(err.message);},
        onEnter:()=>confirmLocationStep()});
      busy=false;
    };
    const confirmLocationStep=()=>{if(busy||!active||step!=='location')return; if(picker&&!picker.isReady())return;
      draft.location=picker?picker.getValue():null;
      draft.folderVars=Object.assign({},draft.folderVars,readVars());
      const loc=draft.location; if(loc)loc.notebookName=notebookLabel(loc.notebook);
      const rest=actionRestInputs();
      if(!rest.length){submitRun(mergedVars()); return;}
      showInputsStep();
    };
    const actionRestInputs=()=>{const folderSet={}; (active.locationInputs||[]).forEach(item=>{folderSet[item.key]=true;}); return (active.inputs||[]).filter(item=>!folderSet[item.key]);};
    const mergedVars=()=>Object.assign({},draft?draft.folderVars:{},draft?draft.inputVars:{});

    // \u7B2C 2 \u6B65\uFF1A\u586B\u5199\u6807\u9898\u7B49\u5185\u5BB9\uFF08\u53EF\u300C\u4E0A\u4E00\u6B65\u300D\u8FD4\u56DE\u7B2C 1 \u6B65\u6539\u8DEF\u5F84\uFF0C\u5DF2\u586B\u5185\u5BB9\u4FDD\u7559\uFF09
    const showInputsStep=()=>{step='inputs'; releaseForm(); input.hidden=true; list.hidden=true; form.hidden=false; showStatus('');
      const rest=actionRestInputs();
      const loc=draft&&draft.location;
      const locText=loc?(labels.selectedLocation+': '+(loc.notebookName?loc.notebookName+' ':'')+loc.folder):'';
      form.innerHTML=(loc?'<div class="qa-loc-summary" title="'+esc(locText)+'">'+esc(locText)+'</div>':'')+fieldsHtml(rest)+'<div class="qa-actions">'+(active.location?'<button type="button" data-qa-back>'+esc(labels.back)+'</button>':'')+'<button type="button" data-qa-cancel>'+esc(labels.cancel)+'</button><button type="button" data-qa-run>'+esc(labels.run)+'</button></div>';
      form.querySelector('[data-qa-cancel]').onclick=backToList;
      const backBtn=form.querySelector('[data-qa-back]'); if(backBtn)backBtn.onclick=backToLocationStep;
      form.querySelector('[data-qa-run]').onclick=()=>{if(busy||!active)return; draft.inputVars=Object.assign({},draft.inputVars,readVars()); submitRun(mergedVars());};
      setBusy(false); fillVars(draft.inputVars); focusFirstField();
    };
    const submitForm=()=>{if(step==='location')confirmLocationStep(); else if(step==='inputs'){const btn=form.querySelector('[data-qa-run]'); if(btn)btn.click();}};
    const submitRun=vars=>{if(busy||!active)return; setBusy(true); showStatus(labels.running); if(!sendRun(active.id,vars,draft?draft.location:null)){setBusy(false); showStatus(labels.failed);}};
    const showForm=action=>{active=action; draft={location:null,folderVars:{},inputVars:{}}; releaseForm();
      if(action.location){showLocationStep(false); return;}
      step='inputs'; input.hidden=true; list.hidden=true; form.hidden=false; showStatus('');
      form.innerHTML='<div class="qa-form-title">'+esc(action.name)+'</div>'+fieldsHtml(action.inputs||[])+'<div class="qa-actions"><button type="button" data-qa-cancel>'+esc(labels.cancel)+'</button><button type="button" data-qa-run>'+esc(labels.run)+'</button></div>';
      form.querySelector('[data-qa-cancel]').onclick=backToList;
      form.querySelector('[data-qa-run]').onclick=()=>submitRun(readVars());
      setBusy(false); focusFirstField();
    };
    const run=()=>{if(busy||!shown[index])return; const action=shown[index]; if((action.inputs&&action.inputs.length)||action.location){showForm(action);return;} setBusy(true); showStatus(labels.running); if(!sendRun(action.id,{},null)){setBusy(false); showStatus(labels.failed);}};
    input.oninput=()=>{const q=input.value.toLowerCase(); shown=actions.filter(action=>action.name.toLowerCase().includes(q)); index=0; render();};
    const keydown=event=>{if(event.isComposing||event.keyCode===229)return;
      if(!form.hidden){
        if(event.key==='Escape'){event.preventDefault();event.stopPropagation(); if(step==='inputs'&&active&&active.location){backToLocationStep();} else{backToList();} return;}
        if(event.key==='Enter'&&!event.repeat&&event.target&&event.target.tagName==='INPUT'&&!event.target.classList.contains('qa-lp-input')){event.preventDefault();event.stopPropagation(); submitForm();}
        return;}
      let handled=true;if(event.key==='ArrowDown'){keyboardNav=true;if(shown.length)highlightRow(Math.min(index+1,shown.length-1));}else if(event.key==='ArrowUp'){keyboardNav=true;if(shown.length)highlightRow(Math.max(index-1,0));}else if(event.key==='Enter'){if(!event.repeat)run();}else if(event.key==='Escape'){close();}else handled=false;if(handled){event.preventDefault();event.stopPropagation();}};
    window.addEventListener('keydown',keydown,true);
    list.onclick=event=>{const item=event.target.closest('li');if(!item||busy)return; const i=Number(item.dataset.index); if(i>=0&&i<shown.length){index=i;} run();};
    if(ipc){ipc.on('qa-global-location-result',(_event,data)=>{if(!data||Number(data.winId)!==currentWin().id)return; if(!pendingLocation||data.requestId!==pendingLocation.requestId)return; const pending=pendingLocation; pendingLocation=null; if(data.ok){pending.resolve({notebook:data.notebook,basePath:data.basePath,paths:data.paths,notebooks:data.notebooks});}else{pending.reject(new Error(data.msg||labels.failed));}});}
    if(ipc){ipc.on('qa-global-result',(_event,result)=>{if(!result||Number(result.winId)!==currentWin().id)return;if(result.ok){close();return;}setBusy(false);showStatus(result.msg||labels.failed);focusFirstField();});}
    render();})();
    <\/script>`;
    }
    function openGlobalPanel2(getActions, onUnavailable) {
      const remote = desktopRemote();
      if (!remote || !remote.BrowserWindow) {
        if (onUnavailable) onUnavailable();
        return null;
      }
      const current = remote.getCurrentWindow();
      const enabled = (getActions() || []).filter((action) => action.enabled !== false);
      const actions = enabled.map((action) => {
        const template = action.type === "template" ? action.template || {} : null;
        let location = null;
        let locationInputs = [];
        if (template) {
          const where = template.location || "notebook";
          if (where === "runtime" || where === "notebook" && template.chooseFolder) {
            location = { notebook: template.notebook || "", folder: template.folder || "/" };
            locationInputs = collectInputs2(template.folder || "", []);
          }
        }
        return {
          id: action.id,
          name: action.name,
          inputs: collectInputsFromAction2(action, [], [], enabled),
          location,
          locationInputs
        };
      });
      const theme = collectThemeVars();
      const options = {
        width: PANEL_WIDTH,
        height: PANEL_HEIGHT,
        frame: false,
        resizable: true,
        minWidth: 360,
        minHeight: 380,
        fullscreenable: false,
        maximizable: false,
        alwaysOnTop: true,
        skipTaskbar: true,
        show: false,
        backgroundColor: theme["--b3-theme-surface"] || "#ffffff",
        webPreferences: { nodeIntegration: true, contextIsolation: false }
      };
      const savedBounds = readPanelBounds();
      if (savedBounds) {
        options.x = savedBounds.x;
        options.y = savedBounds.y;
        options.width = Math.max(options.minWidth, savedBounds.width);
        options.height = Math.max(options.minHeight, savedBounds.height);
        try {
          if (remote.screen && typeof remote.screen.getDisplayMatching === "function") {
            const area = remote.screen.getDisplayMatching(savedBounds).workArea;
            options.width = Math.min(options.width, area.width);
            options.height = Math.min(options.height, area.height);
            options.x = Math.min(Math.max(savedBounds.x, area.x), area.x + area.width - options.width);
            options.y = Math.min(Math.max(savedBounds.y, area.y), area.y + area.height - options.height);
          }
        } catch (e) {
        }
      }
      const win = new remote.BrowserWindow(options);
      try {
        const remoteModule = "@electron/remote/main";
        const remoteMain = remote.require && remote.require(remoteModule);
        if (remoteMain && typeof remoteMain.enable === "function") {
          remoteMain.enable(win.webContents);
        }
      } catch (e) {
        console.warn("[quickadd] global panel remote unavailable", e);
      }
      let revealed = false;
      const reveal = () => {
        try {
          if (revealed || win.isDestroyed()) return;
          revealed = true;
          win.show();
          win.focus();
        } catch (e) {
        }
      };
      win.once("ready-to-show", reveal);
      setTimeout(reveal, 250);
      const openedAt = Date.now();
      let blurTimer = null;
      win.on("blur", () => {
        if (blurTimer) clearTimeout(blurTimer);
        blurTimer = setTimeout(() => {
          blurTimer = null;
          try {
            if (win.isDestroyed() || Date.now() - openedAt < 400) return;
            const active = win.webContents && win.webContents.executeJavaScript ? win.webContents.executeJavaScript("(()=>{const el=document.activeElement;const tag=el&&el.tagName?el.tagName:'';const menu=Number(window.__qaNativeMenu||0);return {tag:tag,menu:menu};})()") : Promise.resolve({ tag: "", menu: 0 });
            Promise.resolve(active).then((tag) => {
              const value = tag || {};
              if (String(value.tag || "").toUpperCase() === "SELECT") return;
              if (Date.now() - Number(value.menu || 0) < 900) return;
              if (!win.isDestroyed()) win.close();
            }).catch(() => {
              if (!win.isDestroyed()) win.close();
            });
          } catch (e) {
          }
        }, 120);
      });
      let saveTimer = null;
      const remember = () => {
        if (win.isDestroyed()) return;
        savePanelBounds(win.getBounds());
      };
      win.on("move", () => {
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(remember, 800);
      });
      win.on("resize", () => {
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(remember, 800);
      });
      win.on("close", () => {
        if (saveTimer) clearTimeout(saveTimer);
        remember();
      });
      win.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(panelHtml(actions, current.id, theme)));
      return win;
    }
    module2.exports = { openGlobalPanel: openGlobalPanel2, isAppWindowFocused: isAppWindowFocused2, panelHtml };
  }
});

// src/index.js
var siyuan = require("siyuan");
var { configureHost } = require_host();
configureHost(siyuan);
var { Plugin, Setting } = siyuan;
var DATA_FILE = "settings.json";
var { configureI18n, t } = require_i18n();
var diagnostics = require_window_diagnostics();
var {
  escapeHtml,
  toast,
  formatDate,
  sanitizeTitle,
  joinHPath
} = require_utils();
var {
  configureVars,
  collectInputs,
  collectInputsFromAction,
  renderVars,
  renderGoLite,
  goLayoutToJs,
  stripIalIds
} = require_vars();
var {
  configureContext,
  buildContext,
  resolveTargetDoc
} = require_context();
var {
  configureActions,
  runActionInternal,
  runActionWithContext,
  executeMultiSelection,
  executeCapture,
  executeTemplate,
  executeMacro,
  runAction,
  rememberActionDocument,
  normalizeTags,
  prepareTemplateFolderChoice,
  resolveTemplateLocation,
  runActionByIdForGlobal,
  findActionById,
  listAllActions,
  executePluginAction,
  openDocumentWindow,
  runActionWithOpenPreference,
  runActionDetailed
} = require_actions();
var {
  configureUI,
  QuickAddUI
} = require_ui();
var {
  defaultSettings,
  normalizeSettings,
  normalizeAction
} = require_settings();
var {
  createDoc,
  displayNotebookPath,
  resolveFolderChoicePath,
  listDocPathsUnder,
  listNotebooks
} = require_api();
var {
  normalizeHotkey,
  toSiYuanHotkey
} = require_hotkeys();
var App = null;
var getApp = () => App;
configureVars({
  resolveStepAction: require_actions().resolveStepAction,
  getActions: () => App ? listAllActions(App) : []
});
configureContext({ ui: QuickAddUI });
configureActions({ getApp, ui: QuickAddUI });
configureUI({ getApp });
var runActionById = require_actions().runActionById;
var typeBodyHtml = QuickAddUI.typeBodyHtml;
var { openGlobalPanel, isAppWindowFocused } = require_global_panel();
function isDetachedDocumentWindow() {
  try {
    const loc = globalThis.window && globalThis.window.location;
    if (!loc) return false;
    if (typeof loc.pathname === "string" && loc.pathname.endsWith("/window.html")) return true;
    const doc = globalThis.document;
    return !!(doc && typeof doc.getElementById === "function" && doc.body && doc.body.classList && doc.body.classList.contains("body--window") && !doc.getElementById("toolbar"));
  } catch (e) {
    return false;
  }
}
var QuickAddPlugin = class extends Plugin {
  constructor(options) {
    super(options);
    this.settings = defaultSettings();
    this._commands = /* @__PURE__ */ new Map();
    this.externalActions = /* @__PURE__ */ new Map();
    this.externalOwners = /* @__PURE__ */ new Map();
    this._actionChangeListeners = /* @__PURE__ */ new Set();
    this.apiVersion = 1;
  }
  async onload() {
    App = this;
    this.attachShortcutRestore();
    configureI18n(this.i18n, globalThis.window?.siyuan?.config?.lang);
    const saved = await this.loadData(DATA_FILE);
    this.settings = normalizeSettings(saved);
    if (!saved) {
      await this.saveData(DATA_FILE, this.settings);
    }
    if (isDetachedDocumentWindow()) {
      console.log("[quickadd] loaded in detached window (minimal mode)", this.settings.actions.length, "actions");
      return;
    }
    this.setupTopBar();
    this.setupSetting();
    this.registerShortcut({
      langKey: "quickadd-open",
      langText: t("openPanel"),
      callback: () => QuickAddUI.openPanel()
    }, "ctrl+alt+q");
    this.registerShortcut({
      langKey: "quickadd-settings",
      langText: t("openSettings"),
      callback: () => this.openSetting()
    }, "");
    this.setupGlobalPanel();
    this.refreshCommands();
    this.refreshSlash();
    this.startShortcutRestore();
    console.log("[quickadd] loaded", this.settings.actions.length, "actions");
  }
  onunload() {
    diagnostics.stopDiagnostics();
    this.teardownGlobalPanel();
    this.detachShortcutRestore();
    if (this._shortcutTimer && globalThis.window?.clearInterval) {
      globalThis.window.clearInterval(this._shortcutTimer);
    }
    this._shortcutTimer = null;
    try {
      this.removeTopBar("quickadd");
    } catch (e) {
    }
    try {
      this.setting?.close();
    } catch (e) {
    }
    this.protyleSlash = [];
    this.externalActions.clear();
    this.externalOwners.clear();
    this._actionChangeListeners.clear();
    App = null;
  }
  setupGlobalPanel() {
    this._globalPanel = null;
    const desktopRequire = globalThis.window && globalThis.window.require;
    try {
      const electron = desktopRequire && desktopRequire("electron");
      const ipcRenderer = electron && electron.ipcRenderer;
      if (ipcRenderer) {
        this._globalPanelRunIpc = (_event, message) => {
          if (!message || !message.actionId) return;
          void this.runGlobalAction(
            String(message.actionId),
            Number(message.winId) || 0,
            message.vars && typeof message.vars === "object" ? message.vars : {},
            message.location && typeof message.location === "object" ? message.location : null
          );
        };
        ipcRenderer.on("qa-global-run", this._globalPanelRunIpc);
        this._globalPanelLocationIpc = (_event, message) => {
          if (!message || !message.actionId) return;
          void this.replyGlobalLocation(message);
        };
        ipcRenderer.on("qa-global-location", this._globalPanelLocationIpc);
        this._globalPanelIpcRenderer = ipcRenderer;
      }
    } catch (e) {
      console.warn("[quickadd] global panel unavailable", e);
    }
    this.registerShortcut({
      langKey: "quickadd-global-panel",
      langText: t("openGlobalPanel"),
      hotkey: "",
      globalCallback: () => {
        if (isAppWindowFocused()) {
          void QuickAddUI.openPanel();
          return;
        }
        if (this._globalPanel && !this._globalPanel.isDestroyed()) {
          if (this._globalPanel.isMinimized()) {
            this._globalPanel.restore();
          }
          this._globalPanel.show();
          this._globalPanel.focus();
          return;
        }
        const panel = openGlobalPanel(
          () => listAllActions(this),
          () => QuickAddUI.openPanel()
        );
        this._globalPanel = panel;
        if (panel) {
          const panelId = panel.id;
          panel.once("closed", () => {
            try {
              if (this._globalPanel && this._globalPanel.id === panelId) {
                this._globalPanel = null;
              }
            } catch (e) {
              this._globalPanel = null;
            }
          });
        }
      }
    }, "");
  }
  teardownGlobalPanel() {
    if (this._globalPanelIpcRenderer && this._globalPanelRunIpc) {
      this._globalPanelIpcRenderer.removeListener("qa-global-run", this._globalPanelRunIpc);
    }
    if (this._globalPanelIpcRenderer && this._globalPanelLocationIpc) {
      this._globalPanelIpcRenderer.removeListener("qa-global-location", this._globalPanelLocationIpc);
    }
    this._globalPanelIpcRenderer = null;
    this._globalPanelRunIpc = null;
    this._globalPanelLocationIpc = null;
    try {
      if (this._globalPanel && !this._globalPanel.isDestroyed()) this._globalPanel.close();
    } catch (e) {
    }
    this._globalPanel = null;
  }
  sendToPanel(panelId, channel, payload) {
    if (!panelId) return;
    try {
      const desktopRequire = globalThis.window && globalThis.window.require;
      const remote = desktopRequire && desktopRequire("@electron/remote");
      if (!remote || !remote.BrowserWindow) return;
      const panel = remote.BrowserWindow.getAllWindows().find((item) => item.id === panelId);
      if (panel && !panel.isDestroyed()) {
        panel.webContents.send(channel, Object.assign({}, payload || {}, { winId: panelId }));
      }
    } catch (e) {
      console.warn("[quickadd] global panel message unavailable", e);
    }
  }
  replyGlobalResult(panelId, result) {
    this.sendToPanel(panelId, "qa-global-result", result);
  }
  async replyGlobalLocation(message) {
    const panelId = Number(message.winId) || 0;
    const requestId = message.requestId;
    try {
      const action = findActionById(String(message.actionId));
      if (!action) throw new Error(t("missingAction"));
      const notebooks = await listNotebooks();
      if (!notebooks.length) throw new Error(t("noNotebooks"));
      const wanted = String(message.notebook || action.template && action.template.notebook || "");
      const notebook = notebooks.find((item) => item.id === wanted) || notebooks[0];
      const template = action.template || {};
      const basePath = template.folder ? renderVars(template.folder, { vars: message.vars || {} }) || "/" : "/";
      const paths = await listDocPathsUnder(notebook.id, "/").catch(() => ["/"]);
      this.sendToPanel(panelId, "qa-global-location-result", {
        requestId,
        ok: true,
        notebooks: notebooks.map((item) => ({ id: item.id, name: item.name })),
        notebook: notebook.id,
        basePath,
        paths
      });
    } catch (e) {
      this.sendToPanel(panelId, "qa-global-location-result", {
        requestId,
        ok: false,
        msg: e && e.message || String(e)
      });
    }
  }
  async resolveGlobalLocation(location) {
    if (!location || !location.notebook) return null;
    const notebooks = await listNotebooks();
    const notebook = notebooks.find((item) => item.id === location.notebook);
    if (!notebook) throw new Error(t("noNotebooks"));
    const folder = resolveFolderChoicePath("/", String(location.folder || "/"), notebook.name);
    return { notebook: notebook.id, folder };
  }
  async runGlobalAction(actionId, panelId, vars, location) {
    const timing = diagnostics.beginTiming(this.settings, "global");
    let result;
    try {
      const choice = await this.resolveGlobalLocation(location);
      result = await runActionByIdForGlobal(actionId, vars, choice);
    } catch (e) {
      result = { ok: false, msg: e && e.message || String(e) };
    }
    if (result.ok && result.docId) {
      openDocumentWindow(result.docId, timing);
    }
    this.replyGlobalResult(panelId, result);
  }
  attachShortcutRestore() {
    this._shortcutWsHandler = (event) => {
      const message = event && event.detail;
      if (!message || message.cmd !== "setConf") {
        return;
      }
      setTimeout(() => this.restoreShortcuts(), 0);
    };
    if (this.eventBus && typeof this.eventBus.on === "function") {
      this.eventBus.on("ws-main", this._shortcutWsHandler);
    }
  }
  detachShortcutRestore() {
    if (this._shortcutWsHandler && this.eventBus && typeof this.eventBus.off === "function") {
      this.eventBus.off("ws-main", this._shortcutWsHandler);
    }
    this._shortcutWsHandler = null;
  }
  startShortcutRestore() {
    this.restoreShortcuts();
    if (globalThis.window?.setInterval) {
      this._shortcutTimer = globalThis.window.setInterval(() => this.restoreShortcuts(), 500);
    }
  }
  restoreShortcuts() {
    const keymap = globalThis.window?.siyuan?.config?.keymap;
    if (!keymap || !Array.isArray(this.commands)) {
      return;
    }
    keymap.plugin = keymap.plugin || {};
    keymap.plugin[this.name] = keymap.plugin[this.name] || {};
    const pluginKeymap = keymap.plugin[this.name];
    this.commands.forEach((command) => {
      let entry = pluginKeymap[command.langKey];
      if (!entry || typeof entry.default !== "string" || typeof entry.custom !== "string") {
        entry = { default: command.hotkey || "", custom: command.hotkey || "" };
        pluginKeymap[command.langKey] = entry;
      }
      command.customHotkey = entry.custom || "";
    });
  }
  onLayoutReady() {
    this.restoreShortcuts();
  }
  async saveSettings() {
    this.settings = normalizeSettings(this.settings);
    await this.saveData(DATA_FILE, this.settings);
    this.refreshCommands();
    this._emitActionsChanged();
  }
  markRecent(id) {
    this.settings.recent = this.settings.recent || {};
    this.settings.recent[id] = Date.now();
    const entries = Object.entries(this.settings.recent).sort((a, b) => b[1] - a[1]).slice(0, 30);
    this.settings.recent = Object.fromEntries(entries);
    void this.saveData(DATA_FILE, this.settings);
  }
  setupTopBar() {
    if (!this.settings.showTopBar) {
      return;
    }
    this.addTopBar({
      id: "quickadd",
      title: "QuickAdd",
      icon: `<svg viewBox="0 0 32 32" width="16" height="16"><path fill="currentColor" d="M18.9 2 5.4 19.1h7.2L11 30l13.6-17.6h-7.3L18.9 2z"/></svg>`,
      callback: () => QuickAddUI.openPanel(),
      contextMenu: (menu) => {
        menu.addItem({ icon: "iconSettings", label: t("openSettings"), click: () => this.openSetting() });
        menu.addItem({ icon: "iconList", label: t("manage"), click: () => QuickAddUI.openManager() });
        menu.addItem({ icon: "iconAdd", label: t("newAction"), click: () => QuickAddUI.openEditor(null) });
      }
    });
  }
  refreshCommands() {
    const alive = /* @__PURE__ */ new Set();
    this.settings.actions.forEach((action) => {
      alive.add(action.id);
      let command = this._commands.get(action.id);
      if (!command) {
        const id2 = action.id;
        command = {
          langKey: "qa-" + id2,
          langText: t("runAction", { name: action.name }),
          callback: () => runActionById(id2)
        };
        this.registerShortcut(command, action.hotkey);
        this._commands.set(action.id, command);
      }
      const id = action.id;
      command.langText = t("runAction", { name: action.name });
      command.enabled = () => {
        const current = findActionById(id);
        return !!current && current.enabled !== false;
      };
    });
    this._commands.forEach((command, id) => {
      if (!alive.has(id)) {
        command.enabled = () => false;
      }
    });
  }
  refreshSlash() {
    if (!this.settings.showSlash) {
      this.protyleSlash = [];
      return;
    }
    const panelEntry = {
      id: "qa-open-panel",
      filter: ["qa", "quickadd", "\u5FEB\u901F\u6DFB\u52A0", "\u9762\u677F"],
      html: `<div class="b3-list-item__first"><span class="qa-emoji">\u26A1</span><span class="b3-list-item__text">${escapeHtml(t("panel"))}</span><span class="b3-list-item__meta">QuickAdd</span></div>`,
      callback: () => {
        void QuickAddUI.openPanel();
      }
    };
    this.protyleSlash = [panelEntry].concat(listAllActions(this).filter((action) => action.enabled !== false).map((action) => ({
      id: "qa-" + action.id,
      filter: ["qa", "quickadd", action.name],
      html: `<div class="b3-list-item__first">${QuickAddUI.icon(action)}<span class="b3-list-item__text">${escapeHtml(action.name)}</span><span class="b3-list-item__meta">QuickAdd</span></div>`,
      callback: () => {
        void runActionById(action.id);
      }
    })));
  }
  registerShortcut(command, previousHotkey) {
    command.hotkey = toSiYuanHotkey(previousHotkey);
    const keymap = globalThis.window?.siyuan?.config?.keymap?.plugin?.[this.name]?.[command.langKey];
    if (command.hotkey && keymap && !keymap.bindings && keymap.default === keymap.custom && (!keymap.default || keymap.default === previousHotkey)) {
      keymap.custom = command.hotkey;
    }
    this.addCommand(command);
  }
  actionShortcut(actionId) {
    return this._commands.get(actionId)?.customHotkey || "";
  }
  /* ------------------------------------------------------------------ */
  /* 对外开放接口（供其他插件调用 / 注入动作）                              */
  /* 契约对称批注插件：实例上暴露 executeAction(actionId, options): Promise<boolean> */
  /* ------------------------------------------------------------------ */
  getApiVersion() {
    return this.apiVersion;
  }
  /* 列出可被外部调用的动作摘要；默认不含 hidden 动作 */
  listActions(options) {
    const opts = options || {};
    const own = this.settings && Array.isArray(this.settings.actions) ? this.settings.actions : [];
    const ext = Array.from(this.externalActions.values());
    return own.concat(ext).filter((action) => opts.includeHidden || !action._ext || !action._ext.hidden).map((action) => ({
      id: action.id,
      name: action.name,
      type: action.type,
      group: action.group || "",
      icon: action.icon || "",
      enabled: action.enabled !== false,
      external: !!action._ext,
      owner: action._ext ? action._ext.owner : "",
      hidden: !!(action._ext && action._ext.hidden)
    }));
  }
  _emitActionsChanged() {
    this.refreshSlash();
    this._actionChangeListeners.forEach((fn) => {
      try {
        fn(this.listActions({ includeHidden: true }));
      } catch (e) {
        console.error("[quickadd] action listener error", e);
      }
    });
  }
  /* 订阅动作列表变化（自建动作保存、外部动作注入/注销），返回取消订阅函数 */
  onActionsChanged(callback) {
    if (typeof callback !== "function") {
      return () => {
      };
    }
    this._actionChangeListeners.add(callback);
    return () => {
      this._actionChangeListeners.delete(callback);
    };
  }
  /* 详细版执行：返回 {ok, cancelled, docId, message, error, actionId, toasted}。
   * 非多选动作不弹提示（notifyOnRun 开启且非 silent 时仅弹动作自带的成功消息）；
   * 多选（multi）动作会走面板执行路径（runAction），其选择面板/结果提示由面板流程内部弹出，
   * 以 toasted 标记本次调用是否已弹过提示，供 executeAction 避免重复提示。适合插件间编程调用。 */
  async executeActionDetailed(actionId, options) {
    const opts = options || {};
    const id = String(actionId || "").trim();
    const action = findActionById(id);
    if (!action) {
      return { ok: false, cancelled: false, docId: "", message: "", error: t("missingAction"), actionId: id, toasted: false };
    }
    if (action.enabled === false && !opts.force) {
      return { ok: false, cancelled: false, docId: "", message: "", error: t("actionDisabledError", { name: action.name }), actionId: id, toasted: false };
    }
    try {
      if (action.type === "multi" && !(action._ext && typeof action._ext.run === "function")) {
        const report = { cancelled: false, failed: false, toasted: false };
        const ok = await runAction(action, report) === true;
        const cancelled = !ok && report.cancelled === true;
        let error = "";
        if (!ok) {
          error = cancelled ? t("canceled") : t("actionFailedGeneric");
        }
        return { ok, cancelled, docId: "", message: "", error, actionId: id, toasted: report.toasted === true };
      }
      const detail = await runActionDetailed(action, opts.vars, { force: opts.force === true });
      if (!detail.ok) {
        return { ok: false, cancelled: false, docId: "", message: "", error: detail.error || t("actionFailedGeneric"), actionId: id, toasted: false };
      }
      let toasted = false;
      if (this.settings.notifyOnRun !== false && !opts.silent && detail.message) {
        toast(detail.message);
        toasted = true;
      }
      return { ok: true, cancelled: false, docId: detail.docId, message: detail.message, error: "", actionId: id, toasted };
    } catch (e) {
      const cancelled = !!(e && e.cancelled);
      console.error("[quickadd] executeActionDetailed failed", id, e);
      return {
        ok: false,
        cancelled,
        docId: "",
        message: "",
        error: e && e.message || String(e),
        actionId: id,
        toasted: false
      };
    }
  }
  /* 按动作 ID 执行 QuickAdd 动作（含外部注入的 hidden 动作），成功返回 true，取消/失败返回 false */
  async executeAction(actionId, options) {
    const opts = options || {};
    const result = await this.executeActionDetailed(actionId, opts);
    if (result.ok) {
      this.markRecent(actionId);
      return true;
    }
    if (!opts.silent && !result.cancelled && !result.toasted) {
      toast(result.error || t("actionFailedGeneric"), "error", 6e3);
    }
    return false;
  }
  /* 贡献方注册动作：只存内存、按 owner 隔离；再次注册同一 owner 会整体替换其旧动作（幂等） */
  registerActions(ownerId, actions, options) {
    const opts = options || {};
    const owner = String(ownerId || "").trim();
    if (!owner) {
      throw new Error(t("externalOwnerRequired"));
    }
    if (opts.apiVersion !== void 0 && opts.apiVersion !== this.apiVersion) {
      throw new Error(t("externalApiMismatch", { version: opts.apiVersion, supported: this.apiVersion }));
    }
    if (!Array.isArray(actions)) {
      throw new Error(t("externalActionsArrayRequired"));
    }
    const prefix = "ext:" + owner + ":";
    const nextIds = /* @__PURE__ */ new Set();
    const prepared = [];
    actions.forEach((raw) => {
      if (!raw || typeof raw !== "object") {
        return;
      }
      const localId = String(raw.id || "").trim();
      const name = String(raw.name || "").trim();
      if (!localId || !name) {
        throw new Error(t("externalActionFieldsRequired"));
      }
      const id = localId.startsWith(prefix) ? localId : prefix + localId;
      if (nextIds.has(id)) {
        throw new Error(t("externalActionConflict", { id }));
      }
      const existing = findActionById(id);
      if (existing && !(existing._ext && existing._ext.owner === owner)) {
        throw new Error(t("externalActionConflict", { id }));
      }
      nextIds.add(id);
      const run = typeof raw.run === "function" ? raw.run : null;
      if (!run && !(raw.type === "plugin" && raw.plugin)) {
        throw new Error(t("externalActionRunnerRequired", { id }));
      }
      const item = Object.assign({}, raw, {
        id,
        name,
        icon: raw.icon || "\u{1F9E9}",
        group: raw.group !== void 0 ? String(raw.group) : "",
        enabled: raw.enabled !== false,
        hotkey: "",
        type: raw.type === "plugin" ? "plugin" : "capture"
      });
      if (Array.isArray(raw.inputs)) {
        item.inputs = raw.inputs.map((input) => {
          if (!input || typeof input !== "object") return null;
          const key = String(input.key || input.name || "").trim();
          if (!key) return null;
          return { key, label: String(input.label || key).trim() || key };
        }).filter(Boolean);
      } else {
        delete item.inputs;
      }
      item._ext = {
        owner,
        hidden: raw.hidden !== void 0 ? !!raw.hidden : !!opts.hidden,
        run: run || null,
        dispose: typeof raw.dispose === "function" ? raw.dispose : null
      };
      if (item.type === "plugin" && item.plugin) {
        item.plugin = Object.assign({}, item.plugin);
      }
      prepared.push(item);
    });
    this.unregisterActions(owner);
    prepared.forEach((item) => this.externalActions.set(item.id, item));
    const batch = new Set(prepared.map((item) => item.id));
    this.externalOwners.set(owner, batch);
    this._emitActionsChanged();
    return () => {
      if (this.externalOwners.get(owner) === batch) {
        this.unregisterActions(owner);
      }
    };
  }
  unregisterActions(ownerId) {
    const owner = String(ownerId || "").trim();
    const ids = this.externalOwners.get(owner);
    let removed = 0;
    if (ids) {
      ids.forEach((id) => {
        const item = this.externalActions.get(id);
        if (item && item._ext && typeof item._ext.dispose === "function") {
          try {
            item._ext.dispose();
          } catch (e) {
          }
        }
        if (this.externalActions.delete(id)) {
          removed++;
        }
      });
      this.externalOwners.delete(owner);
    }
    if (removed) {
      this._emitActionsChanged();
    }
    return removed;
  }
  getVisibleExternalActions() {
    const out = [];
    this.externalActions.forEach((item) => {
      if (!item._ext || !item._ext.hidden) {
        out.push(item);
      }
    });
    return out;
  }
  setupSetting() {
    this.setting = new Setting({
      confirmCallback: async () => {
        await this.saveSettings();
        this.syncTopBar();
      }
    });
    const makeSwitch = (key, defaultTrue = true) => () => {
      const input = document.createElement("input");
      input.type = "checkbox";
      input.className = "b3-switch fn__flex-center";
      input.checked = defaultTrue ? this.settings[key] !== false : this.settings[key] === true;
      input.addEventListener("change", () => {
        this.settings[key] = input.checked;
        if (key === "windowDiagnostics" && !input.checked) diagnostics.stopDiagnostics();
      });
      return input;
    };
    this.setting.addItem({
      title: t("showTopBar"),
      description: t("showTopBarHint"),
      createActionElement: makeSwitch("showTopBar"),
      direction: "column"
    });
    this.setting.addItem({
      title: t("showSlash"),
      description: t("showSlashHint"),
      createActionElement: makeSwitch("showSlash"),
      direction: "column"
    });
    this.setting.addItem({
      title: t("notifyOnRun"),
      description: t("notifyOnRunHint"),
      createActionElement: makeSwitch("notifyOnRun"),
      direction: "column"
    });
    this.setting.addItem({
      title: t("openInNewWindow"),
      description: t("openInNewWindowHint"),
      createActionElement: makeSwitch("openInNewWindow", false),
      direction: "column"
    });
    this.setting.addItem({
      title: t("windowDiagnostics"),
      description: t("windowDiagnosticsHint"),
      createActionElement: makeSwitch("windowDiagnostics", false),
      direction: "column"
    });
    this.setting.addItem({
      title: t("windowLog"),
      description: t("windowLogHint"),
      createActionElement: () => diagnostics.createLogView(t),
      direction: "column"
    });
    this.setting.addItem({
      title: t("manage"),
      description: t("manageHint"),
      createActionElement: () => {
        const button = document.createElement("button");
        button.className = "b3-button b3-button--outline";
        button.textContent = t("openManager");
        button.addEventListener("click", () => QuickAddUI.openManager());
        return button;
      },
      direction: "column"
    });
  }
  syncTopBar() {
    const exists = this.topBarIcons.some((item) => item.getAttribute("data-id") === "quickadd");
    if (this.settings.showTopBar && !exists) {
      this.setupTopBar();
    } else if (!this.settings.showTopBar && exists) {
      this.removeTopBar("quickadd");
    }
    this.refreshSlash();
  }
};
module.exports = QuickAddPlugin;
module.exports.__test = {
  buildContext,
  runActionInternal,
  typeBodyHtml,
  executeCapture,
  executeMultiSelection,
  executeMacro,
  executeTemplate,
  runAction,
  runActionWithContext,
  resolveTargetDoc,
  rememberActionDocument,
  createDoc,
  formatDate,
  renderVars,
  renderGoLite,
  goLayoutToJs,
  stripIalIds,
  collectInputs,
  collectInputsFromAction,
  normalizeSettings,
  normalizeAction,
  normalizeTags,
  normalizeHotkey,
  sanitizeTitle,
  joinHPath,
  displayNotebookPath,
  resolveFolderChoicePath,
  listDocPathsUnder,
  prepareTemplateFolderChoice,
  resolveTemplateLocation,
  QuickAddUI,
  defaultSettings,
  executePluginAction,
  listAllActions,
  findActionById,
  runActionWithOpenPreference,
  configureActions,
  actionWantsToOpen: require_actions().actionWantsToOpen,
  runActionById: require_actions().runActionById,
  runWindowHealthCheck: require_actions().runWindowHealthCheck,
  isDetachedDocumentWindow
};
