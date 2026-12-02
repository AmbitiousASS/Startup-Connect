import useApplications from "../../hooks/useApplications";
import useSavedInternships from "../../hooks/useSavedInternships";
import useInternships from "../../hooks/useInternships";

function DashboardStats() {
  const { applications } = useApplications();
  const { saved } = useSavedInternships();
  const { internships } = useInternships();

  const stats = [
    {
      title: "Applied",
      value: applications.length,
      color: "bg-blue-500",
    },
    {
      title: "Saved",
      value: saved.length,
      color: "bg-green-500",
    },
    {
      title: "Available",
      value: internships.length,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">

      {stats.map((item) => (

        <div
          key={item.title}
          className="bg-white rounded-3xl shadow p-6"
        >

          <div
            className={`h-3 w-16 rounded-full ${item.color}`}
          />

          <h2 className="text-4xl font-bold mt-5">
            {item.value}
          </h2>

          <p className="text-slate-500 mt-2">
            {item.title}
          </p>

        </div>

      ))}

    </div>
  );
}

export default DashboardStats;