// Receives website forms and forwards them to GoHighLevel.
// Set GHL_WEBHOOK_URL in Vercel (Settings > Environment Variables) to switch it on.
// Without it, the form still works for the preview but nothing is sent.

const FIELDS = [
  'form', 'name', 'firstName', 'lastName', 'email', 'phone', 'financeType', 'dealStage',
  'propertiesOwned', 'timescale', 'propertyValue', 'loanNeeded', 'description',
  'experience', 'consentMarketing', 'page', 'source', 'company', 'partnerType', 'referralVolume',
  'propertyType', 'planning', 'financeEnds', 'heardFrom', 'consentEmail', 'consentWhatsApp', 'consentPhone',
  'formStage', 'leadId', 'contactPreference', 'memberNumber',
];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Honeypot: bots fill the hidden "company_website" field.
  if (body.company_website) return res.status(200).json({ ok: true });

  const clean = {};
  for (const k of FIELDS) {
    if (body[k] !== undefined && body[k] !== null) clean[k] = String(body[k]).slice(0, 4000).trim();
  }

  const email = clean.email || '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !(clean.name || clean.firstName)) {
    return res.status(400).json({ ok: false, error: 'Please add your name and a valid email.' });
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
    });
    if (!r.ok) throw new Error('GHL ' + r.status);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Enquiry forward failed', e);
    return res.status(502).json({ ok: false, error: 'Something went wrong. Please call or WhatsApp us.' });
  }
}
