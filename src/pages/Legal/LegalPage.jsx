import { motion, useReducedMotion } from "framer-motion";
import MarketingHeader from "../../components/Marketing/MarketingHeader";
import MarketingFooter from "../../components/Marketing/MarketingFooter";
import { usePageSeo } from "../../lib/seo";
import { legalPages, legalCanonicalFor, LEGAL_UPDATED } from "./legalData";
import "../Services/ServicePage.css";
import "./LegalPage.css";

export default function LegalPage({ slug }) {
  const data = legalPages[slug] || null;
  const reduceMotion = useReducedMotion();

  usePageSeo({
    title: data ? data.seoTitle : "Legal | PhotoStreets",
    description: data ? data.metaDescription : "PhotoStreets legal information.",
    canonical: data ? legalCanonicalFor(slug) : undefined,
  });

  const fadeUp = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.68, 0.24, 1] } } };
  const viewportOnce = { once: true, margin: "-60px" };

  if (!data) {
    return (
      <div className="sp-page">
        <MarketingHeader />
        <main className="sp-main">
          <section className="sp-section sp-legal-hero">
            <small>PhotoStreets</small>
            <h1>Page not found</h1>
            <p>The legal page you are looking for does not exist.</p>
            <p><a href="/">Back to homepage</a></p>
          </section>
        </main>
        <MarketingFooter />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <MarketingHeader />
      <main className="sp-main">
        <motion.section
          className="sp-hero sp-legal-hero"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={{ show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } } }}
        >
          <motion.div className="sp-hero-copy" variants={fadeUp}>
            <small>Legal</small>
            <h1>{data.title}</h1>
            <p>{data.intro}</p>
            <p className="sp-legal-updated">Last updated: {LEGAL_UPDATED}</p>
          </motion.div>
        </motion.section>

        {data.sections.map((section) => (
          <motion.section
            key={section.heading}
            className="sp-section sp-legal-section"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <h2>{section.heading}</h2>
            {(section.paragraphs || []).map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="sp-legal-list">
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 40)}>{bullet}</li>
                ))}
              </ul>
            )}
          </motion.section>
        ))}

        <motion.section className="sp-cta" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <small>Questions?</small>
          <h2>Talk to <em>us.</em></h2>
          <p>Anything unclear in this policy? Email <a href="mailto:hello@photostreets.com">hello@photostreets.com</a> or use the contact page — we reply within one business day.</p>
          <div className="sp-hero-actions">
            <a className="sp-btn sp-btn-primary" href="/contact/">Contact PhotoStreets <span aria-hidden="true">↗</span></a>
          </div>
        </motion.section>
      </main>
      <MarketingFooter />
    </div>
  );
}
