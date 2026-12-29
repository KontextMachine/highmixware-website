// Google Ads counts a click on an email link as one contact.
// Both pages load this file. The ID and the label come from the conversion
// "Highmixware contact click" in Google Ads.
(function () {
  var TAG_ID = 'AW-18371731042';
  var LABEL = 'LiqhCJ7R4tYdEOK8qbhE';
  var EMAIL_LINKS = 'a[href^="mailto:"]';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  // The tag only measures. It does not add a visitor to an audience for ads.
  gtag('set', 'allow_ad_personalization_signals', false);
  gtag('js', new Date());
  gtag('config', TAG_ID);

  // The link opens the mail app, so the page stays open and the request is sent.
  document.addEventListener('click', function (event) {
    if (event.target.closest(EMAIL_LINKS)) {
      gtag('event', 'conversion', { send_to: TAG_ID + '/' + LABEL });
    }
  });

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG_ID;
  document.head.appendChild(script);
})();
