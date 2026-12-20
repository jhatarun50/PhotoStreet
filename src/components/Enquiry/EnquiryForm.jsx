import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./EnquiryForm.css";

export const WHATSAPP_NUMBER = "917488605560";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const SERVICE_OPTIONS = [
  "Web Development",
  "SEO",
  "Brand Management",
  "Brand Photography",
  "Social Media Management",
  "Ads & Performance",
  "Complete Growth Package",
];

const EMPTY_FORM = { name: "", company: "", email: "", projectType: "", details: "" };

export function buildWhatsAppMessage(form) {
  const lines = [
    "Hello PhotoStreets! I'd like to enquire about a project.",
    "",
    `*Name:* ${form.name.trim()}`,
  ];
  if (form.company.trim()) lines.push(`*Company / Brand:* ${form.company.trim()}`);
  lines.push(`*Email:* ${form.email.trim()}`);
  lines.push(`*I'm interested in:* ${form.projectType}`);
  lines.push("", "*Project details:*", form.details.trim(), "", "Looking forward to your reply. Thank you!");
  return lines.join("\n");
}

export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const reduceMotion = useReducedMotion();

  const fadeUp = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.68, 0.24, 1] } } };
  const stagger = { show: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.05 } } };

  const change = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const reset = () => {
    setSent(false);
    setForm(EMPTY_FORM);
  };

  const submitOnWhatsApp = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !/.+@.+\..+/.test(form.email.trim()) || !form.projectType || !form.details.trim()) {
      return;
    }
    const url = `${WHATSAPP_LINK}?text=${encodeURIComponent(buildWhatsAppMessage(form))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        className="enquiry-success"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <span className="enquiry-success-icon" aria-hidden="true">✓</span>
        <h3>Opening WhatsApp…</h3>
        <p>
          Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""} — your enquiry for <b>{form.projectType}</b> is
          ready in WhatsApp. Just press send there, and our team will get back to you within one business day.
        </p>
        <div className="enquiry-success-actions">
          <button type="button" className="enquiry-ghost-btn" onClick={reset}>Send another enquiry</button>
          <a className="enquiry-ghost-btn" href={`mailto:hello@photostreets.com?subject=${encodeURIComponent(`Enquiry: ${form.projectType}`)}`}>Email us instead ↗</a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form className="enquiry-form" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} onSubmit={submitOnWhatsApp}>
      <motion.div className="enquiry-form-head" variants={fadeUp}>
        <small>PROJECT ENQUIRY</small>
        <h3>Let’s plan your growth.</h3>
      </motion.div>

      <div className="enquiry-fields">
        <motion.div className="enquiry-field" variants={fadeUp}>
          <label htmlFor="enquiry-name">Your name *</label>
          <input id="enquiry-name" name="name" type="text" autoComplete="name" placeholder="Full name" value={form.name} onChange={change} required />
        </motion.div>
        <motion.div className="enquiry-field" variants={fadeUp}>
          <label htmlFor="enquiry-company">Company / brand</label>
          <input id="enquiry-company" name="company" type="text" autoComplete="organization" placeholder="Company or brand name" value={form.company} onChange={change} />
        </motion.div>
        <motion.div className="enquiry-field" variants={fadeUp}>
          <label htmlFor="enquiry-email">Email *</label>
          <input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={change} required />
        </motion.div>
        <motion.div className="enquiry-field" variants={fadeUp}>
          <label htmlFor="enquiry-service">I’m interested in *</label>
          <select id="enquiry-service" name="projectType" value={form.projectType} onChange={change} required>
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </motion.div>
        <motion.div className="enquiry-field enquiry-field-wide" variants={fadeUp}>
          <label htmlFor="enquiry-details">Project details *</label>
          <textarea id="enquiry-details" name="details" rows="5" placeholder="Tell us about your brand, your goals, and what success looks like…" value={form.details} onChange={change} required />
        </motion.div>
      </div>

      <motion.button type="submit" className="enquiry-submit" variants={fadeUp} whileTap={{ scale: 0.98 }}>
        Send enquiry on WhatsApp <span aria-hidden="true">↗</span>
      </motion.button>
      <motion.p className="enquiry-form-note" variants={fadeUp}>
        No spam, no obligation — your details open pre-filled in WhatsApp, ready to send.
      </motion.p>
    </motion.form>
  );
}
