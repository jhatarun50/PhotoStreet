import { useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import MarketingHeader from "../../components/Marketing/MarketingHeader";
import MarketingFooter from "../../components/Marketing/MarketingFooter";
import { cldSrcSet } from "../../lib/media";
import { servicePages, canonicalFor, SITE_URL } from "./serviceData";
import "./ServicePage.css";

const DEFAULT_TITLE = "PhotoStreets — Digital Growth Agency";

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function useServiceSeo(data, slug) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = data ? data.seoTitle : `Services | ${DEFAULT_TITLE}`;

    let canonicalEl = null;
    let jsonLdEl = null;

    if (data) {
      const canonical = canonicalFor(slug);
      const image = data.heroImage.src;

      setMeta('meta[name="description"]', "content", data.metaDescription);
      setMeta('meta[property="og:title"]', "content", data.seoTitle);
      setMeta('meta[property="og:description"]', "content", data.metaDescription);
      setMeta('meta[property="og:type"]', "content", "website");
      setMeta('meta[property="og:url"]', "content", canonical);
      setMeta('meta[property="og:image"]', "content", image);
      setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
      setMeta('meta[name="twitter:title"]', "content", data.seoTitle);
      setMeta('meta[name="twitter:description"]', "content", data.metaDescription);

      canonicalEl = document.createElement("link");
      canonicalEl.rel = "canonical";
      canonicalEl.href = canonical;
      canonicalEl.dataset.serviceCanonical = "";
      document.head.appendChild(canonicalEl);

      jsonLdEl = document.createElement("script");
      jsonLdEl.type = "application/ld+json";
      jsonLdEl.id = "service-jsonld";
      jsonLdEl.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: data.name,
        serviceType: data.name,
        description: data.metaDescription,
        url: canonical,
        image,
        provider: {
          "@type": "Organization",
          name: "PhotoStreets",
          url: SITE_URL,
          email: "hello@photostreets.com",
        },
        areaServed: "Worldwide",
      });
      document.head.appendChild(jsonLdEl);
    }

    return () => {
      document.title = previousTitle || DEFAULT_TITLE;
      canonicalEl?.remove();
      jsonLdEl?.remove();
    };
  }, [data, slug]);
}

const WHY_PHOTOSTREETS = [
  {
    title: "One team, in-house",
    desc: "Strategy, web, SEO, photography, social and ads are produced by the same PhotoStreets team — nothing is quietly outsourced.",
  },
  {
    title: "Approvals in one place",
    desc: "Briefs, shoots, drafts and final assets run through one client workspace, so you always see what is being made.",
  },
  {
    title: "Honest reporting",
    desc: "Plain-language reporting on what was produced, what it cost and what it returned — with the next steps spelled out.",
  },
  {
    title: "You own the work",
    desc: "Accounts, audiences and delivered assets stay yours. No lock-ins, no hostage data, ever.",
  },
];

