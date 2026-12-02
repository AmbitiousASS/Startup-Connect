import { Bell, Search } from "lucide-react";

function DashboardHeader() {
  return (
    <header className="bg-white border-b border-slate-200 px-8 py-5">

      <div className="flex justify-between items-center">

        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold text-slate-900">
            Welcome back, Aishwarya 👋
          </h1>

          <p className="text-slate-500 mt-1">
            Let's find your next startup internship today.
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          {/* Search */}

          <div className="relative">

            <Search
              size={18}
              className="absolute left-4 top-3.5 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search internships..."
              className="pl-11 pr-4 py-3 w-72 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Notification */}

          <button className="relative p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition">

            <Bell size={20} />

            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>

          </button>

          {/* Profile */}

          <div className="flex items-center gap-3">

            <img
              src="https://ui-avatars.com/api/?name=Aishwarya+Salunkhe&background=2563eb&color=fff"
              alt="Profile"
              className="w-12 h-12 rounded-full"
            />

            <div>

              <p className="font-semibold text-slate-800">
                Aishwarya Salunkhe
              </p>

              <p className="text-sm text-slate-500">
                B.Tech IT Student
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}

export default DashboardHeader;