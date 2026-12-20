import { useEffect, useState } from "react";
import { servicePages } from "../../pages/Services/serviceData";
import { LOGO_URL } from "../../lib/media";
import "./Marketing.css";

const serviceLinks = Object.values(servicePages);

export default function MarketingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setScrolled(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className={`mk-header${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <a className="mk-logo" href="/" aria-label="PhotoStreets — home">
        <img src={LOGO_URL} alt="PhotoStreets" />
      </a>

      <nav className="mk-nav" aria-label="Main navigation" onClick={() => setOpen(false)}>
        <a href="/">Home</a>
        <div className="mk-services-menu">
          <a href="/#services" aria-haspopup="true">
            Our Services
            <span className="mk-chevron" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </span>
          </a>
          <div className="mk-services-panel">
            {serviceLinks.map((s) => (
              <a key={s.slug} href={`/services/${s.slug}/`}>
                <strong>{s.name}</strong>
                <span>{s.eyebrow}</span>
              </a>
            ))}
          </div>
        </div>
        <a href="/#work">Our Work</a>
        <a href="/#contact">Contact</a>
      </nav>

      <a className="mk-cta" href="/#contact">Start a Project <span aria-hidden="true">↗</span></a>
      <button
        type="button"
        className="mk-toggle"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "✕" : "☰"}
      </button>
    </header>
  );
}
