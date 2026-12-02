import { useNavigate } from "react-router-dom";
import useApplications from "../../hooks/useApplications";

function ApplicationSection() {
  const navigate = useNavigate();
  const { applyInternship } = useApplications();

  function handleApply() {
    applyInternship({
      id: Date.now(),
      company: "Zepto",
      role: "Frontend Developer Intern",
      status: "Applied",
      appliedOn: new Date().toLocaleDateString(),
    });

    navigate("/applied");
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">
      <h2 className="text-2xl font-bold">
        Ready to Apply?
      </h2>

      <p className="text-slate-500 mt-3">
        Your resume will be analyzed by AI before submitting your application.
      </p>

      <button
        onClick={handleApply}
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
      >
        Apply Now
      </button>
    </div>
  );
}

export default ApplicationSection;