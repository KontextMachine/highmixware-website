// Google Ads counts a click on the chat button or an email link as one contact.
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
    }
  });

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG_ID;
  document.head.appendChild(script);
})();
