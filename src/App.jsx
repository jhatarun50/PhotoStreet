import { BrowserRouter, Routes, Route } from "react-router-dom";

// ======================================================
// PUBLIC / AUTH
// ======================================================

import Welcome from "./pages/Welcome/Welcome";
import Application from "./pages/Application/Application";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup/Signup";

// ======================================================
// CLIENT PORTAL
// ======================================================

import Home from "./pages/Client/Home";

import Projects from "./pages/Client/Projects/Projects";
import ActiveProjects from "./pages/Client/Projects/ActiveProjects/ActiveProjects";
import UpcomingProjects from "./pages/Client/Projects/UpcomingProjects/UpcomingProjects";
import CompletedProjects from "./pages/Client/Projects/CompletedProjects/CompletedProjects";

import ProjectDetails from "./pages/Client/ProjectDetails/ProjectDetails";

import Moodboard from "./pages/Client/Moodboard/Moodboard";
import Approvals from "./pages/Client/Approvals/Approvals";
import ApprovalReview from "./pages/Client/ApprovalReview/ApprovalReview";
import Deliverables from "./pages/Client/Deliverables/Deliverables";
import Messages from "./pages/Client/Messages/Messages";
import Notifications from "./pages/Client/Notifications/Notifications";
import Invoices from "./pages/Client/Invoices/Invoices";
import Profile from "./pages/Client/Profile/Profile";
import NewProject from "./pages/Client/NewProject/NewProject";

// ======================================================
// PAYMENT
// ======================================================

import PaymentOptions from "./pages/PaymentOptions/PaymentOptions";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ==================================================
            PUBLIC / MAIN WEBSITE
        ================================================== */}

        <Route path="/" element={<Application />} />

        {/* Keep Welcome available */}
        <Route path="/welcome" element={<Welcome />} />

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
    </BrowserRouter>
  );
}

export default App;