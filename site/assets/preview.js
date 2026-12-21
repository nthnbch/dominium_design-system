/* Multi-platform preview: drives the three demo iframes and scales the device frames to fit. */
(() => {
  const $ = (s) => document.querySelector(s);
  const frames = [...document.querySelectorAll('iframe[data-platform]')];
  if (!frames.length) return;
  const ctl = { screen: $('#pv-screen'), theme: $('#pv-theme'), scale: $('#pv-scale') };
  const siteTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const url = (platform) => {
    const theme = ctl.theme.value === 'site' ? siteTheme() : ctl.theme.value;
    return `demo.html?${new URLSearchParams({ platform, theme, screen: ctl.screen.value, scale: ctl.scale.value })}`;
  };
  const load = () => {
    frames.forEach((f) => { f.src = url(f.dataset.platform); });
    const open = document.querySelector('[data-open="desktop"]'); if (open) open.href = url('desktop');
  };
  Object.values(ctl).forEach((c) => c.addEventListener('change', load));
  document.addEventListener('d-theme', () => { if (ctl.theme.value === 'site') load(); });

  const fit = () => document.querySelectorAll('.device__viewport').forEach((vp) => {
    const w = Number(vp.dataset.w); const h = Number(vp.dataset.h);
    const max = vp.closest('.devices__phones') ? Math.min(vp.clientWidth, 380) : vp.clientWidth;
    const k = Math.min(1, max / w);
    const frame = vp.querySelector('.device__frame');
    frame.style.width = `${w}px`;
    frame.style.height = `${h}px`;
    frame.style.transform = `translateX(${(vp.clientWidth - w * k) / 2}px) scale(${k})`;
    vp.style.height = `${Math.ceil(h * k)}px`;
  });
  new ResizeObserver(fit).observe(document.querySelector('.devices'));
  fit(); load();
})();