export default function ServicePage() {
  const { slug } = useParams();
  const location = useLocation();
  const data = servicePages[slug] || null;
  const reduceMotion = useReducedMotion();
  useServiceSeo(data, slug);

  // Deep links (e.g. /services/seo-services/#offerings): scroll to the
  // section on mount and whenever the hash changes.
  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash, slug]);

  const fadeUp = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.68, 0.24, 1] } } };
  const stagger = { show: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.05 } } };
  const viewportOnce = { once: true, margin: "-80px" };

  if (!data) {
    return (
      <div className="sp-page">
        <MarketingHeader />
        <main className="sp-main">
          <section className="sp-section sp-notfound">
            <small>PhotoStreets Services</small>
            <h1>Service not found</h1>
            <p>The page you are looking for does not exist. Explore what we do instead:</p>
            <ul className="sp-notfound-links">
              {Object.values(servicePages).map((s) => (
                <li key={s.slug}><a href={`/services/${s.slug}/`}>{s.name}</a></li>
              ))}
            </ul>
            <a className="sp-btn sp-btn-primary" href="/">Back to homepage</a>
          </section>
        </main>
        <MarketingFooter />
      </div>
    );
  }

  const related = data.related.map((relSlug) => servicePages[relSlug]).filter(Boolean);

  return (
    <div className="sp-page" style={{ "--sp-accent": data.accent }}>
      <MarketingHeader />

      <main className="sp-main">
        {/* Hero */}
        <section className="sp-hero">
          <motion.div className="sp-hero-copy" variants={stagger} initial="hidden" animate="show">
            <motion.small variants={fadeUp}>{data.eyebrow}</motion.small>
            <motion.h1 variants={fadeUp}>
              {data.h1Lead} <em>{data.h1Accent}</em>
            </motion.h1>
            <motion.p variants={fadeUp}>{data.heroIntro}</motion.p>
            <motion.div className="sp-hero-actions" variants={fadeUp}>
              <a className="sp-btn sp-btn-primary" href="#enquiry">Start a project <span aria-hidden="true">↗</span></a>
              <a className="sp-btn sp-btn-ghost" href="/#work">Explore our work</a>
            </motion.div>
          </motion.div>
          <motion.figure
            className="sp-hero-media"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 0.68, 0.24, 1] }}
          >
            <img src={data.heroImage.src} alt={data.heroImage.alt} width="1200" height="900" fetchPriority="high" decoding="async" srcSet={cldSrcSet(data.heroImage.imgKey)} sizes="(max-width: 900px) 92vw, 46vw" />
          </motion.figure>
        </section>

        {/* Introduction */}
        <motion.section className="sp-section" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} id="overview" aria-labelledby="sp-intro-title">
          <small>Overview</small>
          <h2 id="sp-intro-title">{data.name} at PhotoStreets</h2>
          {data.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </motion.section>

        {/* Offerings */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="offerings" aria-labelledby="sp-offerings-title">
          <motion.small variants={fadeUp}>What we cover</motion.small>
          <motion.h2 id="sp-offerings-title" variants={fadeUp}>Everything the service includes</motion.h2>
          <div className="sp-card-grid">
            {data.offerings.map((offering, index) => (
              <motion.article className="sp-card" key={offering.title} variants={fadeUp}>
                <span className="sp-card-index" aria-hidden="true">0{index + 1}</span>
                <h3>{offering.title}</h3>
                <p>{offering.desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Benefits */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="benefits" aria-labelledby="sp-benefits-title">
          <motion.small variants={fadeUp}>Benefits</motion.small>
          <motion.h2 id="sp-benefits-title" variants={fadeUp}>Why it matters for your brand</motion.h2>
          <div className="sp-benefit-grid">
            {data.benefits.map((benefit) => (
              <motion.article className="sp-benefit" key={benefit.title} variants={fadeUp}>
                <span className="sp-check" aria-hidden="true">✓</span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Process */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="process" aria-labelledby="sp-process-title">
          <motion.small variants={fadeUp}>Our process</motion.small>
          <motion.h2 id="sp-process-title" variants={fadeUp}>How we work</motion.h2>
          <ol className="sp-steps">
            {data.process.map((step, index) => (
              <motion.li className="sp-step" key={step.title} variants={fadeUp}>
                <span className="sp-step-num" aria-hidden="true">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        {/* Why PhotoStreets */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="why-photostreets" aria-labelledby="sp-why-title">
          <motion.small variants={fadeUp}>Why PhotoStreets</motion.small>
          <motion.h2 id="sp-why-title" variants={fadeUp}>One team for your entire online presence</motion.h2>
          <div className="sp-card-grid sp-card-grid-2">
            {WHY_PHOTOSTREETS.map((point) => (
              <motion.article className="sp-card" key={point.title} variants={fadeUp}>
                <h3>{point.title}</h3>
                <p>{point.desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Portfolio */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="work" aria-labelledby="sp-work-title">
          <motion.small variants={fadeUp}>Selected work</motion.small>
          <motion.h2 id="sp-work-title" variants={fadeUp}>Relevant work from the studio</motion.h2>
          <div className="sp-work-grid">
            {data.portfolio.map((item) => (
              <motion.figure className="sp-work-card" key={item.title} variants={fadeUp}>
                <img src={item.image} alt={item.alt} width="900" height="675" loading="lazy" decoding="async" srcSet={cldSrcSet(item.imgKey)} sizes="(max-width: 640px) 92vw, (max-width: 1050px) 46vw, 400px" />
                <figcaption>
                  <small>{item.category}</small>
                  <strong>{item.title}</strong>
                </figcaption>
                <span className="sp-work-tag" aria-hidden="true">{item.tag}</span>
              </motion.figure>
            ))}
          </div>
        </motion.section>

        {/* FAQs */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="faqs" aria-labelledby="sp-faq-title">
          <motion.small variants={fadeUp}>FAQs</motion.small>
          <motion.h2 id="sp-faq-title" variants={fadeUp}>Questions, answered</motion.h2>
          <div className="sp-faqs">
            {data.faqs.map((faq) => (
              <motion.details className="sp-faq" key={faq.q} variants={fadeUp}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </motion.section>

        {/* Related services */}
        <motion.section className="sp-section" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} id="related" aria-labelledby="sp-related-title">
          <motion.small variants={fadeUp}>Keep exploring</motion.small>
          <motion.h2 id="sp-related-title" variants={fadeUp}>Related services</motion.h2>
          <div className="sp-related-grid">
            {related.map((rel) => (
              <motion.a className="sp-related-card" key={rel.slug} href={`/services/${rel.slug}/`} variants={fadeUp}>
                <small>{rel.eyebrow}</small>
                <h3>{rel.name}</h3>
                <span aria-hidden="true">Explore service →</span>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* Enquiry CTA */}
        <motion.section className="sp-cta" id="enquiry" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} aria-labelledby="sp-cta-title">
          <small>Start a project</small>
          <h2 id="sp-cta-title">Tell us where you want to <em>grow.</em></h2>
          <p>
            Share a few details about your goals and we will reply with honest next steps —
            the right services, a clear timeline and a transparent quote. No obligation.
          </p>
          <div className="sp-hero-actions">
            <a className="sp-btn sp-btn-primary" href="/#contact">Start your enquiry <span aria-hidden="true">↗</span></a>
            <a className="sp-btn sp-btn-ghost" href="mailto:hello@photostreets.com">hello@photostreets.com</a>
          </div>
        </motion.section>
      </main>

      <MarketingFooter />
    </div>
  );
}
