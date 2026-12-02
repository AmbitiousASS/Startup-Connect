import { Bookmark, ArrowRight } from "lucide-react";

function SavedInternshipCard({ internship }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-2xl font-bold">
            {internship.role}
          </h2>

          <p className="text-blue-600 font-semibold mt-1">
            {internship.company}
          </p>

        </div>

        <Bookmark
          className="text-blue-600"
          fill="currentColor"
        />

      </div>

      <div className="mt-6 space-y-2 text-slate-600">

        <p>📍 {internship.location}</p>

        <p>💰 {internship.stipend}</p>

        <p>🧠 AI Match : {internship.aiMatch}%</p>

      </div>

      <div className="flex gap-4 mt-8">

        <button className="flex-1 border border-red-500 text-red-500 py-3 rounded-xl hover:bg-red-50 transition">
          Remove
        </button>

        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex justify-center items-center gap-2 transition">

          Apply

          <ArrowRight size={18} />

        </button>

      </div>

    </div>
  );
}

export default SavedInternshipCard;