import { useState } from "react";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import useApplications from "../hooks/useApplications";
import useInternships from "../hooks/useInternships";
import useAuth from "../hooks/useAuth";

function InterviewScheduler() {
  const { applications } = useApplications();
  const { internships } = useInternships();
  const { user } = useAuth();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  // Filter internships owned strictly by this startup
  const myInternshipIds = internships
    .filter((internship) => internship.startupId === currentStartupId)
    .map((internship) => internship.id);

  // Filter shortlisted applications belonging strictly to this startup
  const shortlisted = applications.filter(
    (app) =>
      (app.startupId === currentStartupId ||
        myInternshipIds.includes(app.internshipId)) &&
      app.status === "Shortlisted"
  );

  const [selectedApplicant, setSelectedApplicant] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [interviewLink, setInterviewLink] = useState("https://meet.google.com/xyz-test");
  const [success, setSuccess] = useState(false);

  function handleSchedule(e) {
    e.preventDefault();

    if (!selectedApplicant || !date || !time) {
      return;
    }

    setSuccess(true);
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-3xl mx-auto">

        <Link
          to="/startup/dashboard"
          className="text-slate-500 hover:text-blue-600 font-medium text-sm inline-flex items-center gap-1 mb-6"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-slate-900">
            Schedule Interview
          </h1>

          <p className="text-slate-500 mt-2">
            Schedule an interview with shortlisted candidates for <span className="font-semibold text-blue-600">{user?.name || "Your Startup"}</span> ({currentStartupId}).
          </p>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">

          {success && (

            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl mb-6">
              <p className="font-semibold">✓ Interview invitation sent successfully!</p>
              <p className="text-sm text-green-700 mt-1">
                Candidate will receive email confirmation with meeting coordinates.
              </p>
            </div>

          )}

          {shortlisted.length === 0 ? (

            <div className="text-center py-10">
              <p className="text-slate-500 mb-4">
                No candidates are currently marked as "Shortlisted" for {user?.name || "this startup"}.
              </p>
              <Link
                to="/startup/pipeline"
                className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition"
              >
                Go to Pipeline & Shortlist Candidates
              </Link>
            </div>

          ) : (

            <form
              onSubmit={handleSchedule}
              className="space-y-6"
            >

              <div>

                <label className="font-medium text-slate-700 text-sm">
                  Select Shortlisted Candidate
                </label>

                <select
                  value={selectedApplicant}
                  onChange={(e) =>
                    setSelectedApplicant(
                      e.target.value
                    )
                  }
                  required
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3 bg-white"
                >

                  <option value="">
                    -- Choose candidate --
                  </option>

                  {shortlisted.map(
                    (app) => (

                      <option
                        key={app.id}
                        value={app.id}
                      >
                        {app.studentName ||
                          "Student Candidate"}{" "}
                        ({app.role})
                      </option>

                    )
                  )}

                </select>

              </div>

              <div className="grid md:grid-cols-2 gap-4">

                <div>

                  <label className="font-medium text-slate-700 text-sm flex items-center gap-2">
                    <Calendar size={16} className="text-blue-600" />
                    Interview Date
                  </label>

                  <input
                    type="date"
                    value={date}
                    onChange={(e) =>
                      setDate(e.target.value)
                    }
                    required
                    className="w-full mt-2 border border-slate-200 rounded-xl p-3"
                  />

                </div>

                <div>

                  <label className="font-medium text-slate-700 text-sm flex items-center gap-2">
                    <Clock size={16} className="text-blue-600" />
                    Interview Time
                  </label>

                  <input
                    type="time"
                    value={time}
                    onChange={(e) =>
                      setTime(e.target.value)
                    }
                    required
                    className="w-full mt-2 border border-slate-200 rounded-xl p-3"
                  />

                </div>

              </div>

              <div>
                <label className="font-medium text-slate-700 text-sm">
                  Meeting URL / Platform
                </label>

                <input
                  type="url"
                  value={interviewLink}
                  onChange={(e) => setInterviewLink(e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold shadow-sm transition"
              >
                Schedule & Send Invite
              </button>

            </form>

          )}

        </div>

      </div>

    </div>
  );
}

export default InterviewScheduler;