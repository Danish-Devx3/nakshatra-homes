(() => {
if (!document.querySelector('script[src="hero.js"]')) { const h = document.createElement('script'); h.src = 'hero.js'; document.head.appendChild(h); }
const gal = document.getElementById('gal'), lb = document.getElementById('lb'), lbi = document.getElementById('lbi');
if (!gal || !lb || gal.dataset.v2) return; gal.dataset.v2 = 1;
const AV = new Set(['entry','entry2','bedA1','bedA2','bed2','bath4','bath2','bedB1','bath3','bath5','bedC1','bed5','bedC2','bedC3','bath6']);
const jpg = window.NH_IMG_EXT === 'jpg';
const src = f => 'img/' + f + (jpg ? '.jpg' : AV.has(f) ? '.avif' : '.webp');
window.NH_SRC = src;
const GI=[['living1','Living room'],['living3','Living & TV wall'],['dining','Dining area'],['kitchen1','Modular kitchen'],['bed1','Bedroom 1'],['bed3','Bedroom 2'],['bed5','Bedroom 3'],['bath4','Bathroom with bathtub'],['pooja','Pooja unit'],['entry','Entrance & foyer'],['bedA1','Bedroom 1, TV wall'],['bath2','Green-tile shower'],
['entry2','Foyer & staircase'],['living2','Living room, sofa view'],['kitchen2','Kitchen, cooking zone'],['bedA2','Bedroom 1, bed view'],['bed2','Bedroom 1, side view'],['bedB1','Bedroom 2, TV wall'],['bed4','Bedroom 2, wardrobe view'],['bedC1','Bedroom 3, TV wall'],['bedC2','Bedroom 3, side view'],['bedC3','Bedroom 3, dresser view'],['bath1','Bathroom vanity'],['bath3','Sage-tile shower'],['bath5','Grey marble bathroom'],['bath6','White-tile bathroom']];
const mq = matchMedia('(max-width:600px)');
let SHOW = mq.matches ? 7 : 6;
const moreLabel = () => `See more photos (${GI.length - SHOW} more)`;
gal.innerHTML = GI.map(([f, a], i) => `<button data-i="${i}" aria-label="Open ${a}"${i >= SHOW ? ' hidden' : ''}><img src="${src(f)}" alt="${a}" loading="lazy"></button>`).join('');
gal.insertAdjacentHTML('afterend', `<div class="galmore"><button type="button" class="btn ghost" id="galmore" aria-expanded="false">${moreLabel()}</button></div>`);
const more = document.getElementById('galmore');
more.onclick = () => { const open = more.dataset.open !== '1'; [...gal.children].forEach((b, i) => { if (i >= SHOW) b.hidden = !open; }); more.dataset.open = open ? '1' : ''; more.textContent = open ? 'Show fewer photos' : moreLabel(); more.setAttribute('aria-expanded', String(open)); if (open) { const first = gal.children[SHOW]; if (first) first.focus({ preventScroll: true }); } if (!open) gal.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
mq.addEventListener('change', () => { SHOW = mq.matches ? 7 : 6; if (more.dataset.open === '1') return; [...gal.children].forEach((b, i) => { b.hidden = i >= SHOW; }); more.textContent = moreLabel(); });
let L = GI.map(([f, a]) => [src(f), a]), li = 0, on = false;
const show = i => { li = (i + L.length) % L.length; lbi.src = L[li][0]; lbi.alt = L[li][1]; };
gal.addEventListener('click', e => {
  e.stopImmediatePropagation();
  const b = e.target.closest('button'); if (!b) return;
  on = true; show(+b.dataset.i); lb.classList.add('on'); document.getElementById('lbx').focus();
}, true);
const step = d => e => { if (!on || !lb.classList.contains('on')) return; e.stopImmediatePropagation(); show(li + d); };
document.getElementById('lbp').addEventListener('click', step(-1), true);
document.getElementById('lbn').addEventListener('click', step(1), true);
document.addEventListener('keydown', e => { if (!on || !lb.classList.contains('on')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.stopImmediatePropagation(); show(li + (e.key === 'ArrowRight' ? 1 : -1)); } }, true);
new MutationObserver(() => { if (!lb.classList.contains('on')) on = false; }).observe(lb, { attributes: true, attributeFilter: ['class'] });
})();
