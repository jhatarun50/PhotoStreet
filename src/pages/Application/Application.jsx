import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { AnimatePresence, animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import "./Application.css";

const services = [
  {
    id: "web",
    code: "WEB",
    title: "Web Development",
    eyebrow: "Build",
    desc: "Fast, conversion-ready websites and online stores, built to grow with your brand.",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1400&q=85",
    focal: "70% 35%",
    cta: "Explore web development",
    subServices: ["Business Websites", "E-commerce Stores", "Landing Pages", "Website Redesign", "CMS & Maintenance", "Speed & Performance"],
    theme: { accent: "#22d3ee", fill: "#06b6d4", deep: "#04222b", hi: "#bdf4ff", glow: "#0891b2", onFill: "#04141a" },
  },
  {
    id: "seo",
    code: "SEO",
    title: "SEO",
    eyebrow: "Get Found",
    desc: "Get found on Google and turn search into steady, compounding traffic and enquiries.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    focal: "65% 40%",
    cta: "Explore SEO",
    subServices: ["Technical SEO Audits", "Keyword Research", "On-Page SEO", "Local SEO", "Content Strategy", "Rank & Traffic Reporting"],
    theme: { accent: "#a3e635", fill: "#84cc16", deep: "#10200a", hi: "#eaffc2", glow: "#65a30d", onFill: "#0e1603" },
  },
  {
    id: "brand",
    code: "BRAND",
    title: "Brand Management",
    eyebrow: "Identity",
    desc: "A clear identity and consistent voice that make your brand easy to remember and trust.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85",
    focal: "60% 45%",
    cta: "Explore brand management",
    subServices: ["Brand Strategy", "Logo & Identity", "Brand Guidelines", "Naming & Messaging", "Rebranding", "Campaign Creatives"],
    theme: { accent: "#a78bfa", fill: "#8b5cf6", deep: "#160d33", hi: "#e6dcff", glow: "#7c3aed", onFill: "#ffffff" },
  },
  {
    id: "photo",
    code: "PHOTO",
    title: "Brand Photography",
    eyebrow: "Visuals",
    desc: "Scroll-stopping product, lifestyle and campaign photography for every channel.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=85",
    focal: "65% 40%",
    cta: "Explore brand photography",
    subServices: ["Product Photography", "Lifestyle Shoots", "Fashion & Model Shoots", "Corporate Photography", "Creative Direction", "Retouching & Delivery"],
    theme: { accent: "#fbbf24", fill: "#f59e0b", deep: "#2b1704", hi: "#ffe9b3", glow: "#d97706", onFill: "#1a0e02" },
  },
  {
    id: "social",
    code: "SOCIAL",
    title: "Social Media Management",
    eyebrow: "Engage",
    desc: "Always-on content and community management that keeps your audience engaged and growing.",
    image:
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1400&q=85",
    focal: "60% 40%",
    cta: "Explore social media",
    subServices: ["Content Calendars", "Reels & Short Video", "Post & Story Design", "Community Management", "Influencer Collabs", "Monthly Reporting"],
    theme: { accent: "#f472b6", fill: "#ec4899", deep: "#2e0a20", hi: "#ffd6ec", glow: "#db2777", onFill: "#ffffff" },
  },
  {
    id: "ads",
    code: "ADS",
    title: "Ads & Performance",
    eyebrow: "Convert",
    desc: "Targeted Meta and Google campaigns engineered for leads, sales and measurable ROI.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=85",
    focal: "60% 40%",
    cta: "Explore ads & performance",
    subServices: ["Meta (FB/IG) Ads", "Google Search Ads", "YouTube Ads", "Remarketing", "Offer & Funnel Strategy", "Analytics & ROAS Reporting"],
    theme: { accent: "#ff6a3d", fill: "#f04e23", deep: "#2a0d06", hi: "#ffd9cc", glow: "#ea4a1f", onFill: "#ffffff" },
  },
];

// Hero photo flip deck (brand photography frames, cycled on click)
const heroPhotos = [
  { src: services[3].image, alt: "Minimal watch photographed for a brand photography campaign" },
  { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85", alt: "Red sneaker photographed for an editorial brand campaign" },
  { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85", alt: "Lifestyle shopping photography for a fashion brand campaign" },
];

function renderHeroCard(photo, label, decorative = false) {
  return (
    <>
      <img src={photo.src} alt={decorative ? "" : photo.alt} draggable={false} />
      <div className="hero-feature-shade" />
      <span className="hero-feature-index">{label}</span>
      <div className="hero-feature-caption">
        <small>Brand photography</small>
        <strong>Made to be remembered.</strong>
        <span className="hero-feature-tags" aria-hidden="true"><span>Product</span><span>Lifestyle</span><span>Campaigns</span></span>
      </div>
    </>
  );
}

// One sheet of the stapled stack. progress 0 = flat on top of the stack,
// 1 = fully turned over about the diagonal axis through the top-left staple.
// Axis (1, -1, 0) (equivalent landing spot to (-1, 1, 0)) is chosen so the
// bottom-right corner lifts TOWARD the viewer first (verified in browser).
function HeroFlipPage({ photo, label, flipped, isTop, zIndex, liftPeak, reduceMotion, onAdvance }) {
  const progress = useMotionValue(0);

  useEffect(() => {
    const target = flipped ? 1 : 0;
    if (progress.get() === target) return undefined;
    const controls = animate(progress, target, {
      duration: reduceMotion ? 0.2 : 1.0,
      ease: [0.45, 0, 0.2, 1],
    });
    return () => controls.stop();
  }, [flipped, progress, reduceMotion]);

  const angle = useTransform(progress, [0, 1], [0, 180]);
  const lift = useTransform(progress, [0, 0.5, 1], [0, liftPeak, 0]);
  const transform = useMotionTemplate`translateZ(${lift}px) rotate3d(1, -1, 0, ${angle}deg)`;
  const opacity = useTransform(progress, [0, 0.75, 1], [1, 1, 0]);
  const edgeShade = useTransform(progress, [0, 0.5, 1], [0, 0.35, 0]);
  const shadowOpacity = useTransform(progress, [0, 0.5, 1], [0.15, 0.5, 0]);
  const boxShadow = useMotionTemplate`0 ${lift}px ${lift}px rgba(0,0,0,${shadowOpacity})`;

  return (
    <motion.div
      className="hero-flip-page"
      style={{
        zIndex,
        transformOrigin: "0% 0%",
        transformStyle: "preserve-3d",
        transform,
        opacity,
        pointerEvents: isTop ? "auto" : "none",
        cursor: isTop ? "pointer" : "default",
      }}
      onClick={isTop ? onAdvance : undefined}
      role={isTop ? "button" : undefined}
      tabIndex={isTop ? 0 : undefined}
      aria-label={isTop ? "Flip photo to show the next brand photography image" : undefined}
      aria-hidden={!isTop || undefined}
      title={isTop ? "Click to flip photo" : undefined}
      onKeyDown={isTop ? (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onAdvance(); } } : undefined}
    >
      {/* FRONT FACE: the photo */}
      <motion.div
        className="hero-feature-card"
        style={{ backfaceVisibility: "hidden", boxShadow }}
      >
        {renderHeroCard(photo, label, !isTop)}
        <motion.div className="hero-flip-shade" style={{ opacity: edgeShade }} />
      </motion.div>
      {/* BACK FACE: blank paper, pre-rotated 180° about the same axis so it reads upright after the flip */}
      <div
        className="hero-flip-back"
        aria-hidden="true"
        style={{ backfaceVisibility: "hidden", transform: "rotate3d(1, -1, 0, 180deg)" }}
      >
        <img src={photo.src} alt="" draggable={false} />
        <div className="hero-flip-sheen" />
      </div>
    </motion.div>
  );
}

// One scene page of the services stack: stapled-page flip (rotate3d about the
// top-left diagonal axis) with the cinematic grade layers inside the front face.
function ServiceScenePage({ service, flipped, isTop, zIndex, liftPeak, reduceMotion, pointerX, pointerY }) {
  const progress = useMotionValue(0);

  useEffect(() => {
    const target = flipped ? 1 : 0;
    if (progress.get() === target) return undefined;
    const controls = animate(progress, target, {
      duration: reduceMotion ? 0.2 : 1.0,
      ease: [0.45, 0, 0.2, 1],
    });
    return () => controls.stop();
  }, [flipped, progress, reduceMotion]);

  const angle = useTransform(progress, [0, 1], [0, 180]);
  const lift = useTransform(progress, [0, 0.5, 1], [0, liftPeak, 0]);
  const transform = useMotionTemplate`translateZ(${lift}px) rotate3d(1, -1, 0, ${angle}deg)`;
  const opacity = useTransform(progress, [0, 0.75, 1], [1, 1, 0]);
  const edgeShade = useTransform(progress, [0, 0.5, 1], [0, 0.35, 0]);
  const shadowOpacity = useTransform(progress, [0, 0.5, 1], [0.15, 0.5, 0]);
  const boxShadow = useMotionTemplate`0 ${lift}px ${lift}px rgba(0,0,0,${shadowOpacity})`;
  const imgXSpring = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const imgYSpring = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const imgX = useTransform(imgXSpring, [0, 1], [10, -10]);
  const imgY = useTransform(imgYSpring, [0, 1], [8, -8]);

  return (
    <motion.div
      className="svc-page"
      aria-hidden={!isTop || undefined}
      style={{
        zIndex,
        transformOrigin: "0% 0%",
        transformStyle: "preserve-3d",
        transform,
        opacity,
        pointerEvents: "none",
      }}
    >
      <motion.div className="svc-page-front" style={{ backfaceVisibility: "hidden", boxShadow }}>
        <motion.div
          className="svc-page-imgwrap"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{ x: imgX, y: imgY }}
        >
          <img src={service.image} alt={isTop ? `${service.title} visual` : ""} draggable={false} style={{ objectPosition: service.focal }} />
        </motion.div>
        <div className="svc-grade-color" />
        <div className="svc-grade-hi" />
        <div className="svc-light-leak" />
        <div className="svc-scrim" />
        <div className="svc-vignette" />
        <div className="svc-grain" />
        <div className="svc-letterbox svc-letterbox-top" />
        <div className="svc-letterbox svc-letterbox-bottom" />
        <motion.div className="svc-edge-shade" style={{ opacity: edgeShade }} />
      </motion.div>
      <div className="svc-page-back" aria-hidden="true" style={{ backfaceVisibility: "hidden", transform: "rotate3d(1, -1, 0, 180deg)" }}>
        <img src={service.image} alt="" draggable={false} style={{ objectPosition: service.focal }} />
        <div className="hero-flip-sheen" />
      </div>
    </motion.div>
  );
}

// Fictional sample wordmarks; each entry can be replaced by a logo asset later.
const brandMarqueeRows = [
  [
    { name: "AUREL STUDIO", style: "brand-type-wide", logo: null },
    { name: "Morrow & Muse", style: "brand-type-serif", logo: null },
    { name: "NOVA BOTANICS", style: "brand-type-condensed", logo: null },
    { name: "FORME", style: "brand-type-heavy", logo: null },
    { name: "OAT & OLIVE", style: "brand-type-serif", logo: null },
    { name: "NORTHLINE", style: "brand-type-spaced", logo: null },
    { name: "SORA SKIN", style: "brand-type-clean", logo: null },
    { name: "TERRA / TIDE", style: "brand-type-wide", logo: null },
  ],
  [
    { name: "VAYU ACTIVE", style: "brand-type-heavy", logo: null },
    { name: "Luma Home", style: "brand-type-serif", logo: null },
    { name: "SOLACE", style: "brand-type-spaced", logo: null },
    { name: "KINFIELD", style: "brand-type-condensed", logo: null },
    { name: "SOMA LIVING", style: "brand-type-clean", logo: null },
    { name: "ARDA", style: "brand-type-serif", logo: null },
    { name: "MIRRA", style: "brand-type-heavy", logo: null },
    { name: "AER & ALBA", style: "brand-type-wide", logo: null },
  ],
];

const workItems = [
  {
    category: "Brand Photography",
    title: "Product-first visuals",
    tag: "STUDIO",
    image: services[3].image,
    size: "tall",
  },
  {
    category: "Web Development",
    title: "Storefront that converts",
    tag: "WEBSITE",
    image: services[0].image,
    size: "wide",
  },
  {
    category: "SEO",
    title: "Search growth, measured",
    tag: "SEO",
    image: services[1].image,
    size: "standard",
  },
  {
    category: "Brand Management",
    title: "Identity & campaign system",
    tag: "BRANDING",
    image: services[2].image,
    size: "wide",
  },
  {
    category: "Social Media Management",
    title: "Always-on social content",
    tag: "SOCIAL",
    image: services[4].image,
    size: "tall",
  },
  {
    category: "Ads & Performance",
    title: "Launch campaign that sells",
    tag: "ADS",
    image: services[5].image,
    size: "wide",
  },
  {
    category: "Brand Photography",
    title: "Lifestyle product stories",
    tag: "LIFESTYLE",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Web Development",
    title: "Catalog & checkout-ready",
    tag: "E-COMMERCE",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Brand Photography",
    title: "Editorial product frames",
    tag: "EDITORIAL",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=88",
    size: "wide",
  },
];

const steps = [
  ["01", "Brief", "Products, references, goals and marketplace requirements."],
  ["02", "Plan", "Production scope, assignments, timeline and deliverables."],
  ["03", "Produce", "Creators and production teams execute the approved plan."],
  ["04", "Review", "Clients review selects, comments and revision requests."],
  ["05", "Approve", "Final assets are approved in the same workspace."],
  ["06", "Deliver", "Approved, organised and marketplace-ready assets are delivered."],
];

const platformItems = [
  ["PL", "Projects", "Briefs, timelines, milestones and status", "08"],
  ["PR", "Production", "Teams, assignments, shoots and deliverables", "12"],
  ["AP", "Approvals", "Reviews, comments and revision control", "04"],
  ["AS", "Assets", "Approved files, exports and final delivery", "26"],
];

const dashboardProjects = [
  {
    project: "Summer Collection / 2026",
    status: "IN PRODUCTION",
    projects: "12",
    approvals: "04",
    assets: "26",
    progress: 68,
    activeStage: "Review",
    activity: [
      ["New product images uploaded", "2m ago"],
      ["Approval requested", "18m ago"],
      ["Production update added", "1h ago"],
    ],
  },
  {
    project: "Monsoon Essentials / 2026",
    status: "CLIENT REVIEW",
    projects: "09",
    approvals: "07",
    assets: "34",
    progress: 82,
    activeStage: "Approve",
    activity: [
      ["Client approved hero set", "1m ago"],
      ["Revision note added", "12m ago"],
      ["18 assets exported", "42m ago"],
    ],
  },
  {
    project: "New Brand Launch / Q4",
    status: "PLANNING",
    projects: "06",
    approvals: "02",
    assets: "14",
    progress: 41,
    activeStage: "Plan",
    activity: [
      ["Creative brief updated", "4m ago"],
      ["Moodboard attached", "23m ago"],
      ["Production team assigned", "1h ago"],
    ],
  },
];

const aiFeatures = [
  {
    key: "moodboard",
    title: "Moodboard Intelligence",
    desc: "Turn a visual direction into a structured production moodboard and reference system.",
    stat: "Visual direction",
  },
  {
    key: "scenes",
    title: "Scene & Prop Suggestions",
    desc: "Generate production-ready scene ideas, props and visual variations from a product brief.",
    stat: "Creative assist",
  },
  {
    key: "brief",
    title: "Brief Assistant",
    desc: "Convert scattered product requirements into a clean, production-ready creative brief.",
    stat: "Brief → plan",
  },
  {
    key: "insights",
    title: "E-commerce Insights",
    desc: "Surface listing gaps, content opportunities and marketplace-ready asset requirements.",
    stat: "Commerce intelligence",
  },
];

const reviews = [
  {
    quote:
      "The biggest difference is visibility. Everyone knows what is being produced, what needs review and what is ready to deliver.",
    name: "Client workspace preview",
    role: "Sample testimonial · replace with verified client quote",
  },
  {
    quote:
      "PhotoStreets brings the production conversation, approvals and final assets into one place instead of spreading them across tools.",
    name: "Production team preview",
    role: "Sample testimonial · replace with verified client quote",
  },
  {
    quote:
      "The workflow is simple: brief, produce, review, approve and deliver. The team always knows the next action.",
    name: "Brand operations preview",
    role: "Sample testimonial · replace with verified client quote",
  },
];

const paymentMethods = [
  ["upi", "UPI", "Google Pay, PhonePe, Paytm & other UPI apps", "UP"],
  ["netbanking", "Net Banking", "Pay directly through your bank account", "NB"],
  ["card", "Debit / Credit Card", "Visa, Mastercard, RuPay & supported cards", "CARD"],
  ["wallet", "Wallet", "Supported digital wallets", "WALLET"],
];

function Application() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("platform");
  const [service, setService] = useState(0);
  const [svcCounter, setSvcCounter] = useState(0);
  const [svcManual, setSvcManual] = useState(false);
  const [svcHoverPaused, setSvcHoverPaused] = useState(false);
  const [svcDocHidden, setSvcDocHidden] = useState(false);
  const [step, setStep] = useState(2);
  const [aiFeature, setAiFeature] = useState(0);
  const [dashboardIndex, setDashboardIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [workFilter, setWorkFilter] = useState("All");
  const [workModal, setWorkModal] = useState(null);
  const [modal, setModal] = useState(false);
  const [sent, setSent] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);
  const [heroCounter, setHeroCounter] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [infoModal, setInfoModal] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    website: "",
    projectType: "",
    budget: "",
    timeline: "",
    details: "",
    numberOfProducts: "",
    currentMarketplace: "",
    preferredConsultationDate: "",
    preferredConsultationTime: "",
    paymentMethod: "upi",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["work", "platform", "workflow", "ai", "contact"];
    const onScroll = () => {
      const position = window.scrollY + 220;
      let current = "work";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && position >= el.offsetTop) current = id;
      });
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReviewIndex((current) => (current + 1) % reviews.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAiFeature((current) => (current + 1) % aiFeatures.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDashboardIndex((current) => (current + 1) % dashboardProjects.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const openInfoModal = (type) => setInfoModal(type);
  const closeInfoModal = () => setInfoModal(null);

  const generateAi = () => {
    const prompt = aiPrompt.trim();
    const feature = aiFeatures[aiFeature];
    setAiGenerating(true);

    window.setTimeout(() => {
      const fallback = {
        moodboard: {
          title: "Visual direction board",
          summary: `A refined ${prompt || "premium product campaign"} direction built for PhotoStreets production.`,
          items: ["Soft directional key light", "Neutral architectural backdrop", "Hero + detail + lifestyle frames", "Lime-accent editorial references"],
          visual: 0,
        },
        scenes: {
          title: "Scene & prop plan",
          summary: `Production-ready scene ideas for ${prompt || "your product"}, balanced between brand feel and e-commerce clarity.`,
          items: ["Clean hero pedestal", "Warm lifestyle corner", "Texture / material detail", "Marketplace-safe alternate frame"],
          visual: 2,
        },
        brief: {
          title: "Production-ready brief",
          summary: `Creative brief generated from ${prompt || "the current product requirements"}.`,
          items: ["Objective: improve product presentation", "Primary output: PDP + campaign assets", "Tone: premium, clean and conversion-led", "Workflow: brief → produce → review → deliver"],
          visual: 3,
        },
        insights: {
          title: "E-commerce content audit",
          summary: `A quick content-gap scan for ${prompt || "the selected product range"}.`,
          items: ["Hero image coverage", "Lifestyle context", "Detail / feature proof", "Marketplace-ready export set"],
          visual: 4,
        },
      };

      setAiResult({ ...fallback[feature.key], prompt: prompt || "PhotoStreets production request" });
      setAiGenerating(false);
    }, 750);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Shared, minimal scroll-reveal motion (disabled movement for reduced-motion users)
  const reduceMotion = useReducedMotion();
  const fadeUp = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.68, 0.24, 1] } } };
  const stagger = { show: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.05 } } };
  const viewportOnce = { once: true, margin: "-80px" };

  // Hero stapled-page stack: pages [counter-3 ... counter+1] stay mounted;
  // clicking advances the counter immediately, each flipped page animates
  // its own progress 0 -> 1 about the diagonal top-left axis.
  const heroPreloads = useRef({});
  useEffect(() => {
    heroPhotos.forEach((photo, index) => {
      const img = new Image();
      img.src = photo.src;
      heroPreloads.current[index] = img;
    });
  }, []);
  const heroCount = heroPhotos.length;
  const heroIsSmall = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;
  const heroLiftPeak = reduceMotion ? 0 : heroIsSmall ? 50 : 90;
  const advanceHeroPhoto = () => setHeroCounter((current) => current + 1);

  // WhatsApp float: CSS-only carpet roll on hover/focus (see .whatsapp-fab styles).
  const heroPageIds = [];
  for (let id = heroCounter - 3; id <= heroCounter + 1; id++) if (id >= 0) heroPageIds.push(id);

  const submitEnquiry = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.projectType || !form.details.trim()) {
      alert("Please complete your name, email, phone, the service you need, and a few project details.");
      return;
    }
    if (!/.+@.+\..+/.test(form.email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }
    setEnquirySent(true);
  };

  const resetEnquiry = () => {
    setEnquirySent(false);
    setForm((previous) => ({ ...previous, name: "", company: "", email: "", phone: "", website: "", projectType: "", budget: "", timeline: "", details: "" }));
  };

  const change = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const openProjectModal = () => setModal(true);
  const closeProjectModal = () => setModal(false);

  const continueToConsultancy = () => {
    setModal(false);
    window.setTimeout(() => scrollToSection("contact"), 100);
  };

  const selectPayment = (method) => {
    setPaymentMethod(method);
    setForm((previous) => ({ ...previous, paymentMethod: method }));
  };

  const loadRazorpay = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const existingScript = document.querySelector(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );

      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(true), { once: true });
        existingScript.addEventListener("error", () => resolve(false), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const startConsultationPayment = async () => {
    const API_BASE =
      import.meta.env.VITE_API_URL || "http://localhost:5000/api";

    setPaymentLoading(true);
    setPaymentError("");

    try {
      const razorpayLoaded = await loadRazorpay();

      if (!razorpayLoaded) {
        throw new Error(
          "Unable to load the secure Razorpay checkout. Please try again."
        );
      }

      const requirement = [
        form.details.trim(),
        form.budget ? `Budget: ${form.budget}` : "",
        form.timeline ? `Timeline: ${form.timeline}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const notes = [
        `Payment method preference: ${paymentMethod}`,
        form.budget ? `Estimated budget: ${form.budget}` : "",
        form.timeline ? `Required timeline: ${form.timeline}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const orderResponse = await fetch(
        `${API_BASE}/consultations/book`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            businessName: form.company.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            websiteOrInstagram: form.website.trim(),
            productCategory: form.projectType,
            numberOfProducts: Number(form.numberOfProducts),
            currentMarketplace: form.currentMarketplace.trim(),
            requirement,
            preferredConsultationDate:
              form.preferredConsultationDate || undefined,
            preferredConsultationTime:
              form.preferredConsultationTime || undefined,
            notes,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(
          orderData.message ||
            "Unable to create your consultation payment."
        );
      }

      const result = orderData.data || {};
      const payment = result.payment || {};

      // Idempotent success: if this consultation was already paid,
      // do not create/open another Razorpay order.
      if (payment.paid || payment.required === false) {
        setSent(true);
        setPaymentError("");
        return;
      }

      const orderId = payment.orderId;
      const keyId = payment.keyId;

      if (!orderId || !keyId) {
        throw new Error(
          "Payment order was not created correctly. Please try again."
        );
      }

      const options = {
        key: keyId,
        amount: payment.amount || 50000,
        currency: payment.currency || "INR",
        name: "PhotoStreets",
        description: "₹500 E-commerce Consultation",
        order_id: orderId,
        prefill: {
          name: form.name.trim(),
          email: form.email.trim(),
          contact: form.phone.trim(),
        },
        notes: {
          leadId: result.lead?._id || "",
          consultationId: result.consultation?._id || "",
          paymentId: payment.paymentId || "",
          projectType: form.projectType,
        },
        theme: {
          color: "#F4C400",
        },
        modal: {
          ondismiss: () => {
            setPaymentLoading(false);
            setPaymentError(
              "Payment window closed. Your consultation request is still saved and the ₹500 payment is pending."
            );
          },
        },
        handler: async (response) => {
          try {
            const verifyResponse = await fetch(
              `${API_BASE}/consultations/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  razorpay_payment_id:
                    response.razorpay_payment_id,
                  razorpay_order_id:
                    response.razorpay_order_id,
                  razorpay_signature:
                    response.razorpay_signature,
                }),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message ||
                  "Payment verification failed. Please contact PhotoStreets support."
              );
            }

            setSent(true);
            setPaymentError("");
          } catch (error) {
            setPaymentError(
              error.message ||
                "Payment was received but verification could not be completed."
            );
          } finally {
            setPaymentLoading(false);
          }
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        setPaymentLoading(false);
        setPaymentError(
          response?.error?.description ||
            "Payment failed. Your consultation request remains saved."
        );
      });

      razorpay.open();
    } catch (error) {
      setPaymentLoading(false);
      setPaymentError(
        error.message || "Something went wrong. Please try again."
      );
    }
  };


  const submit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.company.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.details.trim() ||
      !form.projectType ||
      !form.numberOfProducts ||
      Number(form.numberOfProducts) < 1
    ) {
      alert("Please complete all required fields before continuing.");
      return;
    }

    startConsultationPayment();
  };

  const resetApplication = () => {
    setSent(false);
    setForm({
      name: "",
      company: "",
      email: "",
      phone: "",
      website: "",
      projectType: "",
      budget: "",
      timeline: "",
      details: "",
      numberOfProducts: "",
      currentMarketplace: "",
      preferredConsultationDate: "",
      preferredConsultationTime: "",
      paymentMethod: "upi",
    });
    setPaymentMethod("upi");
    setPaymentError("");
    setPaymentLoading(false);
  };

  const filters = ["All", ...Array.from(new Set(workItems.map((item) => item.category)))];
  const visibleWork = workFilter === "All" ? workItems : workItems.filter((item) => item.category === workFilter);
  const activeServiceIndex = svcCounter % services.length;
  const selectedService = services[activeServiceIndex];
  const selectService = (nextIndex) => {
    const n = services.length;
    const target = ((nextIndex % n) + n) % n;
    setSvcManual(true);
    setSvcCounter((current) => {
      const delta = (target - (current % n) + n) % n;
      return delta === 0 ? current : current + delta;
    });
  };
  const chooseServiceTab = (nextIndex) => {
    const n = services.length;
    const next = ((nextIndex % n) + n) % n;
    selectService(next);
    document.getElementById(`service-tab-${next}`)?.focus();
  };
  const svcAutoPaused = svcHoverPaused || svcDocHidden;
  const svcAutoRunning = !svcManual && !svcAutoPaused && !reduceMotion;
  useEffect(() => {
    if (!svcAutoRunning) return undefined;
    const t = setTimeout(() => setSvcCounter((current) => current + 1), 7000);
    return () => clearTimeout(t);
  }, [svcCounter, svcAutoRunning]);
  useEffect(() => {
    const onVisibility = () => setSvcDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  // Services stage pointer spotlight + parallax (MotionValues, no re-renders)
  const svcSpotX = useMotionValue(0);
  const svcSpotY = useMotionValue(0);
  const svcPointerX = useMotionValue(0.5);
  const svcPointerY = useMotionValue(0.5);
  const svcSpotlight = useMotionTemplate`radial-gradient(420px circle at ${svcSpotX}px ${svcSpotY}px, color-mix(in oklab, var(--hi) 28%, transparent), transparent 60%)`;
  const svcTextXSpring = useSpring(svcPointerX, { stiffness: 120, damping: 20 });
  const svcTextYSpring = useSpring(svcPointerY, { stiffness: 120, damping: 20 });
  const svcTextX = useTransform(svcTextXSpring, [0, 1], [-4, 4]);
  const svcTextY = useTransform(svcTextYSpring, [0, 1], [-3, 3]);
  const handleSvcPointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const r = event.currentTarget.getBoundingClientRect();
    svcSpotX.set(event.clientX - r.left);
    svcSpotY.set(event.clientY - r.top);
    svcPointerX.set((event.clientX - r.left) / r.width);
    svcPointerY.set((event.clientY - r.top) / r.height);
  };
  const svcVars = {
    "--accent": selectedService.theme.accent,
    "--fill": selectedService.theme.fill,
    "--deep": selectedService.theme.deep,
    "--hi": selectedService.theme.hi,
    "--glow": selectedService.theme.glow,
    "--on-fill": selectedService.theme.onFill,
  };
  const svcLiftPeak = reduceMotion ? 0 : 90;
  const svcPageIds = [];
  for (let id = svcCounter - 3; id <= svcCounter + 1; id++) if (id >= 0) svcPageIds.push(id);
  const svcTextInit = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 };
  const svcTextShow = (delay) => ({ opacity: 1, y: 0, transition: { duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] } });

  return (
    <div className="application-page">
      <motion.nav className={scrolled ? "scrolled" : ""} aria-label="Main navigation" initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <a className="nav-wordmark" href="#top" onClick={(event) => { event.preventDefault(); scrollToSection("top"); }}>Photo<span>Street</span></a>
        <div className="nav-links">
          <a href="#top" onClick={(event) => { event.preventDefault(); scrollToSection("top"); }}>Home</a>
          <div className="nav-service-menu">
            <a href="#services" aria-haspopup="true">Our Services <span className="nav-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></span></a>
            <div className="service-menu-panel">
              <div className="service-menu-groups">
                <div className="service-menu-group"><a href="#services" onClick={() => scrollToSection("services")}><strong>Web Development</strong><span className="service-row-chevron" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></span></a><div className="service-submenu"><a href="#services" onClick={() => scrollToSection("services")}>Business websites</a><a href="#services" onClick={() => scrollToSection("services")}>E-commerce stores</a><a href="#services" onClick={() => scrollToSection("services")}>Landing pages</a></div></div>
                <div className="service-menu-group"><a href="#services" onClick={() => scrollToSection("services")}><strong>SEO</strong><span className="service-row-chevron" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></span></a><div className="service-submenu"><a href="#services" onClick={() => scrollToSection("services")}>Technical audits</a><a href="#services" onClick={() => scrollToSection("services")}>On-page SEO</a><a href="#services" onClick={() => scrollToSection("services")}>Local SEO</a></div></div>
                <div className="service-menu-group"><a href="#services" onClick={() => scrollToSection("services")}><strong>Brand Management</strong><span className="service-row-chevron" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></span></a><div className="service-submenu"><a href="#services" onClick={() => scrollToSection("services")}>Logo &amp; identity</a><a href="#services" onClick={() => scrollToSection("services")}>Brand guidelines</a><a href="#services" onClick={() => scrollToSection("services")}>Rebranding</a></div></div>
                <div className="service-menu-group"><a href="#services" onClick={() => scrollToSection("services")}><strong>Photography &amp; Social</strong><span className="service-row-chevron" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></span></a><div className="service-submenu"><a href="#services" onClick={() => scrollToSection("services")}>Brand photography</a><a href="#services" onClick={() => scrollToSection("services")}>Social media management</a><a href="#services" onClick={() => scrollToSection("services")}>Reels &amp; short video</a></div></div>
              </div>
            </div>
          </div>
          <a href="#work" onClick={(event) => { event.preventDefault(); scrollToSection("work"); }}>Case studies</a>
          <a href="#work" onClick={(event) => { event.preventDefault(); scrollToSection("work"); }}>Our work</a>
        </div>
        <a className="nav-contact" href="#contact" onClick={(event) => { event.preventDefault(); scrollToSection("contact"); }}>Contact <span aria-hidden="true">↗</span></a>
      </motion.nav>

      <section className="hero" id="top">
        <div className="hero-backdrop" aria-hidden="true">
          <span className="hero-glow hero-glow-a" />
          <span className="hero-glow hero-glow-b" />
          <span className="hero-grid" />
          <span className="hero-grain" />
          <span className="hero-word">PhotoStreet</span>
        </div>

        <div className="hero-copy">
          <h1>
            <span className="hero-line"><span className="hero-line-inner">We build brands,</span></span>
            <span className="hero-line"><span className="hero-line-inner">websites &amp; ads</span></span>
            <span className="hero-line"><span className="hero-line-inner"><em>that sell more.</em></span></span>
          </h1>
          <p className="hero-lede">
            Websites, SEO, branding, photography, social media and ads —
            one team to plan, build and grow your brand online.
          </p>
          <div className="hero-actions">
            <button className="primary hero-btn-primary" type="button" onClick={openProjectModal}>Book a call <span className="hero-btn-arrow" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg></span></button>
            <button className="secondary hero-btn-secondary" type="button" onClick={() => scrollToSection("work")}>Explore our work <span className="hero-btn-arrow" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg></span></button>
          </div>
        </div>

        <div className="hero-visual" aria-label="Featured product campaign">
          <div className="hero-card-stack">
            {heroPageIds.map((id) => {
              const photoIndex = ((id % heroCount) + heroCount) % heroCount;
              return (
                <HeroFlipPage
                  key={id}
                  photo={heroPhotos[photoIndex]}
                  label={`0${photoIndex + 1} / PHOTOSTREET STUDIO`}
                  flipped={id < heroCounter}
                  isTop={id === heroCounter}
                  zIndex={id < heroCounter ? 20 + id : id === heroCounter ? 10 : 5}
                  liftPeak={heroLiftPeak}
                  reduceMotion={reduceMotion}
                  onAdvance={advanceHeroPhoto}
                />
              );
            })}
          </div>
        </div>

        <button className="hero-scroll-cue" type="button" onClick={() => scrollToSection("services")} aria-label="Scroll to services">
          <span>Scroll</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </button>
      </section>

      <motion.section className="brand-marquee" aria-label="Brand wordmark showcase" variants={stagger} initial="hidden" animate="show">
        <motion.div className="brand-marquee-window" variants={fadeUp} aria-hidden="true">
          {brandMarqueeRows.map((brands, rowIndex) => {
            const repeatedBrands = [...brands, ...brands];
            const trackDirection = rowIndex === 0 ? "brand-marquee-left" : "brand-marquee-right";
            return (
              <div className={"brand-marquee-track " + trackDirection} key={rowIndex}>
                {repeatedBrands.map((brand, index) => (
                  <div className={"brand-wordmark " + brand.style} key={brand.name + "-" + index}>
                    {brand.logo ? <img src={brand.logo} alt="" /> : <span>{brand.name}</span>}
                  </div>
                ))}
              </div>
            );
          })}
        </motion.div>
      </motion.section>

      <motion.section
        className="services-editorial-section"
        id="services"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        style={svcVars}
        data-paused={svcAutoPaused || undefined}
        onMouseEnter={() => setSvcHoverPaused(true)}
        onMouseLeave={() => setSvcHoverPaused(false)}
        onFocusCapture={() => setSvcHoverPaused(true)}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSvcHoverPaused(false); }}
      >
        <motion.div className="services-editorial-heading" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <motion.div variants={fadeUp}><small>ALL OUR SERVICES</small><h2>Everything your brand<br />needs to <em>grow online.</em></h2></motion.div>
          <motion.p variants={fadeUp}>Websites, SEO, brand management, photography, social media and ads — one partner for strategy, creation and measured growth.</motion.p>
        </motion.div>
        <motion.div className="services-editorial-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <div className="services-editorial-list" role="tablist" aria-label="Our services" aria-orientation="vertical">
            {services.map((item, index) => (
              <motion.button whileHover={{ x: 6 }} whileTap={{ scale: 0.98 }} id={`service-tab-${index}`} className={index === activeServiceIndex ? "service-editorial-tab active" : "service-editorial-tab"} type="button" role="tab" aria-selected={index === activeServiceIndex} aria-controls="service-editorial-panel" tabIndex={index === activeServiceIndex ? 0 : -1} key={item.code} style={{ "--svc-accent": item.theme.accent }} onClick={() => selectService(index)} onKeyDown={(event) => {
                if (event.key === "ArrowDown") { event.preventDefault(); chooseServiceTab(index + 1); }
                if (event.key === "ArrowUp") { event.preventDefault(); chooseServiceTab(index - 1); }
                if (event.key === "Home") { event.preventDefault(); chooseServiceTab(0); }
                if (event.key === "End") { event.preventDefault(); chooseServiceTab(services.length - 1); }
              }}>
                <span className="service-tab-number">0{index + 1}</span><span className="service-tab-title">{item.title}</span><span className="service-tab-arrow" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
                {index === activeServiceIndex && (
                  <>
                    <motion.span layoutId="svc-indicator" className="service-tab-indicator" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                    {svcAutoRunning && (
                      <span className="service-tab-progress-track" aria-hidden="true">
                        <span key={`${svcCounter}-${svcManual}`} className="service-tab-progress" />
                      </span>
                    )}
                  </>
                )}
              </motion.button>
            ))}
          </div>
          <div className="service-stage" id="service-editorial-panel" role="tabpanel" aria-labelledby={`service-tab-${activeServiceIndex}`} tabIndex={0} onPointerMove={handleSvcPointerMove}>
            {svcPageIds.map((id) => {
              const sceneIndex = ((id % services.length) + services.length) % services.length;
              return (
                <ServiceScenePage
                  key={id}
                  service={services[sceneIndex]}
                  flipped={id < svcCounter}
                  isTop={id === svcCounter}
                  zIndex={id < svcCounter ? 20 + id : id === svcCounter ? 10 : 5}
                  liftPeak={svcLiftPeak}
                  reduceMotion={reduceMotion}
                  pointerX={svcPointerX}
                  pointerY={svcPointerY}
                />
              );
            })}
            <div className="svc-spotlight" style={{ background: svcSpotlight }} aria-hidden="true" />
            <div key={svcCounter} className="svc-streak" aria-hidden="true" />
            <motion.div className="svc-text-zone" style={{ x: svcTextX, y: svcTextY }}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={selectedService.id}
                  className="svc-text-block"
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <motion.small className="svc-eyebrow" initial={svcTextInit} animate={svcTextShow(0.25)}>{selectedService.eyebrow}</motion.small>
                  <h3 className="svc-title"><span className="svc-title-mask"><motion.span className="svc-title-line" initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: reduceMotion ? 0.2 : 0.6, delay: reduceMotion ? 0 : 0.31, ease: [0.22, 1, 0.36, 1] }}>{selectedService.title}</motion.span></span></h3>
                  <motion.p className="svc-blurb" initial={svcTextInit} animate={svcTextShow(0.37)}>{selectedService.desc}</motion.p>
                  <motion.ul className="svc-chips" initial={svcTextInit} animate={svcTextShow(0.43)} aria-label={`${selectedService.title} includes`}>
                    {selectedService.subServices.map((sub) => <li key={sub}><span className="svc-chip">{sub}</span></li>)}
                  </motion.ul>
                  <motion.div initial={svcTextInit} animate={svcTextShow(0.7)}>
                    <button type="button" className="svc-cta" onClick={() => { setWorkFilter(selectedService.title); scrollToSection("work"); }}>
                      {selectedService.cta}
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="svc-scene-bars" role="tablist" aria-label="Service scenes">
              {services.map((scene, sceneIndex) => (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  className={sceneIndex === activeServiceIndex ? "svc-scene-bar active" : "svc-scene-bar"}
                  aria-selected={sceneIndex === activeServiceIndex}
                  aria-label={`Show service ${sceneIndex + 1} of 6: ${scene.title}`}
                  onClick={() => selectService(sceneIndex)}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section className="image-marquee" aria-label="Selected product and campaign photography" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <motion.div className="image-marquee-heading" variants={fadeUp}><div><small>MADE TO BE SEEN</small><h2>A few frames from <em>the studio.</em></h2></div></motion.div>
        <motion.div className="image-marquee-window" variants={fadeUp} aria-hidden="true">
          {[0, 1].map((row) => <div className={`image-marquee-track image-marquee-track-${row + 1}`} key={row}>
            {[...workItems, ...workItems].map((item, index) => <motion.div className="image-marquee-item" key={`${row}-${item.title}-${index}`} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}><img src={item.image} alt="" loading="lazy" /></motion.div>)}
          </div>)}
        </motion.div>
      </motion.section>

      <motion.section className="work-section" id="work" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <motion.div className="section-heading work-heading" variants={fadeUp}>
          <motion.div variants={fadeUp}>
            <small>SELECTED WORK</small>
            <h2>Work that helps brands <em>grow.</em></h2>
          </motion.div>
          <motion.p variants={fadeUp}>Websites, identities, photography, social content and campaigns — filter by service to explore what we make.</motion.p>
        </motion.div>

        <motion.div className="work-filters" variants={fadeUp} role="tablist" aria-label="Work categories">
          {filters.map((filter) => (
            <motion.button key={filter} whileTap={{ scale: 0.96 }} type="button" className={workFilter === filter ? "active" : ""} onClick={() => setWorkFilter(filter)}>{filter}</motion.button>
          ))}
        </motion.div>

        <motion.div className="work-grid" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
          {visibleWork.map((item) => (
            <motion.button type="button" className={`work-card ${item.size}`} key={item.title} variants={fadeUp} whileHover={{ y: -6 }} whileTap={{ scale: 0.985 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} onClick={() => setWorkModal(item)}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="work-overlay" />
              <span className="work-tag">{item.tag}</span>
              <span className="work-copy"><small>{item.category}</small><b>{item.title}</b><em>View work ↗</em></span>
            </motion.button>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="enquiry-section" id="contact" aria-label="Contact and project enquiry" variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <span className="enquiry-orb enquiry-orb-a" aria-hidden="true" />
        <span className="enquiry-orb enquiry-orb-b" aria-hidden="true" />
        <div className="enquiry-wrap">
          <motion.div className="enquiry-copy" variants={fadeUp}>
            <motion.small variants={fadeUp}>START A PROJECT</motion.small>
            <motion.h2 variants={fadeUp}>Tell us where you<br />want to <em>grow.</em></motion.h2>
            <motion.p variants={fadeUp}>Share a few details about your goals and we’ll reply with honest next steps — the right services, a clear timeline and a transparent quote. No obligation.</motion.p>
            <div className="enquiry-contact-rows">
              <motion.a className="enquiry-contact-row" variants={fadeUp} href="mailto:hello@photostreets.com">
                <span className="enquiry-contact-icon" aria-hidden="true">✉</span>
                <span><strong>Email us</strong><small>hello@photostreets.com</small></span>
                <span className="enquiry-contact-arrow" aria-hidden="true">↗</span>
              </motion.a>
              <motion.a className="enquiry-contact-row" variants={fadeUp} href="/login">
                <span className="enquiry-contact-icon" aria-hidden="true">☎</span>
                <span><strong>Existing client?</strong><small>Open your client portal</small></span>
                <span className="enquiry-contact-arrow" aria-hidden="true">↗</span>
              </motion.a>
              <motion.div className="enquiry-contact-row" variants={fadeUp}>
                <span className="enquiry-contact-icon" aria-hidden="true">◷</span>
                <span><strong>Replies within one business day</strong><small>Usually much faster</small></span>
              </motion.div>
            </div>
            <motion.p className="enquiry-note" variants={fadeUp}>WEB DEVELOPMENT · SEO · BRAND MANAGEMENT · BRAND PHOTOGRAPHY · SOCIAL MEDIA · ADS</motion.p>
          </motion.div>

          <motion.div className="enquiry-card" variants={fadeUp} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 240, damping: 24 }}>
            {enquirySent ? (
              <motion.div className="enquiry-success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: "easeOut" }}>
                <span className="enquiry-success-icon" aria-hidden="true">✓</span>
                <h3>Enquiry received</h3>
                <p>Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""} — we’ve noted your interest in <b>{form.projectType}</b>. Our team will get back to you within one business day.</p>
                <div className="enquiry-success-actions">
                  <button type="button" className="enquiry-ghost-btn" onClick={resetEnquiry}>Send another enquiry</button>
                  <a className="enquiry-ghost-btn" href="mailto:hello@photostreets.com">Email us instead ↗</a>
                </div>
              </motion.div>
            ) : (
              <motion.form className="enquiry-form" variants={stagger} onSubmit={submitEnquiry}>
                <motion.div className="enquiry-form-head" variants={fadeUp}>
                  <small>PROJECT ENQUIRY</small>
                  <h3>Let’s plan your growth.</h3>
                </motion.div>
                <div className="enquiry-fields">
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-name">Your name *</label>
                    <input id="enquiry-name" name="name" type="text" placeholder="Full name" value={form.name} onChange={change} required />
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-company">Company / brand</label>
                    <input id="enquiry-company" name="company" type="text" placeholder="Company or brand name" value={form.company} onChange={change} />
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-email">Email *</label>
                    <input id="enquiry-email" name="email" type="email" placeholder="you@company.com" value={form.email} onChange={change} required />
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-phone">Phone / WhatsApp *</label>
                    <input id="enquiry-phone" name="phone" type="tel" placeholder="+91 …" value={form.phone} onChange={change} required />
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-service">I’m interested in *</label>
                    <select id="enquiry-service" name="projectType" value={form.projectType} onChange={change} required>
                      <option value="">Select a service</option>
                      {services.map((item) => <option key={item.code} value={item.title}>{item.title}</option>)}
                      <option value="Complete Growth Package">Complete Growth Package</option>
                    </select>
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-budget">Monthly budget</label>
                    <select id="enquiry-budget" name="budget" value={form.budget} onChange={change}>
                      <option value="">Select a range (optional)</option>
                      <option>Under ₹25,000</option>
                      <option>₹25,000 – ₹75,000</option>
                      <option>₹75,000 – ₹2,00,000</option>
                      <option>₹2,00,000+</option>
                      <option>Not sure yet</option>
                    </select>
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-timeline">Timeline</label>
                    <select id="enquiry-timeline" name="timeline" value={form.timeline} onChange={change}>
                      <option value="">Select a timeline (optional)</option>
                      <option>As soon as possible</option>
                      <option>Within 1 month</option>
                      <option>1 – 3 months</option>
                      <option>Just exploring</option>
                    </select>
                  </motion.div>
                  <motion.div className="enquiry-field" variants={fadeUp}>
                    <label htmlFor="enquiry-website">Current website</label>
                    <input id="enquiry-website" name="website" type="text" placeholder="yourwebsite.com (optional)" value={form.website} onChange={change} />
                  </motion.div>
                  <motion.div className="enquiry-field enquiry-field-wide" variants={fadeUp}>
                    <label htmlFor="enquiry-details">Project details *</label>
                    <textarea id="enquiry-details" name="details" rows="5" placeholder="Tell us about your brand, your goals, and what success looks like…" value={form.details} onChange={change} required />
                  </motion.div>
                </div>
                <motion.button type="submit" className="enquiry-submit" variants={fadeUp} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>Submit enquiry <span aria-hidden="true">↗</span></motion.button>
                <motion.p className="enquiry-form-note" variants={fadeUp}>No spam, no obligation — just a clear plan and quote.</motion.p>
              </motion.form>
            )}
          </motion.div>
        </div>
      </motion.section>

      <motion.footer className="site-footer" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <div className="footer-marquee" aria-hidden="true">
          <div><span>WEB DEVELOPMENT</span><i>×</i><span>SEO</span><i>×</i><span>BRAND MANAGEMENT</span><i>×</i><span>BRAND PHOTOGRAPHY</span><i>×</i><span>SOCIAL MEDIA</span><i>×</i><span>ADS</span><i>×</i></div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <img src="/logo/photostreets.png" alt="PhotoStreets" />
            <p>Websites, SEO, branding, photography,<br />social media and ads — one team.</p>
            <div className="footer-brand-badge"><span className="badge-dot" /><div><b>PHOTOSTREETS</b><small>Digital growth agency</small></div></div>
          </div>

          <div className="footer-column">
            <div className="footer-group"><h4>SERVICES</h4><a href="#services">Web Development</a><a href="#services">SEO</a><a href="#services">Brand Management</a><a href="#services">Brand Photography</a></div>
          </div>
          <div className="footer-column">
            <div className="footer-group"><h4>GROWTH</h4><a href="#services">Social Media Management</a><a href="#services">Ads &amp; Performance</a><a href="#work">Selected Work</a><a href="#services">All Services</a></div>
          </div>
          <div className="footer-column">
            <div className="footer-group"><h4>CONNECT</h4><a href="mailto:hello@photostreets.com">hello@photostreets.com</a><a href="/login">Client Login</a><button type="button" onClick={openProjectModal}>Book a Call</button><button type="button" onClick={openProjectModal}>Start a Project</button></div>
          </div>
          <div className="footer-column">
            <div className="footer-group"><h4>COMPANY</h4><button type="button" onClick={() => openInfoModal("about")}>About PhotoStreets</button><button type="button" onClick={() => openInfoModal("contact")}>Contact</button><button type="button" onClick={() => openInfoModal("support")}>Support</button><button type="button" onClick={() => openInfoModal("collective")}>Join the Collective</button></div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal"><button type="button" onClick={() => openInfoModal("privacy")}>Privacy Policy</button><button type="button" onClick={() => openInfoModal("terms")}>Terms of Use</button><button type="button" onClick={() => openInfoModal("cookies")}>Cookie Policy</button><button type="button" onClick={() => openInfoModal("contact")}>Contact</button></div>
          <div className="footer-social"><span>@photostreets</span><a href="#top" aria-label="Instagram">◎</a><a href="#top" aria-label="LinkedIn">in</a><a href="#top" aria-label="YouTube">▶</a></div>
        </div>
        <div className="footer-copyright">© 2026 PhotoStreets · Digital Growth Agency</div>
      </motion.footer>

      <a
        className="whatsapp-fab"
        href="https://wa.me/917488605560?text=Hi%20PhotoStreets!%20I%27d%20like%20to%20enquire%20about%20your%20services%20for%20our%20brand."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PhotoStreets on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
        <span className="whatsapp-fab-label">Talk on WhatsApp</span>
      </a>

      {modal && (
        <div className="modal-bg" onClick={closeProjectModal} role="presentation">
          <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="consultation-modal-title">
            <button type="button" className="modal-close" onClick={closeProjectModal} aria-label="Close">×</button>
            <small>PROJECT CONSULTATION</small>
            <h3 id="consultation-modal-title">Start with a strategy call.</h3>
            <p>You selected <b>{services[service].title}</b>. Tell us your goals and budget — we’ll recommend the right mix of web, SEO, branding, content and ads.</p>
            <button type="button" className="primary wide" onClick={continueToConsultancy}>Continue to Consultation →</button>
          </div>
        </div>
      )}

      {workModal && (
        <div className="work-modal-bg" onClick={() => setWorkModal(null)} role="presentation">
          <div className="work-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
            <button type="button" className="modal-close" onClick={() => setWorkModal(null)} aria-label="Close">×</button>
            <img src={workModal.image} alt={workModal.title} />
            <div><small>{workModal.category}</small><h3>{workModal.title}</h3><p>Like what you see? We can plan the same kind of work for your brand — from first sketch to launch and measured growth.</p><button type="button" className="primary" onClick={openProjectModal}>Plan a project like this →</button></div>
          </div>
        </div>
      )}

      {infoModal && (
        <div className="info-modal-bg" onClick={closeInfoModal} role="presentation">
          <div className="info-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="info-modal-title">
            <button type="button" className="modal-close" onClick={closeInfoModal} aria-label="Close">×</button>
            {infoModal === "about" && <><small>ABOUT PHOTOSTREETS</small><h3 id="info-modal-title">One team for your entire online presence.</h3><p>PhotoStreets is a digital growth agency covering web development, SEO, brand management, brand photography, social media management and advertising.</p><div className="info-points"><span><b>01</b> Build — web & brand</span><span><b>02</b> Create — photo & social</span><span><b>03</b> Grow — SEO & ads</span></div></>}
            {infoModal === "contact" && <><small>CONTACT PHOTOSTREETS</small><h3 id="info-modal-title">Let's talk about your next project.</h3><p>Tell us what you're building — a website, a brand, better search rankings or your next campaign — and we'll map the right approach.</p><div className="info-actions"><a href="mailto:hello@photostreets.com">Email PhotoStreets ↗</a><button type="button" onClick={() => { closeInfoModal(); scrollToSection("contact"); }}>Open consultation →</button></div></>}
            {infoModal === "support" && <><small>PHOTO STREETS SUPPORT</small><h3 id="info-modal-title">Need help with the workspace?</h3><p>For platform access, client portal questions, project reviews or delivery support, reach the PhotoStreets support team.</p><div className="info-actions"><a href="mailto:support@photostreets.com">support@photostreets.com ↗</a><button type="button" onClick={() => { closeInfoModal(); navigate("/login"); }}>Client login →</button></div></>}
            {infoModal === "collective" && <><small>JOIN THE COLLECTIVE</small><h3 id="info-modal-title">Work with the PhotoStreets production network.</h3><p>Creators, photographers, editors, video teams and production partners can connect with the PhotoStreets ecosystem for future opportunities.</p><div className="info-actions"><a href="mailto:hello@photostreets.com?subject=Join%20the%20PhotoStreets%20Collective">Introduce yourself ↗</a></div></>}
            {infoModal === "privacy" && <><small>PRIVACY</small><h3 id="info-modal-title">Your project information stays private.</h3><p>Consultation details are collected to understand your project and coordinate the PhotoStreets production workflow. Connect your production backend and final privacy policy here before launch.</p></>}
            {infoModal === "terms" && <><small>TERMS</small><h3 id="info-modal-title">PhotoStreets project terms.</h3><p>Project scope, timelines, approvals, revisions and payment conditions are confirmed during consultation and proposal. Replace this placeholder with your final legal terms before production launch.</p></>}
            {infoModal === "cookies" && <><small>COOKIES</small><h3 id="info-modal-title">A focused, privacy-conscious experience.</h3><p>Only use analytics or tracking tools required by your production website. Add your final cookie policy here when the tracking stack is confirmed.</p></>}
          </div>
        </div>
      )}
    </div>
  );
}

export default Application;
