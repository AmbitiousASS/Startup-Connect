import { Brain } from "lucide-react";

const insights = [
  "Frontend internships receive 42% more applications.",
  "Candidates with React projects are shortlisted more often.",
  "Resume score above 80 increases interview chances.",
  "Morning interview slots have higher acceptance rates.",
];

function AIHiringInsights() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border p-8">

        <div className="flex items-center gap-3 mb-8">

          <Brain size={34} className="text-purple-600" />

          <h1 className="text-4xl font-bold">
            AI Hiring Insights
          </h1>

        </div>

        <div className="space-y-5">

          {insights.map((item) => (
            <div
              key={item}
              className="bg-purple-50 border border-purple-100 rounded-2xl p-5"
            >
              {item}
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default AIHiringInsights;