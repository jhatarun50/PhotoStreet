import { SITE_URL } from "../Services/serviceData";

export const LEGAL_UPDATED = "19 December 2026";

export const legalPages = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | PhotoStreets",
    metaDescription:
      "How PhotoStreets collects, uses and protects your personal data when you enquire, use our client portal, or work with us.",
    intro:
      "PhotoStreets respects your privacy. This policy explains what personal data we collect, how we use it, and the choices you have. It applies to this website, our enquiry channels, and the PhotoStreets client portal.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          "PhotoStreets is a digital growth agency providing web development, SEO, branding, photography, social media and advertising services. For any privacy question, contact us at hello@photostreets.com.",
        ],
      },
      {
        heading: "What we collect",
        bullets: [
          "Enquiry details you send us — such as your name, company or brand, email address, the service you are interested in and your project details — whether you reach us via this website's enquiry form (which opens WhatsApp with your message pre-filled), by email, or by phone.",
          "Client portal account details — such as your name and email — plus the project materials, messages, approvals and files you exchange with us in the portal.",
          "Payment information processed by our payment provider (Razorpay) when you book a consultation or pay an invoice. We do not store full card details.",
          "Technical information automatically collected when you visit this site, such as your browser type, device information, pages visited and approximate location derived from your IP address, as recorded by our hosting and CDN providers.",
        ],
      },
      {
        heading: "How we use your data",
        bullets: [
          "To respond to enquiries and provide quotations, proposals and project updates.",
          "To deliver the services you have engaged us for, including portal access, project production, approvals and delivery of final assets.",
          "To invoice you and manage payments through our payment provider.",
          "To improve this website and our services, and to keep the portal secure.",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "We do not sell your personal data. We share data only with service providers who help us run the website and deliver work — for example our hosting and content-delivery providers, Cloudinary (media delivery), Razorpay (payments), and WhatsApp or email when you choose to contact us through those channels. These providers process data only as instructed by us or as needed to provide their service.",
        ],
      },
      {
        heading: "Retention",
        paragraphs: [
          "We keep enquiry and project records for as long as we are working with you and as needed afterwards for legitimate business purposes, such as accounting and legal record-keeping. You may ask us to delete your personal data at any time (see below), subject to records we must keep by law.",
        ],
      },
      {
        heading: "Your choices",
        bullets: [
          "You can ask us for a copy of the personal data we hold about you, or to correct or delete it, by emailing hello@photostreets.com.",
          "You can stop portal cookies/storage at any time by clearing your browser storage — this will sign you out of the portal.",
          "You can opt out of marketing communications at any time using the contact details above.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The current version always lives at this URL, with its last-updated date at the top. Significant changes will be highlighted here.",
        ],
      },
    ],
  },

  "terms-of-use": {
    slug: "terms-of-use",
    title: "Terms of Use",
    seoTitle: "Terms of Use | PhotoStreets",
    metaDescription:
      "The terms governing your use of the PhotoStreets website and client portal, including content ownership, enquiry handling and limitation of liability.",
    intro:
      "By using this website or the PhotoStreets client portal, you agree to these terms. If you do not agree, please do not use the site.",
    sections: [
      {
        heading: "About these terms",
        paragraphs: [
          "PhotoStreets is a digital growth agency. This website, including its pages, portfolio imagery and client portal, is operated by PhotoStreets. References to \"PhotoStreets\", \"we\" and \"us\" are to PhotoStreets; \"you\" is the visitor or client using the site or portal.",
        ],
      },
      {
        heading: "Enquiries are not bookings",
        paragraphs: [
          "Submitting an enquiry — through this website's form, WhatsApp, email or any other channel — does not create a contract or a booking. Engagements begin when we confirm scope, timeline and pricing in a proposal or booking confirmation. Consultation bookings paid through this site are confirmed once payment is verified.",
        ],
      },
      {
        heading: "Content and intellectual property",
        bullets: [
          "Everything on this site — text, design, photography and branding — belongs to PhotoStreets or its licensors and may not be copied, reproduced or reused without written permission, except for personal, non-commercial viewing.",
          "Portfolio imagery is shown to illustrate our work. Client-provided materials remain the client's property; our delivered work transfers to you as set out in your engagement agreement.",
          "PhotoStreets and the PhotoStreets logo are trademarks of PhotoStreets.",
        ],
      },
      {
        heading: "Client portal",
        paragraphs: [
          "Portal accounts are for the named client and their authorised team members. You are responsible for keeping your login details confidential and for activity under your account. We may suspend access where we reasonably believe an account is being misused or poses a security risk.",
        ],
      },
      {
        heading: "Acceptable use",
        bullets: [
          "Do not misuse this website or portal, attempt unauthorised access, or upload unlawful, infringing or harmful material.",
          "Do not scrape, copy or republish site content at scale, or present PhotoStreets work as your own.",
        ],
      },
      {
        heading: "Third-party services",
        paragraphs: [
          "Payments are processed by Razorpay and media is delivered via Cloudinary; your use of those services is also governed by their terms. We are not responsible for the availability or content of third-party sites linked from here.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "This website is provided \"as is\" without warranties of any kind. To the maximum extent permitted by law, PhotoStreets is not liable for indirect or consequential losses arising from use of this site. Nothing in these terms limits liability that cannot be limited by law. Your rights as a consumer, if any, are unaffected.",
        ],
      },
      {
        heading: "Changes and contact",
        paragraphs: [
          "We may revise these terms from time to time; the current version always lives at this URL. Questions about these terms: hello@photostreets.com.",
        ],
      },
    ],
  },

  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    seoTitle: "Cookie Policy | PhotoStreets",
    metaDescription:
      "How PhotoStreets uses cookies and similar storage on this website and client portal — what is stored, why, and how to control it.",
    intro:
      "This site uses as little tracking technology as possible. This policy explains the cookies and local storage we actually use, and how to control them.",
    sections: [
      {
        heading: "What we use",
        bullets: [
          "Essential portal storage (local storage): when you sign in to the client portal, we store your session token (clientToken) and basic account details (clientUser) in your browser's local storage so you stay signed in. This is essential for the portal to work and is removed when you sign out or clear your browser storage.",
          "Hosting and CDN cookies: our hosting and media-delivery providers (including Cloudflare and Cloudinary) may set strictly necessary cookies for security, load balancing and delivering images and video efficiently.",
          "Font loading: typefaces are loaded from Google Fonts, which may receive your IP address and browser information to serve the font files.",
        ],
      },
      {
        heading: "What we do not use",
        paragraphs: [
          "We do not currently use advertising, analytics or cross-site tracking cookies on this website, and we do not sell cookie data. If we add analytics in the future, we will update this policy first.",
        ],
      },
      {
        heading: "Controlling storage",
        bullets: [
          "You can block or delete cookies in your browser settings at any time. Essential features — such as staying signed in to the client portal — may stop working if storage is blocked.",
          "Clearing your browser's site data signs you out of the portal and removes stored session details.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about cookies or storage on this site: hello@photostreets.com. See also our Privacy Policy for how we handle personal data more broadly.",
        ],
      },
    ],
  },
};

export const legalCanonicalFor = (slug) => `${SITE_URL}/${slug}/`;
