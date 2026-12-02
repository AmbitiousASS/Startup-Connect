import useApplications from "../../hooks/useApplications";
import useInternships from "../../hooks/useInternships";
import useAuth from "../../hooks/useAuth";

function CompanyStatistics() {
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
    <div className="grid md:grid-cols-3 gap-6">

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">

        <h2 className="text-4xl font-bold text-blue-600">
          {myInternships.length}
        </h2>

        <p className="mt-2 text-slate-500 font-medium">
          Active Internships
        </p>

      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">

        <h2 className="text-4xl font-bold text-green-600">
          {myApplications.length}
        </h2>

        <p className="mt-2 text-slate-500 font-medium">
          Total Candidates
        </p>

      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">

        <h2 className="text-4xl font-bold text-purple-600">
          Active
        </h2>

        <p className="mt-2 text-slate-500 font-medium">
          Hiring Status
        </p>

      </div>

    </div>
  );
}

export default CompanyStatistics;