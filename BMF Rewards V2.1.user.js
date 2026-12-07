// ==UserScript==
// @name         BMF Rewards
// @namespace    Violentmonkey Scripts
// @match        https://www.beermoneyforum.com/*
// @version      2.1
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @icon         data:image/png;base64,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
// @author       FuBu
// @description  Painel flutuante + Login + Faucet + PTC + Links + Redirecionamento
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    // ─── CONFIGURAÇÃO ──────────────────────────────────────────────
    const ACTION_DELAY_MS = 4000;
    const redirectUrl = '';
    const EMAIL = '';
    const SENHA = '';

    const wordsToFind = [
        'ShrinkEarn', 'exe', 'cuty', 'clksh', 'adlinkclick',
        'fclc', 'tmearn', 'mitly', 'shrinkmeio'];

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
            if (isLinksSuccessPage() || u.searchParams.get('page') === 'shortlinks') return 'shortlinks';
            if (u.searchParams.get('page') === 'ptc' || path === '/rewards/surf.php') return 'ptc';
            if (/shortlink|\/links(?:\/|$)|\/shortlink(?:\.|\/|$)/.test(path) || u.searchParams.has('short')) return 'shortlinks';
            if (/\/ptc|\/surf|\/ads(?:\/|$)/.test(path) || /ads|view/.test(u.searchParams.get('frame') || '') || /ads/.test(u.searchParams.get('frameless') || '')) return 'ptc';
            return '';
        }
        function listPage(task) {
            const u = new URL(location.href), path = u.pathname.toLowerCase();
            if (u.searchParams.get('page') === task) return true;
            return task === 'ptc' ? /^\/(?:ptc(?:\.html)?|ads)\/?$/.test(path) || u.searchParams.get('frame') === 'ads' || u.searchParams.get('frameless') === 'ads' :
                /^\/(?:links|shortlinks?(?:\.html)?)\/?$/.test(path) || u.searchParams.get('short') === 'links';
        }
        function visible(el) { return !!el && !el.closest('#jc-container,#fubu-panel,#fubu-ps-session') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
        function nativeMessages(task) {
            const nodes = [...document.querySelectorAll('.alert,.alert-success,.swal2-popup,[role="alert"],.surfbar #status,#ptcad .vtxt,#status')];
            const values = nodes.filter(visible).map(el => norm(el.textContent));
            if (task === 'shortlinks' && isLinksSuccessPage()) {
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
            const countText = norm(card?.matches('tr') ? card.cells[2]?.textContent :
                card?.querySelector('.link-rmn,.badge-info,.badge-dark,.badge')?.textContent);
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
                const matching = cards.filter(card => {
                    if (!p.nativeId) return norm(card.querySelector('.card-title,h4,td')?.textContent) === p.name;
                    if (card.id === p.nativeId) return true;
                    const button = card.matches('tr') && card.querySelector('button[onclick^="goShortlink("]');
                    return !!button && metadata(button).nativeId === p.nativeId;
                });
                if (matching.length === 1) {
                    const m = /^(\d+)\s*\/\s*\d+$/.exec(norm(matching[0].matches('tr') ? matching[0].cells[2]?.textContent :
                        matching[0].querySelector('.link-rmn,.badge-info,.badge-dark,.badge')?.textContent));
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
            return location.pathname === '/rewards/surf.php';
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
            location.replace(URLS.ptc);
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
    let loginOpening = false;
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
        console.log('[BMF Rewards]', text);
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
            var isChecked = await GM_getValue('bmf-rewards-' + checklistItems[i], checklistItems[i] !== 'Redirecionar');

            var label = document.createElement('label');
            var checkbox = document.createElement('input');

            checkbox.type = 'checkbox';
            checkbox.checked = isChecked;
            checkbox.dataset.idx = i;

            checkbox.addEventListener('change', function () {
                GM_setValue('bmf-rewards-' + checklistItems[Number(this.dataset.idx)], this.checked);
            });

            label.append(checkbox, document.createTextNode(' ' + checklistItems[i]));
            checklistDiv.appendChild(label);
        }
    }

    async function isEnabled(name) {
        var index = checklistItems.indexOf(name);
        if (index === -1) return false;
        return await GM_getValue('bmf-rewards-' + name, name !== 'Redirecionar');
    }

    // ─── HELPERS ───────────────────────────────────────────────────
    function currentPageIs(page) {
        return new URL(location.href).searchParams.get('page') === page;
    }

    function isHomePage() {
        return /^\/rewards\/?$/.test(location.pathname) && !new URL(location.href).searchParams.has('page');
    }

    function loginTrigger() {
        const controls = document.querySelectorAll('a[data-target="#loginModal"], button[data-target="#loginModal"], a[data-bs-target="#loginModal"], button[data-bs-target="#loginModal"]');
        return [...controls].find(control => control.getClientRects().length &&
            getComputedStyle(control).visibility === 'visible' &&
            !control.matches(':disabled, [aria-disabled="true"]'));
    }

    // ─── LOGIN ─────────────────────────────────────────────────────
    function loginModalAberto() {
        var modal = document.getElementById('loginModal');
        return modal && modal.classList.contains('show');
    }

    function abrirLoginModal(loginBtn) {
        if (loginBtn && !loginOpening) {
            loginOpening = true;
            setStatus('Login: abrindo modal em 4s...');
            setTimeout(async () => {
                try {
                    if (await isEnabled('Login') && loginBtn.isConnected && loginBtn.getClientRects().length &&
                        loginTrigger() === loginBtn && !loginModalAberto()) loginBtn.click();
                } finally {
                    loginOpening = false;
                }
            }, ACTION_DELAY_MS);
            return true;
        }
        return false;
    }

    function fillLoginAndSubmit(trigger) {
        if (loginSubmitted) return;

        if (!loginModalAberto()) {
            abrirLoginModal(trigger);
            return;
        }

        const form = document.querySelector('#loginModal form');
        const username = form?.querySelector('input[placeholder="Username / Email"]');
        const password = form?.querySelector('input[type="password"]');
        if (!username || !password) return;
        if (EMAIL && !username.value) username.value = EMAIL;
        if (SENHA && !password.value) password.value = SENHA;
        if (!username.value || !password.value) {
            setStatus('Login: configure email e senha no início do script.');
            return;
        }
        if (!hasCaptchaResponse(form)) {
            setStatus('Login: aguardando reCAPTCHA ou hCaptcha.');
            return;
        }

        var submitBtn = document.querySelector('#loginModal button[type="submit"]');
        if (submitBtn) {
            loginSubmitted = true;
            setStatus('Login: entrando em 4s...');
            setTimeout(async function () {
                if (await isEnabled('Login') && loginModalAberto() && submitBtn.isConnected && !submitBtn.disabled &&
                    hasCaptchaResponse(form) && form.checkValidity()) submitBtn.click();
                else loginSubmitted = false;
            }, ACTION_DELAY_MS);
        }
    }

    // ─── URLS DAS PÁGINAS ─────────────────────────────────────────
    const URLS = {
        faucet: 'https://www.beermoneyforum.com/rewards/?page=roll',
        ptc: 'https://www.beermoneyforum.com/rewards/?page=ptc',
        links: 'https://www.beermoneyforum.com/rewards/?page=shortlinks'
    };

    // ─── REDIRECIONAMENTO COM CONTAGEM REGRESSIVA ─────────────────
    function contagemRegressiva(motivo, destino, url) {
        if (redirectScheduled) return;
        redirectScheduled = true;

        var segundos = ACTION_DELAY_MS / 1000;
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

    const FAUCET_LINK_QUOTA = 'bmf_rewards_faucet_link_quota';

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

    function hasCaptchaResponse(form) {
        return [...form.querySelectorAll('[name="g-recaptcha-response"],[name="h-captcha-response"],[name="cf-turnstile-response"]')]
            .some(field => field.value?.trim());
    }

    function rollButton() {
        const card = [...document.querySelectorAll('main .card')].find(el =>
            /^Bonus Roll$/i.test(el.querySelector('.card-header')?.textContent.trim() ?? ''));
        const scope = card ?? document.querySelector('main #claimFaucet');
        if (!scope) return null;

        return [...scope.querySelectorAll('button, input[type="submit"], input[type="button"]')].find(button =>
            (button.id === 'rollFaucet' || /^roll\s*&\s*win(?:\s*[!›»])?$/i.test((button.value || button.textContent).trim())) &&
            button.getClientRects().length && getComputedStyle(button).visibility === 'visible' &&
            !button.matches(':disabled,[aria-disabled="true"],.disabled'));
    }

    function rollCaptchaReady(button) {
        const scope = button.closest('main .card') ?? button.form ?? button.closest('#claimFaucet');
        if (!scope) return false;
        if (hasCaptchaResponse(scope)) return true;

        const icon = scope.querySelector('.iconcaptcha-widget');
        if (icon && /verification complete[.!]?/i.test(icon.innerText || '')) return true;

        const challenge = scope.querySelector(
            '.captcha-holder, .g-recaptcha, .h-captcha, .cf-turnstile, .iconcaptcha-widget, ' +
            'iframe[src*="recaptcha"], iframe[src*="hcaptcha"], iframe[src*="challenges.cloudflare.com"], ' +
            '[name="g-recaptcha-response"], [name="h-captcha-response"], [name="cf-turnstile-response"], ' +
            '[name="_iconcaptcha-token"]'
        );
        return !challenge;
    }

    const rollPendingKey = 'bmf_rewards_roll_pending';
    function previousRoll() {
        return [...document.querySelectorAll('main small')].map(node => node.textContent.trim())
            .find(text => /your previous roll was .*you won.*faucet tokens/i.test(text)) || '';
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

        let pending;
        try { pending = JSON.parse(sessionStorage.getItem(rollPendingKey)); } catch (_) {}
        const creditPending = pending && Date.now() - pending.at < 120000;
        const result = previousRoll();
        if (creditPending && (isFaucetSuccess() ||
            (result && result !== pending.result && isFaucetCooldown()))) {
            sessionStorage.removeItem(rollPendingKey);
            faucetSuccessDetected = true;
            setStatus('Faucet Concluído');
            setTimeout(() => redirectFaucetToNext('Faucet concluída!'), 5500);
        }
        if (faucetSuccessDetected) return;
        if (isFaucetCooldown()) { redirectFaucetToNext('Faucet em cooldown.'); return; }
        if (creditPending) { setStatus('Faucet: aguardando crédito.'); return; }

        const button = rollButton();
        if (!button) {
            setStatus('Faucet: aguardando Roll & Win habilitado.');
            return;
        }
        if (!rollCaptchaReady(button)) {
            setStatus('Faucet: aguardando captcha resolvido.');
            return;
        }
        if (faucetRollClicked) return;
        faucetRollClicked = true;
        setStatus('Faucet: Roll & Win em 4s...');
        setTimeout(async () => {
            faucetRollClicked = false;
            if (!(await isEnabled('Faucet')) || rollButton() !== button ||
                !rollCaptchaReady(button) || (button.form && !button.form.checkValidity())) return;
            sessionStorage.setItem(rollPendingKey, JSON.stringify({ at: Date.now(), result: previousRoll() }));
            button.click();
        }, ACTION_DELAY_MS);
    }

    // ─── PTC FLOW ───────────────────────────────────────────────
    const PTC_UNAVAILABLE_CONFIRM_MS = 5000;
    let ptcUnavailableSince = 0;
    let ptcRedirectScheduled = false;
    let ptcClickScheduled = false;

    // Padrão FuBu v4.0 — 'PTC Concluído' aparece na lista de PTC logo após a chegada do surf
    // (o redirecionamento do surf é imediato, senão o site muda de página e o script se perde)
    const PTC_DONE_KEY = 'bmf_rewards_ptc_done';
    let ptcDoneChecked = false;
    let ptcHoldUntil = 0;

    function isPTCPage() {
        return currentPageIs('ptc');
    }

    let hiddenLastPTCBlock;

    function getAvailablePTCBlocks() {
        const blocks = [...document.querySelectorAll('.website_block')];
        const lastBlock = blocks.pop();
        if (hiddenLastPTCBlock !== lastBlock) {
            hiddenLastPTCBlock?.classList.remove('cfg-ptc-last-card');
            lastBlock?.classList.add('cfg-ptc-last-card');
            hiddenLastPTCBlock = lastBlock;
        }

        return blocks.filter(block => {
            const button = block.querySelector('button[onclick^="opensite("]');
            return block.getClientRects().length && button && !button.disabled;
        });
    }

    function interceptarOpensite() {
        if (unsafeWindow._opensiteIntercepted) return;
        unsafeWindow._opensiteIntercepted = true;

        var original = unsafeWindow.opensite;
        unsafeWindow.opensite = function (id, title) {
            console.log('[BMF Rewards] opensite interceptado id:', id);

            var _windowOpen = unsafeWindow.open;
            unsafeWindow.open = function (url) {
                console.log('[BMF Rewards] window.open interceptado:', url);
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

        const available = getAvailablePTCBlocks();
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

                setStatus('PTC: ' + available.length + ' disponível(is). Clicando em "' + titleText + '" em 4s...');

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
                }, ACTION_DELAY_MS);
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
        return location.pathname === '/rewards/surf.php';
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
        FubuPS.watchPtc("https://www.beermoneyforum.com/rewards/?page=ptc");
    }

    // ─── LINKS / SHORTLINKS FLOW ──────────────────────────────────
    let linksClickScheduled = false;
    let linksRedirectScheduled = false;
    let linksSuccessHandled = false;

    // Flag de sessão: marca que um shortlink foi clicado nesta aba (padrão FuBu v4.0)
    const SL_DONE_KEY = 'bmf_rewards_sl_done';

    function isLinksPage() {
        return currentPageIs('shortlinks');
    }

    function isLinksSuccessPage() {
        return /\bShortlink Result\s*$/i.test(document.title) ||
            /^\/rewards\/shortlinks?\/success(?:\.html)?\/?$/.test(location.pathname);
    }

    let shortlinkRewardSent = false, shortlinkRewardScheduled = false;
    function claimShortlinkReward(form, button, delayElapsed = false) {
        if (shortlinkRewardSent) return;
        const selector = form.querySelector('select#toggleCaptcha[name="captcha"]');
        const recaptcha = form.querySelector('#captcha_0');
        if (!selector || !recaptcha || ![...selector.options].some(option =>
            option.value === '0' && /^reCaptcha$/i.test(option.textContent.trim()))) return;
        if (selector.value !== '0') {
            selector.value = '0';
            selector.dispatchEvent(new Event('change', { bubbles: true }));
            return;
        }
        const responses = recaptcha.querySelectorAll('[name="g-recaptcha-response"]');
        if (![...responses].some(field => field.value?.trim())) {
            setStatus('Links: aguardando a resolução do reCAPTCHA.');
            return;
        }
        if (button.matches(':disabled,[aria-disabled="true"]') || !button.getClientRects().length ||
            form.method.toLowerCase() !== 'post' || new URL(form.action).origin !== location.origin ||
            !form.checkValidity()) return;

        if (!delayElapsed) {
            if (shortlinkRewardScheduled) return;
            shortlinkRewardScheduled = true;
            setStatus('Links: enviando Claim Reward em 4s...');
            setTimeout(async () => {
                try {
                    if (await isEnabled('Links') && isLinksSuccessPage() && form.isConnected &&
                        button.isConnected && button.form === form) claimShortlinkReward(form, button, true);
                } finally {
                    shortlinkRewardScheduled = false;
                }
            }, ACTION_DELAY_MS);
            return;
        }

        shortlinkRewardSent = true;
        setStatus('Links: enviando Claim Reward…');
        button.click();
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
                var btn = row.querySelector('button[onclick^="goShortlink("]');
                const count = /^(\d+)\s*\/\s*\d+$/.exec(cells[2]?.textContent.trim() ?? '');
                if (btn && !btn.matches(':disabled,[aria-disabled="true"]') &&
                    btn.getClientRects().length && (!count || Number(count[1]) > 0)) {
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
            contagemRegressiva('Links necessários confirmados.', 'Faucet', URLS.faucet);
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
        setStatus('Links: faltam ' + quota.remaining + '. Abrindo ' + first.name + ' em 4s...');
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
        }, ACTION_DELAY_MS);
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
                setStatus('Links: ' + available.length + ' disponível(is). Clicando em "' + first.name + '" em 4s...');

                setTimeout(async function () {
                    if (!isLinksPage() || !(await isEnabled('Links')) ||
                        filterAndGetAvailable()[0]?.button !== first.button) {
                        linksClickScheduled = false;
                        return;
                    }
                    setStatus('Links: clicando em "' + first.name + '"...');
                    try { sessionStorage.setItem(SL_DONE_KEY, '1'); } catch (e) {}
                    first.button.click();
                }, ACTION_DELAY_MS);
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

        if (window.top === window.self && /^\/rewards(?:\/|$)/.test(location.pathname)) {
            const trigger = loginTrigger();
            if (trigger || loginModalAberto()) {
                if (config.login) fillLoginAndSubmit(trigger);
                else setStatus('Login desativado no painel.');
                return;
            }
        }

        // Links success page
        if (isLinksSuccessPage()) {
            const button = document.querySelector('form button[type="submit"][name="claim"]');
            if (button && /^Claim Reward$/i.test(button.textContent.trim())) {
                if (config.links) claimShortlinkReward(button.form, button);
                else setStatus('Links desativado no painel.');
                return;
            }
            const quota = getFaucetLinkQuota();
            if (quota?.attempt) confirmFaucetLink(quota);
            if (!linksSuccessHandled) {
                if (!FubuPS.detectCredit('shortlinks')) { setStatus('Links: aguardando confirmação real do crédito...'); return; }
                linksSuccessHandled = true;
                setStatus('Links: crédito confirmado. Voltando para a lista...');
                setTimeout(function () {
                    contagemRegressiva('Shortlink:', 'Links', URLS.links);
                }, ACTION_DELAY_MS);
            }
            return;
        }

        // Surf page — prioridade máxima
        if (isSurfPage()) {
            surfFlow();
            return;
        }

        if (isHomePage()) {
            redirectToNext('Já logado!');
            return;
        }

        // Dashboard
        if (currentPageIs('dashboard')) {
            redirectToNext('Dashboard:');
            return;
        }

        // Faucet
        if (currentPageIs('roll') && config.faucet) {
            await faucetFlow();
            return;
        }

        if (currentPageIs('roll') && !config.faucet) {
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
        if (!/^\/rewards(?:\/|$)/.test(location.pathname) && !isLinksSuccessPage()) return;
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
