/* Nakshatra Homes: analytics hook.
 * OFF by default: nothing is loaded and no data leaves the browser until an ID below is filled in.
 * To enable Google Analytics 4, paste the Measurement ID (looks like G-XXXXXXXXXX) into GA4_ID.
 * Before enabling, add the analytics provider to section 6 of privacy.html.
 * Events never include names, phone numbers or emails.
 */
(() => {
  const GA4_ID = ''; // e.g. 'G-XXXXXXXXXX' (owner to supply)

  window.dataLayer = window.dataLayer || [];
  const gtag = function () { window.dataLayer.push(arguments); };

  if (GA4_ID) {
    window.gtag = gtag;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA4_ID, { anonymize_ip: true });
  }

  /* Public API: nhTrack('event_name', { key: 'value' }). Safe to call whether or not analytics is on. */
  window.nhTrack = (name, params = {}) => {
    try {
      if (GA4_ID) gtag('event', name, params);
      else window.dataLayer.push({ event: name, ...params });
    } catch (e) { /* never break the page for analytics */ }
  };

  /* Click tracking for the main conversion actions. */
  document.addEventListener('click', e => {
    const a = e.target.closest('a,button');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const where = a.closest('section,header,footer,nav,[id]');
    const area = where ? (where.id || where.tagName.toLowerCase()) : 'page';
    if (href.startsWith('tel:')) nhTrack('click_call', { area });
    else if (/wa\.me|whatsapp/i.test(href)) nhTrack('click_whatsapp', { area });
    else if (/coohom/i.test(href)) nhTrack('open_360_tour', { area });
    else if (a.closest('.vtabs')) nhTrack('play_walkthrough', { area, film: a.textContent.trim() });
    else if (a.classList.contains('vfs')) nhTrack('walkthrough_fullscreen', { area });
    else if (a.classList.contains('enq')) nhTrack('open_enquiry', { area, topic: a.dataset.t || '' });
  }, true);
})();
