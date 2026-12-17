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
  if (window.NH_FILM) {
    vs.innerHTML = '<video controls muted loop autoplay playsinline preload="metadata" aria-label="Nakshatra Homes walkthrough film: building, rooftop pergola and kids play area"></video>';
    const v = vs.querySelector('video'); v.muted = true; v.src = window.NH_FILM;
  } else {
    vs.innerHTML = '<button type="button" class="vposter" aria-label="Play the Nakshatra Homes walkthrough film"><picture><source type="image/webp" srcset="img/walkthrough-poster.webp"><img src="img/walkthrough-poster.jpg" alt="Nakshatra Homes building exterior at dusk" loading="lazy" decoding="async"></picture><span class="vplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="vlabel">Watch the walkthrough</span></button>';
    vs.querySelector('.vposter').addEventListener('click', () => {
      vs.innerHTML = '<iframe src="https://drive.google.com/file/d/107iMZ2miuRJkLuJjm9Y2dhI6xNJ3dpeh/preview" title="Nakshatra Homes walkthrough film" allow="autoplay; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>';
      const f = vs.querySelector('iframe'); f.setAttribute('tabindex', '0'); f.focus();
    }, { once: true });
  }
  const p = document.querySelector('#video .mute'); if (p) p.textContent = 'Take a quick look at the building, the rooftop pergola lounge and the kids’ play area. For a room-by-room look, take the 360° tour or book a site visit.';
  const h2 = document.querySelector('#video h2'); if (h2) h2.textContent = 'WALKTHROUGH FILM';
} }
{ const setBg = () => document.querySelectorAll('.slide').forEach(sl => { const im = sl.querySelector('img'); if (!im) return; const u = im.currentSrc || im.src; if (u) sl.style.setProperty('--sbg', `url("${u}")`); });
  document.querySelectorAll('.slide img').forEach(im => im.addEventListener('load', setBg)); setBg(); matchMedia('(max-width:600px)').addEventListener('change', setBg); }
})();
