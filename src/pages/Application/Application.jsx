import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import "./Application.css";

const services = [
  {
    code: "PHOTO",
    title: "Product Photography",
    desc: "Studio, catalogue, lifestyle and 360° product imagery.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
    meta: "Studio · PDP · 360°",
  },
  {
    code: "VIDEO",
    title: "Product Video",
    desc: "Reels, product films, launches and conversion-focused video.",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=85",
    meta: "Reels · Films · Ads",
  },
  {
    code: "ECOM",
    title: "E-commerce Content",
    desc: "Marketplace-ready visual systems for every product and channel.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
    meta: "Amazon · Shopify · PDP",
  },
  {
    code: "BRAND",
    title: "Brand Campaigns",
    desc: "Campaign concepts and visual worlds built around your brand.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    meta: "Campaign · Launch · Brand",
  },
  {
    code: "SOCIAL",
    title: "Social Content",
    desc: "Content packages designed for organic social, ads and launches.",
    image:
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1200&q=85",
    meta: "Social · Ads · Launches",
  },
  {
    code: "UGC",
    title: "Creator / UGC",
    desc: "Creator-led product stories that feel native to the channel.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    meta: "UGC · Creator · Lifestyle",
  },
];

const navigationServiceGroups = [
  { title: "Product Photography", links: ["Studio photography", "Lifestyle imagery", "360° product views"] },
  { title: "Product Video", links: ["Product reels", "Brand films", "Launch videos"] },
  { title: "E-commerce Content", links: ["Marketplace listings", "PDP image systems", "Catalog production"] },
  { title: "Campaigns & Social", links: ["Brand campaigns", "Creator / UGC content", "Social content packages"] },
];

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
    category: "Product Photography",
    title: "Product-first visuals",
    tag: "STUDIO",
    image: services[0].image,
    size: "tall",
  },
  {
    category: "E-commerce Content",
    title: "Marketplace-ready assets",
    tag: "ECOM",
    image: services[2].image,
    size: "wide",
  },
  {
    category: "Product Video",
    title: "Launch-ready motion",
    tag: "VIDEO",
    image: services[1].image,
    size: "standard",
  },
  {
    category: "Creator / UGC",
    title: "Creator-led stories",
    tag: "UGC",
    image: services[5].image,
    size: "standard",
  },
  {
    category: "Brand Campaigns",
    title: "Campaign visual systems",
    tag: "CAMPAIGN",
    image: services[3].image,
    size: "wide",
  },
  {
    category: "Social Content",
    title: "Social-first content",
    tag: "SOCIAL",
    image: services[4].image,
    size: "tall",
  },
  {
    category: "Product Photography",
    title: "Editorial product frames",
    tag: "EDITORIAL",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "E-commerce Content",
    title: "Conversion-ready catalog",
    tag: "CATALOG",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=88",
    size: "wide",
  },
  {
    category: "Product Video",
    title: "Motion for product launches",
    tag: "MOTION",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Creator / UGC",
    title: "Lifestyle product stories",
    tag: "LIFESTYLE",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=88",
    size: "tall",
  },
  {
    category: "Brand Campaigns",
    title: "Campaign launch systems",
    tag: "LAUNCH",
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1400&q=88",
    size: "wide",
  },
  {
    category: "Social Content",
    title: "Always-on social library",
    tag: "SOCIAL",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Product Photography",
    title: "Premium catalog frames",
    tag: "CATALOG",
    image: "https://images.unsplash.com/photo-1495704650550-19c8d2f0f6b8?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Product Photography",
    title: "Lifestyle product set",
    tag: "LIFESTYLE",
    image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1200&q=88",
    size: "tall",
  },
  {
    category: "E-commerce Content",
    title: "PDP content system",
    tag: "PDP",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=88",
    size: "wide",
  },
  {
    category: "E-commerce Content",
    title: "Marketplace image set",
    tag: "MARKETPLACE",
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Product Video",
    title: "Product story frames",
    tag: "FILM",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=88",
    size: "tall",
  },
  {
    category: "Product Video",
    title: "Launch campaign motion",
    tag: "LAUNCH",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=88",
    size: "wide",
  },
  {
    category: "Creator / UGC",
    title: "Creator product demo",
    tag: "DEMO",
    image: "https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Creator / UGC",
    title: "Native social storytelling",
    tag: "CREATOR",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1200&q=88",
    size: "tall",
  },
  {
    category: "Brand Campaigns",
    title: "Seasonal brand story",
    tag: "SEASONAL",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=88",
    size: "wide",
  },
  {
    category: "Brand Campaigns",
    title: "Retail campaign world",
    tag: "RETAIL",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=88",
    size: "standard",
  },
  {
    category: "Social Content",
    title: "Social launch toolkit",
    tag: "SOCIAL",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=88",
    size: "tall",
  },
  {
    category: "Social Content",
    title: "Always-on campaign assets",
    tag: "ALWAYS-ON",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=88",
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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileServiceGroup, setMobileServiceGroup] = useState(null);
  const [activeSection, setActiveSection] = useState("platform");
  const [service, setService] = useState(0);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [brandMotionPaused, setBrandMotionPaused] = useState(false);
  const [imageMotionPaused, setImageMotionPaused] = useState(false);
  const [step, setStep] = useState(2);
  const [aiFeature, setAiFeature] = useState(0);
  const [dashboardIndex, setDashboardIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [workFilter, setWorkFilter] = useState("All");
  const [workModal, setWorkModal] = useState(null);
  const [modal, setModal] = useState(false);
  const [sent, setSent] = useState(false);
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

  const closeMobileNav = () => {
    setMobileNavOpen(false);
    setMobileServicesOpen(false);
    setMobileServiceGroup(null);
  };

  const handleServiceGroupClick = (event, index) => {
    event.preventDefault();
    if (window.innerWidth <= 950) {
      setMobileServiceGroup((group) => group === index ? null : index);
      return;
    }
    closeMobileNav();
    scrollToSection("services");
  };

  const handleServiceSubLinkClick = () => {
    closeMobileNav();
    scrollToSection("services");
  };

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeMobileNav();
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 950) closeMobileNav();
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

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
  const selectedService = services[activeServiceIndex];
  const chooseServiceTab = (nextIndex) => {
    const next = (nextIndex + services.length) % services.length;
    setActiveServiceIndex(next);
    document.getElementById(`service-tab-${next}`)?.focus();
  };

  return (
    <div className="application-page">
      <nav className={`${scrolled ? "scrolled" : ""}${mobileNavOpen ? " mobile-nav-open" : ""}`} aria-label="Main navigation">
        <a className="nav-wordmark" href="#top" onClick={(event) => { event.preventDefault(); closeMobileNav(); scrollToSection("top"); }}>Photo<span>Street</span></a>
        <button className="mobile-nav-toggle" type="button" aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileNavOpen} aria-controls="main-nav-links" onClick={() => setMobileNavOpen((open) => !open)}><span /><span /><span /></button>
        <div className="nav-links" id="main-nav-links">
          <a href="#top" onClick={(event) => { event.preventDefault(); closeMobileNav(); scrollToSection("top"); }}>Home</a>
          <div className={`nav-service-menu${mobileServicesOpen ? " is-open" : ""}`}>
            <a href="#services" aria-haspopup="true" aria-expanded={mobileServicesOpen} onClick={(event) => { if (window.innerWidth <= 950) { event.preventDefault(); setMobileServicesOpen((open) => !open); } else { event.preventDefault(); scrollToSection("services"); } }}>Our Services <span className="nav-chevron" aria-hidden="true">⌄</span></a>
            <div className="service-menu-panel">
              <div className="service-menu-groups">
                {navigationServiceGroups.map((group, index) => (
                  <div className={`service-menu-group${mobileServiceGroup === index ? " is-open" : ""}`} key={group.title}>
                    <a href="#services" aria-expanded={mobileServiceGroup === index} onClick={(event) => handleServiceGroupClick(event, index)}><strong>{group.title}</strong><span className="service-row-chevron" aria-hidden="true">›</span></a>
                    <div className="service-submenu">{group.links.map((label) => <a href="#services" onClick={handleServiceSubLinkClick} key={label}>{label}</a>)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <a href="#work" onClick={(event) => { event.preventDefault(); closeMobileNav(); scrollToSection("work"); }}>Case studies</a>
          <a href="#work" onClick={(event) => { event.preventDefault(); closeMobileNav(); scrollToSection("work"); }}>Our work</a>
          <a className="nav-contact-mobile" href="#contact" onClick={(event) => { event.preventDefault(); closeMobileNav(); scrollToSection("contact"); }}>Contact <span aria-hidden="true">↗</span></a>
        </div>
        <a className="nav-contact nav-contact-desktop" href="#contact" onClick={(event) => { event.preventDefault(); closeMobileNav(); scrollToSection("contact"); }}>Contact <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <small><i /> E-COMMERCE GROWTH AGENCY</small>
          <h1>
            We make your<br />
            products look<br />
            better <em>— and sell more.</em>
          </h1>
          <p>
            Meta &amp; Google Ads, SEO, product photography and Shopify
            websites for D2C brands and marketplace sellers. One team, from
            shoot to sales.
          </p>
          <div className="hero-actions">
            <button className="primary" type="button" onClick={openProjectModal}>Book a call <span aria-hidden="true">↗</span></button>
            <button className="secondary" type="button" onClick={() => scrollToSection("work")}>Explore our work <span aria-hidden="true">↓</span></button>
          </div>
          <div className="hero-proof"><span>CONTENT</span><i /> <span>PERFORMANCE</span><i /> <span>GROWTH</span></div>
        </div>

        <div className="hero-visual" aria-label="Featured product campaign">
          <motion.article className="hero-feature-card" whileHover={{ y: -7 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
            <img src={services[0].image} alt="Minimal watch photographed for an e-commerce campaign" />
            <div className="hero-feature-shade" />
            <span className="hero-feature-index">01 / PHOTOSTREET STUDIO</span>
            <div className="hero-feature-caption"><small>PRODUCT PHOTOGRAPHY</small><strong>Made to be remembered.</strong></div>
          </motion.article>
        </div>
      </section>

      <section className={"brand-marquee" + (brandMotionPaused ? " is-paused" : "")} aria-label="Brand wordmark showcase">
        <span className="brand-marquee-label">BRAND STORIES IN MOTION</span>
        <button className="motion-toggle brand-motion-toggle" type="button" onClick={() => setBrandMotionPaused((paused) => !paused)} aria-pressed={brandMotionPaused}>{brandMotionPaused ? "Play brand names" : "Pause brand names"}</button>
        <div className="brand-marquee-window" aria-hidden="true">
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
        </div>
      </section>

      <section className="services-editorial-section" id="services">
        <div className="services-editorial-heading">
          <div><small>WHAT WE DO</small><h2>Thoughtful work.<br /><em>Beautifully made.</em></h2></div>
          <p>One considered creative partner for product stories that earn attention and move people to act.</p>
        </div>
        <div className="services-editorial-card">
          <div className="services-editorial-list" role="tablist" aria-label="Our services" aria-orientation="vertical">
            {services.map((item, index) => (
              <button id={`service-tab-${index}`} className={index === activeServiceIndex ? "service-editorial-tab active" : "service-editorial-tab"} type="button" role="tab" aria-selected={index === activeServiceIndex} aria-controls="service-editorial-panel" tabIndex={index === activeServiceIndex ? 0 : -1} key={item.code} onClick={() => setActiveServiceIndex(index)} onKeyDown={(event) => {
                if (event.key === "ArrowDown") { event.preventDefault(); chooseServiceTab(index + 1); }
                if (event.key === "ArrowUp") { event.preventDefault(); chooseServiceTab(index - 1); }
                if (event.key === "Home") { event.preventDefault(); chooseServiceTab(0); }
                if (event.key === "End") { event.preventDefault(); chooseServiceTab(services.length - 1); }
              }}>
                <span className="service-tab-number">0{index + 1}</span><span className="service-tab-title">{item.title}</span><span className="service-tab-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="services-editorial-panel" id="service-editorial-panel" role="tabpanel" aria-labelledby={`service-tab-${activeServiceIndex}`} tabIndex={0}>
            <motion.div className="service-editorial-image" key={selectedService.code} initial={{ opacity: 0.65, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: "easeOut" }}>
              <img src={selectedService.image} alt={`${selectedService.title} campaign example`} />
              <span className="service-image-code">{selectedService.code} / 0{activeServiceIndex + 1}</span>
              <div className="service-image-copy"><small>{selectedService.meta}</small><h3>{selectedService.title}</h3><p>{selectedService.desc}</p><button type="button" className="service-explore-button" onClick={() => { setWorkFilter(selectedService.title); scrollToSection("work"); }}>Explore this service <span aria-hidden="true">↗</span></button></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={"image-marquee" + (imageMotionPaused ? " is-paused" : "")} aria-label="Selected product and campaign photography">
        <div className="image-marquee-heading"><div><small>MADE TO BE SEEN</small><h2>A few frames from <em>the studio.</em></h2></div><button className="motion-toggle" type="button" onClick={() => setImageMotionPaused((paused) => !paused)} aria-pressed={imageMotionPaused}>{imageMotionPaused ? "Play images" : "Pause images"}</button></div>
        <div className="image-marquee-window" aria-hidden="true">
          {[0, 1].map((row) => <div className={`image-marquee-track image-marquee-track-${row + 1}`} key={row}>
            {[...workItems, ...workItems].map((item, index) => <div className="image-marquee-item" key={`${row}-${item.title}-${index}`}><img src={item.image} alt="" loading="lazy" /></div>)}
          </div>)}
        </div>
      </section>

      <section className="product-preview" id="platform">
        <div className="product-preview-head">
          <div>
            <small>THE PRODUCT</small>
            <h2>The workspace behind the <em>work.</em></h2>
          </div>
          <p>
            A live product preview showing how PhotoStreets connects projects,
            production, approvals, assets and client collaboration.
          </p>
        </div>

        <div className="product-showcase floating-product-showcase">
          <div className="dashboard-float-orbit orbit-one">
            <span>LIVE</span>
            <b>+18 assets</b>
            <small>this week</small>
          </div>
          <div className="dashboard-float-orbit orbit-two">
            <span>APPROVALS</span>
            <b>04 pending</b>
            <small>client review</small>
          </div>

          <div className="dashboard-shell floating-dashboard" key={dashboardIndex}>
            <div className="dash-nav">
              <div className="dash-brand"><span>P</span> PHOTOSTREETS</div>
              <div className="dash-nav-items"><b>Overview</b><span>Projects</span><span>Approvals</span><span>Assets</span></div>
              <div className="dash-live"><i /> LIVE PREVIEW</div>
            </div>

            <div className="dash-title-row">
              <div><small>ACTIVE PROJECT</small><h3>{dashboardProjects[dashboardIndex].project}</h3></div>
              <span className="status-pill">{dashboardProjects[dashboardIndex].status}</span>
            </div>

            <div className="dash-metric-grid">
              <div className="dash-card"><small>ACTIVE PROJECTS</small><strong>{dashboardProjects[dashboardIndex].projects}</strong><span>Across production</span></div>
              <div className="dash-card"><small>PENDING APPROVALS</small><strong>{dashboardProjects[dashboardIndex].approvals}</strong><span>Client review</span></div>
              <div className="dash-card"><small>ASSETS READY</small><strong>{dashboardProjects[dashboardIndex].assets}</strong><span>Ready to deliver</span></div>
              <div className="dash-card dash-progress-card">
                <div><small>PROJECT PROGRESS</small><strong>{dashboardProjects[dashboardIndex].progress}%</strong></div>
                <div className="progress"><i style={{ width: `${dashboardProjects[dashboardIndex].progress}%` }} /></div>
                <span>Brief → Produce → {dashboardProjects[dashboardIndex].activeStage} → Deliver</span>
              </div>
            </div>

            <div className="dash-lower">
              <div className="activity-panel">
                <small>RECENT ACTIVITY</small>
                {dashboardProjects[dashboardIndex].activity.map(([activity, time]) => (
                  <div key={activity}><b>{activity}</b><span>{time}</span></div>
                ))}
              </div>
              <div className="approval-panel">
                <small>APPROVAL QUEUE</small>
                <div className="approval-row"><span>Summer PDP set</span><b>Review</b></div>
                <div className="approval-row"><span>Hero video cut</span><b>Review</b></div>
                <div className="approval-row"><span>Marketplace exports</span><em>Ready</em></div>
              </div>
            </div>
          </div>

          <div className="platform-side-list floating-side-panel">
            <div className="side-list-head"><small>ONE CONNECTED WORKSPACE</small><span>360°</span></div>
            {platformItems.map((item) => (
              <div className="platform-list-item" key={item[1]}>
                <span>{item[0]}</span>
                <div><b>{item[1]}</b><p>{item[2]}</p></div>
                <strong>{item[3]}</strong>
              </div>
            ))}
            <button type="button" onClick={() => navigate("/login")} className="side-link">Open Client Portal ↗</button>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading work-heading">
          <div>
            <small>THE WORK</small>
            <h2>See what the platform helps teams <em>create.</em></h2>
          </div>
          <p>Real creative output should be as visible as the system that manages it. Browse the visual categories below.</p>
        </div>

        <div className="work-filters" role="tablist" aria-label="Work categories">
          {filters.map((filter) => (
            <button key={filter} type="button" className={workFilter === filter ? "active" : ""} onClick={() => setWorkFilter(filter)}>{filter}</button>
          ))}
        </div>

        <div className="work-grid">
          {visibleWork.map((item) => (
            <button type="button" className={`work-card ${item.size}`} key={item.title} onClick={() => setWorkModal(item)}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="work-overlay" />
              <span className="work-tag">{item.tag}</span>
              <span className="work-copy"><small>{item.category}</small><b>{item.title}</b><em>View work ↗</em></span>
            </button>
          ))}
        </div>
      </section>

      <section className="operation-section">
        <div className="operation-copy">
          <small>THE OPERATING MODEL</small>
          <h2>Creative production without the <em>tool sprawl.</em></h2>
          <p>
            PhotoStreets brings the brief, production, feedback, approvals and final assets into one operating layer so brands spend less time chasing updates and more time moving content forward.
          </p>
          <div className="operation-points">
            <span><b>01</b> One source of truth</span>
            <span><b>02</b> Client-ready approvals</span>
            <span><b>03</b> Delivery that stays organised</span>
            <span><b>04</b> Visibility across every project</span>
          </div>
        </div>
        <div className="operation-visual">
          <div className="operation-window">
            <div className="window-top"><span>PROJECT / SUMMER COLLECTION</span><b>68%</b></div>
            <div className="window-line"><i style={{ width: "68%" }} /></div>
            <div className="operation-flow">
              {steps.slice(0, 5).map((item, index) => <span className={index <= step ? "active" : ""} key={item[0]}>{item[1]}</span>)}
            </div>
            <div className="asset-preview-grid">
              {workItems.slice(0, 4).map((item) => <img src={item.image} alt="Project asset preview" key={item.title} loading="lazy" />)}
            </div>
          </div>
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="section-heading">
          <div>
            <small>HOW IT WORKS</small>
            <h2>One flow. From brief to <em>approved delivery.</em></h2>
          </div>
          <p>Click a stage to see what happens inside the PhotoStreets workflow.</p>
        </div>

        <div className="workflow-track">
          <div className="workflow-line"><i style={{ width: `${(step / (steps.length - 1)) * 100}%` }} /></div>
          <div className="workflow-steps">
            {steps.map((item, index) => (
              <button type="button" key={item[0]} className={index === step ? "active" : ""} onClick={() => setStep(index)}>
                <span>{item[0]}</span><b>{item[1]}</b><small>{item[2]}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="workflow-detail">
          <strong>{steps[step][0]}</strong>
          <div><small>CURRENT WORKFLOW STAGE</small><h3>{steps[step][1]}</h3><p>{steps[step][2]}</p></div>
          <span><i /> LIVE PROJECT FLOW</span>
        </div>
      </section>

      <section className="ai-section" id="ai">
        <div className="section-heading ai-heading">
          <div>
            <small>PHOTOSTREETS AI LAYER</small>
            <h2>Intelligence on top of the <em>workflow.</em></h2>
          </div>
          <p>Use a lightweight creative assistant for briefs, scene ideas, moodboards and e-commerce content direction — all inside the same PhotoStreets experience.</p>
        </div>

        <div className="ai-workbench">
          <div className="ai-feature-list">
            {aiFeatures.map((item, index) => (
              <button type="button" key={item.key} className={aiFeature === index ? "active" : ""} onClick={() => { setAiFeature(index); setAiResult(null); }}>
                <span>0{index + 1}</span>
                <div><b>{item.title}</b><small>{item.desc}</small></div>
                <em>↗</em>
              </button>
            ))}
          </div>

          <div className="ai-live-console">
            <div className="ai-console-top">
              <span><i /> PHOTOSTREETS / AI ASSISTANT</span>
              <b>{aiGenerating ? "THINKING" : "READY"}</b>
            </div>
            <div className="ai-console-body">
              <small>ACTIVE AI MODULE</small>
              <h3>{aiFeatures[aiFeature].title}</h3>
              <p>{aiFeatures[aiFeature].desc}</p>

              <div className="ai-input-row">
                <textarea
                  value={aiPrompt}
                  onChange={(event) => setAiPrompt(event.target.value)}
                  placeholder="Try: Create a premium skincare shoot with clean studio lighting and 3 marketplace-ready frames..."
                  rows={3}
                  aria-label="AI creative prompt"
                />
                <button type="button" className="ai-generate" onClick={generateAi} disabled={aiGenerating}>
                  {aiGenerating ? "Creating…" : "Generate"}
                </button>
              </div>

              {!aiResult ? (
                <div className="ai-empty-state">
                  <span>✦</span>
                  <div><b>Creative assistant ready.</b><p>Enter a product direction and generate a quick production concept.</p></div>
                </div>
              ) : (
                <div className="ai-result-card">
                  <div className="ai-result-head">
                    <div><small>AI OUTPUT</small><b>{aiResult.title}</b></div>
                    <span>DEMO</span>
                  </div>
                  <p className="ai-result-summary">{aiResult.summary}</p>
                  <div className="ai-result-grid">
                    {aiResult.items.map((item, index) => <div key={`${item}-${index}`}><small>0{index + 1}</small><b>{item}</b></div>)}
                  </div>
                  <div className="ai-visual-result">
                    <img src={services[aiResult.visual % services.length].image} alt="AI creative concept preview" />
                    <div><small>VISUAL CONCEPT</small><b>{aiResult.prompt}</b><span>Concept preview · replace with your image-generation API when connected.</span></div>
                  </div>
                </div>
              )}

              <div className="ai-console-foot">
                <span>AI-assisted concepting · human creative review remains in control.</span>
                <button type="button" onClick={() => { setAiPrompt(""); setAiResult(null); }}>Clear</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="why-head"><small>WHY PHOTOSTREETS</small><h2>A creative production system that behaves like a <em>platform.</em></h2></div>
        <div className="why-grid">
          <div><strong>ONE</strong><span>WORKSPACE</span><p>Content, projects, clients and teams connected.</p></div>
          <div><strong>360°</strong><span>WORKFLOW</span><p>Brief → Produce → Review → Approve → Deliver.</p></div>
          <div><strong>REAL-TIME</strong><span>VISIBILITY</span><p>Know what is moving, blocked, waiting or ready.</p></div>
          <div><strong>END-TO-END</strong><span>CONTROL</span><p>From product brief to marketplace-ready assets.</p></div>
        </div>
      </section>

      <section className="comparison-section">
        <div className="section-heading"><div><small>WHY THE MODEL WORKS</small><h2>Replace scattered tools with one <em>connected operation.</em></h2></div><p>Keep the creative quality of a production partner while adding the visibility and control of a modern platform.</p></div>
        <div className="comparison-table">
          <div className="comparison-row comparison-head"><b>WORKFLOW</b><b>SCATTERED SETUP</b><b className="ps-col">PHOTOSTREETS</b></div>
          {[
            ["Project visibility", "Email + spreadsheets + chat", "One project workspace"],
            ["Production", "Separate tools and updates", "Assignments + status in one flow"],
            ["Client review", "Messages and file links", "Review + approvals"],
            ["Deliverables", "Folders across platforms", "Organised approved assets"],
            ["E-commerce", "Manual coordination", "Content workflow built around commerce"],
          ].map((row) => <div className="comparison-row" key={row[0]}><span>{row[0]}</span><span>{row[1]}</span><strong className="ps-col">{row[2]}</strong></div>)}
        </div>
      </section>

      <section className="builder-section">
        <div className="builder-copy">
          <small>E-COMMERCE CONSULTATION</small>
          <h2>Turn your product brief into a <em>production plan.</em></h2>
          <p>Tell us what you sell and what content you need. The ₹500 consultation maps your current workflow, content gaps and the right production approach.</p>
          <div className="builder-checks"><span>✓ E-commerce audit</span><span>✓ Production planning</span><span>✓ Workflow mapping</span><span>✓ Proposal & next steps</span></div>
        </div>
        <div className="builder-card">
          <small>CONSULTATION / STEP 01</small>
          <h3>What does your e-commerce brand need?</h3>
          <div className="builder-picks">
            {services.slice(0, 4).map((item, index) => <button type="button" className={service === index ? "active" : ""} onClick={() => setService(index)} key={item.title}><span>{item.code}</span>{item.title}<b>→</b></button>)}
          </div>
          <button type="button" className="primary wide" onClick={openProjectModal}>Continue to ₹500 Consultation →</button>
        </div>
      </section>

      <section className="review-section" aria-label="Client reviews">
        <div className="review-heading"><small>CLIENT VOICE</small><h2>Built around the way <em>teams work.</em></h2><p>Use verified client stories here as they become available. The loop is ready for real review content.</p></div>
        <div className="review-viewport">
          <div className="review-track">
            {[...reviews, ...reviews].map((review, index) => <article className="review-card" key={`${review.name}-${index}`}><span>“</span><p>{review.quote}</p><div><b>{review.name}</b><small>{review.role}</small><strong>★★★★★</strong></div></article>)}
          </div>
        </div>
        <div className="review-dots">{reviews.map((_, index) => <button type="button" aria-label={`Show review ${index + 1}`} className={reviewIndex === index ? "active" : ""} onClick={() => setReviewIndex(index)} key={index} />)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <small>PHOTOSTREETS 2.0 · E-COMMERCE CONSULTATION</small>
          <h2>Let's connect your next <em>content operation.</em></h2>
          <p>Book a ₹500 e-commerce consultation. We understand your products, content needs and current workflow, then map the right production approach.</p>
          <div className="contact-flow"><span>Brief</span><i /><span>Audit</span><i /><span>Proposal</span><i /><span>Production</span></div>
          <button type="button" className="login-link" onClick={() => navigate("/login")}>Already a client? Login ↗</button>
        </div>

        <div className="form-card">
          {!sent ? (
            <>
              <small>BOOK E-COMMERCE CONSULTATION · ₹500</small>
              <h3>Tell us what you want to build.</h3>
              <p>Your consultation request becomes the starting point for the PhotoStreets lead and production workflow.</p>
              <form onSubmit={submit}>
                <div className="row">
                  <label>Full Name *<input name="name" value={form.name} onChange={change} placeholder="Your full name" autoComplete="name" /></label>
                  <label>Company / Brand *<input name="company" value={form.company} onChange={change} placeholder="Company or brand" autoComplete="organization" /></label>
                </div>
                <div className="row">
                  <label>Work Email *<input type="email" name="email" value={form.email} onChange={change} placeholder="you@company.com" autoComplete="email" /></label>
                  <label>Phone *<input name="phone" value={form.phone} onChange={change} placeholder="+91 XXXXX XXXXX" autoComplete="tel" required /></label>
                </div>
                <div className="row">
                  <label>Website / Brand Link<input name="website" value={form.website} onChange={change} placeholder="https://yourbrand.com" autoComplete="url" /></label>
                  <label>Project Type *<select name="projectType" value={form.projectType} onChange={change}><option value="">Select project type</option>{services.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}</select></label>
                </div>
                <div className="row">
                  <label>Number of Products / SKUs *<input type="number" min="1" name="numberOfProducts" value={form.numberOfProducts} onChange={change} placeholder="e.g. 50" /></label>
                  <label>Current Marketplace<select name="currentMarketplace" value={form.currentMarketplace} onChange={change}><option value="">Select marketplace</option><option>Amazon</option><option>Flipkart</option><option>Myntra</option><option>Shopify</option><option>Own Website</option><option>Multiple</option><option>Not Live Yet</option></select></label>
                </div>
                <div className="row">
                  <label>Preferred Consultation Date<input type="date" name="preferredConsultationDate" value={form.preferredConsultationDate} onChange={change} /></label>
                  <label>Preferred Consultation Time<input type="time" name="preferredConsultationTime" value={form.preferredConsultationTime} onChange={change} /></label>
                </div>
                <div className="row">
                  <label>Estimated Budget<select name="budget" value={form.budget} onChange={change}><option value="">Select budget range</option><option>₹25,000 – ₹50,000</option><option>₹50,000 – ₹1,00,000</option><option>₹1,00,000 – ₹2,50,000</option><option>₹2,50,000 – ₹5,00,000</option><option>₹5,00,000+</option></select></label>
                  <label>Required Timeline<select name="timeline" value={form.timeline} onChange={change}><option value="">Select timeline</option><option>Within 1 week</option><option>1–2 weeks</option><option>2–4 weeks</option><option>1–2 months</option><option>Flexible</option></select></label>
                </div>
                <label>What do you need help with? *<textarea name="details" value={form.details} onChange={change} rows={5} placeholder="Tell us about your products, SKUs, marketplaces, current content and what you want to improve..." /></label>
                <div className="payment-section">
                  <div className="payment-heading"><div><small>CONSULTATION FEE</small><h4>₹500 E-commerce Consultation</h4></div><span>Secure booking</span></div>
                  <div className="payment-grid">{paymentMethods.map((method) => <button type="button" key={method[0]} className={paymentMethod === method[0] ? "payment-option active" : "payment-option"} onClick={() => selectPayment(method[0])}><span>{method[3]}</span><div><strong>{method[1]}</strong><small>{method[2]}</small></div><b>{paymentMethod === method[0] ? "✓" : ""}</b></button>)}</div>
                  <p className="payment-note">The ₹500 consultation fee confirms your booking. After payment, your lead and consultation are created in the PhotoStreets workflow.</p>
                </div>
                {paymentError && (
                  <div
                    role="alert"
                    style={{
                      marginTop: "12px",
                      padding: "12px 14px",
                      border: "1px solid rgba(220, 38, 38, 0.25)",
                      borderRadius: "12px",
                      background: "rgba(220, 38, 38, 0.06)",
                      color: "#991B1B",
                      fontSize: "13px",
                      lineHeight: 1.5,
                    }}
                  >
                    {paymentError}
                  </div>
                )}

                <button
                  type="submit"
                  className="primary wide consultancy-submit"
                  disabled={paymentLoading}
                  aria-busy={paymentLoading}
                  style={{
                    opacity: paymentLoading ? 0.7 : 1,
                    cursor: paymentLoading ? "wait" : "pointer",
                  }}
                >
                  {paymentLoading
                    ? "Opening secure payment…"
                    : "Book Consultation — ₹500 →"}
                </button>

                <em className="form-security">
                  Your information stays secure and confidential.
                </em>
              </form>
            </>
          ) : (
            <div className="success"><strong>✓</strong><small>APPLICATION RECEIVED</small><h3>Let's create something great.</h3><p>Thanks {form.name}. Your consultation request has been received by PhotoStreets.</p><div className="success-details"><span>SERVICE<b>{form.projectType}</b></span><span>PAYMENT<b>{paymentMethods.find((item) => item[0] === paymentMethod)?.[1]}</b></span></div><button type="button" onClick={resetApplication}>Submit another application →</button></div>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-marquee" aria-hidden="true">
          <div><span>PRODUCT PHOTOGRAPHY</span><i>×</i><span>PRODUCTION</span><i>×</i><span>APPROVALS</span><i>×</i><span>E-COMMERCE CONTENT</span><i>×</i><span>AI CREATIVE INTELLIGENCE</span><i>×</i><span>DELIVERY</span><i>×</i></div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <img src="/logo/photostreets.png" alt="PhotoStreets" />
            <p>E-commerce content production,<br />connected in one workspace.</p>
            <div className="footer-brand-badge"><span className="badge-dot" /><div><b>PHOTOSTREETS 2.0</b><small>E-commerce operating system</small></div></div>
          </div>

          <div className="footer-column">
            <div className="footer-group"><h4>WORK</h4><a href="#work">Product Photography</a><a href="#work">Product Video</a><a href="#work">E-commerce Content</a><a href="#work">UGC</a></div>
          </div>
          <div className="footer-column">
            <div className="footer-group"><h4>PLATFORM</h4><a href="#platform">Client Workspace</a><a href="#platform">Projects</a><a href="#workflow">Workflow</a><a href="#contact">Consultation</a></div>
          </div>
          <div className="footer-column">
            <div className="footer-group"><h4>INTELLIGENCE</h4><a href="#ai">Moodboards</a><a href="#ai">Creative Assist</a><a href="#ai">Listing Insights</a><a href="#ai">Automation</a></div>
          </div>
          <div className="footer-column">
            <div className="footer-group"><h4>COMPANY</h4><button type="button" onClick={() => openInfoModal("about")}>About PhotoStreets</button><button type="button" onClick={() => openInfoModal("contact")}>Contact</button><button type="button" onClick={() => openInfoModal("support")}>Support</button><button type="button" onClick={() => openInfoModal("collective")}>Join the Collective</button></div>
          </div>
        </div>

        <div className="footer-highlight">
          <div><small>ONE CONNECTED OPERATION</small><h3>From product brief to final delivery.</h3><p>PhotoStreets connects creative production, client collaboration, approvals and e-commerce delivery in one operating layer.</p></div>
          <button type="button" onClick={openProjectModal}>Start a project <span>↗</span></button>
        </div>

        <div className="footer-newsletter">
          <div><small>THE PHOTOSTREETS EDIT</small><h3>Stay close to the creative work.</h3><p>Production insights, platform updates and useful e-commerce content ideas.</p></div>
          <form onSubmit={(event) => { event.preventDefault(); alert("Thanks! You have been added to the PhotoStreets updates."); }}><input type="email" placeholder="Email address" aria-label="Email address" required /><button type="submit">Sign up ↗</button></form>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal"><button type="button" onClick={() => openInfoModal("privacy")}>Privacy Policy</button><button type="button" onClick={() => openInfoModal("terms")}>Terms of Use</button><button type="button" onClick={() => openInfoModal("cookies")}>Cookie Policy</button><button type="button" onClick={() => openInfoModal("contact")}>Contact</button></div>
          <div className="footer-social"><span>@photostreets</span><a href="#top" aria-label="Instagram">◎</a><a href="#top" aria-label="LinkedIn">in</a><a href="#top" aria-label="YouTube">▶</a></div>
        </div>
        <div className="footer-copyright">© 2026 PhotoStreets · E-commerce Content Operating System</div>
      </footer>

      {modal && (
        <div className="modal-bg" onClick={closeProjectModal} role="presentation">
          <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="consultation-modal-title">
            <button type="button" className="modal-close" onClick={closeProjectModal} aria-label="Close">×</button>
            <small>E-COMMERCE CONSULTATION</small>
            <h3 id="consultation-modal-title">Start with a ₹500 consultation.</h3>
            <p>You selected <b>{services[service].title}</b>. We’ll use the consultation to understand your products, content workflow and marketplace needs.</p>
            <button type="button" className="primary wide" onClick={continueToConsultancy}>Continue to Consultation →</button>
          </div>
        </div>
      )}

      {workModal && (
        <div className="work-modal-bg" onClick={() => setWorkModal(null)} role="presentation">
          <div className="work-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
            <button type="button" className="modal-close" onClick={() => setWorkModal(null)} aria-label="Close">×</button>
            <img src={workModal.image} alt={workModal.title} />
            <div><small>{workModal.category}</small><h3>{workModal.title}</h3><p>Explore this type of production inside the PhotoStreets workflow — from brief and production to review, approval and final delivery.</p><button type="button" className="primary" onClick={openProjectModal}>Plan a project like this →</button></div>
          </div>
        </div>
      )}

      {infoModal && (
        <div className="info-modal-bg" onClick={closeInfoModal} role="presentation">
          <div className="info-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="info-modal-title">
            <button type="button" className="modal-close" onClick={closeInfoModal} aria-label="Close">×</button>
            {infoModal === "about" && <><small>ABOUT PHOTOSTREETS</small><h3 id="info-modal-title">An operating system for e-commerce content.</h3><p>PhotoStreets 2.0 brings product briefs, creative production, client review, approvals, assets and marketplace delivery into one connected workspace.</p><div className="info-points"><span><b>01</b> Creative production</span><span><b>02</b> Client collaboration</span><span><b>03</b> Approval & delivery</span></div></>}
            {infoModal === "contact" && <><small>CONTACT PHOTOSTREETS</small><h3 id="info-modal-title">Let's talk about your next content operation.</h3><p>For a project, consultation or production requirement, use the ₹500 consultation flow and our team can map the right production approach.</p><div className="info-actions"><a href="mailto:hello@photostreets.com">Email PhotoStreets ↗</a><button type="button" onClick={() => { closeInfoModal(); scrollToSection("contact"); }}>Open consultation →</button></div></>}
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
