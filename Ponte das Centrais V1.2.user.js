// ==UserScript==
// @name         Ponte das Centrais — FuBu
// @namespace    fubu.central.bridge
// @version      1.2
// @description  Encaminha pedidos de desbloqueio do ClaimTRX e do Feyorra entre as Centrais.
// @author       FuBu
// @icon         data:image/jpeg;base64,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
// @match        https://example.com/*
// @match        https://example.net/*
// @grant        GM_getValue
// @grant        GM_setValue
// @noframes
// @run-at       document-start
// ==/UserScript==

(() => {
    'use strict';

    if (location.pathname !== '/' || location.search) return;
    const faucetCentral = location.origin === 'https://example.com';
    const workerCentral = location.origin === 'https://example.net';
    function registerQueue(platform) {
        const jobKey = platform + '-youtube-job';
        document.addEventListener('fubu-' + platform + '-queue', event => {
            const node = event.target;
            if (!(node instanceof HTMLElement) || node.parentElement !== document.documentElement ||
                !node.hasAttribute('data-fubu-queue-op')) return;

            const operation = node.getAttribute('data-fubu-queue-op');
            const id = node.getAttribute('data-fubu-queue-id');
            const sessionId = node.getAttribute('data-fubu-queue-session');
            const job = GM_getValue(jobKey, null);
            let result = job;

            if (operation === 'enqueue' && faucetCentral && /^[\w:-]{1,160}$/.test(id ?? '')) {
                if (!job || (job.state === 'done' && job.id !== id)) {
                    result = { id, state: 'awaiting-close' };
                    GM_setValue(jobKey, result);
                }
            } else if (operation === 'ready' && faucetCentral &&
                       job?.id === id && job.state === 'awaiting-close') {
                result = { id, state: 'queued' };
                GM_setValue(jobKey, result);
            } else if (operation === 'reserve' && workerCentral &&
                       job?.id === id && job.state === 'queued' && /^[\w:-]{1,160}$/.test(sessionId ?? '')) {
                result = { ...job, state: 'running', sessionId };
                GM_setValue(jobKey, result);
            } else if (operation === 'release' && workerCentral &&
                       job?.id === id && job.state === 'running' && job.sessionId === sessionId) {
                result = { id, state: 'done' };
                GM_setValue(jobKey, result);
            } else if (operation === 'retry' && workerCentral &&
                       job?.id === id && job.state === 'running' && job.sessionId === sessionId) {
                result = { id, state: 'queued', retryAt: Date.now() + 15000 };
                GM_setValue(jobKey, result);
            } else if (operation !== 'read') {
                return;
            }

            node.setAttribute('data-fubu-queue-response', JSON.stringify(result));
        });
    }

    registerQueue('claimtrx');
    registerQueue('feyorra');
})();
