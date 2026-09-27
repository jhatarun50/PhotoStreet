import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Application.css";

const services = [
  [
    "📸",
    "Product Photography",
    "Studio, catalogue, lifestyle & product shoots",
  ],
  [
    "🎬",
    "Video Production",
    "Reels, product films & campaign videos",
  ],
  [
    "🛍️",
    "E-Commerce Content",
    "Conversion-ready visual assets",
  ],
  [
    "✦",
    "Brand Campaigns",
    "Creative campaigns built around your brand",
  ],
  [
    "◉",
    "Social Content",
    "Content for social, ads & launches",
  ],
  [
    "👤",
    "Creator / UGC",
    "Authentic creator-led product content",
  ],
];

const steps = [
  ["01", "Brief", "Share products, references and goals", "💡"],
  ["02", "Plan", "Build the production plan and timeline", "📋"],
  ["03", "Produce", "Teams execute the planned creative", "📸"],
  ["04", "Review", "Review selects and request revisions", "✓"],
  ["05", "Approve", "Approve the final creative", "◉"],
  ["06", "Deliver", "Access final approved assets", "📦"],
];

const paymentMethods = [
  [
    "upi",
    "UPI",
    "Google Pay, PhonePe, Paytm & other UPI apps",
    "↗",
  ],
  [
    "netbanking",
    "Net Banking",
    "Pay directly through your bank account",
    "🏦",
  ],
  [
    "card",
    "Debit / Credit Card",
    "Visa, Mastercard, RuPay & supported cards",
    "💳",
  ],
  [
    "wallet",
    "Wallet",
    "Supported digital wallets",
    "👛",
  ],
];

const platformItems = [
  [
    "📋",
    "Projects",
    "Briefs, timelines & status",
    "08",
  ],
  [
    "📸",
    "Production",
    "Shoots, teams & assignments",
    "12",
  ],
  [
    "✓",
    "Approvals",
    "Reviews & revisions",
    "04",
  ],
  [
    "📦",
    "Deliverables",
    "Approved files & exports",
    "26",
  ],
];

