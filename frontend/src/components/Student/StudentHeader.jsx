import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function StudentHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <Link
          to="/student/dashboard"
          className="text-2xl font-bold text-blue-600"
        >
          Startup Connect
        </Link>

        <div className="flex items-center gap-5">

          <div className="text-right">

            <p className="font-semibold">
              {user?.name || "Student"}
            </p>

            <p className="text-sm text-slate-500">
              {user?.email}
            </p>

          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
          >
            Logout
          </button>

        </div>

      </div>

    </header>
  );
}

export default StudentHeader;