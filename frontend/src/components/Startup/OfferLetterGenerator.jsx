import { FileText } from "lucide-react";

function OfferLetterGenerator() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border p-8">

        <div className="flex items-center gap-3 mb-8">
          <FileText size={34} className="text-blue-600" />
          <h1 className="text-4xl font-bold">
            Offer Letter Generator
          </h1>
        </div>

        <input
          className="w-full border rounded-xl p-3 mb-5"
          placeholder="Candidate Name"
        />

        <input
          className="w-full border rounded-xl p-3 mb-5"
          placeholder="Internship Role"
        />

        <input
          className="w-full border rounded-xl p-3 mb-5"
          placeholder="Monthly Stipend"
        />

        <textarea
          rows="8"
          className="w-full border rounded-xl p-3"
          placeholder="Offer Letter..."
        />

        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl">
          Generate Offer Letter
        </button>

      </div>

    </div>
  );
}

export default OfferLetterGenerator;