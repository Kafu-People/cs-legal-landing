// Validate and submit the lead form to the CRM webhook.
(function () {
  const form = document.getElementById("lead-form");
  const err = document.getElementById("err");
  const WEBHOOK = "/api/lead";
  let started = false;

  form.addEventListener("input", () => {
    if (!started) { started = true; window.track && window.track("form_start"); }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.hidden = true;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.phone || !data.service_type) {
      err.textContent = "Please add your name, phone and matter type.";
      err.hidden = false;
      return;
    }
    try {
      await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      window.track && window.track("form_submit", { service: data.service_type });
      location.href = "thankyou.html";
    } catch (_) {
      err.textContent = "Something went wrong. Please try again.";
      err.hidden = false;
    }
  });
})();
