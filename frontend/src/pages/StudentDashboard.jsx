import { Link } from "react-router-dom";
import useApplications from "../hooks/useApplications";
import useInternships from "../hooks/useInternships";
import useAuth from "../hooks/useAuth";

function StudentDashboard() {
  const { applications = [] } = useApplications();
  const { internships = [] } = useInternships();
  const { user } = useAuth();

  const myApplications = applications.filter(
    (application) => application.studentId === user?.id
  );

  const shortlisted = myApplications.filter(
    (application) => application.status === "Shortlisted"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome, {user?.name || "Student"} 👋
          </h1>

          <p className="text-slate-500 mt-2">
            Find internships and manage your applications.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              {myApplications.length}
            </h2>

            <p className="text-slate-500 mt-2">
              My Applications
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              {shortlisted}
            </h2>

            <p className="text-slate-500 mt-2">
              Shortlisted
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              {internships.length}
            </h2>

            <p className="text-slate-500 mt-2">
              Available Internships
            </p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-8 shadow-sm">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-4">

            <Link
              to="/internships"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Find Internships
            </Link>

            <Link
              to="/applied"
              className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-3 rounded-xl font-semibold transition"
            >
              My Applications
            </Link>

            <Link
              to="/student/profile"
              className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-3 rounded-xl font-semibold transition"
            >
              My Profile
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;