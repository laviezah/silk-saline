/* Silk & Saline — booking link configuration
   Replace the value below with your real booking-app URL when it is ready.
   Every link on the site that points at the booking prototype is rewritten
   from this one value. */
window.SS_BOOKING_URL = "nurse-portal.html#book";

(function () {
  document.querySelectorAll('a[href*="nurse-portal.html#book"]').forEach(function (link) {
    link.href = window.SS_BOOKING_URL;
  });
})();