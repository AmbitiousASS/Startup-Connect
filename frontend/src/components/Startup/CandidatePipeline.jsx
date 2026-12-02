import {
  FileText,
  Brain,
  CheckCircle,
  Calendar,
  Briefcase,
  Award,
} from "lucide-react";

const steps = [
  {
    title: "Applied",
    icon: FileText,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "AI Screening",
    icon: Brain,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Shortlisted",
    icon: CheckCircle,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Interview",
    icon: Calendar,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Offer",
    icon: Briefcase,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Hired",
    icon: Award,
    color: "bg-emerald-100 text-emerald-600",
  },
];

function CandidatePipeline() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mt-8">

      <h2 className="text-2xl font-bold mb-8">
        Recruitment Pipeline
      </h2>

      <div className="grid md:grid-cols-6 gap-4">

        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="text-center"
            >
              <div
                className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${step.color}`}
              >
                <Icon size={28} />
              </div>

              <p className="mt-3 font-semibold">
                {step.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CandidatePipeline;