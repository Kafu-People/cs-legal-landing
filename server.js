const path = require("path");
const express = require("express");

const app = express();
app.use(express.json());
app.use(express.text({ type: "*/*" })); // sendBeacon posts text/plain
app.use(express.static(__dirname));

// In-memory capture so the funnel is demonstrable end-to-end.
const leads = [];
const events = [];

// Conversion form submissions from the landing page.
app.post("/api/lead", (req, res) => {
  const data = typeof req.body === "string" ? safeJson(req.body) : req.body || {};
  if (!data.name || !data.phone || !data.service_type) {
    return res.status(422).json({ error: "name, phone and service required" });
  }
  const lead = {
    id: leads.length + 1,
    name: data.name,
    phone: data.phone,
    email: data.email || "",
    region: data.region || "",
    serviceType: data.service_type,
    source: data.source || "landing-form",
    ref: "LEAD-" + Date.now().toString(36).toUpperCase(),
    at: new Date().toISOString(),
  };
  leads.unshift(lead);
  console.log("lead captured", lead.ref, lead.name, lead.serviceType);
  res.status(201).json({ ok: true, ref: lead.ref });
});

// Analytics beacon collector (page_view, form_start, form_submit, qr_shown...).
app.post("/collect", (req, res) => {
  const ev = typeof req.body === "string" ? safeJson(req.body) : req.body || {};
  events.push({ ...ev, receivedAt: Date.now() });
  res.sendStatus(204);
});

app.get("/api/leads", (_req, res) => res.json({ leads, events: events.length }));
app.get("/health", (_req, res) => res.json({ ok: true }));

function safeJson(s) { try { return JSON.parse(s); } catch { return {}; } }

const port = process.env.PORT || 8080;
if (require.main === module) {
  app.listen(port, () => console.log(`legal-landing on :${port}`));
}
module.exports = app;