function Application() {
  const navigate = useNavigate();

  /* -------------------------------------------------------
     PAGE STATE
  ------------------------------------------------------- */

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("services");

  /* -------------------------------------------------------
     APPLICATION STATE
  ------------------------------------------------------- */

  const [service, setService] = useState(0);
  const [step, setStep] = useState(2);
  const [modal, setModal] = useState(false);
  const [sent, setSent] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");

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
    paymentMethod: "upi",
  });

  /* -------------------------------------------------------
     SCROLL NAVBAR
  ------------------------------------------------------- */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* -------------------------------------------------------
     ACTIVE SECTION
  ------------------------------------------------------- */

  useEffect(() => {
    const sections = [
      "services",
      "workflow",
      "platform",
      "contact",
    ];

    const handleSectionScroll = () => {
      const position = window.scrollY + 220;
      let current = "services";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (!section) return;

        if (position >= section.offsetTop) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    handleSectionScroll();

    window.addEventListener(
      "scroll",
      handleSectionScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleSectionScroll
      );
    };
  }, []);

  /* -------------------------------------------------------
     FORM
  ------------------------------------------------------- */

  const change = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* -------------------------------------------------------
     PAYMENT
  ------------------------------------------------------- */

  const selectPayment = (method) => {
    setPaymentMethod(method);

    setForm((previous) => ({
      ...previous,
      paymentMethod: method,
    }));
  };

  /* -------------------------------------------------------
     NAVIGATION
  ------------------------------------------------------- */

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openProjectModal = () => {
    setModal(true);
  };

  const closeProjectModal = () => {
    setModal(false);
  };

  const continueToConsultancy = () => {
    setModal(false);

    setTimeout(() => {
      scrollToSection("contact");
    }, 100);
  };

  /* -------------------------------------------------------
     PAYMENT PAGE
  ------------------------------------------------------- */

  const goToPayment = () => {
    navigate("/payment-options", {
      state: {
        service: services[service][1],
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        website: form.website,
        projectType: form.projectType,
        budget: form.budget,
        timeline: form.timeline,
        details: form.details,
        paymentMethod,
      },
    });
  };

  /* -------------------------------------------------------
     FORM SUBMIT
  ------------------------------------------------------- */

  const submit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.company.trim() ||
      !form.email.trim() ||
      !form.details.trim() ||
      !form.projectType
    ) {
      alert(
        "Please complete all required fields before continuing."
      );
      return;
    }

    goToPayment();
  };

  /* -------------------------------------------------------
     RESET FORM
  ------------------------------------------------------- */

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
      paymentMethod: "upi",
    });

    setPaymentMethod("upi");
  };

  return (
    <div className="application-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hero" id="top">

        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="/videos/application-bg.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-shade" />

        {/* ===================================================
            NAVBAR
        =================================================== */}

        <nav className={scrolled ? "scrolled" : ""}>

          <button
            className="nav-logo-button"
            type="button"
            onClick={() => scrollToSection("top")}
            aria-label="Go to PhotoStreets home"
          >
            <img
              src="/logo/photostreets.png"
              alt="PhotoStreets"
            />
          </button>

          <div className="nav-links">

            <a
              href="#services"
              className={
                activeSection === "services"
                  ? "active"
                  : ""
              }
            >
              Services
            </a>

            <a
              href="#workflow"
              className={
                activeSection === "workflow"
                  ? "active"
                  : ""
              }
            >
              Workflow
            </a>

            <a
              href="#platform"
              className={
                activeSection === "platform"
                  ? "active"
                  : ""
              }
            >
              Platform
            </a>

            <a
              href="#contact"
              className={
                activeSection === "contact"
                  ? "active"
                  : ""
              }
            >
              Consultancy
            </a>

          </div>

          <button
            className="nav-login"
            type="button"
            onClick={() => navigate("/login")}
          >
            Client Login
            <span>↗</span>
          </button>

        </nav>

        {/* ===================================================
            HERO CONTENT
        =================================================== */}

        <div className="hero-copy">

          <small>
            CREATIVE PRODUCTION PLATFORM
          </small>

          <h1>
            Create
            <br />
            <em>Manage</em>
            <br />
            Deliver
          </h1>

          <p>
            PhotoStreets connects creative production,
            teams, approvals, communication and final
            assets in one modern workspace.
          </p>

          <div className="hero-actions">

            <button
              className="primary"
              type="button"
              onClick={openProjectModal}
            >
              Start a Project →
            </button>

            <button
              type="button"
              onClick={() =>
                scrollToSection("services")
              }
            >
              Explore Platform ↓
            </button>

          </div>

          <div className="hero-stats">

            <b>
              01
              <small>
                Unified workspace
              </small>
            </b>

            <b>
              360°
              <small>
                Project visibility
              </small>
            </b>

            <b>
              24/7
              <small>
                Client access
              </small>
            </b>

          </div>

        </div>

        <span className="scroll">
          SCROLL ↓
        </span>

      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="intro">

        <small>
          PHOTOSTREETS / CREATIVE OPERATIONS
        </small>

        <div>

          <h2>
            Your entire creative
            <br />
            operation,{" "}
            <em>connected.</em>
          </h2>

          <p>
            From the first requirement to the final
            approved asset, PhotoStreets keeps every
            project moving through one connected
            production system.
          </p>

        </div>

      </section>

      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section
        className="section"
        id="services"
      >

        <header>

          <div>

            <small>
              WHAT WE CREATE
            </small>

            <h2>
              One platform.
              <br />
              <em>
                Every creative need.
              </em>
            </h2>

          </div>

          <p>
            Select a service and explore how it moves
            through the PhotoStreets workflow.
          </p>

        </header>

        <div className="service-grid">

          {services.map((item, index) => (
            <button
              key={item[1]}
              type="button"
              className={
                service === index
                  ? "service active"
                  : "service"
              }
              onClick={() => setService(index)}
            >

              <span className="service-icon">
                {item[0]}
              </span>

              <i className="service-arrow">
                ↗
              </i>

              <h3>
                {item[1]}
              </h3>

              <p>
                {item[2]}
              </p>

              <small>
                AVAILABLE THROUGH PHOTOSTREETS
              </small>

            </button>
          ))}

        </div>

        <div className="selected">

          <div>

            <small>
              SELECTED SERVICE
            </small>

            <b>
              {services[service][0]}{" "}
              {services[service][1]}
            </b>

          </div>

          <p>
            {services[service][2]}
          </p>

          <button
            type="button"
            onClick={openProjectModal}
          >
            Build this project →
          </button>

        </div>

      </section>

      {/* =====================================================
          WORKFLOW
      ===================================================== */}

      <section
        className="section"
        id="workflow"
      >

        <header>

          <div>

            <small>
              HOW IT WORKS
            </small>

            <h2>
              From brief to
              <br />
              <em>
                final asset.
              </em>
            </h2>

          </div>

          <p>
            A structured workflow keeps clients and
            production teams aligned at every stage.
          </p>

        </header>

        <div className="flow">

          <div className="flowbar">
            <i
              style={{
                width: `${(step / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>

          <div className="steps">

            {steps.map((item, index) => (
              <button
                type="button"
                className={
                  index === step
                    ? "active"
                    : ""
                }
                onClick={() => setStep(index)}
                key={item[0]}
              >

                <small>
                  {item[0]}
                </small>

                <span>
                  {item[3]}
                </span>

                <b>
                  {item[1]}
                </b>

                <p>
                  {item[2]}
                </p>

              </button>
            ))}

          </div>

          <div className="flow-detail">

            <strong>
              {steps[step][0]}
            </strong>

            <div>

              <small>
                CURRENT WORKFLOW STAGE
              </small>

              <h3>
                {steps[step][1]}
              </h3>

              <p>
                {steps[step][2]}
              </p>

            </div>

            <em>
              ● LIVE PROJECT FLOW
            </em>

          </div>

        </div>

      </section>

      {/* =====================================================
          PLATFORM
      ===================================================== */}

      <section
        className="section"
        id="platform"
      >

        <header>

          <div>

            <small>
              THE CLIENT WORKSPACE
            </small>

            <h2>
              Everything your
              <br />
              project{" "}
              <em>
                needs.
              </em>
            </h2>

          </div>

          <p>
            Projects, production, approvals and
            deliverables—designed around modern
            creative operations.
          </p>

        </header>

        <div className="platform">

          {/* DASHBOARD */}

          <div className="dashboard">

            <div className="dash-top">

              <b>
                <span>P</span>
                PhotoStreets
              </b>

              <small>
                CLIENT WORKSPACE
              </small>

            </div>

            <div className="dash-title">

              <div>

                <small>
                  PROJECT
                </small>

                <h3>
                  Summer Collection 2026
                </h3>

              </div>

              <b>
                IN PRODUCTION
              </b>

            </div>

            <div className="dash-metrics">

              <div>

                <small>
                  PROJECT PROGRESS
                </small>

                <strong>
                  68%
                </strong>

                <i>
                  <u />
                </i>

              </div>

              <div>

                <small>
                  APPROVALS
                </small>

                <strong>
                  04
                </strong>

                <span>
                  Waiting for review
                </span>

              </div>

              <div>

                <small>
                  DELIVERABLES
                </small>

                <strong>
                  26
                </strong>

                <span>
                  Assets ready
                </span>

              </div>

            </div>

            <div className="dash-bottom">

              <div>

                <small>
                  RECENT ACTIVITY
                </small>

                <p>
                  ✓ New product images uploaded
                  <em>
                    2m ago
                  </em>
                </p>

                <p>
                  ◉ Approval requested
                  <em>
                    18m ago
                  </em>
                </p>

                <p>
                  ↗ Production update added
                  <em>
                    1h ago
                  </em>
                </p>

              </div>

              <div>

                <small>
                  CONNECTED TEAM
                </small>

                <div className="avatars">

                  <i>AR</i>
                  <i>RK</i>
                  <i>PS</i>
                  <i>+</i>

                </div>

                <b>
                  4 members active
                </b>

                <span>
                  Production team connected
                </span>

              </div>

            </div>

          </div>

          {/* PLATFORM LIST */}

          <div className="platform-list">

            {platformItems.map((item) => (
              <div key={item[1]}>

                <span>
                  {item[0]}
                </span>

                <div>

                  <b>
                    {item[1]}
                  </b>

                  <p>
                    {item[2]}
                  </p>

                </div>

                <strong>
                  {item[3]}
                </strong>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          PROJECT BUILDER
      ===================================================== */}

      <section className="builder">

        <div>

          <small>
            START A PROJECT
          </small>

          <h2>
            Turn your idea into
            <br />
            a{" "}
            <em>
              production plan.
            </em>
          </h2>

          <p>
            Select what you need. PhotoStreets can
            organize the project, production requirements
            and next steps.
          </p>

          <div className="checks">
            ✓ Structured brief · ✓ Production planning
            <br />
            ✓ Team coordination · ✓ Review & approval
          </div>

        </div>

        <div className="builder-card">

          <small>
            PROJECT BUILDER · STEP 01 / 03
          </small>

          <h3>
            What are you creating?
          </h3>

          {services.slice(0, 4).map((item, index) => (
            <button
              type="button"
              className={
                service === index
                  ? "pick active"
                  : "pick"
              }
              key={item[1]}
              onClick={() => setService(index)}
            >

              <span>
                {item[0]}
              </span>

              {item[1]}

              <b>
                →
              </b>

            </button>
          ))}

          <button
            type="button"
            className="primary wide"
            onClick={openProjectModal}
          >
            Continue with{" "}
            {services[service][1]} →
          </button>

        </div>

      </section>

      {/* =====================================================
          CONSULTANCY
      ===================================================== */}

      <section
        className="contact"
        id="contact"
      >

        <div className="contact-copy">

          <small>
            PHOTOSTREETS CLIENT PORTAL
          </small>

          <h2>
            Ready to make your
            <br />
            <em>
              next project happen?
            </em>
          </h2>

          <p>
            Tell us what you are planning.
            Our production team can take it from
            requirement to final approved deliverables.
          </p>

          <div className="contact-steps">

            <b>
              01
              <span>
                Share your brief
              </span>
            </b>

            <b>
              02
              <span>
                Plan production
              </span>
            </b>

            <b>
              03
              <span>
                Create & approve
              </span>
            </b>

          </div>

          <button
            type="button"
            className="login-link"
            onClick={() => navigate("/login")}
          >
            Existing client? Login ↗
          </button>

        </div>

        {/* FORM */}

        <div className="form-card">

          {!sent ? (
            <>

              <small>
                APPLICATION CONSULTANCY
              </small>

              <h3>
                Let's plan your project.
              </h3>

              <p>
                Share your requirements and our
                team will help structure the right
                production approach.
              </p>

              <form onSubmit={submit}>

                <div className="row">

                  <label>
                    Full Name *
                    <input
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="Your full name"
                      autoComplete="name"
                    />
                  </label>

                  <label>
                    Company / Brand *
                    <input
                      name="company"
                      value={form.company}
                      onChange={change}
                      placeholder="Company or brand"
                      autoComplete="organization"
                    />
                  </label>

                </div>

                <div className="row">

                  <label>
                    Work Email *
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={change}
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </label>

                  <label>
                    Phone
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={change}
                      placeholder="+91 XXXXX XXXXX"
                      autoComplete="tel"
                    />
                  </label>

                </div>

                <div className="row">

                  <label>
                    Website / Brand Link
                    <input
                      name="website"
                      value={form.website}
                      onChange={change}
                      placeholder="https://yourbrand.com"
                      autoComplete="url"
                    />
                  </label>

                  <label>
                    Project Type *
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={change}
                    >
                      <option value="">
                        Select project type
                      </option>

                      {services.map((item) => (
                        <option
                          key={item[1]}
                          value={item[1]}
                        >
                          {item[1]}
                        </option>
                      ))}
                    </select>
                  </label>

                </div>

                <div className="row">

                  <label>
                    Estimated Budget
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={change}
                    >
                      <option value="">
                        Select budget range
                      </option>

                      <option>
                        ₹25,000 – ₹50,000
                      </option>

                      <option>
                        ₹50,000 – ₹1,00,000
                      </option>

                      <option>
                        ₹1,00,000 – ₹2,50,000
                      </option>

                      <option>
                        ₹2,50,000 – ₹5,00,000
                      </option>

                      <option>
                        ₹5,00,000+
                      </option>
                    </select>
                  </label>

                  <label>
                    Required Timeline
                    <select
                      name="timeline"
                      value={form.timeline}
                      onChange={change}
                    >
                      <option value="">
                        Select timeline
                      </option>

                      <option>
                        Within 1 week
                      </option>

                      <option>
                        1–2 weeks
                      </option>

                      <option>
                        2–4 weeks
                      </option>

                      <option>
                        1–2 months
                      </option>

                      <option>
                        Flexible
                      </option>
                    </select>
                  </label>

                </div>

                <label>
                  Application Requirement *

                  <textarea
                    name="details"
                    value={form.details}
                    onChange={change}
                    rows={6}
                    placeholder="Tell us about your products, quantity, content requirement, campaign, expected deliverables or timeline..."
                  />

                </label>

                {/* PAYMENT */}

                <div className="payment-section">

                  <div className="payment-heading">

                    <div>

                      <small>
                        PAYMENT PREFERENCE
                      </small>

                      <h4>
                        Preferred payment method
                      </h4>

                    </div>

                    <span>
                      Secure checkout
                    </span>

                  </div>

                  <div className="payment-grid">

                    {paymentMethods.map((method) => (
                      <button
                        type="button"
                        key={method[0]}
                        className={
                          paymentMethod === method[0]
                            ? "payment-option active"
                            : "payment-option"
                        }
                        onClick={() =>
                          selectPayment(method[0])
                        }
                      >

                        <span className="payment-icon">
                          {method[3]}
                        </span>

                        <span className="payment-content">

                          <strong>
                            {method[1]}
                          </strong>

                          <small>
                            {method[2]}
                          </small>

                        </span>

                        <span className="payment-radio">
                          {paymentMethod === method[0]
                            ? "✓"
                            : ""}
                        </span>

                      </button>
                    ))}

                  </div>

                  <div className="payment-note">

                    <span>
                      🔒
                    </span>

                    <p>
                      Payment details are handled through
                      the selected secure payment method.
                      PhotoStreets will confirm the final
                      project amount before payment.
                    </p>

                  </div>

                </div>

                <button
                  type="submit"
                  className="primary wide consultancy-submit"
                >
                  Continue to Payment →
                </button>

                <em className="form-security">
                  🔒 Your information stays secure and confidential.
                </em>

              </form>

            </>
          ) : (
            <div className="success">

              <strong>
                ✓
              </strong>

              <small>
                APPLICATION RECEIVED
              </small>

              <h3>
                Let's create something great.
              </h3>

              <p>
                Thanks {form.name}. Your application
                consultancy request has been received
                by PhotoStreets.
              </p>

              <div className="success-details">

                <span>
                  SERVICE
                  <b>
                    {form.projectType}
                  </b>
                </span>

                <span>
                  PAYMENT
                  <b>
                    {
                      paymentMethods.find(
                        (item) =>
                          item[0] === paymentMethod
                      )?.[1]
                    }
                  </b>
                </span>

              </div>

              <button
                type="button"
                onClick={resetApplication}
              >
                Submit another application →
              </button>

            </div>
          )}

        </div>

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="site-footer">

        <div className="footer-main">

          <div className="footer-brand">

            <img
              src="/logo/photostreets.png"
              alt="PhotoStreets"
            />

            <p>
              Creative production,
              <br />
              connected.
            </p>

          </div>

          <div className="footer-column">

            <h4>
              WHAT WE DO
            </h4>

            <a href="#services">
              Product Photography
            </a>

            <a href="#services">
              Video Production
            </a>

            <a href="#services">
              E-Commerce Content
            </a>

            <a href="#services">
              Brand Campaigns
            </a>

            <a href="#services">
              Social Content
            </a>

            <a href="#services">
              Creator / UGC
            </a>

            <h4 className="footer-subheading">
              TOOLS
            </h4>

            <a href="#platform">
              Project Management
            </a>

            <a href="#workflow">
              Review & Approval
            </a>

            <a href="#platform">
              Deliverable Management
            </a>

          </div>

          <div className="footer-column">

            <h4>
              CREATIVE CATEGORIES
            </h4>

            <a href="#services">
              Beauty & Skincare
            </a>

            <a href="#services">
              Health & Wellness
            </a>

            <a href="#services">
              Food & Beverage
            </a>

            <a href="#services">
              Clothing & Shoes
            </a>

            <a href="#services">
              Jewellery
            </a>

            <a href="#services">
              Pet Products
            </a>

            <a href="#services">
              Home & Garden
            </a>

            <a href="#services">
              Technology
            </a>

            <h4 className="footer-subheading">
              WHEREVER YOU SELL
            </h4>

            <a href="#platform">
              Amazon
            </a>

            <a href="#platform">
              Shopify
            </a>

            <a href="#platform">
              Etsy
            </a>

            <a href="#platform">
              Meta
            </a>

          </div>

          <div className="footer-column">

            <h4>
              PRODUCT
            </h4>

            <a href="#platform">
              Client Platform
            </a>

            <a href="#platform">
              Project Management
            </a>

            <a href="#platform">
              Approvals
            </a>

            <a href="#platform">
              Deliverables
            </a>

            <a href="#contact">
              Consultancy
            </a>

            <h4 className="footer-subheading">
              HOW IT WORKS
            </h4>

            <a href="#workflow">
              Production Workflow
            </a>

            <a href="#workflow">
              Review & Revisions
            </a>

            <a href="#workflow">
              Final Approval
            </a>

            <a href="#workflow">
              Asset Delivery
            </a>

          </div>

          <div className="footer-column">

            <h4>
              COMPANY
            </h4>

            <a href="#top">
              About PhotoStreets
            </a>

            <a href="#contact">
              Consultancy
            </a>

            <a href="#platform">
              Client Portal
            </a>

            <a href="#services">
              Services
            </a>

            <a href="#contact">
              Join the Collective
            </a>

            <h4 className="footer-subheading">
              SUPPORT
            </h4>

            <a href="mailto:support@photostreets.com">
              Contact Support
            </a>

            <a href="#contact">
              Help Center
            </a>

            <a href="#contact">
              Sales
            </a>

          </div>

        </div>

        {/* NEWSLETTER */}

        <div className="footer-newsletter">

          <div>

            <h3>
              the PhotoStreets
            </h3>

            <p>
              Get creative production insights,
              <br />
              updates and platform news.
            </p>

          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();

              alert(
                "Thanks! You have been added to the PhotoStreets updates."
              );
            }}
          >

            <input
              type="email"
              placeholder="Email*"
              required
            />

            <button type="submit">
              Sign up
            </button>

          </form>

        </div>

        {/* BOTTOM */}

        <div className="footer-bottom">

          <div className="footer-legal">

            <a href="#top">
              Privacy Policy
            </a>

            <a href="#top">
              Terms of Use
            </a>

            <a href="#top">
              Cookie Policy
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>

          <div className="footer-social">

            <span>
              @photostreets
            </span>

            <a
              href="#top"
              aria-label="Instagram"
            >
              ◎
            </a>

            <a
              href="#top"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="#top"
              aria-label="YouTube"
            >
              ▶
            </a>

          </div>

        </div>

        <div className="footer-copyright">
          © 2026 PhotoStreets · Client Creative Production Platform
        </div>

      </footer>

      {/* =====================================================
          PROJECT MODAL
      ===================================================== */}

      {modal && (
        <div
          className="modal-bg"
          onClick={closeProjectModal}
          role="presentation"
        >

          <div
            className="modal"
            onClick={(event) =>
              event.stopPropagation()
            }
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >

            <button
              type="button"
              className="modal-close"
              onClick={closeProjectModal}
              aria-label="Close"
            >
              ×
            </button>

            <small>
              START A PROJECT
            </small>

            <h3 id="project-modal-title">
              Let's get your production moving.
            </h3>

            <p>
              You selected{" "}
              <b>
                {services[service][1]}
              </b>
              . Continue to the application consultancy
              and tell us what you need.
            </p>

            <button
              type="button"
              className="primary wide"
              onClick={continueToConsultancy}
            >
              Continue to Application Consultancy →
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Application;