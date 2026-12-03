importScripts('core.js','vault.js');
const K='workflows13'; let chain=Promise.resolve(); const serial=fn=>{const p=chain.then(fn,fn);chain=p.catch(()=>{});return p;};
async function load(){const ws=(await chrome.storage.local.get(K))[K]||{};for(const w of Object.values(ws)){w.config={...AC.DEFAULTS,...w.config};if(w.route)w.route=AC.route(w.route)||w.route;if(w.config.project)w.config.project=AC.project(w.config.project)?.url||w.config.project;if(w.pending?.route)w.pending.route=AC.route(w.pending.route)||w.pending.route;}return ws;}
async function save(ws){await chrome.storage.local.set({[K]:ws});}
const log=(w,msg)=>{w.logs=[{at:Date.now(),msg:String(msg).slice(0,500)},...(w.logs||[])].slice(0,100);w.updated=Date.now();};
const active=w=>w&&['running','waiting','migrating'].includes(w.status);
function notify(w,msg){if(w.config.notify)chrome.notifications.create({type:'basic',iconUrl:'icon.png',title:'FlowLoop: '+w.config.name,message:msg}).catch(()=>{});}
function pause(w,msg){w.status='paused';w.reason=msg;w.epoch++;log(w,msg);notify(w,msg);}
function fresh(config){return {id:crypto.randomUUID(),config:AC.validate(config),status:'paused',reason:'Not started',epoch:1,tab:null,route:'',count:0,ordinary:0,migrations:0,history:[],logs:[],checkpoint:'',snapshot:'',pending:null,consumed:'',checkpointDue:false,stage:'normal',retryCount:0,reloadCount:0,lastProgress:Date.now(),updated:Date.now()};}
function owned(ws,id,tab){const w=ws[id];if(!w||w.tab!==tab)throw Error('Workflow is not owned by this tab');return w;}
function bound(ws,tab){return Object.values(ws).find(w=>w.tab===tab);}
function verifyTab(w,tab){return tab&&AC.route(tab.url)===w.route;}
async function rebind(){const ws=await load(),tabs=await chrome.tabs.query({url:'https://chatgpt.com/*'});let used=new Set();for(const w of Object.values(ws)){if(!active(w))continue;if(!w.config.autoResume){pause(w,'Browser restarted; manual resume required');w.tab=null;continue;}const found=tabs.filter(t=>AC.route(t.url)===w.route&&!used.has(t.id));if(found.length===1){w.tab=found[0].id;used.add(w.tab);log(w,'Restored matching tab');}else{pause(w,'Could not uniquely restore saved conversation; select its tab and resume');w.tab=null;}}await save(ws);}
chrome.runtime.onStartup.addListener(()=>serial(rebind));
chrome.runtime.onInstalled.addListener(()=>chrome.alarms.create('health',{periodInMinutes:1}));
chrome.alarms.onAlarm.addListener(a=>{if(a.name!=='health')return;serial(async()=>{const ws=await load();for(const w of Object.values(ws)){if(!active(w))continue;if(w.tab==null){const ts=await chrome.tabs.query({url:'https://chatgpt.com/*'});const matches=ts.filter(t=>AC.route(t.url)===w.route&&!bound(ws,t.id));if(w.config.autoResume&&matches.length===1){w.tab=matches[0].id;log(w,'Recovered matching restored tab');}continue;}try{const t=await chrome.tabs.get(w.tab);if(t.discarded){log(w,'Browser discarded tab; waiting for tab restoration');}}catch{pause(w,'Workflow tab closed; reopen and resume');w.tab=null;}}await save(ws);});});
chrome.action.onClicked.addListener(()=>chrome.tabs.create({url:chrome.runtime.getURL('dashboard.html')}));
chrome.tabs.onRemoved.addListener(tab=>serial(async()=>{const ws=await load();const w=bound(ws,tab);if(w){if(active(w)){w.tab=null;w.reason='Tab closed or browser exited; awaiting restore';log(w,w.reason);}else w.tab=null;await save(ws);}}));
async function handle(m,s){const tab=s.tab?.id, internal=s.url?.startsWith(chrome.runtime.getURL(''));let ws=await load();let w=m.id?ws[m.id]:bound(ws,tab);const write=async(result)=>{await save(ws);return result;};
 if(m.op==='list'&&internal)return Object.values(ws);
 if(m.op==='tabs'&&internal)return (await chrome.tabs.query({url:'https://chatgpt.com/*'})).map(t=>({id:t.id,url:t.url,title:t.title}));
 if(m.op==='dashboard'){await chrome.tabs.create({url:chrome.runtime.getURL('dashboard.html')});return true;}
 if(m.op==='get'){return bound(ws,tab)||null;}
 if(m.op==='openSaved'&&!internal&&AC.url(s.tab?.url)){const x=ws[m.id];if(!x||!x.route)throw Error('This workflow has no saved conversation yet');if(!AC.url(x.route))throw Error('Invalid saved route');let t=null;if(x.tab!=null)try{t=await chrome.tabs.get(x.tab);}catch{}if(t&&AC.route(t.url)===x.route){await chrome.tabs.update(t.id,{active:true});return true;}await chrome.tabs.create({url:x.route,active:true});return true;}
 if(m.op==='choices'&&!internal&&AC.url(s.tab?.url)){return Object.values(ws).map(x=>({id:x.id,name:x.config.name,status:x.status,route:x.route,tab:x.tab===tab,elsewhere:x.tab!=null&&x.tab!==tab&&active(x),project:x.config.project,autoMigration:x.config.autoMigration,config:{prompt:x.config.prompt,delay:x.config.delay,max:x.config.max,markers:x.config.markers,timedBatch:x.config.timedBatch,uploadWaitSeconds:x.config.uploadWaitSeconds}}));}
 if(m.op==='create'&&internal){w=fresh(m.config);ws[w.id]=w;return write(w);}
 if(m.op==='start'){
   const tid=internal?Number(m.tab):tab;const t=await chrome.tabs.get(tid);if(!AC.url(t.url)||(!AC.conversation(t.url)&&!(w&&w.stage==='startup'&&AC.route(t.url)===w.config.project)))throw Error('Select an existing ChatGPT conversation or the saved migration project first');
   let existing=bound(ws,tid);if(existing&&existing.id!==m.id&&active(existing))throw Error('This tab already has an active workflow');
   if(m.id){w=ws[m.id];if(!w)throw Error('Workflow not found');if(w.config.project&&w.config.autoMigration&&!AC.inProject(t.url,w.config.project))throw Error('This tab is not in the saved workflow project');if(active(w)&&w.tab!=null&&w.tab!==tid)throw Error('Workflow already running in another tab');if(w.route&&AC.route(t.url)!==w.route)throw Error('Resume on the exact saved conversation, not another chat');if(w.pending)throw Error('Unconfirmed action: use Resolve pending in dashboard before resuming');}
   else if(existing){if(!internal)throw Error('Select the saved workflow by name before starting');if(active(existing))return existing;if(existing.pending)throw Error('Unconfirmed action: resolve it in dashboard');w=existing;w.config=AC.validate(m.config);}
   else{if(!internal&&Object.keys(ws).length)throw Error('Select a saved workflow first');w=fresh(m.config);ws[w.id]=w;}
   if(w.missingFiles)throw Error('Imported backup has missing files. Restore them and acknowledge in workflow manager.');
   if(existing&&existing.id!==w.id)existing.tab=null;
   w.tab=tid;w.route=AC.route(t.url);w.status='running';w.reason='Watching conversation';w.epoch++;w.lastProgress=Date.now();w.retryCount=0;w.reloadCount=0;log(w,'Started / resumed');return write(w);
 }
 if(m.op==='stopAll'&&internal){for(const x of Object.values(ws))if(active(x))pause(x,'Global emergency stop');return write(true);}
 if(!w)throw Error('No workflow');if(!internal)w=owned(ws,w.id,tab);
 if(m.op==='stop'){pause(w,'Stopped manually');return write(w);}
 if(m.op==='importContext'&&internal){if(active(w))throw Error('Pause first');w.checkpoint=String(m.checkpoint||'').slice(0,48000);w.snapshot=String(m.snapshot||'').slice(-36000);w.missingFiles=Number(m.missing)||0;return write(w);}
 if(m.op==='resetUploads'&&internal){if(active(w)||w.pending||w.stage!=='startup')throw Error('Pause an interrupted startup with no pending send first');w.uploaded=[];w.batchAttempt=null;log(w,'User reset upload journal after clearing composer attachments');return write(w);}
 if(m.op==='clearMissing'&&internal){if(active(w))throw Error('Pause first');w.missingFiles=0;return write(w);}
 if(m.op==='update'&&internal){if(active(w))throw Error('Pause before editing');w.config=AC.validate(m.config);return write(w);}
 if(m.op==='resolve'&&internal){if(active(w))throw Error('Pause first');if(!w.pending)throw Error('No pending action');if(m.confirmed){if(w.pending.kind==='startup'){const t=await chrome.tabs.get(w.tab);if(!AC.inProject(t.url,w.config.project)||!AC.conversation(t.url))throw Error('Cannot resolve startup: verified project conversation required');w.route=AC.route(t.url);w.stage='normal';}else if(w.pending.kind==='checkpoint'){w.checkpointDue=true;w.checkpointAtOrdinary=w.ordinary;}else{w.count++;w.ordinary++;}w.consumed=w.pending.assistantKey||'';}else{if(w.pending.kind==='startup')w.stage='startup';}w.pending=null;log(w,'User resolved pending action');return write(w);}
 if(m.op==='delete'&&internal){if(active(w))throw Error('Stop before deleting');for(const f of await Vault.all())if(f.workflow===w.id)await Vault.remove(f.id);delete ws[w.id];return write(true);}
 if(internal)throw Error('Unsupported dashboard request');
 if(!active(w)||m.epoch!==w.epoch)throw Error('Workflow stopped or changed');
 const senderRoute=AC.route(s.tab.url);const expected=w.route;
 const migrating=w.stage==='startup'||w.pending?.kind==='startup';
 if(senderRoute!==expected&&!(migrating&&AC.conversation(senderRoute)))throw Error('Unexpected navigation; stop and inspect');
 if(m.op==='progress'){if(senderRoute!==expected)throw Error('Wrong route');w.lastProgress=Date.now();return write(w);}
 if(m.op==='snapshot'){if(senderRoute!==expected)throw Error('Wrong route');if(w.config.capture&&String(m.snapshot||'').trim())w.snapshot=String(m.snapshot).slice(-36000);if(m.checkpoint&&w.checkpointDue){w.checkpoint=String(m.checkpoint).slice(0,48000);w.checkpointDue=false;log(w,'Saved structured checkpoint');}return write(w);}
 if(m.op==='pause'){pause(w,m.reason);return write(w);}
 if(m.op==='wait'){w.status='waiting';w.reason=String(m.reason);w.waitType=m.type||'quota';log(w,w.reason);notify(w,w.reason);return write(w);}
 if(m.op==='unwait'){w.status=w.stage==='startup'?'migrating':'running';w.reason='Limit no longer visible';w.waitType='';log(w,w.reason);return write(w);}
 if(m.op==='journal'){if(w.status==='waiting'||w.pending)throw Error('Pending action or waiting');if(w.config.max&&w.count>=w.config.max&&m.kind==='continue')throw Error('Maximum reached');w.pending={kind:m.kind,userKey:m.userKey,assistantKey:m.assistantKey,at:Date.now(),route:senderRoute};log(w,'Journaled '+m.kind+' before click');return write(w);}
 if(m.op==='confirm'){if(!w.pending)throw Error('No journal');const p=w.pending;if(p.kind==='startup'){if(!AC.conversation(senderRoute)||!m.projectVerified){pause(w,'New chat project membership could not be verified; inspect manually');return write(w);}w.route=senderRoute;w.stage='normal';w.status='running';w.reason='Migrated successfully';w.history.push({url:senderRoute,at:Date.now()});notify(w,'New project conversation started');}else if(p.kind==='checkpoint'){w.checkpointDue=true;w.checkpointAtOrdinary=w.ordinary;}else{w.count++;w.ordinary++;}w.consumed=p.assistantKey;w.pending=null;w.lastProgress=Date.now();w.retryCount=0;w.reloadCount=0;log(w,'Confirmed '+p.kind);return write(w);}
 if(m.op==='beginBatch'||m.op==='batchDispatched'||m.op==='adoptBatch'){
   if(w.stage!=='startup'||senderRoute!==w.config.project||!w.config.timedBatch||w.pending||w.status==='waiting')throw Error('Batch operation outside verified startup');
   if(typeof m.documentToken!=='string'||!m.documentToken||m.documentToken.length>128)throw Error('Invalid batch document');
   if(m.op==='beginBatch'){if(w.batchAttempt||(w.uploaded||[]).length)throw Error('Previous attachment attempt exists; review existing draft or clear and reset journal');w.batchAttempt={documentToken:m.documentToken,state:'prepared',count:Number(m.count)||0,at:Date.now()};log(w,'Prepared timed attachment batch (not verified)');}
   if(m.op==='batchDispatched'){if(w.batchAttempt?.documentToken!==m.documentToken||w.batchAttempt?.state!=='prepared')throw Error('Missing batch journal');w.batchAttempt.state='dispatched';w.batchAttempt.at=Date.now();log(w,'Batch dispatched; upload acceptance not verified');}
   if(m.op==='adoptBatch'){w.batchAttempt={documentToken:m.documentToken,state:'dispatched',count:Number(m.count)||0,at:Date.now()};log(w,'User chose to reuse existing draft without filename checks');}
   return write(w);
 }
 if(m.op==='uploadConfirmed'){if(w.stage!=='startup'||senderRoute!==w.config.project)throw Error('Wrong project for upload record');w.uploaded=[...new Set([...(w.uploaded||[]),m.file])];return write(w);}
 if(m.op==='files'){if(w.stage!=='startup'||senderRoute!==w.config.project)throw Error('File access is limited to verified project startup');return (await Vault.all()).filter(f=>f.workflow===w.id).map(Vault.meta);}
 if(m.op==='chunk'){if(w.stage!=='startup'||senderRoute!==w.config.project)throw Error('Wrong project for file access');const f=await Vault.get(m.file);if(!f||f.workflow!==w.id)throw Error('File not in workflow');const a=new Uint8Array(await f.blob.slice(m.offset,m.offset+262144).arrayBuffer());let text='';for(let i=0;i<a.length;i+=8192)text+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(text);}
 if(m.op==='retry'){if(!w.config.autoRetry||w.retryCount>=w.config.retries){pause(w,'Retry limit reached');return write(w);}w.retryCount++;log(w,'Authorized retry '+w.retryCount);return write(w);}
 if(m.op==='reload'){if(!w.config.autoReload||w.reloadCount>=w.config.retries||w.pending){pause(w,'Reload blocked or retry budget exhausted');return write(w);}w.reloadCount++;w.lastProgress=Date.now();log(w,'Reload requested: '+m.reason);await save(ws);await chrome.tabs.reload(tab);return w;}
 if(m.op==='migrate'){
   if(w.pending||!w.config.autoMigration||!AC.project(w.config.project)||w.migrations>=w.config.maxMigrations){pause(w,'Migration blocked: configuration, pending submission or migration limit');return write(w);}
   if(!m.projectVerified){pause(w,'Current conversation not verified in configured project; no context transferred');return write(w);}
   w.previous=w.route;w.history.push({url:w.route,at:Date.now(),reason:'conversation limit'});w.route=w.config.project;w.migrations++;w.status='migrating';w.stage='startup';w.checkpointDue=false;w.uploaded=[];w.batchAttempt=null;w.reason='Opening configured project';w.epoch++;w.consumed='';w.retryCount=0;w.reloadCount=0;w.lastProgress=Date.now();log(w,w.reason);
   if(w.config.newTab){const t=await chrome.tabs.create({url:'about:blank',active:false});w.tab=t.id;}await save(ws);await chrome.tabs.update(w.tab,{url:w.route});return w;
 }
 throw Error('Unknown operation');
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{if(!m||typeof m.op!=='string')return;serial(()=>handle(m,s)).then(data=>reply({ok:true,data}),e=>reply({ok:false,error:e.message}));return true;});
