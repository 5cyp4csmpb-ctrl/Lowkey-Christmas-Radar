// ==UserScript==
// @name         LowK3y Christmas Radar
// @namespace    LowK3y Industries
// @version      0.1.1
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
  button.style.cssText = 'position:fixed;left:10px;top:25vh;z-index:9999;padding:9px 12px;border:1px solid #32d979;border-radius:18px;background:#122821;color:#d9ffeb;font:600 12px system-ui;box-shadow:0 2px 8px #0006;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;';
  // Persist only the position of our own control, never game data.
  const positionKey = 'lk3y-ct-position-v1';
  let start = null;
  let moved = false;
  function place(x, y) {
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const maxX = Math.max(8, width - button.offsetWidth - 8);
    const maxY = Math.max(8, height - button.offsetHeight - 90);
    button.style.left = Math.max(8, Math.min(maxX, x)) + 'px';
    button.style.top = Math.max(8, Math.min(maxY, y)) + 'px';
  }
  function savePosition() {
    try {
      localStorage.setItem(positionKey, JSON.stringify({
        x: button.offsetLeft, y: button.offsetTop
      }));
    } catch (_) {}
  }
  button.addEventListener('pointerdown', event => {
    if (start || !event.isPrimary || event.button !== 0) return;
    event.stopPropagation();
    const rect = button.getBoundingClientRect();
    start = { id: event.pointerId, x: event.clientX, y: event.clientY,
      left: rect.left, top: rect.top };
    moved = false;
    try { button.setPointerCapture(event.pointerId); } catch (_) {}
  });
  button.addEventListener('pointermove', event => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!moved && Math.hypot(dx, dy) < 7) return;
    moved = true;
    event.preventDefault();
    event.stopPropagation();
    place(start.left + dx, start.top + dy);
  });
  function finish(event) {
    if (!start || event.pointerId !== start.id) return;
    event.stopPropagation();
    if (moved) savePosition();
    start = null;
  }
  button.addEventListener('pointerup', finish);
  button.addEventListener('pointercancel', finish);
  button.addEventListener('lostpointercapture', finish);
  let enabled = true;
  button.addEventListener('click', event => {
    event.stopPropagation();
    if (moved) { moved = false; return; }
    moved = false;
    enabled = !enabled;
    // Keep the style node in place so the duplicate-installation check works.
    style.media = enabled ? 'all' : 'not all';
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? '🎁 LK Radar ON' : '🎁 LK Radar OFF';
    button.style.borderColor = enabled ? '#32d979' : '#9ca3af';
    place(button.offsetLeft, button.offsetTop);
  });
  document.body.appendChild(button);
  try {
    const saved = JSON.parse(localStorage.getItem(positionKey) || 'null');
    if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) place(saved.x, saved.y);
  } catch (_) {}
  window.addEventListener('resize', () => place(button.offsetLeft, button.offsetTop));
})();
