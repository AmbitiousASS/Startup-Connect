const notifications = [
  {
    id: 1,
    title: "New Application",
    message: "Aishwarya applied for Frontend Developer Intern.",
    time: "2 mins ago",
  },
  {
    id: 2,
    title: "Internship Viewed",
    message: "Your internship received 58 new views today.",
    time: "1 hour ago",
  },
  {
    id: 3,
    title: "Profile Updated",
    message: "Company profile was updated successfully.",
    time: "Yesterday",
  },
];

function NotificationList() {
  return (
    <div className="bg-white rounded-3xl shadow p-8">

      <h1 className="text-3xl font-bold mb-8">
        Notifications
      </h1>

      <div className="space-y-6">

        {notifications.map((item) => (
          <div
            key={item.id}
            className="border rounded-2xl p-5 hover:bg-slate-50"
          >
            <h2 className="font-bold text-lg">
              {item.title}
            </h2>

            <p className="text-slate-500 mt-2">
              {item.message}
            </p>

            <p className="text-sm text-blue-600 mt-3">
              {item.time}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default NotificationList;