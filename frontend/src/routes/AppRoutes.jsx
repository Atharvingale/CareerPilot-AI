import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Home from "../pages/Home.jsx";
import InterviewPrep from "../pages/InterviewPrep.jsx";
import Profile from "../pages/Profile.jsx";
import ResumeUpload from "../pages/ResumeUpload.jsx";

function AppRoutes() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<ResumeUpload />} />
          <Route path="/interview" element={<InterviewPrep />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default AppRoutes;
