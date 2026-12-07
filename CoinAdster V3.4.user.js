// ==UserScript==
// @name         CoinAdster
// @namespace    Violentmonkey Scripts
// @match        https://coinadster.com/*
// @version      3.4
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @icon         https://coinadster.com/static/favicon.ico
// @author       FuBu
// @description  Painel flutuante + Login + Faucet + PTC + Links + Redirecionamento
// @run-at       document-start
// @grant        unsafeWindow
// ==/UserScript==

(function () {
    'use strict';

    // ─── CONFIGURAÇÃO ──────────────────────────────────────────────
    const redirectUrl = '';
    const username = '';
    const password = '';

    // ─── SHORTLINKS PERMITIDOS — editar a lista de IDs abaixo ───────
    // Identificação por ID do card (nome não aparece no HTML da lista!)
    // IDs confirmados no HTML:
    //   id=205 shrinkearn | id=220 EXE | id=247 cuty.io
    //   id=260 clk.sh     | id=263 adlink.click | id=31 FCLC
    var ALLOWED_IDS = ['31','205', '220', '247', '260', '263'];

    // Mapa de ID → nome amigável para o status
    var ID_NAMES = {
        '205': 'ShrinkEarn', '220': 'EXE', '247': 'Cuty.io',
        '260': 'Clk.sh', '263': 'Adlink','31': 'FCLC'
    };

    // Integração FuBu PS 1.0: tentativa != crédito; recibos individuais != fim da lista.
    const FubuPS = (() => {
        const PREFIX = 'fubu_ps_v1_';
        const HOLD_MS = 5200, TTL = 30 * 60 * 1000;
        const GENERIC_CONFIRM = {"ptc": true, "shortlinks": true};
        const nativeTimeout = globalThis.setTimeout.bind(globalThis);
        const nativeInterval = globalThis.setInterval.bind(globalThis);
        let activeReceipt = null, holdUntil = 0, deferredStatus = '', pumping = false, terminalUntil = 0, terminalText = '';
        const timeouts = new Map();
        let ptcReturning = false, ptcCallbackDepth = 0, ptcJquery = null, ptcObserver = null, ptcObservedBody = null;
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
            put('central_cycle', owner); put('start', Date.now());
            activeReceipt = null; holdUntil = 0; terminalUntil = 0; terminalText = ''; deferredStatus = '';
        }
        function challenge() { return !!document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title); }
        function panel() { return document.getElementById('jc-status') || document.getElementById('fubu-status'); }
        function paint(text) { const el = panel(); if (el && el.textContent !== text) el.textContent = text; }
        function contextTask() {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            if (/shortlink|\/links(?:\/|$)|\/shortlink(?:\.|\/|$)/.test(path) || u.searchParams.has('short')) return 'shortlinks';
            if (u.searchParams.get('page') === 'ptc' || /\/ptc|\/surf|\/ads(?:\/|$)/.test(path) || /ads|view/.test(u.searchParams.get('frame') || '') || /ads/.test(u.searchParams.get('frameless') || '')) return 'ptc';
            return '';
        }
        function listPage(task) {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            return task === 'ptc' ? u.searchParams.get('page') === 'ptc' || /^\/(?:ptc(?:\.html)?|ads)\/?$/.test(path) || u.searchParams.get('frame') === 'ads' || u.searchParams.get('frameless') === 'ads' :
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
            const countText = norm(card?.textContent);
            const match = /(?:^|\s)(\d+)\s*\/\s*\d+(?=\s|$)/.exec(countText);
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
            if (task === 'ptc' && isPtcSurf()) { returnPtcNow(); return id; }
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
                    const m = /(?:^|\s)(\d+)\s*\/\s*\d+(?=\s|$)/.exec(norm(matching[0].textContent));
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
                const list = (Array.isArray(raw) ? raw : []).filter(r => r?.origin === location.origin && r.at >= start && Date.now() - r.at < TTL && !shown.includes(r.id) && !(r.task === 'ptc' && isPtcSurf()));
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
        function isPtcSurf() {
            return location.hostname === 'coinadster.com' && /^\/surf(?:\.php|\/|$)/i.test(location.pathname);
        }
        function returnPtcNow() {
            if (!isPtcSurf() || challenge() || ptcCallbackDepth > 0) return false;
            const p = pending('ptc');
            const receipt = p?.confirmed && p.receiptId ? GM_getValue(PREFIX + 'receipt_' + p.receiptId, null) : null;
            if (!receipt || receipt.task !== 'ptc' || receipt.origin !== location.origin) return false;
            if (ptcReturning) return true;
            ptcReturning = true;
            // O mesmo ID será exibido na lista; nenhuma recompensa é registrada outra vez.
            put('shown', read('shown', []).filter(id => id !== receipt.id));
            activeReceipt = null; holdUntil = 0; terminalUntil = 0; deferredStatus = '';
            location.replace(new URL('/ptc.html', location.origin).href);
            return true;
        }
        function responseCredit(data) {
            if (data && typeof data === 'object' && (String(data.status) === '600' || data.success === false || data.error)) return false;
            let value = data;
            if (typeof value === 'string') {
                try { value = JSON.parse(value); } catch (_) {}
            }
            if (value && typeof value === 'object' && (String(value.status) === '600' || value.success === false || value.error)) return false;
            const html = value && typeof value === 'object' ? value.message : value;
            if (typeof html !== 'string') return false;
            const area = document.createElement('div');
            area.innerHTML = html;
            if (typeof value === 'string' && !area.querySelector('.alert-success')) return false;
            return positive(norm(area.textContent));
        }
        function bindPtcResponses() {
            if (!isPtcSurf()) return;
            const jq = typeof unsafeWindow !== 'undefined' ? unsafeWindow.jQuery : globalThis.jQuery;
            if (!jq?.ajaxPrefilter || jq === ptcJquery) return;
            jq.ajaxPrefilter(settings => {
                const attempt = pending('ptc');
                if (!isPtcSurf() || !attempt || challenge()) return;
                let request;
                try { request = new URL(settings.url || location.href, location.href); } catch (_) { return; }
                if (request.origin !== location.origin) return;
                const original = settings.success;
                settings.success = function (...args) {
                    const current = pending('ptc');
                    const verified = isPtcSurf() && !challenge() && current?.id === attempt.id && responseCredit(args[0]);
                    // Preservar o callback nativo, o crédito, seus argumentos e seu retorno.
                    // A navegação urgente vem depois dele, prevalecendo sobre o destino do anúncio.
                    const invoke = callback => {
                        if (Array.isArray(callback)) { callback.forEach(invoke); return; }
                        if (typeof callback === 'function') return callback.apply(this, args);
                    };
                    if (!verified) return invoke(original);
                    ptcCallbackDepth++;
                    try {
                        confirm('ptc');
                        return invoke(original);
                    } finally {
                        ptcCallbackDepth--;
                        returnPtcNow();
                    }
                };
            });
            ptcJquery = jq;
        }
        function observePtcCredit() {
            if (!isPtcSurf()) return;
            const target = document.body || document;
            if (ptcObservedBody === target) return;
            ptcObserver?.disconnect();
            ptcObservedBody = target;
            ptcObserver = new MutationObserver(() => {
                if (ptcReturning || challenge()) return;
                detectCredit('ptc');
                returnPtcNow();
            });
            ptcObserver.observe(target, { childList: true, subtree: true, characterData: true });
        }
        function watchPtc(destination) {
            // Retorno urgente, sem passar por later()/HOLD_MS. O destino é fixo e da própria plataforma.
            bindPtcResponses(); observePtcCredit();
            if (detectCredit('ptc')) { returnPtcNow(); return; }
            const timer = nativeInterval(() => {
                if (ptcReturning) { globalThis.clearInterval(timer); return; }
                bindPtcResponses(); observePtcCredit();
                if (detectCredit('ptc')) returnPtcNow();
            }, 200);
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
            bindPtcResponses(); observePtcCredit();
            if (ptcReturning) return;
            const task = contextTask();
            if (task && GENERIC_CONFIRM[task]) detectCredit(task);
            pump();
        }, 200);
        bindPtcResponses(); observePtcCredit();
        return { begin, confirm, pending, detectCredit, completed, terminal, active, status, later, cancel, every, watchPtc, positive };
    })();
    // Suspender callbacks próprios durante a exibição do recibo; não alterar timers do site.
    function setTimeout(callback, delay, ...args) { return FubuPS.later(callback, delay, ...args); }
    function setInterval(callback, delay, ...args) { return FubuPS.every(callback, delay, ...args); }
    function clearTimeout(id) { FubuPS.cancel(id); }



    const URLS = {
        home: 'https://coinadster.com/',
        faucet: 'https://coinadster.com/faucet.html',
        ptc: 'https://coinadster.com/ptc.html',
        links: 'https://coinadster.com/shortlink.html'
    };

    const checklistItems = ['Faucet', 'PTC', 'Links', 'Login', 'Redirecionar'];

    let lastStatus = '';
    let redirectScheduled = false;

    // ─── WATCHDOG: recarrega após 2 minutos de inatividade ────────
    let ultimaAtividade = Date.now();

    setInterval(function () {
        if (Date.now() - ultimaAtividade >= 120000) {
            setStatus('Inatividade detectada. Recarregando...');
            location.reload();
        }
    }, 10000);

    function registrarAtividade() { ultimaAtividade = Date.now(); }

    // ─── STATUS ────────────────────────────────────────────────────
    function setStatus(text) {
        if (String(text).toLowerCase() === 'ptc concluído') text = FubuPS.terminal('ptc');
        if (String(text).toLowerCase() === 'shortlink concluído') text = FubuPS.terminal('shortlinks');
        if (FubuPS.status(text)) return;
        if (text === lastStatus) return;
        lastStatus = text;
        registrarAtividade();
        var el = document.getElementById('jc-status');
        if (el) el.textContent = text;
        console.log('[CoinAdster]', text);
    }

    // ─── PAINEL FLUTUANTE ──────────────────────────────────────────
    function addPanelStyle() {
        GM_addStyle(`
            #jc-container {
                position: fixed;
                top: 155px;
                right: 8px;
                width: 215px;
                padding: 12px;
                border-radius: 8px;
                background: #222;
                color: #fff;
                box-shadow: 0 0 10px rgba(0,0,0,.7);
                z-index: 2147483647;
                font: 12px Arial, sans-serif;
            }
            #jc-container h3 {
                margin: 0 0 8px;
                text-align: center;
                font-size: 14px;
                font-weight: normal;
                color: #aaa;
            }
            #jc-checklist label {
                display: block;
                margin: 3px 0;
                font-size: 12px;
                cursor: pointer;
            }
            #jc-checklist input { cursor: pointer; }
            #jc-status {
                margin-top: 9px;
                padding-top: 8px;
                border-top: 1px solid #555;
                color: #9df7a5;
                line-height: 1.35;
                word-break: break-word;
            }
        `);
    }

    async function createPanel() {
        if (document.getElementById('jc-container')) return;

        var panel = document.createElement('div');
        panel.id = 'jc-container';
        panel.innerHTML = '<h3>Script Criado por FuBu</h3><div id="jc-checklist"></div><div id="jc-status">Iniciando...</div>';
        document.body.appendChild(panel);

        var checklist = document.getElementById('jc-checklist');

        for (var i = 0; i < checklistItems.length; i++) {
            var item = checklistItems[i];
            var isChecked = await GM_getValue('chk_' + item, true);

            var label = document.createElement('label');
            var cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = isChecked;
            cb.dataset.item = item;
            cb.addEventListener('change', function () {
                GM_setValue('chk_' + this.dataset.item, this.checked);
            });
            label.appendChild(cb);
            label.appendChild(document.createTextNode(' ' + item));
            checklist.appendChild(label);
        }
    }

    async function isEnabled(item) {
        return await GM_getValue('chk_' + item, true);
    }

    // ─── HELPERS ───────────────────────────────────────────────────
    function currentPathIs(path) {
        var p = location.pathname.replace(/\/+$/, '');
        var t = path.replace(/\/+$/, '');
        return p === t || p === t + '/';
    }

    // Redireciona /shortlink/success.html de volta para a lista de shortlinks
    if (location.pathname.includes('/shortlink/success')) {
        let returnedFromShortlink = false;
        const returnAfterCredit = () => {
            if (returnedFromShortlink || isCFChallenge()) return;
            if (!FubuPS.detectCredit('shortlinks')) return;
            returnedFromShortlink = true;
            location.replace('https://coinadster.com/shortlink.html');
        };
        const creditObserver = new MutationObserver(returnAfterCredit);
        creditObserver.observe(document, {childList:true,subtree:true,characterData:true});
        globalThis.setInterval(returnAfterCredit, 200);
        returnAfterCredit();
    }

    function isHomePage() {
        return location.pathname === '/' || location.pathname === '' || location.pathname === '/index.html';
    }

    function isCFChallenge() {
        return !!document.querySelector('#challenge-form, #cf-challenge-running') ||
            /just a moment|um momento/i.test(document.title);
    }
    function visible(el) {
        if (!el || !el.isConnected || !el.getClientRects().length) return false;
        const css = getComputedStyle(el);
        return css.display !== 'none' && css.visibility !== 'hidden' && css.opacity !== '0';
    }
    function finishPtcList() {
        const completed = sessionStorage.getItem('coinadster_ptc_completed') === '1';
        setStatus(completed ? 'PTC Concluído' : 'Nenhum PTC disponível');
        setTimeout(() => { sessionStorage.removeItem('coinadster_ptc_completed'); redirectPtcToNext('Lista PTC finalizada.'); }, 5000);
    }

    function isLoggedIn() {
        return !!document.querySelector('#sidebar-block .logout a, a[href*="logout"], .user-balance');
    }

    // ─── CONTAGEM REGRESSIVA ───────────────────────────────────────
    function contagemRegressiva(motivo, taskName, url) {
        if (redirectScheduled) return;
        redirectScheduled = true;
        var segundos = 5;
        setStatus(motivo + ' → ' + taskName + ' em ' + segundos + 's...');
        var contagem = setInterval(function () {
            segundos--;
            if (segundos > 0) {
                setStatus(motivo + ' → ' + taskName + ' em ' + segundos + 's...');
            } else {
                clearInterval(contagem);
                window.location.href = url;
            }
        }, 1000);
    }

    // ─── HIERARQUIA DE REDIRECIONAMENTO ────────────────────────────
    async function redirectToNext(motivo, skipIndex) {
        if (redirectScheduled) return;
        var ordem = [
            { name: 'Faucet', key: 'Faucet', url: URLS.faucet },
            { name: 'PTC',    key: 'PTC',    url: URLS.ptc },
            { name: 'Links',  key: 'Links',  url: URLS.links }
        ];

        var currentIdx = -1;
        if (typeof skipIndex === 'number') {
            currentIdx = skipIndex;
        } else {
            for (var i = 0; i < ordem.length; i++) {
                if (location.pathname.includes(ordem[i].url.replace('https://coinadster.com', ''))) {
                    currentIdx = i;
                    break;
                }
            }
        }

        for (var j = currentIdx + 1; j < ordem.length; j++) {
            if (await isEnabled(ordem[j].key)) {
                contagemRegressiva(motivo, ordem[j].name, ordem[j].url);
                return;
            }
        }

        if (await isEnabled('Redirecionar') && redirectUrl) {
            contagemRegressiva(motivo, 'URL externo', redirectUrl);
            return;
        }

        for (var k = 0; k <= currentIdx; k++) {
            if (await isEnabled(ordem[k].key)) {
                contagemRegressiva(motivo, ordem[k].name + ' (loop)', ordem[k].url);
                return;
            }
        }

        setStatus(motivo + ' Nenhuma tarefa marcada.');
    }

    async function redirectFaucetToNext(m) { await redirectToNext(m, 0); }
    async function redirectPtcToNext(m)    { await redirectToNext(m, 1); }
    async function redirectLinksToNext(m)  { await redirectToNext(m, 2); }

    // ─── LOGIN (MODAL) ─────────────────────────────────────────────
    let loginSubmitted = false;
    let loginOpening = false;

    function loginTrigger() {
        const controls = document.querySelectorAll('[data-target="#slogi22Mo2dal"], [data-bs-target="#slogi22Mo2dal"]');
        return [...controls].find(control => control.matches('a, button') && visible(control) &&
            !control.matches(':disabled, [aria-disabled="true"]'));
    }

    function openLoginModal() {
        const modal = document.getElementById('slogi22Mo2dal');
        return modal?.classList.contains('show') ? modal : null;
    }

    function loginChallengeActive() {
        return !!document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title);
    }

    function loginCaptchaReady(modal) {
        return [...modal.querySelectorAll('[name="cf-turnstile-response"], [name="h-captcha-response"], [name="g-recaptcha-response"]')]
            .some(field => (field.value?.length || 0) > 20);
    }

    function loginFlow(trigger, modal) {
        if (loginSubmitted) return;
        if (!modal) {
            if (!trigger || loginOpening) return;
            loginOpening = true;
            setStatus('Login: abrindo modal...');
            setTimeout(async function () {
                try {
                    if (await isEnabled('Login') && !loginChallengeActive() && !openLoginModal() &&
                        loginTrigger() === trigger) trigger.click();
                } finally {
                    loginOpening = false;
                }
            }, 1000);
            return;
        }

        const usernameInput = modal.querySelector('input[placeholder*="Username"], input[placeholder*="Email"], input[type="text"]');
        const passwordInput = modal.querySelector('input[type="password"]');
        if (!usernameInput || !passwordInput) {
            setStatus('Login: aguardando campos...');
            return;
        }

        if (username && usernameInput.value !== username) usernameInput.value = username;
        if (password && passwordInput.value !== password) passwordInput.value = password;
        if (!usernameInput.value || !passwordInput.value) {
            setStatus('Login: preencha o usuário e a senha.');
            return;
        }
        if (!loginCaptchaReady(modal)) {
            setStatus('Login: aguardando captcha...');
            return;
        }

        loginSubmitted = true;
        setStatus('Login: captcha OK! Enviando...');
        setTimeout(async function () {
            const submitBtn = modal.querySelector('button[type="submit"]');
            if (!(await isEnabled('Login')) || loginChallengeActive() || openLoginModal() !== modal ||
                !submitBtn?.isConnected || submitBtn.disabled || !usernameInput.value ||
                !passwordInput.value || !loginCaptchaReady(modal)) {
                loginSubmitted = false;
                return;
            }
            submitBtn.click();
        }, 1500);
    }

    // ─── FAUCET FLOW ─────────────────────────────────────────────
    let faucetClicked = false;
    let faucetRedirectScheduled = false;

    function faucetDailyLimitReached() {
        return [...document.querySelectorAll('#faucetClaimArea .alert, .cx-dash .alert')].some(el => {
            if (!el.isConnected || !el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') return false;
            return /you have reached the daily limit of\s+\d+\s+claims\.?/i.test((el.textContent || '').replace(/\s+/g,' ').trim());
        });
    }
    function skipFaucetDailyLimit() {
        if (!faucetDailyLimitReached()) return false;
        if (!faucetRedirectScheduled) {
            faucetRedirectScheduled = true;
            faucetClicked = false;
            setStatus('Faucet Indisponivel');
            setTimeout(() => redirectFaucetToNext('Faucet Indisponivel'), 5000);
        }
        return true;
    }
    function faucetFlow() {
        if (skipFaucetDailyLimit()) return;
        if (faucetClicked || faucetRedirectScheduled) return;

        // Cooldown — "Next claim" ou countdown visível
        var bodyText = document.body.textContent;
        if (bodyText.includes('Next claim') || bodyText.includes('come back') || bodyText.includes('Come back')) {
            faucetRedirectScheduled = true;
            redirectFaucetToNext('Faucet em cooldown.');
            return;
        }

        // Botão de claim
        var claimBtn = document.getElementById('unlock_btn');
        if (!claimBtn) {
            setStatus('Faucet: carregando...');
            return;
        }

        // Botão ainda disabled — aguarda anti-bot JS (400ms)
        if (claimBtn.disabled) {
            setStatus('Faucet: aguardando botão desbloquear...');
            return;
        }

        // Botão habilitado — verifica se tem captcha na página
        var turnstile  = document.querySelector('input[name="cf-turnstile-response"]');
        var hcaptcha   = document.querySelector('textarea[name="h-captcha-response"]');
        var recaptcha  = document.querySelector('textarea[name="g-recaptcha-response"]');
        var temCaptcha = !!(turnstile || hcaptcha || recaptcha);

        if (!temCaptcha) {
            // Sem captcha — aguarda 5s e clica direto
            faucetClicked = true;
            setStatus('Faucet: sem captcha! Clicando em 5s...');
            setTimeout(function () {
                if (faucetRedirectScheduled || skipFaucetDailyLimit() || !claimBtn.isConnected || claimBtn.disabled) { faucetClicked = false; return; }
                claimBtn.click();
                setStatus('Faucet: Claim enviado!');
            }, 5000);
            return;
        }

        // Com captcha — aguarda resolução do Turnstile/hCaptcha/reCaptcha
        var captchaOK = (turnstile && turnstile.value && turnstile.value.length > 20) ||
                        (hcaptcha  && hcaptcha.value  && hcaptcha.value.length  > 20) ||
                        (recaptcha && recaptcha.value && recaptcha.value.length  > 20);

        if (!captchaOK) {
            setStatus('Faucet: aguardando Cloudflare...');
            return;
        }

        // Captcha resolvido — clica Claim
        faucetClicked = true;
        setStatus('Faucet: clicando Claim...');
        setTimeout(function () {
            if (faucetRedirectScheduled || skipFaucetDailyLimit() || !claimBtn.isConnected || claimBtn.disabled) { faucetClicked = false; return; }
            claimBtn.click();
        }, 1500);
    }

    // ─── PTC FLOW ───────────────────────────────────────────────
    let ptcClicked = false;
    let ptcRedirectScheduled = false;

    function interceptOpensite() {
        var script = document.createElement('script');
        script.textContent = `
            (function() {
                if (window._opensiteIntercepted) return;
                window._opensiteIntercepted = true;
                var original = window.opensite;
                window.opensite = function(a, b) {
                    console.log('[CoinAdster] opensite interceptado:', a);
                    var base = location.protocol + '//' + location.host;
                    location.href = base + '/surf.php?sid=' + a + '&key=9c4bdebfd38b24f32470843c9c4c8963';
                };
            })();
        `;
        document.documentElement.appendChild(script);
        script.remove();
    }

    function ptcFlow() {
        if (ptcClicked || ptcRedirectScheduled) return;

        interceptOpensite();

        // Oculta bitcotasks e busca botões opensite
        var buttons = document.querySelectorAll('.ptc-visit-btn, .cx-ptc-btn');
        var available = [];

        buttons.forEach(function (btn) {
            var onclick = btn.getAttribute('onclick') || '';
            // Oculta bitcotasks
            if (onclick.includes('openBT')) {
                var card = btn.closest('.cx-ptc-card, .card, tr, div');
                if (card) card.style.setProperty('display', 'none', 'important');
                return;
            }
            // Coleta botões opensite visíveis
            if (onclick.includes('opensite') && btn.offsetHeight > 0) {
                available.push(btn);
            }
        });

        if (available.length > 0) {
            ptcClicked = true;
            setStatus('PTC: ' + available.length + ' ad(s). Clicando Visit...');
            setTimeout(async function () {
                if (isCFChallenge() || !await isEnabled('PTC') || !available[0].isConnected || available[0].disabled) { ptcClicked = false; return; }
                available[0].click();
            }, 2000);
            return;
        }

        // Sem PTCs disponíveis
        ptcRedirectScheduled = true;
        finishPtcList();
    }

    // ─── SURF PAGE FLOW ────────────────────────────────────────
    let surfMonitorIniciado = false;

    // ─── SURF FLOW ────────────────────────────────────────────────
    var flOpenClicked   = false; // clicou no "Open website"
    var flTimerDone     = false; // timer zerou
    var flCaptchaDone   = false; // captcha resolvido / sucesso

    function surfFlow() {
        if (surfMonitorIniciado) return;
        surfMonitorIniciado = true;
        FubuPS.watchPtc(URLS.ptc);

        setStatus('Surf: verificando tipo de PTC...');

        // ─── TIPO 1: PTC com "Open website" (flBtn) ───────────────
        // O site abre o anúncio numa nova aba e o timer corre na aba do surf
        var flBtn = document.getElementById('flBtn');
        if (flBtn) {
            setStatus('Surf: PTC tipo "Open website" detectado!');

            // Passo 1: clicar em "Open website" para iniciar o timer
            setTimeout(async function () {
                if (isCFChallenge() || !await isEnabled('PTC')) { surfMonitorIniciado = false; return; }
                if (!flOpenClicked) {
                    flOpenClicked = true;
                    flBtn.click();
                    setStatus('Surf: "Open website" clicado! Aguardando timer zerar...');
                }

                // Passo 2: monitorar o título da aba — quando timer zera, título muda para "✓ ..."
                var timerMonitor = setInterval(function () {
                    var title = document.title;

                    // Timer zerou: título começa com "✓" ou "Go back"
                    if ((title.startsWith('✓') || title.includes('Go back')) && !flTimerDone) {
                        flTimerDone = true;
                        clearInterval(timerMonitor);
                        setStatus('Surf: timer zerou! Aguardando captcha...');
                        monitorarSucesso();
                    } else if (!flTimerDone) {
                        // Mostra o tempo restante do título no status
                        var match = title.match(/\((\d+:\d+)\)/);
                        if (match) setStatus('Surf: aguardando timer... ' + match[1]);
                    }
                }, 500);

            }, 2000); // 2s para garantir que a página carregou
            return;
        }

        // ─── TIPO 2: PTC clássico (sem flBtn) ────────────────────
        // Aguarda 8s antes de monitorar para o contador já ter iniciado
        setStatus('Surf: PTC clássico. Aguardando 8s...');
        setTimeout(async function () {
            if (isCFChallenge() || !await isEnabled('PTC')) { surfMonitorIniciado = false; return; }
            setStatus('Surf: monitorando conclusão...');
            monitorarSucesso();
        }, 8000);
    }

    function monitorarSucesso() {
        // Monitor de sucesso: alert-success no #status OU IconCaptcha resolvido
        var successMonitor = setInterval(async function () {
            if (isCFChallenge()) return;
            if (!await isEnabled('PTC')) { clearInterval(successMonitor); surfMonitorIniciado = false; return; }

            // Sucesso principal: #status tem alert-success (igual ao JS do site)
            if (FubuPS.detectCredit('ptc')) {
                clearInterval(successMonitor);
                FubuPS.confirm('ptc');
                sessionStorage.setItem('coinadster_ptc_completed', '1');
                setStatus('Surf: creditado com sucesso! ✅ Voltando para PTC...');
                location.replace(URLS.ptc);
                return;
            }

            // IconCaptcha resolvido
            var holder = document.querySelector('.iconcaptcha-holder');
            if (holder) {
                var state = (holder.className + ' ' + (holder.getAttribute('data-state') || '')).toLowerCase();
                if (state.includes('success') || state.includes('verified')) {
                    // Captcha resolvido não prova que o servidor creditou o anúncio.
                    setStatus('Surf: captcha resolvido. Aguardando crédito confirmado...');
                }
            }

            // Texto de crédito na página
            var body = (document.body?.innerText || '').toLowerCase();
            if (body.includes('reward credited') && FubuPS.detectCredit('ptc')) {
                clearInterval(successMonitor);
                if (body.includes('reward credited')) FubuPS.confirm('ptc');
                sessionStorage.setItem('coinadster_ptc_completed', '1');
                setStatus('Surf: recompensa creditada! Voltando para PTC...');
                location.replace(URLS.ptc);
            }

        }, 500);
    }

    // ─── LINKS FLOW ────────────────────────────────────────────────
    // sessionStorage reseta a cada carregamento de página — evita que linksClicked
    // fique true após retornar da página do shortlink
    let linksClicked = sessionStorage.getItem('coinadster_links_clicked') === '1';
    let linksRedirectScheduled = false;

    function shortlinkAvailability(card, btn) {
        const match = /(?:^|\s)(\d+)\s*\/\s*(\d+)(?=\s|$)/.exec(card.textContent.replace(/\s+/g, ' ').trim());
        if (match && Number(match[1]) === 0) return 'empty';
        if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return 'waiting';
        if (btn.classList.contains('btn-danger')) return 'waiting';
        const label = btn.textContent.replace(/\s+/g, ' ').trim();
        if (/^visit\b/i.test(label) || btn.classList.contains('btn-success')) return 'available';
        return 'waiting';
    }

    function linksFlow() {
        if (linksClicked || linksRedirectScheduled) return;

        var cards = document.querySelectorAll('div.shortlink-item.cx-sl-tile');

        if (cards.length === 0) {
            setStatus('Links: carregando cards...');
            return;
        }

        var available = [];
        var temPermitidos = false;
        var waiting = false;

        cards.forEach(function (card) {
            var sid = card.getAttribute('id') || '';
            var btn = card.querySelector('button.sl-visit-btn');

            if (!ALLOWED_IDS.includes(sid)) {
                // Esconde cards não permitidos
                card.style.setProperty('display', 'none', 'important');
                return;
            }

            temPermitidos = true;
            const state = shortlinkAvailability(card, btn);
            if (state === 'waiting') waiting = true;
            if (state === 'available') {
                available.push({ name: ID_NAMES[sid] || sid, btn: btn, card: card });
            }
        });

        if (available.length === 0) {
            if (waiting) { setStatus('Links: aguardando liberação dos botões Visit...'); return; }
            // Cards em cooldown também significam ausência de links disponíveis agora.
            linksRedirectScheduled = true;
            setStatus('Nenhum Shortlink disponível');
            setTimeout(function () {
                setStatus(FubuPS.terminal('shortlinks'));
                setTimeout(() => redirectLinksToNext('Links: nenhum disponível.'), 5200);
            }, 5000);
            return;
        }

        linksClicked = true;
        sessionStorage.removeItem('coinadster_links_clicked'); // limpa ao clicar para permitir próximo
        setStatus('Links: ' + available.length + ' disponível(is). Clicando em "' + available[0].name + '"...');
        setTimeout(function () {
            if (shortlinkAvailability(available[0].card, available[0].btn) !== 'available') { linksClicked = false; return; }
            FubuPS.begin('shortlinks', available[0].btn);
            available[0].btn.click();
            setStatus('Links: shortlink aberto! Aguardando próximo...');
        }, 1500);
    }

    // ─── FLUXO PRINCIPAL ───────────────────────────────────────────
    async function mainFlow() {
        if (redirectScheduled) return;

        var config = {
            faucet: await isEnabled('Faucet'),
            ptc: await isEnabled('PTC'),
            links: await isEnabled('Links'),
            login: await isEnabled('Login'),
            redirect: await isEnabled('Redirecionar')
        };

        if (window.top === window.self) {
            if (loginChallengeActive()) return;
            const trigger = loginTrigger();
            const modal = openLoginModal();
            if (trigger || modal) {
                if (config.login) loginFlow(trigger, modal);
                else setStatus('Login desmarcado — aguardando...');
                return;
            }
        }

        // Página inicial
        if (isHomePage()) {
            if (isLoggedIn()) {
                if (config.faucet) { contagemRegressiva('Home:', 'Faucet', URLS.faucet); return; }
                if (config.ptc) { contagemRegressiva('Home:', 'PTC', URLS.ptc); return; }
                if (config.links) { contagemRegressiva('Home:', 'Links', URLS.links); return; }
            } else if (config.login) {
                setStatus('Login: botão de login não encontrado...');
            }
            return;
        }

        // Dashboard
        if (currentPathIs('/dashboard')) {
            if (config.faucet) { contagemRegressiva('Dashboard:', 'Faucet', URLS.faucet); return; }
            if (config.ptc) { contagemRegressiva('Dashboard:', 'PTC', URLS.ptc); return; }
            if (config.links) { contagemRegressiva('Dashboard:', 'Links', URLS.links); return; }
            return;
        }

        // Faucet
        if ((currentPathIs('/faucet') || currentPathIs('/faucet.html')) && config.faucet) { faucetFlow(); return; }
        if ((currentPathIs('/faucet') || currentPathIs('/faucet.html')) && !config.faucet) { redirectFaucetToNext('Faucet desmarcada.'); return; }

        // PTC
        if ((currentPathIs('/ptc') || currentPathIs('/ptc.html')) && config.ptc) { ptcFlow(); return; }
        if ((currentPathIs('/ptc') || currentPathIs('/ptc.html')) && !config.ptc) { redirectPtcToNext('PTC desmarcado.'); return; }

        // Surf page
        if (location.pathname.includes('/surf.php') || currentPathIs('/surf')) {
            if (config.ptc) surfFlow();
            else setStatus('PTC desmarcado — aguardando...');
            return;
        }

        // Links
        if (currentPathIs('/shortlink') || currentPathIs('/shortlink.html')) {
            if (config.links) { linksFlow(); return; }
            else { redirectLinksToNext('Links desmarcado.'); return; }
        }

        setStatus('Página não reconhecida: ' + location.pathname);
    }

    // ─── INICIALIZAÇÃO ─────────────────────────────────────────────
    async function start() {
        addPanelStyle();
        await createPanel();
        setStatus('Script iniciado.');
        setInterval(mainFlow, 1500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }

})();