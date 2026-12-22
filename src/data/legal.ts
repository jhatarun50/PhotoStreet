// Placeholder legal copy for /privacy, /terms, /cookies and
// /accessibility (intentional — replace with final copy before launch,
// see AGENTS.md; have legal pages reviewed by a lawyer before launch).
// /impressum renders from LEGAL_ENTITY below instead of LEGAL_PAGES.

import { ADDRESS_LINE_LONG, EMAIL, PHONE_DISPLAY, SITE_NAME } from './site';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalPageData {
  slug: string;
  title: string;
  intro: string;
  /** Optional fact rows rendered under the intro (e.g. accessibility target/date). */
  meta?: { label: string; value: string }[];
  sections: LegalSection[];
}

/**
 * Company details for the Impressum (Part 19). All placeholders: fields
 * the owner has not published yet stay null and are omitted on the page.
 */
export interface LegalEntity {
  name: string;
  legalForm: string | null;
  address: string | null;
  email: string;
  phone: string | null;
  responsiblePerson: string | null;
  vatId: string | null;
  registrationId: string | null;
}

export const LEGAL_ENTITY: LegalEntity = {
  name: SITE_NAME,
  legalForm: null,
  address: ADDRESS_LINE_LONG,
  email: EMAIL,
  phone: PHONE_DISPLAY,
  responsiblePerson: null,
  vatId: null,
  registrationId: null,
};

export const LEGAL_PAGES: Record<string, LegalPageData> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    intro:
      'PhotoStreets collects only the information needed to respond to enquiries and run your project. This placeholder policy describes that in plain language.',
    sections: [
      {
        heading: 'What we collect',
        body: 'When you send an enquiry we collect your name, company, email address, phone number and the project details you share. We do not collect payment details on this website.',
      },
      {
        heading: 'How we use it',
        body: 'Your details are used to reply to your enquiry, plan and deliver work, and send invoices or service updates. We never sell your personal information.',
      },
      {
        heading: 'Sharing & storage',
        body: 'We share information only with the tools and providers needed to run the service (for example email and website hosting), and keep it only as long as necessary.',
      },
      {
        heading: 'Your choices',
        body: 'You can ask us to correct or delete your personal information at any time by emailing hello@photostreets.com.',
      },
      {
        heading: 'Form processor',
        body: 'Enquiry forms on this website are processed by Web3Forms, which receives the details you submit so we can respond to your enquiry. We do not sell form data.',
      },
      {
        heading: 'Site check and PageSpeed',
        body: 'The free site check sends the URL you enter to the Google PageSpeed Insights API to measure that page. It only receives the URL you choose to check — please do not enter private or internal addresses.',
      },
      {
        heading: 'International transfers',
        body: 'We are based in India and work with clients internationally. Service providers may process data in other countries; we use providers that offer appropriate contractual and technical safeguards.',
      },
      {
        heading: 'Your rights',
        body: 'Depending on where you live — including under the GDPR (EU/UK), CCPA/CPRA (California) and PIPEDA (Canada) — you may have rights to access, correct, export or delete your personal information, and to object to certain processing. Contact us to exercise them.',
      },
      {
        heading: 'Contact',
        body: 'Questions about privacy or your data: hello@photostreets.com. We will respond within a reasonable time.',
      },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Use',
    intro:
      'These placeholder terms govern your use of this website. Project scope, timelines and pricing are confirmed separately during consultation.',
    sections: [
      {
        heading: 'Using this website',
        body: 'You may browse this website for information about PhotoStreets services. Copying or reusing its content without permission is not permitted.',
      },
      {
        heading: 'Enquiries are not bookings',
        body: 'Sending an enquiry does not book a consultation or commit either party. Work begins only once scope, timeline and fees are agreed in writing.',
      },
      {
        heading: 'Project terms',
        body: 'Deliverables, revisions, approvals, timelines and payment conditions for each project are set out in your proposal and invoice.',
      },
      {
        heading: 'Liability',
        body: 'This website is provided as-is. To the extent permitted by law, PhotoStreets is not liable for losses arising from use of this site.',
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    title: 'Cookie Policy',
    intro:
      'This website aims to be privacy-conscious and uses only what is needed to work properly. This placeholder policy explains our current approach.',
    sections: [
      {
        heading: 'What we use today',
        body: 'This site does not run advertising or cross-site tracking cookies. Essential items needed for the site to function are always on.',
      },
      {
        heading: 'Analytics',
        body: 'If we add privacy-respecting analytics later, this policy will be updated first and listed here with what is collected and why.',
      },
      {
        heading: 'Managing cookies',
        body: 'You can clear or block cookies in your browser settings at any time. The site will continue to work.',
      },
      {
        heading: 'Analytics & consent',
        body: 'We do not set non-essential cookies by default. If cookieless analytics is configured on this site, it loads only after you accept in the cookie panel, and you can withdraw consent at any time via “Manage cookies” in the footer.',
      },
      {
        heading: 'Questions',
        body: 'Anything unclear? Email hello@photostreets.com and we will explain in plain language.',
      },
    ],
  },
  accessibility: {
    slug: 'accessibility',
    title: 'Accessibility Statement',
    intro:
      'PhotoStreets aims to make this website usable by everyone. This statement describes our current approach, its limits, and how to reach us with accessibility problems.',
    meta: [
      { label: 'Target standard', value: 'WCAG 2.2 AA' },
      { label: 'Last reviewed', value: new Date().toISOString().slice(0, 10) },
    ],
    sections: [
      {
        heading: 'Our aim',
        body: 'Our target is WCAG 2.2 AA conformance across this website, including keyboard navigation, visible focus states, labelled controls and sufficient colour contrast.',
      },
      {
        heading: 'Known limitations',
        body: 'Some older or third-party content may not yet meet every criterion. We review pages as they are published and fix issues as they are reported.',
      },
      {
        heading: 'Feedback',
        body: 'If you hit an accessibility barrier on this site, email hello@photostreets.com with the page and problem — we will respond and work on a fix.',
      },
    ],
  },
};
