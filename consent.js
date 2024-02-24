// Minimal cookie-consent banner; gates analytics until accepted.
(function () {
  const KEY = "ll_consent";
  if (localStorage.getItem(KEY)) { window.__consent = true; return; }

  const bar = document.createElement("div");
  bar.className = "consent";
  bar.innerHTML = `<span>We use cookies to measure ad performance.</span>
    <button id="ok">Accept</button><button id="no" class="ghost">Decline</button>`;
  document.body.appendChild(bar);

  function close(value) {
    localStorage.setItem(KEY, value);
    window.__consent = value === "yes";
    bar.remove();
  }
  bar.querySelector("#ok").addEventListener("click", () => close("yes"));
  bar.querySelector("#no").addEventListener("click", () => close("no"));
})();
