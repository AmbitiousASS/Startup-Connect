import StartupLayout from "../layouts/StartupLayout";

function CompanySettings() {
  return (
    <StartupLayout>

      <div className="bg-white rounded-3xl shadow p-8">

        <h1 className="text-3xl font-bold">
          Company Settings
        </h1>

        <div className="space-y-8 mt-8">

          <div className="flex justify-between">

            <div>
              <h2 className="font-semibold">
                Email Notifications
              </h2>

              <p className="text-slate-500">
                Receive applicant updates
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked
            />

          </div>

          <div className="flex justify-between">

            <div>
              <h2 className="font-semibold">
                Internship Visibility
              </h2>

              <p className="text-slate-500">
                Show internships publicly
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked
            />

          </div>

        </div>

      </div>

    </StartupLayout>
  );
}

export default CompanySettings;