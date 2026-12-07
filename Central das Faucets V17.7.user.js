// ==UserScript==
// @name         Central de Faucets V17
// @version      17.7
// @description  Até 10 slots, pausa por plataforma, intervalo aleatório, tarefas, estatísticas e controle de inatividade.
// @author       FuBu
// @icon         data:image/jpeg;base64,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
// @match        *://*/*
// @grant        GM_getTabs
// @grant        GM_getTab
// @grant        GM_saveTab
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_openInTab
// @grant        GM_addValueChangeListener
// @grant        window.close
// @noframes
// @run-at       document-idle
// ==/UserScript==

(function () {
'use strict';

const BUILD=15, BUILD_ID='faucet-central-v15-20260907';
const CENTRAL_URL='https://example.com/';
const TICK=1000, LOCK_TIMEOUT=8000, LOCK_HEARTBEAT=2000;
const CLOSE_TIMEOUT=12000, CLOSE_RETRY=1200;
const HB_MS=800, HB_STALE=4000, RECOVERY_GRACE=5500;
const NEXT_DELAY=3000;
const DEFAULT_MAX=15*60*1000;
const DEFAULT_INACTIVITY=2*60*1000;
const ACTIVITY_THROTTLE=1000;
const OWNER_PREFIX='FCV13_OWNER:';
const LAUNCH_PARAM='fc_launch';
const DEFAULT_TASKS={faucet:true,madfaucet:false,ptc:false,shortlinks:false,dice:false,outros:false};
const TASK_LABELS={faucet:'Faucet',madfaucet:'Mad Faucet',ptc:'PTC',shortlinks:'Shortlinks',dice:'Dice',outros:'Outros'};
const EXTERNAL_TASK_GRACE=10*60*1000;
const MAX_SLOTS=10;
const DEFAULT_CONCURRENCY=2;

const PICK_FAUCET_DETECTOR={
 modo:'live',
 textosObrigatorios:['success!','you got'],
 regexEvento:/success!\s*you got\s+([0-9]+(?:[.,][0-9]+)?)\s+([a-z0-9]+)!/i,
 grupoGanho:1,
 grupoUnidade:2,
 rotasPermitidas:['/faucet.php','/faucet']
};

const PLATAFORMAS=[
 {nome:'earnbitmoon',url:'https://earnbitmoon.club/',minutos:5,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['congratulations','you won'],regexEvento:/you won\s+([0-9]+(?:[.,][0-9]+)?)\s+Coins\b/i,grupoGanho:1,unidade:'Coins',rotasBloqueadas:['/ptc.html']}},
 {nome:'simplebits',url:'https://simplebits.io/dashboard',minutos:30,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['you just received','tokens'],regexEvento:/you just received\s+([0-9]+(?:[.,][0-9]+)?)\s+Tokens/i,grupoGanho:1,unidade:'Tokens',rotasPermitidas:['/dashboard','/faucet']}}, {nome:'LitePick',url:'https://litepick.io/faucet.php',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {id:'bchpick',nome:'BCHPick',url:'https://bchpick.io/faucet.php',minutos:60,ativo:true,executarPadrao:false,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {id:'suipick',nome:'SuiPick',url:'https://suipick.io/faucet.php',minutos:60,ativo:true,executarPadrao:false,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'SolPick',url:'https://solpick.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'Polpick',url:'https://polpick.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {id:'ourcoincash',nome:'Ourcoincash',url:'https://ourcoincash.xyz/faucet',minutos:5,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['good job!','has been added to your balance'],regexEvento:/([0-9]+(?:[.,][0-9]+)?)\s+coins?\s+has been added to your balance/i,grupoGanho:1,unidade:'coins',rotasPermitidas:['/faucet']}},
 {nome:'free-bonk',url:'https://free-bonk.com/',minutos:5,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['good job!','has been added to your balance'],regexEvento:/([0-9]+(?:[.,][0-9]+)?)\s*(?:Ł|LTC)?\s*has been added to your balance/i,grupoGanho:1,unidade:'LTC'}},
 {nome:'dogepick',url:'https://dogepick.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'tronpick',url:'https://tronpick.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'bnbpick',url:'https://bnbpick.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'xrplux',url:'https://xrplux.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'btclux',url:'https://btclux.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'shibalux',url:'https://shibalux.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'tronlux',url:'https://tronlux.io/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {nome:'tonpick',url:'https://tonpick.game/',minutos:60,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:true,outros:false},detectarColeta:PICK_FAUCET_DETECTOR},
 {id:'earnsolana',nome:'earnsolana',url:'https://earnsolana.xyz/dashboard',minutos:1,ativo:true,tarefasPadrao:{faucet:true,ptc:false,shortlinks:false,dice:false,outros:false}},
 {nome:'cryptojunkie',url:'https://cryptojunkie.net/',minutos:10,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['wow!','your lucky number was','and you won','faucet tokens!'],regexEvento:/wow!.*?your lucky number was\s+[0-9,]+\s+and you won\s+([0-9]+(?:[.,][0-9]+)?)\s+Faucet Tokens!/i,grupoGanho:1,unidade:'Faucet Tokens'}},
 {id:'cryptoclics',nome:'cryptoclics',url:'https://cryptoclics.com/faucet.html',minutos:10,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['congratulations','you won'],regexEvento:/congratulations.*you won\s+([0-9]+(?:[.,][0-9]+)?)\s+(\w+)/i,grupoGanho:1,grupoUnidade:2,rotasPermitidas:['/faucet.html','/faucet']}},
 {id:'freeltc',nome:'freeltc',url:'https://freeltc.fun',minutos:5,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:false,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['Good job!'],regexEvento:/Good job!.*\s+([0-9]+(?:[.,][0-9]+)?)\s+(\w+)/i,grupoGanho:1,grupoUnidade:2,rotasPermitidas:['/faucet.html','/faucet']}},
 {id:'cryptofaucetgo',nome:'cryptofaucetgo',url:'https://crypto-faucet-go.com/faucet.html',minutos:10,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['congratulations','you won'],regexEvento:/congratulations.*you won\s+([0-9]+(?:[.,][0-9]+)?)\s+(\w+)/i,grupoGanho:1,grupoUnidade:2,rotasPermitidas:['/faucet.html','/faucet']}},
 {id:'freesolana',nome:'freesolana',url:'https://freesolana.top/dashboard',minutos:5,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['Good job!'],regexEvento:/Good job!.*\s+([0-9]+(?:[.,][0-9]+)?)\s+(\w+)/i,grupoGanho:1,grupoUnidade:2,rotasPermitidas:['/faucet.html','/faucet']}},
 {id:'firefaucet',nome:'firefaucet',url:'https://firefaucet.win/',minutos:30,ativo:true,tarefasPadrao:{faucet:true,ptc:true,shortlinks:true,dice:false,outros:false},detectarColeta:{modo:'live',textosObrigatorios:['Good job!'],regexEvento:/Good job!.*\s+([0-9]+(?:[.,][0-9]+)?)\s+(\w+)/i,grupoGanho:1,grupoUnidade:2,rotasPermitidas:['/faucet.html','/faucet']}}
];

const KP='faucetCentral_v2_';
const K_RUNNING=KP+'running', K_LOCK=KP+'controllerLock', K_BUILD=KP+'preferredBuild';
const K_LAST=KP+'lastFinished', K_FINAL=KP+'finalizedRecentV6';
const K_ACTIVE_LEGACY=KP+'active', K_HB_LEGACY=KP+'tabHeartbeat', K_NEXT_OPEN_LEGACY=KP+'nextOpenNotBeforeV8';
const K_CONCURRENCY=KP+'concurrencyV13';
const K_V13_TASKS=KP+'v13PlatformTasksConfigured';
const K_V13_STATE_MIGRATED=KP+'v13SlotsMigrated';
const slotKey=i=>KP+'activeSlotV13_'+i;
const hbKey=i=>KP+'tabHeartbeatV13_'+i;
const slotNextKey=i=>KP+'nextOpenV13_'+i;

const instanceId=globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const tabControls=Array(MAX_SLOTS).fill(null);
const finishing=new Set();
let controller=false, foreignLock=null, modalOpen=false, lastActivityWrite=0, selectOpen=false;
// v16.4 — barra de pesquisa de plataformas
let searchText='', searchComposing=false;
try{searchText=sessionStorage.getItem('central_search')||''}catch(e){}
function saveSearch(){try{sessionStorage.setItem('central_search',searchText)}catch(e){}}
function normSearch(v){return String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}

