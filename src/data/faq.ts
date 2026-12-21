// Homepage FAQ (Part 18). Placeholder answers (≤40 words each) —
// owner edits the real wording here.

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "How does it work if we're outside Delhi NCR?",
    a: 'Ship your products to our Gurugram studio, we shoot to your brief, you review watermarked previews, pay and approve, then receive high-res files by secure link (Drive or WeTransfer).',
  },
  {
    q: 'Do you work with brands across India?',
    a: 'Yes — brands across India ship products to our Gurugram studio, and web, SEO and content services are delivered remotely, including internationally.',
  },
  {
    q: "What's included in each package?",
    a: 'Each package has a fixed scope listed on its card — a shoot, a site build or ongoing marketing — with deliverables confirmed in writing before we start.',
  },
  {
    q: 'How long does a project take?',
    a: 'Timelines depend on scope: a launch shoot is usually a single session, site builds run in sprints, and retainers are ongoing. We confirm dates before starting.',
  },
  {
    q: 'Who owns the files and rights?',
    a: 'Final edited files are yours to use for your business. Raw files, licensing and usage rights are agreed in writing before the project starts.',
  },
  {
    q: 'How do you handle GDPR, cookies and accessibility?',
    a: 'We build WCAG 2.2 AA-ready pages, minimise tracking, and use cookies only with consent. Share your requirements and we will plan around them.',
  },
  {
    q: 'Do you use AI?',
    a: 'Where AI tools help with editing, drafting or research, a human reviews everything before delivery. We never train models on your assets without permission.',
  },
];
