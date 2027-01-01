// Google Ads and Naver Ads count a click on the chat button or an email link as one
// contact. Both pages load this file. The Google ID and label come from the conversion
// "Highmixware contact click" in Google Ads. The Naver ID is the site's common key
// (네이버공통키) in Naver Ads.
(function () {
  var TAG_ID = 'AW-18371731042';
  var LABEL = 'LiqhCJ7R4tYdEOK8qbhE';
  var NAVER_ID = 's_37a48c50341f';
  var EMAIL_LINKS = 'a[href^="mailto:"]';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  // The tag only measures. It does not add a visitor to an audience for ads.
  gtag('set', 'allow_ad_personalization_signals', false);
  gtag('js', new Date());
  gtag('config', TAG_ID);

  // The Moduil script adds the button and its chat window in one <moduil-chat> element.
  // A click in the chat window, such as on its close button, is not a contact.
  function opensChat(event) {
    return event.target.closest('moduil-chat') && !event.composedPath().some(function (node) {
      return node instanceof Element && node.getAttribute('role') === 'dialog';
    });
  }

  // The chat and the mail app leave the page open, so the request is sent.
  document.addEventListener('click', function (event) {
    if (event.target.closest(EMAIL_LINKS) || opensChat(event)) {
      gtag('event', 'conversion', { send_to: TAG_ID + '/' + LABEL });
      // Naver's ad reports show "lead", but not its "inquiry" type.
      if (window.wcs) window.wcs.trans({ type: 'lead' });
    }
  });

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG_ID;
  document.head.appendChild(script);

  // Naver's script reads its settings from these two globals.
  window.wcs_add = { wa: NAVER_ID };
  window._nasa = {};
  var naverScript = document.createElement('script');
  naverScript.async = true;
  naverScript.src = 'https://wcs.naver.net/wcslog.js';
  naverScript.onload = function () {
    if (!window.wcs) return;
    window.wcs.inflow('highmixware.com'); // Remembers the ad that brought the visitor.
    window.wcs_do(); // Counts the page view.
  };
  document.head.appendChild(naverScript);
})();
