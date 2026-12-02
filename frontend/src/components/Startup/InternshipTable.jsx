import { Trash2, Users, Edit3 } from "lucide-react";
import { Link } from "react-router-dom";
import useInternships from "../../hooks/useInternships";
import useApplications from "../../hooks/useApplications";
import useAuth from "../../hooks/useAuth";

function InternshipTable() {
  const {
    internships = [],
    deleteInternship,
  } = useInternships();

  const { applications = [] } = useApplications();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Filter internships to ONLY those belonging to the authenticated startup
  const myInternships = internships.filter(
    (internship) => internship.startupId === currentStartupId
  );

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this internship?"
    );

    if (confirmed) {
      deleteInternship(id);
    }
  }

  function getApplicantCount(internshipId) {
    return applications.filter((app) => app.internshipId === internshipId).length;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Posted Internships
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Showing postings for <span className="font-semibold text-blue-600">{user?.name || "Your Startup"}</span> ({currentStartupId})
          </p>
        </div>

        <Link
          to="/startup/post-internship"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition text-center"
        >
          + New Internship
        </Link>

      </div>

      {/* No internships */}
      {myInternships.length === 0 ? (

        <div className="text-center py-12 bg-slate-50 rounded-2xl">

          <p className="text-slate-500 mb-4">
            You haven't posted any internships yet under this account.
          </p>

          <Link
            to="/startup/post-internship"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold transition"
          >
            Post Your First Internship
          </Link>

        </div>

      ) : (

        /* Table */
        <div className="overflow-x-auto">

          <table className="w-full min-w-[600px]">

            <thead>

              <tr className="border-b text-slate-500">

                <th className="text-left py-4">
                  Role
                </th>

                <th className="text-center">
                  Applicants
                </th>

                <th className="text-center">
                  Status
                </th>

                <th className="text-center">
                  Stipend
                </th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {myInternships.map((job) => {
                const count = getApplicantCount(job.id);

                return (
                  <tr
                    key={job.id}
                    className="border-b hover:bg-slate-50 transition"
                  >

                    {/* Role */}
                    <td className="py-5">

                      <div>

                        <p className="font-semibold text-slate-900">
                          {job.role || "Untitled Internship"}
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                          {job.company || user?.name || "Startup"} • {job.location || "Remote"}
                        </p>

                      </div>

                    </td>

                    {/* Applicants */}
                    <td className="text-center">

                      <div className="flex justify-center items-center gap-2 text-slate-600">

                        <Users size={16} />

                        <span className="font-semibold">
                          {count}
                        </span>

                      </div>

                    </td>

                    {/* Status */}
                    <td className="text-center">

                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        {job.listingType || "Open"}
                      </span>

                    </td>

                    {/* Stipend */}
                    <td className="text-center font-medium text-slate-700">

                      {job.stipend || "Not specified"}

                    </td>

                    {/* Actions */}
                    <td>

                      <div className="flex justify-center gap-2">

                        <Link
                          to={`/startup/edit-internship/${job.id}`}
                          className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition"
                          title="Edit internship"
                        >
                          <Edit3 size={18} />
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(job.id)
                          }
                          className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition"
                          title="Delete internship"
                        >

                          <Trash2 size={18} />

                        </button>

                      </div>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default InternshipTable;