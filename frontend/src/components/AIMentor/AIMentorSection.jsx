import aiFeatures from "../../data/aiFeatures";
import AIFeatureCard from "../ui/AIFeatureCard";

function AIMentorSection() {
  return (
    <section
  id="ai-mentor"
  className="py-24 bg-slate-50"
>

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold">
            AI Powered
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mt-6">
            AI Career Mentor
          </h2>

          <p className="text-gray-600 text-lg mt-5 max-w-3xl mx-auto">
            Get personalized career guidance powered by AI. Improve your resume,
            prepare for interviews, generate cover letters, and discover the
            right internships—all in one place.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {aiFeatures.map((feature) => (
            <AIFeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default AIMentorSection;