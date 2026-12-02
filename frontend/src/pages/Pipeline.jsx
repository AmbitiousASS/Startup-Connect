import {
  Clock,
  CheckCircle,
  XCircle,
  UserCheck,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

import useApplications from "../hooks/useApplications";
import useInternships from "../hooks/useInternships";
import useAuth from "../hooks/useAuth";

function Pipeline() {
  const { applications } = useApplications();
  const { internships } = useInternships();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Filter internships owned strictly by this startup
  const myInternshipIds = internships
    .filter((internship) => internship.startupId === currentStartupId)
    .map((internship) => internship.id);

  // Filter applications received strictly for this startup's postings
  const myApplications = applications.filter(
    (application) =>
      application.startupId === currentStartupId ||
      myInternshipIds.includes(application.internshipId)
  );

  const applied = myApplications.filter(
    (app) => app.status === "Applied"
  );

  const shortlisted = myApplications.filter(
    (app) => app.status === "Shortlisted"
  );

  const selected = myApplications.filter(
    (app) => app.status === "Selected"
  );

  const rejected = myApplications.filter(
    (app) => app.status === "Rejected"
  );

  const columns = [
    {
      title: "Applied",
      data: applied,
      icon: Clock,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Shortlisted",
      data: shortlisted,
      icon: CheckCircle,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Selected",
      data: selected,
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Rejected",
      data: rejected,
      icon: XCircle,
      color: "bg-rose-100 text-rose-700",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

          <div>
            <div className="flex items-center gap-3">
              <Link
                to="/startup/dashboard"
                className="text-slate-500 hover:text-blue-600 font-medium text-sm inline-flex items-center gap-1"
              >
                <ArrowLeft size={16} /> Dashboard
              </Link>
            </div>

            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              Recruitment Pipeline
            </h1>

            <p className="text-slate-500 mt-1">
              Tracking candidates strictly for <span className="font-semibold text-blue-600">{user?.name || "Your Startup"}</span> ({currentStartupId}).
            </p>
          </div>

          <span className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 shadow-sm">
            Total In Pipeline: {myApplications.length}
          </span>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {columns.map((column) => {

            const Icon = column.icon;

            return (

              <div
                key={column.title}
                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col"
              >

                <div className="flex justify-between items-center mb-5">

                  <div className="flex items-center gap-2">

                    <div
                      className={`p-2.5 rounded-xl ${column.color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <h2 className="font-bold text-slate-900">
                      {column.title}
                    </h2>

                  </div>

                  <span className="font-bold px-2.5 py-0.5 rounded-full text-xs bg-slate-100 text-slate-700">
                    {column.data.length}
                  </span>

                </div>

                <div className="space-y-3 flex-1">

                  {column.data.length === 0 ? (

                    <div className="py-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      <p className="text-xs text-slate-400">
                        No candidates in this stage
                      </p>
                    </div>

                  ) : (

                    column.data.map((app) => (

                      <Link
                        key={app.id}
                        to={`/startup/applicant/${app.id}`}
                        className="block bg-slate-50 hover:bg-blue-50/50 border border-slate-100 hover:border-blue-200 rounded-2xl p-4 transition group"
                      >

                        <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition">
                          {app.studentName ||
                            "Student Candidate"}
                        </p>

                        <p className="text-xs text-slate-500 mt-1 font-medium">
                          {app.role}
                        </p>

                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-200/60 text-xs text-slate-400">
                          <span>{app.studentEmail}</span>
                          <span className="text-blue-600 font-semibold group-hover:underline">View →</span>
                        </div>

                      </Link>

                    ))

                  )}

                </div>

              </div>

            );
          })}

        </div>

      </div>

    </div>
  );
}

export default Pipeline;