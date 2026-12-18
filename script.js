// オープニング右上のタイムコード。ページを開いてからの時間を数える
const tc = document.getElementById('tc');
const start = performance.now();
const pad = (n) => String(n).padStart(2, '0');

const tick = () => {
  const s = Math.floor((performance.now() - start) / 1000);
  tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
};

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(tick, 1000);
}
