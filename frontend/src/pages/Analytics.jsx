import StartupLayout from "../layouts/StartupLayout";
import Dashboard from "../components/Startup/Dashboard";

function Analytics() {
  return (
    <StartupLayout>
      <h1 className="text-4xl font-bold mb-8">
        Analytics
      </h1>

      <Dashboard />

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white rounded-3xl shadow p-8">
          <h2 className="text-4xl font-bold text-blue-600">
            340
          </h2>

          <p className="mt-2 text-slate-500">
            Profile Views
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow p-8">
          <h2 className="text-4xl font-bold text-green-600">
            85%
          </h2>

          <p className="mt-2 text-slate-500">
            Application Rate
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow p-8">
          <h2 className="text-4xl font-bold text-purple-600">
            4.8 ★
          </h2>

          <p className="mt-2 text-slate-500">
            Startup Rating
          </p>
        </div>

      </div>
    </StartupLayout>
  );
}

export default Analytics;