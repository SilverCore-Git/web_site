// Runs in <head> before the page shows (a file rather than inline, so the Content-Security-Policy in
// nginx.conf needs no 'unsafe-inline' for scripts).
(function () {
  var html = document.documentElement;
  // the kit's entrance and motion switches
  html.classList.add('m-enter', 'mo-js');
  setTimeout(function () { html.classList.add('m-enter-done'); }, 700);
  setTimeout(function () { html.classList.add('mo-safe'); }, 2500);
  // the page is prerendered: keep it hidden until React has set its entrance (src/App.tsx removes the
  // class), so it does not show, vanish and rise. Reduced motion has no entrance: shown at once.
  // Whatever fails (a slow or broken script), it shows after 0.8 s: never a long blank page.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    html.classList.add('is-booting');
    setTimeout(function () { html.classList.remove('is-booting'); }, 800);
  }
})();
