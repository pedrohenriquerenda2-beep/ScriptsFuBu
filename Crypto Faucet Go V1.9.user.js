// ==UserScript==
// @name         Crypto Faucet Go
// @namespace    Violentmonkey Scripts
// @match        https://crypto-faucet-go.com/*
// @match        http://crypto-faucet-go.com/*
// @version      1.9
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @icon         https://crypto-faucet-go.com/static/favicon.ico
// @author       FuBu
// @description  Painel flutuante + Login + Faucet + PTC + Links + Redirecionamento
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    // ─── CONFIGURAÇÃO ──────────────────────────────────────────────
    const redirectUrl = 'https://freeltc.fun';
    const email = ''; // Preencha localmente; credencial removida da cópia para GitHub.
    const pw = ''; // Preencha localmente; credencial removida da cópia para GitHub.

    const wordsToFind = [
        'exe.io',
        'cuty',
        'shrinkearn',
        'shrinkme',
        'clk',
        'shortox',
        'tmearn',
        'shrinkpe'
    ];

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
        function challenge() { return !!document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title); }
        function panel() { return document.getElementById('jc-status') || document.getElementById('fubu-status'); }
        function paint(text) { const el = panel(); if (el && el.textContent !== text) el.textContent = text; }
        function contextTask() {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            if (/shortlink|\/links(?:\/|$)|\/shortlink(?:\.|\/|$)/.test(path) || u.searchParams.has('short')) return 'shortlinks';
            if (/\/ptc|\/surf|\/ads(?:\/|$)/.test(path) || /ads|view/.test(u.searchParams.get('frame') || '') || /ads/.test(u.searchParams.get('frameless') || '')) return 'ptc';
            return '';
        }
        function listPage(task) {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            return task === 'ptc' ? /^\/(?:ptc(?:\.html)?|ads)\/?$/.test(path) || u.searchParams.get('frame') === 'ads' || u.searchParams.get('frameless') === 'ads' :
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
            return location.hostname === 'crypto-faucet-go.com' && /^\/surf(?:\.php|\/|$)/i.test(location.pathname);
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
        nativeInterval(() => {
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



    const checklistItems = ['Faucet', 'PTC', 'Links', 'Login', 'Redirecionar'];

    let loginSubmitted = false;
    let lastStatus = '';
    let redirectScheduled = false;

    // ─── WATCHDOG: recarrega após 2 minutos de inatividade ────────
    let ultimaAtividade = Date.now();

    setInterval(function () {
        const inativo = Date.now() - ultimaAtividade;
        if (inativo >= 120000) {
            setStatus('Inatividade detectada. Recarregando...');
            location.reload();
        }
    }, 10000);

    function registrarAtividade() {
        ultimaAtividade = Date.now();
    }

    // ─── STATUS ────────────────────────────────────────────────────
    function setStatus(text) {
        if (text === 'PTC Concluído') text = FubuPS.terminal('ptc');
        if (text === 'Shortlink Concluído') text = FubuPS.terminal('shortlinks');
        if (FubuPS.status(text)) return;
        if (text === lastStatus) return;
        lastStatus = text;
        registrarAtividade();
        const el = document.getElementById('jc-status');
        if (el) el.textContent = text;
        console.log('[CryptoFaucetGo]', text);
    }

    // ─── PAINEL FLUTUANTE ──────────────────────────────────────────
    function addPanelStyle() {
        GM_addStyle(`
            .website_block.cfg-ptc-last-card { display: none !important; }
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
                margin: 4px 0;
                cursor: pointer;
            }
            #jc-checklist input {
                cursor: pointer;
            }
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
        panel.innerHTML = `
            <h3>Script Criado por FuBu</h3>
            <div id="jc-checklist"></div>
            <div id="jc-status">Aguardando...</div>
        `;

        document.body.appendChild(panel);

        var checklistDiv = document.getElementById('jc-checklist');

        for (var i = 0; i < checklistItems.length; i++) {
            var isChecked = await GM_getValue('check_' + i, false);

            var label = document.createElement('label');
            var checkbox = document.createElement('input');

            checkbox.type = 'checkbox';
            checkbox.checked = isChecked;
            checkbox.dataset.idx = i;

            checkbox.addEventListener('change', function () {
                GM_setValue('check_' + this.dataset.idx, this.checked);
            });

            label.append(checkbox, document.createTextNode(' ' + checklistItems[i]));
            checklistDiv.appendChild(label);
        }
    }

    async function isEnabled(name) {
        var index = checklistItems.indexOf(name);
        if (index === -1) return false;
        return await GM_getValue('check_' + index, false);
    }

    // ─── HELPERS ───────────────────────────────────────────────────
    function currentPathIs(path) {
        return window.location.pathname === path || window.location.pathname === path + '/';
    }

    function isHomePage() {
        return currentPathIs('/') || currentPathIs('/index.html');
    }

    // ─── LOGIN ─────────────────────────────────────────────────────
    function loginTrigger() {
        const controls = document.querySelectorAll('a[data-target="#loginModal"], button[data-target="#loginModal"], a[data-bs-target="#loginModal"], button[data-bs-target="#loginModal"]');
        return [...controls].find(control => control.getClientRects().length &&
            getComputedStyle(control).visibility === 'visible' &&
            !control.matches(':disabled, [aria-disabled="true"]'));
    }

    function loginChallengeActive() {
        return !!document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title);
    }

    function loginModalAberto() {
        var modal = document.getElementById('loginModal');
        return modal && modal.classList.contains('show');
    }

    function fillLoginAndSubmit(trigger) {
        if (loginSubmitted) return;

        if (!loginModalAberto()) {
            if (trigger) {
                trigger.click();
                setStatus('Login: abrindo modal...');
            }
            return;
        }

        // Preenche username/email (ID ofuscado do HTML)
        var usernameInput = document.getElementById('iwzg0bra21');
        var passwordInput = document.getElementById('usdf159mf5a94c');

        if (!usernameInput || !passwordInput) {
            // Fallback: busca por placeholder
            usernameInput = document.querySelector('#loginModal input[placeholder*="Username"]');
            passwordInput = document.querySelector('#loginModal input[type="password"]');
        }

        if (!usernameInput || !passwordInput) {
            setStatus('Login: aguardando campos...');
            return;
        }

        if (email && usernameInput.value !== email) {
            usernameInput.value = email;
            usernameInput.dispatchEvent(new Event('input', { bubbles: true }));
            usernameInput.dispatchEvent(new Event('change', { bubbles: true }));
        }

        if (pw && passwordInput.value !== pw) {
            passwordInput.value = pw;
            passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
            passwordInput.dispatchEvent(new Event('change', { bubbles: true }));
        }

        if (!usernameInput.value || !passwordInput.value) {
            setStatus('Login: preencha o usuário e a senha.');
            return;
        }

        // Seleciona Cloudflare no dropdown de captcha
        var captchaSelect = document.getElementById('sy2xwdezafkbhan');
        if (!captchaSelect) {
            captchaSelect = document.querySelector('#loginModal select');
        }
        if (captchaSelect && captchaSelect.value !== '2') {
            captchaSelect.value = '2';
            captchaSelect.dispatchEvent(new Event('change', { bubbles: true }));
            setStatus('Login: Cloudflare selecionado. Aguardando solução...');
            return;
        }

        // Verifica se Turnstile foi resolvido
        var turnstileResponse = document.querySelector('#captcha_2 input[name="cf-turnstile-response"]');
        if (!turnstileResponse || turnstileResponse.value.length < 20) {
            setStatus('Login: aguardando Cloudflare...');
            return;
        }

        // Clica no botão Login do modal
        var submitBtn = document.querySelector('#loginModal button[type="submit"]');
        if (submitBtn) {
            loginSubmitted = true;
            setStatus('Login: entrando...');
            setTimeout(async function () {
                const token = document.querySelector('#captcha_2 input[name="cf-turnstile-response"]');
                if (!(await isEnabled('Login')) || loginChallengeActive() || !loginModalAberto() ||
                    !submitBtn.isConnected || submitBtn.disabled || !usernameInput.value ||
                    !passwordInput.value || (token?.value.length || 0) < 20) {
                    loginSubmitted = false;
                    return;
                }
                submitBtn.click();
            }, 1500);
        }
    }

    // ─── URLS DAS PÁGINAS ─────────────────────────────────────────
    const URLS = {
        faucet: 'https://crypto-faucet-go.com/faucet.html',
        ptc: 'https://crypto-faucet-go.com/ptc.html',
        links: 'https://crypto-faucet-go.com/shortlinks.html'
    };

    // ─── REDIRECIONAMENTO COM CONTAGEM REGRESSIVA ─────────────────
    function contagemRegressiva(motivo, destino, url) {
        if (redirectScheduled) return;
        redirectScheduled = true;

        var segundos = 5;
        setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');

        var contagem = setInterval(function () {
            segundos--;
            if (segundos > 0) {
                setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');
            } else {
                clearInterval(contagem);
                window.location.href = url;
            }
        }, 1000);
    }

    // ─── HIERARQUIA DE REDIRECIONAMENTO ────────────────────────────
    async function redirectToNext(motivo) {
        var config = {
            faucet: await isEnabled('Faucet'),
            ptc: await isEnabled('PTC'),
            links: await isEnabled('Links'),
            redirect: await isEnabled('Redirecionar')
        };

        if (config.faucet) return contagemRegressiva(motivo, 'Faucet', URLS.faucet);
        if (config.ptc) return contagemRegressiva(motivo, 'PTC', URLS.ptc);
        if (config.links) return contagemRegressiva(motivo, 'Links', URLS.links);
        if (config.redirect && redirectUrl) return contagemRegressiva(motivo, 'URL externo', redirectUrl);
        setStatus(motivo + ' Nenhuma tarefa marcada.');
    }

    async function redirectFaucetToNext(motivo) {
        var config = {
            ptc: await isEnabled('PTC'),
            links: await isEnabled('Links'),
            redirect: await isEnabled('Redirecionar')
        };

        if (config.ptc) return contagemRegressiva(motivo, 'PTC', URLS.ptc);
        if (config.links) return contagemRegressiva(motivo, 'Links', URLS.links);
        if (config.redirect && redirectUrl) return contagemRegressiva(motivo, 'URL externo', redirectUrl);
        setStatus(motivo + ' Nenhuma tarefa marcada.');
    }

    async function redirectPtcToNext(motivo) {
        var config = {
            faucet: await isEnabled('Faucet'),
            links: await isEnabled('Links'),
            redirect: await isEnabled('Redirecionar')
        };

        if (config.links) return contagemRegressiva(motivo, 'Links', URLS.links);
        if (config.redirect && redirectUrl) return contagemRegressiva(motivo, 'URL externo', redirectUrl);
        if (config.faucet) return contagemRegressiva(motivo, 'Faucet', URLS.faucet);
        setStatus(motivo + ' Nenhuma tarefa marcada.');
    }

    async function redirectLinksToNext(motivo) {
        var config = {
            faucet: await isEnabled('Faucet'),
            ptc: await isEnabled('PTC'),
            redirect: await isEnabled('Redirecionar')
        };

        if (config.redirect && redirectUrl) return contagemRegressiva(motivo, 'URL externo', redirectUrl);
        if (config.faucet) return contagemRegressiva(motivo, 'Faucet', URLS.faucet);
        if (config.ptc) return contagemRegressiva(motivo, 'PTC', URLS.ptc);
        setStatus(motivo + ' Nenhuma tarefa marcada.');
    }

    // ─── FAUCET FLOW ──────────────────────────────────────────────
    let faucetCaptchaSelected = false;
    let faucetRollClicked = false;
    let faucetSuccessDetected = false;

    const FAUCET_LINK_QUOTA = 'cryptofaucetgo_faucet_link_quota';

    function getFaucetLinkQuota() {
        try { return JSON.parse(sessionStorage.getItem(FAUCET_LINK_QUOTA)); }
        catch (_) { return null; }
    }

    function saveFaucetLinkQuota(quota) {
        sessionStorage.setItem(FAUCET_LINK_QUOTA, JSON.stringify(quota));
    }

    function requiredFaucetLinks() {
        const message = document.body?.innerText || '';
        const match = /\byou must visit\s+(\d+)\s+more\s+shortlinks?\b/i.exec(message);
        return match ? Number(match[1]) : null;
    }

    function isFaucetCooldown() {
        var body = (document.body?.innerText || '').toLowerCase();
        return body.includes('you can claim again in');
    }

    function isFaucetSuccess() {
        var msg = document.getElementById('faucetMessage');
        if (!msg) return false;
        var text = (msg.innerText || '').toLowerCase();
        return text.includes('congratulations') && text.includes('you won');
    }

    function getFaucetFormVisible() {
        var el = document.getElementById('claimFaucet');
        return el && !el.classList.contains('d-none');
    }

    function selectCloudflare() {
        var select = document.getElementById('dz989bcklvd37')
            || document.querySelector('.captcha-select')
            || document.querySelector('#claimFaucet select');
        if (!select) return false;

        var options = select.querySelectorAll('option');
        var cfValue = null;
        for (var i = 0; i < options.length; i++) {
            var txt = (options[i].textContent || '').toLowerCase();
            if (txt.includes('cloudflare') || txt.includes('turnstile')) {
                cfValue = options[i].value;
                break;
            }
        }

        if (!cfValue) return false;
        if (select.value === cfValue) return true;
        select.value = cfValue;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
    }

    function getTurnstileResponse() {
        var inputs = document.querySelectorAll('input[name="cf-turnstile-response"]');
        for (var i = 0; i < inputs.length; i++) {
            if (inputs[i].value && inputs[i].value.length > 20) return true;
        }
        return false;
    }

    function clickRollButton() {
        var btn = document.getElementById('rollFaucet')
            || document.querySelector('#claimFaucet button');
        if (!btn) return false;
        btn.disabled = false;
        btn.click();
        return true;
    }

    async function faucetFlow() {
        if (redirectScheduled) return;

        const required = requiredFaucetLinks();
        if (Number.isSafeInteger(required) && required > 0) {
            if (!(await isEnabled('Links'))) {
                setStatus('Faucet: faltam ' + required + ' Shortlink(s). Marque Links para continuar.');
                return;
            }
            if (redirectScheduled) return;
            saveFaucetLinkQuota({ remaining: required });
            contagemRegressiva('Faucet bloqueada (' + required + ' Shortlinks)', 'Shortlinks', URLS.links);
            return;
        }
        if (/Faucet Locked!/i.test(document.body?.innerText || '')) {
            setStatus('Faucet bloqueada: quantidade de Shortlinks indisponível.');
            return;
        }
        sessionStorage.removeItem(FAUCET_LINK_QUOTA);

        // 2. Cooldown detectado → próximo da hierarquia
        if (isFaucetCooldown()) {
            redirectFaucetToNext('Faucet em cooldown.');
            return;
        }

        // 3. Sucesso detectado → próximo da hierarquia
        if (isFaucetSuccess() && !faucetSuccessDetected) {
            faucetSuccessDetected = true;
            setStatus('Faucet: coleta realizada com sucesso!');
            setTimeout(function () {
                redirectFaucetToNext('Faucet concluída!');
            }, 3000);
            return;
        }
        if (faucetSuccessDetected) return;

        // 4. Aguarda formulário visível
        if (!getFaucetFormVisible()) {
            setStatus('Faucet: aguardando formulário...');
            return;
        }

        // 5. Seleciona CloudFlare
        if (!faucetCaptchaSelected) {
            if (selectCloudflare()) {
                faucetCaptchaSelected = true;
                setStatus('Faucet: CloudFlare selecionado. Aguardando solução...');
            } else {
                setStatus('Faucet: aguardando seletor de captcha...');
            }
            return;
        }

        // 6. Aguarda Turnstile resolver
        if (!getTurnstileResponse()) {
            setStatus('Faucet: aguardando CloudFlare...');
            return;
        }

        // 7. Clica em Roll & Win
        if (!faucetRollClicked) {
            faucetRollClicked = true;
            setStatus('Faucet: clicando Roll & Win...');
            setTimeout(function () {
                clickRollButton();
                setStatus('Faucet: aguardando resultado...');
            }, 1500);
            return;
        }
    }

    // ─── PTC FLOW ───────────────────────────────────────────────
    const PTC_UNAVAILABLE_CONFIRM_MS = 5000;
    let ptcUnavailableSince = 0;
    let ptcRedirectScheduled = false;
    let ptcClickScheduled = false;

    // Padrão FuBu v4.0 — 'PTC Concluído' aparece na lista de PTC logo após a chegada do surf
    // (o redirecionamento do surf é imediato, senão o site muda de página e o script se perde)
    const PTC_DONE_KEY = 'cryptofaucetgo_ptc_done';
    let ptcDoneChecked = false;
    let ptcHoldUntil = 0;

    function isPTCPage() {
        return currentPathIs('/ptc.html');
    }

    const ptcBlocklist = ['qashbits', 'faucetcrypto'];
    let hiddenLastPTCBlock;

    function getAvailablePTCBlocks() {
        var blocks = Array.from(document.querySelectorAll('.website_block'));
        var lastBlock = blocks.pop();
        if (hiddenLastPTCBlock !== lastBlock) {
            hiddenLastPTCBlock?.classList.remove('cfg-ptc-last-card');
            lastBlock?.classList.add('cfg-ptc-last-card');
            hiddenLastPTCBlock = lastBlock;
        }

        return blocks.filter(function (block) {
                var style = getComputedStyle(block);
                if (style.display === 'none') return false;

                var title = block.querySelector('.website_title');
                var titleText = (title ? title.textContent : '').trim().toLowerCase();
                if (ptcBlocklist.some(function(b) { return titleText.includes(b); })) {
                    block.style.setProperty('display', 'none', 'important');
                    return false;
                }

                var button = Array.from(block.querySelectorAll('button')).find(function (btn) {
                    return btn.textContent.replace(/\s+/g, ' ').trim().toLowerCase() === 'visit';
                });

                return button && !button.disabled;
            });
    }

    function interceptarOpensite() {
        if (unsafeWindow._opensiteIntercepted) return;
        unsafeWindow._opensiteIntercepted = true;

        var original = unsafeWindow.opensite;
        unsafeWindow.opensite = function (id, title) {
            console.log('[CryptoFaucetGo] opensite interceptado id:', id);

            var _windowOpen = unsafeWindow.open;
            unsafeWindow.open = function (url) {
                console.log('[CryptoFaucetGo] window.open interceptado:', url);
                unsafeWindow.open = _windowOpen;
                if (url) {
                    url = url.replace(/^http:\/\//i, 'https://');
                    location.href = url;
                }
            };

            if (original) original.call(this, id, title);

            setTimeout(function () {
                unsafeWindow.open = _windowOpen;
            }, 3000);
        };
    }

    async function ptcFlow() {
        if (!isPTCPage()) return;

        if (!(await isEnabled('PTC'))) {
            setStatus('PTC desativado no painel.');
            return;
        }

        // Frase padrão v4.0 — chegou do surf com PTC executado: mostra 'PTC Concluído' por 3s
        if (!ptcDoneChecked) {
            ptcDoneChecked = true;
            try {
                var doneAt = Number(sessionStorage.getItem(PTC_DONE_KEY) || 0);
                sessionStorage.removeItem(PTC_DONE_KEY);
                if (doneAt && Date.now() - doneAt < 60000) {
                    ptcHoldUntil = Date.now() + 3000;
                    setStatus('PTC: retorno à lista. Conferindo os anúncios restantes...');
                }
            } catch (e) {}
        }
        if (Date.now() < ptcHoldUntil) return;

        interceptarOpensite();

        var available = getAvailablePTCBlocks();

        if (available.length > 0) {
            ptcUnavailableSince = 0;
            ptcRedirectScheduled = false;

            var first = available[0];
            var title = first.querySelector('.website_title');
            var titleText = title ? title.textContent.trim() : 'Próximo anúncio';

            var button = Array.from(first.querySelectorAll('button')).find(function (btn) {
                return btn.textContent.replace(/\s+/g, ' ').trim().toLowerCase().includes('visit');
            });

            if (button && !ptcClickScheduled) {
                ptcClickScheduled = true;

                setStatus('PTC: ' + available.length + ' disponível(is). Clicando em "' + titleText + '" em 5s...');

                setTimeout(async function () {
                    if (!isPTCPage() || !(await isEnabled('PTC')) ||
                        !getAvailablePTCBlocks().includes(first) || !button.isConnected || button.disabled) {
                        ptcClickScheduled = false;
                        return;
                    }

                    setStatus('PTC: clicando em "' + titleText + '"...');
                    button.click();

                    setTimeout(function () {
                        ptcClickScheduled = false;
                    }, 3000);
                }, 5000);
            }

            return;
        }

        if (!ptcUnavailableSince) {
            ptcUnavailableSince = Date.now();
        }

        var elapsed = Date.now() - ptcUnavailableSince;
        var remaining = Math.max(0, Math.ceil((PTC_UNAVAILABLE_CONFIRM_MS - elapsed) / 1000));

        if (elapsed < PTC_UNAVAILABLE_CONFIRM_MS) {
            setStatus(remaining > 0
                ? 'PTC: nenhum disponível. Confirmando em ' + remaining + 's...'
                : 'PTC: nenhum disponível.');
            return;
        }

        if (!ptcRedirectScheduled) {
            ptcRedirectScheduled = true;
            // Frase padrão v4.0 — fica 5s na barra p/ a Central capturar, depois segue a hierarquia
            setStatus('Nenhum PTC disponível');
            setTimeout(function () {
                redirectPtcToNext('PTC:');
            }, 5000);
        }
    }

    // ─── SURF — Redireciona para PTC após resolver IconCaptcha ────
    function isSurfPage() {
        return location.pathname.startsWith('/surf');
    }

    let surfMonitorIniciado = false;
    let surfConcluido = false;

    // PTC executado: marca a flag e redireciona IMEDIATAMENTE (como na versão original).
    // A frase 'PTC Concluído' é exibida na lista de PTC (ver ptcFlow).
    function ptcConcluidoEVoltar() {
        if (surfConcluido) return;
        surfConcluido = true;
        try { sessionStorage.setItem(PTC_DONE_KEY, String(Date.now())); } catch (e) {}
        setStatus('Surf: PTC concluído! Voltando para PTC...');
        location.href = URLS.ptc;
    }

    function surfFlow() {
        if (surfMonitorIniciado) return;
        surfMonitorIniciado = true;
        setStatus('PTC: aguardando crédito real do anúncio...');
        FubuPS.watchPtc("https://crypto-faucet-go.com/ptc.html");
    }

    // ─── LINKS / SHORTLINKS FLOW ──────────────────────────────────
    let linksClickScheduled = false;
    let linksRedirectScheduled = false;
    let linksSuccessHandled = false;

    // Flag de sessão: marca que um shortlink foi clicado nesta aba (padrão FuBu v4.0)
    const SL_DONE_KEY = 'cryptofaucetgo_sl_done';

    function isLinksPage() {
        return currentPathIs('/shortlinks.html');
    }

    function isLinksSuccessPage() {
        return location.pathname.startsWith('/shortlinks/success');
    }

    function normalizeShortlinkName(name) {
        return (name || '').trim().toLowerCase();
    }

    function getAllowedNames() {
        return new Set(wordsToFind.map(normalizeShortlinkName));
    }

    function getShortlinkRows() {
        return Array.from(document.querySelectorAll('table.table tbody tr'));
    }

    function filterAndGetAvailable() {
        var allowed = getAllowedNames();
        var rows = getShortlinkRows();
        var available = [];

        for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            var cells = row.querySelectorAll('td');
            if (cells.length < 2) continue;

            var name = normalizeShortlinkName(cells[0].textContent);

            if (allowed.has(name)) {
                row.style.removeProperty('display');
                var btn = row.querySelector('button');
                if (btn && !btn.disabled) {
                    available.push({ row: row, name: name, button: btn });
                }
            } else {
                row.style.setProperty('display', 'none', 'important');
            }
        }

        return available;
    }

    function confirmFaucetLink(quota) {
        if (!quota.attempt) return;
        const attempt = FubuPS.pending('shortlinks');
        if (attempt?.id !== quota.attempt || !FubuPS.detectCredit('shortlinks')) return;
        quota.remaining -= 1;
        delete quota.attempt;
        saveFaucetLinkQuota(quota);
    }

    async function faucetLinksFlow(quota) {
        if (!(await isEnabled('Faucet')) || !(await isEnabled('Links'))) {
            setStatus('Marque Faucet e Links para retomar o desbloqueio.');
            return;
        }
        confirmFaucetLink(quota);
        if (quota.remaining === 0) {
            setStatus('Links necessários confirmados. Retornando à Faucet...');
            location.href = URLS.faucet;
            return;
        }
        if (quota.attempt) {
            setStatus('Links: aguardando confirmação do crédito antes de abrir outro.');
            return;
        }
        const first = filterAndGetAvailable()[0];
        if (!first) {
            setStatus('Links: faltam ' + quota.remaining + ', aguardando provedores permitidos.');
            return;
        }
        if (linksClickScheduled) return;
        linksClickScheduled = true;
        setStatus('Links: faltam ' + quota.remaining + '. Abrindo ' + first.name + ' em 3s...');
        setTimeout(async () => {
            linksClickScheduled = false;
            if (!(await isEnabled('Faucet')) || !(await isEnabled('Links'))) return;
            const latest = getFaucetLinkQuota();
            if (!latest || latest.attempt || latest.remaining <= 0 || !isLinksPage()
                || filterAndGetAvailable()[0]?.button !== first.button) return;

            const attempt = FubuPS.begin('shortlinks', first.button);
            if (!attempt || attempt.confirmed) return;
            latest.attempt = attempt.id;
            saveFaucetLinkQuota(latest);
            first.button.click();
        }, 3000);
    }

    async function linksFlow() {
        if (!isLinksPage()) return;

        if (!(await isEnabled('Links'))) {
            setStatus('Links desativado no painel.');
            return;
        }

        var available = filterAndGetAvailable();

        if (available.length > 0) {
            linksRedirectScheduled = false;

            if (!linksClickScheduled) {
                linksClickScheduled = true;

                var first = available[0];
                setStatus('Links: ' + available.length + ' disponível(is). Clicando em "' + first.name + '" em 3s...');

                setTimeout(function () {
                    setStatus('Links: clicando em "' + first.name + '"...');
                    try { sessionStorage.setItem(SL_DONE_KEY, '1'); } catch (e) {}
                    first.button.click();
                }, 3000);
            }

            return;
        }

        if (!linksRedirectScheduled) {
            linksRedirectScheduled = true;

            // Frases padrão v4.0 (exatas) — Central detecta via heartbeat
            var hadAny = false;
            try {
                hadAny = sessionStorage.getItem(SL_DONE_KEY) === '1';
                sessionStorage.removeItem(SL_DONE_KEY);
            } catch (e) {}

            setStatus(hadAny ? 'Shortlink Concluído' : 'Nenhum Shortlink disponível');

            // Mantém a frase 5s na barra, depois segue a hierarquia (com a contagem normal)
            setTimeout(function () {
                redirectLinksToNext('Links:');
            }, 5000);
        }
    }

    // ─── FLUXO PRINCIPAL ───────────────────────────────────────────
    async function mainFlow() {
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
            if (trigger || loginModalAberto()) {
                if (!config.login) {
                    setStatus('Login desmarcado — aguardando...');
                } else if (location.protocol === 'http:') {
                    const loginPage = new URL(location.href);
                    loginPage.protocol = 'https:';
                    location.replace(loginPage.href);
                } else {
                    fillLoginAndSubmit(trigger);
                }
                return;
            }
        }

        // Surf page
        if (isSurfPage()) {
            surfFlow();
            return;
        }

        if (isHomePage()) {
            redirectToNext('Já logado!');
            return;
        }

        // Dashboard
        if (currentPathIs('/dashboard.html')) {
            redirectToNext('Dashboard:');
            return;
        }

        // Faucet
        if (currentPathIs('/faucet.html') && config.faucet) {
            await faucetFlow();
            return;
        }

        if (currentPathIs('/faucet.html') && !config.faucet) {
            redirectFaucetToNext('Faucet desmarcada.');
            return;
        }

        // PTC
        if (isPTCPage()) {
            await ptcFlow();
            return;
        }

        if (isPTCPage() && !config.ptc) {
            redirectPtcToNext('PTC desmarcado.');
            return;
        }

        // Links success page
        if (isLinksSuccessPage()) {
            const quota = getFaucetLinkQuota();
            if (quota?.attempt) confirmFaucetLink(quota);
            if (!linksSuccessHandled) {
                if (!FubuPS.detectCredit('shortlinks')) { setStatus('Links: aguardando confirmação real do crédito...'); return; }
                linksSuccessHandled = true;
                setStatus('Links: crédito confirmado. Voltando para a lista...');
                setTimeout(function () {
                    contagemRegressiva('Shortlink:', 'Links', URLS.links);
                }, 3000);
            }
            return;
        }

        // Links
        if (isLinksPage()) {
            const quota = getFaucetLinkQuota();
            if (quota) {
                await faucetLinksFlow(quota);
                return;
            }
        }
        if (isLinksPage() && config.links) {
            await linksFlow();
            return;
        }

        if (isLinksPage() && !config.links) {
            redirectLinksToNext('Links desmarcado.');
            return;
        }
    }

    // ─── INICIALIZAÇÃO ─────────────────────────────────────────────
    async function start() {
        addPanelStyle();
        await createPanel();

        setStatus('Script iniciado.');

        setInterval(mainFlow, 500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }

})();
