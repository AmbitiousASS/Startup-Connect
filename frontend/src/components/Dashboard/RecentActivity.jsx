import useApplications from "../../hooks/useApplications";

function RecentActivity() {
  const { applications } = useApplications();

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        Recent Activity
      </h2>

      {applications.length === 0 ? (

        <p className="text-slate-500">
          No recent activity.
        </p>

      ) : (

        <div className="space-y-4">

          {applications.slice().reverse().map((item) => (

            <div
              key={item.id}
              className="flex justify-between border-b pb-3"
            >

              <div>

                <h3 className="font-semibold">
                  {item.role}
                </h3>

                <p className="text-slate-500">
                  {item.company}
                </p>

              </div>

              <span className="text-blue-600 font-medium">
                {item.status}
              </span>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default RecentActivity;