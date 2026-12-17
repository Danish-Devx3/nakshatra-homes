(() => {
['emi', 'siteplan-sec'].forEach(id => { const s = document.getElementById(id); if (s) s.remove(); });
{ const tr = document.getElementById('trust'); if (tr && !tr.dataset.v2) { tr.dataset.v2 = 1;
  tr.querySelectorAll('.appr,.spec,.banks small,.tr2 h3').forEach(e => e.remove());
  const ey = tr.querySelector('.eyebrow'), h = tr.querySelector('h2'), g = tr.querySelector('.tr2'), b = tr.querySelector('.banks');
  if (ey) ey.textContent = 'FINANCE'; if (h) h.textContent = 'HOME LOAN ASSISTANCE'; if (g) g.style.display = 'block';
  const msg = '<p class="mute" style="margin:0 0 16px">Home loan assistance is available through our partner banks. <a class="lnk" href="#home">Leave your number and we&rsquo;ll help you get started &rarr;</a></p>';
  if (b) { b.classList.add('banks6'); b.insertAdjacentHTML('beforebegin', msg); } else if (g) g.insertAdjacentHTML('afterbegin', msg); } }
document.querySelectorAll('em.tbu').forEach(e => { if (e.textContent.trim() === '(to be confirmed)') { const t = e.previousSibling; if (t && t.nodeType === 3) t.textContent = t.textContent.replace(/\s+$/, ''); e.remove(); } });
{ const lg = document.querySelector('footer .legal'); if (lg && !lg.dataset.v2) { lg.dataset.v2 = 1; lg.innerHTML = '<a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a><a href="disclaimer.html">Disclaimer</a>'; }
  const r = document.querySelector('footer .rera'); if (r) r.innerHTML = r.innerHTML.replace(/<b>RERA No\.:<\/b>\s*To be updated\s*(&nbsp;| )·(&nbsp;| )\s*/, ''); }
{ const vs = document.querySelector('#video .vslot'); if (vs && !vs.querySelector('video')) {
  vs.removeAttribute('role'); vs.removeAttribute('aria-label');
  /* Two short clips (1s to 9s of each film), stored locally: they load at once and loop natively, so there is no seeking or buffering. */
  const F = [['img/walkthrough-loop.mp4', 'Home walkthrough', 'img/walkthrough-loop.webp'], ['img/building-rooftop-loop.mp4', 'Building & rooftop', 'img/building-rooftop-loop.webp']];
  vs.innerHTML = '<video muted loop autoplay playsinline preload="auto" aria-label="Nakshatra Homes walkthrough film"></video><div class="vctl"><button type="button" class="vfs" aria-label="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>';
  const v = vs.querySelector('video'); v.muted = true; v.defaultMuted = true;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches; let vis = false, user = false;
  if (RM) v.removeAttribute('autoplay');
  const play = () => { if (!vis || (RM && !user)) return; const p = v.play(); if (p) p.catch(() => {}); };
  const load = f => { v.poster = f[2]; v.src = f[0]; play(); };
  load(F[0]);
  /* play only while on screen */
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; vis ? play() : v.pause(); }), { threshold: 0.3 }).observe(vs); else vis = true;
  vs.addEventListener('click', e => { if (e.target.closest('.vctl')) return; user = true; vis = true; v.paused ? play() : v.pause(); });
  vs.querySelector('.vfs').onclick = () => { const fn = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen; if (fn) { const r = fn.call(v); if (r && r.catch) r.catch(() => {}); } };
  /* film tabs */
  const vcol = document.createElement('div'); vcol.className = 'vcol'; vs.before(vcol); vcol.appendChild(vs);
  vs.insertAdjacentHTML('beforebegin', '<div class="vtabs" role="tablist" aria-label="Choose a film">' + F.map((f, i) => `<button type="button" role="tab" aria-selected="${!i}" class="${i ? '' : 'on'}" data-i="${i}">${f[1]}</button>`).join('') + '</div>');
  const vt = vs.previousElementSibling;
  vt.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.classList.contains('on')) return; [...vt.children].forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); user = true; load(F[+b.dataset.i]); });
  const p = document.querySelector('#video .mute'); if (p) p.textContent = 'Take a quick look at the building, the rooftop pergola lounge and the kids’ play area. For a room-by-room look, take the 360° tour or book a site visit.';
  const h2 = document.querySelector('#video h2'); if (h2) h2.textContent = 'WALKTHROUGH FILM';
} }
{ const setBg = () => document.querySelectorAll('.slide').forEach(sl => { const im = sl.querySelector('img'); if (!im) return; const u = im.currentSrc || im.src; if (u) sl.style.setProperty('--sbg', `url("${u}")`); });
  document.querySelectorAll('.slide img').forEach(im => im.addEventListener('load', setBg)); setBg(); matchMedia('(max-width:600px)').addEventListener('change', setBg); }
})();