function normUrl(u){try{return new URL(u)}catch{return null}}
function normText(v){return String(v||'').toLowerCase().replace(/\s+/g,' ').trim()}
function cloneRx(r){return r instanceof RegExp?new RegExp(r.source,r.flags.replace(/g/g,'')):null}
function escapeHtml(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;')}
function dateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function randomToken(){return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`}

function parseNum(raw){
 if(raw==null)return null;
 let t=String(raw).trim().replace(/\s/g,'');if(!t)return null;
 if(t.includes('.')&&t.includes(',')){
  t=t.lastIndexOf(',')>t.lastIndexOf('.')?t.replace(/\./g,'').replace(',','.'):t.replace(/,/g,'');
 }else if(t.includes(','))t=t.replace(',','.');
 t=t.replace(/[^0-9.+-]/g,'');
 const n=Number(t);return Number.isFinite(n)?n:null;
}

function parseDuration(v,allowZero=false){
 if(typeof v==='number'&&Number.isFinite(v)){
  if(v===0&&allowZero)return 0;
  return v>0?Math.floor(v)*1000:null;
 }
 const t=String(v??'').trim();if(!t)return null;
 if(/^\d+$/.test(t)){
  const s=Number(t);
  if(s===0&&allowZero)return 0;
  return s>0?s*1000:null;
 }
 const p=t.split(':').map(Number);
 if(p.some(n=>!Number.isFinite(n)))return null;
 let total=null;
 if(p.length===2){
  const[m,s]=p;
  if(m<0||s<0||s>59)return null;
  total=m*60+s;
 }
 if(p.length===3){
  const[h,m,s]=p;
  if(h<0||m<0||m>59||s<0||s>59)return null;
  total=h*3600+m*60+s;
 }
 if(total==null)return null;
 if(total===0&&allowZero)return 0;
 return total>0?total*1000:null;
}

function fmt(ms){
 ms=Math.max(0,Number(ms)||0);
 const ts=Math.ceil(ms/1000),h=Math.floor(ts/3600),m=Math.floor((ts%3600)/60),s=ts%60;
 return h>0?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function fmtSetting(ms){return Number(ms)===0?'00:00':fmt(ms)}
function fmtClock(ts){return ts?new Date(ts).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'}):'--:--:--'}
function fmtGain(n){n=Number(n);return Number.isFinite(n)?n.toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:8}):'0'}
function fmtGainMap(map){
 const e=Object.entries(map||{}).filter(([,v])=>Number.isFinite(Number(v))&&Number(v)!==0);
 return e.length?e.map(([u,v])=>`${fmtGain(v)} ${u}`).join(' + '):'—';
}

function pkey(p){
 if(p.id&&String(p.id).trim())return String(p.id).trim().toLowerCase().replace(/[^a-z0-9_-]+/g,'_');
 const raw=String(p.url||p.nome||'platform');
 let h=2166136261;
 for(let i=0;i<raw.length;i++){h^=raw.charCodeAt(i);h=Math.imul(h,16777619)}
 return'p_'+(h>>>0).toString(16);
}

const nextKey=p=>KP+'next_'+pkey(p);
const statsKey=p=>KP+'stats_'+pkey(p);
const enabledKey=p=>KP+'executionEnabled_'+pkey(p);
const posKey=p=>KP+'overlayPosition_'+pkey(p);
const cfgKey=p=>KP+'runtimeConfigV9_'+pkey(p);

function validP(p){
 const u=normUrl(p?.url);
 return !!p&&p.ativo!==false&&!!p.nome&&Number(p.minutos)>0&&!!u&&(u.protocol==='http:'||u.protocol==='https:');
}

const valid=PLATAFORMAS.filter(validP);
const byKey=k=>valid.find(p=>pkey(p)===k)||null;

function currentPlatform(){
 const h=normUrl(location.href);
 return h?valid.find(p=>normUrl(p.url)?.origin===h.origin)||null:null;
}

function normalizeTasks(v){
 const s=v&&typeof v==='object'?v:{};
 return {
  faucet:s.faucet!=null?s.faucet!==false:DEFAULT_TASKS.faucet,
  madfaucet:s.madfaucet===true,
  ptc:s.ptc!=null?s.ptc!==false:DEFAULT_TASKS.ptc,
  shortlinks:s.shortlinks!=null?s.shortlinks!==false:DEFAULT_TASKS.shortlinks,
  dice:s.dice!=null?s.dice!==false:DEFAULT_TASKS.dice,
  outros:s.outros!=null?s.outros!==false:DEFAULT_TASKS.outros
 };
}

function defaultCfg(p){
 return {
  cooldownMinutes:Number(p.minutos),
  cooldownMaxMinutes:Number(p.minutos),
  madFaucetMode:'message',
  madFaucetMessage:'Mad Faucet Concluído',
  madFaucetPath:'/madfaucet',
  autoRest:false,
  blockAdlinkDuplicates:false,
  workMs:0,
  restMs:60*60000,
  maxSessionMs:DEFAULT_MAX,
  inactivityMs:DEFAULT_INACTIVITY,
  tasks:normalizeTasks(p.tarefasPadrao||DEFAULT_TASKS)
 };
}

function getCfg(p){
 const d=defaultCfg(p),r=GM_getValue(cfgKey(p),null);
 if(!r||typeof r!=='object')return d;
 const c=Number(r.cooldownMinutes),m=Number(r.maxSessionMs),i=Number(r.inactivityMs);
 return {
  cooldownMinutes:Number.isFinite(c)&&c>0?c:d.cooldownMinutes,
  cooldownMaxMinutes:Math.max(Number.isFinite(c)&&c>0?c:d.cooldownMinutes,Number(r.cooldownMaxMinutes)||c||d.cooldownMinutes),
  madFaucetMode:r.madFaucetMode==='manual'?'manual':'message',
  madFaucetMessage:String(r.madFaucetMessage||'Mad Faucet Concluído'),
  madFaucetPath:String(r.madFaucetPath||'/madfaucet'),
  autoRest:r.autoRest===true,
  blockAdlinkDuplicates:r.blockAdlinkDuplicates===true,
  workMs:Math.max(0,Number(r.workMs)||0),
  restMs:Math.max(1,Number(r.restMs)||d.restMs),
  maxSessionMs:Number.isFinite(m)&&m>=0?m:d.maxSessionMs,
  inactivityMs:Number.isFinite(i)&&i>=0?i:d.inactivityMs,
  tasks:normalizeTasks(r.tasks)
 };
}

function saveCfg(p,c){
 const n={
  cooldownMinutes:Number(c.cooldownMinutes),
  cooldownMaxMinutes:Number(c.cooldownMaxMinutes??c.cooldownMinutes),
  madFaucetMode:c.madFaucetMode==='manual'?'manual':'message',
  madFaucetMessage:String(c.madFaucetMessage||'Mad Faucet Concluído'),
  madFaucetPath:String(c.madFaucetPath||'/madfaucet'),
  autoRest:c.autoRest===true,
  blockAdlinkDuplicates:c.blockAdlinkDuplicates===true,
  workMs:Number(c.workMs??0),
  restMs:Number(c.restMs??3600000),
  maxSessionMs:Math.max(0,Number(c.maxSessionMs)||0),
  inactivityMs:Math.max(0,Number(c.inactivityMs)||0),
  tasks:normalizeTasks(c.tasks)
 };
 if(!Number.isFinite(n.cooldownMinutes)||n.cooldownMinutes<=0)throw new Error('Cooldown inválido.');
 if(!Number.isFinite(n.cooldownMaxMinutes)||n.cooldownMaxMinutes<n.cooldownMinutes)throw new Error('Intervalo máximo deve ser maior ou igual ao mínimo.');
 if(!Number.isFinite(n.workMs)||n.workMs<0||!Number.isFinite(n.restMs)||n.restMs<=0)throw new Error('Tempos de pausa inválidos.');
 if(!Object.values(n.tasks).some(Boolean))throw new Error('Selecione pelo menos uma tarefa.');
 const old=getCfg(p);
 GM_setValue(cfgKey(p),n);
 if(old.workMs!==n.workMs||old.restMs!==n.restMs)GM_deleteValue(restKey(p));
 return n;
}

function resetCfg(p){GM_deleteValue(cfgKey(p));GM_deleteValue(restKey(p))}
function tasksText(t){
 const a=Object.entries(normalizeTasks(t)).filter(([,on])=>on).map(([k])=>TASK_LABELS[k]);
 return a.length?a.join(' • '):'Nenhuma';
}
function enabled(p){return p?.ativo!==false&&GM_getValue(enabledKey(p),p.executarPadrao!==false)!==false}
function setEnabled(p,v){if(p&&p.ativo!==false)GM_setValue(enabledKey(p),!!v)}
function setAllEnabled(v){valid.forEach(p=>setEnabled(p,v))}
function getConcurrency(){
 const n=Number(GM_getValue(K_CONCURRENCY,DEFAULT_CONCURRENCY));
 return Number.isInteger(n)&&n>=1&&n<=MAX_SLOTS?n:DEFAULT_CONCURRENCY;
}
function setConcurrency(n){
 GM_setValue(K_CONCURRENCY,Math.max(1,Math.min(MAX_SLOTS,Math.round(Number(n)||DEFAULT_CONCURRENCY))));
}

function migrateV13PlatformConfigs(){
 if(GM_getValue(K_V13_TASKS,false)===true)return;
 for(const p of valid){
  const wanted=normalizeTasks(p.tarefasPadrao||DEFAULT_TASKS);
  const raw=GM_getValue(cfgKey(p),null);
  if(raw&&typeof raw==='object'){
   const current=getCfg(p),merged={...current.tasks};
   for(const k of Object.keys(TASK_LABELS))if(wanted[k]===true)merged[k]=true;
   saveCfg(p,{...current,tasks:merged});
  }
 }
 GM_setValue(K_V13_TASKS,true);
}

function isLauncher(){
 const c=normUrl(CENTRAL_URL),h=normUrl(location.href);
 return !!c&&!!h&&h.origin===c.origin&&h.pathname===c.pathname&&h.searchParams.get(LAUNCH_PARAM)==='1';
}

function isCentral(){
 const c=normUrl(CENTRAL_URL),h=normUrl(location.href);
 return !!c&&!!h&&h.searchParams.get(LAUNCH_PARAM)!=='1'&&h.origin===c.origin&&h.pathname===c.pathname;
}

function ownerName(t){return OWNER_PREFIX+String(t||'')}
function ownerToken(){
 const n=String(window.name||'');
 const prefixes=[OWNER_PREFIX,'FCV12_OWNER:','FCV11_OWNER:','FCV10_OWNER:','FCV8_OWNER:'];
 for(const p of prefixes)if(n.startsWith(p))return n.slice(p.length);
 return '';
}
function isOwner(a){return !!a?.tabToken&&ownerToken()===String(a.tabToken)}
// V16.12: guardar a identidade desta aba, inclusive entre domínios que limpam window.name.
const TAB_OWNER_KEY='faucetCentralTabOwner';
const TAB_PROBE_KEY='faucetCentralTabProbe';
function findNativeTabId(probe,done,retries=4){
 if(typeof GM_getTabs!=='function'){done('');return;}
 try{
  GM_getTabs(tabs=>{
   const ids=Object.entries(tabs||{}).filter(([,data])=>data?.[TAB_PROBE_KEY]===probe).map(([id])=>String(id));
   if(ids.length===1){done(ids[0]);return;}
   if(retries>0)setTimeout(()=>findNativeTabId(probe,done,retries-1),60);
   else done('');
  });
 }catch(_){done('');}
}
function restoreOwnerByNativeTab(tab,done){
 if(typeof GM_getTabs!=='function'||typeof GM_saveTab!=='function'){done(null);return;}
 const probe=randomToken();
 try{
  GM_saveTab({...tab,[TAB_PROBE_KEY]:probe});
  findNativeTabId(probe,id=>{
   if(!id){done(null);return;}
   const now=Date.now();
   const matches=allSlots().filter(a=>a&&!a.closeRequestedAt&&a.ownerBrowserTabId===id&&
    Number(a.ownerBrowserTabRecordedAt)>0&&now>=Number(a.ownerBrowserTabRecordedAt)&&
    now-Number(a.ownerBrowserTabRecordedAt)<=EXTERNAL_TASK_GRACE+60000);
   // Nunca escolher um slot só porque ele está aguardando Shortlink.
   done(matches.length===1?findSession(matches[0].sessionId):null);
  });
 }catch(_){done(null);}
}
function persistTabOwner(a){
 if(!a?.tabToken||!a.sessionId||typeof GM_getTab!=='function'||typeof GM_saveTab!=='function')return;
 GM_getTab(tab=>{
  const current=findByToken(a.tabToken);
  if(!current||current.active.sessionId!==a.sessionId)return;
  const data=tab&&typeof tab==='object'?tab:{};
  data[TAB_OWNER_KEY]={token:String(a.tabToken),sessionId:a.sessionId,platformKey:a.platformKey};
  const probe=randomToken();
  if(typeof GM_getTabs==='function')data[TAB_PROBE_KEY]=probe;
  GM_saveTab(data);
  findNativeTabId(probe,id=>{
   if(!id)return;
   const current=getActiveBySession(a.sessionId);
   if(!current||current.closeRequestedAt||String(current.tabToken)!==String(a.tabToken))return;
   current.ownerBrowserTabId=id;
   current.ownerBrowserTabRecordedAt=Date.now();
   saveSession(current);
  });
 });
}
function restoreTabOwner(done){
 if(typeof GM_getTab!=='function'){done(null);return;}
 GM_getTab(tab=>{
  const saved=tab?.[TAB_OWNER_KEY];
  const hit=saved&&findByToken(saved.token);
  if(hit&&hit.active.sessionId===saved.sessionId&&hit.active.platformKey===saved.platformKey){
   done(hit);return;
  }
  // Não reutilizar sessão encerrada ou slot atribuído a outra plataforma.
  if(saved&&typeof GM_saveTab==='function'){
   const clean={...tab};delete clean[TAB_OWNER_KEY];GM_saveTab(clean);
  }
  const recovery=tab&&typeof tab==='object'?{...tab}:{};
  delete recovery[TAB_OWNER_KEY];
  restoreOwnerByNativeTab(recovery,done);
 });
}
function claim(a){
 if(!a?.tabToken)return false;
 try{window.name=ownerName(a.tabToken);const owned=isOwner(a);if(owned)persistTabOwner(a);return owned}catch{return false}
}

function getSlot(i){const v=GM_getValue(slotKey(i),null);return v&&typeof v==='object'?v:null}
function setSlot(i,v){v?GM_setValue(slotKey(i),v):GM_deleteValue(slotKey(i))}
function allSlots(){return Array.from({length:MAX_SLOTS},(_,i)=>getSlot(i))}
function findSession(sid){
 if(!sid)return null;
 for(let i=0;i<MAX_SLOTS;i++){
  const a=getSlot(i);
  if(a&&a.sessionId===sid)return{slot:i,active:a};
 }
 return null;
}
function findByToken(tok){
 if(!tok)return null;
 for(let i=0;i<MAX_SLOTS;i++){
  const a=getSlot(i);
  if(a&&String(a.tabToken||'')===String(tok))return{slot:i,active:a};
 }
 return null;
}
function getActiveBySession(sid){return findSession(sid)?.active||null}
function saveSession(a){
 if(!a)return false;
 const i=Number(a.slotIndex);
 if(!Number.isInteger(i)||i<0||i>=MAX_SLOTS)return false;
 setSlot(i,a);return true;
}
function getRunning(){return GM_getValue(K_RUNNING,true)!==false}
function setRunning(v){GM_setValue(K_RUNNING,!!v)}
function getHB(aOrSlot){
 const i=typeof aOrSlot==='number'?aOrSlot:Number(aOrSlot?.slotIndex);
 if(!Number.isInteger(i)||i<0||i>=MAX_SLOTS)return null;
 const v=GM_getValue(hbKey(i),null);
 return v&&typeof v==='object'?v:null;
}
function clearHBForSlot(i,sid=null){
 const h=getHB(i);
 if(!sid||!h||h.sessionId===sid)GM_deleteValue(hbKey(i));
}
function slotNextOpen(i){
 const n=Number(GM_getValue(slotNextKey(i),0));
 return Number.isFinite(n)?n:0;
}
function setSlotNextOpen(i,ts){GM_setValue(slotNextKey(i),Math.max(0,Number(ts)||0))}
// Dois modelos de painel VM: LUX/outros e Família Free/USDpick.
function getVmStatusElement(){
 return document.getElementById('jc-status')||document.getElementById('fubu-status');
}

function heartbeat(a,extra={}){
 if(!a?.sessionId||!Number.isInteger(Number(a.slotIndex)))return;
 // Lê o painel VM (#jc-status ou #fubu-status) na mesma aba da plataforma
 const jcEl=getVmStatusElement();
 const statusMsg=jcEl?jcEl.textContent.trim().replace(/^⚡\s*/,''):'';
 GM_setValue(hbKey(Number(a.slotIndex)),{
  sessionId:a.sessionId,
  slotIndex:Number(a.slotIndex),
  platformKey:a.platformKey,
  tabToken:a.tabToken||'',
  buildVersion:BUILD,
  at:Date.now(),
  href:location.href,
  ownerWindow:isOwner(a),
  statusMsg,
  ...extra
 });
}
function launcherUrl(a){
 const u=new URL(CENTRAL_URL);
 u.searchParams.set(LAUNCH_PARAM,'1');
 u.searchParams.set('slot',String(a.slotIndex));
 u.searchParams.set('session',a.sessionId);
 u.searchParams.set('token',a.tabToken);
 return u.href;
}

function migrateLegacyV12State(){
 if(GM_getValue(K_V13_STATE_MIGRATED,false)===true)return;
 const legacy=GM_getValue(K_ACTIVE_LEGACY,null);
 if(legacy&&typeof legacy==='object'&&!getSlot(0)&&!getSlot(1)){
  legacy.slotIndex=0;
  legacy.buildVersion=BUILD;
  setSlot(0,legacy);
  const oldHb=GM_getValue(K_HB_LEGACY,null);
  if(oldHb&&oldHb.sessionId===legacy.sessionId)GM_setValue(hbKey(0),{...oldHb,slotIndex:0,buildVersion:BUILD});
  const oldNext=Number(GM_getValue(K_NEXT_OPEN_LEGACY,0));
  if(Number.isFinite(oldNext)&&oldNext>0)setSlotNextOpen(0,oldNext);
 }
 GM_deleteValue(K_ACTIVE_LEGACY);
 GM_deleteValue(K_HB_LEGACY);
 GM_setValue(K_V13_STATE_MIGRATED,true);
}

function runLauncher(){
 const h=new URL(location.href);
 const sid=String(h.searchParams.get('session')||'');
 const tok=String(h.searchParams.get('token')||'');
 const hit=findSession(sid),a=hit?.active;
 if(!a||!tok||String(a.tabToken||'')!==tok){
  document.body.innerHTML='<h3 style="font-family:Arial;padding:20px">Sessão inválida ou encerrada.</h3>';
  return;
 }
 claim(a);heartbeat(a,{launcher:true});
 const p=byKey(a.platformKey);
 if(p)location.replace(p.url);
}

function setupHandshake(){
 window.addEventListener('message',ev=>{
  const d=ev.data;
  if(!d||d.type!=='FCV13_WHOAMI')return;
  const a=getActiveBySession(d.sessionId);
  if(!a||!a.tabToken)return;
  try{ev.source?.postMessage({type:'FCV13_OWNER_REPLY',sessionId:a.sessionId,tabToken:a.tabToken},'*')}catch{}
 });
}

function recoverFromOpener(a,cb){
 if(!a?.sessionId||!a?.tabToken||!window.opener)return;
 let done=false;
 const fn=ev=>{
  const d=ev.data;
  if(done||!d||d.type!=='FCV13_OWNER_REPLY'||d.sessionId!==a.sessionId||d.tabToken!==a.tabToken)return;
  done=true;
  window.removeEventListener('message',fn);
  claim(a);cb?.();
 };
 window.addEventListener('message',fn);
 try{window.opener.postMessage({type:'FCV13_WHOAMI',sessionId:a.sessionId},'*')}
 catch{window.removeEventListener('message',fn);return}
 setTimeout(()=>{if(!done)window.removeEventListener('message',fn)},700);
}

// ESTATÍSTICAS

function emptyStats(){
 return {
  totalEntries:0,totalCollections:0,totalMissed:0,
  todayDate:dateKey(),todayEntries:0,todayCollections:0,todayMissed:0,
  totalAutomaticCollections:0,totalManualCollections:0,
  todayAutomaticCollections:0,todayManualCollections:0,
  totalGainByUnit:{},todayGainByUnit:{},
  lastGainValue:0,lastGainUnit:'',lastEntryAt:0,lastCollectionAt:0,
  recentEntrySessionIds:[],recentCollectionSessionIds:[],recentMissedSessionIds:[]
 };
}
function trim(a){return(Array.isArray(a)?a.filter(Boolean):[]).slice(-200)}

function getStats(p){
 const k=statsKey(p),r=GM_getValue(k,null);
 const s=r&&typeof r==='object'?{...emptyStats(),...r}:emptyStats();
 s.totalGainByUnit=s.totalGainByUnit&&typeof s.totalGainByUnit==='object'?s.totalGainByUnit:{};
 s.todayGainByUnit=s.todayGainByUnit&&typeof s.todayGainByUnit==='object'?s.todayGainByUnit:{};
 s.recentEntrySessionIds=trim(s.recentEntrySessionIds);
 s.recentCollectionSessionIds=trim(s.recentCollectionSessionIds);
 s.recentMissedSessionIds=trim(s.recentMissedSessionIds);
 if(s.todayDate!==dateKey()){
  s.todayDate=dateKey();
  s.todayEntries=0;s.todayCollections=0;s.todayMissed=0;
  s.todayAutomaticCollections=0;s.todayManualCollections=0;
  s.todayGainByUnit={};
  GM_setValue(k,s);
 }
 return s;
}
function saveStats(p,s){
 s.recentEntrySessionIds=trim(s.recentEntrySessionIds);
 s.recentCollectionSessionIds=trim(s.recentCollectionSessionIds);
 s.recentMissedSessionIds=trim(s.recentMissedSessionIds);
 GM_setValue(statsKey(p),s);
}
function entry(p,id){
 const s=getStats(p);
 if(id&&s.recentEntrySessionIds.includes(id))return false;
 s.totalEntries++;s.todayEntries++;s.lastEntryAt=Date.now();
 if(id)s.recentEntrySessionIds.push(id);
 saveStats(p,s);return true;
}
function rollbackEntry(p,id){
 const s=getStats(p);
 if(!id||!s.recentEntrySessionIds.includes(id))return;
 s.recentEntrySessionIds=s.recentEntrySessionIds.filter(x=>x!==id);
 s.totalEntries=Math.max(0,s.totalEntries-1);
 s.todayEntries=Math.max(0,s.todayEntries-1);
 saveStats(p,s);
}
function addGain(map,u,v){if(u&&Number.isFinite(Number(v)))map[u]=Number(map[u]||0)+Number(v)}
function collection(p,id,opt={}){
 const s=getStats(p);
 if(id&&s.recentCollectionSessionIds.includes(id))return false;
 const method=opt.method==='automatico'?'automatico':'manual';
 const gain=opt.gain==null?null:Number(opt.gain),unit=String(opt.unit||'').trim();
 s.totalCollections++;s.todayCollections++;s.lastCollectionAt=Date.now();
 if(method==='automatico'){
  s.totalAutomaticCollections++;s.todayAutomaticCollections++;
 }else{
  s.totalManualCollections++;s.todayManualCollections++;
 }
 if(gain!=null&&Number.isFinite(gain)&&gain>=0&&unit){
  addGain(s.totalGainByUnit,unit,gain);
  addGain(s.todayGainByUnit,unit,gain);
  s.lastGainValue=gain;s.lastGainUnit=unit;
 }
 if(id)s.recentCollectionSessionIds.push(id);
 saveStats(p,s);return true;
}
function missed(p,id){
 const s=getStats(p);
 if(id&&s.recentMissedSessionIds.includes(id))return false;
 s.totalMissed++;s.todayMissed++;
 if(id)s.recentMissedSessionIds.push(id);
 saveStats(p,s);return true;
}
function pct(c,e){return e?(c/e)*100:0}

// INTERVALO ALEATÓRIO E DESCANSO POR PLATAFORMA

const restKey=p=>KP+'restV14_'+pkey(p);

const autoRestKey=p=>KP+'autoRestV1615_'+pkey(p);
function updateAutoRest(p,a,now=Date.now()){
 const c=getCfg(p),key=autoRestKey(p);
 if(!c.autoRest){GM_deleteValue(key);return;}
 const tasks=selected(a),signature=tasks.slice().sort().join(',');
 const saved=GM_getValue(key,null);
 if(saved?.lastSession===a.sessionId)return;
 let count=saved?.signature===signature?Math.max(0,Number(saved.count)||0):0;
 const success=!!a.collected||tasks.some(k=>a.taskState?.[k]?.done&&!a.taskState[k].skipped);
 const unavailable=tasks.length>0&&tasks.every(k=>a.taskState?.[k]?.done&&a.taskState[k].skipped&&a.taskState[k].method==='indisponivel');
 if(success)count=0;
 else if(unavailable)count++;
 // Erro, inatividade e encerramento incompleto não somam uma rodada.
 if(count>=3){
  const r=restState(p);
  GM_setValue(restKey(p),{startedAt:0,until:Math.max(Number(r.until)||0,now+c.restMs),auto:true});
  count=0;
 }
 GM_setValue(key,{count,signature,lastSession:a.sessionId});
}
function randomDelay(p){
 const c=getCfg(p);
 return Math.round((c.cooldownMinutes+Math.random()*(c.cooldownMaxMinutes-c.cooldownMinutes))*60000);
}
function restState(p){
 const r=GM_getValue(restKey(p),null);
 return r&&typeof r==='object'?r:{startedAt:0,until:0};
}
function syncRest(p,now=Date.now(),finished=false){
 const c=getCfg(p),r=restState(p);
 // v16.11: pedido manual aguarda a sessão, independente do ciclo automático.
 if(r.manualPending){
  if(!finished&&activePlatformKeys().has(pkey(p)))return r;
  const paused={startedAt:0,until:now+c.restMs,manual:true};
  GM_setValue(restKey(p),paused);
  return paused;
 }

 if(r.until){
  if(now<r.until)return r;
  GM_deleteValue(autoRestKey(p));
  const fresh={startedAt:0,until:0};
  GM_setValue(restKey(p),fresh);
  return fresh;
 }
 if(!c.workMs)return {startedAt:0,until:0};
 if(r.startedAt&&now>=r.startedAt+c.workMs&&(finished||!activePlatformKeys().has(pkey(p)))){
  const paused={startedAt:0,until:now+c.restMs};
  GM_setValue(restKey(p),paused);
  return paused;
 }
 return r;
}
function toggleManualRest(p,now=Date.now()){
 if(!controller)return;
 const r=syncRest(p,now);
 if(r.manualPending||Number(r.until)>now){
  // Cancelar libera o agendamento normal, mantendo o próximo intervalo.
  GM_setValue(restKey(p),{startedAt:getCfg(p).workMs&&activePlatformKeys().has(pkey(p))?now:0,until:0});
  return;
 }
 if(activePlatformKeys().has(pkey(p))){
  GM_setValue(restKey(p),{...r,until:0,manualPending:true});
 }else{
  GM_setValue(restKey(p),{startedAt:0,until:now+getCfg(p).restMs,manual:true});
 }
}
function beginWork(p,now){
 if(!getCfg(p).workMs)return;
 const r=restState(p);
 if(!r.startedAt&&!r.until)GM_setValue(restKey(p),{startedAt:now,until:0});
}
function availableAt(p){
 return Math.max(getNext(p),Number(restState(p).until)||0);
}
function getNext(p){
 const k=nextKey(p);
 let v=Number(GM_getValue(k,0));
 if(!Number.isFinite(v)||v<=0){
  v=Date.now()+randomDelay(p);
  GM_setValue(k,v);
 }
 return v;
}
function setNext(p,ts){GM_setValue(nextKey(p),Number(ts))}

// TAREFAS

function emptyTaskState(){
 return {
  faucet:{done:false,doneAt:0,method:'',skipped:false,note:'',gainValue:null,gainUnit:''},
  madfaucet:{done:false,doneAt:0,method:'',skipped:false,note:'',gainValue:null,gainUnit:''},
  ptc:{done:false,doneAt:0,method:'',skipped:false,note:'',gainValue:null,gainUnit:''},
  shortlinks:{done:false,doneAt:0,method:'',skipped:false,note:'',gainValue:null,gainUnit:''},
  dice:{done:false,doneAt:0,method:'',skipped:false,note:'',gainValue:null,gainUnit:''},
  outros:{done:false,doneAt:0,method:'',skipped:false,note:'',gainValue:null,gainUnit:''}
 };
}
function ensureTasks(a){
 if(!a)return a;
 a.taskSelection=normalizeTasks(a.taskSelection||DEFAULT_TASKS);
 const old=a.taskState&&typeof a.taskState==='object'?a.taskState:{},base=emptyTaskState();
 a.taskState=a.taskState||{};
 for(const k of Object.keys(TASK_LABELS)){
  a.taskState[k]={...base[k],...(old[k]&&typeof old[k]==='object'?old[k]:{})};
 }
 return a;
}
function selected(a){return a?Object.keys(TASK_LABELS).filter(k=>normalizeTasks(a.taskSelection)[k]):[]}
function allDone(a){
 if(!a)return false;
 ensureTasks(a);
 const s=selected(a);
 return s.length>0&&s.every(k=>!!a.taskState?.[k]?.done);
}
function gainOnly(p,unit,value){
 const n=Number(value);
 if(!p||!unit||!Number.isFinite(n)||n<0)return false;
 const s=getStats(p);
 addGain(s.totalGainByUnit,unit,n);
 addGain(s.todayGainByUnit,unit,n);
 s.lastGainValue=n;s.lastGainUnit=unit;
 saveStats(p,s);return true;
}
function resolveTask(sid,key,opt={}){
 if(!TASK_LABELS[key])return false;
 const a=getActiveBySession(sid);
 if(!a)return false;
 ensureTasks(a);
 if(!a.taskSelection[key]||a.taskState[key].done)return false;
 const skipped=!!opt.skipped,method=String(opt.method||'manual'),note=String(opt.note||'');
 const gainValue=opt.gainValue==null?null:Number(opt.gainValue),gainUnit=String(opt.gainUnit||'').trim();
 a.taskState[key]={
  done:true,doneAt:Date.now(),method,skipped,note,
  gainValue:Number.isFinite(gainValue)?gainValue:null,
  gainUnit:Number.isFinite(gainValue)?gainUnit:''
 };
 a.lastActivityAt=Date.now();a.waitingTask=false;
 if(Number.isFinite(gainValue)&&gainUnit){
  const p=byKey(a.platformKey);
  if(p)gainOnly(p,gainUnit,gainValue);
 }
 saveSession(a);
 if(allDone(a))requestClose(sid,'tarefas_concluidas');
 return true;
}
function markDone(sid,key,method='manual'){return resolveTask(sid,key,{method})}
function skipTask(sid,key,note='Sem tarefa disponível'){return resolveTask(sid,key,{method:'indisponivel',skipped:true,note})}
function setWaiting(sid,v){
 const a=getActiveBySession(sid);
 if(!a)return false;
 a.waitingTask=!!v;a.lastActivityAt=Date.now();
 saveSession(a);return true;
}
function activity(sid){
 const now=Date.now();
 if(now-lastActivityWrite<ACTIVITY_THROTTLE)return;
 const a=getActiveBySession(sid);
 if(!a)return;
 lastActivityWrite=now;a.lastActivityAt=now;
 saveSession(a);
}
function installActivity(sid){
 const fn=()=>activity(sid),opt={capture:true,passive:true};
 ['pointerdown','click','touchstart','keydown','scroll','wheel'].forEach(e=>window.addEventListener(e,fn,opt));
 activity(sid);
 return()=>['pointerdown','click','touchstart','keydown','scroll','wheel'].forEach(e=>window.removeEventListener(e,fn,opt));
}
function inactivityLeft(a,now=Date.now()){
 if(!a)return 0;
 const ms=Number(a.inactivityMs||0);
 if(ms<=0||a.waitingTask)return Infinity;
 return Math.max(0,ms-(now-Number(a.lastActivityAt||a.startedAt||now)));
}

// CONTROLE DE FINALIZAÇÃO E CENTRAL PRINCIPAL

function finals(){
 const v=GM_getValue(K_FINAL,[]);
 return Array.isArray(v)?v.filter(Boolean).slice(-200):[];
}
function finalized(id){return !!id&&finals().includes(id)}
function rememberFinal(id){
 if(!id)return;
 const a=finals();
 if(!a.includes(id))a.push(id);
 GM_setValue(K_FINAL,a.slice(-200));
}
function setPreferred(){
 const n=Number(GM_getValue(K_BUILD,0));
 if(!Number.isFinite(n)||n<=BUILD)GM_setValue(K_BUILD,BUILD);
}
function acquire(){
 const now=Date.now(),l=GM_getValue(K_LOCK,null),pref=Number(GM_getValue(K_BUILD,BUILD));
 const stale=!l||!Number.isFinite(Number(l.heartbeatAt))||now-Number(l.heartbeatAt)>LOCK_TIMEOUT;
 const same=l&&l.id===instanceId,older=l&&pref===BUILD&&Number(l.buildVersion||0)<BUILD;
 if(!l||stale||same||older){
  GM_setValue(K_LOCK,{id:instanceId,heartbeatAt:now,buildVersion:BUILD,buildId:BUILD_ID});
  const c=GM_getValue(K_LOCK,null);
  controller=!!c&&c.id===instanceId;foreignLock=null;
 }else{
  controller=false;foreignLock=l;
 }
 return controller;
}
function lockHB(){
 const l=GM_getValue(K_LOCK,null);
 if(l&&l.id===instanceId){
  GM_setValue(K_LOCK,{id:instanceId,heartbeatAt:Date.now(),buildVersion:BUILD,buildId:BUILD_ID});
  controller=true;foreignLock=null;
 }else acquire();
}
function releaseLock(){
 const l=GM_getValue(K_LOCK,null);
 if(l&&l.id===instanceId)GM_deleteValue(K_LOCK);
}

// RECUPERAÇÃO DOS SLOTS

function normalizeSlot(i){
 const a=getSlot(i);
 if(!a)return null;
 const p=byKey(a.platformKey);
 if(!p){
  clearHBForSlot(i,a.sessionId||null);setSlot(i,null);return null;
 }
 let ch=false;
 if(Number(a.slotIndex)!==i){a.slotIndex=i;ch=true}
 if(!a.sessionId){a.sessionId=`legacy-${Number(a.startedAt||Date.now())}-${pkey(p)}-${i}`;ch=true}
 if(!a.tabToken){a.tabToken=randomToken();ch=true}
 if(!Number.isFinite(Number(a.startedAt))){a.startedAt=Date.now();ch=true}
 if(!Number.isFinite(Number(a.maxSessionMs))){
  const old=Number(a.openDurationMs);
  a.maxSessionMs=Number.isFinite(old)&&old>0?old:DEFAULT_MAX;ch=true;
 }
 if(!Number.isFinite(Number(a.endsAt))){
  a.endsAt=a.maxSessionMs>0?Number(a.startedAt)+Number(a.maxSessionMs):0;ch=true;
 }
 if(!Number.isFinite(Number(a.inactivityMs))){a.inactivityMs=DEFAULT_INACTIVITY;ch=true}
 if(!Number.isFinite(Number(a.cooldownMinutes))||Number(a.cooldownMinutes)<=0){a.cooldownMinutes=getCfg(p).cooldownMinutes;ch=true}
 if(!Number.isFinite(Number(a.lastActivityAt))){a.lastActivityAt=Date.now();ch=true}
 if(!a.taskSelection||typeof a.taskSelection!=='object'){a.taskSelection=normalizeTasks(getCfg(p).tasks);ch=true}
 ensureTasks(a);
 if(typeof a.waitingTask!=='boolean'){a.waitingTask=false;ch=true}
 if(typeof a.externalWaiting!=='boolean'){a.externalWaiting=false;ch=true}
 if(typeof a.waitingBeforeExternal!=='boolean'){a.waitingBeforeExternal=false;ch=true}
 if(!Number.isFinite(Number(a.externalDeadlineAt))){a.externalDeadlineAt=0;ch=true}
 if(Number(a.buildVersion||0)!==BUILD){a.buildVersion=BUILD;ch=true}
 if(a.closeError){
  a.closeError=false;
  a.closeConfirmDeadlineAt=a.closeRequestedAt&&!a.closeConfirmedAt?Date.now()+CLOSE_TIMEOUT:0;
  ch=true;
 }
 if(ch)setSlot(i,a);
 return a;
}
function prepareRecoverySlot(i){
 const a=getSlot(i);
 if(!a)return;
 a.recoveryStartedAt=Date.now();
 a.recoveryControllerId=instanceId;
 if(a.closeRequestedAt&&!a.closeConfirmedAt){
  a.closeConfirmDeadlineAt=Date.now()+CLOSE_TIMEOUT;
  a.closeError=false;
  a.lastCentralCloseAttemptAt=0;
 }
 setSlot(i,a);
}
function matchingHB(a){
 if(!a)return null;
 const h=getHB(Number(a.slotIndex));
 return h&&h.sessionId===a.sessionId?h:null;
}
function freshHB(a,now=Date.now()){
 const h=matchingHB(a);
 return !!h&&now-Number(h.at||0)<=HB_STALE;
}
function hbAfterConfirm(a){
 const h=matchingHB(a);
 return !!a?.closeConfirmedAt&&!!h&&Number(h.at||0)>Number(a.closeConfirmedAt)+150;
}
function activePlatformKeys(){return new Set(allSlots().filter(Boolean).map(a=>a.platformKey))}

// FILA

function claimTrxBridge(operation,id='',sessionId='',queue='claimtrx'){
 const node=document.createElement('span');
 node.hidden=true;
 node.setAttribute('data-fubu-queue-op',operation);
 node.setAttribute('data-fubu-queue-id',id);
 node.setAttribute('data-fubu-queue-session',sessionId);
 document.documentElement.append(node);
 try{
  node.dispatchEvent(new Event('fubu-'+queue+'-queue',{bubbles:true}));
  return JSON.parse(node.getAttribute('data-fubu-queue-response')||'null');
 }catch{return null}finally{node.remove()}
}

const youtubeUnlocks={
 claimtrx:{host:'claimtrx.com',name:'ClaimTRX',path:/^\/faucet(?:\/verify)?\/?$/},
 feyorra:{host:'feyorra.top',name:'Feyorra',path:/^\/faucet\/?$/}
};
function unlockPlatformMatches(p,unlock){
 try{return new URL(p.url).hostname===unlock.host}catch{return false}
}
function routeYouTubeUnlock(hb){
 const queue=Object.keys(youtubeUnlocks).find(key=>hb?.statusMsg===youtubeUnlocks[key].name+': desbloqueio YouTube solicitado.');
 if(!queue)return;
 const unlock=youtubeUnlocks[queue],a=getActiveBySession(hb.sessionId);
 if(!a||a.closeRequestedAt||!hb.ownerWindow||hb.tabToken!==a.tabToken||
    Date.now()-hb.at>15000||!normalizeTasks(a.taskSelection).faucet)return;
 const p=byKey(a.platformKey);
 if(!p||!unlockPlatformMatches(p,unlock))return;
 const href=normUrl(hb.href);
 if(!href||href.origin!=='https://'+unlock.host||!unlock.path.test(href.pathname))return;
 const queued=claimTrxBridge('enqueue',a.sessionId,'',queue);
 if(queued?.id!==a.sessionId||!['awaiting-close','queued','running','done'].includes(queued.state))return;
 a.claimTrxDelegated=true;
 saveSession(a);
 requestClose(a.sessionId,unlock.name+' enviado para desbloqueio');
}

function due(now=Date.now()){
 const occupied=activePlatformKeys();
 const held=Object.entries(youtubeUnlocks).filter(([queue])=>
  ['awaiting-close','queued','running'].includes(claimTrxBridge('read','','',queue)?.state));
 return valid.filter(p=>enabled(p)&&!occupied.has(pkey(p))&&!held.some(([,unlock])=>unlockPlatformMatches(p,unlock)))
  .map((p,index)=>({p,index,nextAt:availableAt(p)}))
  .filter(x=>x.nextAt<=now)
  .sort((a,b)=>(a.nextAt-b.nextAt)||(a.index-b.index));
}

// ABERTURA

function openPlatform(p,slotIndex){
 const now=Date.now();
 if(!controller||slotIndex<0||slotIndex>=MAX_SLOTS||slotIndex>=getConcurrency()||getSlot(slotIndex)||!getRunning()||!enabled(p)||now<slotNextOpen(slotIndex))return;
 if(activePlatformKeys().has(pkey(p))||syncRest(p,now).until>now)return;
 const c=getCfg(p),sid=`${now}-${slotIndex}-${Math.random().toString(36).slice(2)}`;
 const a={
  slotIndex,sessionId:sid,tabToken:randomToken(),buildVersion:BUILD,
  platformKey:pkey(p),platformName:p.nome,
  startedAt:now,cooldownMinutes:c.cooldownMinutes,
  maxSessionMs:c.maxSessionMs,inactivityMs:c.inactivityMs,
  taskSelection:normalizeTasks(c.tasks),taskState:emptyTaskState(),
  waitingTask:false,externalWaiting:false,
  waitingBeforeExternal:false,externalDeadlineAt:0,lastActivityAt:now,
  endsAt:c.maxSessionMs>0?now+c.maxSessionMs:0,
  collected:false,collectedAt:0,collectionMethod:'',
  gainValue:null,gainUnit:'',ownerInstanceId:instanceId,
  recoveryStartedAt:0,closeRequestedAt:0,closeReason:'',
  closeConfirmDeadlineAt:0,closeError:false,
  lastCentralCloseAttemptAt:0,closeConfirmedAt:0,
  closeConfirmedReason:'',releaseNotBefore:0
 };
 clearHBForSlot(slotIndex);
 setSlot(slotIndex,a);
 entry(p,sid);
 try{
  tabControls[slotIndex]=GM_openInTab(launcherUrl(a),{active:true,insert:true,pinned:false});
 }catch(e){
  console.error('[Central V14] Erro ao abrir',p.nome,e);
  rollbackEntry(p,sid);
  setSlot(slotIndex,null);
  clearHBForSlot(slotIndex,sid);
  setNext(p,Date.now()+randomDelay(p));
  return;
 }
 beginWork(p,now);
 const localControl=tabControls[slotIndex];
 localControl.onclose=()=>{
  const cur=getSlot(slotIndex);
  if(cur&&cur.sessionId===sid)confirmClosed(sid,cur.closeReason||'aba_fechada');
 };
}

// FECHAMENTO

function confirmClosed(sid,reason='aba_fechada_confirmada'){
 const hit=findSession(sid);
 if(!hit)return;
 const {slot,active:a}=hit,now=Date.now();
 if(!a.closeConfirmedAt){
  a.closeConfirmedAt=now;
  a.closeConfirmedReason=reason;
  a.finalizationAt=now;
  a.releaseNotBefore=now+NEXT_DELAY;
  setSlotNextOpen(slot,a.releaseNotBefore);
  setSlot(slot,a);
 }
 tabControls[slot]=null;
}
function finishSession(sid,reason){
 const hit=findSession(sid);
 if(!hit||finishing.has(sid))return;
 const {slot}=hit;
 let a=hit.active;
 if(finalized(sid)){
  clearHBForSlot(slot,sid);
  setSlot(slot,null);tabControls[slot]=null;return;
 }
 finishing.add(sid);
 const p=byKey(a.platformKey);
 if(!Number.isFinite(Number(a.finalizationAt))){
  a.finalizationAt=Number(a.closeConfirmedAt)||Date.now();
  setSlot(slot,a);
 }
 const fin=Number(a.finalizationAt);
 if(p){
  if(normalizeTasks(a.taskSelection).faucet&&!a.collected&&!a.claimTrxDelegated)missed(p,sid);
  setNext(p,fin+randomDelay(p));
  updateAutoRest(p,a,fin);
  syncRest(p,fin,true);
  GM_setValue(K_LAST,{
   slotIndex:slot,platformKey:a.platformKey,platformName:a.platformName,
   sessionId:sid,collected:!!a.collected,
   collectionMethod:a.collectionMethod||'',
   gainValue:a.gainValue??null,gainUnit:a.gainUnit||'',
   tasks:a.taskState,finishedAt:fin,reason
  });
 }
 rememberFinal(sid);
 clearHBForSlot(slot,sid);
 setSlotNextOpen(slot,Math.max(slotNextOpen(slot),Number(a.releaseNotBefore)||Date.now()));
 setSlot(slot,null);
 tabControls[slot]=null;
 finishing.delete(sid);
 setTimeout(scheduler,150);
}
function requestClose(sid,reason='encerramento_sessao'){
 const hit=findSession(sid);
 if(!hit)return;
 const {slot,active:a}=hit;
 if(a.closeConfirmedAt)return;
 const now=Date.now();
 if(!a.closeRequestedAt){
  a.closeRequestedAt=now;
  a.closeReason=reason;
  a.closeConfirmDeadlineAt=now+CLOSE_TIMEOUT;
  a.closeError=false;
  a.lastCentralCloseAttemptAt=0;
  setSlot(slot,a);
 }
 attemptClose(sid);
}
function attemptClose(sid){
 const hit=findSession(sid);
 if(!hit)return;
 const {slot,active:a}=hit;
 if(!a.closeRequestedAt||a.closeConfirmedAt)return;
 const now=Date.now();
 if(a.lastCentralCloseAttemptAt&&now-Number(a.lastCentralCloseAttemptAt)<CLOSE_RETRY)return;
 a.lastCentralCloseAttemptAt=now;
 setSlot(slot,a);
 const ctl=tabControls[slot];
 if(!ctl)return;
 try{
  if(ctl.closed===true){
   confirmClosed(a.sessionId,a.closeReason||'aba_fechada_confirmada');return;
  }
  ctl.close();
 }catch(e){console.warn(`[Central V14] Falha ao fechar aba do Slot ${slot+1}:`,e)}
}
function evaluateEnd(a,now=Date.now()){
 if(!a||a.closeRequestedAt||a.closeConfirmedAt)return null;
 ensureTasks(a);
 if(allDone(a))return'tarefas_concluidas';
 if(a.externalWaiting){
  if(Number(a.externalDeadlineAt||0)>0&&now>=Number(a.externalDeadlineAt))return'limite_tarefa_externa';
  return null;
 }
 if(Number(a.inactivityMs||0)>0&&!a.waitingTask&&now-Number(a.lastActivityAt||a.startedAt||now)>=Number(a.inactivityMs))return'inatividade';
 if(Number(a.maxSessionMs||0)>0&&Number(a.endsAt||0)>0&&now>=Number(a.endsAt))return'limite_maximo';
 return null;
}
function processSlot(slot,now){
 let a=normalizeSlot(slot);
 if(!a)return;
 if(a.closeConfirmedAt){
  if(hbAfterConfirm(a)){
   a.closeConfirmedAt=0;a.closeConfirmedReason='';
   a.releaseNotBefore=0;a.closeError=false;
   a.recoveryStartedAt=now;a.closeConfirmDeadlineAt=now+CLOSE_TIMEOUT;
   setSlot(slot,a);return;
  }
  const release=Number(a.releaseNotBefore||(Number(a.closeConfirmedAt)+NEXT_DELAY));
  if(now>=release)finishSession(a.sessionId,a.closeConfirmedReason||a.closeReason||'aba_fechada_confirmada');
  return;
 }
 const reason=evaluateEnd(a,now);
 if(reason&&!a.closeRequestedAt){requestClose(a.sessionId,reason);return}
 const ctl=tabControls[slot];
 if(!ctl){
  const fresh=freshHB(a,now);
  if(!Number.isFinite(Number(a.recoveryStartedAt))||!a.recoveryStartedAt){
   a.recoveryStartedAt=now;setSlot(slot,a);
  }
  if(fresh){
   if(a.closeRequestedAt&&now>=Number(a.closeConfirmDeadlineAt||0)&&!a.closeError){
    a.closeError=true;setSlot(slot,a);
    console.error(`[Central V14] Slot ${slot+1}: aba viva não fechou; este slot ficou bloqueado.`);
   }
   return;
  }
  if(now-Number(a.recoveryStartedAt)>=RECOVERY_GRACE){
   confirmClosed(a.sessionId,a.closeRequestedAt?'recuperada_apos_f5_aba_fechada':'recuperada_apos_f5_sem_heartbeat');
  }
  return;
 }
 if(a.closeRequestedAt){
  if(ctl.closed===true){
   confirmClosed(a.sessionId,a.closeReason||'aba_fechada_confirmada');return;
  }
  attemptClose(a.sessionId);
  if(now>=Number(a.closeConfirmDeadlineAt||0)&&!a.closeError){
   a.closeError=true;setSlot(slot,a);
  }
 }
}

// ─── FRASES PADRÃO FUBU ──────────────────────────────────────────────────────
// Padrão definido para TODOS os scripts de plataforma.
// Regra: ao voltar para a página de PTC/Shortlink após concluir → "PTC Concluído" / "Shortlink Concluído"
//        ao não encontrar nenhum disponível               → "Nenhum PTC disponível" / "Nenhum Shortlink disponível"
// A Central detecta essas frases via heartbeat.statusMsg e age automaticamente.
// Limite da Faucet: emitido pelo VM; não confundir com cooldown ou coleta bem-sucedida.
const STATUS_SKIP_FAUCET=/\bfaucet\s+indisponivel\b/;
const STATUS_SKIP_PTC=['nenhum ptc disponível'];
const STATUS_DONE_PTC=['ptc concluído'];
const STATUS_SKIP_SL=['nenhum shortlink disponível'];
const STATUS_DONE_SL=['shortlink concluído'];
// Família LUX: contrato com os scripts VM, após confirmação real do CLAIM.
const STATUS_DONE_LUX_FAUCET='faucet concluído';
const LUX_FAUCET_HOSTS=new Set([
 'pepelux.io','tronlux.io','shibalux.io','usdtlux.io',
 'btclux.io','xrplux.io','bnblux.io'
]);

const FREE_USDPICK_FAUCET_HOSTS=new Set([
 'freetoncoin.in','usdpick.io','freebtcco.in','freebnb.in',
 'freebch.in','freeshib.in','freetron.in','freexrp.in'
]);

const ZILLA_FAUCET_HOSTS=new Set([
 'bnbzilla.live','tonzilla.live','trxzilla.live'
]);

function registerLuxFaucetStatus(sid,statusMsg){
 if(String(statusMsg||'').trim().toLowerCase()!==STATUS_DONE_LUX_FAUCET)return false;
 const a=getActiveBySession(sid);
 if(!a||a.closeRequestedAt)return false;
 const p=byKey(a.platformKey);
 if(!p)return false;
 const host=normUrl(p.url)?.hostname?.toLowerCase();
 const isLux=LUX_FAUCET_HOSTS.has(host);
 const isZilla=ZILLA_FAUCET_HOSTS.has(host);
 const isFreeBits=host==='freebits777.io';
 const isJunkie=host==='cryptojunkie.net';
 if(!isLux&&!isZilla&&!isFreeBits&&!isJunkie&&!FREE_USDPICK_FAUCET_HOSTS.has(host))return false;
 ensureTasks(a);
 if(!a.taskSelection?.faucet||a.taskState?.faucet?.done)return false;

 // Mesmo registro usado pelos detectores de coleta; sem inventar valor ganho.
 // collected e a deduplicação de collection() impedem contagem dupla.
 if(!a.collected){
  collection(p,sid,{method:'automatico'});
  a.collected=true;
  a.collectedAt=Date.now();
  a.collectionMethod='automatico';
  a.collectionDetection=isLux?'status-vm-lux':isZilla?'status-vm-zilla':isFreeBits?'status-vm-freebits777':isJunkie?'status-vm-cryptojunkie':'status-vm-free-usdpick';
  a.gainValue=null;
  a.gainUnit='';
  saveSession(a);
 }
 return resolveTask(sid,'faucet',{
  method:'automatico',note:isLux?'Faucet concluída (status VM LUX)':isZilla?'Faucet concluída (status VM Zilla)':isFreeBits?'Faucet concluída (status VM FreeBits777)':isJunkie?'Faucet concluída (status VM CryptoJunkie)':'Faucet concluída (status VM Free/USDpick)',
  gainValue:null,gainUnit:''
 });
}


function registerMadFaucetCollection(sid){
 const a=getActiveBySession(sid);
 if(!a||a.closeRequestedAt)return false;
 ensureTasks(a);
 if(!a.taskSelection?.madfaucet||a.taskState?.madfaucet?.done)return false;
 const p=byKey(a.platformKey);
 if(!p||getCfg(p).madFaucetMode==='manual')return false;
 // Mesmo recibo para mensagem na página, observador do VM e heartbeat.
 // A Faucet normal tem estado e recibo separados.
 collection(p,sid+':madfaucet',{method:'automatico'});
 a.madFaucetCollected=true;
 a.madFaucetCollectedAt=Date.now();
 saveSession(a);
 return resolveTask(sid,'madfaucet',{method:'automatico',note:'Mad Faucet concluída'});
}

function processStatusMsg(sid,statusMsg,onUpdate){
 if(!statusMsg)return;
 const s=statusMsg.toLowerCase();
 const a=getActiveBySession(sid);
 if(!a)return;
 ensureTasks(a);

 // Mesmo estado de indisponibilidade usado por PTC/Shortlinks, só nesta sessão.
 // Não registra coleta/ganho e mantém as demais tarefas pendentes.
 const normalizedStatus=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 // Mad Faucet precisa ser tratada antes da Faucet: seu nome contém a palavra Faucet.
 if(/\bmad\s*faucet\s+indisponivel\b/.test(normalizedStatus)){
  if(!a.closeRequestedAt&&a.taskSelection?.madfaucet&&!a.taskState?.madfaucet?.done){
   if(skipTask(sid,'madfaucet','Mad Faucet Indisponível (status VM)'))(onUpdate||renderCentral)();
  }
  return;
 }
 if(!a.closeRequestedAt&&a.taskSelection?.faucet&&!a.taskState?.faucet?.done&&STATUS_SKIP_FAUCET.test(normalizedStatus)){
  if(skipTask(sid,'faucet','Faucet Indisponível (status VM)'))(onUpdate||renderCentral)();
  return;
 }

 // Contrato do VM: frase terminal emitida após confirmação real da Mad Faucet.
 // Também funciona se a plataforma já mudou a URL após confirmar o crédito.
 if(/^mad\s*faucet\s+concluido[.!]?$/.test(normalizedStatus.trim())){
  if(registerMadFaucetCollection(sid))(onUpdate||renderCentral)();
  return;
 }

 // Faucet LUX — usa tanto o heartbeat quanto o observador local do painel.
 if(registerLuxFaucetStatus(sid,statusMsg)){
  (onUpdate||renderCentral)();
  return;
 }

 // PTC — indisponível
 if(a.taskSelection?.ptc&&!a.taskState?.ptc?.done){
  if(STATUS_SKIP_PTC.some(k=>s.includes(k))){
   if(skipTask(sid,'ptc','Sem PTC disponível (status VM)'))(onUpdate||renderCentral)();
   return;
  }
  if(STATUS_DONE_PTC.some(k=>s.includes(k))){
   if(resolveTask(sid,'ptc',{method:'automatico',note:'PTC concluído (status VM)'}))(onUpdate||renderCentral)();
   return;
  }
 }

 // Shortlinks — indisponível
 if(a.taskSelection?.shortlinks&&!a.taskState?.shortlinks?.done){
  if(STATUS_SKIP_SL.some(k=>s.includes(k))){
   if(skipTask(sid,'shortlinks','Sem Shortlink disponível (status VM)'))(onUpdate||renderCentral)();
   return;
  }
  if(STATUS_DONE_SL.some(k=>s.includes(k))){
   if(resolveTask(sid,'shortlinks',{method:'automatico',note:'Shortlinks concluídos (status VM)'}))(onUpdate||renderCentral)();
   return;
  }
 }
}

// ── Observa #jc-status ou #fubu-status DENTRO da aba da plataforma (não depende do scheduler da aba Central,
//    que pode ficar throttled quando a aba Central está em segundo plano) ──
function watchJcStatus(sid,onUpdate){
 let last='',stopped=false,mo=null,observed=null;
 const read=()=>{
  const el=getVmStatusElement();
  return el?el.textContent.trim().replace(/^⚡\s*/,''):'';
 };
 const check=()=>{
  if(stopped)return;
  const el=getVmStatusElement();
  if(el&&el!==observed){
   observed=el;
   mo?.disconnect();
   mo=new MutationObserver(check);
   mo.observe(el,{childList:true,characterData:true,subtree:true});
  }
  const t=read();
  if(!t||t===last)return;
  last=t;
  try{processStatusMsg(sid,t,onUpdate)}catch(e){console.warn('[Central] watchJcStatus:',e)}
 };
 const iv=setInterval(check,400);
 check();
 return()=>{stopped=true;clearInterval(iv);mo?.disconnect()};
}

function scheduler(){
 if(!controller)return;
 const now=Date.now();
 for(let i=0;i<MAX_SLOTS;i++){
  processSlot(i,now);
  // Lê statusMsg do heartbeat: Faucet LUX, PTC e Shortlinks via painel da VM
  const hb=getHB(i);
  if(hb?.sessionId&&hb?.statusMsg){
   routeYouTubeUnlock(hb);
   processStatusMsg(hb.sessionId,hb.statusMsg);
  }
 }
 for(const queue of Object.keys(youtubeUnlocks)){
  const unlock=claimTrxBridge('read','','',queue);
  if(unlock?.state==='awaiting-close'&&!getActiveBySession(unlock.id))claimTrxBridge('ready',unlock.id,'',queue);
 }
 if(!getRunning())return;
 valid.filter(enabled).forEach(p=>syncRest(p,now));
 const limit=getConcurrency();
 for(let i=0;i<limit;i++){
  if(getSlot(i)||Date.now()<slotNextOpen(i))continue;
  const q=due(Date.now());
  if(!q.length)break;
  openPlatform(q[0].p,i);
 }
}

// CONFIGURAÇÃO POR PLATAFORMA

function openConfig(p){
 if(modalOpen||!p)return;
 modalOpen=true;
 const c=getCfg(p),ov=document.createElement('div');
 ov.id='fc-config-v13';
 ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Arial,sans-serif';
 ov.innerHTML=`
 <div style="width:min(520px,100%);max-height:90vh;overflow:auto;background:#151c31;color:#eef2ff;border:1px solid #50618e;border-radius:16px;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.55)">
  <div style="font-size:23px;font-weight:900">⚙ ${escapeHtml(p.nome)}</div>
  <div style="font-size:12px;opacity:.7;margin:4px 0 18px">Intervalo aplicado no próximo agendamento. Alterar a pausa reinicia seu ciclo. A sessão atual termina normalmente.</div>

  <label style="display:block;margin-bottom:12px"><b>Intervalo mínimo após fechar (minutos)</b>
   <div style="font-size:12px;opacity:.65;margin:3px 0 6px">Sorteio entre mínimo e máximo a cada sessão. Valores iguais mantêm intervalo fixo.</div>
   <input id="cfg-cd" type="number" min="1" step="1" value="${escapeHtml(c.cooldownMinutes)}" style="width:100%;padding:10px;border-radius:8px;border:1px solid #50618e;background:#0b1020;color:#fff">
  </label>

  <label style="display:block;margin-bottom:12px"><b>Intervalo máximo (minutos)</b>
   <input id="cfg-cd-max" type="number" min="0.01" step="any" value="${c.cooldownMaxMinutes}" style="width:100%;padding:10px">
  </label>

  <label style="display:block;margin-bottom:12px"><b>Pausar após (horas)</b>
   <div style="font-size:12px;opacity:.7">0 desativa. Tempo corrido desde a primeira abertura, incluindo intervalos. Aguarda a sessão terminar.</div>
   <input id="cfg-work" type="number" min="0" step="any" value="${c.workMs/3600000}" style="width:100%;padding:10px">
  </label>

  <label style="display:block;margin-bottom:12px"><b>Duração do descanso (minutos)</b>
   <input id="cfg-rest" type="number" min="0.01" step="any" value="${c.restMs/60000}" style="width:100%;padding:10px">
  </label>

  <label style="display:block;margin-bottom:12px"><input id="cfg-auto-rest" type="checkbox" ${c.autoRest?'checked':''}> <b>AUTO DESCANSO</b>
   <div style="font-size:12px;opacity:.7">Descansa após 3 rodadas seguidas com todas as tarefas selecionadas indisponíveis.</div>
  </label>

  <label style="display:block;margin-bottom:12px"><input id="cfg-adlink-duplicates" type="checkbox" ${c.blockAdlinkDuplicates?'checked':''}> <b>BLOQUEAR DUPLICIDADE ADD LINK</b>
   <div style="font-size:12px;opacity:.7">Com FuBu TabControl 1.5 e o script Adlink 4.1, encerra Shortlinks nesta sessão se outro Adlink estiver em andamento.</div>
  </label>

  <label style="display:block;margin-bottom:12px"><b>Conclusão da Mad Faucet</b>
   <select id="cfg-mad-mode"><option value="message" ${c.madFaucetMode!=='manual'?'selected':''}>Por mensagem de sucesso</option><option value="manual" ${c.madFaucetMode==='manual'?'selected':''}>Manual</option></select>
   <input id="cfg-mad-message" type="text" value="${escapeHtml(c.madFaucetMessage||'Mad Faucet Concluído')}">
   <input id="cfg-mad-path" type="text" value="${escapeHtml(c.madFaucetPath||'/madfaucet')}">
  </label>

  <label style="display:block;margin-bottom:12px"><b>Limite máximo da sessão</b>
   <div style="font-size:12px;opacity:.65;margin:3px 0 6px">MM:SS ou HH:MM:SS. 00:00 desativa. É só uma trava de segurança.</div>
   <input id="cfg-max" type="text" value="${escapeHtml(fmtSetting(c.maxSessionMs))}" style="width:100%;padding:10px;border-radius:8px;border:1px solid #50618e;background:#0b1020;color:#fff">
  </label>

  <label style="display:block;margin-bottom:16px"><b>Encerrar por inatividade</b>
   <div style="font-size:12px;opacity:.65;margin:3px 0 6px">Sem clique, toque, teclado ou scroll. 00:00 desativa.</div>
   <input id="cfg-idle" type="text" value="${escapeHtml(fmtSetting(c.inactivityMs))}" style="width:100%;padding:10px;border-radius:8px;border:1px solid #50618e;background:#0b1020;color:#fff">
  </label>

  <div style="margin-bottom:16px"><b>Tarefas desta plataforma</b>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px">
    ${Object.keys(TASK_LABELS).map(k=>`
     <label style="display:flex;align-items:center;gap:8px;padding:9px;background:#0b1020;border:1px solid #2a3657;border-radius:9px">
      <input class="cfg-task" data-task="${k}" type="checkbox" ${c.tasks[k]?'checked':''} style="width:18px;height:18px">
      ${escapeHtml(TASK_LABELS[k])}
     </label>`).join('')}
   </div>
  </div>

  <div id="cfg-err" style="display:none;background:#4b2430;color:#fff;border-radius:8px;padding:9px;margin-bottom:12px;font-size:12px"></div>

  <div style="display:flex;gap:8px;flex-wrap:wrap">
   <button id="cfg-save">💾 Salvar</button>
   <button id="cfg-reset">↩ Restaurar padrão</button>
   <button id="cfg-cancel">Cancelar</button>
  </div>
 </div>`;
 document.documentElement.appendChild(ov);

 const close=()=>{modalOpen=false;ov.remove();renderCentral()};
 ov.querySelector('#cfg-cancel').onclick=close;
 ov.querySelector('#cfg-reset').onclick=()=>{resetCfg(p);close();scheduler()};
 ov.querySelector('#cfg-save').onclick=()=>{
  const err=ov.querySelector('#cfg-err');
  try{
   const cd=Number(ov.querySelector('#cfg-cd').value);
   const max=parseDuration(ov.querySelector('#cfg-max').value,true);
   const idle=parseDuration(ov.querySelector('#cfg-idle').value,true);
   if(!Number.isFinite(cd)||cd<=0)throw new Error('Cooldown deve ser maior que zero.');
   if(max==null)throw new Error('Limite máximo inválido.');
   if(idle==null)throw new Error('Tempo de inatividade inválido.');
   const tasks={faucet:false,madfaucet:false,ptc:false,shortlinks:false,dice:false,outros:false};
   ov.querySelectorAll('.cfg-task').forEach(el=>tasks[el.dataset.task]=!!el.checked);
   saveCfg(p,{
    cooldownMinutes:cd,
    cooldownMaxMinutes:Number(ov.querySelector('#cfg-cd-max').value),
    workMs:Number(ov.querySelector('#cfg-work').value)*3600000,
    restMs:Number(ov.querySelector('#cfg-rest').value)*60000,
    autoRest:ov.querySelector('#cfg-auto-rest').checked,
    blockAdlinkDuplicates:ov.querySelector('#cfg-adlink-duplicates').checked,
    madFaucetMode:ov.querySelector('#cfg-mad-mode').value,
    madFaucetMessage:ov.querySelector('#cfg-mad-message').value,
    madFaucetPath:ov.querySelector('#cfg-mad-path').value,
    maxSessionMs:max,inactivityMs:idle,tasks
   });
   close();scheduler();
  }catch(e){
   err.style.display='block';err.textContent=e?.message||String(e);
  }
 };
 ov.addEventListener('click',e=>{if(e.target===ov)close()});
}

// CENTRAL — QUATRO SLOTS

function renderCentral(){
 if(modalOpen||selectOpen||searchComposing)return;
 const now=Date.now(),running=getRunning(),limit=getConcurrency(),slots=allSlots(),q=due(now);
 let te=0,tc=0,ae=0,ac=0,en=0;
 for(const p of valid){
  const s=getStats(p);
  if(enabled(p))en++;
  te+=Number(s.todayEntries||0);tc+=Number(s.todayCollections||0);
  ae+=Number(s.totalEntries||0);ac+=Number(s.totalCollections||0);
 }
 const activeCount=slots.filter(Boolean).length;

 function slotHtml(i){
  const a=slots[i],enabledSlot=i<limit;
  if(!a){
   const safe=slotNextOpen(i);
   const wait=enabledSlot&&now<safe?fmt(safe-now):'';
   return `<div class="slot ${enabledSlot?'':'slot-off'}">
    <div class="slot-head"><b>🧩 SLOT ${i+1}</b><span>${enabledSlot?'ATIVO':'DESATIVADO'}</span></div>
    <div class="slot-name">${enabledSlot?(wait?'Janela de segurança':'Livre'):'Não receberá novas plataformas'}</div>
    <div class="slot-count">${wait||'--:--'}</div>
    <div class="slot-state">${enabledSlot?(wait?'Aguardando 3 segundos antes de reutilizar este slot.':'Aguardando uma plataforma da fila.'):'Selecione uma quantidade maior em “Abas simultâneas” para ativar.'}</div>
   </div>`;
  }

  const idle=inactivityLeft(a,now);
  let countdown='--:--',state='';
  if(a.closeConfirmedAt){
   countdown=fmt(Number(a.releaseNotBefore||(Number(a.closeConfirmedAt)+NEXT_DELAY))-now);
   state='✅ Fechamento confirmado • 3s antes de reutilizar este slot';
  }else{
   countdown=a.waitingTask?'PAUSADO':Number.isFinite(idle)?fmt(idle):(a.endsAt?fmt(Number(a.endsAt)-now):'--:--');
   if(a.closeError)state='⚠ Aba continua viva • somente este slot está bloqueado';
   else if(a.closeRequestedAt)state='🔒 Encerrando e aguardando confirmação...';
   else if(a.externalWaiting)state='🌐 Tarefa externa • inatividade pausada';
   else if(a.waitingTask)state='⏳ Tarefa em andamento • inatividade pausada';
   else state=`⏱ Inatividade restante: ${Number.isFinite(idle)?fmt(idle):'desativada'}`;
  }
  ensureTasks(a);
  const progress=selected(a).map(k=>{
   const t=a.taskState?.[k]||{},icon=t.done?(t.skipped?'⏭':'✅'):'⏳';
   return `${icon} ${TASK_LABELS[k]}${t.note?` (${t.note})`:''}`;
  }).join(' • ');
  return `<div class="slot ${enabledSlot?'':'slot-off'}">
   <div class="slot-head"><b>🧩 SLOT ${i+1}</b><span>${enabledSlot?'ATIVO':'ENCERRA E DESATIVA'}</span></div>
   <div class="slot-name">${escapeHtml(a.platformName)}</div>
   <div class="slot-count">${countdown}</div>
   <div class="slot-state">${state}</div>
   ${progress?`<div class="progress">${escapeHtml(progress)}</div>`:''}
   <button class="close-slot danger" data-slot="${i}">Encerrar Slot ${i+1} agora</button>
  </div>`;
 }

 const searchTokens=normSearch(searchText).split(/\s+/).filter(Boolean);
 const filteredPlat=searchTokens.length?PLATAFORMAS.filter(p=>{
  const hay=normSearch([p.nome,p.url,p.id].filter(Boolean).join(' '));
  return searchTokens.every(t=>hay.includes(t));
 }):PLATAFORMAS;
 const rows=filteredPlat.map(p=>{
  if(!validP(p))return`<div class="row"><b>${escapeHtml(p.nome||'Sem nome')}</b><span>⚠ CONFIGURAR</span></div>`;
  const s=getStats(p),c=getCfg(p),n=availableAt(p),key=pkey(p);
  const activeSlot=slots.findIndex(a=>a&&a.platformKey===key),on=enabled(p);
  const rest=restState(p),resting=!!rest.manualPending||Number(rest.until)>now;
  let st=activeSlot>=0?`🔴 SLOT ${activeSlot+1}`:!on?'⏸ DESATIVADA':n<=now?'🟢 NA FILA':fmt(n-now);
  if(activeSlot<0&&on&&rest.until>now)st=`💤 DESCANSO ${fmt(restState(p).until-now)}`;
  if(activeSlot>=0&&rest.manualPending)st=`💤 DESCANSO APÓS SESSÃO • SLOT ${activeSlot+1}`;
  if(activeSlot>=0&&!on)st=`⏸ SLOT ${activeSlot+1} • desativada após sessão`;

  return`<div class="row ${on?'':'off'}">
   <div><b>${escapeHtml(p.nome)}</b>
    <small>cooldown: ${escapeHtml(c.cooldownMinutes)}–${escapeHtml(c.cooldownMaxMinutes)} min • máx: ${c.maxSessionMs>0?fmt(c.maxSessionMs):'sem limite'} • inatividade: ${c.inactivityMs>0?fmt(c.inactivityMs):'desativada'}</small>
    <small>pausa: ${c.workMs?`${c.workMs/3600000}h de ciclo / ${c.restMs/60000} min de descanso`:'desativada'}</small>
    <small>tarefas: ${escapeHtml(tasksText(c.tasks))}</small>
    <small>próxima ${fmtClock(n)}</small>
   </div>

   <div><span class="cap">HOJE</span>
    <b>${s.todayEntries}</b> entradas<br>
    <b>${s.todayCollections}</b> coletas<br>
    <b>${s.todayMissed}</b> sem coleta<br>
    <b>${pct(s.todayCollections,s.todayEntries).toFixed(1)}%</b>
    <small>auto ${s.todayAutomaticCollections||0} • manual ${s.todayManualCollections||0}</small>
    <small>gain: ${escapeHtml(fmtGainMap(s.todayGainByUnit))}</small>
   </div>

   <div><span class="cap">TOTAL</span>
    <b>${s.totalEntries}</b> entradas<br>
    <b>${s.totalCollections}</b> coletas<br>
    <b>${s.totalMissed}</b> sem coleta<br>
    <b>${pct(s.totalCollections,s.totalEntries).toFixed(1)}%</b>
    <small>auto ${s.totalAutomaticCollections||0} • manual ${s.totalManualCollections||0}</small>
    <small>gain: ${escapeHtml(fmtGainMap(s.totalGainByUnit))}</small>
   </div>

   <div><b>${st}</b>
    <div class="exec-rest"><label class="exec"><input class="toggle" data-key="${key}" type="checkbox" ${on?'checked':''} ${!controller?'disabled':''}> ${on?'EXECUTAR':'NÃO EXECUTAR'}</label>
    <button class="manual-rest" data-key="${key}" aria-pressed="${resting}" title="${resting?'Cancelar descanso':'Descansar por '+c.restMs/60000+' minutos; aguarda a sessão atual terminar'}" ${!controller?'disabled':''}>${resting?'▶ Retomar':'💤 Descansar'}</button></div>
    <button class="config" data-key="${key}" ${!controller?'disabled':''}>⚙ Configurar</button>
    <button class="force" data-key="${key}" ${!controller||!on||activeSlot>=0?'disabled':''}>Testar agora</button>
   </div>
  </div>`;
 }).join('');

 const queueText=q.length?q.map((x,i)=>`${i+1}. ${escapeHtml(x.p.nome)}`).join(' • '):'Nenhuma plataforma aguardando agora.';

 // v16.4 — guarda foco, cursor e rolagem da barra de pesquisa antes de redesenhar a tela
 const prevEl=document.activeElement;
 const hadSearchFocus=!!(prevEl&&prevEl.id==='central-search');
 const selS=hadSearchFocus?prevEl.selectionStart:0, selE=hadSearchFocus?prevEl.selectionEnd:0;
 const prevScroll=window.scrollY||0;

 // Limpa TUDO do site host — html, head, body — e assume o controle total da tela
 document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body></body>';
 setCentralBranding();
 document.documentElement.style.cssText='margin:0;padding:0;width:100%;height:100%;background:#0b1020';
 document.body.style.cssText='margin:0;padding:0;width:100%;min-height:100vh;background:#0b1020;color:#eef2ff;font-family:Arial,Helvetica,sans-serif;overflow-x:hidden';
 document.body.innerHTML=`<style>
 *{box-sizing:border-box}
 .wrap{width:100%;padding:12px 20px 40px}
 .title{font-size:24px;font-weight:900;display:flex;align-items:center;justify-content:center;text-align:center;margin-bottom:12px}
 .sub{opacity:.72;margin:4px 0 12px;font-size:12px}
 .cards{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
 .card,.queue,.row,.slot{background:#151c31;border:1px solid #2a3657;border-radius:14px}
 .card{padding:14px}
 .cap{display:block;font-size:11px;opacity:.6;letter-spacing:.08em;margin-bottom:5px}
 .big{font-size:23px;font-weight:900}
 .controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:14px 0}
 button,select{border:0;border-radius:9px;padding:9px 12px;font-weight:800;background:#eef2ff;color:#10172a}
 button{cursor:pointer}
 button[disabled]{opacity:.45;cursor:not-allowed}
 .danger{background:#4b2430;color:#fff}
 .slots{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin:12px 0}
 .slot{padding:16px}
 .slot-off{opacity:.62}
 .slot-head{display:flex;justify-content:space-between;gap:8px;font-size:12px;opacity:.78}
 .slot-name{font-size:22px;font-weight:900;margin-top:8px}
 .slot-count{font-size:31px;font-weight:900;margin:4px 0}
 .slot-state{font-size:13px}
 .slot button{margin-top:10px}
 .queue{padding:16px;margin:12px 0}
 .progress{font-weight:800;margin-top:8px;line-height:1.6}
 .list{display:grid;gap:10px}
 .searchbar{position:sticky;top:0;z-index:20;display:flex;gap:8px;align-items:center;background:#0b1020;padding:8px 0;margin:6px 0}
 .searchbar input{flex:1;min-width:0;padding:11px 14px;border-radius:10px;border:2px solid #32c65a;background:#151c31;color:#eef2ff;font-size:15px;font-weight:700;outline:none}
 .searchbar input:focus{border-color:#ffc107}
 .search-count{font-size:12px;opacity:.7;font-weight:800;white-space:nowrap}
 .row{display:grid;grid-template-columns:1.5fr 1fr 1fr .95fr;gap:8px;padding:10px;align-items:center}
 .row small{display:block;opacity:.62;margin-top:4px;overflow-wrap:anywhere;font-size:11px}
 .row button{display:block;margin-top:6px;width:100%}
 .off{opacity:.62}
 .exec{display:flex;align-items:center;gap:5px;margin-top:8px;font-size:12px;font-weight:900}
 .exec input{width:18px;height:18px}
 .exec-rest{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .exec-rest .manual-rest{width:auto;margin-top:8px;padding:7px 9px;font-size:11px}
 .manual-rest[aria-pressed="true"]{background:#ffd580}
 .warning{background:#3c2c19;border:1px solid #6c4b21;border-radius:12px;padding:10px;margin-bottom:10px}
 @media(max-width:700px){
  .cards{grid-template-columns:1fr 1fr}
  .row{grid-template-columns:1fr 1fr}
  .slots{grid-template-columns:1fr 1fr}
 }
 @media(max-width:400px){.cards,.row{grid-template-columns:1fr}}
 </style>

 <div class="wrap">
  <div class="title">⏱ Central de Faucets</div>
  ${foreignLock?'<div class="warning">⚠ Existe outra Central controlando a fila. Deixe somente a V14 ativa no Violentmonkey.</div>':''}

  <div class="cards">
   <div class="card"><span class="cap">CENTRAL</span><div class="big">${controller?'🟢 PRINCIPAL':'🟡 RESERVA'}</div></div>
   <div class="card"><span class="cap">AUTOMAÇÃO</span><div class="big">${running?'🟢 RODANDO':'⏸ PAUSADA'}</div></div>
   <div class="card"><span class="cap">SESSÕES</span><div class="big">${activeCount}/${limit}</div><small>limite configurado</small></div>
   <div class="card"><span class="cap">HOJE</span><div class="big">${tc}/${te}</div><small>${pct(tc,te).toFixed(1)}% coleta</small></div>
   <div class="card"><span class="cap">TOTAL</span><div class="big">${ac}/${ae}</div><small>${pct(ac,ae).toFixed(1)}% coleta</small></div>
  </div>

  <div class="controls">
   <button id="run" ${!controller?'disabled':''}>${running?'Pausar novas aberturas':'Continuar'}</button>
   <label style="display:flex;align-items:center;gap:8px;font-weight:800">Abas simultâneas:
    <select id="concurrency-select" ${!controller?'disabled':''} style="padding:8px 14px;border-radius:9px;font-weight:800;font-size:15px;background:#151c31;color:#eef2ff;border:2px solid #32c65a;cursor:pointer">
     ${Array.from({length:MAX_SLOTS},(_,i)=>`<option value="${i+1}" ${limit===i+1?'selected':''}>${i+1}</option>`).join('')}
    </select>
   </label>
   <button id="allOn" ${!controller?'disabled':''}>✅ Ativar todas</button>
   <button id="allOff" ${!controller?'disabled':''}>⛔ Desativar todas</button>
   <button id="reset" ${!controller?'disabled':''}>Reiniciar timers</button>
  </div>

  <div class="slots">${Array.from({length:MAX_SLOTS},(_,i)=>slotHtml(i)).join('')}</div>
  <div class="queue"><span class="cap">FILA PRONTA</span><b>${queueText}</b></div>
  <div class="searchbar">
   <input id="central-search" type="text" placeholder="🔎 Pesquisar plataforma (nome ou URL)..." value="${escapeHtml(searchText)}" autocomplete="off" spellcheck="false">
   <button id="central-search-clear" ${searchText?'':'disabled'}>✕</button>
   <span class="search-count">${filteredPlat.length}/${PLATAFORMAS.length}</span>
  </div>
  <div class="list">${rows||'<div class="row"><span>Nenhuma plataforma encontrada para esta pesquisa.</span></div>'}</div>
 </div>`;

 document.querySelector('#run')?.addEventListener('click',()=>{
  if(!controller)return;
  setRunning(!getRunning());renderCentral();scheduler();
 });
 const sel=document.querySelector('#concurrency-select');
 if(sel){
  sel.addEventListener('mousedown',()=>{selectOpen=true});
  sel.addEventListener('focus',()=>{selectOpen=true});
  sel.addEventListener('change',function(){
   selectOpen=false;
   if(!controller)return;
   setConcurrency(Number(this.value));renderCentral();scheduler();
  });
  sel.addEventListener('blur',()=>{selectOpen=false});
 }
 document.querySelector('#allOn')?.addEventListener('click',()=>{
  if(!controller)return;
  setAllEnabled(true);renderCentral();scheduler();
 });
 document.querySelector('#allOff')?.addEventListener('click',()=>{
  if(!controller)return;
  setAllEnabled(false);renderCentral();
 });
 document.querySelector('#reset')?.addEventListener('click',()=>{
  if(!controller)return;
  const t=Date.now();
  valid.forEach(p=>setNext(p,t+randomDelay(p)));
  renderCentral();
 });
 document.querySelectorAll('.close-slot').forEach(b=>b.addEventListener('click',()=>{
  if(!controller)return;
  const a=getSlot(Number(b.dataset.slot));
  if(a)requestClose(a.sessionId,'encerrada_manualmente');
 }));
 document.querySelectorAll('.toggle').forEach(el=>el.addEventListener('change',()=>{
  if(!controller)return;
  const p=byKey(el.dataset.key);
  if(!p)return;
  setEnabled(p,!!el.checked);renderCentral();scheduler();
 }));
 document.querySelectorAll('.config').forEach(el=>el.addEventListener('click',()=>{
  if(!controller)return;
  const p=byKey(el.dataset.key);
  if(p)openConfig(p);
 }));
 document.querySelectorAll('.manual-rest').forEach(el=>el.addEventListener('click',()=>{
  if(!controller)return;
  const p=byKey(el.dataset.key);
  if(!p)return;
  toggleManualRest(p);renderCentral();scheduler();
 }));
 document.querySelectorAll('.force').forEach(el=>el.addEventListener('click',()=>{
  if(!controller)return;
  const p=byKey(el.dataset.key);
  if(!p||!enabled(p))return;
  setNext(p,Date.now());renderCentral();scheduler();
 }));

 // v16.4 — barra de pesquisa
 const si=document.querySelector('#central-search');
 if(si){
  si.addEventListener('compositionstart',()=>{searchComposing=true});
  si.addEventListener('compositionend',()=>{searchComposing=false;searchText=si.value;saveSearch();renderCentral()});
  si.addEventListener('input',()=>{
   if(searchComposing)return;
   searchText=si.value;saveSearch();renderCentral();
  });
  si.addEventListener('keydown',e=>{
   if(e.key==='Escape'){searchText='';saveSearch();renderCentral()}
  });
 }
 document.querySelector('#central-search-clear')?.addEventListener('click',()=>{
  searchText='';saveSearch();renderCentral();
  document.querySelector('#central-search')?.focus({preventScroll:true});
 });
 if(prevScroll>0)window.scrollTo(0,prevScroll);
 if(hadSearchFocus&&si){
  si.focus({preventScroll:true});
  try{si.setSelectionRange(selS,selE)}catch(e){}
 }
}

function setCentralBranding(){
 document.title='Central das Faucets';
 const icon=document.createElement('link');
 icon.rel='icon';
 icon.href='data:image/jpeg;base64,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';
 document.querySelectorAll('link[rel~="icon"]').forEach(el=>el.remove());
 document.head.appendChild(icon);
}

function runCentral(){
 setPreferred();
 migrateV13PlatformConfigs();
 migrateLegacyV12State();
 setupHandshake();
 valid.forEach(getNext);
 acquire();lockHB();
 if(controller){
  for(let i=0;i<MAX_SLOTS;i++){normalizeSlot(i);prepareRecoverySlot(i)}
 }
 renderCentral();scheduler();
 for(let i=0;i<MAX_SLOTS;i++)GM_addValueChangeListener(slotKey(i),()=>renderCentral());
 GM_addValueChangeListener(K_CONCURRENCY,()=>{renderCentral();scheduler()});
 valid.forEach(p=>{
  GM_addValueChangeListener(statsKey(p),()=>renderCentral());
  GM_addValueChangeListener(enabledKey(p),()=>{renderCentral();scheduler()});
  GM_addValueChangeListener(cfgKey(p),()=>renderCentral());
 });
 setInterval(()=>{lockHB();scheduler();renderCentral()},TICK);
 setInterval(lockHB,LOCK_HEARTBEAT);
 window.addEventListener('beforeunload',releaseLock);
}

// PAINEL DA SESSÃO

function createPanel(owner,sid,redirected=false){
 const a=getActiveBySession(sid);
 if(!a||a.platformKey!==pkey(owner))return null;
 const id=(redirected?'fc-panel-v13-r-':'fc-panel-v13-')+String(a.slotIndex);
 const box=document.createElement('div');
 box.id=id;
 box.style.cssText=`position:fixed;${redirected?'left':'right'}:14px;bottom:14px;z-index:2147483647;width:310px;background:#10172a;color:#fff;border:1px solid #50618e;border-radius:14px;padding:13px;font-family:Arial,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45);user-select:none`;
 document.documentElement.appendChild(box);

 if(!redirected){
  const saved=GM_getValue(posKey(owner),null);
  if(saved&&Number.isFinite(Number(saved.left))&&Number.isFinite(Number(saved.top))){
   box.style.left=`${Number(saved.left)}px`;
   box.style.top=`${Number(saved.top)}px`;
   box.style.right='auto';box.style.bottom='auto';
  }
  let drag=false,dx=0,dy=0;
  box.addEventListener('mousedown',e=>{
   if(!e.target.closest('.drag'))return;
   const r=box.getBoundingClientRect();
   drag=true;dx=e.clientX-r.left;dy=e.clientY-r.top;
   e.preventDefault();
  });
  window.addEventListener('mousemove',e=>{
   if(!drag)return;
   const l=Math.min(Math.max(0,innerWidth-box.offsetWidth),Math.max(0,e.clientX-dx));
   const t=Math.min(Math.max(0,innerHeight-box.offsetHeight),Math.max(0,e.clientY-dy));
   box.style.left=`${l}px`;box.style.top=`${t}px`;
   box.style.right='auto';box.style.bottom='auto';
  });
  window.addEventListener('mouseup',()=>{
   if(!drag)return;
   drag=false;
   const r=box.getBoundingClientRect();
   GM_setValue(posKey(owner),{left:Math.round(r.left),top:Math.round(r.top)});
  });
 }

 function render(){
  const c=getActiveBySession(sid);
  if(!c){box.remove();return}
  // Alguns destinos substituem o DOM durante o carregamento do Shortlink.
  if(!box.isConnected)document.documentElement.appendChild(box);
  ensureTasks(c);
  const now=Date.now(),idle=inactivityLeft(c,now);
  const max=c.externalWaiting&&Number(c.externalDeadlineAt||0)>0
   ?Math.max(0,Number(c.externalDeadlineAt)-now)
   :(c.maxSessionMs>0&&c.endsAt>0?Math.max(0,Number(c.endsAt)-now):Infinity);

  const taskHtml=selected(c).map(k=>{
   const t=c.taskState?.[k]||{},done=!!t.done;
   const icon=done?(t.skipped?'⏭':'✅'):'⬜';
   const suffix=done
    ?(t.skipped?` — ${escapeHtml(t.note||'sem disponível')}`:(t.note?` — ${escapeHtml(t.note)}`:' concluído'))
    :' — marcar concluído';
   return`<button class="task" data-task="${k}" ${done?'disabled':''} style="width:100%;border:0;border-radius:8px;padding:8px;margin-top:6px;font-weight:900;cursor:${done?'default':'pointer'};opacity:${done?'.72':'1'};background:${done?(t.skipped?'#4a4223':'#1d4d36'):'#eef2ff'};color:${done?'#fff':'#10172a'}">${icon} ${k==='shortlinks'&&t.method==='duplicidade_addlink'?escapeHtml(t.note):escapeHtml(TASK_LABELS[k])+suffix}</button>`;
  }).join('');

  let state=c.closeError?'⚠ FECHAMENTO NÃO CONFIRMADO — ESTE SLOT ESTÁ BLOQUEADO'
   :c.closeRequestedAt?'🔒 ENCERRANDO ABA...'
   :c.externalWaiting?'🌐 TAREFA EXTERNA — inatividade pausada automaticamente'
   :c.waitingTask?'⏳ TAREFA EM ANDAMENTO — inatividade pausada'
   :`⏱ Inatividade: ${Number.isFinite(idle)?fmt(idle):'desativada'}`;

  box.innerHTML=`
  <div class="drag" style="cursor:${redirected?'default':'move'};font-size:11px;opacity:.72;border-bottom:1px solid rgba(255,255,255,.14);padding-bottom:5px;margin-bottom:6px">CENTRAL V14 • SLOT ${Number(c.slotIndex)+1} ${redirected?'• PTC/REDIRECIONAMENTO':'• arraste'}</div>
  <div style="font-size:18px;font-weight:900">${escapeHtml(owner.nome)}</div>
  ${redirected?`<div style="font-size:11px;opacity:.72;margin-top:4px">Esta aba continua pertencendo ao Slot ${Number(c.slotIndex)+1} / <b>${escapeHtml(owner.nome)}</b>.</div>`:''}
  <div style="font-size:12px;opacity:.8;margin-top:7px">${state}</div>
  <div style="font-size:12px;opacity:.68;margin-top:3px">${c.externalWaiting?'Proteção externa':'Limite máximo'}: ${Number.isFinite(max)?fmt(max):'sem limite'}</div>
  <div style="margin-top:8px;font-size:12px;font-weight:900">TAREFAS DA SESSÃO</div>
  ${taskHtml}
  <button id="wait" style="width:100%;border:0;border-radius:8px;padding:9px;margin-top:9px;font-weight:900;cursor:pointer;background:#29395d;color:#fff">${c.waitingTask?'▶ Retomar contador de inatividade':'⏳ Estou aguardando uma tarefa'}</button>
  <button id="end" style="width:100%;border:0;border-radius:8px;padding:9px;margin-top:6px;font-weight:900;cursor:pointer;background:#4b2430;color:#fff">Encerrar este slot agora</button>`;

  box.querySelectorAll('.task').forEach(b=>{
   if(b.disabled)return;
   b.onclick=()=>{
    const k=b.dataset.task;
    if(k==='faucet'){
     const cur=getActiveBySession(sid);
     if(cur&&!cur.collected){
      collection(owner,cur.sessionId,{method:'manual'});
      cur.collected=true;cur.collectedAt=Date.now();
      cur.collectionMethod='manual';saveSession(cur);
     }
    }
    markDone(sid,k,'manual');render();
   };
  });
  box.querySelector('#wait').onclick=()=>{
   const cur=getActiveBySession(sid);
   if(cur)setWaiting(sid,!cur.waitingTask);
   render();
  };
  box.querySelector('#end').onclick=()=>requestClose(sid,'encerrada_manualmente');
 }
 render();
 return{box,render};
}

// DETECTOR AUTOMÁTICO DA FAUCET

function startDetector(p,sid,onUpdate){
 const cfg=p.detectarColeta||null;
 if(!cfg)return()=>{};
 const path=location.pathname.toLowerCase();
 const allowed=(cfg.rotasPermitidas||[]).map(x=>String(x).toLowerCase());
 const blocked=(cfg.rotasBloqueadas||[]).map(x=>String(x).toLowerCase());
 if(allowed.length&&!allowed.some(x=>path.includes(x)))return()=>{};
 if(blocked.some(x=>path.includes(x)))return()=>{};

 const req=(cfg.textosObrigatorios||[]).map(normText).filter(Boolean);
 const rx=cloneRx(cfg.regexEvento),mode=String(cfg.modo||'live');
 const gg=Number(cfg.grupoGanho||1),gu=Number(cfg.grupoUnidade||0);
 const fixedUnit=String(cfg.unidade||'').trim();

 if(!req.length&&!rx)return()=>{};
 let obs=null,int=null,stopped=false;
 const stop=()=>{
  if(stopped)return;
  stopped=true;obs?.disconnect();
  if(int)clearInterval(int);
 };
 const text=()=>normText(document.body?.innerText||'');
 const match=t=>{const r=cloneRx(rx);return r?r.exec(t):null};

 if(mode==='baseline-change'){
  const c=getActiveBySession(sid);
  if(c&&c.detectorBaselineSignature==null){
   const m=match(text());
   c.detectorBaselineSignature=m?normText(m[0]):'__none__';
   saveSession(c);
  }
 }

 function register(m){
  const c=getActiveBySession(sid);
  if(!c||c.platformKey!==pkey(p)||c.collected)return;
  let gain=null;
  if(m&&m[gg]!=null)gain=parseNum(m[gg]);
  const unit=gu&&m&&m[gu]!=null?String(m[gu]).trim().toUpperCase():fixedUnit;
  collection(p,c.sessionId,{method:'automatico',gain,unit});
  c.collected=true;c.collectedAt=Date.now();
  c.collectionMethod='automatico';c.collectionDetection=mode;
  c.gainValue=gain!=null&&Number.isFinite(Number(gain))?Number(gain):null;
  c.gainUnit=c.gainValue!=null?unit:'';
  saveSession(c);
  resolveTask(c.sessionId,'faucet',{method:'automatico',note:'Faucet concluída',gainValue:null,gainUnit:''});
  onUpdate?.();stop();
 }

 function verify(){
  if(stopped)return;
  const c=getActiveBySession(sid);
  if(!c||c.platformKey!==pkey(p)){stop();return}
  if(c.collected){stop();return}
  const t=text(),ok=req.length?req.every(x=>t.includes(x)):true,m=match(t);
  if(mode==='baseline-change'){
   if(!m)return;
   const sig=normText(m[0]),base=String(c.detectorBaselineSignature??'__none__');
   if(sig!==base)register(m);
   return;
  }
  if(ok&&(rx?!!m:true))register(m);
 }

 obs=new MutationObserver(verify);
 obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true});
 int=setInterval(verify,500);verify();
 return stop;
}

// AUTOMAÇÕES ESPECÍFICAS

function originOf(p){return normUrl(p?.url)?.origin||''}
function isCryptoJunkie(p){return originOf(p)==='https://cryptojunkie.net'}
function isSimpleBits(p){return originOf(p)==='https://simplebits.io'}
function isOurcoincash(p){return originOf(p)==='https://ourcoincash.xyz'}
function isFreesolana(p){return originOf(p)==='https://freesolana.top'}
function isEarnbitmoon(p){return originOf(p)==='https://earnbitmoon.club'}
function isEarnSolana(p){return originOf(p)==='https://earnsolana.xyz'}
function isPickFamily(p){return ['https://bchpick.io','https://suipick.io'].includes(originOf(p))||['LitePick','SolPick','dogepick','tronpick','bnbpick','tonpick'].includes(String(p?.nome||''))}

function actionableControls(){
 return [...document.querySelectorAll('a,button,input[type="button"],input[type="submit"]')].filter(el=>{
  if(el.disabled)return false;
  const aria=String(el.getAttribute?.('aria-disabled')||'').toLowerCase();
  if(aria==='true')return false;
  return true;
 });
}
function controlText(el){
 return normText([
  el?.textContent,el?.value,el?.id,el?.name,el?.title,
  el?.getAttribute?.('aria-label')
 ].filter(Boolean).join(' '));
}
function hasControlExact(word){
 const w=normText(word);
 return actionableControls().some(el=>controlText(el)===w);
}
function shortlinkVisitAvailable(){
 return actionableControls().some(el=>{
  const t=controlText(el);
  return t==='visit'||(/^visit\s/.test(t)&&t.length<=18);
 });
}

// ── Sobe na árvore verificando display:none — respeita filtro VM ──
function isElementVisible(el){
 let node=el;
 while(node&&node!==document.documentElement){
  const cs=window.getComputedStyle(node);
  if(cs.display==='none'||cs.visibility==='hidden')return false;
  node=node.parentElement;
 }
 return true;
}

// ── actionableControls filtrando elementos ocultos pelo VM ──
function visibleActionableControls(){
 return actionableControls().filter(isElementVisible);
}

// ── shortlinkVisitAvailable respeitando display:none do filtro VM ──
function visibleShortlinkVisitAvailable(){
 return visibleActionableControls().some(el=>{
  const t=controlText(el);
  return t==='visit'||(/^visit\s/.test(t)&&t.length<=18);
 });
}

// ── Detector genérico de tarefa indisponível (PTC e Shortlinks) ──
// pageReadyFn(): retorna true quando a lista já carregou
// matchFn(): retorna true se há algum botão visível disponível
// graceMs: tempo que a ausência deve persistir antes de skipTask
function detectGenericUnavailable(sid,task,pageReadyFn,matchFn,graceMs){
 graceMs=graceMs||4000;
 let unavailableSince=0;
 return observeLoop(function(stop){
  var a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid){stop();return}
  ensureTasks(a);
  if(!a.taskSelection[task]||a.taskState[task].done){stop();return}
  if(!pageReadyFn()){unavailableSince=0;return}
  if(matchFn()){unavailableSince=0;return}
  if(!unavailableSince)unavailableSince=Date.now();
  if(Date.now()-unavailableSince>=graceMs){
   skipTask(sid,task,'Sem '+(task==='ptc'?'PTC':'Shortlink')+' disponível');
   stop();
  }
 });
}

function observeLoop(verify,delay=500){
 let stopped=false,obs=null,int=null;
 const stop=()=>{
  if(stopped)return;
  stopped=true;obs?.disconnect();
  if(int)clearInterval(int);
 };
 const run=()=>{if(!stopped)verify(stop)};
 obs=new MutationObserver(run);
 obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true});
 int=setInterval(run,delay);
 run();
 return stop;
}

// CRYPTOJUNKIE

function startCryptoJunkieAutomation(owner,sid,onUpdate){
 if(!isCryptoJunkie(owner))return()=>{};
 const path=location.pathname.toLowerCase();

 // Detector de Shortlinks CryptoJunkie
 // Fluxo: /shortlinks.html → VM clica Visit (filtrado) → shortlink externo
 //        → /shortlinks/success.html → acumula ganho no sessionStorage
 //        → volta /shortlinks.html → VM clica próximo Visit disponível
 //        → quando não há mais Visit visíveis (filtro esgotou) → resolveTask
 //        → se nunca houve nenhum desde o início → skipTask
 const CJ_SL_KEY='cj_sl_gain_'+sid;   // ganho acumulado (Junk)
 const CJ_SL_DONE_KEY='cj_sl_done_'+sid; // flag: pelo menos 1 feito

 // Parte 1: detecta /shortlinks/success.html dinamicamente (location.pathname muda a cada navegação)
 const stopSuccess=observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid||a.platformKey!==pkey(owner)){stop();return}
  ensureTasks(a);
  if(!a.taskSelection.shortlinks||a.taskState.shortlinks.done){
   sessionStorage.removeItem(CJ_SL_KEY);
   sessionStorage.removeItem(CJ_SL_DONE_KEY);
   stop();return;
  }
  // Usa location.pathname dinâmico — não o path estático capturado no início
  if(!location.pathname.toLowerCase().endsWith('/shortlinks/success.html'))return;
  const m=/congratulations!\s+you received\s+([0-9]+(?:[.,][0-9]+)?)\s+junk\b/i.exec(document.body?.innerText||'');
  if(m){
   const gain=parseNum(m[1])||0;
   const prev=Number(sessionStorage.getItem(CJ_SL_KEY)||0);
   sessionStorage.setItem(CJ_SL_KEY,String(prev+gain));
   sessionStorage.setItem(CJ_SL_DONE_KEY,'1');
   // Uma captura por página de sucesso. Desconectar ANTES do render:
   // o painel altera o DOM e dispararia o mesmo observador indefinidamente.
   stop();
   onUpdate?.();
  }
 });

 // Detector de PTC por contagem de cards .website_block
 // FIX: usa sessionStorage para persistir lastCount entre navegações na mesma aba.
 // Fluxo: /ptc.html salva count → VM navega /surf.php → volta /ptc.html
 //        → lê count anterior → compara → detecta diminuição → resolveTask
 const CJ_PTC_KEY='cj_ptc_lastCount_'+sid;
 const stopPtc=path.endsWith('/ptc.html')?observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid||a.platformKey!==pkey(owner)){stop();return}
  ensureTasks(a);
  if(!a.taskSelection.ptc||a.taskState.ptc.done){
   sessionStorage.removeItem(CJ_PTC_KEY);
   stop();return;
  }

  const cards=document.querySelectorAll('.website_block');
  const count=cards.length;

  // Página ainda carregando — aguarda #grey-box ou pelo menos 1 card
  if(!document.querySelector('#grey-box')&&count===0)return;

  // Lê contagem anterior do sessionStorage (persiste entre navegações da aba)
  const raw=sessionStorage.getItem(CJ_PTC_KEY);
  const lastCount=raw!==null?Number(raw):undefined;

  // Inicializa na primeira leitura válida
  if(lastCount===undefined){
   sessionStorage.setItem(CJ_PTC_KEY,String(count));
   return;
  }

  // Texto de ausência total (fallback)
  if(normText(document.body?.innerText||'').includes('there is no website available yet!')){
   sessionStorage.removeItem(CJ_PTC_KEY);
   if(skipTask(sid,'ptc','Sem PTC disponível'))onUpdate?.();
   stop();
   return;
  }

  // Count diminuiu = card foi removido = PTC clicado com sucesso
  if(count<lastCount){
   sessionStorage.setItem(CJ_PTC_KEY,String(count));
   if(resolveTask(sid,'ptc',{method:'automatico',note:'1 PTC concluído',gainValue:10,gainUnit:'Junk'}))onUpdate?.();
   // Se chegou a zero = acabaram todos
   if(count===0){
    sessionStorage.removeItem(CJ_PTC_KEY);
    if(skipTask(sid,'ptc','Sem mais PTC disponível'))onUpdate?.();
    stop();
   }
   return;
  }

  // Zero cards desde o início (página carregou vazia)
  if(count===0&&lastCount===0){
   sessionStorage.removeItem(CJ_PTC_KEY);
   if(skipTask(sid,'ptc','Sem PTC disponível'))onUpdate?.();
   stop();
   return;
  }

  // Atualiza sessionStorage com valor atual
  sessionStorage.setItem(CJ_PTC_KEY,String(count));
 }):()=>{};

 // Parte 2: em /shortlinks.html — usa location.pathname dinâmico, não path estático
 let cjSlNoVisitSince=0; // v16.1: variável local (antes usava stopLinks._noVisitSince e dava erro de inicialização)
 const stopLinks=path.endsWith('/shortlinks.html')?observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid||a.platformKey!==pkey(owner)){stop();return}
  ensureTasks(a);
  if(!a.taskSelection.shortlinks||a.taskState.shortlinks.done){
   sessionStorage.removeItem(CJ_SL_KEY);
   sessionStorage.removeItem(CJ_SL_DONE_KEY);
   stop();return;
  }

  // Só age quando estiver na página de lista (não na success nem em shortlink externo)
  if(!location.pathname.toLowerCase().endsWith('/shortlinks.html'))return;

  // Lista ainda não carregou
  const t=normText(document.body?.innerText||'');
  if(!t.includes('visit shortlinks')&&!t.includes('solve these shortlinks'))return;

  // Ainda há Visit visíveis? Aguarda o script da VM trabalhar
  if(visibleShortlinkVisitAvailable()){
   cjSlNoVisitSince=0;
   return;
  }

  // Sem Visit visíveis — inicia grace period
  if(!cjSlNoVisitSince)cjSlNoVisitSince=Date.now();
  if(Date.now()-cjSlNoVisitSince<4000)return;

  // Grace esgotou — decide: concluído ou indisponível
  const totalGain=Number(sessionStorage.getItem(CJ_SL_KEY)||0);
  const hadAny=sessionStorage.getItem(CJ_SL_DONE_KEY)==='1';

  sessionStorage.removeItem(CJ_SL_KEY);
  sessionStorage.removeItem(CJ_SL_DONE_KEY);

  if(hadAny){
   // Fez pelo menos 1 shortlink → CONCLUÍDO
   resolveTask(sid,'shortlinks',{
    method:'automatico',
    note:'Todos os shortlinks disponíveis concluídos',
    gainValue:totalGain||null,
    gainUnit:totalGain?'Junk':''
   });
  }else{
   // Nunca houve nenhum visível → INDISPONÍVEL
   skipTask(sid,'shortlinks','Sem shortlinks disponíveis no filtro');
  }
  onUpdate?.();
  stop();
 }):()=>{};

 return()=>{stopSuccess();stopPtc();stopLinks()};
}

