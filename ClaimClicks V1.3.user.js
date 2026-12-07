// ==UserScript==
// @name         ClaimClicks
// @namespace    Violentmonkey Scripts
// @version      1.3
// @description  Login, Faucet e PTC próprios no ClaimClicks com painel FuBu.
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
    const ESPERA_MS = 4000;
    const LOGIN_KEY = 'claimclicks_login_enabled';
    const FAUCET_KEY = 'claimclicks_faucet_enabled';
    const CLAIM_KEY = 'claimclicks_faucet_pending';
    const PTC_KEY = 'claimclicks_ptc_enabled';
    const PTC_CLAIM_KEY = 'claimclicks_ptc_pending';
    const PTC_DONE_KEY = 'claimclicks_ptc_done';

    const panel = document.createElement('section');
    panel.id = 'jc-container';
    panel.style.cssText = 'position:fixed;right:8px;top:155px;width:215px;padding:10px;background:#222;color:#fff;border-radius:8px;z-index:2147483647;font:12px Arial,sans-serif;box-shadow:0 0 10px #000b';
    panel.innerHTML = '<h3 style="margin:0 0 8px;text-align:center;font-size:13px">Script Criado por FuBu</h3><div id="jc-checklist"><label style="display:block;margin:3px 0"><input type="checkbox" name="faucet"> Faucet</label><label style="display:block;margin:3px 0"><input type="checkbox" name="ptc"> PTC</label><label style="display:block;margin:3px 0"><input type="checkbox" name="login"> Login</label></div><div id="jc-status" role="status" style="color:#9df7a5;border-top:1px solid #555;margin-top:9px;padding-top:8px"></div>';
    const login = panel.querySelector('[name="login"]');
    const faucet = panel.querySelector('[name="faucet"]');
    const ptc = panel.querySelector('[name="ptc"]');
    const status = panel.querySelector('#jc-status');
    login.checked = GM_getValue(LOGIN_KEY, true);
    faucet.checked = GM_getValue(FAUCET_KEY, true);
    ptc.checked = GM_getValue(PTC_KEY, true);
    document.body.append(panel);

    let pending = null;
    let sent = false;
    let faucetStatusUntil = 0;
    let adTab = null;
    let ptcFinished = false;
    let ptcCreditUntil = 0;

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
        if (faucetStatusUntil && ptc.checked) {
            const link = [...document.querySelectorAll('a[href="/ptc"]')].find(visible);
            if (link && delay(link, 'Abrindo PTC')) link.click();
            if (link) return;
        }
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
            ptcCreditUntil = performance.now() + 5000;
            return wait('PTC: crédito do anúncio confirmado.');
        }
        if (performance.now() < ptcCreditUntil) return;
        if (!ptc.checked) return wait('PTC desmarcado — aguardando...');
        if (ptcFinished) return;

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
        sessionStorage.setItem(PTC_CLAIM_KEY, JSON.stringify({ at: Date.now(), balance: before, reward }));
        show('PTC: aguardando confirmação do crédito.');
        submit.click();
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
            if (path === '/dashboard') {
                const task = ptc.checked && ptcClaimPending() ? 'ptc' : faucet.checked ? 'faucet' : ptc.checked ? 'ptc' : '';
                const link = task && [...document.querySelectorAll('a[href="/' + task + '"]')].find(visible);
                if (link && delay(link, task === 'ptc' ? 'Abrindo PTC' : 'Abrindo Faucet')) link.click();
                if (link) return;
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
    tick();
    setInterval(tick, 250);
})();

