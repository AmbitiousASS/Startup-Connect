import {
  ShieldCheck,
  BrainCircuit,
  Briefcase,
  ArrowRight,
} from "lucide-react";

import logo from "../../assets/logo/logo.png";

function AuthBanner() {
  return (
    <div className="relative w-full h-full flex flex-col justify-center">

      {/* Background Blur */}

      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-10 right-10 w-60 h-60 bg-indigo-300 rounded-full blur-3xl opacity-20"></div>

      {/* Content */}

      <div className="relative z-10">

        <div className="flex items-center gap-4 mb-10">

          <img
            src={logo}
            alt="Startup Connect"
            className="w-20 h-20 object-contain"
          />

          <div>

            <h1 className="text-4xl font-bold text-slate-900">
              Startup Connect
            </h1>

            <p className="text-blue-600 font-semibold">
              AI Powered Internship Platform
            </p>

          </div>

        </div>

        <h2 className="text-5xl font-bold leading-tight text-slate-900">

          Launch Your Career

          <span className="text-blue-600">
            {" "}With Innovative Startups
          </span>

        </h2>

        <p className="mt-8 text-lg text-gray-600 leading-8">

          Discover verified startups, apply to exciting internships,
          improve your resume with AI and prepare for interviews —
          all from one platform.

        </p>

        {/* Features */}

        <div className="space-y-6 mt-12">

          <div className="flex items-center gap-4">

            <ShieldCheck className="text-blue-600" size={28} />

            <span className="text-lg font-medium">
              Verified Startup Partners
            </span>

          </div>

          <div className="flex items-center gap-4">

            <BrainCircuit className="text-blue-600" size={28} />

            <span className="text-lg font-medium">
              AI Resume & Interview Mentor
            </span>

          </div>

          <div className="flex items-center gap-4">

            <Briefcase className="text-blue-600" size={28} />

            <span className="text-lg font-medium">
              Exclusive Internship Opportunities
            </span>

          </div>

        </div>

        {/* Button */}

        <button className="mt-14 bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold text-lg">

          Explore Internships

          <ArrowRight size={22} />

        </button>

      </div>

    </div>
  );
}

export default AuthBanner;