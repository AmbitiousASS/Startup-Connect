import { Link } from "react-router-dom";
import useApplications from "../../hooks/useApplications";
import useInternships from "../../hooks/useInternships";
import useAuth from "../../hooks/useAuth";

function ApplicantsTable({ internshipId = null }) {
  const { applications, updateStatus } = useApplications();
  const { internships } = useInternships();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Get all internship IDs owned by this startup
  const myInternshipIds = internships
    .filter((internship) => internship.startupId === currentStartupId)
    .map((internship) => internship.id);

  // Filter applications belonging strictly to this startup
  const myApplications = applications.filter((app) => {
    const matchesStartup =
      app.startupId === currentStartupId ||
      myInternshipIds.includes(app.internshipId);

    if (!matchesStartup) return false;

    // If a specific internship ID is selected, filter further
    if (internshipId) {
      return String(app.internshipId) === String(internshipId);
    }

    return true;
  });

  function getStatusBadge(status) {
    switch (status) {
      case "Shortlisted":
        return "bg-yellow-100 text-yellow-800 border border-yellow-300";
      case "Selected":
        return "bg-green-100 text-green-800 border border-green-300";
      case "Rejected":
        return "bg-red-100 text-red-800 border border-red-300";
      default:
        return "bg-blue-100 text-blue-800 border border-blue-300";
    }
  }

  return (
    <div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Recent Applicants
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Managing candidates for <span className="font-semibold text-blue-600">{user?.name || "Your Startup"}</span> ({currentStartupId})
          </p>
        </div>

        <span className="bg-blue-50 text-blue-700 border border-blue-200 px-4 py-1.5 rounded-xl font-semibold text-sm">
          {myApplications.length} Applicants
        </span>

      </div>

      {myApplications.length === 0 ? (

        <div className="bg-slate-50 rounded-2xl p-10 text-center">

          <p className="text-slate-500">
            No applications received for this startup's postings yet.
          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px]">

            <thead>

              <tr className="border-b text-slate-500 text-sm">

                <th className="text-left py-4">
                  Student Name
                </th>

                <th className="text-left">
                  Role Applied
                </th>

                <th className="text-left">
                  Applied Date
                </th>

                <th className="text-center">
                  Status
                </th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {myApplications.map((app) => (

                <tr
                  key={app.id}
                  className="border-b hover:bg-slate-50 transition"
                >

                  <td className="py-5">

                    <Link
                      to={`/startup/applicant/${app.id}`}
                      className="font-semibold text-slate-900 hover:text-blue-600 transition"
                    >
                      {app.studentName || "Student Candidate"}
                    </Link>

                    <div className="text-sm text-slate-500">
                      {app.studentEmail || "student@example.com"}
                    </div>

                  </td>

                  <td>
                    <span className="font-medium text-slate-800">
                      {app.role}
                    </span>
                    <span className="block text-xs text-slate-400">
                      {app.company}
                    </span>
                  </td>

                  <td className="text-sm text-slate-600">
                    {app.appliedDate || "Recently"}
                  </td>

                  <td className="text-center">

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(app.status)}`}>
                      {app.status}
                    </span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-2">

                      <Link
                        to={`/startup/applicant/${app.id}`}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        Profile
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            app.id,
                            "Shortlisted"
                          )
                        }
                        className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        Shortlist
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            app.id,
                            "Selected"
                          )
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        Select
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            app.id,
                            "Rejected"
                          )
                        }
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        Reject
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default ApplicantsTable;