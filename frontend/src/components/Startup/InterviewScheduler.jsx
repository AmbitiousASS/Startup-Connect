import { Calendar, Clock, Video } from "lucide-react";

const interviews = [
  {
    candidate: "Rahul Sharma",
    role: "Frontend Developer Intern",
    date: "20 Aug 2026",
    time: "10:00 AM",
    mode: "Google Meet",
  },
  {
    candidate: "Priya Patil",
    role: "Backend Developer Intern",
    date: "21 Aug 2026",
    time: "2:00 PM",
    mode: "Zoom",
  },
];

function InterviewScheduler() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Interview Scheduler
        </h1>

        <div className="space-y-6">

          {interviews.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6"
            >

              <h2 className="text-2xl font-bold">
                {item.candidate}
              </h2>

              <p className="text-blue-600 mt-1">
                {item.role}
              </p>

              <div className="grid md:grid-cols-3 gap-5 mt-6">

                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  {item.date}
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  {item.time}
                </div>

                <div className="flex items-center gap-2">
                  <Video size={18} />
                  {item.mode}
                </div>

              </div>

              <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
                Send Interview Invite
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default InterviewScheduler;