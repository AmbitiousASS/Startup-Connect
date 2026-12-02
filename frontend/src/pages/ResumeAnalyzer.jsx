import { useState } from "react";
import {
  CheckCircle,
  AlertCircle,
  FileText,
} from "lucide-react";

import useResume from "../hooks/useResume";

function ResumeAnalyzer() {
  const { resume } = useResume();

  const [analyzed, setAnalyzed] =
    useState(false);

  const [score, setScore] =
    useState(0);

  function analyzeResume() {
    let points = 0;

    if (resume.name) points += 10;

    if (resume.email) points += 10;

    if (resume.summary) points += 15;

    if (
      resume.skills &&
      resume.skills.length >= 3
    ) {
      points += 20;
    }

    if (
      resume.education &&
      resume.education.length > 0
    ) {
      points += 15;
    }

    if (
      resume.experience &&
      resume.experience.length > 0
    ) {
      points += 15;
    }

    if (
      resume.projects &&
      resume.projects.length > 0
    ) {
      points += 15;
    }

    setScore(points);
    setAnalyzed(true);
  }

  const suggestions = [];

  if (!resume.name) {
    suggestions.push(
      "Add your full name."
    );
  }

  if (!resume.email) {
    suggestions.push(
      "Add your professional email."
    );
  }

  if (!resume.summary) {
    suggestions.push(
      "Add a strong professional summary."
    );
  }

  if (
    !resume.skills ||
    resume.skills.length < 3
  ) {
    suggestions.push(
      "Add at least 3 relevant skills."
    );
  }

  if (
    !resume.projects ||
    resume.projects.length === 0
  ) {
    suggestions.push(
      "Add your important projects."
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-5xl mx-auto">

        <div className="mb-8">

          <h1 className="text-3xl font-bold">
            Resume Analyzer
          </h1>

          <p className="text-slate-500 mt-2">
            Analyze your resume and find areas
            that need improvement.
          </p>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">

              <FileText
                className="text-blue-600"
                size={28}
              />

            </div>

            <div>

              <h2 className="text-xl font-bold">
                Resume Analysis
              </h2>

              <p className="text-slate-500">
                Get a quick overview of your resume.
              </p>

            </div>

          </div>

          <button
            onClick={analyzeResume}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold"
          >
            Analyze Resume
          </button>

          {analyzed && (

            <div className="mt-10">

              <div className="bg-slate-50 rounded-2xl p-6">

                <p className="text-slate-500">
                  Resume Score
                </p>

                <div className="flex items-end gap-2 mt-2">

                  <span className="text-5xl font-bold text-blue-600">
                    {score}
                  </span>

                  <span className="text-slate-500 mb-2">
                    / 100
                  </span>

                </div>

                <div className="w-full bg-slate-200 rounded-full h-3 mt-5">

                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{
                      width: `${score}%`,
                    }}
                  />

                </div>

              </div>

              <div className="mt-8">

                <h2 className="text-xl font-bold mb-4">
                  Suggestions
                </h2>

                {suggestions.length ===
                0 ? (

                  <div className="flex items-center gap-3 bg-green-50 text-green-700 p-4 rounded-xl">

                    <CheckCircle
                      size={22}
                    />

                    <span>
                      Your resume has all the
                      important sections.
                    </span>

                  </div>

                ) : (

                  <div className="space-y-3">

                    {suggestions.map(
                      (suggestion, index) => (

                        <div
                          key={index}
                          className="flex items-center gap-3 bg-yellow-50 text-yellow-700 p-4 rounded-xl"
                        >

                          <AlertCircle
                            size={20}
                          />

                          <span>
                            {suggestion}
                          </span>

                        </div>

                      )
                    )}

                  </div>

                )}

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default ResumeAnalyzer;