// SIMPLEBITS

function startSimpleBitsAutomation(owner,sid,onUpdate){
 if(!isSimpleBits(owner))return()=>{};
 const path=location.pathname.toLowerCase();
 const successRx=/you received\s+([0-9]+(?:[.,][0-9]+)?)\s+tokens?\s+and\s+([0-9]+(?:[.,][0-9]+)?)\s+exp\b/i;
 let initial=successRx.exec(document.body?.innerText||'');
 let wasSuccessVisible=!!initial;
 let lastSuccessSig=initial?normText(initial[0]):'';
 let noPtcSince=0;

 function applySuccess(task,m){
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid)return false;
  ensureTasks(a);
  if(!a.taskSelection?.[task]||a.taskState?.[task]?.done)return false;

  const tokens=parseNum(m[1]),exp=parseNum(m[2]);

  if(task==='faucet'){
   if(!a.collected){
    collection(owner,sid,{method:'automatico',gain:tokens,unit:'Tokens'});
    const cur=getActiveBySession(sid);
    if(cur&&cur.sessionId===sid){
     cur.collected=true;cur.collectedAt=Date.now();
     cur.collectionMethod='automatico';
     cur.gainValue=tokens;cur.gainUnit='Tokens';
     saveSession(cur);
    }
   }
   if(Number.isFinite(exp))gainOnly(owner,'Exp',exp);
   return resolveTask(sid,'faucet',{method:'automatico',note:'Faucet concluída'});
  }

  const ok=resolveTask(sid,task,{
   method:'automatico',note:`${TASK_LABELS[task]} concluído`,
   gainValue:tokens,gainUnit:'Tokens'
  });
  if(ok&&Number.isFinite(exp))gainOnly(owner,'Exp',exp);
  return ok;
 }

 return observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid||a.platformKey!==pkey(owner)){stop();return}
  ensureTasks(a);
  const raw=document.body?.innerText||'',text=normText(raw),m=successRx.exec(raw);
  const sig=m?normText(m[0]):'';
  const newSuccess=!!m&&(!wasSuccessVisible||sig!==lastSuccessSig);

  if(newSuccess){
   let task=null;
   if(path.includes('/faucet'))task='faucet';
   else if(path.includes('/ptc'))task='ptc';
   else if(path.includes('/shortlink'))task='shortlinks';

   if(task&&applySuccess(task,m))onUpdate?.();
   lastSuccessSig=sig;
  }

  wasSuccessVisible=!!m;
  if(m)lastSuccessSig=sig;

  if(a.taskSelection.ptc&&!a.taskState.ptc.done&&path.includes('/ptc')){
   const unavailable=text.includes('there is not ptc ads at this moment')||/\bavailable ptc\s*0\b/i.test(text);
   if(unavailable&&!newSuccess){
    if(!noPtcSince)noPtcSince=Date.now();
    if(Date.now()-noPtcSince>=1600){
     if(skipTask(sid,'ptc','Sem PTC disponível'))onUpdate?.();
    }
   }else noPtcSince=0;
  }
 });
}

