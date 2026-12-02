import useApplications from "../../hooks/useApplications";
import useSavedInternships from "../../hooks/useSavedInternships";

function StudentStats() {
  const { applications } = useApplications();
  const { saved } = useSavedInternships();

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-10">

      <div className="bg-white rounded-3xl p-6 shadow">
        <h2 className="text-4xl font-bold">
          {applications.length}
        </h2>
        <p className="text-slate-500 mt-2">
          Applied Internships
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow">
        <h2 className="text-4xl font-bold">
          {saved.length}
        </h2>
        <p className="text-slate-500 mt-2">
          Saved Internships
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow">
        <h2 className="text-4xl font-bold">
          92%
        </h2>
        <p className="text-slate-500 mt-2">
          AI Resume Score
        </p>
      </div>

    </div>
  );
}

export default StudentStats;