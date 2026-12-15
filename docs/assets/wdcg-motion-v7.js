/* WDCG v7 motion enhancement — optional, reduced-motion aware. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduced || !finePointer) return;
  const items = document.querySelectorAll('.card,.panel,.stage,.map-sys,.evidence-grid>a,.film');
  items.forEach((item) => {
    item.addEventListener('pointermove', (event) => {
      const rect = item.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      item.style.setProperty('--wdcg-rx', ((.5 - y) * 3.2).toFixed(2) + 'deg');
      item.style.setProperty('--wdcg-ry', ((x - .5) * 3.2).toFixed(2) + 'deg');
    }, { passive: true });
    item.addEventListener('pointerleave', () => {
      item.style.removeProperty('--wdcg-rx');
      item.style.removeProperty('--wdcg-ry');
    }, { passive: true });
  });
})();
