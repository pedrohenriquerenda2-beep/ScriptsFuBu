// ==UserScript==
// @name         BitcoinTricks
// @namespace    Violentmonkey Scripts
// @version      2.6
// @description  BitcoinTricks: Bonus Roll, PTC, Shortlinks e Login no padrão FuBu/Central.
// @author       FuBu
// @match        https://bitcointricks.com/*
// @match        https://www.bitcointricks.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        unsafeWindow
// @run-at       document-idle
// @noframes
// @icon         https://bitcointricks.com/static/favicon/favicon-32x32.png
// ==/UserScript==
(function () {
    'use strict';

    const ACTION_DELAY_MS = 4000;

    const CONFIG = {
        email: '',                    // Usuário ou e-mail da BitcoinTricks.
        senha: '',                    // Senha da BitcoinTricks.
        shortlinks: [
            'Exe.io',
            'Shortox',
            'Adlink',
            'Shrink.pe',
        ],
        redirectUrl: ''                // Próxima plataforma, se Redirecionar estiver marcado.
    };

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
        function publish(msg) { status(msg); }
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
                later(() => { if (!challenge()) location.href = destination; else watchPtc(destination); }, ACTION_DELAY_MS);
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


    const KEY = 'bitcointricks_v2_';
    const $ = selector => document.querySelector(selector);
    const text = el => (el?.innerText || '').replace(/\s+/g, ' ').trim();
    const visible = el => !!el && el.isConnected && !el.closest('.d-none,[hidden]') &&
        getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' &&
        el.getClientRects().length > 0;
    const enabled = name => !!GM_getValue(KEY + name, name === 'login' ? GM_getValue('bitcointricks_login', true) : name !== 'redirect');
    let terminal = false, pending = 0, loginSent = 0, loginBlocked = false;
    let nextAction = 0, busy = false;
    let waitingAction = null, actionChecked = false;

    function actionReady(label, target) {
        actionChecked = true;
        if (waitingAction?.label !== label || waitingAction.target !== target ||
            waitingAction.href !== location.href) {
            waitingAction = { label, target, href: location.href, until: Date.now() + ACTION_DELAY_MS };
        }
        const seconds = Math.ceil((waitingAction.until - Date.now()) / 1000);
        if (seconds > 0) {
            status(label + ' em ' + seconds + 's...');
            return false;
        }
        waitingAction = null;
        return true;
    }
    let faucetBaseline = [], loginBaseline = '';
    let emptySince = 0, taskClick = false, taskClickAt = 0, linkReturned = false, linkRetryAt = 0;
    let surfClickAt = 0;
    let faucetReceiptUntil = 0;
    const FAUCET_RECEIPT_MS = 7000;
    const RECEIPT_KEY = KEY + 'faucet_receipt';
    const RETRY_KEY = KEY + 'failures';

    function status(value) {
        if (String(value).toLowerCase() === 'ptc concluído') value = FubuPS.terminal('ptc');
        if (String(value).toLowerCase() === 'shortlink concluído') value = FubuPS.terminal('shortlinks');
        if (FubuPS.status(value)) return;
        if (Date.now() < faucetReceiptUntil) value = 'Faucet Concluído';
        const box = $('#jc-status');
        if (box && box.textContent !== value) box.textContent = value;
    }
    function panel() {
        GM_addStyle(`#jc-container{position:fixed;right:8px;top:155px;width:215px;padding:12px;background:#222;color:#fff;border-radius:8px;z-index:2147483647;font:12px Arial}#jc-container label{display:block;margin:5px 0}#jc-status{border-top:1px solid #555;margin-top:9px;padding-top:8px;color:#9df7a5;line-height:1.4}#jc-container h3{font-size:14px;font-weight:normal;margin:0 0 9px;text-align:center}`);
        const box = document.createElement('div'); box.id = 'jc-container';
        const title = document.createElement('h3'); title.textContent = 'Script Criado por FuBu'; box.append(title);
        for (const [name, label] of [['faucet','Faucet'],['ptc','PTC'],['links','Links'],['login','Login'],['redirect','Redirecionar']]) {
            const row = document.createElement('label'), input = document.createElement('input');
            input.type = 'checkbox'; input.checked = enabled(name);
            input.addEventListener('change', () => {
                GM_setValue(KEY + name, input.checked);
                if (name === 'login') { loginBlocked = false; loginSent = 0; }
                if (name === 'faucet') sessionStorage.removeItem(RETRY_KEY);
                tick();
            });
            row.append(input, document.createTextNode(' ' + label)); box.append(row);
        }
        const state = document.createElement('div'); state.id = 'jc-status'; state.textContent = 'Iniciando BitcoinTricks...'; box.append(state);
        document.body.append(box);
    }
    function ready(button) {
        return visible(button) && !button.disabled && button.getAttribute('aria-disabled') !== 'true' &&
            getComputedStyle(button).pointerEvents !== 'none';
    }
    function fill(el, value) {
        if (!el || !value || el.value === value) return;
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(el, value);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function loggedIn() { return !!$('a[href*="?logout"]'); }
    const stages = ['faucet', 'ptc', 'links'];
    const paths = ['/roll.html', '/ptc.html', '/shortlinks.html'];
    function goNext(stage, delay = ACTION_DELAY_MS) {
        terminal = true;
        setTimeout(() => {
            if (stage === 'faucet' && faucetReceiptUntil) sessionStorage.removeItem(RECEIPT_KEY);
            if (stage === 'ptc') {
                sessionStorage.removeItem(KEY + 'ptc_completed');
                sessionStorage.removeItem(KEY + 'ptc_review');
                sessionStorage.removeItem(KEY + 'ptc_pending');
            }
            const index = stages.indexOf(stage);
            for (let i = index + 1; i < stages.length; i++) {
                if (enabled(stages[i])) { location.href = new URL(paths[i], location.origin).href; return; }
            }
            if (enabled('redirect') && /^https:\/\//i.test(CONFIG.redirectUrl)) {
                location.href = CONFIG.redirectUrl; return;
            }
            const first = stages.findIndex(enabled);
            if (first >= 0) {
                const resume = () => { location.href = new URL(paths[first], location.origin).href; };
                // Shortlinks são a última etapa: após a frase da Central, iniciar a próxima rodada sem espera extra.
                if (stage === 'links') resume();
                else setTimeout(resume, 60000);
            } else {
                status('Nenhuma tarefa marcada. Aguardando...');
            }
        }, Math.max(delay, faucetReceiptUntil - Date.now(), ACTION_DELAY_MS));
    }
    function finishStage(stage, message) {
        status(message); goNext(stage, 5500);
    }
    function cooldownNext() {
        const destination = enabled('ptc') ? 'PTC' : enabled('links') ? 'Links' :
            enabled('redirect') && /^https:\/\//i.test(CONFIG.redirectUrl) ? 'a próxima plataforma' : '';
        if (!destination) { finishStage('faucet', 'Faucet em cooldown. Aguardando a próxima rodada...'); return; }
        const show = seconds => status(`Faucet em cooldown. Redirecionando para ${destination} em ${seconds} segundo${seconds === 1 ? '' : 's'}...`);
        show(4);
        for (let elapsed = 1; elapsed < 4; elapsed++) setTimeout(() => show(4 - elapsed), elapsed * 1000);
        goNext('faucet', 4000);
    }
    function credited() {
        if (!pending || terminal) return;
        terminal = true; pending = 0;
        sessionStorage.removeItem(RETRY_KEY);
        sessionStorage.setItem(RECEIPT_KEY, JSON.stringify({ confirmedAt: Date.now() }));
        showFaucetReceipt();
    }
    function showFaucetReceipt() {
        terminal = true;
        faucetReceiptUntil = Date.now() + FAUCET_RECEIPT_MS;
        status('Faucet Concluído');
        goNext('faucet', FAUCET_RECEIPT_MS);
    }
    function restoreFaucetReceipt() {
        if (!['/', '/roll.html'].includes(location.pathname)) return false;
        let receipt;
        try { receipt = JSON.parse(sessionStorage.getItem(RECEIPT_KEY) || 'null'); } catch (_) { return false; }
        const age = Date.now() - Number(receipt?.confirmedAt);
        if (!receipt || !Number.isFinite(age) || age < 0 || age > 60000) {
            sessionStorage.removeItem(RECEIPT_KEY); return false;
        }
        showFaucetReceipt(); return true;
    }
    function failed() {
        if (!pending || terminal) return;
        pending = 0;
        const failures = Number(sessionStorage.getItem(RETRY_KEY) || 0) + 1;
        sessionStorage.setItem(RETRY_KEY, String(failures));
        nextAction = Date.now() + 6000;
        status(failures >= 3 ? 'Faucet: falhas repetidas. Confira o aviso do site e recarregue para tentar novamente.' : 'Faucet: tentativa recusada. Reiniciando em 6 segundos...');
        if (failures < 3) { terminal = true; setTimeout(() => location.reload(), 6000); }
    }
    // ─── LOGIN: MODAL NATIVO E reCAPTCHA ─────────────────────────
    function login() {
        if (!enabled('login')) { status('Login desativado no painel.'); return; }
        const modal = $('#loginModal');
        if (!modal) { status('Login: aguardando o modal do site...'); return; }
        if (!visible(modal)) {
            const open = $('[data-target="#loginModal"]');
            if (!ready(open)) { status('Login: aguardando botão do site...'); return; }
            if (actionReady('Login: abrindo janela', open)) open.click();
            return;
        }
        const message = text(modal.querySelector('#loginStatus'));
        if (loginSent) {
            if (message !== loginBaseline && /incorrect|invalid|failed|wrong|expired|error|2fa|pin|required/i.test(message)) loginBlocked = true;
            status(loginBlocked ? 'Login: confira o aviso do site. Desmarque e marque Login para tentar novamente.' : 'Login enviado. Aguardando entrada...'); return;
        }
        const user = modal.querySelector('input[placeholder="Username / Email"]');
        const password = modal.querySelector('input[type="password"]');
        fill(user, CONFIG.email); fill(password, CONFIG.senha);
        if (!user?.value || !password?.value) { status('Login: preencha usuário e senha.'); return; }
        const token = modal.querySelector('textarea[name="g-recaptcha-response"],input[name="g-recaptcha-response"]')?.value?.trim() || '';
        if (token.length <= 20) { status('Login: aguardando reCAPTCHA.'); return; }
        const form = modal.querySelector('form');
        const submit = form?.querySelector('button[type="submit"]');
        if (!ready(submit) || !form.reportValidity() || !actionReady('Login: entrando', submit)) return;
        loginBaseline = message; loginSent = Date.now();
        status('Login: reCAPTCHA concluído. Entrando...'); submit.click();
    }
    // ─── FAUCET: BONUS ROLL ─────────────────────────────────────
    function rollCard() {
        return Array.from(document.querySelectorAll('main .card')).find(card =>
            /^bonus roll$/i.test(text(card.querySelector('.card-header'))));
    }
    function rollMessages(card) {
        return Array.from(card.querySelectorAll('.alert,[role="alert"],.swal2-popup,.swal-modal')).filter(visible).map(text);
    }
    function rollCredit(card) {
        return rollMessages(card).some(value => value && !faucetBaseline.includes(value) &&
            !/incorrect|invalid|failed|error|not credited|please wait|locked/i.test(value) &&
            /(?:\b(?:won|earned|received|credited)\b.*\b(?:tokens?|coins?)\b)|(?:\b(?:tokens?|coins?)\b.*\b(?:added|credited|received)\b)/i.test(value));
    }
    function rollCaptchaReady(card) {
        const fields = Array.from(card.querySelectorAll('[name="g-recaptcha-response"],[name="h-captcha-response"],[name="cf-turnstile-response"]'));
        if (fields.length) return fields.some(field => field.value.trim().length > 20);
        const widget = card.querySelector('.captcha-holder,.iconcaptcha-widget,.g-recaptcha,.h-captcha,.cf-turnstile');
        if (widget) return /verification complete[.!]?/i.test(text(widget));
        return true; // Pode não haver desafio; o botão e o servidor mantêm a validação nativa.
    }
    function faucet() {
        if (!enabled('faucet')) { goNext('faucet'); return; }
        const card = rollCard();
        if (!card) { status('Faucet: aguardando o painel Bonus Roll...'); return; }
        if (pending) {
            if (rollCredit(card)) { credited(); return; }
            if (rollMessages(card).some(value => !faucetBaseline.includes(value) && /incorrect|invalid|failed|error|expired/i.test(value))) { failed(); return; }
            status('Faucet: aguardando confirmação real do crédito...'); return;
        }
        const messages = rollMessages(card);
        const requirement = messages.map(message =>
            /\byou must visit\s+(\d+)\s+more\s+shortlinks?\b/i.exec(message)
        ).find(Boolean);
        if (requirement) {
            const remaining = Number(requirement[1]);
            if (!Number.isSafeInteger(remaining) || remaining <= 0) return;
            if (!enabled('links')) {
                status(`Faucet: faltam ${remaining} Shortlink(s). Marque Links para continuar.`);
                return;
            }
            if (!actionReady('Faucet: abrindo Shortlinks', remaining)) return;
            sessionStorage.removeItem(KEY + 'link_pending');
            remember('faucet_link_quota', { remaining });
            location.assign(new URL('/shortlinks.html', location.origin).href);
            return;
        }
        if (messages.some(message => /bonus roll locked!/i.test(message))) {
            status('Faucet bloqueada: quantidade de Shortlinks indisponível.');
            return;
        }
        sessionStorage.removeItem(KEY + 'faucet_link_quota');
        const cooldown = rollMessages(card).some(value => /(?:come back in|claim again in|next roll in|roll again in)/i.test(value) && /\d/.test(value));
        if (cooldown) { cooldownNext(); return; }
        if (Number(sessionStorage.getItem(RETRY_KEY) || 0) >= 3) { status('Faucet: falhas repetidas. Desmarque e marque Faucet para tentar novamente.'); return; }
        if (Date.now() < nextAction) return;
        const button = Array.from(card.querySelectorAll('button,input[type="submit"]')).find(el =>
            /^roll\s*&\s*win(?:\b|$)/i.test(text(el) || el.value || ''));
        if (!button) { status('Faucet: aguardando o botão Roll & Win desbloqueado.'); return; }
        if (!rollCaptchaReady(card)) { status('Faucet: aguardando o CAPTCHA do Bonus Roll.'); return; }
        if (!ready(button)) { status('Faucet: aguardando liberação nativa do Roll & Win.'); return; }
        const form = button.closest('form');
        if (form && !form.reportValidity()) return;
        if (!actionReady('Faucet: Roll & Win', button)) return;
        faucetBaseline = rollMessages(card); pending = Date.now();
        status('Faucet: clicando em Roll & Win...'); button.click();
    }
    function remember(key, data) { sessionStorage.setItem(KEY + key, JSON.stringify(data)); }
    function recalled(key) {
        try { return JSON.parse(sessionStorage.getItem(KEY + key) || 'null'); } catch (_) { return null; }
    }
    function shortlinkRows() {
        const table = Array.from(document.querySelectorAll('table')).find(el => /Views Left/i.test(text(el.querySelector('thead'))));
        if (!table) return null;
        return Array.from(table.querySelectorAll('tbody tr')).map(row => {
            const cells = row.querySelectorAll('td');
            const name = text(cells[0]).toLowerCase();
            const allowed = CONFIG.shortlinks.some(value => value.toLowerCase() === name);
            if (!allowed) row.style.display = 'none';
            const count = text(cells[2]).match(/^(\d+)\s*\/\s*(\d+)$/);
            return { row, name, remaining: count ? Number(count[1]) : null,
                button: row.querySelector('button[onclick*="goShortlink("]'), allowed };
        }).filter(item => item.allowed);
    }
    function ptc() {
        if (!enabled('ptc')) { goNext('ptc'); return; }
        sessionStorage.removeItem(KEY + 'ptc_review');
        const blocks = Array.from(document.querySelectorAll('.website_block'));
        const first = blocks.map(block => ({ block, button: block.querySelector('button[onclick*="opensite("]') }))
            .find(item => !item.block.classList.contains('visited') && ready(item.button));
        if (!first) {
            // The page itself, not just a missing button, must have finished loading.
            if (!document.querySelector('.infobox') || document.readyState === 'loading') {
                status('PTC: aguardando a lista de anúncios...'); return;
            }
            if (!emptySince) emptySince = Date.now();
            if (Date.now() - emptySince < 5000) { status('PTC: verificando disponibilidade...'); return; }
            const completed = Number(recalled('ptc_completed') || 0);
            status(completed > 0 ? 'PTC Concluído' : 'Nenhum PTC disponível');
            goNext('ptc', completed > 0 ? 5500 : 4000); return;
        }
        emptySince = 0;
        if (taskClick) return;
        if (typeof unsafeWindow.opensite !== 'function') { status('PTC: aguardando a função de abertura do site...'); return; }
        if (!actionReady('PTC: abrindo anúncio', first.button)) return;
        taskClick = true;
        status('PTC: abrindo ' + text(first.block.querySelector('.website_title')) + ' na mesma aba...');
        // Preserve the current server key and native URL. Do not mark an ad as visited at launch.
        const originalOpen = unsafeWindow.open, originalRemove = unsafeWindow.remove;
        let navigated = false;
        const id = first.block.id;
        const intercept = function (address, ...args) {
            let url;
            try { url = new URL(address, location.href); } catch (_) { return originalOpen.call(this, address, ...args); }
            if (['bitcointricks.com', 'www.bitcointricks.com'].includes(url.hostname) && ['/surf.php', '/surf', '/surf/'].includes(url.pathname) && url.searchParams.get('sid') === id) {
                url.protocol = 'https:';
                navigated = true;
                remember('ptc_pending', { id, at: Date.now() });
                remember('ptc_review', { id, at: Date.now() });
                location.href = url.href;
                return null;
            }
            return originalOpen.call(this, address, ...args);
        };
        unsafeWindow.open = intercept;
        if (typeof originalRemove === 'function') unsafeWindow.remove = function (ad) {
            if (navigated && String(ad) === id) return;
            return originalRemove.apply(this, arguments);
        };
        try { first.button.click(); }
        finally {
            if (unsafeWindow.open === intercept) unsafeWindow.open = originalOpen;
            if (typeof originalRemove === 'function') unsafeWindow.remove = originalRemove;
        }
        if (!navigated) { taskClick = false; nextAction = Date.now() + 3000; status('PTC: abertura não confirmada. Aguardando o site...'); }
    }
    function surf() {
        const area = $('.surfbar #status');
        if (!area) { status('PTC: aguardando a barra do Surf...'); return; }
        const message = text(area);
        const rejected = /\b(?:error|incorrect|invalid|failed|unsuccessful|not|unable|denied)\b|please wait|confirm.*robot/i.test(message);
        const positive = /(?:\b(?:bits|coins|tokens?|satoshi|balance|account)\b.*\b(?:credited|added|received)\b)|(?:\b(?:credited|earned|received|added)\b.*\b(?:bits|coins|tokens?|satoshi|balance|account)\b)|\b(?:visit|view|advertisement|ad)\b.*\b(?:successfully (?:validated|completed)|validated successfully)\b/i.test(message);
        if (visible(area) && !rejected && positive) {
            terminal = true;
            const previous = recalled('ptc_pending');
            const sid = new URL(location.href).searchParams.get('sid');
            if (previous && previous.id === sid && Date.now() >= previous.at && Date.now() - previous.at < 1800000) {
                FubuPS.confirm('ptc', previous.id + ':' + previous.at);
                remember('ptc_completed', Number(recalled('ptc_completed') || 0) + 1);
                sessionStorage.removeItem(KEY + 'ptc_pending');
            }
            remember('ptc_review', { id: sid, at: Date.now() });
            status('PTC: crédito do anúncio confirmado. Voltando à lista...');
            setTimeout(() => { location.href = new URL('/ptc.html', location.origin).href; }, ACTION_DELAY_MS);
            return;
        }
        const modal = $('#validateVisit');
        if (visible(modal)) { status('PTC: aguardando a verificação no modal do anúncio.'); return; }
        // Only click native controls in the site's Surf bar, never inside the advertisement iframe or CAPTCHA.
        const controls = Array.from(document.querySelectorAll('.surfbar #status button,.surfbar #status a,.surfbar #progress button,.surfbar #progress a'));
        const button = controls.find(el => ready(el) && /^(?:please\s+)?(?:verify|validate|continue|confirm|click here)(?:\b|$)/i.test(text(el)));
        if (button && enabled('ptc') && Date.now() - surfClickAt > 3000) {
            if (!actionReady('PTC: abrindo verificação', button)) return;
            surfClickAt = Date.now(); status('PTC: abrindo a verificação do anúncio...'); button.click(); return;
        }
        status(rejected && /error|failed|invalid|incorrect/i.test(message) ?
            'PTC: o site recusou a verificação. Confira o aviso do anúncio.' :
            'PTC: aguardando o contador, a verificação e a confirmação do crédito...');
    }
    function links() {
        const quota = recalled('faucet_link_quota');
        if (quota && (!enabled('links') || !enabled('faucet'))) {
            status('Links: marque Faucet e Links para retomar o desbloqueio.');
            return;
        }
        if (!enabled('links')) { goNext('links'); return; }
        if (quota?.remaining === 0) {
            if (!actionReady('Links: retornando à Faucet', '/roll.html')) return;
            status('Links necessários concluídos. Retornando à Faucet...');
            location.assign(new URL('/roll.html', location.origin).href);
            return;
        }
        if (quota?.unconfirmed) {
            status('Links: crédito não confirmado. Volte à Faucet para conferir quantos faltam.');
            return;
        }
        const rows = shortlinkRows();
        if (!rows) { status('Links: aguardando a tabela de Shortlinks...'); return; }
        if (!linkReturned) {
            linkReturned = true;
            const previous = recalled('link_pending');
            if (previous && Date.now() - previous.at >= 0 && Date.now() - previous.at < 86400000) {
                const row = rows.find(item => item.name === previous.name);
                if (row && row.remaining !== null && row.remaining < previous.remaining) {
                    FubuPS.confirm('shortlinks', previous.name + ':' + previous.at);
                    if (quota) {
                        quota.remaining = Math.max(0, quota.remaining - 1);
                        remember('faucet_link_quota', quota);
                    } else {
                        remember('link_success', true);
                    }
                } else if (quota) {
                    quota.unconfirmed = true;
                    remember('faucet_link_quota', quota);
                } else {
                    linkRetryAt = Date.now() + 15000;
                    status('Links: retorno sem crédito confirmado. Nova tentativa em 15 segundos...');
                }
            }
            sessionStorage.removeItem(KEY + 'link_pending');
            if (quota && (quota.remaining === 0 || quota.unconfirmed)) return;
        }
        if (taskClick) {
            const modal = $('#goShortlink');
            if (visible(modal)) { status('Links: aguardando a verificação no modal do Shortlink.'); return; }
            if (Date.now() - taskClickAt < 10000) return;
            if (quota) {
                quota.unconfirmed = true;
                remember('faucet_link_quota', quota);
                status('Links: crédito não confirmado. Volte à Faucet para conferir quantos faltam.');
                return;
            }
            taskClick = false; linkRetryAt = Date.now() + 15000;
        }
        if (Date.now() < linkRetryAt) return;
        const available = rows.filter(item => (quota ? item.remaining > 0 : item.remaining !== 0) && ready(item.button));
        if (!available.length) {
            if (!emptySince) emptySince = Date.now();
            if (Date.now() - emptySince < 5000) { status('Links: verificando disponibilidade...'); return; }
            if (quota) {
                status(`Links: faltam ${quota.remaining}, mas não há Shortlinks permitidos disponíveis.`);
                return;
            }
            const hadSuccess = recalled('link_success') === true;
            sessionStorage.removeItem(KEY + 'link_success');
            finishStage('links', hadSuccess ? 'Shortlink Concluído' : 'Nenhum Shortlink disponível'); return;
        }
        emptySince = 0;
        if (typeof unsafeWindow.goShortlink !== 'function') { status('Links: aguardando a função de abertura do site...'); return; }
        const first = available[0];
        if (!actionReady('Links: abrindo ' + first.name, first.button)) return;
        taskClick = true; taskClickAt = Date.now();
        if (first.remaining !== null) remember('link_pending', { name: first.name, remaining: first.remaining, at: Date.now() });
        status('Links: abrindo ' + first.name + '...');
        // Native goShortlink opens the CBCaptcha modal and then uses location.replace.
        first.button.click();
    }
    function returnToPtcListBeforeLinks() {
        if (location.pathname !== '/shortlinks.html' || !enabled('ptc') || recalled('faucet_link_quota')) return false;
        const review = recalled('ptc_review');
        if (!review) return false;
        const age = Date.now() - Number(review.at);
        if (!Number.isFinite(age) || age < 0 || age > 1800000) {
            sessionStorage.removeItem(KEY + 'ptc_review'); return false;
        }
        if (!actionReady('PTC: retornando à lista', '/ptc.html')) return true;
        terminal = true;
        status('PTC: retornando à lista para conferir os anúncios antes dos Shortlinks...');
        location.replace(new URL('/ptc.html', location.origin).href);
        return true;
    }
    function returnFromShortlinkSuccess() {
        const successPath = /^\/shortlinks\/success(?:\.html)?\/?$/i;
        if (!successPath.test(location.pathname)) return false;
        terminal = true;
        status('Links: retornando à lista de Shortlinks em 4 segundos...');
        // Manter a tentativa: na lista, a redução das visitas confirma o crédito.
        setTimeout(() => {
            if (successPath.test(location.pathname)) {
                location.replace(new URL('/shortlinks.html', location.origin).href);
            }
        }, ACTION_DELAY_MS);
        return true;
    }
    function tick() {
        if (busy || terminal) return;
        busy = true;
        actionChecked = false;
        try {
            if (document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title)) return;
            if (returnToPtcListBeforeLinks()) return;
            if (returnFromShortlinkSuccess()) return;
            if (['/surf.php', '/surf', '/surf/'].includes(location.pathname)) { surf(); return; }
            if (!loggedIn()) { login(); return; }
            loginSent = 0;
            if (location.pathname === '/') {
                const first = stages.findIndex(enabled);
                if (first >= 0 && actionReady('Abrindo a primeira tarefa', paths[first])) {
                    terminal = true;
                    location.href = new URL(paths[first], location.origin).href;
                }
                return;
            }
            if (location.pathname === '/roll.html') faucet();
            else if (location.pathname === '/ptc.html') { if (Date.now() >= nextAction) ptc(); }
            else if (location.pathname === '/shortlinks.html') links();
            else status('Aguardando uma página de tarefa da BitcoinTricks.');
        } catch (_) { status('Aguardando os elementos da BitcoinTricks...'); }
        finally {
            if (!actionChecked) waitingAction = null;
            busy = false;
        }
    }
    panel();
    if (!restoreFaucetReceipt()) tick();
    setInterval(tick, 700);
})();
