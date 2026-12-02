import {
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  Building2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import useApplications from "../hooks/useApplications";
import useAuth from "../hooks/useAuth";

function AppliedInternships() {
  const { applications = [] } = useApplications();
  const { user } = useAuth();

  // If student is logged in, show their own applications (or all student mock apps if guest)
  const myApplications = user?.role === "student" || user?.id?.startsWith("student-")
    ? applications.filter(
        (app) =>
          app.studentId === user.id ||
          app.studentEmail === user.email ||
          app.studentId === "student-1"
      )
    : applications;

  function getStatusStyle(status) {
    if (status === "Shortlisted") {
      return "bg-amber-100 text-amber-800 border border-amber-300";
    }

    if (status === "Selected") {
      return "bg-emerald-100 text-emerald-800 border border-emerald-300";
    }

    if (status === "Rejected") {
      return "bg-rose-100 text-rose-800 border border-rose-300";
    }

    return "bg-blue-100 text-blue-800 border border-blue-300";
  }

  function getStatusIcon(status) {
    if (status === "Selected") {
      return <CheckCircle size={16} />;
    }

    if (status === "Rejected") {
      return <XCircle size={16} />;
    }

    return <Clock size={16} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      <div className="max-w-5xl mx-auto">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Applied Internships
            </h1>

            <p className="text-slate-500 mt-1 text-sm">
              Track the status of your internship applications in real-time.
            </p>
          </div>

          <Link
            to="/internships"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition shadow-sm"
          >
            Browse 50+ Internships
          </Link>

        </div>

        {myApplications.length === 0 ? (

          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">

            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={32} />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              No Applications Submitted Yet
            </h2>

            <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto">
              Explore 50 verified startup internships across India and submit your application with 1-click.
            </p>

            <Link
              to="/internships"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition"
            >
              Explore Openings
            </Link>

          </div>

        ) : (

          <div className="space-y-4">

            {myApplications.map((application) => (

              <div
                key={application.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:border-slate-200 transition"
              >

                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">

                  <div>

                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold text-slate-900">
                        {application.role}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-blue-600 font-semibold text-sm">
                      <Building2 size={16} />
                      <span>{application.company}</span>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                      <span>Applied on: <strong>{application.appliedDate || "Recent"}</strong></span>
                      <span>•</span>
                      <span>Application ID: SC-{application.id}</span>
                    </div>

                  </div>

                  <div className="flex sm:flex-col items-start sm:items-end justify-between gap-3">

                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(
                        application.status
                      )}`}
                    >
                      {getStatusIcon(
                        application.status
                      )}

                      {application.status}
                    </span>

                    <Link
                      to={`/internships/${application.internshipId}`}
                      className="text-xs text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center gap-1"
                    >
                      View Internship Details <ArrowRight size={12} />
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default AppliedInternships;