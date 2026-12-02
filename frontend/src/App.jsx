import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import StudentRegister from "./pages/StudentRegister";
import Internships from "./pages/Internships";
import Startups from "./pages/Startups";
import AIMentor from "./pages/AIMentor";
import NotFound from "./pages/NotFound";

import StudentLogin from "./pages/StudentLogin";
import StudentOnboarding from "./pages/StudentOnboarding";
import InternshipDetails from "./pages/InternshipDetails";

import SavedInternships from "./pages/SavedInternships";
import AppliedInternships from "./pages/AppliedInternships";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import Alerts from "./pages/Alerts";

import DashboardLayout from "./pages/DashboardLayout";

import StartupLogin from "./pages/StartupLogin";
import StartupRegister from "./pages/StartupRegister";
import StartupDashboard from "./pages/StartupDashboard";
import PostInternship from "./pages/PostInternship";
import ApplicantDetails from "./pages/ApplicantDetails";

import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import InterviewSchedulerPage from "./pages/InterviewScheduler";
import OfferLetter from "./pages/OfferLetter";
import AIHiringInsightsPage from "./pages/AIHiringInsights";
import Pipeline from "./pages/Pipeline";

import Settings from "./pages/Settings";
import StartupProfile from "./pages/StartupProfile";
import ResumePreview from "./pages/ResumePreview";
import EditStartupProfile from "./pages/EditStartupProfile";
import CompanySettings from "./pages/CompanySettings";
import StartupNotifications from "./pages/StartupNotifications";
import Analytics from "./pages/Analytics";

import StudentLayout from "./layouts/StudentLayout";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import StudentSettings from "./pages/StudentSettings";
import StudentNotifications from "./pages/StudentNotifications";
import StudentResume from "./pages/StudentResume";
import EditStudentProfile from "./pages/EditStudentProfile";

import EditInternship from "./pages/EditInternship";

import ApplicantsTable from "./components/Startup/ApplicantsTable";



function App() {
  return (
    <BrowserRouter>

      <MainLayout>

        <Routes>

          {/* =========================
              PUBLIC PAGES
          ========================= */}

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/student/login"
            element={<StudentLogin />}
          />

          <Route
            path="/student/register"
            element={<StudentRegister />}
          />

          <Route
            path="/internships"
            element={<Internships />}
          />

          {/* IMPORTANT:
              View Details uses /internships/:id
          */}

          <Route
            path="/internships/:id"
            element={<InternshipDetails />}
          />

          <Route
            path="/startups"
            element={<Startups />}
          />

          <Route
            path="/ai-mentor"
            element={<AIMentor />}
          />

          <Route
            path="/ai"
            element={<AIMentor />}
          />

        

          <Route
            path="/onboarding"
            element={<StudentOnboarding />}
          />


          {/* =========================
              AUTHENTICATION
          ========================= */}

          <Route
            path="/startup/login"
            element={<StartupLogin />}
          />

          <Route
            path="/startup/register"
            element={<StartupRegister />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />


          {/* =========================
              STARTUP DASHBOARD
          ========================= */}

          <Route
            path="/startup/dashboard"
            element={<StartupDashboard />}
          />

          <Route
            path="/startup/post-internship"
            element={<PostInternship />}
          />

          <Route
            path="/startup/applicant/:id"
            element={<ApplicantDetails />}
          />

          <Route
            path="/startup/edit-internship/:id"
            element={<EditInternship />}
          />

          <Route
            path="/startup/applicants/:id"
            element={
              <div className="min-h-screen bg-slate-100 p-8">
                <ApplicantsTable
                  internshipId={
                    window.location.pathname
                      .split("/")
                      .pop()
                  }
                />
              </div>
            }
          />

          <Route
            path="/startup/interviews"
            element={<InterviewSchedulerPage />}
          />

          <Route
            path="/startup/offer-letter"
            element={<OfferLetter />}
          />

          <Route
            path="/startup/ai-insights"
            element={<AIHiringInsightsPage />}
          />

          <Route
            path="/startup/pipeline"
            element={<Pipeline />}
          />

          <Route
            path="/startup/profile"
            element={<StartupProfile />}
          />

          <Route
            path="/startup/edit-profile"
            element={<EditStartupProfile />}
          />

          <Route
            path="/startup/settings"
            element={<CompanySettings />}
          />

          <Route
            path="/startup/notifications"
            element={<StartupNotifications />}
          />

          <Route
            path="/startup/analytics"
            element={<Analytics />}
          />


          {/* =========================
              STUDENT PAGES
          ========================= */}

          <Route
            path="/student/dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="/student/profile"
            element={
              <StudentLayout>
                <StudentProfile />
              </StudentLayout>
            }
          />

          <Route
            path="/student/edit-profile"
            element={<EditStudentProfile />}
          />

          <Route
            path="/student/settings"
            element={<StudentSettings />}
          />

          <Route
            path="/student/notifications"
            element={<StudentNotifications />}
          />

          <Route
            path="/student/resume"
            element={<StudentResume />}
          />


          {/* =========================
              STUDENT DASHBOARD ROUTES
          ========================= */}

          <Route
            element={<DashboardLayout />}
          >

            <Route
              path="/dashboard"
              element={<StudentDashboard />}
            />

            <Route
              path="/profile"
              element={<StudentProfile />}
            />

            <Route
              path="/saved"
              element={<SavedInternships />}
            />

            <Route
              path="/applied"
              element={<AppliedInternships />}
            />

            <Route
              path="/resume-analyzer"
              element={<ResumeAnalyzer />}
            />

            <Route
              path="/alerts"
              element={<Alerts />}
            />

          </Route>


          {/* =========================
              OTHER PAGES
          ========================= */}

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/resume-preview"
            element={<ResumePreview />}
          />


          {/* =========================
              404
          ========================= */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </MainLayout>

    </BrowserRouter>
  );
}

export default App;