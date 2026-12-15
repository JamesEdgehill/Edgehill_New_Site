// Receives website forms and forwards them to GoHighLevel.
// Set GHL_WEBHOOK_URL in Vercel (Settings > Environment Variables) to switch it on.
// Without it, the form still works for the preview but nothing is sent.
//
// Security (9 Dec 2026 review):
// - only POST, only JSON, only from our own site (Origin check)
// - only the fields below are passed on, each capped in length
// - values that could run as a spreadsheet formula when exported are neutralised
// - a light per-visitor rate limit stops simple floods (Vercel Firewall rules are the stronger fix)
// - nothing personal is written to the logs

const FIELDS = [
  'form', 'name', 'firstName', 'lastName', 'email', 'phone', 'financeType', 'dealStage',
  'propertiesOwned', 'timescale', 'propertyValue', 'loanNeeded', 'description',
  'experience', 'consentMarketing', 'page', 'source', 'company', 'partnerType', 'referralVolume',
  'propertyType', 'planning', 'financeEnds', 'heardFrom', 'consentEmail', 'consentWhatsApp', 'consentPhone',
  'formStage', 'leadId', 'contactPreference', 'memberNumber', 'calculator',
];
// Longer text is only allowed in the free-text field; everything else is short.
const LONG = { description: 2000, source: 500, page: 300 };
const SHORT = 200;

// Sites allowed to send forms. Add the live domain here when it moves.
const ALLOWED_HOSTS = ['edgehillpf.com', 'www.edgehillpf.com', 'edgehillnewsite.vercel.app', 'localhost', '127.0.0.1'];
function allowedOrigin(req) {
  const o = req.headers.origin || req.headers.referer || '';
  if (!o) return false;
  try {
    const h = new URL(o).hostname;
    if (ALLOWED_HOSTS.includes(h)) return true;
    // Vercel preview builds of this project
    return /^edgehill-?new-?site(-[a-z0-9-]+)?\.vercel\.app$/i.test(h) || /-edgehill-property-finance\.vercel\.app$/i.test(h);
  } catch { return false; }
}

// Light rate limit: 8 sends a minute per visitor, per server instance.
const hits = new Map();
function limited(req) {
  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'x').split(',')[0].trim();
  const now = Date.now(), win = 60000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 8;
}

// Stops a value like =HYPERLINK(...) running as a formula if the lead list is opened in Excel.
function safeCell(v) { return /^[=+\-@\t\r]/.test(v) && !/^\+?[\d\s()-]+$/.test(v) ? "'" + v : v; }

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  if (!allowedOrigin(req)) return res.status(403).json({ ok: false, error: 'Please use the form on our website.' });
  if (!String(req.headers['content-type'] || '').includes('application/json')) return res.status(415).json({ ok: false });
  if (limited(req)) return res.status(429).json({ ok: false, error: 'Too many attempts. Please wait a minute, or call 0161 938 8146.' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) body = {};

  // Honeypot: bots fill the hidden "company_website" field.
  if (body.company_website) return res.status(200).json({ ok: true });

  const clean = {};
  for (const k of FIELDS) {
    const v = body[k];
    if (v === undefined || v === null || typeof v === 'object') continue;
    const s = String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, LONG[k] || SHORT);
    if (s) clean[k] = safeCell(s);
  }

  const email = clean.email || '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !(clean.name || clean.firstName)) {
    return res.status(400).json({ ok: false, error: 'Please add your name and a valid email.' });
  }
  if (clean.phone && !/^\+?[\d\s()-]{7,20}$/.test(clean.phone)) {
    return res.status(400).json({ ok: false, error: 'Please check your phone number.' });
  }

  const [first, ...rest] = (clean.name || clean.firstName || '').split(' ');
  const payload = {
    ...clean,
    first_name: clean.firstName || first,
    last_name: clean.lastName || rest.join(' '),
    submitted_at: new Date().toISOString(),
    site: 'edgehill-new-site',
  };

  const url = process.env.GHL_WEBHOOK_URL;
  if (!url) return res.status(200).json({ ok: true, preview: true });

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error('GHL ' + r.status);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Enquiry forward failed', e && e.message);
    return res.status(502).json({ ok: false, error: 'Something went wrong. Please call or WhatsApp us.' });
  }
}
