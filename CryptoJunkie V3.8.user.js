// ==UserScript==
// @name         CryptoJunkie
// @namespace    Violentmonkey Scripts
// @match        https://cryptojunkie.net/*
// @version      3.8
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @icon         https://cryptojunkie.net/static/favicon/favicon-32x32.png
// @author       FuBu
// @description  Painel flutuante + Login + Faucet + PTC + Links + Redirecionamento
// @run-at       document-start
// @grant        unsafeWindow
// ==/UserScript==

(function () {
    'use strict';

    // ─── CONFIGURAÇÃO ──────────────────────────────────────────────
    const redirectUrl = 'https://litepick.io/faucet.php/';
    const email = '';
    const pw = '';
    const wordsToFind = ['Exe', 'Cuty', 'Shortox', 'Tmearn','FcLc','Clk','Shrink','Mitly']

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
            return location.hostname === 'cryptojunkie.net' && /^\/surf(?:\.php|\/|$)/i.test(location.pathname);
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



    const checklistItems = ['Faucet', 'PTC', 'Links', 'Login', 'Redirecionar'];

    let loginSubmitted = false;
    let lastStatus = '';

    // ─── WATCHDOG: recarrega após 2 minutos de inatividade ────────
    let ultimaAtividade = Date.now();

    setInterval(function () {
        const inativo = Date.now() - ultimaAtividade;
        if (inativo >= 120000) {
            console.log('[CryptoJunkie] 2 minutos de inatividade! Recarregando...');
            setStatus('Inatividade detectada. Recarregando...');
            location.reload();
        }
    }, 10000);

    function registrarAtividade() {
        ultimaAtividade = Date.now();
    }

    // ─── STATUS ────────────────────────────────────────────────────
    function setStatus(text) {
        if (String(text).toLowerCase() === 'ptc concluído') text = FubuPS.terminal('ptc');
        if (String(text).toLowerCase() === 'shortlink concluído') text = FubuPS.terminal('shortlinks');
        if (FubuPS.status(text)) return;
        if (text === lastStatus) return;
        lastStatus = text;
        registrarAtividade();
        const el = document.getElementById('jc-status');
        if (el) el.textContent = text;
        console.log('[CryptoJunkie]', text);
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

        const panel = document.createElement('div');
        panel.id = 'jc-container';
        panel.innerHTML = `
            <h3>Script Criado por FuBu</h3>
            <div id="jc-checklist"></div>
            <div id="jc-status">Aguardando...</div>
        `;

        document.body.appendChild(panel);

        const checklistDiv = document.getElementById('jc-checklist');

        for (let i = 0; i < checklistItems.length; i++) {
            const isChecked = await GM_getValue('check_' + i, false);

            const label = document.createElement('label');
            const checkbox = document.createElement('input');

            checkbox.type = 'checkbox';
            checkbox.checked = isChecked;

            checkbox.addEventListener('change', function () {
                GM_setValue('check_' + i, checkbox.checked);
            });

            label.append(checkbox, document.createTextNode(' ' + checklistItems[i]));
            checklistDiv.appendChild(label);
        }
    }

    async function isEnabled(name) {
        const index = checklistItems.indexOf(name);
        if (index === -1) return false;
        return await GM_getValue('check_' + index, false);
    }

    // ─── HELPERS ───────────────────────────────────────────────────
    function currentPathIs(path) {
        return window.location.pathname === path || window.location.pathname === path + '/';
    }

    function currentPathStartsWith(path) {
        return window.location.pathname.startsWith(path);
    }

    // ─── LOGIN ─────────────────────────────────────────────────────
    function isHomePage() {
        return currentPathIs('/') || currentPathIs('');
    }

    function loginTrigger() {
        const controls = document.querySelectorAll('a[data-target="#loginModal"], button[data-target="#loginModal"], a[data-bs-target="#loginModal"], button[data-bs-target="#loginModal"]');
        return [...controls].find(control => control.getClientRects().length &&
            getComputedStyle(control).visibility === 'visible' &&
            !control.matches(':disabled, [aria-disabled="true"]'));
    }

    function loginModalAberto() {
        const modal = document.getElementById('loginModal');
        return modal && modal.classList.contains('show');
    }

    function loginChallengeActive() {
        return !!document.querySelector('#challenge-form,#cf-challenge-running') || /just a moment/i.test(document.title);
    }

    function fillLoginAndSubmit(trigger) {
        if (loginSubmitted) return;

        // Abre o modal se não estiver aberto
        if (!loginModalAberto()) {
            if (trigger) {
                trigger.click();
                setStatus('Login: abrindo modal...');
            }
            return;
        }

        // Busca campos pelo placeholder (mais estável que IDs ofuscados)
        const usernameInput = document.querySelector('#loginModal input[placeholder="Username / Email"]');
        const passwordInput = document.querySelector('#loginModal input[type="password"]');

        if (!usernameInput || !passwordInput) {
            setStatus('Login: aguardando campos...');
            return;
        }

        // Preenche campos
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

        setStatus('Login: credenciais preenchidas! Selecionando Cloudflare...');

        // Seleciona Cloudflare Turnstile no dropdown de captcha
        const captchaSelect = document.querySelector('#loginModal select');
        if (captchaSelect && captchaSelect.value !== '2') {
            captchaSelect.value = '2';
            captchaSelect.dispatchEvent(new Event('change', { bubbles: true }));
            setStatus('Login: Cloudflare selecionado. Aguardando solução...');
            return;
        }

        // Verifica se Turnstile foi resolvido
        const turnstileResponse = document.querySelector('#loginModal input[name="cf-turnstile-response"]');
        if (!turnstileResponse || turnstileResponse.value.length < 20) {
            setStatus('Login: aguardando Cloudflare...');
            return;
        }

        // Clica no botão Login do modal
        const submitBtn = document.querySelector('#loginModal button[type="submit"]');

        if (submitBtn) {
            loginSubmitted = true;
            setStatus('Login: entrando...');
            setTimeout(async function () {
                if (!(await isEnabled('Login')) || loginChallengeActive() || !loginModalAberto() ||
                    !submitBtn.isConnected || submitBtn.disabled || !usernameInput.value ||
                    !passwordInput.value || (document.querySelector('#loginModal input[name="cf-turnstile-response"]')?.value.length || 0) < 20) {
                    loginSubmitted = false;
                    return;
                }
                submitBtn.click();
            }, 1500);
        }
    }

    // ─── FAUCET (roll.html) ────────────────────────────────────────
    let faucetClicked = false;
    let faucetRedirectScheduled = false;

    function faucetFlow() {
        if (faucetClicked || faucetRedirectScheduled) return;

        // Verifica se tem countdown/cooldown (faucet não disponível)
        const bodyText = document.body.textContent;
        if (bodyText.includes('come back') || bodyText.includes('wait') || bodyText.includes('Next claim')) {
            // Procura timer visível — pode ser um countdown
            const claimTime = document.getElementById('claimTime');
            if (claimTime && claimTime.textContent.trim().length > 0) {
                faucetRedirectScheduled = true;
                redirectFaucetToNext('Faucet em cooldown.');
                return;
            }
        }

        // Aguarda o formulário ficar visível (loading desaparece após 1.5s)
        const claimDiv = document.getElementById('claimFaucet');
        if (!claimDiv || claimDiv.classList.contains('d-none')) {
            setStatus('Faucet: aguardando carregamento...');
            return;
        }

        // Verifica se Turnstile foi resolvido
        const turnstileResponse = document.querySelector('.cf-turnstile input[name="cf-turnstile-response"]');
        if (!turnstileResponse || turnstileResponse.value.length < 20) {
            setStatus('Faucet: aguardando Cloudflare...');
            return;
        }

        // Clica no botão Roll & Win
        const rollBtn = document.querySelector('button[id$="_btn"]');
        if (rollBtn && !rollBtn.disabled) {
            faucetClicked = true;
            setStatus('Faucet: clicando Roll & Win...');
            setTimeout(function () {
                rollBtn.click();
                setStatus('Faucet: roll enviado! Aguardando resultado...');

                // Após 6s verifica se precisa redirecionar (a página recarrega sozinha em 5s no sucesso)
                setTimeout(function () {
                    faucetRedirectScheduled = true;
                    redirectFaucetToNext('Faucet concluída!');
                }, 8000);
            }, 2000);
        } else {
            setStatus('Faucet: aguardando botão...');
        }
    }

    async function redirectFaucetToNext(motivo) {
        const config = {
            ptc: await isEnabled('PTC'),
            links: await isEnabled('Links'),
            redirect: await isEnabled('Redirecionar')
        };

        let destino = '';
        let url = '';

        if (config.ptc) {
            destino = 'PTC';
            url = 'https://cryptojunkie.net/ptc.html';
        } else if (config.links) {
            destino = 'Links';
            url = 'https://cryptojunkie.net/shortlinks.html';
        } else if (config.redirect && redirectUrl) {
            destino = 'URL externo';
            url = redirectUrl;
        }

        if (url) {
            let segundos = 5;
            setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');

            const contagem = setInterval(function () {
                segundos--;
                if (segundos > 0) {
                    setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');
                } else {
                    clearInterval(contagem);
                    window.location.href = url;
                }
            }, 1000);
        } else {
            setStatus(motivo + ' Nenhuma tarefa marcada.');
        }
    }

    // ─── PTC ─────────────────────────────────────────────────────────
    let ptcVisitClicked = false;
    let ptcRedirectScheduled = false;
    let ptcSurfDone = false;

    function ptcListFlow() {
        if (ptcVisitClicked || ptcRedirectScheduled) return;

        // Injeta override do opensite para abrir na mesma aba
        if (!document.getElementById('jc-opensite-override')) {
            const script = document.createElement('script');
            script.id = 'jc-opensite-override';
            script.textContent = `
                if (typeof opensite === 'function') {
                    opensite = function(a, b) {
                        location.href = '/surf.php?sid=' + a + '&key=' + (typeof hash_key !== 'undefined' ? hash_key : '');
                    };
                }
            `;
            document.head.appendChild(script);
            setStatus('PTC: interceptando opensite...');
            return;
        }

        // Procura primeiro botão Visit disponível
        const visitBtn = Array.from(document.querySelectorAll('.website_block button')).find(function (b) {
            return b.textContent.includes('Visit');
        });

        if (visitBtn) {
            ptcVisitClicked = true;
            setStatus('PTC: clicando em Visit...');
            setTimeout(function () {
                visitBtn.click();
            }, 3000);
        } else {
            // Nenhum PTC disponível — frase padrão v4.0 para Central detectar
            ptcRedirectScheduled = true;
            setStatus('Nenhum PTC disponível');
            setTimeout(function () {
                redirectPtcToNext('PTC: nenhum disponível.');
            }, 700);
        }
    }

    let fubuSurfWatch = false;
    function ptcSurfFlow() {
        if (!fubuSurfWatch) { fubuSurfWatch = true; FubuPS.watchPtc('https://cryptojunkie.net/ptc.html'); }
        if (ptcSurfDone) return;

        // Fix para IconCaptcha aparecer completamente na surf.php
        if (!document.getElementById('jc-surf-fix')) {
            // Fix via CSS
            const style = document.createElement('style');
            style.id = 'jc-surf-fix';
            style.textContent = `
                body, html {
                    overflow: visible !important;
                    height: auto !important;
                }
                #frame {
                    height: calc(100vh - 82px) !important;
                    position: relative !important;
                    z-index: 1 !important;
                }
                #validateVisit {
                    z-index: 99999 !important;
                }
                #validateVisit .modal-dialog {
                    max-width: 500px !important;
                    min-width: 400px !important;
                }
                #validateVisit .modal-content {
                    overflow: visible !important;
                    min-height: 250px !important;
                }
                #validateVisit .modal-body {
                    overflow: visible !important;
                    padding: 25px !important;
                    min-height: 200px !important;
                }
                .captcha-holder {
                    min-height: 200px !important;
                    min-width: 350px !important;
                    overflow: visible !important;
                }
                .iconcaptcha-holder, .iconcaptcha-modal,
                .iconcaptcha-holder__icons {
                    overflow: visible !important;
                    min-height: 100px !important;
                }
                .modal-backdrop {
                    z-index: 99998 !important;
                }
            `;
            document.head.appendChild(style);

            // Fix via JS direto nos elementos
            document.body.style.setProperty('overflow', 'visible', 'important');
            document.documentElement.style.setProperty('overflow', 'visible', 'important');
            document.documentElement.style.setProperty('height', 'auto', 'important');
            document.body.style.setProperty('height', 'auto', 'important');
        }

        // Monitor combinado de IconCaptcha (jQuery success + polling hidden fields)
        /* FuBu PS: aguardar confirmação de crédito, não apenas captcha. */

        // Verifica se foi creditado (mensagem de sucesso)
        const bodyText = document.body.textContent;
        if (FubuPS.detectCredit('ptc')) {
            ptcSurfDone = true;
            // Frase padrão v4.0 para Central detectar conclusão de PTC
            setStatus('PTC: crédito confirmado. Voltando à lista...');
            setTimeout(function () {
                window.location.href = 'https://cryptojunkie.net/ptc.html';
            }, 700);
            return;
        }

        // Verifica se IconCaptcha foi resolvido (campos ic-rq, ic-wid, ic-cid)
        const icRq = document.querySelector('input[name="ic-rq"]');
        const icWid = document.querySelector('input[name="ic-wid"]');
        const icCid = document.querySelector('input[name="ic-cid"]');

        if (icRq && icWid && icCid && icRq.value && icWid.value && icCid.value) {
            ptcSurfDone = true;
            setStatus('PTC: IconCaptcha resolvido! Aguardando crédito...');

            // Procura botão de confirmação se existir
            const confirmBtn = document.querySelector('button[type="submit"], input[type="submit"], .btn-success, .btn-primary');
            if (confirmBtn) {
                setTimeout(function () {
                    confirmBtn.click();
                }, 2000);
            }
            return;
        }

        // Verifica se timer ainda está rodando
        const timer = document.querySelector('.timer, #timer, [id*="timer"], [class*="countdown"]');
        if (timer && timer.textContent.trim().length > 0) {
            setStatus('PTC: aguardando timer...');
            return;
        }

        setStatus('PTC: aguardando timer/captcha...');
    }

    async function redirectPtcToNext(motivo) {
        const config = {
            faucet: await isEnabled('Faucet'),
            links: await isEnabled('Links'),
            redirect: await isEnabled('Redirecionar')
        };

        let destino = '';
        let url = '';

        if (config.links) {
            destino = 'Links';
            url = 'https://cryptojunkie.net/shortlinks.html';
        } else if (config.redirect && redirectUrl) {
            destino = 'URL externo';
            url = redirectUrl;
        } else if (config.faucet) {
            destino = 'Faucet';
            url = 'https://cryptojunkie.net/roll.html';
        }

        if (url) {
            let segundos = 5;
            setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');

            const contagem = setInterval(function () {
                segundos--;
                if (segundos > 0) {
                    setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');
                } else {
                    clearInterval(contagem);
                    window.location.href = url;
                }
            }, 1000);
        } else {
            setStatus(motivo + ' Nenhuma tarefa marcada.');
        }
    }

    // ─── SHORTLINKS ────────────────────────────────────────────────
    let linksClickScheduled = false;
    let linksRedirectScheduled = false;
    let linksEmptySince = null;
    const linksProgressKey = 'cryptojunkie_fubu_shortlinks_progress';

    function filterShortlinks() {
        const rows = document.querySelectorAll('table tbody tr');

        rows.forEach(function (row) {
            const nameCell = row.querySelector('td');
            if (!nameCell) return;

            const name = nameCell.textContent.trim().toLowerCase();
            const allowed = wordsToFind.some(function (word) {
                return name.includes(word.toLowerCase());
            });

            if (!allowed) {
                row.style.setProperty('display', 'none', 'important');
            }
        });
    }

    function availableShortlinks() {
        // Filtra shortlinks não permitidos
        filterShortlinks();

        // Procura botões Visit apenas em linhas visíveis
        const visitBtns = Array.from(document.querySelectorAll('table tbody tr')).filter(function (row) {
            if (row.style.display === 'none') return false;

            // Verifica se tem views disponíveis (ex: "2/2" significa disponível, "0/2" não)
            const viewsBadge = row.querySelector('.badge.badge-dark');
            if (viewsBadge) {
                const viewsText = viewsBadge.textContent.trim();
                const match = viewsText.match(/^(\d+)\s*\/\s*(\d+)$/);
                if (match && parseInt(match[1]) === 0) return false;
            }

            return true;
        }).map(function (row) {
            // Busca especificamente o botão Visit (não os de like/dislike que também são btn-success)
            return Array.from(row.querySelectorAll('button.btn-success')).find(function (btn) {
                return !btn.disabled && !btn.classList.contains('disabled') &&
                    btn.textContent.trim().toLowerCase().includes('visit');
            }) || null;
        }).filter(Boolean);

        return visitBtns;
    }

    function linksFlow() {
        if (linksClickScheduled || linksRedirectScheduled) return;
        // Não confundir uma lista ainda não carregada com uma lista vazia.
        if (!document.querySelector('table tbody')) return;
        const visitBtns = availableShortlinks();

        if (visitBtns.length > 0) {
            linksEmptySince = null;
            linksClickScheduled = true;
            setStatus('Links: clicando em Visit em 3s...');
            setTimeout(async function () {
                if (!await isEnabled('Links')) {
                    linksClickScheduled = false;
                    return;
                }
                const button = availableShortlinks()[0];
                if (!button) {
                    linksClickScheduled = false;
                    return;
                }
                button.click();
                setStatus('Links: abrindo shortlink...');
            }, 3000);
            return;
        }

        // Confirmar que a lista permanece vazia antes de encerrar a etapa.
        if (linksEmptySince === null) linksEmptySince = Date.now();
        if (Date.now() - linksEmptySince < 5000) {
            setStatus('Links: verificando disponibilidade...');
            return;
        }
        linksRedirectScheduled = true;
        const message = sessionStorage.getItem(linksProgressKey) === '1' ?
            'Shortlink Concluído' : 'Nenhum Shortlink Disponível';
        setStatus(message);
        // Preservar o status exato por 5s para a Central.
        setTimeout(async function () {
            if (!await isEnabled('Links') || availableShortlinks().length > 0 ||
                !document.querySelector('table tbody')) {
                linksRedirectScheduled = false;
                linksEmptySince = null;
                return;
            }
            redirectLinksToNext(message);
        }, 5000);
    }

    // ─── SHORTLINK SUCCESS (página /shortlinks/success.html) ──────
    let shortlinkSuccessDone = false;

    function shortlinkSuccessFlow() {
        if (!currentPathIs('/shortlinks/success.html')) return;
        // A rota confirma apenas um item; a etapa termina somente na lista vazia.
        if (!FubuPS.detectCredit('shortlinks')) { setStatus('Links: aguardando confirmação real do crédito...'); return; }
        sessionStorage.setItem(linksProgressKey, '1');
        if (shortlinkSuccessDone) return;
        shortlinkSuccessDone = true;
        setStatus('Links: retornando à lista de Shortlinks em 5s...');
        setTimeout(async function () {
            if (!await isEnabled('Links')) {
                shortlinkSuccessDone = false;
                return;
            }
            window.location.href = 'https://cryptojunkie.net/shortlinks.html';
        }, 5000);
    }

    async function redirectLinksToNext(motivo) {
        const config = {
            faucet: await isEnabled('Faucet'),
            ptc: await isEnabled('PTC'),
            redirect: await isEnabled('Redirecionar')
        };

        let destino = '';
        let url = '';

        // Links é o ÚLTIMO — Redirecionar tem prioridade
        if (config.redirect && redirectUrl) {
            destino = 'URL externo';
            url = redirectUrl;
        } else if (config.faucet) {
            destino = 'Faucet';
            url = 'https://cryptojunkie.net/roll.html';
        } else if (config.ptc) {
            destino = 'PTC';
            url = 'https://cryptojunkie.net/ptc.html';
        }

        if (url) {
            let segundos = 5;
            setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');

            const contagem = setInterval(async function () {
                if (!await isEnabled('Links') || !await isEnabled(
                    destino === 'URL externo' ? 'Redirecionar' : destino)) {
                    clearInterval(contagem);
                    linksRedirectScheduled = false;
                    linksEmptySince = null;
                    return;
                }
                segundos--;
                if (segundos > 0) {
                    setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');
                } else {
                    clearInterval(contagem);
                    sessionStorage.removeItem(linksProgressKey);
                    window.location.href = url;
                }
            }, 1000);
        } else {
            setStatus(motivo + ' Nenhuma tarefa marcada.');
        }
    }

    // ─── SHORTLINK CLAIM (página de resultado com captcha) ────────
    let shortlinkClaimed = false;

    function shortlinkClaimFlow() {
        if (shortlinkClaimed) return;

        // Detecta se estamos na página de Claim Reward
        const claimBtn = document.querySelector('button[name="claim"]');
        if (!claimBtn) return;

        // Seleciona Cloudflare no dropdown
        const captchaSelect = document.getElementById('toggleCaptcha');
        if (captchaSelect && captchaSelect.value !== '2') {
            captchaSelect.value = '2';
            captchaSelect.dispatchEvent(new Event('change', { bubbles: true }));
            setStatus('Shortlink: Cloudflare selecionado. Aguardando solução...');
            return;
        }

        // Verifica se Turnstile foi resolvido
        const turnstileResponse = document.querySelector('#cfcaptcha input[name="cf-turnstile-response"]');
        if (!turnstileResponse || turnstileResponse.value.length < 20) {
            setStatus('Shortlink: aguardando Cloudflare...');
            return;
        }

        // Enviar o claim ainda não confirma a recompensa.
        // A frase de conclusão fica exclusivamente na página de sucesso.
        shortlinkClaimed = true;
        setStatus('Shortlink: enviando Claim Reward. Aguardando confirmação...');
        claimBtn.click();
    }

    // ─── REDIRECIONAMENTO ──────────────────────────────────────────
    async function redirectToNext(motivo) {
        const config = {
            faucet: await isEnabled('Faucet'),
            ptc: await isEnabled('PTC'),
            links: await isEnabled('Links'),
            redirect: await isEnabled('Redirecionar')
        };

        let destino = '';
        let url = '';

        if (config.faucet) {
            destino = 'Faucet';
            url = 'https://cryptojunkie.net/roll.html';
        } else if (config.ptc) {
            destino = 'PTC';
            url = 'https://cryptojunkie.net/ptc.html';
        } else if (config.links) {
            destino = 'Links';
            url = 'https://cryptojunkie.net/shortlinks.html';
        } else if (config.redirect && redirectUrl) {
            destino = 'URL externo';
            url = redirectUrl;
        }

        if (url) {
            let segundos = 5;
            setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');

            const contagem = setInterval(function () {
                segundos--;
                if (segundos > 0) {
                    setStatus(motivo + ' Redirecionando para ' + destino + ' em ' + segundos + 's...');
                } else {
                    clearInterval(contagem);
                    window.location.href = url;
                }
            }, 1000);
        } else {
            setStatus(motivo + ' Nenhuma tarefa marcada.');
        }
    }

    // ─── FLUXO PRINCIPAL ───────────────────────────────────────────
    async function mainFlow() {
        const config = {
            faucet: await isEnabled('Faucet'),
            ptc: await isEnabled('PTC'),
            links: await isEnabled('Links'),
            login: await isEnabled('Login'),
            redirect: await isEnabled('Redirecionar')
        };

        if (loginChallengeActive()) return;

        // O botão nativo sinaliza sessão encerrada em qualquer rota do domínio.
        if (window.top === window.self) {
            const trigger = loginTrigger();
            if (trigger || loginModalAberto()) {
                if (config.login) fillLoginAndSubmit(trigger);
                else setStatus('Login desmarcado — aguardando...');
                return;
            }
        }

        if (isHomePage()) {
            redirectToNext('Já logado!');
            return;
        }

        // Dashboard — redireciona para primeira tarefa
        if (currentPathIs('/dashboard.html')) {
            redirectToNext('Dashboard:');
            return;
        }

        // TODO: Faucet flow
        if (currentPathIs('/roll.html') && config.faucet) {
            faucetFlow();
            return;
        }

        // TODO: PTC flow
        if (currentPathIs('/ptc.html') && config.ptc) {
            ptcListFlow();
            return;
        }

        // PTC surf page
        if (currentPathStartsWith('/surf.php') && config.ptc) {
            ptcSurfFlow();
            return;
        }

        // Shortlink Success — página de sucesso após claim
        if (currentPathIs('/shortlinks/success.html') && config.links) {
            shortlinkSuccessFlow();
            return;
        }

        // Links (shortlinks)
        if (currentPathIs('/shortlinks.html') && config.links) {
            linksFlow();
            return;
        }

        // Shortlink result (Claim Reward com captcha)
        if (config.links) {
            shortlinkClaimFlow();
        }
    }

    // ─── INICIALIZAÇÃO ─────────────────────────────────────────────
    async function start() {
        addPanelStyle();
        await createPanel();

        setStatus('Script iniciado. Verificando a etapa atual...');

        setInterval(mainFlow, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }

})();