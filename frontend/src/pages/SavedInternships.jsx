import { Bookmark, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import useSaved from "../hooks/useSaved";
import useAuth from "../hooks/useAuth";

function SavedInternships() {
  const {
    savedInternships,
    toggleSave,
  } = useSaved();

  const { user } = useAuth();

  const mySavedInternships =
    savedInternships.filter(
      (item) => item.studentId === user?.id
    );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold">
          Saved Internships
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Internships you saved for later.
        </p>

        {mySavedInternships.length === 0 ? (

          <div className="bg-white rounded-3xl p-10 text-center">

            <Bookmark
              size={45}
              className="mx-auto text-slate-400"
            />

            <h2 className="text-xl font-bold mt-4">
              No saved internships
            </h2>

            <p className="text-slate-500 mt-2">
              Save internships that you want to apply
              for later.
            </p>

            <Link
              to="/internships"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Browse Internships
            </Link>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 gap-6">

            {mySavedInternships.map((internship) => (

              <div
                key={internship.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200"
              >

                <div className="flex justify-between gap-4">

                  <div>

                    <h2 className="text-xl font-bold">
                      {internship.role}
                    </h2>

                    <p className="text-slate-600 mt-1">
                      {internship.company}
                    </p>

                  </div>

                  <button
                    onClick={() =>
                      toggleSave(internship)
                    }
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={20} />
                  </button>

                </div>

                <div className="mt-5 text-sm text-slate-500 space-y-2">

                  <p>
                    📍 {internship.location}
                  </p>

                  <p>
                    💰 {internship.stipend}
                  </p>

                  <p>
                    🕒 {internship.duration}
                  </p>

                </div>

                <Link
                  to={`/internship/${internship.internshipId}`}
                  className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
                >
                  View Internship
                </Link>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default SavedInternships;