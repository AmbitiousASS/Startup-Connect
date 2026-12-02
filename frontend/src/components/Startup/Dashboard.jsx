import useApplications from "../../hooks/useApplications";
import useInternships from "../../hooks/useInternships";
import useAuth from "../../hooks/useAuth";

function Dashboard() {
  const { internships = [] } = useInternships();
  const { applications = [] } = useApplications();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  const myInternships = internships.filter(
    (item) => item.startupId === currentStartupId
  );
  const myInternshipIds = myInternships.map((item) => item.id);

  const myApplications = applications.filter(
    (app) =>
      app.startupId === currentStartupId ||
      myInternshipIds.includes(app.internshipId)
  );

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-10">

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

        <h2 className="text-4xl font-bold text-slate-900">
          {myInternships.length}
        </h2>

        <p className="text-slate-500 mt-2 font-medium">
          Posted Internships
        </p>

      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

        <h2 className="text-4xl font-bold text-indigo-600">
          {myApplications.length}
        </h2>

        <p className="text-slate-500 mt-2 font-medium">
          Applications
        </p>

      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

        <h2 className="text-4xl font-bold text-emerald-600">
          Active
        </h2>

        <p className="text-slate-500 mt-2 font-medium">
          Hiring Status
        </p>

      </div>

    </div>
  );
}

export default Dashboard;