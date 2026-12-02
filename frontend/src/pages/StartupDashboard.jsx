import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useInternships from "../hooks/useInternships";
import useApplications from "../hooks/useApplications";

import InternshipTable from "../components/Startup/InternshipTable";
import ApplicantsTable from "../components/Startup/ApplicantsTable";

function StartupDashboard() {
  const { user } = useAuth();

  const { internships = [] } = useInternships();
  const { applications = [] } = useApplications();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Filter internships owned strictly by this startup
  const myInternships = internships.filter(
    (internship) => internship.startupId === currentStartupId
  );

  const myInternshipIds = myInternships.map(
    (internship) => internship.id
  );

  // Filter applications received strictly for this startup's postings
  const myApplications = applications.filter(
    (application) =>
      application.startupId === currentStartupId ||
      myInternshipIds.includes(application.internshipId)
  );

  const shortlisted = myApplications.filter(
    (application) =>
      application.status === "Shortlisted"
  ).length;

  const selected = myApplications.filter(
    (application) =>
      application.status === "Selected"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-900">
                Welcome, {user?.name || "Startup Recruiter"} 👋
              </h1>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                Tenant: {currentStartupId}
              </span>
            </div>

            <p className="text-slate-500 mt-2">
              Managing isolated candidate pipeline & job postings for {user?.name || "your startup"}.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/startup/pipeline"
              className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl font-medium text-sm transition"
            >
              Recruitment Pipeline
            </Link>
            <Link
              to="/startup/post-internship"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition shadow-sm"
            >
              + Post Internship
            </Link>
          </div>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

            <p className="text-slate-500 text-sm font-medium">
              Posted Internships
            </p>

            <h2 className="text-4xl font-bold text-slate-900 mt-2">
              {myInternships.length}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Only your active listings
            </p>

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

            <p className="text-slate-500 text-sm font-medium">
              Total Applicants
            </p>

            <h2 className="text-4xl font-bold text-indigo-600 mt-2">
              {myApplications.length}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Strictly for your openings
            </p>

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

            <p className="text-slate-500 text-sm font-medium">
              Shortlisted
            </p>

            <h2 className="text-4xl font-bold text-amber-600 mt-2">
              {shortlisted}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Candidates in interview stage
            </p>

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

            <p className="text-slate-500 text-sm font-medium">
              Selected / Hired
            </p>

            <h2 className="text-4xl font-bold text-emerald-600 mt-2">
              {selected}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Final offers extended
            </p>

          </div>

        </div>

        {/* Internship and Applicant sections */}
        <div className="space-y-8">

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <InternshipTable />
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <ApplicantsTable />
          </div>

        </div>

      </div>
    </div>
  );
}

export default StartupDashboard;