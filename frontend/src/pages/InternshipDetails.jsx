import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, IndianRupee, Check } from "lucide-react";
import useInternships from "../hooks/useInternships";
import useApplications from "../hooks/useApplications";
import useAuth from "../hooks/useAuth";

function InternshipDetails() {
  const { id } = useParams();

  const { internships } = useInternships();
  const { applications = [], applyInternship } = useApplications();
  const { user } = useAuth();

  const internship = internships.find(
    (item) => String(item.id) === String(id)
  );

  // If internship doesn't exist
  if (!internship) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="text-center">

          <h1 className="text-4xl font-bold text-slate-900">
            Internship Not Found
          </h1>

          <p className="text-slate-500 mt-3">
            Sorry, this internship could not be found.
          </p>

          <Link
            to="/internships"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
          >
            <ArrowLeft size={18} />
            Back to Internships
          </Link>

        </div>
      </div>
    );
  }

  const currentStudentId = user?.id || "student-1";

  const alreadyApplied = applications.some(
    (application) =>
      (String(application.internshipId) === String(internship.id) ||
       String(application.id) === String(internship.id)) &&
      (application.studentId === currentStudentId ||
       (user?.email && application.studentEmail === user.email))
  );

  function handleApply() {
    if (!alreadyApplied) {
      applyInternship(internship);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">

      <div className="max-w-6xl mx-auto px-6">

        {/* Back button */}

        <Link
          to="/internships"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium mb-8"
        >
          <ArrowLeft size={18} />
          Back to Internships
        </Link>

        {/* Main card */}

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-10">

          {/* Header */}

          <div className="flex flex-col md:flex-row justify-between gap-8">

            <div className="flex gap-5">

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
                className="w-20 h-20 rounded-2xl object-contain border border-slate-200 bg-white p-2"
              />

              <div>

                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                  {internship.role}
                </h1>

                <div className="flex items-center gap-3 mt-2">
                  <p className="text-xl text-slate-500 font-medium">
                    {internship.company}
                  </p>

                  {internship.isVerified ? (
                    <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      ✓ Verified Opportunity
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      Demo Listing
                    </span>
                  )}
                </div>

                <span className="inline-block mt-4 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                  {internship.category}
                </span>

              </div>

            </div>

            {/* Apply button */}

            <div className="flex items-start">

              <button
                onClick={handleApply}
                disabled={alreadyApplied}
                className={`px-8 py-3 rounded-xl text-white font-semibold transition-colors duration-200 flex items-center gap-2 ${
                  alreadyApplied
                    ? "bg-green-600 hover:bg-green-600 cursor-default shadow-sm"
                    : "bg-blue-600 hover:bg-blue-700 active:scale-95 cursor-pointer shadow-sm"
                }`}
              >
                {alreadyApplied ? (
                  <>
                    <Check size={18} className="stroke-[2.5]" />
                    <span>Applied</span>
                  </>
                ) : (
                  "Apply Now"
                )}
              </button>

            </div>

          </div>

          {/* Internship information */}

          <div className="grid sm:grid-cols-3 gap-5 mt-10">

            <div className="bg-slate-50 rounded-2xl p-5">

              <MapPin
                size={22}
                className="text-blue-600"
              />

              <p className="text-sm text-slate-400 mt-3">
                Location
              </p>

              <p className="font-semibold text-slate-800 mt-1">
                {internship.location}
              </p>

            </div>

            <div className="bg-slate-50 rounded-2xl p-5">

              <Clock
                size={22}
                className="text-blue-600"
              />

              <p className="text-sm text-slate-400 mt-3">
                Duration
              </p>

              <p className="font-semibold text-slate-800 mt-1">
                {internship.duration}
              </p>

            </div>

            <div className="bg-slate-50 rounded-2xl p-5">

              <IndianRupee
                size={22}
                className="text-blue-600"
              />

              <p className="text-sm text-slate-400 mt-3">
                Stipend
              </p>

              <p className="font-semibold text-slate-800 mt-1">
                {internship.stipend}
              </p>

            </div>

          </div>

          {/* Description */}

          <div className="mt-12">

            <h2 className="text-2xl font-bold text-slate-900">
              About the Internship
            </h2>

            <p className="text-slate-600 leading-8 mt-4">
              {internship.description}
            </p>

          </div>

          {/* Required skills */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold text-slate-900">
              Required Skills
            </h2>

            <div className="flex flex-wrap gap-3 mt-5">

              {internship.requirements &&
                internship.requirements.map(
                  (skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  )
                )}

            </div>

          </div>

          {/* Work mode */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold text-slate-900">
              Work Mode
            </h2>

            <p className="text-slate-600 mt-3">
              {internship.mode}
            </p>

          </div>

          {/* AI Match */}

          <div className="mt-10 bg-green-50 rounded-2xl p-6">

            <p className="text-sm text-green-600 font-medium">
              AI Compatibility
            </p>

            <p className="text-3xl font-bold text-green-700 mt-1">
              {internship.aiMatch || 85}%
            </p>

            <p className="text-green-700 mt-1">
              This internship matches your profile based on
              your skills and interests.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default InternshipDetails;