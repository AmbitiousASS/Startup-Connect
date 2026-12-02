import StudentLayout from "../layouts/StudentLayout";

function StudentNotifications() {

  const notifications = [
    {
      id: 1,
      title: "Zepto shortlisted your application."
    },
    {
      id: 2,
      title: "New AI Internship added."
    },
    {
      id: 3,
      title: "Resume Score increased to 92%."
    },
  ];

  return (
    <StudentLayout>

      <div className="bg-white rounded-3xl shadow p-8">

        <h1 className="text-3xl font-bold mb-8">
Notifications ({notifications.length})
</h1>

        <div className="space-y-4">

          {notifications.map((item) => (

            <div
              key={item.id}
              className="border rounded-xl p-5 hover:bg-slate-50"
            >
              {item.title}
            </div>

          ))}

        </div>

      </div>

    </StudentLayout>
  );
}

export default StudentNotifications;