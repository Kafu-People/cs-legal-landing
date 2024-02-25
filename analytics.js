// Lightweight analytics: fire events to the collector + console for debugging.
(function () {
  const ENDPOINT = "/collect";
  function track(event, props) {
    if (window.__consent === false) return; // respect declined cookie consent
    const payload = { event, props: props || {}, ts: Date.now(), path: location.pathname };
    try {
      navigator.sendBeacon
        ? navigator.sendBeacon(ENDPOINT, JSON.stringify(payload))
        : fetch(ENDPOINT, { method: "POST", body: JSON.stringify(payload), keepalive: true });
    } catch (_) {}
    console.debug("[track]", event, props || {});
  }
  window.track = track;
  track("page_view", { ref: document.referrer });
})();
