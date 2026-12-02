import {
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Brain,
} from "lucide-react";

function AIResumeAnalysis() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

      <div className="flex items-center gap-3 mb-8">

        <Brain className="text-blue-600" size={32} />

        <div>

          <h2 className="text-2xl font-bold">
            AI Resume Analysis
          </h2>

          <p className="text-slate-500">
            Generated automatically using AI.
          </p>

        </div>

      </div>

      {/* Overall Score */}

      <div className="bg-blue-50 rounded-2xl p-6 mb-8">

        <h3 className="text-lg font-semibold">
          Overall Match
        </h3>

        <div className="text-5xl font-bold text-blue-600 mt-3">
          96%
        </div>

      </div>

      {/* Skills */}

      <div className="grid md:grid-cols-2 gap-8">

        <div>

          <h3 className="font-bold text-lg mb-4">
            Strengths
          </h3>

          <div className="space-y-3">

            <div className="flex gap-3">
              <CheckCircle className="text-green-600" />
              Strong Java Fundamentals
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600" />
              Excellent Spring Boot Knowledge
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600" />
              React Projects Available
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600" />
              Good Problem Solving
            </div>

          </div>

        </div>

        <div>

          <h3 className="font-bold text-lg mb-4">
            Missing Skills
          </h3>

          <div className="space-y-3">

            <div className="flex gap-3">
              <AlertTriangle className="text-yellow-500" />
              Docker
            </div>

            <div className="flex gap-3">
              <AlertTriangle className="text-yellow-500" />
              Kubernetes
            </div>

            <div className="flex gap-3">
              <AlertTriangle className="text-yellow-500" />
              AWS Deployment
            </div>

          </div>

        </div>

      </div>

      {/* Recommendation */}

      <div className="mt-10 bg-green-50 rounded-2xl p-6">

        <div className="flex gap-3">

          <TrendingUp className="text-green-600" />

          <div>

            <h3 className="font-bold text-lg text-green-700">
              AI Recommendation
            </h3>

            <p className="mt-2 text-slate-700">
              Highly Recommended for Interview.
              Candidate matches the internship requirements
              exceptionally well.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AIResumeAnalysis;