// Only public routes. Never send arbitrary search terms, hashes or email inputs.
(function () {
  if (window.va || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  window.va = function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', function (event) {
    try {
      const u = new URL(event.url, location.origin);
      if (/^\/(admin|api|auth|login|account|dashboard|reset|unsubscribe)(\/|$)/i.test(u.pathname) || /@|%40/i.test(u.pathname)) return null;
      const clean = new URL(u.pathname, location.origin);
      for (const name of ['utm_source','utm_medium','utm_campaign']) {
        const value = u.searchParams.get(name);
        if (value && /^[a-z0-9_-]{1,48}$/i.test(value)) clean.searchParams.set(name,value);
      }
      return Object.assign({}, event, {url: clean.href});
    } catch { return null; }
  });
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.defer = true;
  document.head.appendChild(script);
})();
