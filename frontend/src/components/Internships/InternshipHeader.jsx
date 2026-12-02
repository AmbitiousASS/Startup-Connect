import { MapPin, IndianRupee, Clock3, Briefcase } from "lucide-react";

function InternshipHeader() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <div className="flex flex-col md:flex-row justify-between gap-8">

        <div className="flex gap-6">

          <img
            src="/icon.svg"
            alt="Company Logo"
            className="w-24 h-24 rounded-2xl border p-3"
          />

          <div>

            <h1 className="text-4xl font-bold">
              Software Engineer Intern
            </h1>

            <p className="text-blue-600 text-xl mt-2 font-semibold">
              Zepto
            </p>

            <div className="flex flex-wrap gap-6 mt-6 text-slate-600">

              <div className="flex items-center gap-2">
                <MapPin size={18} />
                Bengaluru
              </div>

              <div className="flex items-center gap-2">
                <IndianRupee size={18} />
                ₹30,000 / month
              </div>

              <div className="flex items-center gap-2">
                <Clock3 size={18} />
                6 Months
              </div>

              <div className="flex items-center gap-2">
                <Briefcase size={18} />
                Onsite
              </div>

            </div>

          </div>

        </div>

        <div className="bg-green-100 text-green-700 rounded-2xl p-6 text-center min-w-45">

          <h2 className="text-lg font-semibold">
            AI Match Score
          </h2>

          <h1 className="text-5xl font-bold mt-3">
            91%
          </h1>

        </div>

      </div>

    </div>
  );
}

export default InternshipHeader;