// SIMPLEBITS — detector genérico de PTC e Shortlinks (respeita filtro VM)
// Plugado após startSimpleBitsAutomation via startSpecialAutomations
function startSimpleBitsGenericDetectors(owner,sid){
 if(!isSimpleBits(owner))return()=>{};
 const path=location.pathname.toLowerCase();

 const stopPtc=path.includes('/ptc')?detectGenericUnavailable(
  sid,'ptc',
  ()=>normText(document.body?.innerText||'').includes('ptc'),
  ()=>visibleActionableControls().some(el=>{const t=controlText(el);return t==='view'||t==='view ad'||t==='start'}),
  3000
 ):()=>{};

 const stopLinks=path.includes('/shortlink')?detectGenericUnavailable(
  sid,'shortlinks',
  ()=>!!document.querySelector('[class*="shortlink"],[class*="link"]'),
  ()=>visibleShortlinkVisitAvailable()||visibleActionableControls().some(el=>{const t=controlText(el);return t==='start'||t==='go'||t==='claim'}),
  3500
 ):()=>{};

 return()=>{stopPtc();stopLinks()};
}

// OURCOINCASH

function startOurcoincashAutomation(owner,sid,onUpdate){
 if(!isOurcoincash(owner))return()=>{};
 const path=location.pathname.toLowerCase();
 const rx=/good job!\s*([0-9]+(?:[.,][0-9]+)?)\s+coins?\s+has been added to your balance/i;
 let initial=rx.exec(document.body?.innerText||'');
 let wasVisible=!!initial,lastSig=initial?normText(initial[0]):'';

 // Detecção de sucesso de PTC (mantida)
 const stopSuccess=observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid||a.platformKey!==pkey(owner)){stop();return}
  ensureTasks(a);
  const raw=document.body?.innerText||'',m=rx.exec(raw),sig=m?normText(m[0]):'';
  const newEvent=!!m&&(!wasVisible||sig!==lastSig);
  if(newEvent&&path.includes('/ptc')&&a.taskSelection.ptc&&!a.taskState.ptc.done){
   const gain=parseNum(m[1]);
   if(gainOnly(owner,'coins',gain))onUpdate?.();
  }
  wasVisible=!!m;
  if(m)lastSig=sig;
 });

 // Ourcoincash uses the explicit VM PTC receipt. Neither a running view nor
 // a temporarily missing list button proves that PTC is unavailable.
 const stopPtc=()=>{};

 // Detector genérico Shortlinks — respeita display:none do filtro VM
 const stopLinks=path.includes('/links')?detectGenericUnavailable(
  sid,'shortlinks',
  ()=>!!document.querySelector('.link-block,.shortlink-block,button'),
  ()=>visibleActionableControls().some(el=>{const t=controlText(el);return t==='go'||t==='start'||t==='visit'||t==='claim'}),
  4000
 ):()=>{};

 return()=>{stopSuccess();stopPtc();stopLinks()};
}

