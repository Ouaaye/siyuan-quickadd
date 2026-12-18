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
      openPanel: "\u6253\u5F00 QuickAdd \u9762\u677F",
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
      manageHint: "\u65B0\u589E\u3001\u7F16\u8F91\u3001\u6392\u5E8F\u3001\u5BFC\u5165\u5BFC\u51FA\u52A8\u4F5C",
      openManager: "\u6253\u5F00\u52A8\u4F5C\u7BA1\u7406",
      capture: "\u8BB0\u5F55",
      template: "\u65B0\u5EFA\u6587\u6863",
      macro: "\u5B8F",
      multi: "\u9009\u62E9\u52A8\u4F5C",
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
      locationHint: "\u6309\u7B14\u8BB0\u672C\u641C\u7D22\u6216\u65B0\u5EFA\u8DEF\u5F84\uFF1B\u8F93\u5165\u65B0\u8DEF\u5F84\u4F1A\u5728\u4FDD\u5B58\u5230\u8BE5\u8DEF\u5F84\u65F6\u81EA\u52A8\u521B\u5EFA\u5C42\u7EA7\u3002\u2191\u2193 \u9009\u62E9\uFF0CEnter \u786E\u8BA4\uFF0CEsc \u53D6\u6D88\u3002",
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
      fullDocumentPathHint: "\u6587\u6863\u7684\u5B8C\u6574 hpath\uFF1B\u652F\u6301 <code>{{date}}</code> \u7B49\u53D8\u91CF\uFF0C\u4E0D\u5B58\u5728\u65F6\u81EA\u52A8\u521B\u5EFA",
      documentId: "\u6587\u6863 ID",
      targetBlockId: "\u76EE\u6807\u6587\u6863\u7684\u5757 ID",
      target: "\u76EE\u6807",
      insertPosition: "\u63D2\u5165\u4F4D\u7F6E",
      cursorIgnoresPosition: "\u76EE\u6807\u4E3A\u300C\u5149\u6807\u5904\u300D\u65F6\u5FFD\u7565\u6B64\u9879",
      captureContent: "\u8BB0\u5F55\u5185\u5BB9",
      captureExample: "- {{time}} {{input:\u5185\u5BB9}}",
      captureFormatHint: "\u652F\u6301 Markdown \u4E0E\u53D8\u91CF\uFF0C\u8BE6\u89C1\u5E95\u90E8\u53D8\u91CF\u8BF4\u660E",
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
      defaultParentPathHint: "\u9009\u62E9\u5668\u7684\u9ED8\u8BA4\u4FDD\u5B58\u4F4D\u7F6E\uFF1B\u6267\u884C\u65F6\u53EF\u4EE5\u9009\u62E9\u5176\u4ED6\u8DEF\u5F84\uFF0C\u652F\u6301 <code>{{date}}</code> \u7B49\u53D8\u91CF",
      selectParentPathHint: "\u70B9\u51FB\u300C\u9009\u62E9\u300D\u6D4F\u89C8\u8BE5\u7B14\u8BB0\u672C\u91CC\u7684\u6587\u6863\uFF1B\u4E5F\u53EF\u76F4\u63A5\u8F93\u5165\uFF0C\u652F\u6301 <code>{{date}}</code> \u7B49\u53D8\u91CF",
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
      templateContentHint: "\u652F\u6301 Markdown\uFF1B\u53D8\u91CF\u53EF\u6309\u9700\u6DFB\u52A0\u3001\u7F16\u8F91\u6216\u5220\u9664",
      title: "\u6807\u9898",
      titleExample: "{{date:YYYY-MM-DD}} {{input:\u6807\u9898}}",
      titleHint: "\u652F\u6301\u53D8\u91CF\uFF1B\u540C\u540D\u6587\u6863\u6309\u4E0B\u65B9\u89C4\u5219\u5904\u7406",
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
      macroHint: "\u5B8F\u4F1A\u6309\u987A\u5E8F\u6267\u884C\u8FD9\u4E9B\u52A8\u4F5C\uFF0C\u53D8\u91CF\u53EA\u9700\u586B\u5199\u4E00\u6B21\u3002",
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
      defaultPrompt: "\u5185\u5BB9"
    };
  }
});

