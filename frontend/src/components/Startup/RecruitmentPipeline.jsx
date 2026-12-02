const stages = [
  {
    title: "Applied",
    count: 248,
    color: "bg-blue-100",
  },
  {
    title: "Shortlisted",
    count: 63,
    color: "bg-green-100",
  },
  {
    title: "Interview",
    count: 25,
    color: "bg-yellow-100",
  },
  {
    title: "Selected",
    count: 8,
    color: "bg-purple-100",
  },
];

function RecruitmentPipeline() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">
          Recruitment Pipeline
        </h1>

        <div className="grid md:grid-cols-4 gap-6">

          {stages.map((stage) => (

            <div
              key={stage.title}
              className={`${stage.color} rounded-3xl p-8 text-center`}
            >

              <h2 className="text-2xl font-bold">
                {stage.count}
              </h2>

              <p className="mt-3 font-medium">
                {stage.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default RecruitmentPipeline;