// EARNBITMOON

function earnbitmoonVisitAvailable(){
 return actionableControls().some(el=>{
  const t=controlText(el);
  return t==='visit'||t==='visit ad'||t==='visit now'||(/^visit\b/.test(t)&&t.length<=24);
 });
}
function startEarnbitmoonAutomation(owner,sid,onUpdate){
 if(!isEarnbitmoon(owner))return()=>{};
 const path=location.pathname.toLowerCase();
 let noVisitSince=0;
 const successRx=/success!?\s*you received\s+([0-9]+(?:[.,][0-9]+)?)\s+coins?!?/i;

 // Regex de sucesso de shortlink: "Congratulations! You received X.XX Coins."
 const shortlinkSuccessRx=/congratulations!\s*you received\s+([0-9]+(?:[.,][0-9]+)?)\s+coins?\.?/i;
 let shortlinkSuccessInitial=shortlinkSuccessRx.exec(document.body?.innerText||'');
 let shortlinkWasVisible=!!shortlinkSuccessInitial;
 let shortlinkLastSig=shortlinkSuccessInitial?normText(shortlinkSuccessInitial[0]):'';

 return observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid||a.platformKey!==pkey(owner)){stop();return}
  ensureTasks(a);

  const raw=document.body?.innerText||'';
  const text=normText(raw);

  // ── Detecção de sucesso de SHORTLINK ─────────────────────────
  // Página: /shortlinks/success.html
  // Texto:  "Congratulations! You received X.XX Coins."
  if(a.taskSelection.shortlinks&&!a.taskState.shortlinks.done&&path.includes('/shortlinks/success')){
   const m=shortlinkSuccessRx.exec(raw);
   const sig=m?normText(m[0]):'';
   const newEvent=!!m&&(!shortlinkWasVisible||sig!==shortlinkLastSig);
   if(newEvent){
    const gain=parseNum(m[1]);
    if(resolveTask(sid,'shortlinks',{method:'automatico',note:'1 Shortlink concluído',gainValue:gain,gainUnit:'Coins'}))onUpdate?.();
   }
   shortlinkWasVisible=!!m;
   if(m)shortlinkLastSig=sig;
  }

  // ── Detecção de sucesso e indisponibilidade de PTC ────────────
  if(!a.taskSelection.ptc||a.taskState.ptc.done)return;

  if(path.includes('/surf.php')){
   const m=successRx.exec(raw);
   if(m){
    const gain=parseNum(m[1]);
    if(resolveTask(sid,'ptc',{method:'automatico',note:'1 PTC concluído',gainValue:gain,gainUnit:'Coins'}))onUpdate?.();
    return;
   }
  }

  if(path.endsWith('/ptc.html')){
   const loaded=text.includes('view ads');
   // visibleActionableControls respeita display:none do filtro VM
   const hasVisit=loaded&&visibleActionableControls().some(el=>{
    const t=controlText(el);
    return t==='visit'||t==='visit ad'||t==='visit now'||(/^visit\b/.test(t)&&t.length<=24);
   });
   if(loaded&&!hasVisit){
    if(!noVisitSince)noVisitSince=Date.now();
    if(Date.now()-noVisitSince>=4500){
     if(skipTask(sid,'ptc','Sem PTC disponível'))onUpdate?.();
    }
   }else noVisitSince=0;
  }
 });

 // Detector genérico Shortlinks Earnbitmoon — respeita display:none do filtro VM
 const stopLinksEbm=path.includes('/shortlinks')||path.includes('/links')?detectGenericUnavailable(
  sid,'shortlinks',
  ()=>!!document.querySelector('[class*="shortlink"],[class*="link"],.ebm-shortlink-action'),
  ()=>visibleShortlinkVisitAvailable()||visibleActionableControls().some(el=>{const t=controlText(el);return t==='go'||t==='start'||t==='claim'}),
  3500
 ):()=>{};

 return()=>{stopLinksEbm()};
}