// i18n/en_US.json
var require_en_US = __commonJS({
  "i18n/en_US.json"(exports2, module2) {
    module2.exports = {
      openPanel: "Open QuickAdd panel",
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
      manageHint: "Add, edit, reorder, import, and export actions",
      openManager: "Open action manager",
      capture: "Capture",
      template: "Create document",
      macro: "Macro",
      multi: "Choose actions",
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
      locationHint: "Search or enter a path in the selected notebook. A new path is created on save. Use \u2191\u2193 to select, Enter to confirm, or Esc to cancel.",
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
      fullDocumentPathHint: "Full document path (hpath). Supports variables such as <code>{{date}}</code>. Creates the document if missing.",
      documentId: "Document ID",
      targetBlockId: "Block ID of the target document",
      target: "Target",
      insertPosition: "Insert position",
      cursorIgnoresPosition: "Ignored when inserting at the cursor",
      captureContent: "Content to capture",
      captureExample: "- {{time}} {{input:Content}}",
      captureFormatHint: "Supports Markdown and variables. See Available variables below.",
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
      defaultParentPathHint: "Default path in the picker. You can choose another path at runtime. Supports variables such as <code>{{date}}</code>.",
      selectParentPathHint: "Click Choose to browse the notebook, or enter a path directly. Supports variables such as <code>{{date}}</code>.",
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
      templateContentHint: "Supports Markdown. Add, edit, or remove variables as needed.",
      title: "Title",
      titleExample: "{{date:YYYY-MM-DD}} {{input:Title}}",
      titleHint: "Supports variables. The rule below applies when the title already exists.",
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
      macroHint: "The macro runs these actions in order. Enter each variable once.",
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
      defaultPrompt: "Content"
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
      if (action.type === "capture") {
        collectInputs2(action.capture && action.capture.content, out);
      } else if (action.type === "template") {
        const tpl = action.template || {};
        collectInputs2(tpl.title, out);
        collectInputs2(tpl.folder, out);
        if ((tpl.source || "inline") === "inline") {
          collectInputs2(tpl.content, out);
        }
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
    async function listNotebooks() {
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
        stmt: `select hpath from blocks where type = 'd' and box = '${box}'${where} order by hpath asc`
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
    async function createDoc2(notebook, hpath, markdown) {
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
      listNotebooks,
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
      listNotebooks,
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
          const notebooks = await listNotebooks();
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
        firstCreatedId: "",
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
      const notebooks = await listNotebooks();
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
        openAfter: true
      };
    }
    function defaultActionMulti() {
      return {
        children: [],
        mode: "one",
        stopOnError: true
      };
    }
    function defaultSettings2() {
      return {
        version: 1,
        showTopBar: true,
        showSlash: true,
        notifyOnRun: true,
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
      if (!["capture", "template", "macro", "multi"].includes(action.type)) {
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
      return data;
    }
    module2.exports = {
      defaultActionCapture,
      defaultActionTemplate,
      defaultActionMulti,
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
    var { hostRequire } = require_host();
    var { openTab } = hostRequire();
    var {
      trimSlashes,
      joinHPath: joinHPath2,
      sanitizeTitle: sanitizeTitle2,
      toast: toast2
    } = require_utils();
    var {
      defaultActionCapture,
      defaultActionTemplate,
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
    function rememberActionDocument2(ctx, target, reveal) {
      if (!ctx || !target || !target.id) {
        return;
      }
      ctx.firstCreatedId = ctx.firstCreatedId || target.id;
      ctx.lastCreatedId = target.id;
      ctx.lastCreatedTitle = target.title || "";
      ctx.lastCreatedPath = target.path || "";
      ctx.lastCreatedNotebook = target.notebook || "";
      if (reveal) {
        ctx.docId = target.id;
        ctx.docTitle = target.title || "";
        ctx.title = ctx.docTitle;
        ctx.docPath = target.path || ctx.docPath || "";
        ctx.notebookId = target.notebook || ctx.notebookId;
      }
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
      if (capture.openAfter) {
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
      const title = sanitizeTitle2(renderVars2(tpl.title || "{{datetime}}", ctx));
      if (!title) {
        throw new Error(t2("titleRequired"));
      }
      const hpath = joinHPath2(folder, title);
      const existing = await getIDsByHPath(notebook, hpath);
      if (existing.length && tpl.onExists !== "duplicate") {
        rememberActionDocument2(ctx, {
          id: existing[0],
          title,
          path: hpath,
          notebook
        }, tpl.openAfter !== false);
        openDocument(existing[0], ctx);
        return { docId: existing[0], message: t2("openedExisting") };
      }
      const childCtx = Object.assign({}, ctx, { title, notebookId: notebook });
      const source = tpl.source === "file" ? "file" : "inline";
      let createdId = "";
      if (source === "file") {
        const file = String(tpl.file || "").trim();
        if (!file) {
          throw new Error(t2("templateFileRequired"));
        }
        const created = await createDoc2(notebook, hpath, "");
        createdId = created;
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
          try {
            content = await renderKernelTemplate(absPath, createdId, prepared || void 0);
          } catch (e) {
            if (!prepared) {
              throw e;
            }
            content = stripIalIds2(prepared);
            isDom = false;
          }
          await postOk("/api/block/appendBlock", { dataType: isDom ? "dom" : "markdown", data: content, parentID: createdId });
        } catch (e) {
          try {
            await postOk("/api/filetree/removeDocByID", { id: createdId });
          } catch (ignore) {
          }
          throw e;
        }
      } else {
        let markdown = tpl.content || "";
        markdown = renderGoLite2(renderVars2(markdown, childCtx), childCtx);
        createdId = await createDoc2(notebook, hpath, markdown);
      }
      const tags = normalizeTags2(renderVars2(tpl.tags || "", childCtx));
      if (tags && createdId) {
        try {
          await postOk("/api/attr/setBlockAttrs", { id: createdId, attrs: { tags } });
        } catch (e) {
        }
      }
      rememberActionDocument2(ctx, {
        id: createdId,
        title,
        path: hpath,
        notebook
      }, tpl.openAfter !== false);
      if (tpl.openAfter !== false) {
        openDocument(createdId, ctx);
      }
      return { docId: createdId, message: t2("createdDocument", { name: title }) };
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
    async function runActionWithContext2(action, ctx, stack) {
      if (!action || action.enabled === false) {
        return null;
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
    async function executeMacro(action, ctx, stack) {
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
      const id = step.actionId;
      const source = Array.isArray(actions) ? actions : getApp2() && getApp2().settings && getApp2().settings.actions || [];
      return source.find((item) => item.id === id) || null;
    }
    async function runActionInternal2(action, ctx, stack) {
      if (!action) {
        return null;
      }
      if (action.type === "capture") {
        return executeCapture2(action, ctx);
      }
      if (action.type === "template") {
        return executeTemplate2(action, ctx);
      }
      if (action.type === "macro") {
        return executeMacro(action, ctx, stack);
      }
      if (action.type === "multi") {
        throw new Error(t2("unsupportedNestedChooseAction"));
      }
      return null;
    }
    async function runAction(action) {
      if (!action) {
        return;
      }
      if (action.type === "multi") {
        const multi = action.multi || {};
        const children = (multi.children || []).map((id) => getApp2().settings.actions.find((item) => item.id === id)).filter((item) => item && item.enabled !== false && item.type !== "multi");
        if (!children.length) {
          toast2(t2("emptyChooseAction"), "error");
          return;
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
            return;
          }
          const outcome = await executeMultiSelection2(selected, ctx, {
            stopOnError: multi.stopOnError !== false
          });
          getApp2().markRecent(action.id);
          if (multiple && outcome.errors.length) {
            toast2(t2("actionsRunWithFailures", { count: outcome.results.length, failed: outcome.errors.length }), "error", 6e3);
          } else if (getApp2().settings.notifyOnRun !== false) {
            if (multiple) {
              toast2(t2("actionsRun", { count: outcome.results.length }));
            } else if (outcome.lastResult && outcome.lastResult.message) {
              toast2(outcome.lastResult.message);
            }
          }
        } catch (e) {
          if (e && e.cancelled) {
            return;
          }
          console.error("[quickadd] multi action failed", e);
          const prefix = e && e.actionName ? "\u300C" + e.actionName + "\u300D\u6267\u884C\u5931\u8D25\uFF1A" : "";
          toast2(prefix + (e && e.message || String(e)), "error", 6e3);
        }
        return;
      }
      try {
        const ctx = await buildContext2(action);
        const result = await runActionWithContext2(action, ctx, []);
        getApp2().markRecent(action.id);
        if (getApp2().settings.notifyOnRun !== false && result && result.message) {
          toast2(result.message);
        }
      } catch (e) {
        if (e && e.cancelled) {
          return;
        }
        console.error("[quickadd] run failed", e);
        toast2(e && e.message || String(e), "error", 6e3);
      }
    }
    function runActionById2(id) {
      const action = getApp2() && getApp2().settings.actions.find((item) => item.id === id);
      if (!action) {
        toast2(t2("missingAction"), "error");
        return;
      }
      return runAction(action);
    }
    module2.exports = {
      configureActions: configureActions2,
      normalizeTags: normalizeTags2,
      openDocument,
      rememberActionDocument: rememberActionDocument2,
      executeCapture: executeCapture2,
      readWorkspaceFile,
      parentFolderOf,
      prepareTemplateFolderChoice: prepareTemplateFolderChoice2,
      resolveTemplateLocation: resolveTemplateLocation2,
      executeTemplate: executeTemplate2,
      cancelledActionError,
      prepareActionInputs,
      runActionWithContext: runActionWithContext2,
      executeMultiSelection: executeMultiSelection2,
      executeMacro,
      resolveStepAction,
      runActionInternal: runActionInternal2,
      runAction,
      runActionById: runActionById2
    };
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
      listNotebooks,
      listTemplateFiles,
      displayNotebookPath: displayNotebookPath2,
      resolveFolderChoicePath: resolveFolderChoicePath2,
      listDocPathsUnder: listDocPathsUnder2
    } = require_api();
    var {
      defaultActionCapture,
      defaultActionTemplate,
      defaultActionMulti,
      normalizeAction: normalizeAction2
    } = require_settings();
    var {
      resolveStepAction,
      runAction
    } = require_actions();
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
      return { capture: t2("capture"), template: t2("template"), macro: t2("macro"), multi: t2("multi") }[type] || type;
    };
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
<div class="b3-dialog__action">
  <button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button>
  <div class="fn__space"></div>
  <button class="b3-button b3-button--text qa-submit">${escapeHtml2(t2("run"))}</button>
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
    QuickAddUI2.pickFolder = async function(options) {
      const opts = options || {};
      const notebookId = String(opts.notebook || "");
      const basePath = joinHPath2(opts.basePath || "/");
      const notebooks = await listNotebooks().catch(() => []);
      const notebook = notebooks.find((item) => item.id === notebookId);
      const notebookName = notebook ? notebook.name : "";
      let paths = await listDocPathsUnder2(notebookId, basePath).catch(() => [basePath]);
      paths = [basePath].concat(paths.filter((item) => item && item !== basePath));
      return new Promise((resolve) => {
        let settled = false;
        let activeIndex = 0;
        let visibleOptions = [];
        let pathError = "";
        const dialog = new Dialog({
          title: opts.title || t2("chooseFolder"),
          width: "720px",
          height: "560px",
          content: `<div class="b3-dialog__content qa-dialog qa-folder-picker">
  <div class="qa-folder-base">${escapeHtml2(t2("parentPath"))}: <code>${escapeHtml2(displayNotebookPath2(notebookName, basePath))}</code></div>
  <input class="b3-text-field fn__block qa-folder-input" placeholder="${escapeAttr(t2("folderPlaceholder"))}" autocomplete="off" spellcheck="false">
  <div class="qa-hint qa-folder-hint">${escapeHtml2(t2("folderHint"))}</div>
  <div class="qa-pick-list qa-folder-list"></div>
</div>`,
          destroyCallback: () => {
            if (!settled) {
              settled = true;
              resolve(null);
            }
          }
        });
        const input = dialog.element.querySelector(".qa-folder-input");
        const list = dialog.element.querySelector(".qa-folder-list");
        const choose = (path) => {
          if (settled) {
            return;
          }
          settled = true;
          resolve(path);
          dialog.destroy();
        };
        const buildOptions = () => {
          const raw = input.value.trim();
          const lowered = raw.toLocaleLowerCase();
          pathError = "";
          let customPath = "";
          if (raw) {
            try {
              customPath = resolveFolderChoicePath2(basePath, raw, notebookName);
            } catch (e) {
              pathError = e.message || t2("invalidPath");
            }
          }
          const existing = paths.filter((path) => {
            if (!lowered) {
              return true;
            }
            const label = displayNotebookPath2(notebookName, path).toLocaleLowerCase();
            return path.toLocaleLowerCase().includes(lowered) || label.includes(lowered);
          });
          const result = [];
          if (customPath && customPath !== basePath && !paths.includes(customPath)) {
            result.push({ kind: "new", path: customPath });
          }
          existing.forEach((path) => result.push({ kind: "existing", path }));
          return result;
        };
        const render = () => {
          visibleOptions = buildOptions();
          activeIndex = Math.max(0, Math.min(activeIndex, visibleOptions.length - 1));
          if (!visibleOptions.length) {
            list.innerHTML = `<div class="qa-empty">${escapeHtml2(pathError || t2("noMatchingPaths"))}</div>`;
            return;
          }
          list.innerHTML = visibleOptions.map((option, index) => {
            const isNew = option.kind === "new";
            const label = displayNotebookPath2(notebookName, option.path);
            const meta = isNew ? t2("createWithEnter") : option.path === basePath ? t2("currentParentPath") : t2("existingPath");
            return `<div class="qa-pick-item qa-folder-item${index === activeIndex ? " qa-pick-item--active" : ""}${isNew ? " qa-folder-item--new" : ""}" data-index="${index}">
    <span class="qa-folder-item__mark">${isNew ? "\uFF0B" : "\u25B8"}</span>
    <span class="qa-pick-item__name">${escapeHtml2(isNew ? t2("createPath", { path: label }) : label)}</span>
    <span class="qa-pick-item__meta">${meta}</span>
</div>`;
          }).join("");
          list.querySelectorAll(".qa-folder-item").forEach((row) => {
            row.addEventListener("click", () => choose(visibleOptions[Number(row.getAttribute("data-index"))].path));
          });
          const active = list.querySelector(".qa-pick-item--active");
          if (active) {
            active.scrollIntoView({ block: "nearest" });
          }
        };
        input.addEventListener("input", () => {
          activeIndex = 0;
          render();
        });
        input.addEventListener("keydown", (event) => {
          if (event.isComposing || event.keyCode === 229) {
            return;
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (visibleOptions.length) {
              activeIndex = (activeIndex + 1) % visibleOptions.length;
              render();
            }
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (visibleOptions.length) {
              activeIndex = (activeIndex - 1 + visibleOptions.length) % visibleOptions.length;
              render();
            }
          } else if (event.key === "Enter") {
            event.preventDefault();
            const option = visibleOptions[activeIndex];
            if (option) {
              choose(option.path);
            }
          }
        });
        render();
        setTimeout(() => input.focus(), 30);
      });
    };
    QuickAddUI2.pickLocation = async function(options) {
      const opts = options || {};
      const notebooks = await listNotebooks().catch(() => []);
      if (!notebooks.length) {
        toast2(t2("noNotebooks"), "error");
        return null;
      }
      const preferredNotebook = String(opts.notebook || "");
      let notebookId = notebooks.some((item) => item.id === preferredNotebook) ? preferredNotebook : notebooks[0].id;
      let notebook = notebooks.find((item) => item.id === notebookId);
      let notebookName = notebook ? notebook.name : "";
      const defaultPath = joinHPath2(opts.basePath || "/");
      let paths = await listDocPathsUnder2(notebookId, "/").catch(() => ["/"]);
      let loadVersion = 0;
      const notebookOptions = notebooks.map((item) => `<option value="${escapeAttr(item.id)}"${item.id === notebookId ? " selected" : ""}>${escapeHtml2(item.name)}</option>`).join("");
      return new Promise((resolve) => {
        let settled = false;
        let activeIndex = 0;
        let visibleOptions = [];
        let pathError = "";
        let loading = false;
        const dialog = new Dialog({
          title: opts.title || t2("chooseLocation"),
          width: "760px",
          height: "600px",
          content: `<div class="b3-dialog__content qa-dialog qa-location-picker">
  <div class="qa-location-notebook-row">
    <span class="qa-location-label">${escapeHtml2(t2("notebook"))}</span>
    <select class="b3-select fn__flex-1 qa-location-notebook">${notebookOptions}</select>
  </div>
  <div class="qa-location-base">${escapeHtml2(t2("defaultLocation"))}: <code class="qa-location-base-path"></code></div>
  <input class="b3-text-field fn__block qa-location-input" placeholder="${escapeAttr(t2("locationPlaceholder"))}" autocomplete="off" spellcheck="false">
  <div class="qa-hint qa-location-hint">${escapeHtml2(t2("locationHint"))}</div>
  <div class="qa-pick-list qa-location-list"></div>
</div>`,
          destroyCallback: () => {
            if (!settled) {
              settled = true;
              resolve(null);
            }
          }
        });
        const notebookSelect = dialog.element.querySelector(".qa-location-notebook");
        const basePathElement = dialog.element.querySelector(".qa-location-base-path");
        const input = dialog.element.querySelector(".qa-location-input");
        const list = dialog.element.querySelector(".qa-location-list");
        const allPaths = () => {
          return paths.includes(defaultPath) ? paths : [defaultPath].concat(paths);
        };
        const choose = (path) => {
          if (settled || loading) {
            return;
          }
          settled = true;
          resolve({ notebook: notebookId, folder: joinHPath2(path) });
          dialog.destroy();
        };
        const buildOptions = () => {
          const raw = input.value.trim();
          const lowered = raw.toLocaleLowerCase();
          pathError = "";
          let customPath = "";
          if (raw) {
            try {
              customPath = resolveFolderChoicePath2("/", raw, notebookName);
            } catch (e) {
              pathError = e.message || t2("invalidPath");
            }
          }
          const existing = allPaths().filter((path) => {
            if (!lowered) {
              return true;
            }
            const label = displayNotebookPath2(notebookName, path).toLocaleLowerCase();
            return path.toLocaleLowerCase().includes(lowered) || label.includes(lowered);
          });
          const result = [];
          if (customPath && !existing.includes(customPath)) {
            result.push({ kind: "new", path: customPath });
          }
          existing.forEach((path) => result.push({ kind: "existing", path }));
          return result;
        };
        const render = () => {
          basePathElement.textContent = displayNotebookPath2(notebookName, defaultPath);
          visibleOptions = buildOptions();
          activeIndex = Math.max(0, Math.min(activeIndex, visibleOptions.length - 1));
          if (loading) {
            list.innerHTML = `<div class="qa-empty">${escapeHtml2(t2("loadingPaths"))}</div>`;
            return;
          }
          if (!visibleOptions.length) {
            list.innerHTML = `<div class="qa-empty">${escapeHtml2(pathError || t2("noMatchingPaths"))}</div>`;
            return;
          }
          list.innerHTML = visibleOptions.map((option, index) => {
            const isNew = option.kind === "new";
            const label = displayNotebookPath2(notebookName, option.path);
            const meta = isNew ? t2("createWithEnter") : option.path === defaultPath ? t2("defaultLocation") : t2("existingPath");
            return `<div class="qa-pick-item qa-folder-item qa-location-item${index === activeIndex ? " qa-pick-item--active" : ""}${isNew ? " qa-folder-item--new" : ""}" data-index="${index}">
    <span class="qa-folder-item__mark">${isNew ? "\uFF0B" : "\u25B8"}</span>
    <span class="qa-pick-item__name">${escapeHtml2(isNew ? t2("createPath", { path: label }) : label)}</span>
    <span class="qa-pick-item__meta">${meta}</span>
</div>`;
          }).join("");
          list.querySelectorAll(".qa-location-item").forEach((row) => {
            row.addEventListener("click", () => choose(visibleOptions[Number(row.getAttribute("data-index"))].path));
          });
          const active = list.querySelector(".qa-pick-item--active");
          if (active) {
            active.scrollIntoView({ block: "nearest" });
          }
        };
        const refreshPaths = async () => {
          const version = ++loadVersion;
          loading = true;
          render();
          const nextPaths = await listDocPathsUnder2(notebookId, "/").catch(() => ["/"]);
          if (settled || version !== loadVersion) {
            return;
          }
          paths = nextPaths;
          loading = false;
          activeIndex = 0;
          render();
          input.focus();
        };
        notebookSelect.addEventListener("change", () => {
          notebookId = notebookSelect.value;
          notebook = notebooks.find((item) => item.id === notebookId);
          notebookName = notebook ? notebook.name : "";
          input.value = "";
          void refreshPaths();
        });
        input.addEventListener("input", () => {
          activeIndex = 0;
          render();
        });
        input.addEventListener("keydown", (event) => {
          if (event.isComposing || event.keyCode === 229) {
            return;
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (visibleOptions.length) {
              activeIndex = (activeIndex + 1) % visibleOptions.length;
              render();
            }
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (visibleOptions.length) {
              activeIndex = (activeIndex - 1 + visibleOptions.length) % visibleOptions.length;
              render();
            }
          } else if (event.key === "Enter") {
            event.preventDefault();
            if (loading) {
              return;
            }
            const option = visibleOptions[activeIndex];
            if (option) {
              choose(option.path);
            }
          }
        });
        render();
        setTimeout(() => input.focus(), 30);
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
      activePanel = state;
      const opts = options || {};
      const multiple = opts.multiple === true;
      const source = opts.actions || getApp2() && getApp2().settings.actions || [];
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
    <span class="fn__space"></span>
    <button class="b3-button b3-button--text qa-picker-confirm" disabled>${escapeHtml2(t2("runCount", { count: 0 }))}</button>` : opts.manage === false ? "" : `<button class="b3-button b3-button--text qa-manage">${escapeHtml2(t2("manageActions"))}</button>`}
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
          item.addEventListener("mouseenter", () => {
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
          runAction(action);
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
      input.addEventListener("input", update);
      dialog.element.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (filtered.length) {
            activeIndex = Math.min(filtered.length - 1, activeIndex + 1);
            render();
            listElement.querySelector(".qa-item--active")?.scrollIntoView({ block: "nearest" });
          }
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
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
<div class="b3-dialog__action">
  <button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button>
  <div class="fn__space"></div>
  <button class="b3-button b3-button--text qa-ok">${escapeHtml2(okText || t2("ok"))}</button>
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
          extra += QuickAddUI2.field(t2("documentPath"), inputHtml("capture.path", cap.path, t2("exampleCapturePath")), t2("fullDocumentPathHint"));
        }
        if (cap.target === "docId") {
          extra += QuickAddUI2.field(t2("documentId"), inputHtml("capture.docId", cap.docId, t2("targetBlockId")), "");
        }
        return QuickAddUI2.field(t2("target"), selectHtml("capture.target", cap.target, targetOptions)) + extra + QuickAddUI2.field(t2("insertPosition"), selectHtml("capture.position", cap.position, positionOptions), t2("cursorIgnoresPosition")) + QuickAddUI2.field(t2("captureContent"), textareaHtml("capture.content", cap.content, t2("captureExample"), 7), t2("captureFormatHint")) + checkboxHtml("capture.openAfter", cap.openAfter, t2("openAfterCapture"));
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
          locHtml += QuickAddUI2.field(location === "runtime" ? t2("defaultParentPath") : t2("parentPath"), `<div class="fn__flex"><input class="b3-text-field fn__flex-1" data-field="template.folder" value="${escapeAttr(tpl.folder || "")}" placeholder="${escapeAttr(t2("folderExample"))}"><span class="fn__space"></span><button class="b3-button b3-button--outline qa-pick-folder">${escapeHtml2(t2("choose"))}</button></div>`, folderHint);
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
          sourceHtml = QuickAddUI2.field(t2("templateFile"), `<div class="fn__flex"><select class="b3-select fn__flex-1" data-field="template.file">${optionHtml}</select><span class="fn__space"></span><button class="b3-button b3-button--outline qa-refresh-templates">${escapeHtml2(t2("refresh"))}</button><span class="fn__space"></span><button class="b3-button b3-button--outline qa-open-templates">${escapeHtml2(t2("openFolder"))}</button></div>`, t2("templateFileHint"));
        } else {
          sourceHtml = QuickAddUI2.field(t2("templateContent"), textareaHtml("template.content", tpl.content, t2("templateContentPlaceholder"), 8), t2("templateContentHint"));
        }
        return locHtml + QuickAddUI2.field(t2("title"), inputHtml("template.title", tpl.title, t2("titleExample")), t2("titleHint")) + QuickAddUI2.field(t2("contentSource"), selectHtml("template.source", source, sourceOptions)) + sourceHtml + QuickAddUI2.field(t2("tags"), inputHtml("template.tags", tpl.tags, t2("tagsExample")), t2("tagsHint")) + QuickAddUI2.field(t2("duplicateTitle"), selectHtml("template.onExists", tpl.onExists || "open", existsOptions)) + checkboxHtml("template.openAfter", tpl.openAfter !== false, t2("openAfterCreate"));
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
        const candidates = (getApp2() && getApp2().settings && getApp2().settings.actions || []).filter((item) => item.id !== action.id && item.type !== "multi");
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
        const candidates = (getApp2() && getApp2().settings && getApp2().settings.actions || []).filter((item) => item.id !== action.id && item.type !== "multi");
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
      const notebooks = await listNotebooks().catch(() => []);
      let templateFiles = await listTemplateFiles().catch(() => []);
      const isNew = !action;
      let draft = normalizeAction2(clone(action || { name: t2("newActionName"), type: "capture", capture: defaultActionCapture() }));
      let dialog = null;
      const renderBody = () => {
        const body = dialog.element.querySelector(".qa-editor-body");
        body.innerHTML = QuickAddUI2.typeBodyHtml(draft, notebooks, templateFiles);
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
      };
      dialog = QuickAddUI2.dialogShell(opts.title || (isNew ? t2("newAction") : t2("editAction")), `<div class="qa-editor">
  <div class="qa-editor-head">
    <input class="b3-text-field qa-icon-input" data-field="icon" value="${escapeAttr(draft.icon)}" title="${escapeAttr(t2("iconHint"))}">
    <input class="b3-text-field fn__flex-1 qa-name-input" data-field="name" value="${escapeAttr(draft.name)}" placeholder="${escapeAttr(t2("actionName"))}">
    <select class="b3-select qa-type-select">${["capture", "template", "macro", "multi"].map((type) => `<option value="${type}"${draft.type === type ? " selected" : ""}>${QuickAddUI2.typeLabel(type)}</option>`).join("")}</select>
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
  <details class="qa-help">
    <summary>${escapeHtml2(t2("variables"))}</summary>
    <div class="qa-help__body">
      <code>{{date}}</code> <code>{{date:${escapeHtml2(t2("dateFormatExample"))}}}</code> <code>{{time}}</code> <code>{{datetime}}</code><br>
      <code>{{input:${escapeHtml2(t2("promptExample"))}}}</code>${escapeHtml2(t2("promptHint"))}<br>
      <code>{{title}}</code> <code>{{docPath}}</code> <code>{{notebook}}</code> <code>{{clipboard}}</code> <code>{{selection}}</code> <code>{{random:6}}</code><br>
      ${escapeHtml2(t2("quickAddSyntax"))}<code>{{VALUE}}</code> <code>{{VALUE:${escapeHtml2(t2("promptExample"))}}}</code> <code>{{DATE}}</code> <code>{{TIME}}</code> <code>{{CLIPBOARD}}</code> <code>{{TITLE}}</code>
    </div>
  </details>
</div>`, `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button>
${isNew ? "" : `<div class="fn__space"></div><button class="b3-button b3-button--warning qa-delete">${escapeHtml2(t2("delete"))}</button>`}
<div class="fn__space"></div>
<button class="b3-button b3-button--text qa-save">${escapeHtml2(t2("save"))}</button>`, { width: "680px", height: opts.height || "76vh" });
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
        dialog.element.querySelector(".qa-manager-list").innerHTML = rows || `<div class="qa-empty">${escapeHtml2(t2("empty"))}</div>`;
        dialog.element.querySelector(".qa-manager-count").textContent = t2("actionCount", { count: actions.length });
        dialog.element.querySelectorAll(".qa-manager-row").forEach((row) => {
          const id = row.getAttribute("data-id");
          const action = getApp2().settings.actions.find((item) => item.id === id);
          row.querySelector(".qa-switch").addEventListener("change", async (event) => {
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
</div>`, `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("close"))}</button>
<div class="fn__space"></div>
<button class="b3-button b3-button--outline qa-import">${escapeHtml2(t2("import"))}</button>
<div class="fn__space"></div>
<button class="b3-button b3-button--outline qa-export">${escapeHtml2(t2("export"))}</button>
<div class="fn__space"></div>
<button class="b3-button b3-button--text qa-run">${escapeHtml2(t2("openPicker"))}</button>`, { width: "720px", height: "70vh" });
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
</div>`, onSubmit ? `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("cancel"))}</button><div class="fn__space"></div><button class="b3-button b3-button--text qa-ok">${escapeHtml2(t2("import"))}</button>` : `<button class="b3-button b3-button--cancel">${escapeHtml2(t2("close"))}</button>`, { width: "660px", height: "70vh" });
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
      QuickAddUI: QuickAddUI2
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

// src/index.js
var siyuan = require("siyuan");
var { configureHost } = require_host();
configureHost(siyuan);
var { Plugin, Setting } = siyuan;
var DATA_FILE = "settings.json";
var { configureI18n, t } = require_i18n();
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
  rememberActionDocument,
  normalizeTags,
  prepareTemplateFolderChoice,
  resolveTemplateLocation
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
  listDocPathsUnder
} = require_api();
var {
  normalizeHotkey,
  toSiYuanHotkey
} = require_hotkeys();
var App = null;
var getApp = () => App;
configureVars({
  resolveStepAction: require_actions().resolveStepAction,
  getActions: () => App && App.settings && App.settings.actions || []
});
configureContext({ ui: QuickAddUI });
configureActions({ getApp, ui: QuickAddUI });
configureUI({ getApp });
var runActionById = require_actions().runActionById;
var typeBodyHtml = QuickAddUI.typeBodyHtml;
var QuickAddPlugin = class extends Plugin {
  constructor(options) {
    super(options);
    this.settings = defaultSettings();
    this._commands = /* @__PURE__ */ new Map();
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
    this.refreshCommands();
    this.refreshSlash();
    this.startShortcutRestore();
    console.log("[quickadd] loaded", this.settings.actions.length, "actions");
  }
  onunload() {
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
    App = null;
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
    this.refreshSlash();
    this.refreshCommands();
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
        const current = App && App.settings.actions.find((item) => item.id === id);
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
    this.protyleSlash = [panelEntry].concat(this.settings.actions.filter((action) => action.enabled !== false).map((action) => ({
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
  setupSetting() {
    this.setting = new Setting({
      confirmCallback: async () => {
        await this.saveSettings();
        this.syncTopBar();
      }
    });
    const makeSwitch = (key) => () => {
      const input = document.createElement("input");
      input.type = "checkbox";
      input.className = "b3-switch fn__flex-center";
      input.checked = this.settings[key] !== false;
      input.addEventListener("change", () => {
        this.settings[key] = input.checked;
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
  executeTemplate,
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
  defaultSettings
};
