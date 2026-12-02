import { User, Mail, Phone } from "lucide-react";

function PersonalInfoForm({ formData, handleChange, nextStep }) {
  return (
    <div>

      <h2 className="text-3xl font-bold text-slate-900">
        Personal Information
      </h2>

      <p className="text-slate-500 mt-2">
        Tell us about yourself.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {/* Full Name */}

        <div className="relative">

          <User
            size={20}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Email */}

        <div className="relative">

          <Mail
            size={20}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Phone */}

        <div className="relative">

          <Phone
            size={20}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

      </div>

      <div className="flex justify-end mt-10">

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

export default PersonalInfoForm;