// FAMÍLIA PICK — DETECÇÃO DE CLIQUE EM DICE

function installPickDiceDetector(owner,sid,onUpdate){
 if(!isPickFamily(owner))return()=>{};
 let stopped=false;

 const handler=e=>{
  if(stopped)return;
  const a=getActiveBySession(sid);
  if(!a||a.sessionId!==sid){cleanup();return}
  ensureTasks(a);
  if(!a.taskSelection.dice||a.taskState.dice.done)return;

  const el=e.target?.closest?.('button,a,input[type="button"],input[type="submit"]');
  if(!el)return;
  const t=controlText(el);
  const body=normText(document.body?.innerText||'');
  const path=location.pathname.toLowerCase();

  const diceContext=path.includes('dice')||body.includes('bet amount')||body.includes('dice game')||body.includes('roll dice');
  const action=/\b(roll|bet|play)\b/.test(t);

  if(diceContext&&action){
   setTimeout(()=>{
    const cur=getActiveBySession(sid);
    if(!cur||cur.sessionId!==sid)return;
    ensureTasks(cur);
    if(cur.taskSelection.dice&&!cur.taskState.dice.done){
     if(resolveTask(sid,'dice',{method:'automatico',note:'1 jogada de Dice realizada'}))onUpdate?.();
    }
   },1200);
  }
 };

 const cleanup=()=>{
  if(stopped)return;
  stopped=true;
  document.removeEventListener('click',handler,true);
 };
 document.addEventListener('click',handler,true);
 return cleanup;
}

// ESPERA DURANTE REDIRECIONAMENTOS EXTERNOS

function syncExternalWaiting(sid,redirected){
 const a=getActiveBySession(sid);
 if(!a||a.sessionId!==sid)return;

 if(redirected){
  if(!a.externalWaiting){
   a.externalWaiting=true;
   a.waitingBeforeExternal=!!a.waitingTask;
   a.waitingTask=true;
   a.externalDeadlineAt=Date.now()+EXTERNAL_TASK_GRACE;
   saveSession(a);
  }
 }else if(a.externalWaiting){
  a.externalWaiting=false;
  a.waitingTask=!!a.waitingBeforeExternal;
  a.waitingBeforeExternal=false;
  a.externalDeadlineAt=0;
  a.lastActivityAt=Date.now();
  saveSession(a);
 }
}

