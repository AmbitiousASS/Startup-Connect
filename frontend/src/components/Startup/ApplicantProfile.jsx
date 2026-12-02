import {
  User,
  Mail,
  Briefcase,
  Calendar,
  CheckCircle,
  XCircle,
  ShieldAlert,
  ArrowLeft,
  UserCheck,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import useApplications from "../../hooks/useApplications";
import useInternships from "../../hooks/useInternships";
import useAuth from "../../hooks/useAuth";

function ApplicantProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const { internships } = useInternships();

  const {
    applications,
    updateStatus,
  } = useApplications();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Get all internship IDs owned by this startup
  const myInternshipIds = internships
    .filter((internship) => internship.startupId === currentStartupId)
    .map((internship) => internship.id);

  const application = applications.find(
    (item) => String(item.id) === String(id)
  );

  if (!application) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

        <div className="bg-white rounded-3xl p-10 text-center shadow-sm max-w-md w-full">

          <h1 className="text-2xl font-bold text-slate-900">
            Applicant Not Found
          </h1>

          <p className="text-slate-500 mt-2 text-sm">
            This application does not exist.
          </p>

          <Link
            to="/startup/dashboard"
            className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold transition"
          >
            Back to Dashboard
          </Link>

        </div>

      </div>
    );
  }

  // Strict tenant authorization check:
  const isAuthorized =
    application.startupId === currentStartupId ||
    myInternshipIds.includes(application.internshipId);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

        <div className="bg-white rounded-3xl p-10 text-center shadow-sm max-w-md w-full border border-rose-100">

          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={32} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Access Denied
          </h1>

          <p className="text-slate-500 mt-3 text-sm leading-6">
            You do not have permission to view candidate applications belonging to another startup.
          </p>

          <Link
            to="/startup/dashboard"
            className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold transition text-sm"
          >
            Back to My Dashboard
          </Link>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-5xl mx-auto">

        <Link
          to="/startup/dashboard"
          className="text-blue-600 font-semibold"
        >
          ← Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-sm p-8 mt-6">

          <div className="flex flex-col md:flex-row md:justify-between gap-6">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">

                <User
                  size={38}
                  className="text-blue-600"
                />

              </div>

              <div>

                <h1 className="text-3xl font-bold">
                  {application.studentName}
                </h1>

                <p className="text-slate-500 mt-1">
                  {application.studentEmail}
                </p>

              </div>

            </div>

            <div>

              <span
                className={`px-4 py-2 rounded-full font-semibold ${
                  application.status ===
                  "Shortlisted"
                    ? "bg-green-100 text-green-700"
                    : application.status ===
                      "Rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {application.status}
              </span>

            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-5 mt-10">

            <div className="bg-slate-50 rounded-2xl p-5">

              <div className="flex items-center gap-3">

                <Briefcase
                  size={20}
                  className="text-blue-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Applied Role
                  </p>

                  <p className="font-semibold">
                    {application.role}
                  </p>

                </div>

              </div>

            </div>

            <div className="bg-slate-50 rounded-2xl p-5">

              <div className="flex items-center gap-3">

                <Calendar
                  size={20}
                  className="text-blue-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Applied Date
                  </p>

                  <p className="font-semibold">
                    {application.appliedDate}
                  </p>

                </div>

              </div>

            </div>

            <div className="bg-slate-50 rounded-2xl p-5">

              <div className="flex items-center gap-3">

                <Mail
                  size={20}
                  className="text-blue-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <p className="font-semibold">
                    {application.studentEmail}
                  </p>

                </div>

              </div>

            </div>

            <div className="bg-slate-50 rounded-2xl p-5">

              <div className="flex items-center gap-3">

                <Briefcase
                  size={20}
                  className="text-blue-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Company
                  </p>

                  <p className="font-semibold">
                    {application.company}
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="mt-10">

            <h2 className="text-2xl font-bold">
              Application Actions
            </h2>

            <div className="flex flex-wrap gap-4 mt-5">

              <button
                onClick={() =>
                  updateStatus(
                    application.id,
                    "Shortlisted"
                  )
                }
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
              >
                <CheckCircle size={20} />
                Shortlist Student
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    application.id,
                    "Rejected"
                  )
                }
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold"
              >
                <XCircle size={20} />
                Reject Application
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ApplicantProfile;