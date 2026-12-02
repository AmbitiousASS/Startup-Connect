import { useState } from "react";
import { FileText, Download, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import useApplications from "../hooks/useApplications";
import useInternships from "../hooks/useInternships";
import useAuth from "../hooks/useAuth";

function OfferLetter() {
  const { applications } = useApplications();
  const { internships } = useInternships();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Filter internships owned strictly by this startup
  const myInternshipIds = internships
    .filter((internship) => internship.startupId === currentStartupId)
    .map((internship) => internship.id);

  // Filter selected candidates belonging strictly to this startup
  const selected = applications.filter(
    (app) =>
      (app.startupId === currentStartupId ||
        myInternshipIds.includes(app.internshipId)) &&
      app.status === "Selected"
  );

  const [applicant, setApplicant] = useState("");
  const [salary, setSalary] = useState("₹30,000/month");
  const [joiningDate, setJoiningDate] = useState("");
  const [generated, setGenerated] = useState(false);

  function generateOffer(e) {
    e.preventDefault();

    if (!applicant || !salary || !joiningDate) {
      return;
    }

    setGenerated(true);
  }

  const selectedStudent = selected.find(
    (app) => String(app.id) === String(applicant)
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-5xl mx-auto">

        <Link
          to="/startup/dashboard"
          className="text-slate-500 hover:text-blue-600 font-medium text-sm inline-flex items-center gap-1 mb-6"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-slate-900">
            Generate Offer Letter
          </h1>

          <p className="text-slate-500 mt-2">
            Generate an official internship offer letter for selected candidates of <span className="font-semibold text-blue-600">{user?.name || "Your Startup"}</span> ({currentStartupId}).
          </p>

        </div>

        {!generated ? (

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">

            {selected.length === 0 ? (

              <div className="text-center py-10">
                <p className="text-slate-500 mb-4">
                  No candidates are currently marked as "Selected" for {user?.name || "this startup"}.
                </p>
                <Link
                  to="/startup/pipeline"
                  className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition"
                >
                  Review Pipeline & Select Candidates
                </Link>
              </div>

            ) : (

              <form
                onSubmit={generateOffer}
                className="space-y-6"
              >

                <div>

                  <label className="font-medium text-slate-700 text-sm">
                    Selected Candidate
                  </label>

                  <select
                    value={applicant}
                    onChange={(e) =>
                      setApplicant(
                        e.target.value
                      )
                    }
                    required
                    className="w-full mt-2 border border-slate-200 rounded-xl p-3 bg-white"
                  >

                    <option value="">
                      -- Select candidate --
                    </option>

                    {selected.map(
                      (app) => (

                        <option
                          key={app.id}
                          value={app.id}
                        >
                          {app.studentName ||
                            "Student"}{" "}
                          - {app.role}
                        </option>

                      )
                    )}

                  </select>

                </div>

                <div>

                  <label className="font-medium text-slate-700 text-sm">
                    Monthly Stipend
                  </label>

                  <input
                    type="text"
                    value={salary}
                    onChange={(e) =>
                      setSalary(
                        e.target.value
                      )
                    }
                    placeholder="₹30,000/month"
                    required
                    className="w-full mt-2 border border-slate-200 rounded-xl p-3"
                  />

                </div>

                <div>

                  <label className="font-medium text-slate-700 text-sm">
                    Joining Date
                  </label>

                  <input
                    type="date"
                    value={joiningDate}
                    onChange={(e) =>
                      setJoiningDate(
                        e.target.value
                      )
                    }
                    required
                    className="w-full mt-2 border border-slate-200 rounded-xl p-3"
                  />

                </div>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold shadow-sm transition"
                >
                  Generate Offer Letter
                </button>

              </form>

            )}

          </div>

        ) : (

          <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100">

            <div className="flex justify-between items-center mb-8">

              <div className="flex items-center gap-3">

                <FileText
                  className="text-blue-600"
                  size={28}
                />

                <h2 className="text-2xl font-bold text-slate-900">
                  Internship Offer Letter
                </h2>

              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGenerated(false)}
                  className="text-slate-600 hover:bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-sm font-medium transition"
                >
                  Edit Details
                </button>

                <button
                  onClick={() =>
                    window.print()
                  }
                  className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
                >
                  <Download size={18} />
                  Print / Save PDF
                </button>
              </div>

            </div>

            <div className="border border-slate-200 rounded-2xl p-8 bg-slate-50/50">

              <div className="flex justify-between items-start border-b border-slate-200 pb-6 mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-blue-600">
                    {user?.name || selectedStudent?.company || "Startup Connect Partner"}
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">Official Internship Offer Letter</p>
                </div>
                <p className="text-xs text-slate-400">Date: {new Date().toLocaleDateString("en-GB")}</p>
              </div>

              <p className="mt-4 text-slate-800">
                Dear{" "}
                <strong>
                  {selectedStudent?.studentName ||
                    "Candidate"}
                </strong>,
              </p>

              <p className="mt-4 text-slate-600 leading-7">
                On behalf of <strong>{user?.name || selectedStudent?.company || "our startup"}</strong>, we are delighted to offer you an internship position as <strong>{selectedStudent?.role}</strong>. We were thoroughly impressed by your skills, background, and enthusiasm during the interview process.
              </p>

              <div className="mt-6 p-5 bg-white border border-slate-200 rounded-xl space-y-2 text-sm">

                <p>
                  <strong>Role:</strong>{" "}
                  {selectedStudent?.role}
                </p>

                <p>
                  <strong>Stipend:</strong>{" "}
                  {salary}
                </p>

                <p>
                  <strong>Joining Date:</strong>{" "}
                  {joiningDate}
                </p>

                <p>
                  <strong>Candidate Email:</strong>{" "}
                  {selectedStudent?.studentEmail}
                </p>

              </div>

              <p className="mt-6 text-slate-600 leading-7">
                We look forward to having you as part of our high-growth team and are confident that this experience will be mutually beneficial and rewarding.
              </p>

              <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-end">

                <div>
                  <p className="font-semibold text-slate-900">
                    Authorized Signatory
                  </p>

                  <p className="text-slate-500 text-sm">
                    {user?.name || "Startup Team"}
                  </p>
                </div>

                <div className="text-right text-xs text-slate-400">
                  Verification ID: SC-OFFER-{selectedStudent?.id || "001"}
                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default OfferLetter;