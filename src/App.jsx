import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome/Welcome";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup/Signup";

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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/home" element={<Home />} />

        <Route path="/projects" element={<Projects />} />
        <Route path="/active-projects" element={<ActiveProjects />} />
        <Route path="/upcoming-projects" element={<UpcomingProjects />} />
        <Route path="/completed-projects" element={<CompletedProjects />} />

        <Route path="/projects/:id" element={<ProjectDetails />} />

        <Route path="/moodboard" element={<Moodboard />} />

        <Route path="/approvals" element={<Approvals />} />
        <Route path="/approval-review/:id" element={<ApprovalReview />} />

        <Route path="/deliverables" element={<Deliverables />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/new-project" element={<NewProject />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;