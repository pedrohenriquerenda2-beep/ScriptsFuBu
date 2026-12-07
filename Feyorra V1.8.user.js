// ==UserScript==
// @name         Feyorra
// @namespace    Violentmonkey Scripts
// @version      1.8
// @description  Auxilia Login, Faucet, PTC e YouTube no padrão FuBu.
// @author       FuBu
// @match        https://feyorra.top/*
// @icon         https://feyorra.top/public/assets/img/empro.ico
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        unsafeWindow
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const EMAIL = '';
    const SENHA = '';
    const REDIRECT_URL = '';

    if (window.top !== window.self) return;

    // Origens aceitas nos links devolvidos pelo Aviso.
    const videoOrigins = [
      'https://quickvideoview.blogspot.com',
      'https://timetoplayvideo.blogspot.com',
      'https://viewvideostream.blogspot.com',
      'https://playvideosstream.blogspot.com',
      'https://videotimeplus.blogspot.com',
      'https://videotimewatchlive.blogspot.com',
    ];

    function videoHandoff(operation, id) {
      const message = document.createElement('span');
      message.dataset.operation = operation;
      message.dataset.id = id;
      document.documentElement.append(message);
      try {
        message.dispatchEvent(new Event('fubu-feyorra-video-handoff', { bubbles: true }));
        return message.dataset.result ? JSON.parse(message.dataset.result) : null;
      } finally {
        message.remove();
      }
    }

    if (document.getElementById('jc-container')) return;
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const panel = document.createElement('section');
    panel.id = 'jc-container';
    panel.style.cssText = 'position:fixed;top:155px;right:8px;width:215px;z-index:1040;background:#222;color:white;border-radius:8px;padding:10px;font:12px Arial,sans-serif';
    panel.innerHTML = '<strong>Script Criado por FuBu</strong><div id="jc-checklist" style="display:grid;gap:4px;margin-top:8px"></div><div id="jc-status" role="status" style="color:#9df7a5;border-top:1px solid #555;margin-top:8px;padding-top:6px"></div>';
    document.body.append(panel);
    const status = panel.querySelector('#jc-status');

    const options = {};
    const checklist = panel.querySelector('#jc-checklist');
    for (const [name, defaultValue] of [
        ['Faucet', true], ['PTC', false], ['YouTube', true], ['Login', true], ['Redirecionar', false],
    ]) {
        const key = `feyorra-${name.toLowerCase()}`;
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = GM_getValue(key, defaultValue);
        checkbox.addEventListener('change', () => GM_setValue(key, checkbox.checked));
        label.append(checkbox, ` ${name}`);
        checklist.append(label);
        options[name] = checkbox;
    }

    function update(message) {
        if (status.textContent !== message) status.textContent = message;
    }

    function navigateAfterDelay(getDestination, idleMessage, showIdle = true) {
        let pendingUrl;
        let deadline;
        function checkNavigation() {
            const destination = getDestination();
            if (!destination) {
                pendingUrl = undefined;
                if (showIdle) update(idleMessage);
                return;
            }
            const now = performance.now();
            if (destination.url !== pendingUrl) {
                pendingUrl = destination.url;
                deadline = now + 4000;
            }
            const seconds = Math.ceil((deadline - now) / 1000);
            if (seconds > 0) return update(`Abrindo ${destination.name} em ${seconds}s.`);
            clearInterval(timer);
            update(`Abrindo ${destination.name}…`);
            if (destination.button) destination.button.click();
            else location.assign(destination.url);
        }
        const timer = setInterval(checkNavigation, 250);
        checkNavigation();
    }

    if (path === '/') {
        navigateAfterDelay(() => {
            const link = document.querySelector('a[href="https://feyorra.top/login"]');
            if (options.Login.checked && link) return { url: link.href, name: 'Sign In' };
        }, 'Aguardando o acesso à conta.');
        return;
    }

    if (path === '/dashboard') {
        navigateAfterDelay(() => {
            for (const [name, route] of [['Faucet', 'faucet'], ['PTC', 'ptc'], ['YouTube', 'offerwall/youtube']]) {
                const link = document.querySelector(`a[href="https://feyorra.top/${route}"]`);
                if (options[name].checked && link) return { url: link.href, name };
            }
            if (options.Redirecionar.checked && URL.canParse(REDIRECT_URL)) {
                const url = new URL(REDIRECT_URL);
                if (['http:', 'https:'].includes(url.protocol) && url.href !== location.href) {
                    return { url: url.href, name: 'destino externo' };
                }
            }
        }, 'Selecione Faucet, PTC, YouTube ou configure o redirecionamento.');
        return;
    }

    function buttonReady(button) {
        return button && !button.matches(':disabled, [aria-disabled="true"]')
            && button.getClientRects().length > 0 && getComputedStyle(button).visibility === 'visible';
    }

    function hasResponse(form, selector) {
        return [...form.querySelectorAll(selector)].some(field => field.value?.trim());
    }

    function watchTask(check) {
        const timer = setInterval(() => {
            if (check()) clearInterval(timer);
        }, 350);
    }

    function externalDestination() {
        if (!options.Redirecionar.checked || !URL.canParse(REDIRECT_URL)) return;
        const url = new URL(REDIRECT_URL);
        if (['http:', 'https:'].includes(url.protocol) && url.href !== location.href) {
            return { url: url.href, name: 'destino externo' };
        }
    }

    function faucetNeedsYouTube() {
        const area = document.querySelector('.main-content') || document.body;
        return /\bEarn\s+[\d,.]+\s+more\s+coins\s+from\s+YouTube\b[^.!?]*(?:\bcontinue\s+faucet\s+claiming\b|\bclaim\b)/i
            .test(area?.innerText ?? '');
    }

    function youtubeDestination() {
        if (options.YouTube.checked) return { url: '/offerwall/youtube', name: 'YouTube' };
    }

    function underFaucetCentral() {
        return String(window.name || '').startsWith('FCV13_OWNER:') ||
            !!document.querySelector('[id^="fc-panel-v13-"]');
    }

    if (path === '/faucet') {
        const pendingKey = 'feyorra-faucet-pending';
        const cards = [...document.querySelectorAll('.topStat_card .left_tsc')];
        const balanceCard = cards.find(card => /^Balance$/i.test(card.querySelector('p')?.textContent.trim()));
        const balance = () => {
            const text = balanceCard?.querySelector('h3')?.textContent.replace(/,/g, '').trim();
            return Number(text?.match(/^(\d+(?:\.\d+)?)\s+Coins?$/i)?.[1]);
        };
        let claimAt = null;
        let submitted = false;
        let statusUntil = 0;

        function faucetCoolingDown() {
            const button = document.querySelector('#faucetClaimForm .claim-button');
            if (/\bPlease wait\s+\d+\s*(?:seconds?|minutes?|:)/i.test(button?.textContent ?? '')) {
                return true;
            }
            return [...document.querySelectorAll('.topStat_card .left_tsc')].some(card => {
                const label = card.querySelector('p')?.textContent.trim() ?? '';
                const heading = card.querySelector('h3')?.textContent.trim() ?? '';
                if (/^Wait\s+For\s+Claim$/i.test(label)) {
                    const parts = heading.match(/^\d+(?::\d{1,2}){1,2}$/)?.[0].split(':') ?? [];
                    return parts.some(part => Number(part) > 0);
                }
                return /Time Left/i.test(heading) && (heading.match(/\d+/g) ?? [])
                    .some(part => Number(part) > 0);
            });
        }

        navigateAfterDelay(() => {
            if (performance.now() < statusUntil) return;
            if (options.Faucet.checked && faucetNeedsYouTube()) {
                if (!underFaucetCentral()) return youtubeDestination();
                return;
            }
            if (options.Faucet.checked && !faucetCoolingDown()) return;
            if (options.PTC.checked) return { url: '/ptc', name: 'PTC' };
            return youtubeDestination() ?? externalDestination();
        }, '', false);

        watchTask(() => {
            const pending = JSON.parse(sessionStorage.getItem(pendingKey) ?? 'null');
            if (pending) {
                if (Date.now() - pending.time > 120000) sessionStorage.removeItem(pendingKey);
                else if (pending.balance !== null && balance() > pending.balance) {
                    sessionStorage.removeItem(pendingKey);
                    statusUntil = performance.now() + 5000;
                    update('Faucet Concluído');
                }
            }
            if (performance.now() < statusUntil) return;

            if (options.Faucet.checked && faucetNeedsYouTube()) {
                claimAt = null;
                if (!options.YouTube.checked) update('Faucet bloqueada. Marque YouTube para continuar.');
                else if (underFaucetCentral()) update('Feyorra: desbloqueio YouTube solicitado.');
                return;
            }

            const coolingDown = faucetCoolingDown();
            if (!options.Faucet.checked || coolingDown) {
                claimAt = null;
                if (!options.PTC.checked && !youtubeDestination() && !externalDestination()) {
                    update(coolingDown ? 'Faucet em cooldown.' : 'Faucet desativada.');
                }
                return;
            }
            if (submitted) return;
            const form = document.querySelector('form#faucetClaimForm');
            const button = form?.querySelector('button.claim-button[type="submit"]');
            if (!buttonReady(button)) {
                claimAt = null;
                return update('Aguardando o botão da Faucet.');
            }
            if (!hasResponse(form, '[name="cf-turnstile-response"], [name="g-recaptcha-response"]')) {
                claimAt = null;
                return update('Faucet: aguardando o Turnstile.');
            }
            const now = performance.now();
            claimAt ??= now + 4000;
            if (now < claimAt) return update(`Claim em ${Math.ceil((claimAt - now) / 1000)}s.`);

            sessionStorage.setItem(pendingKey, JSON.stringify({ time: Date.now(), balance: balance() }));
            submitted = true;
            update('Enviando Claim…');
            button.click();
        });
        return;
    }

    if (path === '/ptc') {
        navigateAfterDelay(() => {
            if (!options.PTC.checked) return youtubeDestination() ?? externalDestination();
            for (const button of document.querySelectorAll('button.ptc_claim_btn[onclick]')) {
                if (!buttonReady(button) || !/^View Ads?$/i.test(button.textContent.trim())) continue;
                const url = button.getAttribute('onclick').match(/^\s*window\.location\s*=\s*['"](https:\/\/feyorra\.top\/ptc\/view\/\d+)['"]\s*;?\s*$/)?.[1];
                if (url) return { url, name: 'anúncio PTC', button };
            }
            return youtubeDestination() ?? externalDestination();
        }, options.PTC.checked ? 'Nenhum PTC disponível' : 'PTC desativado.');
        return;
    }

    if (/\/(?:surf|ptc\/view)(?:\/|$)/.test(path)) {
        update('PTC: aguardando o timer do anúncio.');
        watchTask(() => {
            if (!options.PTC.checked) return update('PTC desativado.');
            const modal = document.querySelector('#ptcCaptcha.show');
            const form = modal?.querySelector('form[action^="https://feyorra.top/ptc/verify/"]');
            const verify = form?.querySelector('button#verify[type="submit"]');
            if (!buttonReady(verify)) return update('PTC: aguardando o timer do anúncio.');
            if (!hasResponse(form, '[name="h-captcha-response"]')) {
                return update('PTC: aguardando o hCaptcha.');
            }
            update('Enviando Verify…');
            verify.click();
            return true;
        });
        return;
    }

    let youtubeViewClicked = false;
    let youtubeStarted = false;
    let youtubeVideoOpened = false;
    let youtubeHandoff = null;
    let youtubePreviousNotices = new Set();
    let youtubeNextAt = null;
    const youtubeCompletedStarts = new WeakSet();
    let youtubeAttempt = null;

    function taskVideoUrl(value) {
      try {
        const url = new URL(value);
        return videoOrigins.includes(url.origin) && !url.username && !url.password &&
          url.searchParams.get('video_id') && url.searchParams.get('task_id') ? url.href : null;
      } catch (_) {
        return null;
      }
    }

    function observeAvisoStart() {
      const originalFetch = unsafeWindow.fetch;
      const originalOpen = unsafeWindow.open;
      unsafeWindow.fetch = async function (...args) {
        const attempt = youtubeAttempt;
        const response = await Reflect.apply(originalFetch, this, args);
        if (attempt && attempt === youtubeAttempt && response.ok) {
          const request = args[0];
          try {
            const endpoint = new URL(request?.url ?? String(request), location.href);
            if (endpoint.protocol === 'https:' &&
                (endpoint.hostname === 'aviso.bz' || endpoint.hostname.endsWith('.aviso.bz')) &&
                /\/start\/?$/.test(endpoint.pathname)) {
              response.clone().json().then(data => {
                if (attempt === youtubeAttempt && data?.success === true) {
                  attempt.url = taskVideoUrl(data.url);
                  attempt.openAfter = performance.now() + 1200;
                }
              }).catch(() => {});
            }
          } catch (_) {}
        }
        return response;
      };
      unsafeWindow.open = function (address, ...args) {
        const attempt = youtubeAttempt;
        const url = attempt && taskVideoUrl(address);
        if (url && url === attempt.fallbackUrl) return null;
        const opened = Reflect.apply(originalOpen, this, [address, ...args]);
        if (url && opened) attempt.nativeUrl = url;
        return opened;
      };
    }

    function prepareVideoHandoff(root) {
      youtubePreviousNotices = new Set(youtubeCompletionNotices(root));
      const id = crypto.randomUUID();
      const job = videoHandoff('open', id);
      if (job?.id !== id) {
        update(job?.busy ? 'YouTube: outro vídeo está em andamento.' : 'YouTube: ative o YouTube Task Player V1.6.');
        return false;
      }
      youtubeHandoff = id;
      return true;
    }

    function youtubeCompletionNotices(root) {
      const selector = '[role="alert"],[role="status"],div,span,p,strong,b,h2,h3,h4';
      const nodes = new Set([...document.querySelectorAll(selector), ...root.querySelectorAll(selector)]);
      return [...nodes].filter(node =>
        /^Task completed[.!]?(?:\s+You earned[^\n]*)?$/i.test((node.innerText || '').trim()) &&
        node.getClientRects().length && getComputedStyle(node).visibility === 'visible'
      );
    }

    function youtubeOfferwall() {
      if (!options.YouTube.checked) return update('YouTube desmarcado; aguardando.');
      const widget = document.getElementById('aviso-widget');
      const root = widget?.shadowRoot ?? widget;
      if (!root) {
        update('YouTube: aguardando o widget Aviso.');
        return;
      }

      const controls = 'button, a, [role="tab"], [role="button"], input[type="button"]';
      const label = el => (el.innerText || el.value || el.textContent || '').trim();
      const usable = el => el.getClientRects().length &&
        !el.matches(':disabled, [aria-disabled="true"], .disabled') &&
        getComputedStyle(el).visibility === 'visible';
      if (youtubeVideoOpened) {
        const handoff = videoHandoff('read', youtubeHandoff);
        if (handoff?.id === youtubeHandoff && (handoff.completed || handoff.timedOut)) {
          const tab = youtubeAttempt?.tab;
          if (tab && !tab.closed) tab.close();
          if (youtubeAttempt) youtubeAttempt.tab = null;
        }
        if (handoff?.id === youtubeHandoff && handoff.timedOut) {
          videoHandoff('clear', youtubeHandoff);
          update('YouTube View: erro após 10 segundos. Atualizando a lista…');
          location.reload();
          return;
        }
        if (youtubeNextAt === null) {
          const notices = youtubeCompletionNotices(root);
          const fresh = notices.some(node => !youtubePreviousNotices.has(node));
          youtubePreviousNotices = new Set(notices);
          if (!fresh) {
            update('YouTube View: aguardando Task completed.');
            return;
          }
          youtubeNextAt = performance.now() + 4000;
        }

        const remaining = Math.ceil((youtubeNextAt - performance.now()) / 1000);
        if (remaining > 0) {
          update(`YouTube View: tarefa concluída. Próxima em ${remaining}s.`);
          return;
        }

        videoHandoff('clear', youtubeHandoff);
        youtubeStarted = false;
        youtubeAttempt = null;
        youtubeVideoOpened = false;
        youtubeHandoff = null;
        youtubeNextAt = null;
      }

      if (youtubeStarted) {
        const selector = 'button.modal__button[type="button"]';
        const buttons = new Set([...root.querySelectorAll(selector), ...document.querySelectorAll(selector)]);
        const openVideo = [...buttons].find(button => usable(button) && /^open video$/i.test(label(button)));
        const attempt = youtubeAttempt;
        if (attempt.nativeUrl && (!attempt.url || attempt.nativeUrl === attempt.url)) {
          youtubeVideoOpened = true;
          return;
        }
        if (openVideo && !attempt.modalClicked) {
          attempt.modalClicked = true;
          attempt.openAfter = performance.now() + 1200;
          update('YouTube View: abrindo vídeo pelo widget…');
          openVideo.click();
          if (!attempt.url) youtubeVideoOpened = true;
          return;
        }
        if (attempt.url && performance.now() >= attempt.openAfter && !attempt.fallbackUrl) {
          attempt.fallbackUrl = attempt.url;
          try {
            const tab = GM_openInTab(attempt.url, { active: true, insert: true, setParent: true });
            if (!tab) throw new Error('Aba indisponível');
            attempt.tab = tab;
            youtubeVideoOpened = true;
            update('YouTube View: vídeo aberto em nova aba.');
          } catch (_) {
            update('YouTube View: falha ao abrir a aba do vídeo.');
          }
          return;
        }
        if (!attempt.fallbackUrl) update('YouTube View: aguardando link ou Open video.');
        return;
      }

      const view = [...root.querySelectorAll(controls)].find(el => usable(el) && /^views?$/i.test(label(el)));
      if (!view) {
        update('YouTube: aguardando a aba View.');
        return;
      }

      const panelId = view.getAttribute('aria-controls');
      const panel = panelId ? root.querySelector('#' + CSS.escape(panelId)) : null;
      const selected = view.matches('[aria-selected="true"], [aria-pressed="true"], .active, .selected') ||
        view.parentElement?.classList.contains('active') || (panel && usable(panel));

      const sectionLabels = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"],div,span,strong')]
        .filter(el => !el.closest(controls) && usable(el) &&
          /^(?:VIEWS|SUBSCRIPTIONS|LIKES)(?:\s*\d[\d,.]*)?$/.test(label(el)));
      const starts = [...(panel ?? root).querySelectorAll(controls)]
        .filter(el => usable(el) && /^start$/i.test(label(el)) && !youtubeCompletedStarts.has(el));
      const startInViews = starts.find(button => {
        const heading = sectionLabels.filter(el =>
          el.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING
        ).at(-1);
        return heading && /^VIEWS\b/.test(label(heading));
      });

      if (!selected && !youtubeViewClicked) {
        youtubeViewClicked = true;
        view.click();
        update('YouTube: selecionando Views.');
        return;
      }

      if (!selected && !startInViews) {
        update('YouTube: aguardando a lista Views.');
        return;
      }

      const start = startInViews ?? (selected ? starts[0] : null);
      if (!start) {
        update('YouTube View: aguardando START.');
        return;
      }

      if (!prepareVideoHandoff(root)) return;
      youtubeCompletedStarts.add(start);
      youtubeStarted = true;
      youtubeAttempt = {};
      update('YouTube View: START clicado.');
      start.click();
    }

    if (path === '/offerwall/youtube') {
        observeAvisoStart();
        watchTask(youtubeOfferwall);
        youtubeOfferwall();
        return;
    }

    if (path !== '/login') {
        update('Aguardando na página atual.');
        return;
    }

    const form = document.querySelector('form[action="https://feyorra.top/auth/login"]');
    const email = form?.querySelector('input#email[name="email"]');
    const password = form?.querySelector('input#password[name="password"]');
    const signIn = form?.querySelector('button[type="submit"]');
    if (!email || !password || !signIn) return update('Formulário de login indisponível.');

    function checkLogin() {
        if (!options.Login.checked) return update('Login desativado.');
        if (EMAIL.trim() && !email.value) email.value = EMAIL.trim();
        if (SENHA && !password.value) password.value = SENHA;
        if (!email.value.trim() || !password.value) {
            return update('Configure EMAIL e SENHA no script ou preencha o formulário.');
        }
        const responses = form.querySelectorAll('[name="cf-turnstile-response"], [name="g-recaptcha-response"]');
        if (![...responses].some(field => field.value?.trim())) {
            return update('Aguardando a resolução do Turnstile.');
        }
        if (signIn.matches(':disabled') || !signIn.getClientRects().length || !form.checkValidity()) {
            return update('Confira os campos do login.');
        }
        clearInterval(timer);
        update('Verificação concluída. Enviando login…');
        signIn.click();
    }

    const timer = setInterval(checkLogin, 350);
    form.addEventListener('submit', () => clearInterval(timer), { once: true });
    checkLogin();
})();
