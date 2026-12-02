import {
  MapPin,
  Briefcase,
  IndianRupee,
  Clock3,
  Building2,
  ExternalLink,
  BadgeCheck,
} from "lucide-react";

function StartupCard({ startup }) {
  return (
    <div className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

      {/* Top */}
      <div className="p-7">

        <div className="flex items-center justify-between">

          <img
            src={startup.logo}
            alt={startup.name}
            className="h-14 object-contain"
          />

          <span className="flex items-center gap-1 text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
            <BadgeCheck size={14} />
            Verified
          </span>

        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-900">
          {startup.name}
        </h2>

        <p className="text-blue-600 font-semibold mt-1">
          {startup.industry}
        </p>

        <p className="text-gray-600 text-sm mt-4 leading-6">
          {startup.description}
        </p>

      </div>

      {/* Details */}
      <div className="border-t border-slate-100 px-7 py-5 space-y-3">

        <div className="flex items-center gap-2 text-gray-700">
          <MapPin size={18} />
          {startup.location}
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <IndianRupee size={18} />
          {startup.stipend}
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Clock3 size={18} />
          {startup.duration}
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Building2 size={18} />
          {startup.workMode}
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Briefcase size={18} />
          {startup.interns} Open Internships
        </div>

      </div>

      {/* Buttons */}
      <div className="flex gap-3 p-6">

        <a
          href={startup.website}
          target="_blank"
          rel="noreferrer"
          className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-xl py-3 text-center font-semibold transition"
        >
          View Details
        </a>

        <button
          className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl py-3 text-white font-semibold transition"
        >
          Apply
        </button>

        <a
          href={startup.website}
          target="_blank"
          rel="noreferrer"
          className="w-12 flex items-center justify-center border rounded-xl hover:bg-slate-100"
        >
          <ExternalLink size={20} />
        </a>

      </div>

    </div>
  );
}

export default StartupCard;