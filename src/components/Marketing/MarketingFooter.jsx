import { servicePages } from "../../pages/Services/serviceData";
import SocialLinks from "./SocialLinks";
import { LOGO_URL } from "../../lib/media";
import "./Marketing.css";

export default function MarketingFooter() {
  return (
    <footer className="mk-footer">
      <div className="mk-footer-main">
        <div className="mk-footer-brand">
          <img src={LOGO_URL} alt="PhotoStreets" loading="lazy" decoding="async" />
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
          <a href="/#work">Our Work</a>
          <a href="/contact/">Contact</a>
        </nav>

        <div className="mk-footer-col">
          <h3>Connect</h3>
          <a href="mailto:hello@photostreets.com">hello@photostreets.com</a>
          <a href="/login">Client Login</a>
          <a href="/#contact">Book a Call</a>
        </div>
      </div>

      <div className="mk-footer-bottom">
        <nav className="mk-footer-legal" aria-label="Legal">
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/terms-of-use/">Terms of Use</a>
          <a href="/cookie-policy/">Cookie Policy</a>
        </nav>
        <p>© 2026 PhotoStreets · Digital Growth Agency</p>
      </div>
    </footer>
  );
}
