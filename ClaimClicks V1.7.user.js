// ==UserScript==
// @name         ClaimClicks
// @namespace    Violentmonkey Scripts
// @version      1.7
// @description  Login, Faucet, PTC próprios e Shortlinks permitidos no ClaimClicks.
// @author       FuBu
// @match        https://claimclicks.com/*
// @icon         https://claimclicks.com/favicon.ico
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        unsafeWindow
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
    'use strict';

    // Configuração
    const USUARIO = '';
    const SENHA = '';
    const URL_REDIRECIONAMENTO = '';
    const SHORTLINKS_PERMITIDOS = ['exe.io', 'shrinkearn.com', 'clk.sh', 'shrink.pe', 'shrinkme.io', 'cuty.io', 'fc.lc'];
    const ESPERA_MS = 4000;
    const LOGIN_KEY = 'claimclicks_login_enabled';
    const FAUCET_KEY = 'claimclicks_faucet_enabled';
    const CLAIM_KEY = 'claimclicks_faucet_pending';
    const PTC_KEY = 'claimclicks_ptc_enabled';
    const PTC_CLAIM_KEY = 'claimclicks_ptc_pending';
    const PTC_DONE_KEY = 'claimclicks_ptc_done';
    const LINKS_KEY = 'claimclicks_links_enabled';
    const REDIRECT_KEY = 'claimclicks_redirect_enabled';
    const LINK_PENDING_KEY = 'claimclicks_link_pending';
    const LINK_DONE_KEY = 'claimclicks_links_done';

    const panel = document.createElement('section');
    panel.id = 'jc-container';
    panel.style.cssText = 'position:fixed;right:8px;top:155px;width:215px;padding:10px;background:#222;color:#fff;border-radius:8px;z-index:2147483647;font:12px Arial,sans-serif;box-shadow:0 0 10px #000b';
    panel.innerHTML = '<h3 style="margin:0 0 8px;text-align:center;font-size:13px">Script Criado por FuBu</h3><div id="jc-checklist"><label style="display:block;margin:3px 0"><input type="checkbox" name="faucet"> Faucet</label><label style="display:block;margin:3px 0"><input type="checkbox" name="ptc"> PTC</label><label style="display:block;margin:3px 0"><input type="checkbox" name="links"> Links</label><label style="display:block;margin:3px 0"><input type="checkbox" name="login"> Login</label><label style="display:block;margin:3px 0"><input type="checkbox" name="redirect"> Redirecionar</label></div><div id="jc-status" role="status" style="color:#9df7a5;border-top:1px solid #555;margin-top:9px;padding-top:8px"></div>';
    const login = panel.querySelector('[name="login"]');
    const faucet = panel.querySelector('[name="faucet"]');
    const ptc = panel.querySelector('[name="ptc"]');
    const links = panel.querySelector('[name="links"]');
    const redirect = panel.querySelector('[name="redirect"]');
    const status = panel.querySelector('#jc-status');
    login.checked = GM_getValue(LOGIN_KEY, true);
    faucet.checked = GM_getValue(FAUCET_KEY, true);
    ptc.checked = GM_getValue(PTC_KEY, true);
    links.checked = GM_getValue(LINKS_KEY, true);
    redirect.checked = GM_getValue(REDIRECT_KEY, false);
    document.body.append(panel);

    let pending = null;
    let sent = false;
    let faucetStatusUntil = 0;
    let adTab = null;
    let ptcFinished = false;
    let ptcCreditUntil = 0;
    let ptcFinishedUntil = 0;
    let linkReceiptUntil = 0;
    let linksFinished = false;
    let linksFinishedUntil = 0;

    function show(message) {
        if (status.textContent !== message) status.textContent = message;
    }

    function wait(message) {
        pending = null;
        show(message);
    }

    function visible(control) {
        return !!control?.isConnected && control.getClientRects().length > 0 &&
            getComputedStyle(control).visibility === 'visible' &&
            !control.matches(':disabled, [aria-disabled="true"]');
    }

    function delay(control, message) {
        if (!pending || pending.control !== control || pending.url !== location.href) {
            pending = { control, url: location.href, deadline: performance.now() + ESPERA_MS };
        }
        const seconds = Math.ceil((pending.deadline - performance.now()) / 1000);
        if (seconds > 0) {
            show(message + ' em ' + seconds + 's...');
            return false;
        }
        pending = null;
        return true;
    }

    function underPtcCentral() {
        return String(window.name || '').startsWith('FUBU_PS_OWNER:') ||
            !!document.getElementById('fubu-ps-session');
    }

    function centralTask() {
        return document.querySelector('#fubu-ps-session button[data-task="ptc"]:not(:disabled)') ? 'ptc' :
            document.querySelector('#fubu-ps-session button[data-task="shortlinks"]:not(:disabled)') ? 'shortlinks' : '';
    }

    function redirectExternal() {
        if (underPtcCentral() || !redirect.checked || !URL_REDIRECIONAMENTO.trim()) return false;
        let url;
        try { url = new URL(URL_REDIRECIONAMENTO.trim()); } catch (_) { return false; }
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
            url.href === location.href) return false;
        if (delay(url.href, 'Redirecionando')) location.assign(url.href);
        return true;
    }

    function fill(input, value) {
        if (!value || input.value) return;
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function balance() {
        const label = document.querySelector('.nav-balance[aria-label]')?.getAttribute('aria-label') || '';
        const amount = /^Available balance:\s*([\d,]+(?:\.\d+)?)\s+Coins?$/i.exec(label)?.[1];
        return amount ? Number(amount.replace(/,/g, '')) : null;
    }

    function faucetFlow() {
        if (performance.now() < faucetStatusUntil) return;
        const next = ptc.checked ? '/ptc' : links.checked ? '/shortlinks' : '';
        if (faucetStatusUntil && next) {
            const link = [...document.querySelectorAll('a[href="' + next + '"]')].find(visible);
            if (link && delay(link, ptc.checked ? 'Abrindo PTC' : 'Abrindo Shortlinks')) link.click();
            if (link) return;
        }
        if (faucetStatusUntil && !next && redirectExternal()) return;
        const stored = sessionStorage.getItem(CLAIM_KEY);
        let claim;
        try { claim = JSON.parse(stored); } catch (_) { sessionStorage.removeItem(CLAIM_KEY); }
        if (claim && Date.now() - claim.at >= 0 && Date.now() - claim.at < 60000) {
            const currentBalance = balance();
            if (Number.isFinite(claim.balance) && Number.isFinite(currentBalance) && currentBalance > claim.balance) {
                sessionStorage.removeItem(CLAIM_KEY);
                faucetStatusUntil = performance.now() + 5000;
                return wait('Faucet Concluído');
            }
            return wait('Faucet: aguardando confirmação do crédito.');
        }
        if (stored) sessionStorage.removeItem(CLAIM_KEY);
        if (!faucet.checked) return wait('Faucet desmarcada — aguardando...');

        const modal = document.querySelector('#faucet-claim-modal');
        if (!modal?.classList.contains('show')) {
            const open = document.querySelector('#faucet-claim-open[data-bs-target="#faucet-claim-modal"]');
            if (!visible(open)) return wait('Faucet: aguardando Claim disponível.');
            if (delay(open, 'Abrindo Claim')) open.click();
            return;
        }

        const form = modal.querySelector('form[method="post"][action="/faucet/claim"]');
        if (!form?.querySelector('.iconcaptcha-widget.iconcaptcha-success')) {
            return wait('Faucet: aguardando a resolução do IconCaptcha.');
        }
        const submit = form.querySelector('button.faucet-modal-claim-cta[type="submit"]');
        if (!visible(submit) || !form.querySelector('input[name="csrf_token"]')?.value ||
            !form.checkValidity()) return wait('Faucet: aguardando Get Reward disponível.');
        if (!delay(submit, 'Enviando Get Reward')) return;

        sessionStorage.setItem(CLAIM_KEY, JSON.stringify({ at: Date.now(), balance: balance() }));
        show('Faucet: aguardando confirmação do crédito.');
        submit.click();
    }

    function openAd(button) {
        const original = unsafeWindow.open;
        const intercept = function (address, target, ...options) {
            let dest;
            try { dest = new URL(address, location.href); } catch (_) {}
            if (target !== '_blank' || !dest || !/^https?:$/.test(dest.protocol) || dest.username || dest.password) {
                return Reflect.apply(original, this, [address, target, ...options]);
            }
            if (adTab && !adTab.closed) return adTab;
            const popup = Reflect.apply(original, this, [address, target, ...options]);
            adTab = popup || GM_openInTab(dest.href, { active: true, insert: true, setParent: true });
            return adTab;
        };
        unsafeWindow.open = intercept;
        try {
            button.click();
        } finally {
            if (unsafeWindow.open === intercept) unsafeWindow.open = original;
        }
    }

    function ptcClaimPending() {
        let attempt;
        try { attempt = JSON.parse(sessionStorage.getItem(PTC_CLAIM_KEY)); } catch (_) {}
        if (!attempt || Date.now() - attempt.at < 0 || Date.now() - attempt.at >= 60000) {
            sessionStorage.removeItem(PTC_CLAIM_KEY);
            return null;
        }
        return attempt;
    }

    function ptcList() {
        const attempt = ptcClaimPending();
        if (attempt) {
            const current = balance();
            if (!Number.isFinite(current) || current < attempt.balance + attempt.reward) {
                return wait('PTC: aguardando confirmação do crédito.');
            }
            sessionStorage.removeItem(PTC_CLAIM_KEY);
            sessionStorage.setItem(PTC_DONE_KEY, '1');
            ptcCreditUntil = performance.now() + 5200;
            return wait('PTC confirmado | ID: ' + (attempt.id || 'ptc-' + attempt.at));
        }
        if (performance.now() < ptcCreditUntil) return;
        if (!ptc.checked) return wait('PTC desmarcado — aguardando...');
        if (ptcFinished) {
            if (performance.now() >= ptcFinishedUntil) {
                if (underPtcCentral()) {
                    if (links.checked && centralTask() === 'shortlinks') goToLinks();
                } else if (links.checked) goToLinks();
                else redirectExternal();
            }
            return;
        }

        const forms = [...document.querySelectorAll('form[method="post"][action="/ptc/start"]')];
        const start = forms.filter(form => form.querySelector('input[name="campaign_id"]')?.value &&
            form.querySelector('input[name="csrf_token"]')?.value)
            .flatMap(form => [...form.querySelectorAll('button[type="submit"]')])
            .find(button => visible(button) && /^view ad$/i.test(button.textContent.trim()) && button.form.checkValidity());
        if (start) {
            if (delay(start, 'Abrindo View ad')) start.click();
            return;
        }
        if (forms.length || document.readyState !== 'complete' || !/^PTC\s*\|\s*ClaimClicks$/i.test(document.title)) {
            return wait('PTC: aguardando a lista de anúncios próprios.');
        }
        ptcFinished = true;
        ptcFinishedUntil = performance.now() + 5200;
        const done = sessionStorage.getItem(PTC_DONE_KEY) === '1';
        sessionStorage.removeItem(PTC_DONE_KEY);
        wait(done ? 'PTC Concluído' : 'Nenhum PTC disponível');
    }

    function ptcAd(form) {
        const timeEnded = /^Claim reward\s*\|\s*ClaimClicks$/i.test(document.title);
        if (timeEnded && adTab && !adTab.closed) adTab.close();
        if (!ptc.checked) return wait('PTC desmarcado — aguardando...');
        if (ptcClaimPending()) return wait('PTC: aguardando confirmação do crédito.');

        if (!visible(form)) {
            const open = document.querySelector('#ptc-open-ad');
            if (timeEnded) return wait('PTC: aguardando o formulário de recompensa.');
            if (!visible(open) || (adTab && !adTab.closed)) {
                return wait('PTC: aguardando o contador do anúncio.');
            }
            if (delay(open, 'Abrindo Open ad')) openAd(open);
            return;
        }

        if (!form.querySelector('.iconcaptcha-widget.iconcaptcha-success')) {
            return wait('PTC: aguardando a resolução do IconCaptcha.');
        }
        const submit = form.querySelector('button[type="submit"]');
        const reward = Number(/^Claim\s*\+\s*(\d+)\s+Coins?$/i.exec(submit?.textContent.trim() || '')?.[1]);
        const before = balance();
        if (!visible(submit) || !reward || !Number.isFinite(before) ||
            !form.querySelector('input[name="csrf_token"]')?.value || !form.checkValidity()) {
            return wait('PTC: aguardando Claim disponível.');
        }
        if (!delay(submit, 'Enviando Claim do PTC')) return;
        sessionStorage.setItem(PTC_CLAIM_KEY, JSON.stringify({
            at: Date.now(), id: crypto.randomUUID(), balance: before, reward,
        }));
        show('PTC: aguardando confirmação do crédito.');
        submit.click();
    }

    function goToLinks() {
        const link = [...document.querySelectorAll('a[href="/shortlinks"]')].find(visible);
        if (link && delay(link, 'Abrindo Shortlinks')) link.click();
    }

    function shortlinkPending() {
        let attempt;
        try { attempt = JSON.parse(sessionStorage.getItem(LINK_PENDING_KEY)); } catch (_) {}
        if (attempt && Date.now() >= attempt.at && Date.now() - attempt.at < 30 * 60 * 1000) return attempt;
        sessionStorage.removeItem(LINK_PENDING_KEY);
        return null;
    }

    function shortlinksFlow(returnPage) {
        if (performance.now() < linkReceiptUntil) return;
        if (returnPage && linkReceiptUntil) {
            if (delay('/shortlinks', 'Voltando à lista de Shortlinks')) location.replace('/shortlinks');
            return;
        }
        const nativeCards = [...document.querySelectorAll('article.shortlink-earn-card')]
            .filter(card => card.querySelector('.shortlink-card-label')?.textContent.trim() === 'SHORTLINK');
        const candidates = nativeCards.map(card => ({
            name: card.querySelector('.shortlink-card-title')?.textContent.trim().toLowerCase(),
            remaining: Number([...card.querySelectorAll('.shortlink-card-meta span')]
                .map(el => /^(\d+) left in 24h$/i.exec(el.textContent.trim())).find(Boolean)?.[1]),
            reward: Number(/^\+(\d+)$/.exec(card.querySelector('.ptc-reward strong')?.textContent.trim() || '')?.[1]),
            form: card.querySelector('form[method="post"][action="/shortlinks/open"]'),
        })).filter(item => SHORTLINKS_PERMITIDOS.includes(item.name));

        const attempt = shortlinkPending();
        if (attempt) {
            const current = balance();
            const provider = candidates.find(item => item.name === attempt.name);
            if (!provider || !(provider.remaining < attempt.remaining) ||
                !Number.isFinite(current) || current < attempt.balance + attempt.reward) {
                return wait('Links: aguardando confirmação do crédito de ' + attempt.name + '.');
            }
            sessionStorage.removeItem(LINK_PENDING_KEY);
            sessionStorage.setItem(LINK_DONE_KEY, '1');
            linkReceiptUntil = performance.now() + 5200;
            return wait('Shortlink confirmado | ID: ' + attempt.id);
        }

        if (returnPage) {
            if (delay('/shortlinks', 'Voltando à lista de Shortlinks')) location.replace('/shortlinks');
            return;
        }
        if (!links.checked) return wait('Links desmarcados — aguardando...');
        if (linksFinished) {
            if (performance.now() >= linksFinishedUntil) redirectExternal();
            return;
        }
        const next = candidates.map(item => ({ ...item, button: item.form?.querySelector('button[type="submit"]') }))
            .find(item => item.remaining > 0 && item.reward > 0 && visible(item.button) &&
                /^open$/i.test(item.button.textContent.trim()) && item.form.checkValidity() &&
                item.form.querySelector('input[name="provider_id"]')?.value &&
                item.form.querySelector('input[name="csrf_token"]')?.value);
        if (!next) {
            if (document.readyState !== 'complete' || !/^Shortlinks\s*\|\s*ClaimClicks$/i.test(document.title) ||
                candidates.some(item => !Number.isFinite(item.remaining) || item.remaining > 0)) {
                return wait('Links: aguardando a lista ou botão Open.');
            }
            linksFinished = true;
            linksFinishedUntil = performance.now() + 5200;
            const done = sessionStorage.getItem(LINK_DONE_KEY) === '1';
            sessionStorage.removeItem(LINK_DONE_KEY);
            return wait(done ? 'Shortlink Concluído' : 'Nenhum Shortlink disponível');
        }
        const before = balance();
        if (!Number.isFinite(before)) return wait('Links: aguardando saldo para conferir o crédito.');
        if (!delay(next.button, 'Abrindo ' + next.name)) return;

        sessionStorage.setItem(LINK_PENDING_KEY, JSON.stringify({
            at: Date.now(), id: crypto.randomUUID(), name: next.name, remaining: next.remaining,
            reward: next.reward, balance: before,
        }));
        show('Links: aguardando retorno de ' + next.name + '.');
        next.button.click();
    }

    function tick() {
        if (document.querySelector('#challenge-form,#cf-challenge-running') ||
            /just a moment/i.test(document.title)) return wait('Aguardando a verificação do site.');

        const path = location.pathname.replace(/\/+$/, '') || '/';
        if (document.querySelector('form[action="/logout"]')) {
            const adForm = /^\/ptc(?:\/|$)/.test(path) &&
                document.querySelector('form#ptc-claim[method="post"][action="/ptc/claim"]');
            if (adForm) return ptcAd(adForm);
            if (path === '/faucet') return faucetFlow();
            if (path === '/ptc') return ptcList();
            if (path === '/shortlinks' || path === '/shortlinks/return') {
                return shortlinksFlow(path === '/shortlinks/return');
            }
            if (path === '/dashboard') {
                const workerOwned = underPtcCentral();
                const task = shortlinkPending() ? 'shortlinks' : ptcClaimPending() ? 'ptc' :
                    workerOwned ? centralTask() : faucet.checked ? 'faucet' :
                    ptc.checked ? 'ptc' : links.checked ? 'shortlinks' : '';
                if (workerOwned && !task) return wait('Aguardando tarefa da Central de Shortlinks e PTC.');
                const link = task && [...document.querySelectorAll('a[href="/' + task + '"]')].find(visible);
                if (link && delay(link, 'Abrindo ' + { faucet: 'Faucet', ptc: 'PTC', shortlinks: 'Shortlinks' }[task])) link.click();
                if (link || (!task && redirectExternal())) return;
            }
            return wait('Login concluído. Sessão ativa.');
        }

        if (!login.checked) return wait('Login desmarcado — aguardando...');
        if (sent) return wait('Login enviado. Aguardando confirmação da sessão.');

        if (path !== '/login') {
            const link = [...document.querySelectorAll('a[href="/login"]')].find(visible);
            if (!link) return wait('Aguardando acesso ao login.');
            if (delay(link, 'Abrindo Login')) link.click();
            return;
        }

        const form = document.querySelector('form[method="post"][action="/login"]');
        const user = form?.querySelector('input[name="login"]');
        const password = form?.querySelector('input[name="password"][type="password"]');
        if (!form || !user || !password) return wait('Login: aguardando formulário.');

        fill(user, USUARIO);
        fill(password, SENHA);
        if (!user.value.trim() || !password.value) {
            return wait('Login: preencha usuário e senha no script ou no formulário.');
        }

        // O token oculto já existe antes do desafio. A classe é aplicada pelo próprio widget após sucesso.
        if (!form.querySelector('.iconcaptcha-widget.iconcaptcha-success')) {
            return wait('Login: aguardando a resolução do IconCaptcha.');
        }

        const submit = form.querySelector('button[type="submit"]');
        if (!visible(submit) || !form.querySelector('input[name="csrf_token"]')?.value ||
            !form.checkValidity()) return wait('Login: aguardando formulário válido.');
        if (!delay(submit, 'Enviando Login')) return;

        sent = true;
        show('Login enviado. Aguardando confirmação da sessão.');
        submit.click();
    }

    login.addEventListener('change', () => {
        GM_setValue(LOGIN_KEY, login.checked);
        pending = null;
        tick();
    });
    faucet.addEventListener('change', () => {
        GM_setValue(FAUCET_KEY, faucet.checked);
        pending = null;
        tick();
    });
    ptc.addEventListener('change', () => {
        GM_setValue(PTC_KEY, ptc.checked);
        pending = null;
        ptcFinished = false;
        tick();
    });
    links.addEventListener('change', () => {
        GM_setValue(LINKS_KEY, links.checked);
        pending = null;
        linksFinished = false;
        tick();
    });
    redirect.addEventListener('change', () => {
        GM_setValue(REDIRECT_KEY, redirect.checked);
        pending = null;
        tick();
    });
    tick();
    setInterval(tick, 250);
})();

