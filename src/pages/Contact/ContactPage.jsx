import { motion, useReducedMotion } from "framer-motion";
import MarketingHeader from "../../components/Marketing/MarketingHeader";
import MarketingFooter from "../../components/Marketing/MarketingFooter";
import EnquiryForm, { WHATSAPP_LINK } from "../../components/Enquiry/EnquiryForm";
import { usePageSeo } from "../../lib/seo";
import { SITE_URL } from "../Services/serviceData";
import "../Services/ServicePage.css";
import "./ContactPage.css";

const WHATSAPP_CHAT_URL = `${WHATSAPP_LINK}?text=${encodeURIComponent("Hi PhotoStreets! I'd like to enquire about your services for our brand.")}`;

export default function ContactPage() {
  const reduceMotion = useReducedMotion();

  usePageSeo({
    title: "Contact PhotoStreets | Digital Growth Agency",
    description:
      "Contact PhotoStreets by email or WhatsApp, open your client portal, or send a project enquiry — we reply within one business day.",
    canonical: `${SITE_URL}/contact/`,
  });

  const fadeUp = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.68, 0.24, 1] } } };
  const viewportOnce = { once: true, margin: "-60px" };

  return (
    <div className="sp-page">
      <MarketingHeader />
      <main className="sp-main">
        <section className="sp-hero sp-contact-hero">
          <motion.div className="sp-hero-copy" initial="hidden" whileInView="show" viewport={viewportOnce} variants={{ show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } } }}>
            <motion.small variants={fadeUp}>Contact</motion.small>
            <motion.h1 variants={fadeUp}>
              Let’s talk about your <em>next project.</em>
            </motion.h1>
            <motion.p variants={fadeUp}>
              Tell us what you are building — a website, a brand, better search rankings or your next
              campaign — and we will map the right approach. Enquiries open pre-filled in WhatsApp,
              ready to send.
            </motion.p>
          </motion.div>
        </section>

        <motion.section className="sp-section sp-contact-rows" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} aria-label="Ways to reach us">
          <a className="sp-contact-row" href="mailto:hello@photostreets.com">
            <span className="sp-contact-icon" aria-hidden="true">✉</span>
            <span><strong>Email us</strong><small>hello@photostreets.com</small></span>
            <span className="sp-contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="sp-contact-row" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">
            <span className="sp-contact-icon" aria-hidden="true">◉</span>
            <span><strong>Chat on WhatsApp</strong><small>Fastest way to reach us</small></span>
            <span className="sp-contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="sp-contact-row" href="/login">
            <span className="sp-contact-icon" aria-hidden="true">☎</span>
            <span><strong>Existing client?</strong><small>Open your client portal</small></span>
            <span className="sp-contact-arrow" aria-hidden="true">↗</span>
          </a>
          <div className="sp-contact-row sp-contact-row-static">
            <span className="sp-contact-icon" aria-hidden="true">◷</span>
            <span><strong>Replies within one business day</strong><small>Usually much faster</small></span>
          </div>
        </motion.section>

        <motion.section
          className="sp-contact-form-wrap"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          aria-label="Project enquiry form"
        >
          <div className="sp-contact-card">
            <EnquiryForm />
          </div>
          <p className="sp-contact-note">WEB DEVELOPMENT · SEO · BRAND MANAGEMENT · BRAND PHOTOGRAPHY · SOCIAL MEDIA · ADS</p>
        </motion.section>
      </main>
      <MarketingFooter />
    </div>
  );
}
