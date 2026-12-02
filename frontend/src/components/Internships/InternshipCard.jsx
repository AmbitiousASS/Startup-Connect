import { Bookmark, MapPin, Clock, IndianRupee, Check } from "lucide-react";
import { Link } from "react-router-dom";
import useApplications from "../../hooks/useApplications";
import useSavedInternships from "../../hooks/useSavedInternships";
import useAuth from "../../hooks/useAuth";

function InternshipCard({ internship }) {
  const { applications = [], applyInternship } = useApplications();
  const { user } = useAuth();

  const {
    saveInternship,
    removeSavedInternship,
    isSaved,
  } = useSavedInternships();

  const saved = isSaved(internship.id);

  const currentStudentId = user?.id || "student-1";

  const alreadyApplied = applications.some(
    (application) =>
      (String(application.internshipId) === String(internship.id) ||
       String(application.id) === String(internship.id)) &&
      (application.studentId === currentStudentId ||
       (user?.email && application.studentEmail === user.email))
  );

  function handleApply() {
    if (alreadyApplied) {
      return;
    }

    applyInternship(internship);
  }

  function handleSave() {
    if (saved) {
      removeSavedInternship(internship.id);
    } else {
      saveInternship(internship);
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition duration-300 p-6 border border-slate-100">

      {/* Header */}

      <div className="flex justify-between items-start">

        <div className="flex gap-4">

          <img
            src={
              internship.logo ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                internship.company || "Startup"
              )}&background=2563eb&color=fff&bold=true`
            }
            alt={internship.company}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                internship.company || "Startup"
              )}&background=2563eb&color=fff&bold=true`;
            }}
            className="w-14 h-14 rounded-xl object-contain border bg-white p-1"
          />

          <div>

            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900">
                {internship.role}
              </h3>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <p className="text-slate-500 font-medium">
                {internship.company}
              </p>

              {internship.isVerified ? (
                <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ✓ Verified
                </span>
              ) : (
                <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  Demo Listing
                </span>
              )}
            </div>

          </div>

        </div>

        {/* Save */}

        <button
          type="button"
          onClick={handleSave}
          className={`p-2 rounded-lg transition ${
            saved
              ? "text-blue-600 bg-blue-50"
              : "text-slate-500 hover:text-blue-600 hover:bg-slate-100"
          }`}
          title={saved ? "Remove saved internship" : "Save internship"}
        >
          <Bookmark
            size={21}
            fill={saved ? "currentColor" : "none"}
          />
        </button>

      </div>

      {/* Information */}

      <div className="grid grid-cols-2 gap-4 mt-6 text-sm text-slate-600">

        <div className="flex items-center gap-2">
          <MapPin size={17} />
          {internship.location}
        </div>

        <div className="flex items-center gap-2">
          <Clock size={17} />
          {internship.duration}
        </div>

        <div className="flex items-center gap-2">
          <IndianRupee size={17} />
          {internship.stipend}
        </div>

        <div>
          Mode: {internship.mode}
        </div>

      </div>

      {/* Description */}

      <p className="mt-6 text-slate-600 leading-relaxed">
        {internship.description}
      </p>

      {/* Skills */}

      <div className="flex flex-wrap gap-2 mt-5">

        {internship.requirements?.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}

      </div>

      {/* Bottom */}

      <div className="border-t mt-6 pt-5 flex justify-between items-center">

        <div>

          <p className="text-sm text-slate-400">
            AI Match
          </p>

          <p className="font-bold text-green-600">
            {internship.aiMatch || 85}% match
          </p>

        </div>

        <div className="flex gap-3">

          {/* VIEW DETAILS */}

          <Link
            to={`/internships/${internship.id}`}
            className="border border-slate-200 hover:bg-slate-50 px-4 py-2 rounded-xl font-semibold transition"
          >
            View Details
          </Link>

          {/* APPLY */}

          <button
            type="button"
            onClick={handleApply}
            disabled={alreadyApplied}
            className={`px-5 py-2 rounded-xl font-semibold text-white transition-colors duration-200 flex items-center justify-center gap-1.5 ${
              alreadyApplied
                ? "bg-green-600 hover:bg-green-600 cursor-default shadow-sm"
                : "bg-blue-600 hover:bg-blue-700 active:scale-95 cursor-pointer shadow-sm"
            }`}
          >
            {alreadyApplied ? (
              <>
                <Check size={16} className="stroke-[2.5]" />
                <span>Applied</span>
              </>
            ) : (
              "Apply"
            )}
          </button>

        </div>

      </div>

    </div>
  );
}

export default InternshipCard;