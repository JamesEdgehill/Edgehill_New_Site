// ============================================================
// EDGEHILL SITE SETTINGS. Change things here, not in the pages.
// ============================================================

// FCA SWITCH. Leave false until the FCA grants direct authorisation.
// Flip to true and push: every footer and legal line updates at once.
export const DA_GRANTED = true;

// FRN to show once directly authorised. Replace the placeholder when the FCA confirms it.
export const DA_FRN = '1045936';

export const FCA_LINE = DA_GRANTED
  ? `Edgehill Property Finance Ltd is authorised and regulated by the Financial Conduct Authority (FRN ${DA_FRN}).`
  : 'Edgehill Property Finance Ltd (FRN 1045936) is an appointed representative of Beneficial Ltd, which is authorised and regulated by the Financial Conduct Authority (FRN 736655).';

export const CONTACT = {
  phone: '0161 938 8146',
  phoneHref: 'tel:+441619388146',
  whatsapp: '07450 343757',
  whatsappHref: 'https://wa.me/447450343757',
  email: 'enquiries@edgehillpf.com',
  office: 'Room F18, Paddock Business Centre, Paddock Rd, Skelmersdale, Lancashire, WN8 9PL',
  officeShort: 'Room F18, Paddock Business Centre, Skelmersdale, WN8 9PL',
  company: 'Edgehill Property Finance Ltd, registered in England and Wales, company number 15398493',
};

// HERO VIDEO. Put the footage in public/assets/video/ and set the paths.
// Empty = animated navy hero with the stepping stones (placeholder).
// PLACEHOLDER: free Mixkit clip (Mixkit licence), streamed from their server.
// Swap for Edgehill's own footage before go-live.
export const HERO_VIDEO = { mp4: 'https://assets.mixkit.co/videos/914/914-720.mp4', webm: '', poster: '' };
// Hero film: clips play in this order, each for a few seconds, dissolving into the next.
// Placeholder stock clips (Mixkit, free licence). Swap for our own office and site footage when filmed,
// ideally hosted in /public/assets/video so no visitor data goes to a third party.
export const HERO_CLIPS = [
  'https://assets.mixkit.co/videos/914/914-720.mp4',     // open office space
  'https://assets.mixkit.co/videos/4809/4809-720.mp4',   // business people at work meeting
  'https://assets.mixkit.co/videos/46680/46680-720.mp4', // brainstorming over the meeting table
  'https://assets.mixkit.co/videos/4872/4872-720.mp4',   // two coworkers talking and laughing
  'https://assets.mixkit.co/videos/46755/46755-720.mp4', // handshake between two colleagues
];

// FORMS. Forms post to /api/enquiry, which forwards to GoHighLevel.
// The GHL inbound webhook URL is set in Vercel, not here:
//   Vercel > Project edgehill-new-site > Settings > Environment Variables
//   Name: GHL_WEBHOOK_URL   Value: the inbound webhook URL from the GHL workflow
// Until it is set, forms show a "preview" thank you and send nothing.

// TRACKING. Only loads after the visitor accepts cookies,
// and only on the live domain so the preview does not pollute real data.
export const LIVE_HOST = 'edgehillpf.com';
export const GA4_ID = 'G-K33DD1XKQV';
export const GHL_CHAT_WIDGET_ID = '6a71c0d2a4347d15e36f9ee2';

// TRUSTPILOT
export const TRUSTPILOT = {
  businessUnitId: '693bea9ec83da4b069dddb5a',
  url: 'https://uk.trustpilot.com/review/edgehillpropertyfinance.com',
};

// Members area for investor tools and resources (name used on the sign-up; change here only)
export const HQ_NAME = 'The Edgehill Investor Club';
