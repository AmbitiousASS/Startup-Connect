import internships from "../../data/internships";
import { Link } from "react-router-dom";
import {
  MapPin,
  IndianRupee,
  Sparkles,
  ArrowRight,
} from "lucide-react";

function RecommendedInternships() {
  return (
    <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-2xl font-bold text-slate-900">
            AI Recommended Internships
          </h2>

          <p className="text-slate-500 mt-2">
            Recommended based on your skills and resume.
          </p>

        </div>

        <Link
  to="/internships"
  className="text-blue-600 font-semibold hover:underline"
>
  View All
</Link>

      </div>

      <div className="space-y-5">

        {internships.map((job, index) => {

          const score = [96, 92, 88][index] || 85;

          return (

            <div
              key={job.id}
              className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition"
            >

              <div className="flex justify-between items-start">

                <div className="flex gap-5">

                  <img
                    src={job.logo}
                    alt={job.company}
                    className="h-14 w-14 rounded-xl object-contain"
                  />

                  <div>

                    <h3 className="text-xl font-bold text-slate-900">
                      {job.role}
                    </h3>

                    <p className="text-blue-600 font-medium">
                      {job.company}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">

                      <span className="flex items-center gap-1">
                        <MapPin size={16} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <IndianRupee size={16} />
                        {job.stipend}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="text-right">

                  <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">

                    <Sparkles size={18} />

                    {score}% Match

                  </div>

                </div>

              </div>

              <div className="flex flex-wrap gap-2 mt-6">

                {job.requirements?.map((skill) => (

                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm"
                  >
                    {skill}
                  </span>

                ))}

              </div>

              <div className="mt-6 flex justify-end">

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">

                  Apply Now

                  <ArrowRight size={18} />

                </button>

              </div>

            </div>

          );

        })}

      </div>

    </section>
  );
}

export default RecommendedInternships;