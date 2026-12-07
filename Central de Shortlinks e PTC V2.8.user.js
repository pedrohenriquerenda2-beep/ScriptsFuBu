// ==UserScript==
// @name         Central de Shortlinks e PTC — FuBu
// @namespace    fubu.central.ptc-shortlinks
// @version      2.8
// @description  Central independente para coordenar PTC e Shortlinks com scripts de plataforma.
// @author       FuBu
// @icon         data:image/jpeg;base64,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
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_getTab
// @grant        GM_getTabs
// @grant        GM_saveTab
// @grant        GM_openInTab
// @grant        window.close
// @noframes
// @run-at       document-start
// ==/UserScript==

(function () {
'use strict';
// Abra este endereço para acessar a nova Central. A V17 continua em example.com.
const CENTRAL_URL = 'https://example.net/';
const KP = 'fubuPtcShortlinks_v1_';
const OWNER = 'FUBU_PS_OWNER:';
const TAB_KEY = 'fubuPtcShortlinksOwnerV1';
const SESSION_OWNER_KEY = 'fubuPtcShortlinksSessionOwnerV1';
const LAUNCH = 'ps_launch'; // Compatibilidade com abas intermediárias das versões anteriores.
const DIRECT_SESSION = 'fubu_ps_session', DIRECT_TOKEN = 'fubu_ps_token';
const LABELS = {ptc:'PTC',shortlinks:'Shortlinks'};
const MAX_SLOTS = 10;
const uid = () => crypto.randomUUID();
const instance = uid();
const handles = new Map();
const now = () => Date.now();
const read = (key, fallback) => GM_getValue(KP+key, fallback);
const write = (key, value) => GM_setValue(KP+key, value);
const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = value => String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const tasks = value => ({ptc:value?.ptc===true,shortlinks:value?.shortlinks===true});
const selected = value => Object.keys(LABELS).filter(k=>tasks(value)[k]);
const url = value => {try {const u=new URL(value);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u:null;}catch{return null;}};
const fmt = ms => {const s=Math.ceil(Math.max(0,ms)/1000),h=Math.floor(s/3600),m=Math.floor((s%3600)/60),seconds=String(s%60).padStart(2,'0');return h>0?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${seconds}`:`${String(m).padStart(2,'0')}:${seconds}`;};
const seed = [
  {
    "id": "v17_0",
    "nome": "earnbitmoon",
    "url": "https://earnbitmoon.club/",
    "minutos": 5,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "v17_1",
    "nome": "simplebits",
    "url": "https://simplebits.io/dashboard",
    "minutos": 30,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "ourcoincash",
    "nome": "Ourcoincash",
    "url": "https://ourcoincash.xyz/faucet",
    "minutos": 5,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "v17_3",
    "nome": "cryptojunkie",
    "url": "https://cryptojunkie.net/",
    "minutos": 10,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "cryptoclics",
    "nome": "cryptoclics",
    "url": "https://cryptoclics.com/faucet.html",
    "minutos": 10,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "freeltc",
    "nome": "freeltc",
    "url": "https://freeltc.fun",
    "minutos": 5,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": false
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "cryptofaucetgo",
    "nome": "cryptofaucetgo",
    "url": "https://crypto-faucet-go.com/faucet.html",
    "minutos": 10,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "freesolana",
    "nome": "freesolana",
    "url": "https://freesolana.top/dashboard",
    "minutos": 5,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  },
  {
    "id": "firefaucet",
    "nome": "firefaucet",
    "url": "https://firefaucet.win/",
    "minutos": 30,
    "enabled": false,
    "tasks": {
      "ptc": true,
      "shortlinks": true
    },
    "ptcUrl": "",
    "shortlinksUrl": ""
  }
];
function legacySessionLimit(){
 const minutes=Number(read('maxMinutes',60));
 return Number.isFinite(minutes)&&minutes>=0?Math.round(minutes*60000):3600000;
}
function parseSessionTime(value){
 const text=String(value??'').trim();
 const m=/^(\d+):([0-5]\d)(?::([0-5]\d))?$/.exec(text);
 if(!m)return null;
 const seconds=m[3]==null?Number(m[1])*60+Number(m[2]):Number(m[1])*3600+Number(m[2])*60+Number(m[3]);
 return Number.isSafeInteger(seconds*1000)?seconds*1000:null;
}
function sessionLimit(a){
 if(Number.isSafeInteger(a?.maxSessionMs)&&a.maxSessionMs>=0)return a.maxSessionMs;
 return platform(a?.platform)?.maxSessionMs??legacySessionLimit();
}
// O limite fica congelado na sessão: edições só afetam novas aberturas.
function inactivityLimit(a){
 return Number.isSafeInteger(a?.inactivityMs)&&a.inactivityMs>=0?a.inactivityMs:0;
}
function registerActivity(sid,status){
 const a=session(sid);if(!a||a.closing)return;
 if(status!==undefined&&status===a.activityStatus)return;
 save({...a,lastActivity:now(),...(status===undefined?{}:{activityStatus:status})});
}
function inactivityRemaining(a){
 const limit=inactivityLimit(a);
 return limit>0?Math.max(0,limit-(now()-(a.lastActivity??a.started))):Infinity;
}
function intervalDelay(p){
 const min=Math.round(Number(p?.minutos||5)*60000),max=Math.round(Number(p?.minutosMaximos??p?.minutos??5)*60000);
 return min+Math.floor(Math.random()*(max-min+1));
}
function validate(items) {
 if(!Array.isArray(items)||items.length>500)throw Error('Lista inválida (máximo: 500 plataformas).');
 const ids=new Set(),origins=new Set();
 return items.map(x=>{
  const base=url(x.url), t=tasks(x.tasks);
  if(!/^[a-z0-9_-]{1,100}$/i.test(x.id)||ids.has(x.id))throw Error('Identificador inválido ou repetido.');
  if(!String(x.nome||'').trim()||String(x.nome).length>100||!base||base.origin===new URL(CENTRAL_URL).origin)throw Error('Nome ou endereço inválido.');
  if(origins.has(base.origin))throw Error('Domínio repetido: '+base.origin);
  if(!selected(t).length)throw Error('Selecione PTC e/ou Shortlinks.');
  if(!Number.isFinite(Number(x.minutos))||Number(x.minutos)<=0)throw Error('Intervalo deve ser maior que zero.');
  const upper=Number(x.minutosMaximos??x.minutos),limit=x.maxSessionMs==null?legacySessionLimit():Number(x.maxSessionMs);
  if(!Number.isFinite(upper)||upper<Number(x.minutos)||!Number.isSafeInteger(Math.round(upper*60000)+now()))throw Error('O intervalo máximo deve ser maior ou igual ao mínimo e ter um valor válido.');
  if(!Number.isSafeInteger(limit)||limit<0)throw Error('Limite da sessão inválido.');
  const inactivity=Number(x.inactivityMs??0);
  if(!Number.isSafeInteger(inactivity)||inactivity<0)throw Error('Tempo de inatividade inválido.');
  const out={id:x.id,nome:String(x.nome).trim(),url:base.href,minutos:Number(x.minutos),minutosMaximos:upper,maxSessionMs:limit,inactivityMs:inactivity,enabled:x.enabled===true,tasks:t};
  for(const k of Object.keys(LABELS)){
   const raw='',u=null;
   if(raw&&(!u||u.origin!==base.origin||/\/(?:faucet|madfaucet|dice)(?:[/.]|$)/i.test(u.pathname)))throw Error('Use a URL da lista de '+LABELS[k]+' no mesmo domínio, sem Faucet/Dice.');
   out[k+'Url']=u?.href||'';
  }
  ids.add(x.id);origins.add(base.origin);return out;
 });
}
function catalog(){return validate(read('catalog',seed));}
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

const claimTrxUnlockPlatform={
 id:'claimtrx-youtube-unlock',nome:'ClaimTRX — YouTube',
 url:'https://claimtrx.com/offerwall/youtube',enabled:true,
 tasks:{ptc:true,shortlinks:false},maxSessionMs:600000,inactivityMs:120000
};
const youtubeUnlockPlatforms={
 claimtrx:claimTrxUnlockPlatform,
 feyorra:{...claimTrxUnlockPlatform,id:'feyorra-youtube-unlock',nome:'Feyorra — YouTube',url:'https://feyorra.top/offerwall/youtube'}
};
function platform(id){return Object.values(youtubeUnlockPlatforms).find(p=>p.id===id)||catalog().find(p=>p.id===id);}
function slot(i){return read('slot_'+i,null);}
function slots(){return Array.from({length:MAX_SLOTS},(_,i)=>slot(i));}
function session(sid){return slots().find(a=>a?.sid===sid)||null;}
function save(a){write('slot_'+a.slot,a);}
function nextTask(a){return selected(a.tasks).find(k=>!a.results[k]);}
function taskUrl(p,k){return p?.tasks?.[k]?p.url:'';}
function ready(p){return !!url(p?.url)&&selected(p?.tasks).length>0;}
function controller(){const l=read('lock',null);return l?.id===instance&&now()-l.at<8000;}
function lock(){const l=read('lock',null);if(!l||l.id===instance||now()-l.at>=8000)write('lock',{id:instance,at:now()});return controller();}
function idle(){if(read('running',false)||slots().some(Boolean))throw Error('Pause novas aberturas e aguarde encerrar os slots antes de editar.');}
function saveCatalog(items){idle();write('catalog',validate(items));}
function concurrency(){return Math.min(MAX_SLOTS,Math.max(1,Number(read('concurrency',2))||2));}
// Prova local desta execução, obtida só pelos caminhos de identidade validados.
// A página pode limpar window.name entre a recuperação e DOMContentLoaded.
let verifiedTabOwner=null;
function own(a){
 if(!a)return false;
 const live=session(a.sid);
 if(!live||live.token!==a.token)return false;
 return window.name===OWNER+a.token ||
  (verifiedTabOwner?.sid===a.sid&&verifiedTabOwner?.token===a.token);
}
// O ID nativo comprova a mesma aba mesmo após a perda de window.name.
const TAB_PROBE_KEY=TAB_KEY+'Probe';
function nativeTabId(tab,done,retries=4,probe=''){
 if(typeof GM_getTabs!=='function'||typeof GM_saveTab!=='function'){done('');return;}
 if(!probe){probe=String(Date.now())+'-'+Math.random().toString(36).slice(2);try{GM_saveTab({...tab,[TAB_PROBE_KEY]:probe});}catch(_){done('');return;}}
 try{GM_getTabs(tabs=>{
  const ids=Object.entries(tabs||{}).filter(([,data])=>data?.[TAB_PROBE_KEY]===probe).map(([id])=>String(id));
  if(ids.length===1){done(ids[0]);return;}
  if(retries>0)setTimeout(()=>nativeTabId(tab,done,retries-1,probe),60);else done('');
 });}catch(_){done('');}
}
function recoverNativeOwner(tab){
 nativeTabId(tab,id=>{
  if(!id){console.warn('[Central PTC/SL] Recuperação: ID nativo indisponível.');return;}
  const matches=slots().filter(a=>a&&!a.closing&&a.ownerBrowserTabId===id);
  if(matches.length!==1){console.warn('[Central PTC/SL] Recuperação sem vínculo único com slot ativo.',{slotsAtivos:slots().filter(Boolean).length,correspondencias:matches.length});return;}
  const a=session(matches[0].sid);
  if(a&&!a.closing&&a.token===matches[0].token&&identify(a))whenReady(()=>runOwned(a));
 });
}
function identify(a,done){
 const current=a&&session(a.sid);
 if(!current||current.closing||current.token!==a.token)return false;
 verifiedTabOwner={sid:a.sid,token:a.token};
 try{sessionStorage.setItem(SESSION_OWNER_KEY,JSON.stringify(verifiedTabOwner));}
 catch(_){console.warn('[Central PTC/SL] Armazenamento local da aba indisponível.');}
 try{window.name=OWNER+a.token;}catch(_){}
 let finished=false;
 const finish=()=>{
  if(finished)return;
  finished=true;
  const live=session(a.sid);
  if(live&&!live.closing&&live.token===a.token)done?.();
 };
 // Só liberar o redirecionamento de abertura após registrar a identidade.
 // Um callback ausente não pode deixar o launcher preso indefinidamente.
 const fallback=typeof done==='function'?setTimeout(()=>{
  console.warn('[Central PTC/SL] Registro da aba não confirmou antes do limite de abertura.');
  finish();
 },1500):null;
 const complete=()=>{if(fallback!==null)clearTimeout(fallback);finish();};
 try{
  if(typeof GM_getTab!=='function'||typeof GM_saveTab!=='function'){complete();return true;}
  GM_getTab(tab=>{
   const live=session(a.sid);
   if(!live||live.closing||live.token!==a.token){if(fallback!==null)clearTimeout(fallback);return;}
   const data={...tab,[TAB_KEY]:{sid:a.sid,token:a.token}};
   try{GM_saveTab(data);}catch(_){console.warn('[Central PTC/SL] Falha ao salvar identidade da aba.');complete();return;}
   nativeTabId(data,id=>{
    const current=session(a.sid);
    if(id&&current&&!current.closing&&current.token===a.token){
     current.ownerBrowserTabId=id;save(current);
     console.info('[Central PTC/SL] Identidade nativa registrada.');
    }else console.warn('[Central PTC/SL] ID nativo não confirmado.');
    complete();
   });
  });
 }catch(_){console.warn('[Central PTC/SL] Erro ao registrar identidade.');complete();}
 return true;
}

// Passagem entre domínios sem FTC ou APIs de abas. O fragmento não é enviado
// ao servidor. Somente o nonce vai na URL; a sessão e o token ficam no GM storage.
const HANDOFF_MARK='fubu_ps_handoff';
const HANDOFF_TTL=120000;
function handoffUrl(raw,a,expectedOrigin=""){
 const live=session(a.sid);
 if(!live||live.closing||live.token!==a.token||!own(a))return raw;
 let target;try{target=new URL(raw,location.href);}catch(_){return raw;}
 if(!/^https?:$/.test(target.protocol)||(!expectedOrigin&&target.origin===location.origin))return raw;
 if(new RegExp('(?:^|&)'+HANDOFF_MARK+'=').test(target.hash.slice(1)))return target.href;
 const bytes=crypto.getRandomValues(new Uint8Array(16));
 const nonce=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 const record={sid:a.sid,token:a.token,origin:expectedOrigin||target.origin,expires:Date.now()+HANDOFF_TTL};
 GM_setValue(KP+'handoff_'+nonce,record);
 // Remover também registros nunca consumidos enquanto esta página estiver ativa.
 setTimeout(()=>GM_deleteValue(KP+'handoff_'+nonce),HANDOFF_TTL+1000);
 target.hash=target.hash.slice(1)+(target.hash?'&':'')+HANDOFF_MARK+'='+nonce;
 return target.href;
}
function recoverHandoff(){
 const u=new URL(location.href),match=u.hash.slice(1).match(/(?:^|&)fubu_ps_handoff=([a-f0-9]{32})(?=&|$)/);
 if(!match)return false;
 const nonce=match[1],record=GM_getValue(KP+'handoff_'+nonce,null);
 // Limpar só nosso marcador, preservando o fragmento que o site já usava.
 u.hash=u.hash.slice(1).split('&').filter(part=>part!==HANDOFF_MARK+'='+nonce).join('&');
 try{history.replaceState(history.state,'',u.href);}catch(_){}
 if(!record||record.origin!==location.origin||record.expires<Date.now())return false;
 const a=session(record.sid);
 GM_deleteValue(KP+'handoff_'+nonce);
 if(!a||a.closing||a.token!==record.token)return false;
 if(!identify(a))return false;
 console.info('[Central PTC/SL] Vínculo recuperado pelo identificador de navegação.');
 whenReady(()=>runOwned(a));return true;
}
function installHandoff(a){
 const sameTab=el=>!el.target||el.target==='_self';
 const prepareForm=form=>{
  if(form&&sameTab(form)&&!form.querySelector('[name="'+HANDOFF_MARK+'"]')){
   // ShrinkMe confirma o captcha por POST na própria origem e responde
   // com redirecionamento para ThemeZon. O fragmento acompanha o redirect
   // HTTP quando o Location não fornece outro fragmento.
   const shrinkmeCaptcha=['shrinkme.click','shrinkme.io'].includes(location.hostname)&&
    form.id==='link-view'&&String(form.getAttribute('method')||'get').toLowerCase()==='post'&&
    !!form.querySelector('input[name="action"][value="captcha"]');
   // Um input name="action" mascara form.action. Usar o atributo real,
   // sem ler/escrever o controle nomeado nem os campos assinados do POST.
   const rawAction=form.getAttribute('action');
   const currentAction=new URL(rawAction||location.href,location.href).href;
   const action=handoffUrl(currentAction,a,shrinkmeCaptcha?'https://themezon.net':'');
   if(action!==currentAction)form.setAttribute('action',action);
  }
 };
 const click=e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!own(a))return;
  const link=e.target.closest?.('a[href]');
  if(link&&sameTab(link)&&!link.hasAttribute('download')){
   const raw=link.getAttribute('href');
   if(raw&&!raw.startsWith('#'))link.href=handoffUrl(link.href,a);
  }
  const button=e.target.closest?.('button,input[type="submit"],input[type="image"]');
  if(button?.form&&!button.hasAttribute('formaction')&&!button.hasAttribute('formtarget'))prepareForm(button.form);
 };
 const submit=e=>{if(own(a)&&!e.submitter?.hasAttribute('formaction')&&!e.submitter?.hasAttribute('formtarget'))prepareForm(e.target);};
 document.addEventListener('click',click,true);
 document.addEventListener('submit',submit,true);
 return()=>{document.removeEventListener('click',click,true);document.removeEventListener('submit',submit,true);};
}
// Recuperar a identidade desta aba após recargas na mesma origem.
function recoverSessionOwner(){
 let saved;try{saved=JSON.parse(sessionStorage.getItem(SESSION_OWNER_KEY)||'null');}catch(_){return false;}
 if(!saved)return false;
 const a=session(saved.sid);
 if(!a||a.closing||a.token!==saved.token){
  try{sessionStorage.removeItem(SESSION_OWNER_KEY);}catch(_){}
  return false;
 }
 if(!identify(a))return false;
 console.info('[Central PTC/SL] Identidade recuperada após navegação na mesma origem.');
 whenReady(()=>runOwned(a));return true;
}
function whenReady(fn){
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();
}
function directUrl(p,a){
 const target=new URL(p.url);
 target.searchParams.set(DIRECT_SESSION,a.sid);
 target.searchParams.set(DIRECT_TOKEN,a.token);
 return target.href;
}
function recoverDirectLaunch(){
 const target=new URL(location.href),sid=target.searchParams.get(DIRECT_SESSION),token=target.searchParams.get(DIRECT_TOKEN);
 if(!sid&&!token)return false;
 const clean=()=>{try{target.searchParams.delete(DIRECT_SESSION);target.searchParams.delete(DIRECT_TOKEN);history.replaceState(history.state,'',target.href);}catch(_){}};
 clean();
 let attempt=0;
 const restore=()=>{
  const a=session(sid),p=a&&platform(a.platform);
  if(a&&!a.closing&&token&&a.token===token&&p&&url(p.url)?.origin===location.origin){
   clean();identify(a);whenReady(()=>runOwned(a));return;
  }
  // Ler novamente permite aguardar a propagação da gravação de GM_setValue à nova aba.
  if(!a&&sid&&token&&attempt++<20){setTimeout(restore,200);return;}
  clean();whenReady(()=>{
   const note=document.createElement('div');note.id='fubu-ps-launch-error';
   note.style.cssText='position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#4b2430;color:white;padding:14px;font:14px Arial';
   note.textContent='Central de Shortlinks e PTC: sessão de abertura inválida ou encerrada. Encerre o slot e abra novamente pelo painel.';
   document.body.append(note);
  });
 };
 restore();return true;
}
function requestClose(sid,reason){const a=session(sid);if(!a||a.closing)return;save({...a,closing:now(),reason});}
function finalize(sid){
 const a=session(sid);if(!a)return;
 if(a.claimTrxJob){
  claimTrxBridge(a.openFailed?'retry':'release',a.claimTrxJob,sid,a.youtubeQueue);
  GM_deleteValue(KP+'slot_'+a.slot);GM_deleteValue(KP+'hb_'+a.slot);
  handles.delete(sid);return;
 }
 const p=platform(a.platform),stats=read('stats_'+a.platform,{sessions:0,ptc:0,shortlinks:0,skipped:0,interrupted:0});
 stats.sessions++;
 for(const [k,r] of Object.entries(a.results)){if(r.skipped)stats.skipped++;else stats[k]++;}
 if(nextTask(a))stats.interrupted++;
 write('stats_'+a.platform,stats);
 write('next_'+a.platform,now()+intervalDelay(p));
 GM_deleteValue(KP+'slot_'+a.slot);GM_deleteValue(KP+'hb_'+a.slot);
 handles.delete(sid);
}
function receipt(sid,key,skipped=false,method='status'){
 const a=session(sid);if(!a||a.closing||!a.tasks[key]||a.results[key])return false;
 save({...a,results:{...a.results,[key]:{at:now(),skipped,method}},lastActivity:now(),transitionAt:now()+5000});
 return true;
}
// Recibos de itens são independentes da conclusão de uma etapa/lista.
function dayKey(at=now()){
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(at));
}
function counts(id){
 const data=read('itemCountsV1_'+id,null);
 return data&&data.schema===1?data:{schema:1,total:{ptc:0,shortlinks:0},days:{},seen:{ptc:{},shortlinks:{}}};
}
function itemReceipt(sid,key,eventId){
 const a=session(sid);
 if(!a||a.closing||!a.tasks[key]||a.results[key]||!LABELS[key]||!/^[a-zA-Z0-9_.:-]{1,160}$/.test(eventId))return false;
 const c=counts(a.platform);
 if(Object.hasOwn(c.seen[key],eventId))return false;
 const day=dayKey();
 c.days[day]??={ptc:0,shortlinks:0};
 Object.defineProperty(c.seen[key],eventId,{value:now(),enumerable:true,writable:true,configurable:true});c.total[key]++;c.days[day][key]++;
 // Uma única gravação persiste contador + deduplicação juntos.
 write('itemCountsV1_'+a.platform,c);
 save({...a,lastActivity:now()});return true;
}
function processStatus(sid,text){
 const a=session(sid);if(!a||a.closing)return false;
 const s=norm(text).replace(/[.!]$/,'');
 const event=/^(ptc|shortlink) confirmado\s*\|\s*id:\s*([a-zA-Z0-9_.:-]{1,160})$/i.exec(String(text||'').trim());
 if(event)return itemReceipt(sid,event[1].toLowerCase()==='ptc'?'ptc':'shortlinks',event[2]);
 if(s==='ptc concluido')return receipt(sid,'ptc');
 if(s==='nenhum ptc disponivel')return receipt(sid,'ptc',true);
 if(s==='shortlink concluido')return receipt(sid,'shortlinks');
 if(s==='nenhum shortlink disponivel')return receipt(sid,'shortlinks',true);
 return false;
}
function openPlatform(p,i,job=null,queue='claimtrx'){
 if(!controller()||!read('running',false)||slot(i)||!p.enabled||!ready(p))return;
 if(slots().some(a=>a?.platform===p.id))return;
 const a={sid:uid(),token:uid(),slot:i,platform:p.id,tasks:tasks(p.tasks),maxSessionMs:p.maxSessionMs??legacySessionLimit(),inactivityMs:p.inactivityMs??0,results:{},started:now(),lastActivity:now(),closing:0,transitionAt:0,activeTask:selected(p.tasks)[0]};
 if(job){
  const reserved=claimTrxBridge('reserve',job.id,a.sid,queue);
  if(reserved?.state!=='running'||reserved.sessionId!==a.sid)return;
  a.claimTrxJob=job.id;
  a.youtubeQueue=queue;
 }
 save(a);
 const launch=directUrl(p,a);
 try{
  const h=GM_openInTab(launch,{active:true,insert:true});
  handles.set(a.sid,h);h.onclose=()=>{if(controller())finalize(a.sid);};
 }catch(e){if(job){save({...a,openFailed:true});finalize(a.sid);}else requestClose(a.sid,'Falha ao abrir: '+e.message);}
}
function tick(){
 if(!lock())return;
 for(const a of slots().filter(Boolean)){
  const h=handles.get(a.sid),hb=read('hb_'+a.slot,null);
  if(h?.closed){finalize(a.sid);continue;}
  if(a.closing){
   if(h){try{h.close();}catch{}}
   // Só liberar com confirmação. Ausência de heartbeat não comprova fechamento.
   if(now()-a.closing>12000&&!a.closeError)save({...a,closeError:true});
   continue;
  }
  // Recibos são processados só na aba proprietária; heartbeat serve para exibição.
  const max=sessionLimit(a);
  if(max>0&&now()-a.started>=max)requestClose(a.sid,'Limite da sessão (sem declarar conclusão)');
  else if(inactivityRemaining(a)===0)requestClose(a.sid,'Limite de inatividade (sem declarar conclusão)');
 }
 const unlocks=Object.keys(youtubeUnlockPlatforms).map(queue=>({queue,job:claimTrxBridge('read','','',queue)}));
 const activeUnlock=unlocks.find(({job})=>job?.state==='running');
 if(activeUnlock){
  const {queue,job}=activeUnlock;
  if(!session(job.sessionId))claimTrxBridge('retry',job.id,job.sessionId,queue);
  return;
 }
 if(!read('running',false))return;
 const queued=unlocks.filter(({job})=>job?.state==='queued');
 if(queued.length){
  const next=queued.find(({job})=>Number(job.retryAt||0)<=now());
  if(next&&!slots().some(Boolean))openPlatform(youtubeUnlockPlatforms[next.queue],0,next.job,next.queue);
  return;
 }
 for(let i=0;i<concurrency();i++){
  if(slot(i))continue;
  const occupied=new Set(slots().filter(Boolean).map(a=>a.platform));
  const p=catalog().filter(p=>p.enabled&&ready(p)&&!occupied.has(p.id)&&Number(read('next_'+p.id,0))<=now()).sort((a,b)=>Number(read('next_'+a.id,0))-Number(read('next_'+b.id,0)))[0];
  if(p)openPlatform(p,i);
 }
}
function challenge(){return !!document.querySelector('#challenge-form,#cf-challenge-running')||/just a moment/i.test(document.title);}
function isCentral(){const u=new URL(location.href),c=new URL(CENTRAL_URL);return u.origin===c.origin&&u.pathname===c.pathname;}
function launch(){
 const u=new URL(location.href),a=session(u.searchParams.get(LAUNCH));
 if(!a||a.token!==u.searchParams.get('ps_token')||a.closing){whenReady(()=>{document.body.textContent='Sessão inválida ou encerrada.';});return;}
 const p=platform(a.platform),dest=taskUrl(p,nextTask(a));
 if(!dest){requestClose(a.sid,'URL da tarefa ausente');return;}
 identify(a,()=>location.replace(directUrl(p,a)));
}
function runOwned(initial){
 const p=platform(initial.platform);
 if(!p||!own(initial)){console.warn('[Central PTC/SL] Painel não criado: identidade ou plataforma inválida.');return;}
 console.info('[Central PTC/SL] Criando painel com identidade validada nesta aba.');
 const stopHandoff=installHandoff(initial);
 // Eventos sintéticos e o heartbeat não representam atividade. Não observar o DOM inteiro:
 // anúncios e o próprio contador do painel poderiam manter uma sessão travada viva.
 const onActivity=event=>{if(event.isTrusted)registerActivity(initial.sid);};
 document.addEventListener('pointerdown',onActivity,true);
 document.addEventListener('keydown',onActivity,true);
 const removeActivity=()=>{document.removeEventListener('pointerdown',onActivity,true);document.removeEventListener('keydown',onActivity,true);};
 const box=document.createElement('div');box.id='fubu-ps-session';
 const redirected=url(location.href)?.origin!==url(p.url)?.origin;
 box.style.cssText=`position:fixed;${redirected?'left':'right'}:14px;bottom:14px;z-index:2147483647;width:310px;max-width:calc(100vw - 28px);box-sizing:border-box;background:#10172a;color:#fff;border:1px solid #50618e;border-radius:14px;padding:13px;font:13px Arial,sans-serif;line-height:normal;box-shadow:0 12px 40px rgba(0,0,0,.45);user-select:none`;
 for(const key of [...box.style])box.style.setProperty(key,box.style.getPropertyValue(key),'important');
 document.documentElement.append(box);
 let removeDrag=()=>{};
 if(!redirected){
  const positionKey='overlayPosition_'+p.id,saved=read(positionKey,null);
  const move=(left,top)=>{
   box.style.setProperty('left',Math.min(Math.max(0,innerWidth-box.offsetWidth),Math.max(0,left))+'px','important');
   box.style.setProperty('top',Math.min(Math.max(0,innerHeight-box.offsetHeight),Math.max(0,top))+'px','important');
   box.style.setProperty('right','auto','important');box.style.setProperty('bottom','auto','important');
  };
  if(saved&&Number.isFinite(saved.left)&&Number.isFinite(saved.top))move(saved.left,saved.top);
  let dragging=false,dx=0,dy=0;
  const down=event=>{
   if(event.button!==0||!event.target.closest('.drag'))return;
   const rect=box.getBoundingClientRect();dragging=true;dx=event.clientX-rect.left;dy=event.clientY-rect.top;event.preventDefault();
  };
  const motion=event=>{if(dragging)move(event.clientX-dx,event.clientY-dy);};
  const up=()=>{if(!dragging)return;dragging=false;const rect=box.getBoundingClientRect();write(positionKey,{left:Math.round(rect.left),top:Math.round(rect.top)});};
  box.addEventListener('mousedown',down);window.addEventListener('mousemove',motion);window.addEventListener('mouseup',up);
  removeDrag=()=>{box.removeEventListener('mousedown',down);window.removeEventListener('mousemove',motion);window.removeEventListener('mouseup',up);};
 }
 let lastStatus='',observed=null,mo=null,lastPulse=0,lastPaint='',selfCloseAt=0;
 const sameOrigin=()=>url(location.href)?.origin===url(p.url)?.origin;
 function readStatus(){return (document.getElementById('jc-status')||document.getElementById('fubu-status'))?.textContent?.trim().replace(/^⚡\s*/,'')||'';}
 function statusCheck(){
  const a=session(initial.sid);if(!a||a.closing||challenge()||!sameOrigin())return;
  const el=document.getElementById('jc-status')||document.getElementById('fubu-status');
  if(el&&el!==observed){mo?.disconnect();mo=new MutationObserver(statusCheck);mo.observe(el,{subtree:true,childList:true,characterData:true});observed=el;}
  const s=readStatus();if(s&&s!==lastStatus){lastStatus=s;registerActivity(a.sid,s);processStatus(a.sid,s);}
 }
 function paint(a){
  const max=sessionLimit(a);
  const remaining=max>0?Math.max(0,max-(now()-a.started)):Infinity;
  const redirected=!sameOrigin();
  const state=a.closeError?'⚠ FECHAMENTO NÃO CONFIRMADO — ESTE SLOT ESTÁ BLOQUEADO'
   :a.closing?'🔒 ENCERRANDO ABA...'
   :challenge()?'⏳ Aguardando Cloudflare...'
   :redirected?'🌐 TAREFA EXTERNA — acompanhamento do slot mantido'
   :a.transitionAt?'⏳ Próxima etapa em '+fmt(a.transitionAt-now())
   :'⏱ Inatividade: '+(inactivityLimit(a)>0?fmt(inactivityRemaining(a)):'desativada');
  const taskHtml=selected(a.tasks).map(k=>{
   const result=a.results[k],done=!!result,disabled=done||!!a.closing;
   const icon=done?(result.skipped?'⏭':'✅'):'⬜';
   const suffix=done?(result.skipped?' — indisponível':' — concluído'):' — marcar concluído';
   return `<button class="task" data-task="${k}" ${disabled?'disabled':''} style="display:block;box-sizing:border-box;width:100%;border:0;border-radius:8px;padding:8px;margin:6px 0 0;font:900 12px Arial,sans-serif;line-height:normal;text-align:center;cursor:${disabled?'default':'pointer'};opacity:${done?'.72':'1'};background:${done?(result.skipped?'#4a4223':'#1d4d36'):'#eef2ff'};color:${done?'#fff':'#10172a'}">${icon} ${LABELS[k]+suffix}</button>`;
  }).join('');
  const html=`
   <div class="drag" style="cursor:${redirected?'default':'move'};font-size:11px;opacity:.72;border-bottom:1px solid rgba(255,255,255,.14);padding-bottom:5px;margin-bottom:6px">CENTRAL SHORTLINKS E PTC • SLOT ${a.slot+1} ${redirected?'• REDIRECIONAMENTO':'• arraste'}</div>
   <div style="font-size:18px;font-weight:900">${esc(p.nome)}</div>
   ${redirected?`<div style="font-size:11px;opacity:.72;margin-top:4px">Esta aba continua pertencendo ao Slot ${a.slot+1} / <b>${esc(p.nome)}</b>.</div>`:''}
   <div style="font-size:12px;opacity:.8;margin-top:7px">${esc(state)}</div>
   <div style="font-size:12px;opacity:.68;margin-top:3px">Limite máximo: ${Number.isFinite(remaining)?fmt(remaining):'sem limite'}</div>
   <div style="margin-top:8px;font-size:12px;font-weight:900">TAREFAS DA SESSÃO</div>
   ${taskHtml}
   <button data-action="end" style="display:block;box-sizing:border-box;width:100%;border:0;border-radius:8px;padding:9px;margin:9px 0 0;font:900 12px Arial,sans-serif;line-height:normal;text-align:center;cursor:pointer;background:#4b2430;color:#fff">Encerrar este slot agora</button>`;
  if(html!==lastPaint){
   box.innerHTML=html;lastPaint=html;
   // Materialize e outros temas não podem substituir o estilo dos controles da Central.
   box.querySelectorAll('button').forEach(button=>{
    for(const key of [...button.style])button.style.setProperty(key,button.style.getPropertyValue(key),'important');
   });
   box.querySelectorAll('[data-task]').forEach(button=>button.onclick=()=>{
    const c=session(a.sid),key=button.dataset.task;
    if(c&&!c.closing&&c.tasks[key]&&!c.results[key]&&confirm('A etapa '+LABELS[key]+' foi realmente concluída?')){
     receipt(c.sid,key,false,'manual');paint(session(c.sid));
    }
   });
   box.querySelector('[data-action="end"]').onclick=()=>requestClose(a.sid,'Encerrada manualmente');
  }
 }
 function pulse(){
  let a=session(initial.sid);if(!a){mo?.disconnect();removeActivity();removeDrag();stopHandoff();box.remove();clearInterval(timer);return;}
  if(!box.isConnected)document.documentElement.append(box);
  if(a.closing){
   paint(a);
   if(now()-selfCloseAt>1200){selfCloseAt=now();try{window.close();}catch{}}
   return;
  }
  statusCheck();a=session(a.sid);if(!a)return;
  if(!challenge()&&a.transitionAt&&now()>=a.transitionAt){
   const k=nextTask(a);
   if(!k){requestClose(a.sid,'PTC e Shortlinks finalizados');return;}
   // O navegador pode estar retornando de um encurtador: só navegar na origem da plataforma.
   if(sameOrigin()){
    const dest=taskUrl(p,k);
    if(dest){save({...a,activeTask:k,transitionAt:0});return;} // O script VM segue sua própria hierarquia; não reabrir a lista anterior.
   }
  }
  if(now()-lastPulse>=800){
   write('hb_'+a.slot,{sid:a.sid,token:a.token,at:now(),href:location.href,task:a.activeTask,status:sameOrigin()&&!challenge()?readStatus():''});lastPulse=now();
  }
  paint(a);
 }
 const timer=setInterval(pulse,400);pulse();
}
const BRAND_ICON="data:image/jpeg;base64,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";
const CSS=" *{box-sizing:border-box}\n .wrap{width:100%;padding:12px 20px 40px}\n .title{font-size:24px;font-weight:900;display:flex;align-items:center;justify-content:center;text-align:center;margin-bottom:12px}\n .sub{opacity:.72;margin:4px 0 12px;font-size:12px}\n .cards{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}\n .card,.queue,.row,.slot{background:#151c31;border:1px solid #2a3657;border-radius:14px}\n .card{padding:14px}\n .cap{display:block;font-size:11px;opacity:.6;letter-spacing:.08em;margin-bottom:5px}\n .big{font-size:23px;font-weight:900}\n .controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:14px 0}\n button,select{border:0;border-radius:9px;padding:9px 12px;font-weight:800;background:#eef2ff;color:#10172a}\n button{cursor:pointer}\n button[disabled]{opacity:.45;cursor:not-allowed}\n .danger{background:#4b2430;color:#fff}\n .slots{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin:12px 0}\n .slot{padding:16px}\n .slot-off{opacity:.62}\n .slot-head{display:flex;justify-content:space-between;gap:8px;font-size:12px;opacity:.78}\n .slot-name{font-size:22px;font-weight:900;margin-top:8px}\n .slot-count{font-size:31px;font-weight:900;margin:4px 0}\n .slot-state{font-size:13px}\n .slot button{margin-top:10px}\n .queue{padding:16px;margin:12px 0}\n .progress{font-weight:800;margin-top:8px;line-height:1.6}\n .list{display:grid;gap:10px}\n .searchbar{position:sticky;top:0;z-index:20;display:flex;gap:8px;align-items:center;background:#0b1020;padding:8px 0;margin:6px 0}\n .searchbar input{flex:1;min-width:0;padding:11px 14px;border-radius:10px;border:2px solid #32c65a;background:#151c31;color:#eef2ff;font-size:15px;font-weight:700;outline:none}\n .searchbar input:focus{border-color:#ffc107}\n .search-count{font-size:12px;opacity:.7;font-weight:800;white-space:nowrap}\n .row{display:grid;grid-template-columns:1.5fr 1fr 1fr .95fr;gap:8px;padding:10px;align-items:center}\n .row small{display:block;opacity:.62;margin-top:4px;overflow-wrap:anywhere;font-size:11px}\n .row button{display:block;margin-top:6px;width:100%}\n .off{opacity:.62}\n .exec{display:flex;align-items:center;gap:5px;margin-top:8px;font-size:12px;font-weight:900}\n .exec input{width:18px;height:18px}\n .exec-rest{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n .exec-rest .manual-rest{width:auto;margin-top:8px;padding:7px 9px;font-size:11px}\n .manual-rest[aria-pressed=\"true\"]{background:#ffd580}\n .warning{background:#3c2c19;border:1px solid #6c4b21;border-radius:12px;padding:10px;margin-bottom:10px}\n @media(max-width:700px){\n  .cards{grid-template-columns:1fr 1fr}\n  .row{grid-template-columns:1fr 1fr}\n  .slots{grid-template-columns:1fr 1fr}\n }\n @media(max-width:400px){.cards,.row{grid-template-columns:1fr}}\n\nhtml{background:#0b1020}body{margin:0;background:#0b1020;color:#eef2ff;font:14px Arial,Helvetica,sans-serif}h1.title{margin-top:0}.brand-icon{width:38px;height:38px;border-radius:50%;box-shadow:0 0 8px rgba(255,193,7,.6);margin:0 10px}.dot{color:#00d000}.dim{opacity:.65}.error{color:#ffb7b7}#notice:empty{display:none}#notice{margin:8px 0}.row .cap{margin-bottom:5px}dialog{background:#151c31;color:#eef2ff;border:1px solid #50618e;border-radius:14px;width:min(520px,95%);max-height:90vh;padding:20px;font:14px Arial}dialog::backdrop{background:rgba(0,0,0,.72)}dialog h2{margin-top:0;font-size:20px}dialog label.field{display:block;margin:14px 0}dialog input:not([type=checkbox]),dialog textarea{display:block;width:100%;margin-top:6px;padding:10px;border:1px solid #50618e;border-radius:8px;background:#0b1020;color:#eef2ff;font:inherit}dialog textarea{resize:vertical}.task-options{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:18px 0 26px}.task-options label{display:flex;gap:7px;align-items:center}input[type=checkbox]{accent-color:#32c65a}.controls select{border:1px solid #32c65a;background:#151c31;color:#eef2ff}.slot-status{font-size:11px;opacity:.7;overflow-wrap:anywhere;margin-top:8px}.queue .cap{margin-bottom:5px}.row .stat-line{line-height:1.35}.row .task-line{font-size:11px;opacity:.65}\n";
let search='';
function notice(text){document.getElementById('notice').textContent=text;}
function modal(html,init){const d=document.createElement('dialog');d.innerHTML=html+'<p class="error" id="error"></p><button id="cancel">Fechar</button>';document.body.append(d);d.querySelector('#cancel').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();init?.(d);}
function edit(p){
 if(!controller())throw Error('Esta aba não controla a fila.');
 p=p||{id:'custom_'+uid().replaceAll('-',''),nome:'',url:'',minutos:5,minutosMaximos:5,maxSessionMs:900000,inactivityMs:0,enabled:false,tasks:{ptc:true,shortlinks:true}};
 const active=slots().some(a=>a?.platform===p.id);
 modal(`<h2>${p.nome?'Editar plataforma':'Adicionar plataforma'}</h2><p>Os novos tempos valem para as próximas sessões. Para mudar a página ou as tarefas desta plataforma, encerre o slot dela primeiro.</p><label class="field">Nome<input id="nome" value="${esc(p.nome)}"></label><label class="field">Página para abrir<input id="url" value="${esc(p.url)}" type="url" ${active?'disabled':''}></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label class="field">Intervalo mínimo (minutos)<input id="interval-min" type="number" min="0.01" step="any" value="${p.minutos}"></label><label class="field">Intervalo máximo (minutos)<input id="interval-max" type="number" min="0.01" step="any" value="${p.minutosMaximos??p.minutos}"></label></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label class="field">Limite da sessão (MM:SS ou HH:MM:SS)<input id="session-limit" type="text" value="${fmt(p.maxSessionMs??legacySessionLimit())}" placeholder="15:00"><small>Tempo máximo desta plataforma em cada abertura: 15:00 = 15 minutos; 01:00:00 = 1 hora; 00:00 desativa. Ao atingir o limite, a Central encerra o slot sem declarar tarefas concluídas. A alteração vale na próxima abertura. Intervalos iguais mantêm a espera fixa; diferentes sorteiam a espera entre sessões.</small></label><label class="field">Inatividade (00:00 desativa)<input id="inactivity-limit" type="text" value="${fmt(p.inactivityMs??0)}" placeholder="04:00"><small>MM:SS ou HH:MM:SS. Encerra o slot após esse tempo sem mudança de status, recibo ou interação de teclado/clique na aba acompanhada. O heartbeat não reinicia o contador. Não declara tarefas concluídas. A alteração vale na próxima abertura.</small></label></div><b>Tarefas</b><div class="task-options">${Object.keys(LABELS).map(k=>`<label><input id="${k}" type="checkbox" ${active?'disabled':''} ${p.tasks[k]?'checked':''}> ${LABELS[k]}</label>`).join('')}</div><button id="save">💾 Salvar</button><button id="delete" class="danger">Excluir plataforma</button>`,d=>{
  d.querySelector('#save').onclick=()=>{try{if(!controller())throw Error('Esta aba não controla a fila.');const duration=parseSessionTime(d.querySelector('#session-limit').value);if(duration===null)throw Error('Informe o limite em MM:SS ou HH:MM:SS. Use 00:00 para desativar.');const inactivity=parseSessionTime(d.querySelector('#inactivity-limit').value);if(inactivity===null)throw Error('Informe a inatividade em MM:SS ou HH:MM:SS. Use 00:00 para desativar.');const x={...p,inactivityMs:inactivity,nome:d.querySelector('#nome').value,url:d.querySelector('#url').value,minutos:Number(d.querySelector('#interval-min').value),minutosMaximos:Number(d.querySelector('#interval-max').value),maxSessionMs:duration,tasks:{}};for(const k of Object.keys(LABELS))x.tasks[k]=d.querySelector('#'+k).checked;const list=catalog(),index=list.findIndex(q=>q.id===x.id),current=list[index];if(slots().some(a=>a?.platform===x.id)&&(!current||x.url!==current.url||Object.keys(LABELS).some(k=>x.tasks[k]!==current.tasks[k])))throw Error('Encerre o slot desta plataforma antes de mudar a página ou as tarefas.');if(index<0)list.push(x);else list[index]=x;write('catalog',validate(list));d.close();render();}catch(e){d.querySelector('#error').textContent=e.message;}};
  d.querySelector('#delete').onclick=()=>{try{if(!controller())throw Error('Esta aba não controla a fila.');if(!confirm('Excluir este cadastro?'))return;saveCatalog(catalog().filter(q=>q.id!==p.id));d.close();render();}catch(e){d.querySelector('#error').textContent=e.message;}};
 });
}
function parseBackup(text){
 if(text.length>2000000)throw Error('Backup maior que 2 MB.');
 const b=JSON.parse(text);let items;
 if(b.version!==1)throw Error('Versão de backup não reconhecida.');
 if(b.format==='central-ptc-shortlinks')items=b.items;
 else if(b.format==='central-faucets'){
  // Somente cadastro/configuração. Nunca importar sessões, locks ou tarefas Faucet/Dice.
  items=b.items.filter(x=>x.settings?.tasks?.ptc||x.settings?.tasks?.shortlinks).map(x=>({id:x.id,nome:x.nome,url:x.url,minutos:x.settings.cooldownMinutes,minutosMaximos:x.settings.cooldownMaxMinutes??x.settings.cooldownMinutes,maxSessionMs:x.settings.maxSessionMs??legacySessionLimit(),inactivityMs:x.settings.inactivityMs??0,enabled:false,tasks:tasks(x.settings.tasks),ptcUrl:'',shortlinksUrl:''}));
 }else throw Error('Formato de backup não reconhecido.');
 const c=Number(b.concurrency);if(!Number.isInteger(c)||c<1||c>MAX_SLOTS)throw Error('Quantidade de slots inválida.');
 return {items:validate(items),concurrency:c};
}
function backup(importing){
 if(importing)idle();
 const data={format:'central-ptc-shortlinks',version:1,concurrency:concurrency(),items:catalog()};
 modal(`<h2>${importing?'Importar cadastros':'Exportar backup'}</h2><p>A importação substitui os cadastros desta Central. Aceita backup da V17; sites só de Faucet/Dice serão descartados.</p><textarea id="backup" rows="14" ${importing?'':'readonly'}></textarea>${importing?'<button id="apply">Importar</button>':'<button id="download">Baixar JSON</button>'}`,d=>{
  const area=d.querySelector('textarea');if(!importing)area.value=JSON.stringify(data,null,2);
  if(importing)d.querySelector('#apply').onclick=()=>{try{if(!controller())throw Error('Esta aba não controla a fila.');const b=parseBackup(area.value);saveCatalog(b.items);write('concurrency',b.concurrency);d.close();render();}catch(e){d.querySelector('#error').textContent=e.message;}};
  else d.querySelector('#download').onclick=()=>{const u=URL.createObjectURL(new Blob([area.value],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='central-ptc-shortlinks-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);};
 });
}
function render(){
 const root=document.getElementById('ps-data');if(!root)return;
 const controlling=controller(),all=catalog(),active=slots().filter(Boolean),day=dayKey(),limit=concurrency();
 let today={ptc:0,shortlinks:0},total={ptc:0,shortlinks:0};
 for(const p of all){const c=counts(p.id);for(const k of Object.keys(LABELS)){today[k]+=c.days[day]?.[k]||0;total[k]+=c.total[k]||0;}}
 document.getElementById('ps-summary').innerHTML=`<div class="card"><span class="cap">CENTRAL</span><div class="big"><span class="dot">●</span> ${controlling?'PRINCIPAL':'SECUNDÁRIA'}</div></div><div class="card"><span class="cap">AUTOMAÇÃO</span><div class="big"><span class="dot">●</span> ${read('running',false)?'RODANDO':'PAUSADA'}</div></div><div class="card"><span class="cap">SESSÕES</span><div class="big">${active.length}/${limit}</div><small>limite configurado</small></div><div class="card"><span class="cap">HOJE</span><div class="big">${today.ptc} PTC • ${today.shortlinks} SL</div><small>itens confirmados</small></div><div class="card"><span class="cap">TOTAL</span><div class="big">${total.ptc} PTC • ${total.shortlinks} SL</div><small>itens confirmados</small></div>`;
 document.getElementById('start').textContent=read('running',false)?'Pausar novas aberturas':'Iniciar novas aberturas';
 document.querySelectorAll('.controls button,.controls select').forEach(el=>el.disabled=!controlling);
 const queue=all.filter(p=>p.enabled&&!active.some(a=>a.platform===p.id)&&Number(read('next_'+p.id,0))<=now());
 document.getElementById('ps-slots').innerHTML=Array.from({length:MAX_SLOTS},(_,i)=>{
  const a=slot(i),on=i<limit;
  if(!a)return `<div class="slot ${on?'':'slot-off'}"><div class="slot-head"><b>🧩 SLOT ${i+1}</b><span>${on?'ATIVO':'DESATIVADO'}</span></div><div class="slot-name">${on?'Livre':'Não receberá novas plataformas'}</div><div class="slot-count">--:--</div><div class="slot-state">${on?'Aguardando uma plataforma da fila.':'Selecione uma quantidade maior em “Abas simultâneas” para ativar.'}</div></div>`;
  const max=sessionLimit(a),remaining=max>0?fmt(max-(now()-a.started)):'--:--';
  return `<div class="slot"><div class="slot-head"><b>🧩 SLOT ${i+1}</b><span>${a.closing?'ENCERRANDO':'ATIVO'}</span></div><div class="slot-name">${esc(platform(a.platform)?.nome)}</div><div class="slot-count">${remaining}</div><div class="slot-state">${a.closeError?'⚠ Fechamento não confirmado':a.closing?'🔒 Aguardando fechamento':'⏱ Limite da sessão'}</div><div class="progress">${selected(a.tasks).map(k=>`${a.results[k]?(a.results[k].skipped?'⏭':'✅'):'⏳'} ${LABELS[k]}`).join(' • ')}</div><div class="slot-status">${esc(read('hb_'+i,null)?.status||'Aguardando comunicação')}</div><button class="danger" data-end="${a.sid}" ${controlling?'':'disabled'}>Encerrar Slot ${i+1} agora</button>${a.closeError?`<button data-release="${a.sid}">Confirmar que fechei a aba</button>`:''}</div>`;
 }).join('');
 const unlockLabels=Object.entries(youtubeUnlockPlatforms).map(([queue,platform])=>{
  const unlock=claimTrxBridge('read','','',queue);
  const label={
   'awaiting-close':'aguardando fechamento da aba da Faucet',
   queued:'na fila de desbloqueio',
   running:'desbloqueio em andamento'
  }[unlock?.state];
  return label?platform.nome+': '+label:'';
 }).filter(Boolean).join(' • ');
 document.getElementById('ps-queue').innerHTML=`<span class="cap">FILA PRONTA</span>${unlockLabels?esc(unlockLabels)+' • ':''}${queue.map((p,i)=>`${i+1}. ${esc(p.nome)}`).join(' • ')||'Nenhuma plataforma aguardando agora.'}`;
 const tokens=norm(search).split(' ').filter(Boolean),filtered=all.filter(p=>tokens.every(t=>norm(p.nome+' '+p.url).includes(t)));
 document.getElementById('ps-search-count').textContent=filtered.length+'/'+all.length;
 root.innerHTML=filtered.map(p=>{
  const c=counts(p.id),d=c.days[day]||{ptc:0,shortlinks:0},n=Number(read('next_'+p.id,0)),a=active.find(a=>a.platform===p.id);
  const st=a?'🔴 SLOT '+(a.slot+1):!p.enabled?'⏸ DESATIVADA':n>now()?fmt(n-now()):'🟢 NA FILA';
  return `<div class="row ${p.enabled?'':'off'}"><div><b>${esc(p.nome)}</b><small>${esc(p.url)}</small><small>intervalo: ${p.minutos}–${p.minutosMaximos} min • limite: ${p.maxSessionMs?fmt(p.maxSessionMs):'desativado'}</small><small>tarefas: ${selected(p.tasks).map(k=>LABELS[k]).join(' • ')}</small><small>próxima ${n?new Date(n).toLocaleTimeString('pt-BR'):'disponível'}</small></div><div><span class="cap">HOJE</span><div class="stat-line"><b>${d.ptc}</b> PTCs feitos</div><div class="stat-line"><b>${d.shortlinks}</b> Shortlinks feitos</div></div><div><span class="cap">TOTAL</span><div class="stat-line"><b>${c.total.ptc}</b> PTCs feitos</div><div class="stat-line"><b>${c.total.shortlinks}</b> Shortlinks feitos</div></div><div><b>${esc(st)}</b><div class="exec-rest"><label class="exec"><input data-enable="${p.id}" type="checkbox" ${p.enabled?'checked':''} ${controlling?'':'disabled'}> ${p.enabled?'EXECUTAR':'NÃO EXECUTAR'}</label></div><button data-edit="${p.id}" ${controlling?'':'disabled'}>⚙ Editar plataforma</button><button data-force="${p.id}" ${!controlling||!p.enabled||a?'disabled':''}>Testar agora</button></div></div>`;
 }).join('');
 root.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{try{edit(platform(b.dataset.edit));}catch(e){notice(e.message);}});
 root.querySelectorAll('[data-enable]').forEach(b=>b.onchange=()=>{try{if(!controller())throw Error('Esta aba não controla a fila.');const list=catalog(),p=list.find(p=>p.id===b.dataset.enable);p.enabled=b.checked;write('catalog',validate(list));render();}catch(e){notice(e.message);render();}});
 root.querySelectorAll('[data-force]').forEach(b=>b.onclick=()=>{if(controller()){write('next_'+b.dataset.force,0);tick();render();}});
 document.querySelectorAll('[data-end]').forEach(b=>b.onclick=()=>{if(controller())requestClose(b.dataset.end,'Encerrada manualmente');});
 document.querySelectorAll('[data-release]').forEach(b=>b.onclick=()=>{if(controller()&&confirm('Você fechou a aba desse slot, inclusive a página externa?'))finalize(b.dataset.release);});
}
function runCentral(){
 document.head.innerHTML='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">';
 document.title='Central de Shortlinks e PTC';
 const style=document.createElement('style');style.textContent=CSS;document.head.append(style);
 const favicon=document.createElement('link');favicon.rel='icon';favicon.href=BRAND_ICON;document.head.append(favicon);
 document.body.innerHTML=`<div class="wrap"><h1 class="title"><img class="brand-icon" src="${BRAND_ICON}" alt="Gerando Cripto">⏱ Central de Shortlinks e PTC<img class="brand-icon" src="${BRAND_ICON}" alt="Gerando Cripto"></h1><div id="ps-summary" class="cards"></div><div class="controls"><button id="start">Iniciar novas aberturas</button><b>Abas simultâneas:</b><select id="concurrency">${Array.from({length:MAX_SLOTS},(_,i)=>`<option ${concurrency()===i+1?'selected':''}>${i+1}</option>`).join('')}</select><button id="enable-all">✅ Ativar todas</button><button id="disable-all">⛔ Desativar todas</button><button id="reset-timers">Reiniciar timers</button><button id="add">➕ Adicionar plataforma</button><button id="export">Exportar backup</button><button id="import">Importar backup</button></div><div id="notice" class="warning"></div><div id="ps-slots" class="slots"></div><div id="ps-queue" class="queue"></div><div class="searchbar"><input id="search" placeholder="🔎 Pesquisar plataforma (nome ou URL)..."><button id="clear-search" title="Limpar pesquisa">✕</button><span id="ps-search-count" class="search-count"></span></div><div id="ps-data" class="list"></div></div>`;
 const action=(id,fn)=>document.getElementById(id).onclick=()=>{try{if(!controller())throw Error('Esta aba não controla a fila.');fn();render();}catch(e){notice(e.message);}};
 action('start',()=>write('running',!read('running',false)));
 for(const [id,enabled] of [['enable-all',true],['disable-all',false]])action(id,()=>write('catalog',validate(catalog().map(p=>({...p,enabled})))));
 action('reset-timers',()=>catalog().forEach(p=>write('next_'+p.id,0)));
 action('add',()=>edit());action('export',()=>backup(false));action('import',()=>backup(true));
 document.getElementById('concurrency').onchange=e=>{if(controller())write('concurrency',Number(e.target.value));};
 document.getElementById('search').oninput=e=>{search=e.target.value;render();};
 document.getElementById('clear-search').onclick=()=>{search='';document.getElementById('search').value='';render();};
 tick();render();setInterval(()=>{tick();if(!document.querySelector('dialog[open]'))render();},1000);
 window.addEventListener('pagehide',()=>{if(controller())GM_deleteValue(KP+'lock');});
}

// INITIALIZE: não adotar abas pelo domínio; somente identidade da sessão desta Central.
if(read('catalog',null)===null)write('catalog',validate(seed));
if(isCentral()){if(new URL(location.href).searchParams.has(LAUNCH))launch();else whenReady(runCentral);return;}
console.info('[Central PTC/SL] v2.6 ativa.',{nomeIdentificado:String(window.name||'').startsWith(OWNER),leituraPorAba:typeof GM_getTab==='function',listagemDeAbas:typeof GM_getTabs==='function'});
if(recoverHandoff())return;
if(recoverDirectLaunch())return;
if(recoverSessionOwner())return;
const token=String(window.name||'').startsWith(OWNER)?window.name.slice(OWNER.length):'';
const hit=slots().find(a=>a?.token===token);
if(hit){identify(hit);whenReady(()=>runOwned(hit));return;}
try{if(typeof GM_getTab==='function')GM_getTab(tab=>{const saved=tab?.[TAB_KEY],a=saved&&session(saved.sid);if(a&&!a.closing&&a.token===saved.token){identify(a);whenReady(()=>runOwned(a));return;}recoverNativeOwner(tab||{});});}catch(_){}
})();
