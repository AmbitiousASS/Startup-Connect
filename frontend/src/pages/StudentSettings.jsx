import StudentLayout from "../layouts/StudentLayout";

function StudentSettings() {
  return (
    <StudentLayout>

      <div className="bg-white rounded-3xl shadow p-8">

        <h1 className="text-3xl font-bold mb-8">
          Student Settings
        </h1>

        <div className="space-y-8">

          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-semibold">
                Email Notifications
              </h2>
              <p className="text-slate-500">
                Receive internship alerts.
              </p>
            </div>

            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-semibold">
                AI Recommendations
              </h2>
              <p className="text-slate-500">
                Enable AI internship suggestions.
              </p>
            </div>

            <input type="checkbox" defaultChecked />
          </div>

        </div>

      </div>

    </StudentLayout>
  );
}

export default StudentSettings;