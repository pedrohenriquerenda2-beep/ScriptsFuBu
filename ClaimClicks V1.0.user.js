// ==UserScript==
// @name         ClaimClicks
// @namespace    Violentmonkey Scripts
// @version      1.0
// @description  Login no ClaimClicks com painel FuBu e confirmação no dashboard.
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

    const panel = document.createElement('section');
    panel.id = 'jc-container';
    panel.style.cssText = 'position:fixed;right:8px;top:155px;width:215px;padding:10px;background:#222;color:#fff;border-radius:8px;z-index:2147483647;font:12px Arial,sans-serif;box-shadow:0 0 10px #000b';
    panel.innerHTML = '<h3 style="margin:0 0 8px;text-align:center;font-size:13px">Script Criado por FuBu</h3><div id="jc-checklist"><label><input type="checkbox"> Login</label></div><div id="jc-status" role="status" style="color:#9df7a5;border-top:1px solid #555;margin-top:9px;padding-top:8px"></div>';
    const login = panel.querySelector('input');
    const status = panel.querySelector('#jc-status');
    login.checked = GM_getValue(LOGIN_KEY, true);
    document.body.append(panel);

    let pending = null;
    let sent = false;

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

    function tick() {
        if (document.querySelector('#challenge-form,#cf-challenge-running') ||
            /just a moment/i.test(document.title)) return wait('Aguardando a verificação do site.');

        if (document.querySelector('form[action="/logout"]')) {
            return wait('Login concluído. Sessão ativa.');
        }

        if (!login.checked) return wait('Login desmarcado — aguardando...');
        if (sent) return wait('Login enviado. Aguardando confirmação da sessão.');

        const path = location.pathname.replace(/\/+$/, '') || '/';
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
    tick();
    setInterval(tick, 250);
})();
