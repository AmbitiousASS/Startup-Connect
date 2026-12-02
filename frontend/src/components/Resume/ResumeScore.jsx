function ResumeScore() {

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">
        ATS Resume Score
      </h2>

      <div className="text-center mt-8">

        <div className="text-6xl font-bold text-blue-600">
          89%
        </div>

        <p className="mt-4 text-slate-500">
          Excellent Resume
        </p>

      </div>

      <div className="mt-8 space-y-3">

        <div className="flex justify-between">
          <span>Formatting</span>
          <span>95%</span>
        </div>

        <div className="flex justify-between">
          <span>Projects</span>
          <span>90%</span>
        </div>

        <div className="flex justify-between">
          <span>Skills</span>
          <span>88%</span>
        </div>

      </div>

    </div>
  );
}

export default ResumeScore;