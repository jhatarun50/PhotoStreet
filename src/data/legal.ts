// Placeholder legal copy for /privacy, /terms and /cookies (intentional —
// replace with final copy before launch, see AGENTS.md).

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalPageData {
  slug: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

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
        heading: 'Questions',
        body: 'Anything unclear? Email hello@photostreets.com and we will explain in plain language.',
      },
    ],
  },
};
