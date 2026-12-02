import { Bookmark, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useApplications from "../../hooks/useApplications";
import useSavedInternships from "../../hooks/useSavedInternships";

function InternshipSidebar() {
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
const { saveInternship } = useSavedInternships();

function handleSave() {
  saveInternship({
    id: 1,
    company: "Zepto",
    role: "Frontend Developer Intern",
    location: "Bengaluru",
    stipend: "₹30,000/month",
  });

  navigate("/saved");
}

  return (
    <div className="space-y-6">

      <div className="bg-white rounded-3xl shadow-lg p-6">

        <button
          onClick={handleApply}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
        >
          <Send size={18} />
          Apply Now
        </button>

        <button
  onClick={handleSave}
  className="w-full mt-4 border border-blue-600 text-blue-600 py-3 rounded-xl font-semibold flex justify-center items-center gap-2 hover:bg-blue-50"
>
  <Bookmark size={18} />
  Save Internship
</button>

      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h2 className="text-xl font-bold mb-5">
          Internship Details
        </h2>

        <div className="space-y-4 text-slate-600">

          <div>
            <strong>Duration</strong>
            <p>6 Months</p>
          </div>

          <div>
            <strong>Stipend</strong>
            <p>₹30,000/month</p>
          </div>

          <div>
            <strong>Mode</strong>
            <p>Onsite</p>
          </div>

          <div>
            <strong>Location</strong>
            <p>Bengaluru</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default InternshipSidebar;