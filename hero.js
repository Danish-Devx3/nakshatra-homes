(() => {
['emi', 'siteplan-sec'].forEach(id => { const s = document.getElementById(id); if (s) s.remove(); });
{ const tr = document.getElementById('trust'); if (tr && !tr.dataset.v2) { tr.dataset.v2 = 1;
  tr.querySelectorAll('.appr,.spec,.banks small,.tr2 h3').forEach(e => e.remove());
  const ey = tr.querySelector('.eyebrow'), h = tr.querySelector('h2'), g = tr.querySelector('.tr2'), b = tr.querySelector('.banks');
  if (ey) ey.textContent = 'HOME LOANS'; if (h) h.textContent = 'OUR BANK PARTNERS'; if (g) g.style.display = 'block';
  if (b) { b.classList.add('banks6'); b.insertAdjacentHTML('beforebegin', '<p class="mute" style="margin:0 0 16px">Home loan assistance available through our partner banks.</p>'); } } }
{ const W = '#8a5a34', D = '#4d3220', L = '#c79a62', B = '#efe3d0', S = '#f8efe2';
  const svg = b => `<svg viewBox="0 0 160 90" role="img" aria-hidden="true"><rect width="160" height="90" fill="${S}"/><rect y="70" width="160" height="20" fill="${B}"/>${b}</svg>`;
  const ART = {
    'Metro station': svg(`<rect x="0" y="44" width="160" height="6" fill="${D}"/><rect x="30" y="50" width="6" height="20" fill="${D}"/><rect x="120" y="50" width="6" height="20" fill="${D}"/><rect x="22" y="24" width="104" height="20" rx="6" fill="${W}"/><rect x="30" y="29" width="14" height="8" rx="1" fill="${S}"/><rect x="50" y="29" width="14" height="8" rx="1" fill="${S}"/><rect x="70" y="29" width="14" height="8" rx="1" fill="${S}"/><rect x="90" y="29" width="14" height="8" rx="1" fill="${S}"/><rect x="110" y="29" width="10" height="8" rx="1" fill="${S}"/><circle cx="136" cy="18" r="7" fill="${L}"/><text x="136" y="21.5" font-size="9" font-family="Poppins,sans-serif" font-weight="600" text-anchor="middle" fill="#fff">M</text>`),
    'Expressway / highway': svg(`<circle cx="124" cy="22" r="10" fill="${L}"/><path d="M62 90 76 40h8l14 50z" fill="${D}"/><path d="M80 44v6M80 56v8M80 70v10" stroke="${S}" stroke-width="2"/><path d="M0 62q40-14 76-22M160 62q-40-14-76-22" stroke="${W}" stroke-width="2" fill="none"/><rect x="30" y="30" width="26" height="14" rx="2" fill="${W}"/><path d="M43 44v14" stroke="${D}" stroke-width="2"/><path d="M36 37h14" stroke="${S}" stroke-width="2"/>`),
    'Schools': svg(`<path d="M40 40 80 18l40 22z" fill="${W}"/><rect x="46" y="40" width="68" height="30" fill="${L}"/><rect x="73" y="52" width="14" height="18" fill="${D}"/><rect x="52" y="46" width="12" height="10" fill="${S}"/><rect x="96" y="46" width="12" height="10" fill="${S}"/><path d="M80 18V6" stroke="${D}" stroke-width="2"/><path d="M80 6h12l-3 4 3 4H80" fill="${W}"/><circle cx="80" cy="32" r="4" fill="${S}"/>`),
    'Hospital': svg(`<rect x="44" y="22" width="72" height="48" fill="${S}" stroke="${W}" stroke-width="2"/><rect x="44" y="22" width="72" height="8" fill="${W}"/><rect x="73" y="36" width="14" height="14" rx="2" fill="${W}"/><path d="M80 39v8M76 43h8" stroke="#fff" stroke-width="2.4"/><rect x="52" y="38" width="12" height="9" fill="${L}"/><rect x="96" y="38" width="12" height="9" fill="${L}"/><rect x="72" y="56" width="16" height="14" fill="${D}"/><rect x="52" y="54" width="12" height="9" fill="${L}"/><rect x="96" y="54" width="12" height="9" fill="${L}"/>`),
    'Shopping & mall': svg(`<rect x="34" y="30" width="92" height="40" fill="${L}"/><path d="M30 30h100l-6-12H36z" fill="${W}"/><path d="M34 30q5.75 8 11.5 0q5.75 8 11.5 0q5.75 8 11.5 0q5.75 8 11.5 0q5.75 8 11.5 0q5.75 8 11.5 0q5.75 8 11.5 0q5.75 8 11.5 0" fill="${S}"/><rect x="44" y="44" width="30" height="26" fill="${S}"/><rect x="86" y="44" width="30" height="26" fill="${S}"/><rect x="50" y="54" width="10" height="12" rx="1" fill="${W}"/><path d="M52 54v-3a3 3 0 0 1 6 0v3" stroke="${D}" fill="none" stroke-width="1.5"/><rect x="94" y="56" width="9" height="10" rx="1" fill="${D}"/>`),
    'Railway station': svg(`<path d="M0 76h160M0 82h160" stroke="${D}" stroke-width="2"/><path d="M10 76v6M30 76v6M50 76v6M70 76v6M90 76v6M110 76v6M130 76v6M150 76v6" stroke="${W}" stroke-width="2"/><rect x="26" y="36" width="96" height="34" rx="8" fill="${W}"/><rect x="34" y="44" width="16" height="10" rx="2" fill="${S}"/><rect x="56" y="44" width="16" height="10" rx="2" fill="${S}"/><rect x="78" y="44" width="16" height="10" rx="2" fill="${S}"/><rect x="100" y="42" width="16" height="22" rx="2" fill="${D}"/><circle cx="44" cy="72" r="4" fill="${D}"/><circle cx="104" cy="72" r="4" fill="${D}"/><rect x="26" y="60" width="96" height="3" fill="${L}"/>`),
    'Airport': svg(`<rect x="18" y="40" width="10" height="30" fill="${W}"/><rect x="12" y="32" width="22" height="10" rx="2" fill="${D}"/><path d="M40 70h120" stroke="${D}" stroke-width="3"/><path d="M60 70h12M84 70h12M108 70h12M132 70h12" stroke="${S}" stroke-width="1.5"/><path d="M70 40l60-16q8-2 9 2t-6 6L72 46z" fill="${W}"/><path d="M98 34l-12-14h7l17 11zM100 40l-6 14h6l11-16zM76 44l-8-6h5l9 4z" fill="${L}"/>`),
    'Banks & ATMs': svg(`<path d="M40 34 80 16l40 18z" fill="${W}"/><rect x="42" y="34" width="76" height="5" fill="${D}"/><rect x="48" y="40" width="7" height="24" fill="${L}"/><rect x="64" y="40" width="7" height="24" fill="${L}"/><rect x="89" y="40" width="7" height="24" fill="${L}"/><rect x="105" y="40" width="7" height="24" fill="${L}"/><rect x="40" y="64" width="80" height="6" fill="${D}"/><circle cx="80" cy="28" r="4" fill="${S}"/><text x="80" y="56" font-size="12" font-family="Poppins,sans-serif" font-weight="600" text-anchor="middle" fill="${W}">₹</text>`)
  };
  const g = document.querySelector('#connect .wlgrid');
  if (g && !g.dataset.v2) { g.dataset.v2 = 1;
    g.querySelectorAll('li').forEach(li => { const n = li.querySelector('b'); const k = n && n.textContent.trim(); const s = li.querySelector('svg'); if (s && ART[k]) { const d = document.createElement('div'); d.className = 'wlimg'; d.innerHTML = ART[k]; s.replaceWith(d); } const sp = li.querySelector('span'); if (sp) sp.remove(); });
    const nt = document.querySelector('#connect .note'); if (nt) nt.remove(); } }
{ const r = document.querySelector('footer .rera'); if (r) r.innerHTML = r.innerHTML.replace(/Images, interiors and the terrace view are artist['’]s impressions for representation only\.\s*/, ''); }
{ const I = { call: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2', wa: 'M4 20l1.3-4A8 8 0 1 1 8 18.7z', mail: 'M3 6h18v12H3zM3 7l9 6 9-6', pin: 'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5' };
  const ic = k => `<svg viewBox="0 0 24 24" class="ico nhi" aria-hidden="true"><path d="${I[k]}"/></svg>`;
  const st = document.querySelector('.sticky');
  if (st && !st.dataset.v2) { st.dataset.v2 = 1; const [a, b, c] = st.children; if (a) a.innerHTML = ic('call') + 'Call'; if (b) b.innerHTML = ic('wa') + 'WhatsApp'; if (c) c.innerHTML = ic('mail') + 'Enquire'; }
  const map = { '📞': 'call', '✉': 'mail', '📍': 'pin' };
  document.querySelectorAll('footer p').forEach(p => { const t = p.firstChild; if (t && t.nodeType === 3) { const m = t.textContent.match(/^\s*(📞|✉️?|📍)\s*/); if (m) { t.textContent = t.textContent.slice(m[0].length); p.insertAdjacentHTML('afterbegin', ic(map[m[1].replace('️', '')])); } } });
  const RX = /(?![©®™])\p{Extended_Pictographic}️?\s?/gu;
  const strip = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const ns = []; while (w.nextNode()) ns.push(w.currentNode); ns.forEach(n => { if (RX.test(n.textContent)) { RX.lastIndex = 0; n.textContent = n.textContent.replace(RX, ''); } RX.lastIndex = 0; }); };
  strip(document.body);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) strip(n); else if (n.nodeType === 3 && RX.test(n.textContent)) { RX.lastIndex = 0; n.textContent = n.textContent.replace(RX, ''); } RX.lastIndex = 0; }))).observe(document.body, { childList: true, subtree: true });
}
document.querySelectorAll('li > b').forEach(b => { if (/^XX km/.test(b.textContent.trim())) b.remove(); });
document.querySelectorAll('dd').forEach(d => { if (/^to be confirmed$/i.test(d.textContent.trim())) { const t = d.previousElementSibling; if (t && t.tagName === 'DT') t.remove(); d.remove(); } });
document.querySelectorAll('p').forEach(p => { if (/artist['\u2019]s impressions/i.test(p.textContent)) { p.textContent = p.textContent.replace(/[^.]*artist['\u2019]s impressions[^.]*\.\s*/i, ''); if (!p.textContent.trim()) p.remove(); } });
document.querySelectorAll('em.tbu').forEach(e => { if (/^\(?to be confirmed\)?$/.test(e.textContent.trim())) { const t = e.previousSibling; if (t && t.nodeType === 3) t.textContent = e.textContent.trim().startsWith('(') ? t.textContent.replace(/\s+$/, '') : t.textContent.replace(/;\s*[^;]*$/, ''); e.remove(); } });
{ const lg = document.querySelector('footer .legal'); if (lg && !lg.dataset.v2) { lg.dataset.v2 = 1; lg.innerHTML = '<a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a><a href="disclaimer.html">Disclaimer</a>'; }
  const r = document.querySelector('footer .rera'); if (r) r.innerHTML = r.innerHTML.replace(/<b>RERA No\.:<\/b>\s*To be updated\s*(&nbsp;|\u00a0)·(&nbsp;|\u00a0)\s*/, ''); }
{ const vs = document.querySelector('#video .vslot'); if (vs && !vs.querySelector('video')) {
  vs.removeAttribute('role'); vs.removeAttribute('aria-label');
  vs.innerHTML = '<video controls playsinline preload="metadata" poster="https://zb6vkuibtyskxnwq.public.blob.vercel-storage.com/hero-wide-hd.jpg" aria-label="Nakshatra Homes walkthrough film"></video>';
  vs.querySelector('video').src = 'https://zb6vkuibtyskxnwq.public.blob.vercel-storage.com/walkthrough.mp4';
  const F = [['walkthrough.mp4', 'Home walkthrough', 'hero-wide-hd.jpg'], ['building-rooftop.mp4', 'Building & rooftop', 'ts1-hd.jpg']];
  const vcol = document.createElement('div'); vcol.className = 'vcol'; vs.before(vcol); vcol.appendChild(vs);
  vs.insertAdjacentHTML('beforebegin', '<div class="vtabs" role="tablist" aria-label="Choose a film">' + F.map((f, i) => `<button type="button" role="tab" aria-selected="${!i}" class="${i ? '' : 'on'}" data-i="${i}">${f[1]}</button>`).join('') + '</div>');
  const vt = vs.previousElementSibling;
  vt.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = F[+b.dataset.i]; [...vt.children].forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); const v = vs.querySelector('video'); v.poster = 'https://zb6vkuibtyskxnwq.public.blob.vercel-storage.com/' + f[2]; v.src = 'https://zb6vkuibtyskxnwq.public.blob.vercel-storage.com/' + f[0]; v.loop = f[0] !== 'walkthrough.mp4'; const pp = v.play(); if (pp) pp.catch(() => {}); });
  const p = document.querySelector('#video .mute'); if (p) p.textContent = 'Walk through the building, living and dining, kitchen, bedrooms and the rooftop terrace. For a room-by-room look, take the 360\u00b0 tour or book a site visit.';
  const h2 = document.querySelector('#video h2'); if (h2) h2.textContent = 'WALKTHROUGH FILM';
} }
{ const M = 'https://zb6vkuibtyskxnwq.public.blob.vercel-storage.com/';
  const vid = (src, cls, extra) => { const v = document.createElement('video'); v.className = cls; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'metadata'; if (extra) Object.assign(v, extra); v.src = M + src; return v; };
  /* sharper hero photos */
  const hd = { 'hero-wide': 'hero-wide-hd.jpg', 'hero-tall': 'hero-tall-hd.jpg', ts1: 'ts1-hd.jpg', ts2: 'ts2-hd.jpg', ts3: 'ts3-hd.jpg', ts4: 'ts4-hd.jpg', living1: 'living1-hd.jpg', dining: 'dining-hd.jpg', bed3: 'bed3-hd.jpg', kitchen1: 'kitchen1-hd.jpg' };
  document.querySelectorAll('#slides img, #slides source').forEach(el => { const a = el.tagName === 'SOURCE' ? 'srcset' : 'src'; const m = (el.getAttribute(a) || '').match(/img\/([\w-]+)\.\w+$/); if (m && hd[m[1]]) el.setAttribute(a, M + hd[m[1]]); });
  /* hero reel */
  const hero = document.querySelector('.hero');
  if (hero && !hero.querySelector('.hreel') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const w = document.createElement('div'); w.className = 'hreel'; w.setAttribute('aria-hidden', 'true');
    const v = vid('hero-loop.mp4', 'hreel-v'); v.poster = M + 'hero-tall-hd.jpg'; w.appendChild(v);
    v.addEventListener('playing', () => hero.classList.add('reel-on'), { once: true });
    v.addEventListener('error', () => w.remove());
    hero.querySelector('.slides').after(w); const p = v.play(); if (p) p.catch(() => {});
  }
  /* why choose: play area */
  const wi = document.querySelector('.why img');
  if (wi) { const v = vid('play-area.mp4', 'why-v'); v.setAttribute('aria-label', 'Kids play zone on the rooftop'); wi.replaceWith(v); }
  /* highlights: rooftop pergola */
  const hi = document.querySelector('.hl img');
  if (hi) { const v = vid('pergola.mp4', 'hl-v'); v.setAttribute('aria-label', 'Rooftop pergola lounge at dusk'); hi.replaceWith(v); }
}
{ const mq = matchMedia('(max-width:600px)');
  const hdr = document.querySelector('header');
  if (hdr && !document.querySelector('.mchips')) {
    const items = [['tour', '360° Tour'], ['interiors', 'Rooms'], ['gallery', 'Gallery'], ['video', 'Film'], ['specs', 'Specs'], ['price', 'Price'], ['plans', 'Floor plan'], ['amenities', 'Amenities'], ['connect', 'Location'], ['faq', 'FAQ']].filter(([id]) => document.getElementById(id));
    const nav = document.createElement('nav'); nav.className = 'mchips'; nav.setAttribute('aria-label', 'Jump to section');
    nav.innerHTML = items.map(([id, t]) => `<a href="#${id}" data-id="${id}">${t}</a>`).join('');
    hdr.after(nav);
    const links = [...nav.children];
    const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.dataset.id === e.target.id)); const on = nav.querySelector('.on'); if (on && mq.matches) nav.scrollTo({ left: on.offsetLeft - 14, behavior: 'smooth' }); } }); }, { rootMargin: '-45% 0px -50% 0px' });
    items.forEach(([id]) => io.observe(document.getElementById(id)));
  }
  /* swipe hints above rails */
  [['#connect .wlgrid'], ['#amenities .ag3'], ['#price .ptable'], ['#progress .tline'], ['#specs .spec2'], ['#interiors .gal']].forEach(([s]) => { const el = document.querySelector(s); if (el && !el.previousElementSibling?.classList?.contains('rail-hint')) { const h = document.createElement('div'); h.className = 'rail-hint'; h.innerHTML = '<i></i>Swipe to see more'; h.style.display = mq.matches ? '' : 'none'; el.before(h); mq.addEventListener('change', () => h.style.display = mq.matches ? '' : 'none'); } });
}
})();
