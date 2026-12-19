import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Landing page is the entry route — loaded eagerly. Every other route is
// code-split so first paint only downloads/parses the landing bundle;
// portal/auth/payment chunks (JS + their CSS) load on demand.
import Application from "./pages/Application/Application";

const Welcome = lazy(() => import("./pages/Welcome/Welcome"));
const Login = lazy(() => import("./pages/Auth/Login"));
const Signup = lazy(() => import("./pages/Auth/Signup/Signup"));
const PaymentOptions = lazy(() => import("./pages/PaymentOptions/PaymentOptions"));
const ServicePage = lazy(() => import("./pages/Services/ServicePage"));
const LegalPage = lazy(() => import("./pages/Legal/LegalPage"));
const ContactPage = lazy(() => import("./pages/Contact/ContactPage"));

const Home = lazy(() => import("./pages/Client/Home"));
const Projects = lazy(() => import("./pages/Client/Projects/Projects"));
const ActiveProjects = lazy(() => import("./pages/Client/Projects/ActiveProjects/ActiveProjects"));
const UpcomingProjects = lazy(() => import("./pages/Client/Projects/UpcomingProjects/UpcomingProjects"));
const CompletedProjects = lazy(() => import("./pages/Client/Projects/CompletedProjects/CompletedProjects"));
const ProjectDetails = lazy(() => import("./pages/Client/ProjectDetails/ProjectDetails"));
const Moodboard = lazy(() => import("./pages/Client/Moodboard/Moodboard"));
const Approvals = lazy(() => import("./pages/Client/Approvals/Approvals"));
const ApprovalReview = lazy(() => import("./pages/Client/ApprovalReview/ApprovalReview"));
const Deliverables = lazy(() => import("./pages/Client/Deliverables/Deliverables"));
const Messages = lazy(() => import("./pages/Client/Messages/Messages"));
const Notifications = lazy(() => import("./pages/Client/Notifications/Notifications"));
const Invoices = lazy(() => import("./pages/Client/Invoices/Invoices"));
const Profile = lazy(() => import("./pages/Client/Profile/Profile"));
const NewProject = lazy(() => import("./pages/Client/NewProject/NewProject"));

function RouteFallback() {
  return <main aria-hidden="true" style={{ minHeight: "100vh", background: "#0b0b0b" }} />;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
      <Routes>

        {/* ==================================================
            PUBLIC / MAIN WEBSITE
        ================================================== */}

        <Route path="/" element={<Application />} />

        {/* Keep Welcome available */}
        <Route path="/welcome" element={<Welcome />} />

        {/* Service landing pages (data-driven, one template) */}
        <Route path="/services/:slug" element={<ServicePage />} />

        {/* Legal + contact pages */}
        <Route path="/privacy-policy" element={<LegalPage slug="privacy-policy" />} />
        <Route path="/terms-of-use" element={<LegalPage slug="terms-of-use" />} />
        <Route path="/cookie-policy" element={<LegalPage slug="cookie-policy" />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* ==================================================
            AUTHENTICATION
        ================================================== */}

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ==================================================
            PAYMENT
        ================================================== */}

        <Route
          path="/payment-options"
          element={<PaymentOptions />}
        />

        {/* ==================================================
            CLIENT PORTAL - MAIN ROUTES
        ================================================== */}

        <Route path="/home" element={<Home />} />

        <Route path="/projects" element={<Projects />} />

        <Route
          path="/active-projects"
          element={<ActiveProjects />}
        />

        <Route
          path="/upcoming-projects"
          element={<UpcomingProjects />}
        />

        <Route
          path="/completed-projects"
          element={<CompletedProjects />}
        />

        <Route
          path="/projects/:id"
          element={<ProjectDetails />}
        />

        <Route path="/moodboard" element={<Moodboard />} />

        <Route path="/approvals" element={<Approvals />} />

        <Route
          path="/approval-review/:id"
          element={<ApprovalReview />}
        />

        <Route path="/deliverables" element={<Deliverables />} />

        <Route path="/messages" element={<Messages />} />

        <Route
          path="/notifications"
          element={<Notifications />}
        />

        <Route path="/invoices" element={<Invoices />} />

        <Route path="/profile" element={<Profile />} />

        <Route
          path="/new-project"
          element={<NewProject />}
        />

        {/* ==================================================
            CLIENT PREFIX ROUTES
            Backend/API compatible URLs
        ================================================== */}

        <Route path="/client/home" element={<Home />} />

        <Route
          path="/client/projects"
          element={<Projects />}
        />

        <Route
          path="/client/projects/:id"
          element={<ProjectDetails />}
        />

        <Route
          path="/client/active-projects"
          element={<ActiveProjects />}
        />

        <Route
          path="/client/upcoming-projects"
          element={<UpcomingProjects />}
        />

        <Route
          path="/client/completed-projects"
          element={<CompletedProjects />}
        />

        <Route
          path="/client/moodboard"
          element={<Moodboard />}
        />

        <Route
          path="/client/approvals"
          element={<Approvals />}
        />

        <Route
          path="/client/approval-review/:id"
          element={<ApprovalReview />}
        />

        <Route
          path="/client/deliverables"
          element={<Deliverables />}
        />

        <Route
          path="/client/messages"
          element={<Messages />}
        />

        <Route
          path="/client/notifications"
          element={<Notifications />}
        />

        <Route
          path="/client/invoices"
          element={<Invoices />}
        />

        <Route
          path="/client/profile"
          element={<Profile />}
        />

        <Route
          path="/client/new-project"
          element={<NewProject />}
        />

      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;