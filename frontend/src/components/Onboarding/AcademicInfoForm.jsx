import { GraduationCap, Calendar, Award } from "lucide-react";

function AcademicInfoForm({
  formData,
  handleChange,
  nextStep,
  prevStep,
}) {
  return (
    <div>

      <h2 className="text-3xl font-bold text-slate-900">
        Academic Information
      </h2>

      <p className="text-slate-500 mt-2">
        Just a few academic details.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {/* Degree */}

        <div className="relative">

          <GraduationCap
            size={20}
            className="absolute left-4 top-4 text-slate-400"
          />

          <select
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Degree</option>
            <option>B.Tech</option>
            <option>B.E.</option>
            <option>BCA</option>
            <option>MCA</option>
            <option>M.Tech</option>
          </select>

        </div>

        {/* Branch */}

        <div>

          <input
            type="text"
            name="branch"
            placeholder="Branch (IT, CSE, AI, etc.)"
            value={formData.branch}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* Graduation Year */}

        <div className="relative">

          <Calendar
            size={20}
            className="absolute left-4 top-4 text-slate-400"
          />

          <select
            name="graduationYear"
            value={formData.graduationYear}
            onChange={handleChange}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Graduation Year</option>

            <option>2026</option>
            <option>2027</option>
            <option>2028</option>
            <option>2029</option>

          </select>

        </div>

        {/* CGPA */}

        <div className="relative">

          <Award
            size={20}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="number"
            step="0.01"
            min="0"
            max="10"
            name="cgpa"
            placeholder="CGPA"
            value={formData.cgpa}
            onChange={handleChange}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

      </div>

      <div className="flex justify-between mt-10">

        <button
          onClick={prevStep}
          className="px-8 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
        >
          Back
        </button>

        <button
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
        >
          Next →
        </button>

      </div>

    </div>
  );
}

export default AcademicInfoForm;