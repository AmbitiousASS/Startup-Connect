import { useState } from "react";
import useApplications from "../../hooks/useApplications";
import useAuth from "../../hooks/useAuth";

function ApplyButton({ internship }) {
  const { applyInternship, applications } =
    useApplications();

  const { user } = useAuth();

  const [message, setMessage] = useState("");

  const alreadyApplied = applications.some(
    (application) =>
      application.internshipId === internship.id &&
      application.studentId === user?.id
  );

  function handleApply() {
    if (!user) {
      setMessage(
        "Please login before applying."
      );
      return;
    }

    if (alreadyApplied) {
      setMessage(
        "You have already applied for this internship."
      );
      return;
    }

    applyInternship(internship);

    setMessage(
      "Application submitted successfully!"
    );
  }

  return (
    <div>

      <button
        onClick={handleApply}
        disabled={alreadyApplied}
        className={`px-6 py-3 rounded-xl font-semibold text-white ${
          alreadyApplied
            ? "bg-slate-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {alreadyApplied
          ? "Already Applied"
          : "Apply Now"}
      </button>

      {message && (
        <p className="mt-3 text-sm text-slate-600">
          {message}
        </p>
      )}

    </div>
  );
}

export default ApplyButton;