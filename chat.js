/* Nakshatra Homes: lead capture + chatbot with WhatsApp hand-off */
(() => {
const LEAD_API = 'https://script.google.com/macros/s/AKfycbx3CwRDgCuE_XXLVgIWmCIouHTAisR68kPe14FwgBJYtnbMt8coiZ9fvYQKEJkqfAq5/exec';                       // Google Apps Script web-app URL (…/exec)
const WA = '919910725986';
const page = location.pathname + location.hash;
if (!document.querySelector('link[href="extra.css"]')) document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="extra.css">');
if (!window.nhBrochure) { const s = document.createElement('script'); s.src = 'brochure.js'; document.head.appendChild(s); }
for (const n of ['gallery.js', 'hero.js']) if (!document.querySelector(`script[src="${n}"]`)) { const g = document.createElement('script'); g.src = n; document.head.appendChild(g); }
const broBtn = () => document.querySelector('[data-t="Send me the brochure"]');
const bro = () => setTimeout(() => window.nhBrochure && window.nhBrochure(), 250);
{ const ul = document.querySelector('.idbar .badges'); if (ul) { const li = document.createElement('li'); li.className = 'idbro'; li.setAttribute('role', 'button'); li.tabIndex = 0; li.textContent = '⇩ Download brochure'; li.onclick = () => broBtn() && broBtn().click(); li.onkeydown = e => { if (e.key === 'Enter') li.onclick(); }; ul.appendChild(li); } }

const sendLead = d => {
  d = Object.assign({ page, time: new Date().toISOString() }, d);
  try { const q = JSON.parse(localStorage.getItem('nh_leads') || '[]'); q.push(d); localStorage.setItem('nh_leads', JSON.stringify(q.slice(-20))); } catch (e) {}
  if (!LEAD_API) return Promise.resolve(false);
  return fetch(LEAD_API, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }).then(() => true, () => false);
};
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);

/* site forms: read values in capture phase, before site.js resets them */
document.addEventListener('submit', e => {
  const f = e.target;
  if (f.id === 'enq') sendLead({ name: f.querySelector('#nm').value, phone: f.querySelector('#ph').value, source: 'Website: hero form', interest: 'Call back' });
  if (f.id === 'mform') {
    const i = f.querySelectorAll('.field input'), t = (document.getElementById('mtopic').textContent || '').replace(/^Request: /, '');
    sendLead({ name: i[0].value, phone: i[1].value, email: i[2] ? i[2].value : '', source: 'Website: enquiry popup', interest: /Share your details/.test(t) ? 'General enquiry' : t });
    if (/brochure/i.test(t)) bro();
  }
}, true);

