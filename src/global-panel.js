const {t} = require("./i18n");
const {collectInputs, collectInputsFromAction} = require("./vars");
const {locationPickerSource, LOCATION_PICKER_CSS} = require("./location-picker");

const PANEL_BOUNDS_KEY = "qa.global.panel.bounds";
const PANEL_WIDTH = 560;
const PANEL_HEIGHT = 675;

function desktopRemote() {
    try {
        const desktopRequire = globalThis.window && globalThis.window.require;
        return desktopRequire ? desktopRequire("@electron/remote") : null;
    } catch (e) {
        return null;
    }
}

function isAppWindowFocused() {
    try {
        if (globalThis.document && typeof globalThis.document.hasFocus === "function") {
            return globalThis.document.hasFocus();
        }
    } catch (e) { /* ignore */ }
    try {
        const remote = desktopRemote();
        const win = remote && remote.getCurrentWindow && remote.getCurrentWindow();
        if (win && typeof win.isFocused === "function") {
            return !!win.isFocused();
        }
    } catch (e) { /* ignore */ }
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
    } catch (e) { /* ignore */ }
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
            height: bounds.height,
        }));
    } catch (e) { /* ignore */ }
}

function panelHtml(actions, mainWindowId, theme) {
    const data = JSON.stringify(actions).replace(/</g, "\\u003c");
    const themeData = JSON.stringify(theme || {}).replace(/</g, "\\u003c");
    const labels = JSON.stringify({
        run: t("run"),
        cancel: t("cancel"),
        back: t("back"),
        next: t("next"),
        selectedLocation: t("selectedLocation"),
        running: t("globalPanelRunning"),
        failed: t("globalPanelFailed"),
        loadingPaths: t("loadingPaths"),
        notebook: t("notebook"),
        defaultLocation: t("defaultLocation"),
        locationPlaceholder: t("locationPlaceholder"),
        locationHint: t("locationHint"),
        noMatchingPaths: t("noMatchingPaths"),
        existingPath: t("existingPath"),
        createPath: t("createPath"),
        createWithEnter: t("createWithEnter"),
        invalidPath: t("invalidPath"),
        upOneLevel: t("upOneLevel"),
        expandAll: t("expandAll"),
        collapseAll: t("collapseAll"),
        expandFolder: t("expandFolder"),
        collapseFolder: t("collapseFolder"),
        selectedLabel: t("selectedLabel"),
        inputPlaceholder: t("inputPlaceholder", {label: "__QA_LABEL__"}),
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
    </style><input class="qa-search" autofocus placeholder="${t("searchActions").replace(/"/g, "&quot;")}"><div class="qa-form" hidden></div><ul class="qa-list"></ul><div class="qa-status"></div><script>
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

    // 第 1 步：选择保存位置（与主面板一致：先选位置，再填标题等变量）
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

    // 第 2 步：填写标题等内容（可「上一步」返回第 1 步改路径，已填内容保留）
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
    </script>`;
}

function openGlobalPanel(getActions, onUnavailable) {
    const remote = desktopRemote();
    if (!remote || !remote.BrowserWindow) {
        if (onUnavailable) onUnavailable();
        return null;
    }
    const current = remote.getCurrentWindow();
    const enabled = (getActions() || []).filter((action) => action.enabled !== false);
    const actions = enabled.map((action) => {
        const template = action.type === "template" ? (action.template || {}) : null;
        let location = null;
        let locationInputs = [];
        if (template) {
            const where = template.location || "notebook";
            if (where === "runtime" || (where === "notebook" && template.chooseFolder)) {
                location = {notebook: template.notebook || "", folder: template.folder || "/"};
                locationInputs = collectInputs(template.folder || "", []);
            }
        }
        return {
            id: action.id,
            name: action.name,
            inputs: collectInputsFromAction(action, [], [], enabled),
            location: location,
            locationInputs: locationInputs,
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
        webPreferences: {nodeIntegration: true, contextIsolation: false},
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
        } catch (e) { /* ignore */ }
    }
    const win = new remote.BrowserWindow(options);
    try {
        const remoteModule = "@electron" + "/remote/main";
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
        } catch (e) { /* ignore */ }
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
                const active = win.webContents && win.webContents.executeJavaScript
                    ? win.webContents.executeJavaScript("(()=>{const el=document.activeElement;const tag=el&&el.tagName?el.tagName:'';const menu=Number(window.__qaNativeMenu||0);return {tag:tag,menu:menu};})()")
                    : Promise.resolve({tag: "", menu: 0});
                Promise.resolve(active).then((tag) => {
                    const value = tag || {};
                    if (String(value.tag || "").toUpperCase() === "SELECT") return;
                    if (Date.now() - Number(value.menu || 0) < 900) return;
                    if (!win.isDestroyed()) win.close();
                }).catch(() => {
                    if (!win.isDestroyed()) win.close();
                });
            } catch (e) { /* ignore */ }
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

module.exports = {openGlobalPanel, isAppWindowFocused, panelHtml};
