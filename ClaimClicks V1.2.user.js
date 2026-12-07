// ==UserScript==
// @name         ClaimClicks
// @namespace    Violentmonkey Scripts
// @version      1.2
// @description  Login e Faucet no ClaimClicks com painel FuBu.
// @author       FuBu
// @match        https://claimclicks.com/*
// @icon         https://claimclicks.com/favicon.ico
// @grant        GM_getValue
// @grant        GM_setValue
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

    const panel = document.createElement('section');
    panel.id = 'jc-container';
    panel.style.cssText = 'position:fixed;right:8px;top:155px;width:215px;padding:10px;background:#222;color:#fff;border-radius:8px;z-index:2147483647;font:12px Arial,sans-serif;box-shadow:0 0 10px #000b';
    panel.innerHTML = '<h3 style="margin:0 0 8px;text-align:center;font-size:13px">Script Criado por FuBu</h3><div id="jc-checklist"><label style="display:block;margin:3px 0"><input type="checkbox" name="faucet"> Faucet</label><label style="display:block;margin:3px 0"><input type="checkbox" name="login"> Login</label></div><div id="jc-status" role="status" style="color:#9df7a5;border-top:1px solid #555;margin-top:9px;padding-top:8px"></div>';
    const login = panel.querySelector('[name="login"]');
    const faucet = panel.querySelector('[name="faucet"]');
    const status = panel.querySelector('#jc-status');
    login.checked = GM_getValue(LOGIN_KEY, true);
    faucet.checked = GM_getValue(FAUCET_KEY, true);
    document.body.append(panel);

    let pending = null;
    let sent = false;
    let faucetStatusUntil = 0;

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

    function tick() {
        if (document.querySelector('#challenge-form,#cf-challenge-running') ||
            /just a moment/i.test(document.title)) return wait('Aguardando a verificação do site.');

        const path = location.pathname.replace(/\/+$/, '') || '/';
        if (document.querySelector('form[action="/logout"]')) {
            if (path === '/faucet') return faucetFlow();
            if (path === '/dashboard' && faucet.checked) {
                const link = [...document.querySelectorAll('a[href="/faucet"]')].find(visible);
                if (link && delay(link, 'Abrindo Faucet')) link.click();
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
    tick();
    setInterval(tick, 250);
})();
