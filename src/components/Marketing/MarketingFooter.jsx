import { servicePages } from "../../pages/Services/serviceData";
import "./Marketing.css";

export const SOCIAL_LINKS = [
  {
    label: "PhotoStreets on Instagram",
    href: "https://www.instagram.com/photostreets_photography/",
  },
  {
    label: "PhotoStreets on LinkedIn",
    href: "https://www.linkedin.com/company/photostreets-photography/posts/",
  },
  {
    label: "PhotoStreets on Facebook",
    href: "https://www.facebook.com/photostreets.gurgaon",
  },
];

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIAL_ICONS = [InstagramIcon, LinkedinIcon, FacebookIcon];

export function SocialLinks({ linkClassName = "mk-social-link" }) {
  return (
    <>
      {SOCIAL_LINKS.map((social, index) => {
        const Icon = SOCIAL_ICONS[index];
        return (
          <a
            key={social.href}
            className={linkClassName}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
          >
            <Icon />
          </a>
        );
      })}
    </>
  );
}

export default function MarketingFooter() {
  return (
    <footer className="mk-footer">
      <div className="mk-footer-main">
        <div className="mk-footer-brand">
          <img src="/logo/photostreets.webp" alt="PhotoStreets" loading="lazy" decoding="async" />
          <p>Websites, SEO, branding, photography, social media and ads — one team.</p>
          <div className="mk-social-row">
            <SocialLinks />
          </div>
        </div>

        <nav className="mk-footer-col" aria-label="Services">
          <h3>Services</h3>
          {Object.values(servicePages).map((s) => (
            <a key={s.slug} href={`/services/${s.slug}/`}>{s.name}</a>
          ))}
        </nav>

        <nav className="mk-footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/#services">All Services</a>
          <a href="/#work">Our Work</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="mk-footer-col">
          <h3>Connect</h3>
          <a href="mailto:hello@photostreets.com">hello@photostreets.com</a>
          <a href="/login">Client Login</a>
          <a href="/#contact">Book a Call</a>
          <a href="/#contact">Start a Project</a>
        </div>
      </div>

      <div className="mk-footer-bottom">
        <p>© 2026 PhotoStreets · Digital Growth Agency</p>
        <p className="mk-footer-handle">@photostreets_photography</p>
      </div>
    </footer>
  );
}