// V16.13: registrar a saída do Shortlink antes de depender do script no destino.
function installShortlinkDeparture(sid){
 let armedAt=0,departureObserved=false,rollbackTimer=null;
 const shortlinkPath=()=>/\/(?:links|shortlinks?|link)(?:\.html?|\/|$)/i.test(location.pathname);
 const active=()=>{
  const a=getActiveBySession(sid);
  if(!a||!isOwner(a)||a.closeRequestedAt)return null;
  ensureTasks(a);
  return a.taskSelection.shortlinks&&!a.taskState.shortlinks.done?a:null;
 };
 const arm=e=>{
  if(!shortlinkPath()||!active())return;
  const control=e.target?.closest?.('a,button,input[type="submit"]');
  const form=e.target?.closest?.('form')||control?.closest?.('form');
  const target=form?.getAttribute('action')||control?.getAttribute('href')||'';
  let url;try{url=new URL(target,location.href)}catch{return;}
  if(!/^https?:$/.test(url.protocol))return;
  const internalStep=/\/(?:links|shortlinks?)\/(?:go|pre_verify|verify|start)(?:\/|$)/i.test(url.pathname);
  const externalLink=target&&url.origin!==location.origin;
  if(internalStep||externalLink){
   armedAt=Date.now();departureObserved=false;
   syncExternalWaiting(sid,true);
   const current=getActiveBySession(sid);
   if(current)heartbeat(current,{redirected:true,departureArmed:true});
   clearTimeout(rollbackTimer);
   rollbackTimer=setTimeout(()=>{
    if(!departureObserved&&active()&&shortlinkPath())syncExternalWaiting(sid,false);
   },30000);
  }
 };
 const depart=()=>{
  const a=active();if(!a||!shortlinkPath())return;
  const intermediate=/\/(?:links|shortlinks?)\/(?:go|pre_verify|verify|start)(?:\/|$)/i.test(location.pathname);
  if(!intermediate&&(!armedAt||Date.now()-armedAt>30000))return;
  departureObserved=true;clearTimeout(rollbackTimer);
  syncExternalWaiting(sid,true);
  const current=getActiveBySession(sid);
  if(current)heartbeat(current,{redirected:true,departure:true});
 };
 document.addEventListener('click',arm,true);
 document.addEventListener('submit',arm,true);
 window.addEventListener('pagehide',depart,true);
 const resume=e=>{if(e.persisted&&getActiveBySession(sid)){
  clearTimeout(rollbackTimer);armedAt=0;departureObserved=false;syncExternalWaiting(sid,false);
 }};
 window.addEventListener('pageshow',resume);
 return()=>{
  clearTimeout(rollbackTimer);
  document.removeEventListener('click',arm,true);
  document.removeEventListener('submit',arm,true);
  window.removeEventListener('pagehide',depart,true);
  window.removeEventListener('pageshow',resume);
 };
}

// ── Detector genérico universal — PTC e Shortlinks para todas as plataformas ──
// Cobre: Firefaucet, CryptoClics, FreeLTC, Freesolana, CryptoFaucetGo, Earnsolana
// e qualquer plataforma sem automação específica
// Funciona em QUALQUER site: procura por botões visíveis (Visit/View/Go/Start/Claim)
// Respeita display:none do filtro VM — se os 5 da whitelist foram ocultados, detecta como vazio
function startGenericTaskDetectors(owner,sid){
 // Freesolana usa as frases padrão FuBu (setStatus da VM) — detector genérico desativado
 // (ele pulava o PTC em /ptc/view/ por não achar botão Visit/View)
 if(isFreesolana(owner))return()=>{};
 const path=location.pathname.toLowerCase();

 // Padrões de URL de PTC conhecidos: /ptc /ptc.html e variações
 const isPtcPath=path.includes('/ptc')&&!isOurcoincash(owner);

 // Padrões de URL de Shortlinks conhecidos: /link.html /shortlink /shortlink.html e variações
 // CryptoJunkie já tem detector específico para a lista e leitura dos status VM.
 // /shortlink.php é a validação de Claim Reward, não uma lista vazia.
 // Evitar que este detector paralelo encerre a tarefa enquanto aguarda o Cloudflare.
 const isLinksPath=!isCryptoJunkie(owner)&&(
  path.includes('/link.html')||
  path.includes('/shortlink')||
  path.includes('/links')
 );

 // PTC: botões Visit/View em página de PTC
 const stopPtc=isPtcPath?detectGenericUnavailable(
  sid,'ptc',
  ()=>document.querySelectorAll('button,a[href]').length>3,
  ()=>visibleActionableControls().some(el=>{
   const t=controlText(el);
   return /^visit\b/.test(t)||t==='view'||t==='view ad'||t==='view now';
  }),
  5000
 ):()=>{};

 // Shortlinks: botões Visit/Go/Start/Claim/Earn em página de links
 const stopLinks=isLinksPath?detectGenericUnavailable(
  sid,'shortlinks',
  ()=>document.querySelectorAll('button,a[href]').length>3,
  ()=>visibleShortlinkVisitAvailable()||visibleActionableControls().some(el=>{
   const t=controlText(el);
   return t==='go'||t==='start'||t==='claim'||t==='earn';
  }),
  5000
 ):()=>{};

 return()=>{stopPtc();stopLinks()};
}

function startSpecialAutomations(owner,sid,onUpdate){
 const stops=[
  startCryptoJunkieAutomation(owner,sid,onUpdate),
  startSimpleBitsAutomation(owner,sid,onUpdate),
  startSimpleBitsGenericDetectors(owner,sid),
  startOurcoincashAutomation(owner,sid,onUpdate),
  startEarnbitmoonAutomation(owner,sid,onUpdate),
  installPickDiceDetector(owner,sid,onUpdate),
  // Universal: cobre todas as plataformas sem automação específica
  startGenericTaskDetectors(owner,sid)
 ].filter(fn=>typeof fn==='function');

 return()=>stops.forEach(fn=>{try{fn()}catch{}});
}

// EXECUÇÃO DA SESSÃO

function installAdlinkCoordination(owner,sid,onUpdate){
 let stopped=false;
 function announce(finished=false){
  const a=getActiveBySession(sid);
  const c=getCfg(owner);
  window.dispatchEvent(new CustomEvent('FUBU_ADLINK_CONTEXT',{detail:JSON.stringify({
   sid,homeOrigin:new URL(owner.url).origin,block:c.blockAdlinkDuplicates===true,
   selected:!!a?.taskSelection?.shortlinks&&!a?.taskState?.shortlinks?.done,
   finished:finished||!a||!!a.closeRequestedAt
  })}));
 }
 function status(event){
  if(stopped||typeof event.detail!=='string')return;
  let message;try{message=JSON.parse(event.detail)}catch{return}
  const a=getActiveBySession(sid);
  if(!message.ok||!message.blocked||!message.detected||!a||a.closeRequestedAt||
   !getCfg(owner).blockAdlinkDuplicates||!a.taskSelection?.shortlinks||a.taskState?.shortlinks?.done)return;
  // This is session-local unavailability, not a successful Shortlink or a daily limit.
  syncExternalWaiting(sid,false);
  if(resolveTask(sid,'shortlinks',{method:'duplicidade_addlink',skipped:true,
   note:'Duplicidade add link - Shortlink encerrado'}))onUpdate?.();
 }
 window.addEventListener('FUBU_ADLINK_STATUS',status);
 const timer=setInterval(()=>announce(),1000);
 announce();
 return()=>{announce(true);stopped=true;clearInterval(timer);window.removeEventListener('FUBU_ADLINK_STATUS',status)};
}

function runOwned(owner,sid,redirected){
 let a=getActiveBySession(sid);
 if(!a||a.platformKey!==pkey(owner))return;
 if(!isOwner(a))claim(a);
 persistTabOwner(a);
 syncExternalWaiting(sid,!!redirected);
 a=getActiveBySession(sid);
 if(!a)return;
 a.lastActivityAt=Date.now();
 saveSession(a);

 const remove=installActivity(sid);
 const stopDeparture=!redirected?installShortlinkDeparture(sid):()=>{};
 const panel=createPanel(owner,sid,redirected);
 const stopAdlink=installAdlinkCoordination(owner,sid,()=>panel?.render());
 const stopSpecial=startSpecialAutomations(owner,sid,()=>panel?.render());
 const stopStatusWatch=watchJcStatus(sid,()=>panel?.render());
 let stopFaucet=()=>{},selfAttempt=0,lastTry=0;

 function hb(){
  const c=getActiveBySession(sid);
  if(!c)return false;
  heartbeat(c,{redirected:!!redirected,selfCloseAttemptAt:selfAttempt});
  return true;
 }
 function selfClose(){
  const current=getActiveBySession(sid);
  if(!current||current.platformKey!==pkey(owner)||!isOwner(current))return;
  const now=Date.now();
  if(lastTry&&now-lastTry<700)return;
  lastTry=now;
  if(!selfAttempt)selfAttempt=now;
  hb();
  try{window.close()}
  catch(e){console.warn(`[Central V14] Slot ${Number(a.slotIndex)+1}: auto-fechamento falhou:`,e)}
 }

 hb();

 if(!redirected&&normalizeTasks(a.taskSelection).faucet){
  stopFaucet=startDetector(owner,sid,()=>panel?.render())||(()=>{});
 }

 if(!redirected&&normalizeTasks(a.taskSelection).madfaucet){
  const stopOriginal=stopFaucet;
  const stopMad=startMadFaucetDetector(owner,sid,()=>panel?.render());
  stopFaucet=()=>{stopOriginal?.();stopMad?.();};
 }

 const timer=setInterval(()=>{
  const c=getActiveBySession(sid);
  if(!c){
   clearInterval(timer);
   remove?.();stopDeparture?.();stopSpecial?.();stopFaucet?.();stopStatusWatch?.();stopAdlink?.();
   panel?.box?.remove();
   return;
  }
  hb();
  const reason=evaluateEnd(c,Date.now());
  if(reason&&!c.closeRequestedAt)requestClose(sid,reason);
  if(c.closeRequestedAt)selfClose();
  panel?.render();
 },HB_MS);

 const slotIndex=Number(a.slotIndex);
 GM_addValueChangeListener(slotKey(slotIndex),()=>{
  const c=getActiveBySession(sid);
  if(c?.closeRequestedAt)selfClose();
  panel?.render();
 });
}
// ===== CADASTRO PELA CENTRAL — V15 =====

const F15_KEY=KP+'catalogV15';
const f15Builtins=new Map(PLATAFORMAS.map(p=>[pkey(p),{...p}]));
// Preserve existing custom IDs/settings for these newly supported native sites.
function f15Builtin(id,url){
 const byId=f15Builtins.get(id);
 if(byId)return byId;
 const origin=normUrl(url)?.origin;
 if(!['https://bchpick.io','https://suipick.io'].includes(origin))return null;
 return [...f15Builtins.values()].find(p=>normUrl(p.url)?.origin===origin)||null;
}
const f15OldCfg=getCfg, f15OldEnabled=enabled;
const f15OldRender=renderCentral, f15OldDetector=startDetector;
const f15OldSpecial=startSpecialAutomations;
let f15Catalog=[];

