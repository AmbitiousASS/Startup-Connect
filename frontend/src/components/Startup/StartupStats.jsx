import {
  Briefcase,
  Users,
  CheckCircle,
  Clock,
  UserCheck,
} from "lucide-react";
import useInternships from "../../hooks/useInternships";
import useApplications from "../../hooks/useApplications";
import useAuth from "../../hooks/useAuth";

function StartupStats() {
  const { internships = [] } = useInternships();
  const { applications = [] } = useApplications();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Filter internships owned by this startup
  const myInternships = internships.filter(
    (item) => item.startupId === currentStartupId
  );
  const myInternshipIds = myInternships.map((item) => item.id);

  // Filter applications received for this startup's postings
  const myApplications = applications.filter(
    (app) =>
      app.startupId === currentStartupId ||
      myInternshipIds.includes(app.internshipId)
  );

  const shortlistedCount = myApplications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const selectedCount = myApplications.filter(
    (app) => app.status === "Selected"
  ).length;

  const pendingReviewCount = myApplications.filter(
    (app) => app.status === "Applied"
  ).length;

  const dynamicStats = [
    {
      title: "Active Internships",
      value: myInternships.length,
      icon: Briefcase,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Applications",
      value: myApplications.length,
      icon: Users,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Shortlisted",
      value: shortlistedCount,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Hired / Selected",
      value: selectedCount,
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

      {dynamicStats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6"
          >
            <div className="flex justify-between items-center">

              <div>

                <p className="text-slate-500 text-sm font-medium">
                  {item.title}
                </p>

                <h2 className="text-4xl font-bold mt-2 text-slate-900">
                  {item.value}
                </h2>

              </div>

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color}`}
              >
                <Icon size={28} />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StartupStats;