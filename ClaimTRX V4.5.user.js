// ==UserScript==
// @name         ClaimTRX
// @version      4.5
// @description  Faucet e PTC próprios; login na mesma aba, painel e watchdog de 2 minutos.
// @author       FuBu
// @icon         https://claimtrx.com/public/assets/img/favicon.ico
// @match        https://claimtrx.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// ==/UserScript==


(() => {
  'use strict';
  const PREFIXO = 'fubu_claimtrx_';
  function videoHandoff(operation, id) {
    const message = document.createElement('span');
    message.dataset.operation = operation;
    message.dataset.id = id;
    document.documentElement.append(message);
    try {
      message.dispatchEvent(new Event('fubu-claimtrx-video-handoff', { bubbles: true }));
      return message.dataset.result ? JSON.parse(message.dataset.result) : null;
    } finally {
      message.remove();
    }
  }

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
                later(() => { if (!challenge()) location.href = destination; else watchPtc(destination); }, 0);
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



  // CONFIGURAÇÃO
  // Email:
  const EMAIL = '';

  // Senha:
  const SENHA = '';

  // Shortlinks: não há etapa correspondente no menu fornecido.

  // URL externa: ativar também a caixa Redirecionar.
  const REDIRECIONAMENTO_EXTERNO = '';

  const ORIGEM = 'https://claimtrx.com';
  const WATCHDOG = 120000;

  const STATUS_FAUCET_INDISPONIVEL = 'Faucet Indisponível';

  const ETAPAS = ['faucet', 'ptc', 'youtube'];

  const ROTAS = {
    faucet: '/faucet',
    ptc: '/ptc',
    youtube: '/offerwall/youtube'
  };

  const ROTULOS = {
    faucet: 'Faucet',
    ptc: 'PTC',
    youtube: 'YouTube',
    login: 'Login',
    redirect: 'Redirecionar'
  };

  const INICIO = Date.now();

  let atividade = Date.now();
  let esperaLegitima = false;
  let navegacao = null;
  let navegando = false;
  let exibicao = null;
  let listaEncerrada = null;
  let indisponivelAnunciada = false;
  let assinaturaTimer = '';
  let ultimaRota = location.pathname;

  const tentados = new Set();
  const pagina = `${Date.now()}-${Math.random()}`;

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const texto = el =>
    (el?.textContent || '').replace(/\s+/g, ' ').trim();

  const ativo = key =>
    !!GM_getValue(PREFIXO + key, key !== 'redirect');

  const tocar = () => {
    atividade = Date.now();
  };

  const caminho = () =>
    location.pathname.replace(/\/+$/, '') || '/';

  function visivel(el) {
    if (!el?.isConnected || !el.getClientRects().length) {
      return false;
    }

    for (
      let node = el;
      node instanceof Element;
      node = node.parentElement
    ) {
      const css = getComputedStyle(node);

      if (
        css.display === 'none' ||
        css.visibility === 'hidden' ||
        node.hidden
      ) {
        return false;
      }
    }

    return true;
  }

  function desafio() {
    return (
      /just a moment|attention required|security verification/i.test(
        document.title
      ) ||
      !!$('#challenge-form, #cf-challenge-running, #challenge-running')
    );
  }

  function status(msg) {
        if (String(msg).toLowerCase() === 'ptc concluído') msg = FubuPS.terminal('ptc');
        if (String(msg).toLowerCase() === 'shortlink concluído') msg = FubuPS.terminal('shortlinks');
        if (FubuPS.status(msg)) return;
    const el = $('#jc-status');

    if (el && el.textContent !== msg) {
      el.textContent = msg;
    }
  }

  function ler(key, fallback = null) {
    try {
      return (
        JSON.parse(sessionStorage.getItem(PREFIXO + key)) ??
        fallback
      );
    } catch {
      return fallback;
    }
  }

  function salvar(key, value) {
    try {
      if (value === null) {
        sessionStorage.removeItem(PREFIXO + key);
      } else {
        sessionStorage.setItem(
          PREFIXO + key,
          JSON.stringify(value)
        );
      }
    } catch {
      status(
        'Storage da sessão indisponível; verifique o navegador.'
      );
    }
  }

  function urlExterna() {
    try {
      const url = new URL(REDIRECIONAMENTO_EXTERNO);

      return (
        /^https?:$/.test(url.protocol) &&
        !url.username &&
        !url.password &&
        url.href !== location.href
      )
        ? url.href
        : null;
    } catch {
      return null;
    }
  }

  function cancelar() {
    navegacao = null;
  }

  function redirecionar(url, label, guarda) {
    if (navegacao || navegando || !guarda()) {
      return;
    }

    navegacao = {
      url,
      label,
      guarda,
      rota: location.href,
      fim: Date.now() + 5000
    };

    tocar();
  }

  function proxima(etapa) {
    const idx = ETAPAS.indexOf(etapa);
    const seguinte = ETAPAS.slice(idx + 1).find(ativo);

    if (seguinte) {
      redirecionar(
        ORIGEM + ROTAS[seguinte],
        ROTULOS[seguinte],
        () => ativo(seguinte)
      );
    } else if (ativo('redirect') && urlExterna()) {
      redirecionar(
        urlExterna(),
        'destino externo',
        () => ativo('redirect') && !!urlExterna()
      );
    } else {
      const primeira = ETAPAS.find(ativo);

      if (primeira && ROTAS[primeira] !== caminho()) {
        redirecionar(
          ORIGEM + ROTAS[primeira],
          ROTULOS[primeira],
          () => ativo(primeira)
        );
      } else if (primeira === 'faucet' && cooldown()) {
        esperaLegitima = true;

        status(
          'Faucet em cooldown; aguardando liberação do site.'
        );
      } else {
        esperaLegitima = true;

        status(
          primeira
            ? 'Ciclo encerrado; aguardando novas tarefas.'
            : 'Nenhuma tarefa marcada ou destino válido.'
        );
      }
    }
  }

  function painel() {
    if (!document.body || $('#jc-container')) {
      return;
    }

    const box = document.createElement('div');

    box.id = 'jc-container';

    box.style.cssText =
      'position:fixed!important;' +
      'top:155px!important;' +
      'right:8px!important;' +
      'width:215px!important;' +
      'box-sizing:border-box!important;' +
      'background:#222!important;' +
      'color:#fff!important;' +
      'border-radius:8px!important;' +
      'z-index:2147483647!important;' +
      'font:12px Arial!important;' +
      'padding:12px!important;' +
      'box-shadow:0 0 10px #0009!important;' +
      'text-align:left!important';

    const title = document.createElement('div');

    title.textContent = 'Script Criado por FuBu';

    title.style.cssText =
      'font-weight:bold;color:#fff;margin-bottom:10px';

    box.append(title);

    const checklist = document.createElement('div');

    checklist.id = 'jc-checklist';

    for (const key of Object.keys(ROTULOS)) {
      const label = document.createElement('label');

      label.style.cssText =
        'display:flex!important;' +
        'align-items:center!important;' +
        'gap:7px!important;' +
        'margin:7px 0!important;' +
        'color:#fff!important;' +
        'cursor:pointer!important;' +
        'font:12px Arial!important';

      const input = document.createElement('input');

      input.type = 'checkbox';
      input.checked = ativo(key);
      input.dataset.fubu = key;

      input.style.cssText =
        'appearance:auto!important;' +
        'position:static!important;' +
        'opacity:1!important;' +
        'display:inline-block!important;' +
        'width:14px!important;' +
        'height:14px!important;' +
        'margin:0!important';

      input.addEventListener('change', () => {
        GM_setValue(PREFIXO + key, input.checked);

        cancelar();

        exibicao = null;
        listaEncerrada = null;

        tocar();
      });

      label.append(
        input,
        document.createTextNode(ROTULOS[key])
      );

      checklist.append(label);
    }

    const state = document.createElement('div');

    state.id = 'jc-status';

    state.style.cssText =
      'color:#9df7a5!important;' +
      'border-top:1px solid #555!important;' +
      'padding-top:8px!important;' +
      'margin-top:9px!important;' +
      'white-space:normal!important;' +
      'font:12px Arial!important';

    state.textContent = 'Iniciando ClaimTRX…';

    box.append(checklist, state);

    document.body.append(box);
  }

  document.addEventListener('click', event => {
    const link = event.target instanceof Element
      ? event.target.closest('a[href]')
      : null;

    if (!link || event.button !== 0) {
      return;
    }

    let url;

    try {
      url = new URL(link.href, location.href);
    } catch {
      return;
    }

    if (
      url.origin !== ORIGEM ||
      !/^\/login\/?$/.test(url.pathname)
    ) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    cancelar();

    redirecionar(
      url.href,
      'Login na mesma aba',
      () => true
    );
  }, true);

  document.addEventListener('submit', event => {
    const form = event.target;

    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const url = new URL(form.action, location.href);

    if (url.origin !== ORIGEM) {
      return;
    }

    if (
      url.pathname === '/auth/login' ||
      url.pathname === '/faucet/verify' ||
      /^\/ptc\/verify\/\d+$/.test(url.pathname)
    ) {
      form.target = '_self';
    }
  }, true);

  function formulario(path) {
    return $$('form').find(f => {
      try {
        const u = new URL(f.action);

        return (
          u.origin === ORIGEM &&
          u.pathname === path
        );
      } catch {
        return false;
      }
    });
  }

  function tokenPronto(form) {
    return $$(
      '[name="cf-turnstile-response"], ' +
      '[name="g-recaptcha-response"]',
      form
    ).some(el => !!el.value?.trim());
  }

  const iconCaptchaObservados = new WeakSet();
  const iconCaptchaConfirmados = new WeakMap();

  function widgetIconCaptcha(form) {
    return $('.iconcaptcha-widget', form) ||
      $('.iconcaptcha-holder', form);
  }

  function captchaFaucetPronto(form) {
    const widget = widgetIconCaptcha(form);
    if (!widget) return tokenPronto(form);

    const resposta = () => {
      const campos = ['ic-rq', 'ic-wid', 'ic-cid'].map(
        nome => $(`[name="${nome}"]`, form)?.value?.trim()
      );
      return campos.every(Boolean) ? JSON.stringify(campos) : null;
    };

    const jq = unsafeWindow.jQuery;
    if (typeof jq === 'function' && !iconCaptchaObservados.has(widget)) {
      jq(widget)
        .on('success.claimtrx', () => {
          const valor = resposta();
          if (valor) iconCaptchaConfirmados.set(widget, valor);
        })
        .on('init.claimtrx reset.claimtrx error.claimtrx', () => {
          iconCaptchaConfirmados.delete(widget);
        });
      iconCaptchaObservados.add(widget);
    }

    return iconCaptchaConfirmados.get(widget) === resposta();
  }

  function preencher(input, value) {
    if (!input || !value || input.value === value) {
      return;
    }

    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    ).set.call(input, value);

    input.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    input.dispatchEvent(
      new Event('change', { bubbles: true })
    );

    tocar();
  }

  function alertas() {
    return $$('.alert, .swal2-popup, .sweet-alert')
      .filter(visivel)
      .map(texto)
      .filter(Boolean);
  }

  function saldo() {
    const card = $$('.main-content .card-content')
      .find(el =>
        texto($('h5', el)).toLowerCase() === 'balance'
      );

    const match = texto(
      $('h2', card || document.createElement('div'))
    ).match(/^([\d,]+(?:\.\d+)?)\s+Coins?$/i);

    return match
      ? Number(match[1].replaceAll(',', ''))
      : null;
  }

  function cooldown() {
    const card = $$('.main-content .card-content')
      .find(el => texto($('h5', el)) === 'Time Left');

    if (!card) {
      return false;
    }

    const minuto = $('#minute', card);
    const segundo = $('#second', card);

    if (minuto && segundo) {
      const m = texto(minuto);
      const s = texto(segundo);

      if (/^\d+$/.test(m) && /^\d+$/.test(s)) {
        return Number(m) * 60 + Number(s) > 0;
      }
    }

    const value = texto(card);

    const relogio = value.match(
      /\b(\d+):(\d{1,2})(?::(\d{1,2}))?\b/
    );

    if (relogio) {
      return relogio.slice(1).some(n => Number(n) > 0);
    }

    if (/\bREADY\b/i.test(value)) {
      return false;
    }

    return /\b[1-9]\d*\s*(?:seconds?|minutes?|hours?|[smh]\b)/i
      .test(value);
  }

  function claimAusente() {
    // Não confundir login, cooldown ou envio pendente com Claim indisponível.
    if (!document.querySelector('.main-content') ||
        formulario('/auth/login') || cooldown() ||
        ler('pendente')?.tipo === 'faucet' || tentados.has('faucet:')) {
      return false;
    }

    const form = formulario('/faucet/verify');
    return !form || !form.querySelector('button.claim-button[type="submit"]');
  }

  function exigeMoedasParaFaucet() {
    const area = document.querySelector('.main-content') || document.body;
    return /\bEarn\s+[\d,.]+\s+more\s+coins\s+from\s+YouTube\s*,\s*PTC\s*,?\s+or\s+Subscribe\s*(?:&|and)\s*Earn\s+to\s+continue\s+faucet\s+claiming\b/i
      .test(area?.innerText || '');
  }

  function exigeSubscribeEarn() {
    const candidatos = $$(
      '.main-content .alert, ' +
      '.main-content [role="alert"], ' +
      '.main-content div'
    );

    return candidatos.some(el => {
      if (!visivel(el)) {
        return false;
      }

      const conteudo = el.matches('.alert, [role="alert"]')
        ? texto(el)
        : [...el.childNodes]
            .filter(n => n.nodeType === Node.TEXT_NODE)
            .map(n => n.textContent)
            .join(' ');

      const aviso = conteudo
        .replace(/\s+/g, ' ')
        .match(
          /\b(\d+)\s+Subscribe\s*(?:&|and)\s*Earn\s+required\s+to\s+continue\s+claiming\b/i
        );

      return !!aviso && Number(aviso[1]) > 0;
    });
  }

  function idAnuncio() {
    return caminho().match(
      /^\/ptc\/(?:view|verify)\/(\d+)$/
    )?.[1] || null;
  }

  function destinoProprio(el) {
    const raw = el.getAttribute('href') ||
      el.getAttribute('onclick')?.match(
        /^\s*window\.location(?:\.href)?\s*=\s*['"]([^'"]+)['"]\s*;?\s*$/
      )?.[1];

    if (!raw) {
      return null;
    }

    try {
      const u = new URL(raw, location.href);

      return (
        u.origin === ORIGEM &&
        /^\/ptc\/view\/\d+$/.test(u.pathname)
      )
        ? u
        : null;
    } catch {
      return null;
    }
  }

  function ocultarExternos() {
    if (caminho() !== '/ptc') {
      return;
    }

    for (const body of $$('.main-content .card-body')) {
      if (!$('.card-title', body)) {
        continue;
      }

      const controles = $$(
        'button[onclick], a[href]',
        body
      );

      if (
        !controles.length ||
        controles.some(destinoProprio)
      ) {
        continue;
      }

      const card =
        body.closest('.col-md-6.col-lg-6') ||
        body.closest('.card');

      if (
        card &&
        card.style.getPropertyValue('display') !== 'none'
      ) {
        card.style.setProperty(
          'display',
          'none',
          'important'
        );
      }
    }
  }

  function prepararEntradaPTC() {
    const entrada = ler('ptc_entrada');
    const pendente = ler('pendente');
    const execucao = ler('ptc_execucao');

    const retorno = execucao && (
      (
        entrada &&
        entrada.execucao === execucao.id &&
        entrada.rota === caminho() &&
        Date.now() - entrada.quando < WATCHDOG
      ) ||
      (
        pendente?.tipo === 'ptc' &&
        pendente.execucao === execucao.id &&
        Date.now() - pendente.quando < WATCHDOG &&
        (
          caminho() === '/ptc' ||
          idAnuncio() === pendente.id
        )
      )
    );

    salvar('ptc_entrada', null);

    if (!retorno) {
      salvar('ptc_execucao', null);

      if (pendente?.tipo === 'ptc') {
        salvar('pendente', null);
      }
    }
  }

  function iniciarExecucaoPTC() {
    let e = ler('ptc_execucao');

    if (!e) {
      e = {
        id: pagina,
        confirmados: [],
        incerta: false
      };

      salvar('ptc_execucao', e);
    }

    return e;
  }

  function marcarIncerta(p) {
    const e = ler('ptc_execucao');

    if (e && p.execucao === e.id) {
      e.incerta = true;

      salvar('ptc_execucao', e);
    }
  }

  function proprios() {
    return $$(
      '.main-content .card-body button[onclick], ' +
      '.main-content .card-body a[href]'
    ).flatMap(el => {
      const u = destinoProprio(el);

      return u && visivel(el) && !el.disabled
        ? [{
            el,
            url: u.href,
            id: u.pathname.split('/').pop()
          }]
        : [];
    });
  }

  function enviar(form, button, tipo, id = null) {
    const key = tipo === 'login' ? 'login' : tipo;
    const attempt = `${tipo}:${id || ''}`;

    if (
      !ativo(key) ||
      tentados.has(attempt) ||
      navegacao ||
      navegando ||
      desafio() ||
      !form?.isConnected ||
      !visivel(button) ||
      button.disabled ||
      !(tipo === 'faucet' ? captchaFaucetPronto(form) : tokenPronto(form))
    ) {
      return;
    }

    salvar('pendente', {
      tipo,
      id,
      quando: Date.now(),
      pagina,
      saldo: saldo(),
      anteriores: alertas(),
      execucao: tipo === 'ptc'
        ? iniciarExecucaoPTC().id
        : null
    });

    tentados.add(attempt);

    tocar();

    form.target = '_self';

    status(
      tipo === 'login'
        ? 'Login: enviando…'
        : `${ROTULOS[tipo]}: aguardando crédito confirmado…`
    );

    button.click();
  }

  function registrarSucesso(p) {
    salvar('pendente', null);

    tocar();

    if (p.tipo === 'faucet') {
      exibicao = {
        mensagem: 'Faucet Concluído',
        ate: Date.now() + 5000,
        tipo: 'faucet'
      };
    } else if (p.tipo === 'ptc') {
      const e = ler('ptc_execucao');

      if (!e || p.execucao !== e.id) {
        return;
      }

      if (!e.confirmados.includes(p.id)) {
        e.confirmados.push(p.id);
      }

      FubuPS.confirm('ptc', p.execucao + ':' + p.id + ':' + p.quando);
      salvar('ptc_execucao', e);

      if (caminho() !== '/ptc') {
        redirecionar(
          ORIGEM + '/ptc',
          'lista de PTC',
          () => ativo('ptc')
        );
      }

      status(
        'PTC: crédito confirmado; retornando à lista.'
      );
    }
  }

  function pendencia() {
    const p = ler('pendente');

    if (!p) {
      return false;
    }

    if (Date.now() - p.quando > WATCHDOG) {
      if (p.tipo === 'ptc') {
        marcarIncerta(p);
      }

      salvar('pendente', null);

      status(
        'Tentativa expirada sem confirmação; confira a mensagem da plataforma.'
      );

      return false;
    }

    if (p.tipo === 'login') {
      if (
        $('a[href="https://claimtrx.com/auth/logout"]')
      ) {
        salvar('pendente', null);

        return false;
      }

      if (
        p.pagina !== pagina ||
        alertas().some(t => !p.anteriores.includes(t))
      ) {
        salvar('pendente', null);

        tentados.add('login:');

        esperaLegitima = true;

        status(
          'Login não confirmado; confira os dados e a mensagem do site.'
        );

        return true;
      }

      status('Login: aguardando resposta do site…');

      return true;
    }

    const rotaCorreta = p.tipo === 'faucet'
      ? /^\/faucet(?:\/verify)?$/.test(caminho())
      : caminho() === '/ptc' || idAnuncio() === p.id;

    if (!rotaCorreta) {
      return false;
    }

    const novas = alertas()
      .filter(t => !p.anteriores.includes(t));

    const credito = novas.some(t =>
      /(?:you (?:have )?(?:earned|received)|(?:reward|coins?) (?:has been |have been )?(?:credited|added)|successfully (?:claimed|credited)|added to your balance)/i.test(t) &&
      !/fail|error|invalid|not credited/i.test(t)
    );

    const atual = saldo();

    if (
      credito ||
      (
        p.tipo === 'faucet' &&
        p.pagina !== pagina &&
        p.saldo !== null &&
        atual !== null &&
        atual > p.saldo
      )
    ) {
      registrarSucesso(p);

      return true;
    }

    if (
      novas.some(t =>
        /invalid|failed|error|incorrect|expired/i.test(t)
      )
    ) {
      if (p.tipo === 'ptc') {
        marcarIncerta(p);
      }

      salvar('pendente', null);

      tentados.add(`${p.tipo}:${p.id || ''}`);

      esperaLegitima = true;

      status(
        `${ROTULOS[p.tipo]}: falha informada pelo site; confira a mensagem.`
      );

      return true;
    }

    if (p.tipo === 'faucet' && cooldown()) {
      salvar('pendente', null);

      return false;
    }

    status(
      `${ROTULOS[p.tipo]}: aguardando crédito confirmado…`
    );

    return true;
  }

  function login() {
    if (!ativo('login')) {
      esperaLegitima = true;

      status('Login desmarcado; aguardando.');

      return;
    }

    const form = formulario('/auth/login');

    if (!form) {
      status('Login: aguardando formulário.');

      return;
    }

    preencher($('#email', form), EMAIL);
    preencher($('#password', form), SENHA);

    if (
      !$('#email', form)?.value ||
      !$('#password', form)?.value
    ) {
      esperaLegitima = true;

      status(
        'Login: preencha email e senha no código ou na página.'
      );

      return;
    }

    if (tentados.has('login:')) {
      esperaLegitima = true;

      status(
        'Login: confira a mensagem do site antes de tentar novamente.'
      );

      return;
    }

    if (!tokenPronto(form)) {
      esperaLegitima = true;

      status('Login: aguardando Cloudflare…');

      return;
    }

    enviar(
      form,
      $('button[type="submit"]', form),
      'login'
    );
  }

  function faucet() {
    if (!ativo('faucet')) {
      esperaLegitima = true;

      status('Faucet desmarcada; aguardando.');

      return;
    }

    if (cooldown()) {
      proxima('faucet');

      return;
    }

    const form = formulario('/faucet/verify');

    if (!form) {
      status(
        'Faucet: formulário ausente; aguardando estado reconhecido.'
      );

      return;
    }

    if (tentados.has('faucet:')) {
      esperaLegitima = true;

      status(
        'Faucet: envio já realizado; confira a resposta do site.'
      );

      return;
    }

    const captchaPronto = captchaFaucetPronto(form);
    const button = $(
      'button.claim-button[type="submit"]',
      form
    );

    if (!button || button.disabled) {
      status(
        'Faucet: aguardando liberação do botão pelo site.'
      );

      return;
    }

    if (!captchaPronto) {
      esperaLegitima = true;

      status(widgetIconCaptcha(form)
        ? 'Faucet: aguardando IconCaptcha…'
        : 'Faucet: aguardando Cloudflare…');

      return;
    }

    enviar(form, button, 'faucet');
  }

  function ptc() {
    if (!ativo('ptc')) {
      esperaLegitima = true;

      status('PTC desmarcado; aguardando.');

      return;
    }

    const id = idAnuncio();

    if (id) {
      const counter = $('#ptcCountdown');

      if (
        counter &&
        texto(counter) !== assinaturaTimer
      ) {
        assinaturaTimer = texto(counter);

        tocar();
      }

      const modal = $('#ptcCaptcha');

      if (
        !visivel(modal) ||
        modal.getAttribute('aria-hidden') === 'true'
      ) {
        status(
          'PTC: aguardando contador e modal do site…'
        );

        return;
      }

      const form = formulario('/ptc/verify/' + id);

      if (!form) {
        status(
          'PTC: aguardando formulário de verificação.'
        );

        return;
      }

      if (tentados.has(`ptc:${id}`)) {
        esperaLegitima = true;

        status(
          'PTC: envio já realizado; confira a resposta do site.'
        );

        return;
      }

      if (!tokenPronto(form)) {
        esperaLegitima = true;

        status('PTC: aguardando Cloudflare…');

        return;
      }

      enviar(
        form,
        $('#verify', form),
        'ptc',
        id
      );

      return;
    }

    if (
      caminho() !== '/ptc' ||
      !$('.main-content .card-content')
    ) {
      status('PTC: aguardando lista reconhecida.');

      return;
    }

    const e = ler('ptc_execucao');
    const feitos = e?.confirmados || [];
    const lista = proprios();

    const item = lista.find(x =>
      !feitos.includes(x.id)
    );

    if (item) {
      iniciarExecucaoPTC();

      redirecionar(
        item.url,
        'PTC próprio ' + item.id,
        () =>
          ativo('ptc') &&
          proprios().some(x => x.id === item.id)
      );

      return;
    }

    if (lista.length) {
      esperaLegitima = true;

      status(
        'PTC: aguardando a plataforma atualizar a lista.'
      );

      return;
    }

    if (e?.incerta) {
      esperaLegitima = true;

      status(
        'PTC: há tentativa sem crédito confirmado; confira a resposta do site.'
      );

      return;
    }

    if (listaEncerrada?.rota === caminho()) {
      esperaLegitima = true;

      status(listaEncerrada.mensagem);

      return;
    }

    const msg = feitos.length
      ? 'PTC Concluído'
      : 'Nenhum PTC Disponível';

    exibicao = {
      mensagem: msg,
      ate: Date.now() + 5000,
      tipo: 'ptc'
    };

    status(msg);
  }

  let youtubeViewClicked = false;
  let youtubeStarted = false;
  let youtubeVideoOpened = false;
  let youtubeHandoff = null;
  let youtubePreviousNotices = new Set();
  let youtubeNextAt = null;
  let youtubeAttemptedControls = new WeakSet();
  let youtubeResumeMayShowModal = false;

  function youtubeCompletionNotices(root) {
    const selector = '[role="alert"],[role="status"],div,span,p,strong,b,h2,h3,h4';
    const nodes = new Set([...document.querySelectorAll(selector), ...root.querySelectorAll(selector)]);
    return [...nodes].filter(node =>
      /^Task completed[.!]?(?:\s+You earned[^\n]*)?$/i.test((node.innerText || '').trim()) &&
      node.getClientRects().length && getComputedStyle(node).visibility === 'visible'
    );
  }

  function prepareYouTubeVideo(root) {
    youtubePreviousNotices = new Set(youtubeCompletionNotices(root));
    youtubeHandoff = crypto.randomUUID();
    if (videoHandoff('open', youtubeHandoff)?.id !== youtubeHandoff) {
      youtubeHandoff = null;
      status('YouTube: instale e ative o script ClaimTRX YouTube Player.');
      return false;
    }
    youtubeVideoOpened = true;
    return true;
  }

  function youtubeOfferwall() {
    esperaLegitima = true;
    const widget = document.getElementById('aviso-widget');
    const root = widget?.shadowRoot ?? widget;
    if (!root) {
      status('YouTube: aguardando o widget Aviso.');
      return;
    }

    const controls = 'button, a, [role="tab"], [role="button"], input[type="button"]';
    const label = el => (el.innerText || el.value || el.textContent || '').trim();
    const usable = el => el.getClientRects().length &&
      !el.matches(':disabled, [aria-disabled="true"], .disabled') &&
      getComputedStyle(el).visibility === 'visible';
    const findOpenVideo = () => {
      const selector = 'button.modal__button[type="button"]';
      const buttons = new Set([...root.querySelectorAll(selector), ...document.querySelectorAll(selector)]);
      return [...buttons].find(button => usable(button) && /^open video$/i.test(label(button)));
    };

    if (youtubeVideoOpened) {
      const handoff = videoHandoff('read', youtubeHandoff);
      if (handoff?.id === youtubeHandoff && handoff.timedOut) {
        videoHandoff('clear', youtubeHandoff);
        status('YouTube View: erro após 10 segundos. Atualizando a lista…');
        location.reload();
        return;
      }
      if (youtubeResumeMayShowModal) {
        const openVideo = findOpenVideo();
        if (openVideo) {
          youtubeResumeMayShowModal = false;
          openVideo.click();
          return;
        }
      }
      if (youtubeNextAt === null) {
        const notices = youtubeCompletionNotices(root);
        const fresh = notices.some(node => !youtubePreviousNotices.has(node));
        youtubePreviousNotices = new Set(notices);
        if (!fresh) {
          status('YouTube View: aguardando Task completed.');
          return;
        }
        youtubeNextAt = performance.now() + 4000;
      }

      const remaining = Math.ceil((youtubeNextAt - performance.now()) / 1000);
      if (remaining > 0) {
        status(`YouTube View: tarefa concluída. Próxima em ${remaining}s.`);
        return;
      }

      videoHandoff('clear', youtubeHandoff);
      youtubeStarted = false;
      youtubeVideoOpened = false;
      youtubeResumeMayShowModal = false;
      youtubeHandoff = null;
      youtubeNextAt = null;
    }

    if (youtubeStarted) {
      const openVideo = findOpenVideo();
      if (!openVideo) {
        status('YouTube View: aguardando Open video.');
        return;
      }
      if (!prepareYouTubeVideo(root)) return;
      status('YouTube View: abrindo vídeo…');
      openVideo.click();
      return;
    }

    const view = [...root.querySelectorAll(controls)].find(el => usable(el) && /^views?$/i.test(label(el)));
    if (!view) {
      status('YouTube: aguardando a aba View.');
      return;
    }

    const panelId = view.getAttribute('aria-controls');
    const panel = panelId ? root.querySelector('#' + CSS.escape(panelId)) : null;
    const selected = view.matches('[aria-selected="true"], [aria-pressed="true"], .active, .selected') ||
      view.parentElement?.classList.contains('active') || (panel && usable(panel));

    const sectionLabels = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"],div,span,strong')]
      .filter(el => !el.closest(controls) && usable(el) &&
        /^(?:VIEWS|SUBSCRIPTIONS|LIKES)(?:\s*\d[\d,.]*)?$/.test(label(el)));
    const available = [...(panel ?? root).querySelectorAll(controls)]
      .filter(el => usable(el) && !youtubeAttemptedControls.has(el));
    const inViews = button => {
      const heading = sectionLabels.filter(el =>
        el.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING
      ).at(-1);
      return heading ? /^VIEWS\b/.test(label(heading)) : selected;
    };
    const start = available.find(button => /^start$/i.test(label(button)) && inViews(button));
    const resume = available.find(button => /^continue\s+watching$/i.test(label(button)) && inViews(button));

    if (!selected && !youtubeViewClicked) {
      youtubeViewClicked = true;
      view.click();
      status('YouTube: selecionando Views.');
      return;
    }

    if (!selected && !start && !resume) {
      status('YouTube: aguardando a lista Views.');
      return;
    }

    if (!start) {
      if (!resume) {
        status('YouTube View: aguardando Start ou Continue watching.');
        return;
      }
      if (!prepareYouTubeVideo(root)) return;
      youtubeAttemptedControls.add(resume);
      youtubeResumeMayShowModal = true;
      status('YouTube View: retomando tarefa pendente…');
      resume.click();
      return;
    }

    youtubeAttemptedControls.add(start);
    youtubeStarted = true;
    status('YouTube View: START clicado.');
    start.click();
  }

  function tick() {
    painel();
    ocultarExternos();

    if (
      !document.body ||
      document.readyState === 'loading'
    ) {
      return;
    }

    esperaLegitima = false;

    if (location.pathname !== ultimaRota) {
      ultimaRota = location.pathname;
      youtubeViewClicked = false;
      youtubeStarted = false;
      youtubeVideoOpened = false;
      if (youtubeHandoff) videoHandoff('clear', youtubeHandoff);
      youtubeHandoff = null;
      youtubeNextAt = null;
      youtubePreviousNotices.clear();
      youtubeAttemptedControls = new WeakSet();
      youtubeResumeMayShowModal = false;

      cancelar();

      exibicao = null;
      listaEncerrada = null;

      tocar();
    }

    if (desafio()) {
      cancelar();

      tocar();

      status(
        'Cloudflare de página inteira: automação pausada.'
      );

      return;
    }

    if (!navegando && /^\/faucet(?:\/verify)?$/.test(caminho()) &&
        ativo('faucet') && ativo('youtube') && exigeMoedasParaFaucet()) {
      cancelar();
      exibicao = null;
      if (ler('pendente')?.tipo === 'faucet') salvar('pendente', null);
      if (String(window.name || '').startsWith('FCV13_OWNER:') ||
          document.querySelector('[id^="fc-panel-v13-"]')) {
        esperaLegitima = true;
        status('ClaimTRX: desbloqueio YouTube solicitado.');
        return;
      }
      status('Abrindo tarefas do YouTube.');
      navegando = true;
      tocar();
      location.assign(ORIGEM + ROTAS.youtube);
      return;
    }

    if (caminho() === ROTAS.youtube) {
      if (ativo('youtube')) youtubeOfferwall();
      else {
        esperaLegitima = true;
        status('YouTube desmarcado; aguardando.');
      }
      return;
    }

    if (navegando) {
      return;
    }

    if (navegacao) {
      const n = navegacao;

      if (
        location.href !== n.rota ||
        !n.guarda()
      ) {
        cancelar();

        return;
      }

      const segundos = Math.max(
        0,
        Math.ceil((n.fim - Date.now()) / 1000)
      );

      status(
        `Redirecionando para ${n.label} em ${segundos}s…`
      );

      if (segundos === 0) {
        const rota = new URL(n.url).pathname;
        const e = ler('ptc_execucao');

        if (
          e &&
          (
            rota === '/ptc' ||
            /^\/ptc\/view\/\d+$/.test(rota)
          )
        ) {
          salvar('ptc_entrada', {
            rota,
            execucao: e.id,
            quando: Date.now()
          });
        }

        navegando = true;

        tocar();

        location.assign(n.url);
      }

      return;
    }

    if (exibicao) {
      if (!ativo(exibicao.tipo)) {
        exibicao = null;

        return;
      }

      status(exibicao.mensagem);

      if (Date.now() >= exibicao.ate) {
        const tipo = exibicao.tipo;

        exibicao = null;

        if (tipo === 'ptc') {
          listaEncerrada = {
            rota: caminho(),
            mensagem:
              $('#jc-status')?.textContent ||
              'Nenhum PTC Disponível'
          };

          salvar('ptc_execucao', null);
        }

        proxima(tipo);
      }

      return;
    }

    if (Date.now() - INICIO < 2000) {
      return;
    }

    const rota = caminho();

    if (
      (
        /^\/faucet(?:\/|$)/.test(rota) &&
        !ativo('faucet')
      ) ||
      (
        /^\/ptc(?:\/|$)/.test(rota) &&
        !ativo('ptc')
      )
    ) {
      esperaLegitima = true;

      status('Tarefa desmarcada; aguardando.');

      return;
    }

    if (/^\/faucet(?:\/verify)?$/.test(rota)) {
      if (exigeSubscribeEarn() || claimAusente()) {
        const p = ler('pendente');

        if (p?.tipo === 'faucet') {
          salvar('pendente', null);
        }

        if (!indisponivelAnunciada) {
          indisponivelAnunciada = true;

          exibicao = {
            mensagem: STATUS_FAUCET_INDISPONIVEL,
            ate: Date.now() + 5000,
            tipo: 'faucet'
          };

          status(STATUS_FAUCET_INDISPONIVEL);
        } else {
          esperaLegitima = true;

          status(STATUS_FAUCET_INDISPONIVEL);
        }

        return;
      }

      indisponivelAnunciada = false;
    }

    if (pendencia()) {
      return;
    }

    if (
      formulario('/auth/login') ||
      rota === '/login'
    ) {
      login();
    } else if (
      rota === '/' &&
      !$('a[href="https://claimtrx.com/auth/logout"]')
    ) {
      if (ativo('login')) {
        redirecionar(
          ORIGEM + '/login',
          'Login na mesma aba',
          () => ativo('login')
        );
      } else {
        esperaLegitima = true;

        status('Login desmarcado; aguardando.');
      }
    } else if (
      /^\/faucet(?:\/verify)?$/.test(rota)
    ) {
      faucet();
    } else if (
      /^\/ptc(?:\/(?:view|verify)\/\d+)?$/.test(rota)
    ) {
      ptc();
    } else if (
      rota === '/dashboard' ||
      rota === '/'
    ) {
      proxima(null);
    } else {
      esperaLegitima = true;

      status(
        'Página fora do ciclo de coleta; aguardando.'
      );
    }

    if (esperaLegitima) {
      tocar();
    }
  }

  prepararEntradaPTC();

  setInterval(() => {
    try {
      tick();

      if (
        !desafio() &&
        !esperaLegitima &&
        !navegacao &&
        !navegando &&
        Date.now() - atividade >= WATCHDOG
      ) {
        status(
          'Watchdog: 2 minutos sem progresso; recarregando…'
        );

        navegando = true;

        location.reload();
      }
    } catch {
      status(
        'Falha na automação; confira o estado da página.'
      );
    }
  }, 500);

  document.addEventListener(
    'DOMContentLoaded',
    painel,
    { once: true }
  );

  window.addEventListener('focus', () => {
    try {
      tick();
    } catch {}
  });

  document.addEventListener('visibilitychange', () => {
    try {
      tick();
    } catch {}
  });
})();