function f15Settings(c){
 if(!c||typeof c!=='object')throw Error('Configuração ausente.');
 const n={autoRest:c.autoRest===true,
  blockAdlinkDuplicates:c.blockAdlinkDuplicates===true,
  madFaucetMode:c.madFaucetMode==='manual'?'manual':'message',
  madFaucetMessage:String(c.madFaucetMessage??'Mad Faucet Concluído').trim(),
  madFaucetPath:String(c.madFaucetPath??'/madfaucet').trim()
 };
 if(n.madFaucetMessage.length>500||n.madFaucetPath.length>1000||
  (n.madFaucetMode==='message'&&(!n.madFaucetMessage||!n.madFaucetPath.startsWith('/')||n.madFaucetPath.startsWith('//')||/[?#]/.test(n.madFaucetPath)))){
  throw Error('Confira a mensagem e o caminho exato da Mad Faucet.');
 }

 for(const k of [
  'cooldownMinutes','cooldownMaxMinutes',
  'workMs','restMs','maxSessionMs','inactivityMs'
 ]){
  if(typeof c[k]!=='number'||!Number.isFinite(c[k])){
   throw Error('Tempo inválido: '+k);
  }
  n[k]=c[k];
 }

 if(
  n.cooldownMinutes<=0||
  n.cooldownMaxMinutes<n.cooldownMinutes||
  n.workMs<0||
  n.restMs<=0||
  n.maxSessionMs<0||
  n.inactivityMs<0
 ){
  throw Error('Confira os intervalos e os tempos de pausa.');
 }

 n.tasks={};
 for(const k of Object.keys(TASK_LABELS)){
  if(k==='madfaucet'&&c.tasks?.[k]==null){n.tasks[k]=false;continue;}
  if(typeof c.tasks?.[k]!=='boolean'){
   throw Error('Seleção de tarefas inválida.');
  }
  n.tasks[k]=c.tasks[k];
 }

 if(!Object.values(n.tasks).some(Boolean)){
  throw Error('Selecione ao menos uma tarefa.');
 }
 return n;
}

function f15Validate(items){
 if(!Array.isArray(items)||items.length>500){
  throw Error('Lista inválida ou maior que 500 plataformas.');
 }

 const ids=new Set(),origins=new Set();

 return items.map(x=>{
  if(
   !x||typeof x!=='object'||
   typeof x.id!=='string'||
   !/^[a-z0-9_-]{1,100}$/.test(x.id)
  ){
   throw Error('Identificador inválido.');
  }

  if(!f15Builtins.has(x.id)&&!x.id.startsWith('custom_')){
   throw Error('Identificador de plataforma desconhecido.');
  }

  if(ids.has(x.id))throw Error('Identificador repetido.');
  ids.add(x.id);

  const nome=String(x.nome||'').trim();
  if(!nome||nome.length>100){
   throw Error('Use um nome com até 100 caracteres.');
  }

  const u=normUrl(x.url);
  if(
   !u||
   !['https:','http:'].includes(u.protocol)||
   u.username||u.password
  ){
   throw Error('Informe um endereço HTTP ou HTTPS válido, sem senha na URL.');
  }

  if(u.origin===new URL(CENTRAL_URL).origin){
   throw Error('O endereço da central não pode ser uma plataforma.');
  }

  if(origins.has(u.origin)){
   throw Error('Já existe uma plataforma neste domínio: '+u.origin);
  }
  origins.add(u.origin);

  const mode=x.mode;
  if(!['builtin','manual','message'].includes(mode)){
   throw Error('Modo de conclusão inválido.');
  }

  if(
   mode==='builtin'&&
   (
    !f15Builtin(x.id,x.url)||
    new URL(f15Builtin(x.id,x.url).url).origin!==u.origin
   )
  ){
   throw Error('Detector original só pode ser usado no site original.');
  }

  const message=String(x.message||'').trim();
  const path=String(x.path||'').trim();

  if(message.length>500||path.length>1000){
   throw Error('Mensagem ou caminho muito longo.');
  }

  if(
   mode==='message'&&
   (
    !normText(message)||
    !path.startsWith('/')||
    path.startsWith('//')||
    /[?#]/.test(path)
   )
  ){
   throw Error('Informe a mensagem e o caminho da faucet, por exemplo /faucet. Não inclua domínio, ? ou #.');
  }

  if(typeof x.enabled!=='boolean'){
   throw Error('Estado da plataforma inválido.');
  }

  return {
   id:x.id,nome,url:u.href,mode,message,path,
   settings:f15Settings(x.settings),
   enabled:x.enabled
  };
 });
}

function f15Load(){
 const raw=GM_getValue(F15_KEY,null);

 if(!raw||raw.schema!==1){
  throw Error('Cadastro não reconhecido.');
 }

 f15Catalog=f15Validate(raw.items);

 const platforms=f15Catalog.map(x=>{
  const b=f15Builtin(x.id,x.url)||{};
  return {
   ...b,
   id:x.id,
   nome:x.nome,
   url:x.url,
   ativo:true,
   minutos:x.settings.cooldownMinutes,
   tarefasPadrao:x.settings.tasks
  };
 });

 PLATAFORMAS.splice(0,PLATAFORMAS.length,...platforms);
 valid.splice(0,valid.length,...platforms);
}

function f15Commit(items,expected){
 if(!controller){
  throw Error('Faça a alteração na central principal.');
 }

 const clean=f15Validate(items);

 if(
  expected!=null&&
  JSON.stringify(GM_getValue(F15_KEY,null))!==expected
 ){
  throw Error('O cadastro mudou em outra aba. Feche e abra novamente este formulário.');
 }

 for(const item of clean){
  const previous=f15Catalog.find(x=>x.id===item.id);
  if(!previous||previous.settings.autoRest!==item.settings.autoRest||JSON.stringify(previous.settings.tasks)!==JSON.stringify(item.settings.tasks)){
   GM_deleteValue(autoRestKey(item));
  }
 }
 GM_setValue(F15_KEY,{schema:1,items:clean});
 f15Load();
}

function f15Entry(p){
 return f15Catalog.find(x=>x.id===pkey(p));
}

function f15Snapshot(){
 return JSON.stringify(GM_getValue(F15_KEY,null));
}

function f15Copy(){
 return JSON.parse(JSON.stringify(f15Catalog));
}

function f15Idle(){
 if(getRunning()||allSlots().some(Boolean)){
  throw Error('Pause as novas aberturas e aguarde todos os slots ficarem livres.');
 }
}

// Migra os cadastros existentes somente na primeira execução.

if(GM_getValue(F15_KEY,null)==null){
 const items=PLATAFORMAS.map(p=>({
  id:pkey(p),
  nome:p.nome,
  url:p.url,
  mode:'builtin',
  message:'',
  path:'',
  settings:f15OldCfg(p),
  enabled:f15OldEnabled(p)
 }));

 GM_setValue(F15_KEY,{
  schema:1,
  items:f15Validate(items)
 });
}


function migratePickPlatformsV1622(){
 const key=KP+'pickBuiltinsV1622';
 if(GM_getValue(key,false))return;
 const raw=GM_getValue(F15_KEY,null);
 if(!raw||raw.schema!==1||!Array.isArray(raw.items))return;
 const items=JSON.parse(JSON.stringify(raw.items));
 for(const id of ['bchpick','suipick']){
  const p=f15Builtins.get(id),origin=normUrl(p.url).origin;
  const existing=items.find(item=>normUrl(item.url)?.origin===origin);
  if(existing){
   // Detection was requested; preserve the platform ID, task choices, timings and execution switch.
   existing.mode='builtin';
  }else{
   items.push({id,nome:p.nome,url:p.url,mode:'builtin',message:'',path:'',
    settings:defaultCfg(p),enabled:false});
  }
 }
 GM_setValue(F15_KEY,{schema:1,items:f15Validate(items)});
 GM_setValue(key,true);
}
migratePickPlatformsV1622();
f15Load();

// Integra o cadastro com as configurações e a fila existentes.

getCfg=function(p){
 const x=f15Entry(p);
 return x
  ?JSON.parse(JSON.stringify(x.settings))
  :f15OldCfg(p);
};

saveCfg=function(p,c){
 const n=f15Settings(c);
 const items=f15Copy();
 const x=items.find(v=>v.id===pkey(p));

 if(!x)throw Error('Plataforma não encontrada.');

 const changed=
  x.settings.workMs!==n.workMs||
  x.settings.restMs!==n.restMs;

 x.settings=n;
 f15Commit(items);

 if(changed)GM_deleteValue(restKey(p));
 return n;
};

resetCfg=function(p){
 saveCfg(p,defaultCfg(f15Builtins.get(pkey(p))||p));
};

enabled=function(p){
 return p?.ativo!==false&&(f15Entry(p)?.enabled??false);
};

setEnabled=function(p,v){
 const items=f15Copy();
 const x=items.find(r=>r.id===pkey(p));

 if(x){
  x.enabled=!!v;
  f15Commit(items);
 }
};

setAllEnabled=function(v){
 f15Commit(f15Copy().map(x=>({...x,enabled:!!v})));
};

// As escolhas existentes já foram incorporadas ao novo cadastro.
migrateV13PlatformConfigs=function(){};

// Janela de cadastro e backup.

function f15Modal(title,html){
 if(modalOpen)return null;
 modalOpen=true;

 const ov=document.createElement('div');
 ov.style.cssText=
  'position:fixed;inset:0;background:#000b;'+
  'z-index:2147483647;display:grid;place-items:center;'+
  'padding:18px;font:14px Arial;color:#eef2ff';

 ov.innerHTML=`
 <style>
 .f15-box{
  width:min(620px,100%);
  max-height:90vh;
  overflow:auto;
  background:#151c31;
  padding:22px;
  border:1px solid #50618e;
  border-radius:16px
 }
 .f15-box h2{margin-top:0}
 .f15-box label{display:block;margin:12px 0}
 .f15-box small{
  display:block;
  opacity:.75;
  line-height:1.5;
  margin:6px 0
 }
 .f15-box input:not([type=checkbox]),
 .f15-box select,
 .f15-box textarea{
  box-sizing:border-box;
  width:100%;
  background:#0b1020;
  color:white;
  padding:10px;
  border:1px solid #50618e;
  border-radius:8px;
  margin-top:5px
 }
 .f15-box input[type=checkbox]{
  width:18px;
  height:18px;
  accent-color:#32c65a
 }
 .f15-box button{
  cursor:pointer;
  padding:10px;
  border:0;
  border-radius:8px;
  margin:5px 5px 0 0
 }
 .f15-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px
 }
 </style>

 <section class="f15-box">
  <h2>${escapeHtml(title)}</h2>
  ${html}
  <p class="f15-error" style="color:#ffb8b8" role="alert"></p>
  <button class="f15-close">Fechar</button>
 </section>`;

 document.documentElement.appendChild(ov);

 const close=()=>{
  ov.remove();
  modalOpen=false;
  renderCentral();
 };

 ov.querySelector('.f15-close').onclick=close;
 ov.addEventListener('click',e=>{
  if(e.target===ov)close();
 });

 return {
  ov,
  close,
  error:e=>{
   ov.querySelector('.f15-error').textContent=
    e?.message||String(e);
  }
 };
}

function f15Input(id,label,value,type='number'){
 return `
 <label>
  ${label}
  <input
   id="${id}"
   type="${type}"
   ${type==='number'?'step="any" min="0"':''}
   value="${escapeHtml(value)}"
  >
 </label>`;
}

// Adicionar, editar e excluir plataformas.

openConfig=function(p=null){
 if(!controller||modalOpen)return;

 const old=p?f15Entry(p):null;
 if(p&&!old)return;

 const expected=f15Snapshot();
 const c=old?old.settings:defaultCfg({minutos:5});

 const x=old||{
  id:'custom_'+randomToken()
   .replace(/[^a-z0-9_-]/gi,'')
   .toLowerCase(),
  nome:'',
  url:'',
  mode:'manual',
  message:'',
  path:'/faucet',
  enabled:true
 };

 const m=f15Modal(
  old?'Editar plataforma':'Adicionar plataforma',
  `
  ${f15Input('f15-name','Nome',x.nome,'text')}
  ${f15Input('f15-url','Página para abrir',x.url,'url')}

  <div class="f15-grid">
   ${f15Input('f15-min','Intervalo mínimo (minutos)',c.cooldownMinutes)}
   ${f15Input('f15-max','Intervalo máximo (minutos)',c.cooldownMaxMinutes)}
   ${f15Input('f15-work','Pausar após (horas; 0 desativa)',c.workMs/3600000)}
   ${f15Input('f15-rest','Descanso (minutos)',c.restMs/60000)}
   ${f15Input('f15-session','Limite da sessão (MM:SS ou HH:MM:SS)',fmtSetting(c.maxSessionMs),'text')}
   ${f15Input('f15-idle','Inatividade (00:00 desativa)',fmtSetting(c.inactivityMs),'text')}
  </div>

  <small>
   O ciclo conta tempo corrido desde a primeira abertura.
   O descanso aguarda a sessão terminar.
   Novos intervalos valem no próximo agendamento.
  </small>

  <label><input id="f15-auto-rest" type="checkbox" ${c.autoRest?'checked':''}> <b>AUTO DESCANSO</b></label>
  <small>Descansa após 3 rodadas seguidas com todas as tarefas selecionadas indisponíveis, pelo tempo de Descanso (minutos).</small>

  <label><input id="f15-adlink-duplicates" type="checkbox" ${c.blockAdlinkDuplicates?'checked':''}> <b>BLOQUEAR DUPLICIDADE ADD LINK</b></label>
  <small>Com FuBu TabControl 1.5 e o script Adlink 4.1, encerra Shortlinks nesta sessão se outro Adlink estiver em andamento.</small>

  <b>Tarefas</b>
  <div class="f15-grid">
   ${Object.keys(TASK_LABELS).map(k=>`
    <label>
     <input
      type="checkbox"
      data-f15-task="${k}"
      ${c.tasks[k]?'checked':''}
     >
     ${TASK_LABELS[k]}
    </label>
   `).join('')}
  </div>

  <label>
   Conclusão da faucet
   <select id="f15-mode">
    ${f15Builtin(x.id,x.url)
     ?'<option value="builtin">Detector original do site</option>'
     :''}
    <option value="manual">Manual — marcar no painel</option>
    <option value="message">Por mensagem de sucesso</option>
   </select>
  </label>

  <div id="f15-message-fields">
   ${f15Input('f15-message','Texto fixo que aparece após coletar',x.message,'text')}
   ${f15Input('f15-path','Caminho exato da página de sucesso',x.path,'text')}

   <small>
    Exemplo: mensagem “has been added to your balance”
    e caminho /faucet.
    Não inclua o valor variável do prêmio.
    O texto deve aparecer depois que a página carregar;
    mensagens antigas são ignoradas.
    Não captura valores de ganhos.
   </small>
  </div>

  <label>Conclusão da Mad Faucet
   <select id="f15-mad-mode">
    <option value="message" ${c.madFaucetMode!=='manual'?'selected':''}>Por mensagem de sucesso</option>
    <option value="manual" ${c.madFaucetMode==='manual'?'selected':''}>Manual — marcar no painel</option>
   </select>
  </label>
  ${f15Input('f15-mad-message','Mensagem de sucesso da Mad Faucet',c.madFaucetMessage||'Mad Faucet Concluído','text')}
  ${f15Input('f15-mad-path','Caminho exato da Mad Faucet',c.madFaucetPath||'/madfaucet','text')}
  <small>Limite no status do VM: “Mad Faucet Indisponivel”.</small>

  <small>
   Nos modos manual e por mensagem, PTC, Shortlinks e Dice
   são marcados manualmente.
   O detector original preserva as automações específicas existentes.
  </small>

  <label>
   <input
    id="f15-enabled"
    type="checkbox"
    ${x.enabled?'checked':''}
   >
   Executar esta plataforma
  </label>

  <button id="f15-save">Salvar plataforma</button>
  ${old?'<button id="f15-delete">Excluir plataforma</button>':''}
 `
 );

 if(!m)return;
 const $=id=>m.ov.querySelector('#'+id);

 $('f15-mode').value=x.mode;

 const toggle=()=>{
  $('f15-message-fields').style.display=
   $('f15-mode').value==='message'?'block':'none';
 };

 $('f15-mode').onchange=toggle;
 toggle();

 $('f15-save').onclick=()=>{
  try{
   const tasks={};

   m.ov.querySelectorAll('[data-f15-task]').forEach(el=>{
    tasks[el.dataset.f15Task]=el.checked;
   });

   const n={
    id:x.id,
    nome:$('f15-name').value,
    url:$('f15-url').value,
    mode:$('f15-mode').value,
    message:$('f15-message').value,
    path:$('f15-path').value,
    enabled:$('f15-enabled').checked,
    settings:{
     cooldownMinutes:Number($('f15-min').value),
     cooldownMaxMinutes:Number($('f15-max').value),
     workMs:Number($('f15-work').value)*3600000,
     restMs:Number($('f15-rest').value)*60000,
     autoRest:$('f15-auto-rest').checked,
     blockAdlinkDuplicates:$('f15-adlink-duplicates').checked,
     madFaucetMode:$('f15-mad-mode').value,
     madFaucetMessage:$('f15-mad-message').value,
     madFaucetPath:$('f15-mad-path').value,
     maxSessionMs:parseDuration($('f15-session').value,true),
     inactivityMs:parseDuration($('f15-idle').value,true),
     tasks
    }
   };

   if(old&&allSlots().some(a=>a?.platformKey===x.id)){
    throw Error('Aguarde esta plataforma terminar a sessão antes de editar.');
   }

   const items=f15Copy();
   const idx=items.findIndex(r=>r.id===x.id);

   if(idx>=0)items[idx]=n;
   else items.push(n);

   f15Commit(items,expected);

   const saved=byKey(x.id);

   if(
    !old||
    old.settings.workMs!==n.settings.workMs||
    old.settings.restMs!==n.settings.restMs
   ){
    GM_deleteValue(restKey(saved));
   }

   if(!old){
    setNext(saved,Date.now()+randomDelay(saved));
   }

   m.close();
   scheduler();
  }catch(e){
   m.error(e);
  }
 };

 if(old){
  $('f15-delete').onclick=()=>{
   try{
    if(allSlots().some(a=>a?.platformKey===x.id)){
     throw Error('Aguarde esta plataforma terminar a sessão antes de excluir.');
    }

    if(!confirm(
     'Excluir '+x.nome+
     ' do cadastro? Exporte um backup para poder restaurá-la.'
    )){
     return;
    }

    f15Commit(
     f15Copy().filter(r=>r.id!==x.id),
     expected
    );

    m.close();
    scheduler();
   }catch(e){
    m.error(e);
   }
  };
 }
};

// Conclusão manual, detector original ou mensagem nova.

// AutoFaucet: confirma o toast transitório ou o marcador emitido pelo script VM.
function startMadFaucetDetector(p,sid,onUpdate){
 const cfg=getCfg(p);
 if(cfg.madFaucetMode==='manual')return()=>{};
 const target=String(cfg.madFaucetPath||'/madfaucet').replace(/\/+$/,'')||'/';
 const phrase=normText(cfg.madFaucetMessage||'Mad Faucet Concluído');
 const phrases=[phrase].filter(Boolean);
 // Hatecoin: o usuário confirmou que Mad Faucet e Faucet exibem o mesmo aviso.
 const shared=originOf(p)==='https://hatecoin.me'?f15Entry(p):null;
 if(shared?.mode==='message'&&normText(shared.message))phrases.push(normText(shared.message));
 let since=0;
 return observeLoop(stop=>{
  const a=getActiveBySession(sid);
  if(!a||a.platformKey!==pkey(p)||a.closeRequestedAt||!a.taskSelection?.madfaucet||a.taskState?.madfaucet?.done){stop();return;}
  const path=location.pathname.replace(/\/+$/,'')||'/';
  const text=normText(document.body?.innerText||'');
  if(path!==target||!phrases.some(message=>text.includes(message))){since=0;return;}
  if(!since){since=Date.now();return;}
  if(Date.now()-since<1000)return;
  if(registerMadFaucetCollection(sid))onUpdate?.();
  stop();
 });
}

function startAutoFaucetToastDetector(p,sid,onUpdate){
 let stopped=false,obs=null,timer=null;
 const stop=()=>{stopped=true;obs?.disconnect();if(timer)clearInterval(timer)};
 const phrase='faucet reward credited';
 const matches=text=>/(?:^|[^a-z])faucet reward credited(?:[.!]|$)/.test(normText(text));
 function verify(){
  if(stopped)return;
  const a=getActiveBySession(sid);
  if(!a||a.platformKey!==pkey(p)||a.collected||a.closeRequestedAt){stop();return}
  ensureTasks(a);
  if(!a.taskSelection?.faucet||a.taskState?.faucet?.done){stop();return}
  if(location.hostname!=='autofaucet.org'||
     !/^\/earn\/faucet\/?$/.test(location.pathname))return;

  // O marcador é intencionalmente transparente: ler textContent explicitamente.
  const marker=document.getElementById('fubu-claim-marker');
  const markerFound=!!marker&&matches(marker.textContent);
  const toastFound=[...document.querySelectorAll(
   '.toast-body, .toast, [role="status"], [role="alert"], [aria-live]'
  )].some(el=>{
   const css=getComputedStyle(el);
   return el.getClientRects().length>0&&css.display!=='none'&&
    css.visibility!=='hidden'&&css.visibility!=='collapse'&&
    !el.closest('[hidden], [aria-hidden="true"]')&&matches(el.textContent);
  });
  const bodyFound=matches(document.body?.innerText||'');
  if(!markerFound&&!toastFound&&!bodyFound)return;

  // Registrar imediatamente: o toast/marcador pode desaparecer na navegação.
  collection(p,sid,{method:'automatico'});
  a.collected=true;a.collectedAt=Date.now();
  a.collectionMethod='automatico';
  a.collectionDetection=markerFound?'autofaucet-marker':'autofaucet-toast';
  a.gainValue=null;a.gainUnit='';
  saveSession(a);
  resolveTask(sid,'faucet',{
   method:'automatico',note:'AutoFaucet: '+phrase,gainValue:null,gainUnit:''
  });
  stop();onUpdate?.();
 }
 obs=new MutationObserver(verify);
 obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true});
 timer=setInterval(verify,250);
 verify();
 return stop;
}

startDetector=function(p,sid,onUpdate){
 const x=f15Entry(p);

 // Mantém a opção manual; nos demais modos AutoFaucet tem detector de toast.
 if(originOf(p)==='https://autofaucet.org'&&x?.mode!=='manual'){
  return startAutoFaucetToastDetector(p,sid,onUpdate);
 }

 // Sites originais continuam usando o detector antigo.
 if(!x||x.mode==='builtin'){
  return f15OldDetector(p,sid,onUpdate);
 }

 // Modo manual não possui detector automático.
 if(x.mode==='manual'){
  return()=>{};
 }

 const normalizePath=v=>{
  const s=String(v||'/')
   .split('?')[0]
   .split('#')[0]
   .replace(/\/+$/,'');

  return s||'/';
 };

 const target=normalizePath(x.path);
 const phrase=normText(x.message);

 let pending=false;
 let finished=false;

 function currentPath(){
  return normalizePath(location.pathname);
 }

 function successVisible(){
  if(!phrase)return false;

  const current=currentPath();

  // Precisa estar no caminho configurado.
  if(current!==target){
   return false;
  }

  const text=normText(
   document.body?.innerText||
   document.documentElement?.innerText||
   ''
  );

  return text.includes(phrase);
 }

 function finishCollection(){
  if(finished)return false;

  const a=getActiveBySession(sid);

  if(
   !a||
   a.collected||
   a.closeRequestedAt
  ){
   return false;
  }

  // Confere novamente antes de registrar.
  if(!successVisible()){
   return false;
  }

  finished=true;

  console.log(
   '[Central V15]',
   p.nome,
   'mensagem de conclusão encontrada:',
   x.message
  );

  // Registra nas estatísticas.
  collection(p,sid,{
   method:'automatico'
  });

  const cur=getActiveBySession(sid);

  if(!cur){
   return false;
  }

  cur.collected=true;
  cur.collectedAt=Date.now();
  cur.collectionMethod='automatico';

  saveSession(cur);

  // Marca Faucet como concluída.
  resolveTask(sid,'faucet',{
   method:'automatico',
   note:'Mensagem de sucesso detectada'
  });

  onUpdate?.();

  return true;
 }

 const stopObserver=observeLoop(stop=>{
  if(finished){
   stop();
   return;
  }

  const a=getActiveBySession(sid);

  if(
   !a||
   a.collected||
   a.closeRequestedAt
  ){
   finished=true;
   stop();
   return;
  }

  /*
   * DIFERENÇA IMPORTANTE DA VERSÃO ANTERIOR:
   *
   * Não esperamos mais a mensagem mudar de false para true.
   *
   * Se a página recarregou depois da faucet e a mensagem
   * já veio no HTML, nós também conseguimos detectá-la.
   */
  if(!successVisible()){
   pending=false;
   return;
  }

  if(pending)return;

  pending=true;

  /*
   * Aguarda um pouco e confere novamente.
   *
   * Isso evita marcar por causa de textos transitórios
   * durante carregamento da página.
   */
  setTimeout(()=>{
   pending=false;

   if(finished)return;

   const a2=getActiveBySession(sid);

   if(
    !a2||
    a2.collected||
    a2.closeRequestedAt
   ){
    return;
   }

   if(!successVisible()){
    return;
   }

   if(finishCollection()){
    stop();
   }

  },700);
 });

 return()=>{
  finished=true;

  try{
   stopObserver?.();
  }catch{}
 };
};
startSpecialAutomations=function(p,sid,update){
 return f15Entry(p)?.mode==='builtin'
  ?f15OldSpecial(p,sid,update)
  :()=>{};
};

// Exportação: arquivo ou texto para copiar.

function f15Export(){
 const text=JSON.stringify({
  format:'central-faucets',
  version:1,
  exportedAt:new Date().toISOString(),
  concurrency:getConcurrency(),
  items:f15Copy()
 },null,2);

 const m=f15Modal(
  'Exportar cadastros e configurações',
  `
  <small>
   Inclui sites, tarefas, pausas, detectores e quantidade de abas.
   Não inclui históricos de ganhos, logins ou sessões abertas.
   Copie o texto ou baixe o JSON.
  </small>

  <textarea id="f15-backup" rows="12" readonly></textarea>
  <button id="f15-select">Selecionar tudo</button>
  <button id="f15-download">Baixar JSON</button>
 `
 );

 if(!m)return;

 const area=m.ov.querySelector('#f15-backup');
 area.value=text;

 m.ov.querySelector('#f15-select').onclick=()=>{
  area.focus();
  area.select();
 };

 m.ov.querySelector('#f15-download').onclick=()=>{
  const url=URL.createObjectURL(
   new Blob([text],{type:'application/json'})
  );

  const a=document.createElement('a');
  a.href=url;
  a.download='central-faucets-backup.json';
  a.click();

  setTimeout(()=>URL.revokeObjectURL(url),5000);
 };
}

// Importação validada antes de aplicar.

function f15ParseBackup(text){
 if(text.length>2000000){
  throw Error('Backup maior que 2 MB.');
 }

 const b=JSON.parse(text);

 if(
  b.format!=='central-faucets'||
  b.version!==1||
  !Number.isInteger(b.concurrency)||
  b.concurrency<1||
  b.concurrency>MAX_SLOTS
 ){
  throw Error('Formato de backup inválido.');
 }

 return {
  items:f15Validate(b.items),
  concurrency:b.concurrency
 };
}

function f15Import(){
 const m=f15Modal(
  'Importar backup',
  `
  <small>
   Cole o JSON ou selecione o arquivo.
   A importação substitui o cadastro e as configurações.
   Os históricos existentes são preservados pelos identificadores;
   os ciclos e intervalos são reiniciados.
   Pause a central e aguarde os slots ficarem livres antes de aplicar.
  </small>

  <input
   id="f15-file"
   type="file"
   accept=".json,application/json"
  >

  <textarea
   id="f15-json"
   rows="10"
   placeholder="Cole o backup aqui"
  ></textarea>

  <button id="f15-preview">Conferir backup</button>
  <div id="f15-review"></div>
  <button id="f15-apply" disabled>Aplicar substituição</button>
 `
 );

 if(!m)return;
 const $=id=>m.ov.querySelector('#'+id);

 let checked=null,expected=null;

 const invalidate=()=>{
  checked=null;
  $('f15-apply').disabled=true;
  $('f15-review').textContent='';
 };

 $('f15-json').oninput=invalidate;

 $('f15-file').onchange=async()=>{
  invalidate();

  try{
   const f=$('f15-file').files[0];
   if(!f)return;

   if(f.size>2000000){
    throw Error('Arquivo maior que 2 MB.');
   }

   $('f15-json').value=await f.text();
  }catch(e){
   m.error(e);
  }
 };

 $('f15-preview').onclick=()=>{
  invalidate();

  try{
   checked=f15ParseBackup($('f15-json').value);
   expected=f15Snapshot();

   $('f15-review').textContent=
    checked.items.length+' plataformas; '+
    checked.concurrency+' abas. Sites: '+
    checked.items.map(x=>x.nome).join(', ')+
    '. O cadastro atual será substituído.';

   $('f15-apply').disabled=false;
  }catch(e){
   m.error(e);
  }
 };

 $('f15-apply').onclick=()=>{
  try{
   if(!checked){
    throw Error('Confira o backup primeiro.');
   }

   f15Idle();
   f15Commit(checked.items,expected);
   setConcurrency(checked.concurrency);

   for(const p of valid){
    GM_deleteValue(restKey(p));
    setNext(p,Date.now()+randomDelay(p));
   }

   m.close();
  }catch(e){
   m.error(e);
  }
 };
};

// Adiciona os botões na central.

renderCentral=function(){
 f15OldRender();
 if(modalOpen||selectOpen)return;

 const title=document.querySelector('.title');
 if(title){
  title.innerHTML='<img src="data:image/jpeg;base64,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" style="width:38px;height:38px;border-radius:50%;box-shadow:0 0 8px rgba(255,193,7,0.6);vertical-align:middle;margin:0 10px" alt="GC">⏱ Central de Faucets<img src="data:image/jpeg;base64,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" style="width:38px;height:38px;border-radius:50%;box-shadow:0 0 8px rgba(255,193,7,0.6);vertical-align:middle;margin:0 10px" alt="GC">';
 }

 const bar=document.querySelector('.controls');
 if(!bar||bar.querySelector('[data-f15]'))return;

 for(const [label,fn] of [
  ['➕ Adicionar plataforma',()=>openConfig()],
  ['Exportar backup',f15Export],
  ['Importar backup',f15Import]
 ]){
  const b=document.createElement('button');
  b.dataset.f15='1';
  b.textContent=label;
  b.disabled=!controller;
  b.onclick=fn;
  bar.appendChild(b);
 }

 document.querySelectorAll('.config').forEach(b=>{
  b.textContent='⚙ Editar plataforma';
 });
};

// Atualiza o cadastro nas abas abertas.

GM_addValueChangeListener(F15_KEY,()=>{
 try{
  f15Load();
  if(isCentral())renderCentral();
 }catch(e){
  console.error('[Central V15]',e);
 }
});

// ===== FIM DO CADASTRO V15 =====

// ROTEAMENTO

if(isLauncher()){runLauncher();return}
if(isCentral()){runCentral();return}

const pagePlatform=currentPlatform();
const ownedHit=findByToken(ownerToken());

function routeHit(hit){
 if(!hit?.active)return false;
 const a=hit.active,owner=byKey(a.platformKey);
 if(!owner)return false;
 const original=pagePlatform&&pkey(pagePlatform)===a.platformKey;
 runOwned(owner,a.sessionId,!original);
 return true;
}

if(ownedHit){routeHit(ownedHit);return}

// Recuperar somente pela identidade desta aba (GM_getTab/ID nativo).
// A mesma plataforma pode estar aberta na Central de PTC/Shortlinks ou manualmente.
// Sem prova de propriedade, não assumir o slot nem instalar execução/fechamento.
restoreTabOwner(savedHit=>{
 if(savedHit)routeHit(savedHit);
});

})();
