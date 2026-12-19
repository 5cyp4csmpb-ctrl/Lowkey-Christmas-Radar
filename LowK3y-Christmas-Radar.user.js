// ==UserScript==
// @name         LowK3y Christmas Radar
// @namespace    LowK3y Industries
// @version      0.1.0
// @description  Local visual highlights for Christmas Town gifts, keys, chests and Santa. No automation or network requests.
// @match        https://www.torn.com/christmas_town.php*
// @updateURL    https://raw.githubusercontent.com/5cyp4csmpb-ctrl/Lowkey-Christmas-Radar/main/LowK3y-Christmas-Radar.user.js
// @downloadURL  https://raw.githubusercontent.com/5cyp4csmpb-ctrl/Lowkey-Christmas-Radar/main/LowK3y-Christmas-Radar.user.js
// @grant        none
// @run-at       document-end
// ==/UserScript==
(() => {
  'use strict';
  if (window.top !== window.self || document.getElementById('lk3y-ct-style')) return;

  // CSS only: use existing sprite markup, retain game clipping, fog, opacity,
  // visibility, hitboxes and artwork. No observers, polling or game-state reads.
  const style = document.createElement('style');
  style.id = 'lk3y-ct-style';
  style.textContent = `
    .items-layer .ct-item img {
      outline: 3px solid #39ff6b !important;
      outline-offset: -3px !important;
      border-radius: 4px;
    }
    .items-layer .ct-item img[src*="/chests/" i],
    .items-layer .ct-item img[src*="/combinationChest/" i] {
      outline-color: #ffd447 !important;
    }
    .items-layer .ct-item img[src*="/keys/" i] {
      outline-color: #d68aff !important;
    }
    .ct-user[npctype="santa"] {
      outline: 3px solid #ff596d !important;
      outline-offset: -3px !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);

  // Manual, local on/off control. No game requests are triggered.
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'lk3y-ct-toggle';
  button.setAttribute('aria-pressed', 'true');
  button.textContent = '🎁 LK Radar ON';
  button.style.cssText = 'position:fixed;right:10px;bottom:calc(18px + env(safe-area-inset-bottom, 0px));z-index:9999;padding:9px 12px;border:1px solid #32d979;border-radius:18px;background:#122821;color:#d9ffeb;font:600 12px system-ui;box-shadow:0 2px 8px #0006;touch-action:manipulation;';
  let enabled = true;
  button.addEventListener('click', event => {
    event.stopPropagation();
    enabled = !enabled;
    // Keep the style node in place so the duplicate-installation check works.
    style.media = enabled ? 'all' : 'not all';
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? '🎁 LK Radar ON' : '🎁 LK Radar OFF';
    button.style.borderColor = enabled ? '#32d979' : '#9ca3af';
  });
  document.body.appendChild(button);
})();
