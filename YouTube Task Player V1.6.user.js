// ==UserScript==
// @name         YouTube Task Player
// @namespace    fubu.claimtrx.youtube-player
// @version      1.6
// @description  Reprodução e confirmação de vídeos de tarefas.
// @author       FuBu
// @icon         https://claimtrx.com/public/assets/img/favicon.ico
// @match        https://claimtrx.com/offerwall/youtube*
// @match        https://feyorra.top/offerwall/youtube*
// @match        https://quickvideoview.blogspot.com/*
// @match        https://timetoplayvideo.blogspot.com/*
// @match        https://viewvideostream.blogspot.com/*
// @match        https://playvideosstream.blogspot.com/*
// @match        https://playvideostreams.blogspot.com/*
// @match        https://watchnowstreams.blogspot.com/*
// @match        https://viewsstreamvideo.blogspot.com/*
// @match        https://videotimeplus.blogspot.com/*
// @match        https://playvideotimewatch.blogspot.com/*
// @match        https://viewvideoplaytime.blogspot.com/*
// @match        https://watchvideoviewtime.blogspot.com/*
// @match        https://playlivestreamvideo.blogspot.com/*
// @match        https://videotimewatchlive.blogspot.com/*
// @match        https://www.youtube.com/embed/*
// @match        https://m.youtube.com/embed/*
// @match        https://www.youtube-nocookie.com/embed/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// ==/UserScript==


(() => {
  'use strict';
  const youtubeHandoffKey = 'claimtrx_youtube_handoff';
  const youtubeVideoTimeoutMs = 10000;
  const youtubeHandoffMs = 10 * 60 * 1000;
  const videoOrigins = [
    'https://quickvideoview.blogspot.com',
    'https://timetoplayvideo.blogspot.com',
    'https://viewvideostream.blogspot.com',
    'https://playvideosstream.blogspot.com',
    'https://playvideostreams.blogspot.com',
    'https://watchnowstreams.blogspot.com',
    'https://viewsstreamvideo.blogspot.com',
    'https://videotimeplus.blogspot.com',
    'https://playvideotimewatch.blogspot.com',
    'https://viewvideoplaytime.blogspot.com',
    'https://watchvideoviewtime.blogspot.com',
    'https://playlivestreamvideo.blogspot.com',
    'https://videotimewatchlive.blogspot.com',
  ];
  const platformEvents = {
    'https://claimtrx.com': 'fubu-claimtrx-video-handoff',
    'https://feyorra.top': 'fubu-feyorra-video-handoff',
  };
  const handoffEvent = platformEvents[location.origin];
  if (handoffEvent) {
    if (window.top !== window.self || !/^\/offerwall\/youtube\/?$/.test(location.pathname)) return;
    document.addEventListener(handoffEvent, event => {
      const message = event.target;
      if (!(message instanceof HTMLElement) || message.parentElement !== document.documentElement) return;
      const { operation, id } = message.dataset;
      if (!/^[\da-f-]{36}$/i.test(id || '')) return;
      const current = GM_getValue(youtubeHandoffKey, null);
      if (operation === 'open') {
        if (current?.platform && current.platform !== location.origin &&
            !current.completed && !current.timedOut && Date.now() - current.openedAt < youtubeHandoffMs) {
          message.dataset.result = JSON.stringify({ busy: true });
          return;
        }
        const job = { id, platform: location.origin, openedAt: Date.now(), completed: false };
        GM_setValue(youtubeHandoffKey, job);
        message.dataset.result = JSON.stringify(job);
      } else if (current?.id === id && (!current.platform || current.platform === location.origin)) {
        if (operation === 'read') message.dataset.result = JSON.stringify(current);
        if (operation === 'clear') GM_setValue(youtubeHandoffKey, null);
      }
    });
    return;
  }

  const activeHandoff = () => {
    const job = GM_getValue(youtubeHandoffKey, null);
    return job && !job.completed && !job.timedOut && Date.now() - job.openedAt < youtubeHandoffMs ? job : null;
  };

  if (window.top !== window.self) {
    const fromQuickVideo = videoOrigins.some(origin =>
      location.ancestorOrigins?.[0] === origin ||
      document.referrer === origin || document.referrer.startsWith(origin + '/')
    );
    const handoff = activeHandoff();
    if (location.pathname.startsWith('/embed/') && fromQuickVideo && handoff) {
      waitForVideoControl(() => {
        if (activeHandoff()?.id !== handoff.id) return true;
        const video = document.querySelector('video');
        if (video && !video.paused) return true;

        const icon = document.querySelector('c3-icon.ytmCuedOverlayPlayButtonIcon');
        const play = icon?.closest('button, [role="button"]') ??
          document.querySelector('.ytp-large-play-button');
        const canClick = play instanceof HTMLElement &&
          !play.matches(':disabled, [aria-disabled="true"]') && play.getClientRects().length;
        if (!canClick && (!video || video.readyState < 1)) return false;
        if (video) video.muted = true;
        if (canClick) play.click();

        globalThis.setTimeout(() => {
          if (activeHandoff()?.id !== handoff.id) return;
          const video = document.querySelector('video');
          if (!video?.isConnected || !video.paused) return;
          video.muted = true;
          video.play().catch(error => {
            if (!video.isConnected || !video.paused || !document.body) return;
            const notice = document.createElement('div');
            notice.setAttribute('role', 'status');
            notice.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#222;color:white;padding:8px;border-radius:6px;pointer-events:none';
            notice.textContent = error.name === 'NotAllowedError'
              ? 'O navegador exige um clique. Aperte Play.'
              : 'A reprodução automática falhou. Aperte Play.';
            document.body.append(notice);
            video.addEventListener('playing', () => notice.remove(), { once: true });
          });
        }, 750);
        return true;
      });
    }
    return;
  }

  if (videoOrigins.includes(location.origin)) {
    const params = new URLSearchParams(location.search);
    if (params.has('video_id') && params.has('task_id')) {
      const handoff = activeHandoff();
      if (!handoff) return;
      const deadline = performance.now() + youtubeVideoTimeoutMs;
      waitForVideoControl(() => {
        if (activeHandoff()?.id !== handoff.id) return true;
        const pageText = document.body?.innerText ?? '';
        const credited = /Payment for watching the video has been credited/i.test(pageText) &&
          /View completed/i.test(pageText);
        if (!credited && performance.now() < deadline) return false;

        const current = GM_getValue(youtubeHandoffKey, null);
        const matches = handoff && current?.id === handoff.id && !current.completed &&
          !current.timedOut && Date.now() - current.openedAt < youtubeHandoffMs;
        if (!credited && !matches) return true;

        if (document.body) {
          const status = document.createElement('div');
          status.id = 'jc-status';
          status.setAttribute('role', 'status');
          status.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483647;background:#222;color:#9df7a5;padding:10px;border-radius:6px';
          status.textContent = credited ? 'YouTube View: crédito confirmado.' :
            'YouTube View: erro. Sem confirmação após 10 segundos.';
          document.body.append(status);
        }

        if (matches) {
          GM_setValue(youtubeHandoffKey, { ...current, completed: credited, timedOut: !credited });
          window.close();
        }
        return true;
      });
    }
    return;
  }

  function waitForVideoControl(check) {
    const timer = globalThis.setInterval(() => {
      if (check()) globalThis.clearInterval(timer);
    }, 350);
  }

})();
