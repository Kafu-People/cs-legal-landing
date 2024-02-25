// Render a QR / click-to-chat link that routes into the right SalesSmartly
// channel. The prefilled message carries a tracking code (utm + channel) so the
// inbound chat can be attributed and routed to the correct AI bot channel.
(function () {
  const WA_PHONE = "14155238886";

  // Channel routing codes -> SalesSmartly channel keys.
  const CHANNELS = {
    whatsapp: { key: "wa-legal", label: "WhatsApp" },
    wecom: { key: "wecom-legal", label: "WeCom" },
  };

  // Pick channel from ?ch= (default WhatsApp) and build a tracked deep link.
  const ch = new URLSearchParams(location.search).get("ch") || "whatsapp";
  const channel = CHANNELS[ch] || CHANNELS.whatsapp;
  const code = "Q" + Date.now().toString(36).toUpperCase();
  const msg = `Hi, I'd like a free legal consultation [${channel.key}:${code}]`;

  const link =
    ch === "wecom"
      ? `weixin://dl/chat?msg=${encodeURIComponent(msg)}`
      : `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  const img = document.getElementById("qr");
  if (img) {
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(link)}`;
    img.alt = `${channel.label} chat QR`;
    img.addEventListener("load", () =>
      window.track && window.track("qr_shown", { channel: channel.key, code, link }));
  }

  // Make the QR clickable on mobile (opens the chat app directly).
  if (img && img.parentElement) {
    const a = document.createElement("a");
    a.href = link;
    a.textContent = `Open ${channel.label} chat`;
    a.className = "cta";
    a.style.marginTop = "12px";
    a.addEventListener("click", () =>
      window.track && window.track("qr_click", { channel: channel.key, code }));
    img.parentElement.appendChild(a);
  }
})();