/* ---------- chatbot ---------- */
const logo = '<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#house"/></svg>';
document.body.insertAdjacentHTML('beforeend', `
<button class="nbot-fab" id="nbotFab" aria-label="Chat with Nakshatra Homes" aria-expanded="false">${logo}<span class="nbot-dot"></span></button>
<div class="nbot-tip" id="nbotTip" role="status">Hi! Looking for a 3 BHK? Ask me anything.</div>
<section class="nbot" id="nbot" role="dialog" aria-label="Nakshatra Homes chat" hidden>
 <header class="nbot-h"><span class="nbot-lg">${logo}</span><div><b>Nakshatra Homes</b><small><i></i>Online · replies instantly</small></div><button class="nbot-x" id="nbotX" aria-label="Close chat">×</button></header>
 <div class="nbot-b" id="nbotB" aria-live="polite"></div>
 <div class="nbot-chips" id="nbotC"></div>
 <form class="nbot-f" id="nbotF" autocomplete="on"><input id="nbotI" aria-label="Type a message" placeholder="Type a message…" maxlength="300"><button aria-label="Send">➤</button></form>
 <a class="nbot-wa" id="nbotWA" target="_blank" rel="noopener">Chat on WhatsApp instead</a>
</section>`);
const $ = id => document.getElementById(id);
const box = $('nbot'), B = $('nbotB'), C = $('nbotC'), F = $('nbotF'), I = $('nbotI'), fab = $('nbotFab'), tip = $('nbotTip');
$('nbotWA').href = waLink("Hi, I'm interested in Nakshatra Homes.");
let lead = {}, step = null, started = false;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const say = (html, who = 'bot') => { const d = document.createElement('div'); d.className = 'nbot-m ' + who; d.innerHTML = html; B.appendChild(d); B.scrollTop = B.scrollHeight; };
const bot = (html, chips, delay = 450) => {
  C.innerHTML = ''; const t = document.createElement('div'); t.className = 'nbot-m bot typing'; t.innerHTML = '<i></i><i></i><i></i>'; B.appendChild(t); B.scrollTop = B.scrollHeight;
  setTimeout(() => { t.remove(); say(html); if (chips) chips.forEach(([label, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => { say(esc(label), 'me'); fn(); }; C.appendChild(b); }); }, delay);
};
const go = id => { const el = document.getElementById(id); if (el) { close(); el.scrollIntoView({ behavior: 'smooth' }); } };
const menu = () => [
  ['💰 Price & availability', () => ask('Price & availability')],
  ['📐 Floor plan', plan],
  ['🏠 Book a site visit', () => ask('Site visit')],
  ['🔄 360° home tour', tour],
  ['📍 Location', loc],
  ['📄 Brochure', () => ask('Brochure')],
  ['💬 WhatsApp us', wa]
];
const more = () => bot('Anything else I can help with?', menu(), 350);

function plan() { bot('Each floor has <b>two 3 BHK homes</b> in a mirror layout: 3 bedrooms with wardrobes, 3 bathrooms, a drawing-cum-dining room, kitchen with utility, and a front balcony on the 60 ft road.', [['See the floor plan', () => go('plans')], ['Send me the PDF', () => ask('Floor plan PDF')], ['Back to menu', more]]); }
function tour() { bot('You can walk through the home in 360° right on this page: drag to look around, tap arrows to move room to room.', [['Open the 360° tour', () => go('tour')], ['Book a real site visit', () => ask('Site visit')], ['Back to menu', more]]); }
function loc() { bot('The exact site address and pin will be published with the RERA details. Our team can share the location and directions with you on WhatsApp right now.', [['Get location on WhatsApp', () => ask('Location & directions')], ['Back to menu', more]]); }
function wa() { window.open(waLink("Hi, I'm interested in Nakshatra Homes. Please share details."), '_blank', 'noopener'); bot('Opening WhatsApp… If it didn\'t open, <a href="' + waLink("Hi, I'm interested in Nakshatra Homes.") + '" target="_blank" rel="noopener">tap here</a>.', [['Back to menu', more]]); }

function ask(interest) {
  lead = { interest, source: 'Chatbot' };
  step = 'name'; I.type = 'text'; I.inputMode = 'text'; I.placeholder = 'Your name'; I.autocomplete = 'name';
  bot(interest === 'Site visit' ? 'Lovely! Let\'s book your visit. May I have your <b>name</b>?' : 'Sure, I\'ll get our team to share the <b>' + esc(interest.toLowerCase()) + '</b>. What\'s your <b>name</b>?');
  setTimeout(() => I.focus(), 500);
}
function finish() {
  step = null; I.placeholder = 'Type a message…'; I.type = 'text';
  const msg = `Hi, I'm ${lead.name}. I'm interested in Nakshatra Homes: ${lead.interest}${lead.when ? ' (preferred: ' + lead.when + ')' : ''}. My number: ${lead.phone}.`;
  if (lead.interest === 'Brochure') bro();
  const w = lead.interest === 'Brochure' ? 1 : window.open(waLink(msg), '_blank', 'noopener');
  sendLead({ name: lead.name, phone: lead.phone, source: 'Chatbot', interest: lead.interest, message: lead.when ? 'Preferred time: ' + lead.when : '' });
  bot(`Thank you, ${esc(lead.name.split(' ')[0])}! 🙏 ${lead.interest === 'Brochure' ? 'Your brochure is downloading now. ' : ''}Your request is saved and our team will call you on <b>${esc(lead.phone)}</b> shortly.<br><a class="nbot-go" href="${waLink(msg)}" target="_blank" rel="noopener">Continue on WhatsApp →</a>${w ? '' : '<br><small>Tap the button to open WhatsApp.</small>'}`, [['Back to menu', more]], 500);
}

F.addEventListener('submit', e => {
  e.preventDefault(); const v = I.value.trim(); if (!v) return; I.value = ''; say(esc(v), 'me');
  if (step === 'name') {
    if (v.length < 2) return bot('Could you share your full name?');
    lead.name = v; step = 'phone'; I.type = 'tel'; I.inputMode = 'tel'; I.placeholder = '10-digit mobile number'; I.autocomplete = 'tel';
    return bot(`Thanks ${esc(v.split(' ')[0])}! Your <b>mobile number</b>? We'll only use it to share details.`);
  }
  if (step === 'phone') {
    const d = v.replace(/\D/g, '');
    if (d.length < 10 || d.length > 12) return bot('That doesn\'t look like a valid number. Please enter a 10-digit mobile number.');
    lead.phone = (d.length === 10 ? '+91 ' : '+') + d;
    if (lead.interest === 'Site visit') { step = 'when'; I.type = 'text'; I.inputMode = 'text'; I.placeholder = 'e.g. Saturday 11 am'; return bot('When would you like to visit?', [['This weekend', () => { lead.when = 'This weekend'; finish(); }], ['Weekday', () => { lead.when = 'Weekday'; finish(); }], ['Call me to fix a time', () => { lead.when = 'Call to fix'; finish(); }]]); }
    return finish();
  }
  if (step === 'when') { lead.when = v; return finish(); }
  const t = v.toLowerCase();
  if (/price|cost|rate|budget|kitna|daam/.test(t)) return ask('Price & availability');
  if (/plan|layout|size|area|bhk|sq/.test(t)) return plan();
  if (/visit|see|dekh|site/.test(t)) return ask('Site visit');
  if (/360|tour|virtual|walk/.test(t)) return tour();
  if (/where|location|address|map|kahan/.test(t)) return loc();
  if (/brochure|pdf|catalog/.test(t)) return ask('Brochure');
  if (/whats|chat|talk|call|agent|baat/.test(t)) return wa();
  if (/loan|emi|bank/.test(t)) return bot('Our team can guide you on home loan options. Leave your number and we will call you.', [['Get loan help', () => ask('Home loan help')], ['Back to menu', more]]);
  if (/^(hi|hello|hey|namaste)/.test(t)) return bot('Hello! 😊 What would you like to know?', menu());
  bot('Good question! Let me connect you with our team for that.', [['Request a call back', () => ask(v.slice(0, 80))], ['WhatsApp us', wa], ['Back to menu', more]]);
});

function open() {
  box.hidden = false; requestAnimationFrame(() => box.classList.add('on')); fab.setAttribute('aria-expanded', 'true'); fab.classList.add('open'); tip.classList.remove('on');
  if (!started) { started = true; bot('Namaste! 👋 Welcome to <b>Nakshatra Homes</b>. I can help with prices, floor plans, site visits and more.', menu(), 300); }
  setTimeout(() => I.focus({ preventScroll: true }), 350);
}
function close() { box.classList.remove('on'); fab.setAttribute('aria-expanded', 'false'); fab.classList.remove('open'); setTimeout(() => { if (!box.classList.contains('on')) box.hidden = true; }, 250); }
fab.onclick = () => (box.classList.contains('on') ? close() : open());
$('nbotX').onclick = close;
tip.onclick = open;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
setTimeout(() => { if (!started) tip.classList.add('on'); setTimeout(() => tip.classList.remove('on'), 7000); }, 9000);
})();
