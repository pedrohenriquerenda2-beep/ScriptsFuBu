// ==UserScript==
// @name         EarnSlick
// @namespace    Violentmonkey Scripts
// @version      3.3
// @description  Painel FuBu, login com espera por Cloudflare Turnstile, hierarquia e watchdog de 2 minutos.
// @author       FuBu
// @match        https://earnslick.com/*
// @match        http://earnslick.com/*
// @icon         https://earnslick.com/assets/img/favicon.svg
// @run-at       document-start
// @noframes
// @grant        window.close
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        unsafeWindow
// ==/UserScript==

(() => {
    'use strict';
    // Integração FuBu PS 1.0: tentativa != crédito; recibos individuais != fim da lista.
    const FubuPS = (() => {
        const PREFIX = 'fubu_ps_v1_';
        const HOLD_MS = 5200, TTL = 30 * 60 * 1000;
        const GENERIC_CONFIRM = {"ptc": false, "shortlinks": false};
        const nativeTimeout = globalThis.setTimeout.bind(globalThis);
        const nativeInterval = globalThis.setInterval.bind(globalThis);
        let activeReceipt = null, holdUntil = 0, deferredStatus = '', pumping = false, terminalUntil = 0, terminalText = '';
        const timeouts = new Map();
        const norm = x => String(x || '').replace(/\s+/g, ' ').trim();
        const read = (k, fallback = null) => { try { return JSON.parse(sessionStorage.getItem(PREFIX + k) || 'null') ?? fallback; } catch (_) { return fallback; } };
        const put = (k, v) => { try { sessionStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (_) {} };
        const uuid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
        const digest = value => { let h = 14695981039346656037n; for (const c of String(value)) { h ^= BigInt(c.codePointAt(0)); h = BigInt.asUintN(64, h * 1099511628211n); } return h.toString(16); };
        function syncCycle() {
            const owner = String(window.name || '');
            if (!owner.startsWith('FUBU_PS_OWNER:') || read('central_cycle') === owner) return;
            // Somente estados desta integração: preservar chaves originais, login e preferências.
            for (const key of ['pending_ptc','pending_shortlinks','count_ptc','count_shortlinks','confirmed_ptc','confirmed_shortlinks','shown','start']) {
                try { sessionStorage.removeItem(PREFIX + key); } catch (_) {}
            }
            for(const key of ['earnslick_ppc_stage','earnslick_ptc1_done','earnslick_ptc2_done'])sessionStorage.removeItem(key);
            put('central_cycle', owner); put('start', Date.now());
            activeReceipt = null; holdUntil = 0; terminalUntil = 0; terminalText = ''; deferredStatus = '';
        }
        function challenge() { return !!document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title); }
        function panel() { return document.getElementById('jc-status') || document.getElementById('fubu-status'); }
        function paint(text) { const el = panel(); if (el && el.textContent !== text) el.textContent = text; }
        function contextTask() {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            if (/shortlink|\/links(?:\/|$)|\/shortlink(?:\.|\/|$)/.test(path) || u.searchParams.has('short')) return 'shortlinks';
            if (u.searchParams.get('page') === 'ptc' || /\/ptc|\/surf|\/ads(?:\/|$)/.test(path) || /ads|view/.test(u.searchParams.get('ppc') || '') || /ads|view/.test(u.searchParams.get('frame') || '') || /ads/.test(u.searchParams.get('frameless') || '')) return 'ptc';
            return '';
        }
        function listPage(task) {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            return task === 'ptc' ? u.searchParams.get('page') === 'ptc' || /^\/(?:ptc(?:\.html)?|ads)\/?$/.test(path) || u.searchParams.get('ppc') === 'ads' || u.searchParams.get('frame') === 'ads' || u.searchParams.get('frameless') === 'ads' :
                /^\/(?:links|shortlinks?(?:\.html)?)\/?$/.test(path) || u.searchParams.get('short') === 'links';
        }
        function visible(el) { return !!el && !el.closest('#jc-container,#fubu-panel,#fubu-ps-session') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
        function nativeMessages(task) {
            const nodes = [...document.querySelectorAll('.alert,.alert-success,.swal2-popup,[role="alert"],.surfbar #status,#ptcad .vtxt,#status')];
            const values = nodes.filter(visible).map(el => norm(el.textContent));
            if (task === 'shortlinks' && /\/shortlinks?\/success(?:\.html)?\/?$/i.test(location.pathname)) {
                const body = document.body?.cloneNode(true);
                body?.querySelectorAll('#jc-container,#fubu-panel,#fubu-ps-session,#fubu-status,script,style,iframe').forEach(el => el.remove());
                values.push(norm(body?.textContent));
            }
            if (task === 'ptc' && contextTask() === 'ptc' && !listPage('ptc')) {
                const body = document.body?.cloneNode(true);
                body?.querySelectorAll('#jc-container,#fubu-panel,#fubu-ps-session,script,style,iframe,.iconcaptcha-holder,.captcha-holder').forEach(el => el.remove());
                const raw = norm(body?.textContent);
                const m = /(?:success!?\s*you (?:received|earned)|congratulations!?\s*you (?:received|earned))\s+\d[\d.,]*\s*(?:coins?|tokens?|bits?|junk)\b/i.exec(raw);
                if (m) values.push(m[0]);
            }
            return values.filter(Boolean);
        }
        function positive(text) {
            if (/\b(?:not|invalid|incorrect|failed|error|unsuccessful|denied|already)\b|no reward|captcha.*(?:success|complete)|verification complete/i.test(text)) return false;
            return /(?:\b(?:received|earned|credited|added|won)\b.{0,100}\b\d[\d.,]*\s*(?:coins?|tokens?|bits?|junk|satoshi|ltc|sol|usd)\b)|(?:\b\d[\d.,]*\s*(?:coins?|tokens?|bits?|junk|satoshi|ltc|sol|usd)\b.{0,100}\b(?:credited|added|received|earned)\b)|^(?:Advertisement validated!|(?:Visit|View|Advertisement) (?:successfully validated|successfully completed|validated successfully)[.!]?)$/i.test(text);
        }
        function metadata(control) {
            const card = control?.closest('.website_block,.link-block,.card-link-item,.ptc-card,tr,.card,.col-lg-3,.cx-sl-tile');
            const name = norm(card?.querySelector('.website_title,.card-title,h4,td')?.textContent);
            const id = card?.id || /(?:opensite|goShortlink)\(\s*['"]?([\w-]+)/.exec(control?.getAttribute('onclick') || '')?.[1] || '';
            const countText = norm(card?.querySelector('.link-rmn,.badge-info,.badge-dark,.badge')?.textContent);
            const match = /^(\d+)\s*\/\s*\d+$/.exec(countText);
            return { name, nativeId: id, left: match ? Number(match[1]) : null };
        }
        function begin(task, control = null) {
            syncCycle();
            if (!['ptc', 'shortlinks'].includes(task) || challenge()) return null;
            const previous = read('pending_' + task);
            if (previous && Date.now() - previous.at < 1000) return previous;
            if (!read('start')) put('start', Date.now());
            const attempt = { id: task + '.' + uuid(), at: Date.now(), origin: location.origin, baseline: nativeMessages(task), ...metadata(control) };
            put('pending_' + task, attempt); return attempt;
        }
        function pending(task) {
            const p = read('pending_' + task);
            return p && p.origin === location.origin && Date.now() >= p.at && Date.now() - p.at < TTL ? p : null;
        }
        function confirm(task, stableProof = '') {
            syncCycle();
            const p = pending(task);
            if (!p && !stableProof) return false;
            const id = stableProof ? task + '.' + digest(location.hostname + ':' + task + ':' + stableProof) : p.id;
            const key = PREFIX + 'receipt_' + id;
            let receipt = GM_getValue(key, null);
            if (!receipt) {
                receipt = { id, task, at: Date.now(), origin: location.origin };
                GM_setValue(key, receipt);
                const existing = GM_getValue(PREFIX + 'outbox', []);
                const list = Array.isArray(existing) ? existing.filter(r => r && Date.now() - r.at < TTL) : [];
                if (!list.some(r => r.id === id)) list.push(receipt);
                GM_setValue(PREFIX + 'outbox', list.slice(-200));

            }
            const local = read('confirmed_' + task, []);
            if (!local.includes(id)) { put('confirmed_' + task, [...local, id].slice(-500)); put('count_' + task, Number(read('count_' + task, 0)) + 1); }
            if (!read('start')) put('start', receipt.at);
            if (p) put('pending_' + task, { ...p, confirmed: true, receiptId: id });
            pump(); return id;
        }
        function detectCredit(task) {
            const p = pending(task);
            if (!p || contextTask() !== task || challenge()) return false;
            if (p.confirmed) return true;
            if (nativeMessages(task).some(text => !p.baseline.includes(text) && positive(text))) return !!confirm(task);
            // Um contador explícito menor é evidência; ausência de card, timer e retorno não são.
            if (task === 'shortlinks' && listPage(task) && p.left !== null && (p.name || p.nativeId)) {
                const cards = [...document.querySelectorAll('.link-block,.card-link-item,.ptc-card,tr,.card,.col-lg-3,.cx-sl-tile')];
                const matching = cards.filter(card => p.nativeId ? card.id === p.nativeId : norm(card.querySelector('.card-title,h4,td')?.textContent) === p.name);
                if (matching.length === 1) {
                    const m = /^(\d+)\s*\/\s*\d+$/.exec(norm(matching[0].querySelector('.link-rmn,.badge-info,.badge-dark,.badge')?.textContent));
                    if (m && Number(m[1]) < p.left) return !!confirm(task);
                }
            }
            return false;
        }
        function completed(task) { return Number(read('count_' + task, 0)) > 0; }
        function terminal(task) { return completed(task) ? task === 'ptc' ? 'PTC Concluído' : 'Shortlink Concluído' : task === 'ptc' ? 'Nenhum PTC disponível' : 'Nenhum Shortlink disponível'; }
        function active() { return activeReceipt !== null || Date.now() < terminalUntil; }
        function pump() {
            if (pumping || challenge()) return;
            pumping = true;
            try {
                const start = read('start');
                if (!start || !panel()) return;
                const shown = read('shown', []), raw = GM_getValue(PREFIX + 'outbox', []);
                const list = (Array.isArray(raw) ? raw : []).filter(r => r?.origin === location.origin && r.at >= start && Date.now() - r.at < TTL && !shown.includes(r.id));
                if (activeReceipt && Date.now() >= holdUntil) {
                    put('shown', [...shown, activeReceipt.id].slice(-500));
                    activeReceipt = null; holdUntil = 0;
                    pumping = false; pump(); return;
                }
                if (!activeReceipt && list.length) { activeReceipt = list[0]; holdUntil = Date.now() + HOLD_MS; }
                if (activeReceipt) paint((activeReceipt.task === 'ptc' ? 'PTC' : 'Shortlink') + ' Confirmado | ID: ' + activeReceipt.id);
                else if (deferredStatus) { const text = deferredStatus; deferredStatus = ''; publish(text); }
            } finally { pumping = false; }
        }
        function status(msg) {
            if (activeReceipt) { deferredStatus = String(msg); pump(); return true; }
            if (/^(?:PTC Concluído|Shortlink Concluído|Nenhum PTC disponível|Nenhum Shortlink disponível)$/.test(String(msg))) {
                if (terminalText !== msg || Date.now() >= terminalUntil) { terminalText = String(msg); terminalUntil = Date.now() + HOLD_MS; }
                paint(terminalText); return true;
            }
            if (Date.now() < terminalUntil) { deferredStatus = String(msg); paint(terminalText); return true; }
            return false;
        }
        function publish(msg) { setStatus(msg); }
        function later(callback, delay = 0, ...args) {
            let id;
            const run = () => {
                if (!timeouts.has(id)) return;
                if (active()) { timeouts.set(id, nativeTimeout(run, 200)); return; }
                timeouts.delete(id); callback(...args);
            };
            id = nativeTimeout(run, delay); timeouts.set(id, id); return id;
        }
        function cancel(id) { const real = timeouts.get(id); if (real !== undefined) { globalThis.clearTimeout(real); timeouts.delete(id); } else globalThis.clearTimeout(id); }
        function every(callback, delay = 0, ...args) { return nativeInterval(() => { if (!active()) callback(...args); }, delay); }
        function watchPtc(destination) {
            const timer = nativeInterval(() => {
                if (!detectCredit('ptc')) return;
                globalThis.clearInterval(timer);
                later(() => { if (!challenge()) location.href = destination; else watchPtc(destination); }, 0);
            }, 300);
        }
        document.addEventListener('click', event => {
            const control = event.target?.closest?.('a,button,input[type="submit"]');
            if (!control || control.closest('#jc-container,#fubu-panel,#fubu-ps-session,.modal,.modal-dialog,#goShortlink')) return;
            const task = contextTask();
            if (!task || !listPage(task)) return;
            const text = norm(control.textContent), attr = control.getAttribute('onclick') || control.getAttribute('href') || '';
            if (/visit|view|^go$|start|claim|earn/i.test(text) || /opensite|goShortlink|\/links\/(?:go|pre_verify)|\/ptc\/view|\/surf/.test(attr)) begin(task, control);
        }, true);
        syncCycle();
        nativeInterval(() => {
            syncCycle();
            const task = contextTask();
            if (task && GENERIC_CONFIRM[task]) detectCredit(task);
            pump();
        }, 200);
        return { begin, confirm, pending, detectCredit, completed, terminal, active, status, later, cancel, every, watchPtc, positive };
    })();
    // Suspender callbacks próprios durante a exibição do recibo; não alterar timers do site.
    function setTimeout(callback, delay, ...args) { return FubuPS.later(callback, delay, ...args); }
    function setInterval(callback, delay, ...args) { return FubuPS.every(callback, delay, ...args); }
    function clearTimeout(id) { FubuPS.cancel(id); }


    // CONFIGURAÇÃO — editar aqui, sem campo de URL no painel.
    const CONFIG = {
        email: '',
        password: '',
        redirectUrl: '',
        allowedShortlinks: ['shrinkearn.com','clk.sh','exe.io','cuty.io','fc.lc','shrink.pe','shrinkme.io'], // filtro por nome exato da tabela
        watchdogMs: 120000,
        loginDelayMs: 4000,
        maxLoginAttempts: 2
    };
    const TASKS = [
        {name:'Faucet', path:'/?coin=faucet'},
        {name:'PTC', path:'/?ppc=ads'},
        {name:'Links', path:'/?short=links'}
    ];
    const ITEMS = [...TASKS.map(t => t.name), 'Login', 'Redirecionar'];
    const key = name => 'earnslick_' + name.toLowerCase() + '_enabled';
    // Migrar a preferência antiga uma única vez, mantendo PTC ativo se um dos modos estava ativo.
    if(GM_getValue(key('PTC'),null)===null)GM_setValue(key('PTC'),GM_getValue(key('PTC1'),true)===true||GM_getValue(key('PTC2'),true)===true);
    const enabled = name => GM_getValue(key(name), name !== 'Redirecionar') === true;
    let lastStatus = '', lastActivity = Date.now(), navigating = false;
    let loginScheduled = false, loginSentAt = 0, loginAttempts = 0;
    let navigationGeneration = 0;
    const route = () => {
        const url=new URL(location.href);
        if(url.pathname!=='/' && url.pathname!=='/index.php')return url.pathname;
        if(url.searchParams.get('auth')==='login')return '/?auth=login';
        if(url.searchParams.get('acc')==='dashboard')return '/?acc=dashboard';
        if(url.searchParams.get('coin')==='faucet')return '/?coin=faucet';
        if(url.searchParams.get('ppc')==='ads')return '/?ppc=ads';
        if(url.searchParams.get('frame')==='ads')return '/?frame=ads';
        if(url.searchParams.get('frameless')==='ads')return '/?frameless=ads';
        if(url.searchParams.get('short')==='links')return '/?short=links';
        if(url.search)return url.pathname+url.search;
        return '/';
    };
    const challenge = () => !!document.querySelector('#challenge-form, #cf-challenge-running') || /just a moment|um momento/i.test(document.title);
    const visible = el => !!el?.isConnected && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    function setStatus(text) {
        if (String(text).toLowerCase() === 'ptc concluído') text = FubuPS.terminal('ptc');
        if (String(text).toLowerCase() === 'shortlink concluído') text = FubuPS.terminal('shortlinks');
        if (FubuPS.status(text)) return;
        if (text !== lastStatus) { lastStatus = text; lastActivity = Date.now(); }
        const status = document.getElementById('jc-status');
        if (status && status.textContent !== text) status.textContent = text;
    }
    function buildPanel() {
        if (document.getElementById('jc-container')) return;
        const box = document.createElement('div');
        box.id = 'jc-container';
        box.style.cssText = 'position:fixed;top:155px;right:8px;width:215px;padding:10px;background:#222;color:#fff;border-radius:8px;z-index:2147483647;font:12px Arial,sans-serif;box-shadow:0 0 10px rgba(0,0,0,.7)';
        box.innerHTML = '<h3 style="margin:0 0 8px;font:13px Arial;text-align:center;color:#fff">Script Criado por FuBu</h3><div id="jc-checklist"></div><div id="jc-status" style="color:#9df7a5;border-top:1px solid #555;margin-top:9px;padding-top:8px">Iniciando...</div>';
        for (const name of ITEMS) {
            const label = document.createElement('label');
            label.style.cssText = 'display:block;color:#fff;margin:3px 0;cursor:pointer';
            const cb = document.createElement('input');
            cb.type = 'checkbox'; cb.checked = enabled(name);
            cb.style.cssText = 'position:relative!important;opacity:1!important;appearance:checkbox!important;margin-right:6px';
            cb.addEventListener('change', () => { GM_setValue(key(name), cb.checked); lastActivity = Date.now(); });
            label.append(cb, document.createTextNode(name));
            box.querySelector('#jc-checklist').appendChild(label);
        }
        document.body.appendChild(box);
    }
    function externalUrl() {
        try { const url = new URL(CONFIG.redirectUrl); return /^https?:$/.test(url.protocol) ? url.href : ''; }
        catch (_) { return ''; }
    }
    function nextDestination(after = -1) {
        for (let i = after + 1; i < TASKS.length; i++) if (enabled(TASKS[i].name)) return TASKS[i].path;
        if (enabled('Redirecionar') && externalUrl()) return externalUrl();
        return TASKS.find(t => enabled(t.name))?.path || '';
    }
    function countdown(resolve, text) {
        if (navigating) return;
        navigating = true;
        const generation = ++navigationGeneration;
        let seconds = 5;
        const startRoute = route();
        const tick = () => {
            if (generation !== navigationGeneration) return;
            if (route() !== startRoute) { navigating = false; return; }
            if (challenge()) { lastActivity = Date.now(); setTimeout(tick, 1000); return; }
            const url = resolve();
            if (!url) { navigating = false; setStatus('Nenhuma tarefa marcada ou URL externa válida.'); return; }
            setStatus(text + ' em ' + seconds + 's...');
            if (seconds-- > 0) setTimeout(tick, 1000);
            else location.assign(new URL(url, location.origin).href);
        };
        tick();
    }
    function turnstileSolved(form) {
        // Aguardar o token do widget do formulário de login; preservar os campos de segurança.
        return [...form.querySelectorAll('[name="cf-turnstile-response"], [name="g-recaptcha-response"]')]
            .some(input => String(input.value || '').trim().length > 20);
    }
    function setNativeValue(input, value) {
        if (input.value === value) return;
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
        input.dispatchEvent(new Event('input', {bubbles:true}));
        input.dispatchEvent(new Event('change', {bubbles:true}));
    }
    function loginFlow() {
        if (!enabled('Login')) { setStatus('Login desmarcado — aguardando...'); return; }
        if (loginScheduled) return;
        if (loginSentAt) {
            if (Date.now() - loginSentAt < 20000) { setStatus('Login: aguardando resposta do site...'); return; }
            const error = [...document.querySelectorAll('.alert-danger, .alert-error')].some(visible);
            if (error || loginAttempts >= CONFIG.maxLoginAttempts) {
                setStatus('Login: sem confirmação. Verifique o resultado antes de tentar novamente.'); return;
            }
            loginSentAt = 0;
        }
        const form = document.querySelector('form#form-log');
        const email = form?.querySelector('#luseremail'), password = form?.querySelector('#lpassword');
        const button = form?.querySelector('button#login');
        if (!form || !email || !password || !button) { setStatus('Login: aguardando formulário e scripts do site...'); return; }
        setNativeValue(email, CONFIG.email); setNativeValue(password, CONFIG.password);
        if (!turnstileSolved(form)) { setStatus('Login: aguardando Cloudflare Turnstile...'); return; }
        if (!visible(button) || button.disabled || !/sign in/i.test(button.textContent || '')) return;
        loginScheduled = true;
        setStatus('Login: Cloudflare Turnstile resolvido. Login em 4s...');
        setTimeout(() => {
            loginScheduled = false;
            if (route() !== '/?auth=login' || !enabled('Login') || challenge() || !form.isConnected ||
                !visible(button) || button.disabled || !turnstileSolved(form)) return;
            if (email.value !== CONFIG.email || password.value !== CONFIG.password || !form.checkValidity()) return;
            if (!form.querySelector('[name="_jc"]')?.value || !form.querySelector('[name="_dfp"]')?.value || !form.querySelector('[name="csrf_token"]')?.value) { setStatus('Login: aguardando campos de segurança do site...'); return; }
            loginAttempts++; loginSentAt = Date.now();
            setStatus('Login: enviando Log In...');
            button.click(); // Preserva validação, CSRF e handlers nativos.
        }, CONFIG.loginDelayMs);
    }
    const FAUCET_PENDING='earnslick_faucet_pending';
    let faucetScheduled=false, faucetOpening=false, faucetStarted=false, faucetSubmitting=false, faucetFinished=false;
    let adTab=null, startSentAt=0, openHook=null, nativeOpen=null;
    const faucetRoute=()=>['faucet','play'].includes(new URL(location.href).searchParams.get('coin'));
    function faucetMessages(){
        const root=document.getElementById('global');
        return root?[...root.querySelectorAll('.alert-success,.alert,.swal2-popup,[role="alert"],.fc-state-ok')]
            .filter(visible).map(el=>(el.textContent||'').replace(/\s+/g,' ').trim()):[];
    }
    function pendingFaucet(){
        try{const p=JSON.parse(sessionStorage.getItem(FAUCET_PENDING)||'null');return p&&p.at<=Date.now()&&Date.now()-p.at<300000?p:null;}catch(_){return null;}
    }
    function confirmFaucet(){
        if(faucetFinished||!faucetRoute()||challenge())return false;
        const p=pendingFaucet();
        // O site pode concluir automaticamente sem passar pelo envio registrado pelo script.
        const explicitSuccess=new URL(location.href).searchParams.get('coin')==='play'&&
            [...document.querySelectorAll('#global .fc-state-ok')].some(el=>visible(el)&&
                /^Claim successful!$/i.test((el.querySelector('strong')?.textContent||'').trim())&&
                /^You have earned\s+\d[\d.,]*\s+(?:Coins?|ESP)[.!]?$/i.test((el.querySelector('small')?.textContent||'').trim()));
        const success=explicitSuccess||!!p&&faucetMessages().some(text=>!(p.baseline||[]).includes(text)&&!/error|invalid|failed|referral|invite/i.test(text)&&
            /(?:\d[\d.,]*\s*(?:coins?|ESP)\b.*(?:added|credited|received)|(?:received|earned|credited|won).*\d[\d.,]*\s*(?:coins?|ESP)\b)/i.test(text));
        if(!success)return false;
        sessionStorage.removeItem(FAUCET_PENDING);faucetFinished=true;
        setStatus('Faucet Concluído');
        setTimeout(()=>countdown(()=>nextDestination(0),'Faucet concluída. Próxima tarefa'),5000);
        return true;
    }
    function faucetCaptchaReady(form){
        if(!form)return false;
        const captcha=form.querySelector('.cf-turnstile,[name="cf-turnstile-response"],[name="g-recaptcha-response"],iframe[src*="challenges.cloudflare.com"]');
        return !captcha || turnstileSolved(form);
    }
    function timerFinished(){
        return /-\s*Please Verify\s*$/i.test(document.title)||/please verify claim/i.test(document.getElementById('adfoc')?.textContent||'');
    }
    function restoreFaucetHook(){
        if(openHook&&unsafeWindow.open===openHook)unsafeWindow.open=nativeOpen;
        openHook=null;
    }
    function openFaucetAd(button){
        const onclick=button.getAttribute('onclick')||'';
        const match=/fnDR\(\s*(['"])(.*?)\1\s*,/.exec(onclick);
        let expected;
        try{expected=match&&new URL(match[2],location.href);}catch(_){}
        if(!expected||!/^https?:$/.test(expected.protocol)){setStatus('Faucet: não foi possível identificar a URL do Start.');return false;}
        nativeOpen=unsafeWindow.open;
        openHook=function(url){
            let target;try{target=new URL(String(url),location.href);}catch(_){}
            if(target?.href!==expected.href)return nativeOpen.apply(this,arguments);
            adTab=GM_openInTab(target.href,{active:true,insert:true,setParent:true});
            restoreFaucetHook();
            return {get closed(){return !!adTab?.closed;},close(){adTab?.close();},focus(){}};
        };
        unsafeWindow.open=openHook;
        try{button.click();}catch(error){restoreFaucetHook();setStatus('Faucet: erro ao iniciar anúncio.');return false;}
        setTimeout(restoreFaucetHook,10000);
        return !!adTab;
    }
    function faucetDailyLimitReached(){
        if(!faucetRoute())return false;
        // O aviso pode estar fora de #global. Ler o alerta realmente visível, sem depender do contêiner antigo.
        const alerts=document.querySelectorAll('.alert,[role="alert"],.swal2-popup,.toast-body');
        return [...alerts].some(el=>{
            if(!visible(el)||el.closest('#jc-container'))return false;
            const rendered=String(el.innerText||'').replace(/[\u200B-\u200D\uFEFF]/g,'').replace(/\s+/g,' ').trim();
            return /\byour daily claim limit has been exceeded\b/i.test(rendered)||
                /\bthe daily claim limit for this ip has been reached\b/i.test(rendered);
        });
    }
    function faucetLimitDestination(){
        for(let i=1;i<TASKS.length;i++)if(enabled(TASKS[i].name))return TASKS[i].path;
        return enabled('Redirecionar')?externalUrl():'';
    }
    function handleFaucetLimit(){
        if(faucetFinished||challenge()||!enabled('Faucet')||!faucetDailyLimitReached())return false;
        navigationGeneration++;navigating=false;faucetFinished=true;faucetScheduled=false;
        sessionStorage.removeItem(FAUCET_PENDING);
        restoreFaucetHook();
        if(adTab&&!adTab.closed)adTab.close();
        setStatus('Faucet Indisponivel');
        setTimeout(()=>{
            if(!faucetRoute())return;
            if(faucetLimitDestination())countdown(faucetLimitDestination,'Faucet indisponível. Próxima tarefa');
        },5500);
        return true;
    }
    function faucetCooldown(){
        const activeRing = [...document.querySelectorAll('.fc .fc-ring')].some(ring => {
            const label = ring.querySelector('.fc-ring-label');
            if (!visible(ring) || !visible(label) || !/^next claim in\s*:?$/i.test(label.textContent.trim())) return false;
            const digits = [...ring.querySelectorAll('.fc-digits .fc-g b')].map(el => el.textContent.trim());
            return digits.length === 3 && digits.every(value => /^\d+$/.test(value)) &&
                digits.some(value => Number(value) > 0);
        });
        if (activeRing) return true;
        const root=document.getElementById('global');if(!root)return false;
        return [...root.querySelectorAll('.alert,[id*="countdown"],[id*="cooldown"]')].some(el=>{
            if(!visible(el))return false;
            const text=(el.textContent||'').trim();
            if(/next claim|claim again|come back|daily limit|limit.*reached/i.test(text))return true;
            const clock=/^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(text);
            return clock&&Number(clock[1]||0)+Number(clock[2])+Number(clock[3])>0;
        });
    }
    function faucetFlow(){
        if(faucetFinished||confirmFaucet()||handleFaucetLimit())return;
        if(!enabled('Faucet')){setStatus('Faucet desmarcado — aguardando...');return;}
        if(faucetCooldown()){sessionStorage.removeItem(FAUCET_PENDING);countdown(()=>nextDestination(0),'Faucet em cooldown. Próxima tarefa');return;}
        if(pendingFaucet()){setStatus('Faucet: aguardando confirmação real do crédito...');return;}
        if(faucetScheduled)return;
        const verify=document.querySelector('#form-claim #cmv');
        if(faucetStarted||timerFinished()){
            if(!timerFinished()){setStatus('Faucet: aguardando contador nativo — '+document.title);return;}
            if(adTab&&!adTab.closed)adTab.close();
            if(adTab&&!adTab.closed){setStatus('Faucet: aguardando fechamento da aba do anúncio...');return;}
            if(!adTab&&faucetStarted){setStatus('Faucet: anúncio não capturado. Feche apenas a aba do anúncio.');}
            const form=document.getElementById('form-claim');
            if(!form||!visible(verify)){setStatus('Faucet: aguardando formulário Please Verify...');return;}
            if(!faucetCaptchaReady(form)){setStatus('Faucet: aguardando Cloudflare...');return;}
            if(document.getElementById('vid')?.value!=='av'||verify.disabled){setStatus('Faucet: aguardando validação nativa da visualização...');return;}
            faucetScheduled=true;setStatus('Faucet: Please Verify em 4s...');
            setTimeout(()=>{
                faucetScheduled=false;
                if(handleFaucetLimit()||faucetFinished)return;
                const current=document.getElementById('form-claim'),button=document.querySelector('#form-claim #cmv');
                if(!faucetRoute()||!enabled('Faucet')||challenge()||navigating||!timerFinished()||!current||!visible(button)||button.disabled||document.getElementById('vid')?.value!=='av'||!faucetCaptchaReady(current))return;
                if(!current.querySelector('[name="csrf_token"]')?.value||!current.querySelector('[name="_jc"]')?.value)return;
                sessionStorage.setItem(FAUCET_PENDING,JSON.stringify({at:Date.now(),baseline:faucetMessages()}));
                faucetSubmitting=true;button.click();setStatus('Faucet: verificação enviada. Aguardando crédito...');
            },4000);return;
        }
        const start=document.getElementById('rm');
        if(visible(start)&&!start.disabled&&!faucetStarted){
            faucetScheduled=true;setStatus('Faucet: Start em 4s...');
            setTimeout(()=>{
                faucetScheduled=false;
                if(handleFaucetLimit()||faucetFinished)return;
                if(!faucetRoute()||!enabled('Faucet')||challenge()||!visible(start)||start.disabled||navigating)return;
                faucetStarted=openFaucetAd(start);startSentAt=Date.now();
                setStatus(faucetStarted?'Faucet: anúncio aberto. Aguardando contador...':'Faucet: Start não abriu uma aba controlada. Confira a página.');
            },4000);return;
        }
        const claim=document.getElementById('cmopn');
        if(visible(claim)&&!claim.disabled&&!faucetOpening){
            faucetScheduled=true;setStatus('Faucet: Claim em 4s...');
            setTimeout(()=>{
                faucetScheduled=false;
                if(handleFaucetLimit()||faucetFinished)return;
                if(!faucetRoute()||!enabled('Faucet')||challenge()||navigating||!visible(claim)||claim.disabled)return;
                faucetOpening=true;claim.click();setStatus('Faucet: abrindo etapa Start...');
            },4000);return;
        }
        setStatus('Faucet: aguardando Claim ou etapa Start...');
    }

    function ptcCallArgs(code,call) {
        const start=code.indexOf(call+'(');if(start<0)return [];
        let rest=code.slice(start+call.length+1),args=[];
        while(args.length<8){
            const m=/^\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\d+)\s*([,)])/.exec(rest);
            if(!m)return [];
            const token=m[1];
            try{args.push(token[0]==='"'?JSON.parse(token):token[0]==="'"?token.slice(1,-1).replace(/\\(.)/g,'$1'):token);}catch(_){return [];}
            if(m[2]===')')return args;
            rest=rest.slice(m[0].length);
        }
        return [];
    }
    function ptcTab(mode) {
        return [...document.querySelectorAll('.fa-tab[onclick]')].find(tab=>ptcCallArgs(tab.getAttribute('onclick')||'','ptcSetFilter')[0]===mode);
    }
    function ptcListMode(mode) {
        if(route()!=='/?ppc=ads')return false;
        const tab=ptcTab(mode);
        return !!tab&&(tab.classList.contains('active')||tab.getAttribute('aria-selected')==='true');
    }
    let ptcSwitching=false;
    function selectPtcMode(mode) {
        if(ptcSwitching||challenge()||!enabled('PTC'))return;
        const tab=ptcTab(mode);
        if(!tab){setStatus('PTC: aguardando aba '+mode+'...');return;}
        if(ptcListMode(mode))return;
        ptcSwitching=true;tab.click();
        // Native handler reloads the page and sets ptc_filter / ptc_page cookies.
        setTimeout(()=>{ptcSwitching=false;},4000);
    }
    let ptcEmptyMode='',ptcEmptySince=0;
    function ptcListReady(mode) {
        if(!ptcListMode(mode)||document.readyState!=='complete'||!document.querySelector('.fa-list,.fa-grid'))return false;
        const controls=[...document.querySelectorAll('.fa-card.is-open .fa-action button:not([disabled])')]
            .filter(el=>visible(el)&&!el.classList.contains('btc-open'));
        if(controls.length){setStatus('PTC: há anúncios cujo botão não foi reconhecido. Aguardando.');return false;}
        if(ptcEmptyMode!==mode){ptcEmptyMode=mode;ptcEmptySince=Date.now();}
        return Date.now()-ptcEmptySince>=2000;
    }
    function ppcFlow() {
        if(!enabled('PTC')){setStatus('PTC desmarcado — aguardando...');return;}
        let state;try{state=JSON.parse(sessionStorage.getItem('earnslick_ppc_stage')||'null');}catch(_){}
        const valid=state&&state.owner===String(window.name||'')&&state.at<=Date.now()&&Date.now()-state.at<7200000;
        const mode=valid&&state.mode==='window'?'window':'frame';
        if(!ptcListMode(mode)){setStatus('PTC: selecionando '+(mode==='frame'?'Frame Ads':'Window Ads')+'...');selectPtcMode(mode);return;}
        if(mode==='frame')ptc1ListFlow();else ptc2Flow();
    }
    const PTC1_PENDING='earnslick_ptc1_pending', PTC1_DONE='earnslick_ptc1_done';
    const PTC_PAGE=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    const ptcJobKey=vad=>'earnslick_ptc1_job_'+vad;
    const ptcReceiptKey=job=>'earnslick_ptc1_receipt_'+job;
    let ptc1Scheduled=false,ptc1Opening=false,ptc1Tab=null,ptc1Finished=false,ptc1Refreshing=false;
    let ptcVerifyScheduled=false,ptcVerifyClicked=false,ptcValidated=false;
    function readPtcJob(){
        try{const job=JSON.parse(sessionStorage.getItem(PTC1_PENDING)||'null');return job&&job.at<=Date.now()&&Date.now()-job.at<1800000?job:null;}catch(_){return null;}
    }
    function modernPtcVisited(doc,job) {
        if(!job.title)return false;
        const title=String(job.title).replace(/\s+/g,' ').trim();
        const cards=[...doc.querySelectorAll('.fa-card')].filter(card=>
            (card.querySelector('.fa-ad-title')?.textContent||'').replace(/\s+/g,' ').trim()===title &&
            !card.querySelector('.btc-open,[data-url*="bitcotasks.com"]'));
        if(cards.length!==1)return false;
        const card=cards[0];
        return card.classList.contains('is-done') &&
            [...card.querySelectorAll('.fa-action button,.fa-action a,.fa-action span')].some(el=>/^visited$/i.test((el.textContent||'').trim()));
    }
    let ptc1Checking=false,ptc1LastCheck=0;
    async function checkPendingPtcList() {
        if(!ptcListMode('frame')||challenge()||ptc1Checking||Date.now()-ptc1LastCheck<2500)return;
        const job=readPtcJob();
        if(!job||!job.title||ptc1Refreshing)return;
        if(modernPtcVisited(document,job)){consumePtcReceipt();return;}
        ptc1Checking=true;ptc1LastCheck=Date.now();
        try {
            const response=await fetch(new URL('/?ppc=ads',location.origin).href,{credentials:'same-origin',cache:'no-store'});
            if(!response.ok||new URL(response.url).origin!==location.origin)return;
            const doc=new DOMParser().parseFromString(await response.text(),'text/html');
            const current=readPtcJob();
            if(!current||current.id!==job.id||current.vad!==job.vad||!modernPtcVisited(doc,job))return;
            GM_setValue(ptcReceiptKey(job.id),{id:job.id,vad:job.vad,at:Date.now()});
            consumePtcReceipt();
        } catch(_) {} finally {ptc1Checking=false;}
    }
    function consumePtcReceipt(){
        const job=readPtcJob();if(!job)return false;
        const receipt=GM_getValue(ptcReceiptKey(job.id),null);
        const explicit=receipt&&receipt.id===job.id&&receipt.vad===job.vad&&Number(receipt.at)>=job.at;
        const matching=[...document.querySelectorAll('a.cblk[onclick]')].filter(button=>{
            const attr=button.getAttribute('onclick')||'';
            return attr.includes(job.vad)||job.title&&(button.textContent||'').replace(/\s+/g,' ').trim()===job.title;
        });
        const completedCard=matching.length===1&&!!matching[0].closest('.sr_ad_btn_dis')||modernPtcVisited(document,job);
        if(!explicit&&!completedCard)return false;
        if(ptc1Tab&&!ptc1Tab.closed){try{ptc1Tab.close();}catch(_){}}
        FubuPS.confirm('ptc', 'frame:' + job.id);
        sessionStorage.setItem(PTC1_DONE,'1');sessionStorage.removeItem(PTC1_PENDING);
        GM_deleteValue(ptcReceiptKey(job.id));GM_deleteValue(ptcJobKey(job.vad));
        ptc1Opening=false;
        if(job.page===PTC_PAGE){
            ptc1Refreshing=true;
            setStatus('PTC • Frame: anúncio validado. Atualizando a lista em 5s...');
            setTimeout(function refresh(){
                if(!ptcListMode('frame'))return;
                if(challenge()){setTimeout(refresh,1000);return;}
                location.reload();
            },5000);
        }else setStatus('PTC • Frame: crédito confirmado. Continuando a lista atualizada...');
        return true;
    }
    function hideThirdPartyPtc1() {
        document.querySelectorAll('.btc-open,[data-url*="bitcotasks.com"],a[href*="bitcotasks.com"]').forEach(button=>{
            const card=button.closest('.fa-card')||button.closest('.card');
            if(card)card.style.setProperty('display','none','important');
        });
    }
    function ptc1Candidates() {
        hideThirdPartyPtc1();
        return [...document.querySelectorAll('.sr_ad_btn a.cblk[onclick],.fa-card .fa-action button.fa-btn[onclick]')]
            .filter(button=>visible(button)&&!button.disabled&&!button.classList.contains('btc-open')&&
                !button.closest('.sr_ad_btn_dis,.fa-card.is-viewed,.fa-card.is-disabled,.fa-card.is-done'))
            .map(button=>{
                const args=ptcCallArgs(button.getAttribute('onclick')||'','window.open');
                let url;try{url=args.length&&new URL(args[0],location.href);}catch(_){}
                if(url&&url.protocol==='http:'&&url.hostname==='earnslick.com')url.protocol='https:';
                return {button,url};
            }).filter(item=>item.url&&item.url.origin==='https://earnslick.com'&&
                (item.url.searchParams.get('ppc')==='view'||item.url.searchParams.get('frame')==='view')&&!!item.url.searchParams.get('vad'));
    }
    function ptc1ListFlow(){
        if(ptc1Finished||ptc1Refreshing)return;
        consumePtcReceipt();
        if(ptc1Refreshing)return;
        if(!enabled('PTC')){setStatus('PTC desmarcado — aguardando...');return;}
        if(ptc1Scheduled)return;
        const previous=readPtcJob();
        if(previous){
            checkPendingPtcList();
            const listReady=!!document.querySelector('.card-title-ad-text,.fa-card,.fa-grid');
            // Migrar pendência antiga sem identificação do título, apenas após voltar à lista.
            if(previous.page!==PTC_PAGE&&!previous.title&&listReady){
                sessionStorage.removeItem(PTC1_PENDING);GM_deleteValue(ptcJobKey(previous.vad));
                ptc1Opening=false;setStatus('PTC • Frame: pendência antiga liberada. Reavaliando disponíveis...');
            }else{
                setStatus('PTC • Frame: aguardando validação do anúncio aberto...');return;
            }
        }
        ptc1Opening=false;
        const candidates=ptc1Candidates();
        if(!candidates.length){
            if(!ptcListReady('frame')){setStatus('PTC • Frame: aguardando lista Frame Ads...');return;}
            sessionStorage.setItem('earnslick_ppc_stage',JSON.stringify({mode:'window',owner:String(window.name||''),at:Date.now()}));
            setStatus('PTC: Frame Ads encerrado. Mudando para Window Ads...');
            selectPtcMode('window');return;
        }
        ptc1Scheduled=true;setStatus('PTC • Frame: abrindo Frame Ad disponível em 4s...');
        setTimeout(()=>{
            ptc1Scheduled=false;
            const{button,url}=candidates[0];
            if(!ptcListMode('frame')||challenge()||!enabled('PTC')||!visible(button)||button.closest('.sr_ad_btn_dis')||readPtcJob())return;
            const job={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),vad:url.searchParams.get('vad'),title:(button.closest('.fa-card')?.querySelector('.fa-ad-title')?.textContent||button.textContent||'').replace(/\s+/g,' ').trim(),at:Date.now(),page:PTC_PAGE};
            sessionStorage.setItem(PTC1_PENDING,JSON.stringify(job));GM_setValue(ptcJobKey(job.vad),job);
            try{ptc1Tab=GM_openInTab(url.href,{active:true,insert:true,setParent:true});ptc1Opening=true;}
            catch(error){sessionStorage.removeItem(PTC1_PENDING);GM_deleteValue(ptcJobKey(job.vad));setStatus('PTC • Frame: falha ao abrir anúncio.');return;}
            setStatus('PTC • Frame: anúncio aberto. Aguardando contador e verificação...');
        },4000);
    }
    function confirmedPtcView(){
        // Ler apenas a resposta visível inserida pelo servidor, nunca texto de scripts.
        const receipt=document.querySelector('#ptcad .vtxt');
        return !!receipt&&/^Advertisement validated!$/i.test((receipt.textContent||'').trim());
    }
    function publishPtcViewReceipt(){
        if(ptcValidated||challenge()||!confirmedPtcView())return false;
        const vad=new URL(location.href).searchParams.get('vad');
        const job=vad&&GM_getValue(ptcJobKey(vad),null);
        if(!job||job.vad!==vad||job.at>Date.now()||Date.now()-job.at>1800000)return false;
        ptcValidated=true;
        GM_setValue(ptcReceiptKey(job.id),{id:job.id,vad,at:Date.now()});
        setStatus('PTC • Frame: anúncio validado. Fechando esta aba...');
        // Fecha apenas a aba view vinculada ao anúncio que este script abriu.
        window.close();
        setTimeout(()=>{if(!window.closed)window.close();},250);
        return true;
    }
    function ptc1ViewFlow(){
        // Window Ads também podem abrir ppc=view: só operar a verificação Frame de um job vinculado.
        if(new URL(location.href).searchParams.get('ppc')==='view'){
            const vad=new URL(location.href).searchParams.get('vad');
            if(!vad||!GM_getValue(ptcJobKey(vad),null)){setStatus('PTC: aba de anúncio. Aguardando execução nativa na lista.');return;}
        }
        if(ptcValidated||publishPtcViewReceipt())return;
        if(!enabled('PTC')){setStatus('PTC desmarcado — aguardando...');return;}
        const button=document.querySelector('button#vfy');
        if(!visible(button)||button.disabled||!/please click to verify/i.test(button.textContent||'')){
            setStatus('PTC • Frame: aguardando contador nativo — '+document.title);return;
        }
        const modal=document.getElementById('ptcvModal');
        if(visible(modal)&&modal.classList.contains('show')){
            setStatus('PTC • Frame: aguardando verificação e confirmação do servidor...');return;
        }
        if(ptcVerifyScheduled||ptcVerifyClicked)return;
        ptcVerifyScheduled=true;setStatus('PTC • Frame: Please click to verify em 1s...');
        setTimeout(()=>{
            ptcVerifyScheduled=false;
            if(challenge()||!enabled('PTC')||!visible(button)||button.disabled||ptcValidated)return;
            ptcVerifyClicked=true;button.click();
            setStatus('PTC • Frame: verificação aberta. Aguardando resultado...');
        },1000);
    }

    const PTC2_PENDING='earnslick_ptc2_pending',PTC2_DONE='earnslick_ptc2_done';
    let ptc2Tab=null,ptc2Scheduled=false,ptc2Ending=false,ptc2FinishedTimer=false,ptc2Refreshing=false;
    let ptc2Hook=null,ptc2NativeOpen=null,ptc2ClosedAt=0;
    function readPtc2Job(){
        try{const p=JSON.parse(sessionStorage.getItem(PTC2_PENDING)||'null');return p&&p.at<=Date.now()&&Date.now()-p.at<1800000?p:null;}catch(_){return null;}
    }
    function ptc2Candidates(){
        return [...document.querySelectorAll('.sr_ad_btn.srfbtn a[onclick*="fncSurf"],.fa-card .fa-action button.fa-btn[onclick*="fncSurf"]')].map(button=>{
            const args=ptcCallArgs(button.getAttribute('onclick')||'','fncSurf');
            if((args.length!==4&&args.length!==5)||!/^\d+$/.test(args[1])||!/^\d+$/.test(args[3]))return null;
            if(args.length===5&&!/^[01]$/.test(args[4]))return null;
            const field=document.getElementById('vid_'+args[1]);
            let url;try{url=new URL(args[0],location.href);}catch(_){return null;}
            if(url.hostname!=='earnslick.com'||!['view'].includes(url.searchParams.get('ppc')||url.searchParams.get('frameless'))||!/^https?:$/.test(url.protocol))return null;
            return {button,url,id:args[1],vad:args[2],state:field?.value||''};
        }).filter(item=>item&&visible(item.button)&&!item.button.disabled&&!item.button.closest('.sr_ad_btn_dis,.fa-card.is-done')&&!['VALID','OVALID'].includes(item.state));
    }
    function restorePtc2Hook(){
        if(ptc2Hook&&unsafeWindow.open===ptc2Hook)unsafeWindow.open=ptc2NativeOpen;
        ptc2Hook=null;
    }
    function startPtc2(item){
        ptc2Tab=null;ptc2ClosedAt=0;
        const job={at:Date.now(),page:PTC_PAGE,id:item.id,vad:item.vad};
        sessionStorage.setItem(PTC2_PENDING,JSON.stringify(job));
        ptc2NativeOpen=unsafeWindow.open;
        ptc2Hook=function(url){
            let target;try{target=new URL(String(url),location.href);}catch(_){}
            if(target?.href!==item.url.href)return ptc2NativeOpen.apply(this,arguments);
            ptc2Tab=GM_openInTab(target.href,{active:true,insert:true,setParent:true});
            restorePtc2Hook();
            return {get closed(){return !!ptc2Tab?.closed;},close(){ptc2Tab?.close();},focus(){},blur(){}};
        };
        unsafeWindow.open=ptc2Hook;
        try{item.button.click();}catch(error){restorePtc2Hook();sessionStorage.removeItem(PTC2_PENDING);setStatus('PTC • Window: erro ao abrir anúncio.');return;}
        setTimeout(restorePtc2Hook,10000);
        if(!ptc2Tab){sessionStorage.removeItem(PTC2_PENDING);setStatus('PTC • Window: não foi possível capturar a aba do anúncio.');}
    }
    function closeFinishedPtc2Tab() {
        if(!ptcListMode('window')||challenge())return false;
        const job=readPtc2Job();
        if(!job)return false;
        if(/- Please Wait\.\.\. Do not close the window!|Ad time finished! Come back to this tab/i.test(document.title)||ptc2Credit(job))ptc2FinishedTimer=true;
        if(!ptc2FinishedTimer)return false;
        // Fecha somente o handle do anúncio desta tentativa; não anuncia crédito pelo timer.
        if(ptc2Tab&&!ptc2Tab.closed){try{ptc2Tab.close();}catch(_){return false;}}
        restorePtc2Hook();
        return true;
    }
    function ptc2Credit(job){
        // VALID é o estado nativo de um anúncio creditado, vinculado ao ID da tentativa.
        if(document.getElementById('vid_'+job.id)?.value==='VALID')return true;
        const info=document.querySelector('.adinfo_'+job.id);
        const text=(info?.textContent||'').replace(/\s+/g,' ').trim();
        return visible(info)&&!/invalid|failed|error|already viewed/i.test(text)&&
            /advertisement validated|(?:\d[\d.,]*\s*coins?.*(?:credited|added|received)|(?:earned|received|credited).*\d[\d.,]*\s*coins?)/i.test(text);
    }
    function finishPtc2(){
        if(ptc2Ending)return;ptc2Ending=true;
        const done=sessionStorage.getItem(PTC1_DONE)==='1'||sessionStorage.getItem(PTC2_DONE)==='1';
        setStatus(done?'PTC Concluído':'Nenhum PTC disponível');
        setTimeout(()=>{
            sessionStorage.removeItem(PTC1_DONE);sessionStorage.removeItem(PTC2_DONE);
            sessionStorage.removeItem('earnslick_ppc_stage');
            countdown(()=>nextDestination(1),'PTCs encerrados. Próxima tarefa');
        },5000);
    }
    function recoverClosedPtc2(job){
        if(ptc2Refreshing)return;
        ptc2Refreshing=true;restorePtc2Hook();
        setStatus('PTC • Window: aba fechada antes da confirmação. Atualizando para tentar novamente em 4s...');
        setTimeout(function recover(){
            if(!ptcListMode('window'))return;
            if(challenge()){setTimeout(recover,1000);return;}
            const current=readPtc2Job();
            if(!current||current.id!==job.id||current.at!==job.at||current.page!==job.page){ptc2Refreshing=false;return;}
            // Crédito atrasado continua sendo válido; fechar a aba, sozinho, não comprova conclusão.
            if(ptc2Credit(current)){FubuPS.confirm('ptc','frameless:'+current.id+':'+current.at);sessionStorage.setItem(PTC2_DONE,'1');}
            sessionStorage.removeItem(PTC2_PENDING);
            ptc2Tab=null;ptc2ClosedAt=0;ptc2FinishedTimer=false;ptc2Scheduled=false;
            location.reload();
        },4000);
    }
    function ptc2Flow(){
        if(ptc2Ending||ptc2Refreshing)return;
        const job=readPtc2Job();
        if(job){
            closeFinishedPtc2Tab();
            if(ptc2Credit(job)){
                FubuPS.confirm('ptc','frameless:'+job.id+':'+job.at);
                sessionStorage.setItem(PTC2_DONE,'1');sessionStorage.removeItem(PTC2_PENDING);
                if(ptc2Tab&&!ptc2Tab.closed)ptc2Tab.close();
                ptc2Tab=null;restorePtc2Hook();
                if(job.page===PTC_PAGE){
                    ptc2Refreshing=true;setStatus('PTC • Window: crédito confirmado. Atualizando em 5s...');
                    setTimeout(function refresh(){if(!ptcListMode('window'))return;if(challenge()){setTimeout(refresh,1000);return;}location.reload();},5000);
                    return;
                }
                ptc2FinishedTimer=false;
            }else{
                if(/- Please Wait\.\.\. Do not close the window!|Ad time finished! Come back to this tab/i.test(document.title))ptc2FinishedTimer=true;
                const closedEarly=ptc2Tab?.closed===true&&!ptc2FinishedTimer;
                // Depois de recarregar, o handle GM pode não existir mais. Recuperar somente com título normal e sem CAPTCHA visível.
                const orphaned=job.page!==PTC_PAGE&&!ptc2Tab&&!ptc2FinishedTimer&&ptcListMode('window')&&
                    ![...document.querySelectorAll('.cf-turnstile,.h-captcha,.g-recaptcha,iframe[src*="challenges.cloudflare.com"]')].some(visible);
                if(closedEarly||orphaned){
                    if(!ptc2ClosedAt)ptc2ClosedAt=Date.now();
                    if(Date.now()-ptc2ClosedAt>=1500){recoverClosedPtc2(job);return;}
                    setStatus('PTC • Window: aba do anúncio fechada. Conferindo se houve crédito...');return;
                }
                ptc2ClosedAt=0;
                if(ptc2FinishedTimer){
                    if(ptc2Tab&&!ptc2Tab.closed)ptc2Tab.close();
                    restorePtc2Hook();
                    setStatus('PTC • Window: timer concluído. Aguardando Cloudflare e crédito automático...');
                }else setStatus('PTC • Window: aguardando contador nativo — '+document.title);
                return;
            }
        }
        if(!enabled('PTC')){setStatus('PTC desmarcado — aguardando...');return;}
        if(ptc2Scheduled)return;
        const candidates=ptc2Candidates();
        if(!candidates.length){
            if(!ptcListReady('window')){setStatus('PTC • Window: aguardando lista Frameless Ads...');return;}
            finishPtc2();return;
        }
        ptc2Scheduled=true;setStatus('PTC • Window: abrindo anúncio em 4s...');
        setTimeout(()=>{
            ptc2Scheduled=false;
            const next=ptc2Candidates().find(item=>item.id===candidates[0].id);
            if(!ptcListMode('window')||!enabled('PTC')||challenge()||navigating||!next||readPtc2Job())return;
            ptc2FinishedTimer=false;startPtc2(next);
        },4000);
    }

    const SL_PENDING='earnslick_sl_pending',SL_DONE='earnslick_sl_done';
    let slScheduled=false,slEnding=false,slReturnScheduled=false,slRetryAt=0;
    function shortlinkJob(){
        try{const p=JSON.parse(sessionStorage.getItem(SL_PENDING)||'null');return p&&p.at<=Date.now()&&Date.now()-p.at<1800000?p:null;}catch(_){return null;}
    }
    function shortlinkMessages(){
        return [...document.querySelectorAll('#global .alert,.alert-success,.swal2-popup,[role="alert"]')]
            .filter(el=>visible(el)&&!el.closest('#jc-container')).map(el=>(el.textContent||'').replace(/\s+/g,' ').trim());
    }
    function shortlinkCredit(p){
        return shortlinkMessages().some(text=>!(p.baseline||[]).includes(text)&&!/invalid|error|failed|referral|invite/i.test(text)&&
            /(?:\d[\d.,]*\s*coins?.*(?:credited|added|received)|(?:earned|received|credited).*\d[\d.,]*\s*coins?)/i.test(text));
    }
    function shortlinkTable(doc){
        for(const table of doc.querySelectorAll('table')){
            const headings=[...(table.tHead?.rows[0]?.cells||[])].map(cell=>cell.textContent.trim().toLowerCase());
            const nameColumn=headings.indexOf('name');
            const viewsColumn=headings.indexOf('views completed');
            const actionColumn=headings.indexOf('action');
            if(table.tBodies.length&&nameColumn>=0&&viewsColumn>=0&&actionColumn>=0){
                return {table,nameColumn,viewsColumn,actionColumn};
            }
        }
        return null;
    }
    function shortlinkRows(doc=document){
        const list=shortlinkTable(doc);
        if(!list)return [];
        const {table,nameColumn,viewsColumn,actionColumn}=list;
        return [...table.tBodies].flatMap(body=>[...body.rows]).filter(row=>row.cells.length>Math.max(nameColumn,viewsColumn,actionColumn)).map(row=>{
            const name=(row.cells[nameColumn]?.textContent||'').trim().toLowerCase().replace(/^www\./,'');
            const count=/(\d+)\s*\/\s*(\d+)/.exec(row.cells[viewsColumn]?.textContent||'');
            const button=row.cells[actionColumn]?.querySelector('a[href]');
            let url;try{url=button&&new URL(button.getAttribute('href'),location.href);}catch(_){}
            const sid=url?.searchParams.get('short')==='gen'&&url.origin==='https://earnslick.com'?url.searchParams.get('sid'):null;
            return{row,name,button,url,sid,completed:count?Number(count[1]):null,total:count?Number(count[2]):null,
                allowed:CONFIG.allowedShortlinks.some(value=>value.toLowerCase()===name)};
        });
    }
    let slMissingKey='',slMissingSince=0,slMissingChecking=false,slMissingLastCheck=0;
    function resetMissingShortlink(){slMissingKey='';slMissingSince=0;}
    async function checkMissingShortlink(p){
        if(p.page===PTC_PAGE||route()!=='/?short=links'||challenge()||document.readyState!=='complete'||
            !shortlinkTable(document)||p.owner!==undefined&&p.owner!==String(window.name||'')){
            resetMissingShortlink();return;
        }
        const key=p.sid+':'+p.at;
        if(slMissingKey!==key){slMissingKey=key;slMissingSince=Date.now();}
        if(Date.now()-slMissingSince<3000||slMissingChecking||Date.now()-slMissingLastCheck<10000)return;
        slMissingChecking=true;slMissingLastCheck=Date.now();
        try{
            // Verificar a lista nativa novamente, sem depender da tabela filtrada no painel.
            const response=await fetch(new URL('/?short=links',location.origin).href,{credentials:'same-origin',cache:'no-store'});
            if(!response.ok)return;
            const responseUrl=new URL(response.url);
            if(responseUrl.origin!==location.origin||responseUrl.searchParams.get('short')!=='links')return;
            const doc=new DOMParser().parseFromString(await response.text(),'text/html');
            if(!shortlinkTable(doc)||doc.querySelector('#challenge-form,#cf-challenge-running')||
                /just a moment|um momento/i.test(doc.title))return;
            const present=shortlinkRows(doc).some(item=>item.sid===p.sid||item.name===p.name);
            const current=shortlinkJob();
            if(present||!current||current.sid!==p.sid||current.at!==p.at||route()!=='/?short=links'||challenge())return;
            if(shortlinkRows().some(item=>item.sid===p.sid||item.name===p.name)){resetMissingShortlink();return;}
            FubuPS.confirm('shortlinks',p.sid+':'+p.at);
            sessionStorage.setItem(SL_DONE,'1');sessionStorage.removeItem(SL_PENDING);resetMissingShortlink();
            setStatus('Links: item concluído removido da lista. Continuando os permitidos...');
        }catch(_){setStatus('Links: não foi possível conferir a lista no servidor. Tentando novamente...');}
        finally{slMissingChecking=false;}
    }
    function completeShortlinkReceipt(){
        const p=shortlinkJob();if(!p||!shortlinkCredit(p))return false;
        FubuPS.confirm('shortlinks', p.sid + ':' + p.at);sessionStorage.setItem(SL_DONE,'1');sessionStorage.removeItem(SL_PENDING);
        return true;
    }
    function finishLinks(){
        if(slEnding)return;slEnding=true;
        const done=sessionStorage.getItem(SL_DONE)==='1';
        setStatus(done?'Shortlink Concluído':'Nenhum Shortlink disponível');
        setTimeout(()=>{sessionStorage.removeItem(SL_DONE);countdown(()=>nextDestination(2),'Shortlinks encerrados. Próxima tarefa');},5000);
    }
    function linksFlow(){
        if(slEnding||slReturnScheduled)return;
        if(!enabled('Links')){setStatus('Links desmarcado — aguardando...');return;}
        if(Date.now()<slRetryAt)return;
        const rows=shortlinkRows();
        rows.forEach(item=>{item.row.style.display=item.allowed?'':'none';if(item.allowed&&item.button)item.button.target='_self';});
        const p=shortlinkJob();
        if(p){
            const item=rows.find(row=>row.name===p.name);
            if(shortlinkCredit(p)||item&&item.completed!==null&&item.completed>p.completed){
                FubuPS.confirm('shortlinks', p.sid + ':' + p.at);sessionStorage.setItem(SL_DONE,'1');sessionStorage.removeItem(SL_PENDING);
                setStatus('Links: execução confirmada. Continuando os permitidos...');
            }else{
                if(p.page===PTC_PAGE){setStatus('Links: aguardando saída para o Shortlink...');return;}
                if(!item){checkMissingShortlink(p);setStatus('Links: conferindo no servidor o Shortlink removido da lista...');return;}
                resetMissingShortlink();
                if(item.completed===null){setStatus('Links: aguardando dados do retorno...');return;}
                // Recarregar uma vez após retorno evita ler contadores antigos do servidor.
                if(!p.refreshed){
                    sessionStorage.setItem(SL_PENDING,JSON.stringify({...p,refreshed:true}));
                    slReturnScheduled=true;setStatus('Links: conferindo resultado. Atualizando a lista em 5s...');
                    setTimeout(()=>{if(route()==='/?short=links'&&!challenge())location.reload();else slReturnScheduled=false;},5000);return;
                }
                // Não marcar sucesso por simples retorno. Liberar uma nova tentativa controlada.
                sessionStorage.setItem('earnslick_sl_retry_'+p.sid,String((p.retries||0)+1));
                sessionStorage.removeItem(SL_PENDING);slRetryAt=Date.now()+5000;
                setStatus('Links: retorno sem crédito. Nova tentativa em 5s...');return;
            }
        }
        if(!rows.length&&!shortlinkTable(document)){setStatus('Links: aguardando a tabela de Shortlinks...');return;}
        const next=rows.find(item=>item.allowed&&item.sid&&item.completed!==null&&item.total!==null&&item.completed<item.total&&visible(item.button)&&!item.button.classList.contains('disabled'));
        if(!next){
            if(rows.some(item=>item.allowed&&(item.completed===null||item.total===null||item.completed<item.total))){setStatus('Links: aguardando botão dos permitidos...');return;}
            finishLinks();return;
        }
        if(slScheduled)return;
        slScheduled=true;setStatus('Links: '+next.name+' na mesma aba em 5s...');
        setTimeout(()=>{
            slScheduled=false;
            if(route()!=='/?short=links'||challenge()||navigating||!enabled('Links')||!next.button.isConnected||!visible(next.button)||next.button.classList.contains('disabled')||shortlinkJob())return;
            const retries=Number(sessionStorage.getItem('earnslick_sl_retry_'+next.sid)||0);
            sessionStorage.removeItem('earnslick_sl_retry_'+next.sid);
            sessionStorage.setItem(SL_PENDING,JSON.stringify({at:Date.now(),page:PTC_PAGE,owner:String(window.name||''),name:next.name,sid:next.sid,completed:next.completed,baseline:shortlinkMessages(),retries}));
            next.button.target='_self';next.button.click();
        },5000);
    }
    const generatedLinkButtons=new WeakSet();
    let generateScheduled=false;
    function allowedGenerateSid(sid){
        const ids={'shrinkearn.com':'shrinkearn','clk.sh':'clk','exe.io':'exe','shortox.com':'shortox','cuty.io':'cuty'};
        return CONFIG.allowedShortlinks.some(name=>name.toLowerCase()===String(sid||'').toLowerCase()||ids[name.toLowerCase()]===sid);
    }
    function generateLinkCall(button,sid){
        const args=ptcCallArgs(button?.getAttribute('onclick')||'','setGenShl');
        if(args.length!==2)return null;
        // Novo formato: ação gen + ID numérico. O provedor é validado pela URL da página.
        if(args[0]==='gen'&&/^[1-9]\d*$/.test(args[1]))return JSON.stringify(args);
        // Compatibilidade com o formato anterior: provedor + token.
        if(args[0]===sid&&args[1])return JSON.stringify(args);
        return null;
    }
    function generateShortlink(){
        const query=new URL(location.href).searchParams;
        if(query.get('short')!=='gen'||!allowedGenerateSid(query.get('sid')))return false;
        const button=document.querySelector('button#genlink');
        if(!visible(button)||button.disabled){setStatus('Links: aguardando o contador liberar Generate Link...');return true;}
        const call=generateLinkCall(button,query.get('sid'));
        if(!call){setStatus('Links: aguardando Generate Link da tarefa selecionada...');return true;}
        if(generatedLinkButtons.has(button)){setStatus('Links: geração enviada. Aguardando redirecionamento...');return true;}
        if(generateScheduled)return true;
        generateScheduled=true;setStatus('Links: Generate Link em 2s...');
        setTimeout(()=>{
            generateScheduled=false;
            const current=new URL(location.href).searchParams;
            if(!enabled('Links')||challenge()||navigating||current.get('short')!=='gen'||current.get('sid')!==query.get('sid')||!allowedGenerateSid(current.get('sid'))||!visible(button)||button.disabled||document.querySelector('button#genlink')!==button||generateLinkCall(button,current.get('sid'))!==call)return;
            generatedLinkButtons.add(button);
            button.click(); // Preserva setGenShl, verificação nativa e geração por AJAX.
            setStatus('Links: Generate Link enviado. Aguardando redirecionamento...');
        },2000);
        return true;
    }
    function shortlinkIntermediateFlow(){
        if(!enabled('Links')){setStatus('Links desmarcado — aguardando...');return;}
        const receipt=completeShortlinkReceipt();
        if(receipt&&!slReturnScheduled){slReturnScheduled=true;countdown(()=>'/?short=links','Shortlink confirmado. Voltando à lista');return;}
        if(generateShortlink())return;
        setStatus('Links: aguardando o redirecionamento do site para o Shortlink...');
    }

    function mainFlow() {
        buildPanel();
        if (challenge()) { lastActivity = Date.now(); setStatus('Cloudflare: aguardando desafio...'); return; }
        if(confirmFaucet()||handleFaucetLimit())return;
        if (navigating || faucetFinished) return;
        const path = route();
        if (path === '/?auth=login') { loginFlow(); return; }
        if (path === '/') {
            const logged = !!document.querySelector('a[href*="auth=out"]');
            if (logged) countdown(() => nextDestination(), 'Indo para a próxima tarefa');
            else if (enabled('Login')) countdown(() => enabled('Login') ? '/?auth=login' : '', 'Indo para Login');
            else setStatus('Login desmarcado — aguardando...');
            return;
        }
        if (path === '/?acc=dashboard') { countdown(() => nextDestination(), 'Indo para a próxima tarefa'); return; }
        if(faucetRoute()){faucetFlow();return;}
        const params=new URL(location.href).searchParams;
        if(params.get('ppc')==='ads'){ppcFlow();return;}
        if(params.get('frame')==='ads'||params.get('frameless')==='ads'){countdown(()=> '/?ppc=ads','Abrindo PTC unificado');return;}
        if(params.get('frame')==='view'||params.get('ppc')==='view'){
            ptc1ViewFlow();return;
        }
        if(params.get('short')==='links'){linksFlow();return;}
        if(params.has('short')){shortlinkIntermediateFlow();return;}
        const task = TASKS.find(t => path === t.path);
        if (task) {
            setStatus(enabled(task.name) ? task.name + ': página aberta. Automação será adicionada com o HTML desta etapa.' : task.name + ' desmarcado — aguardando...');
            return;
        }
        setStatus('Aguardando página de Login, Dashboard ou tarefa.');
    }
    new MutationObserver(()=>{
        const query=new URL(location.href).searchParams;
        if(query.get('frame')==='view'||query.get('ppc')==='view')publishPtcViewReceipt();
        if((query.get('frameless')==='ads'||query.get('ppc')==='ads'&&ptcListMode('window'))&&!ptc2Refreshing&&!ptc2Ending){closeFinishedPtc2Tab();const p=readPtc2Job();if(p&&ptc2Credit(p))ptc2Flow();}
        if(!challenge()&&!faucetFinished&&!confirmFaucet())handleFaucetLimit();
    }).observe(document,{childList:true,subtree:true,characterData:true});
    function start(){
    buildPanel();
    const statusElement=document.getElementById('jc-status');
    if(statusElement&&lastStatus)statusElement.textContent=lastStatus;
    mainFlow();
    setInterval(mainFlow, 1000);
    setInterval(() => {
        if (challenge() || loginSentAt && Date.now() - loginSentAt < 20000) { lastActivity = Date.now(); return; }
        if (Date.now() - lastActivity >= CONFIG.watchdogMs) location.reload();
    }, 1000);
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
    else start();
})();
