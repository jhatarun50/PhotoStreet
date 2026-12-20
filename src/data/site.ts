// Site-wide constants — the single place to change them (see AGENTS.md).

export const SITE_URL = 'https://photostreets.com';
export const SITE_NAME = 'PhotoStreets';
export const EMAIL = 'hello@photostreets.com';
export const INSTAGRAM = '@photostreets_photography';
export const INSTAGRAM_URL = 'https://www.instagram.com/photostreets_photography/';

/** Client portal links (footer + enquiry contact row) - flip to true when live. */
export const showClientPortal = false;

/** Footer availability badge text. */
export const availability = 'Taking 3 projects for January';

export const WHATSAPP_NUMBER = '917488605560';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export interface SocialLink {
  label: string;
  href: string;
  icon: 'instagram' | 'linkedin' | 'facebook';
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'PhotoStreets on Instagram',
    href: 'https://www.instagram.com/photostreets_photography/',
    icon: 'instagram',
  },
  {
    label: 'PhotoStreets on LinkedIn',
    href: 'https://www.linkedin.com/company/photostreets-photography/posts/',
    icon: 'linkedin',
  },
  {
    label: 'PhotoStreets on Facebook',
    href: 'https://www.facebook.com/photostreets.gurgaon',
    icon: 'facebook',
  },
];
