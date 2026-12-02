import {
  LayoutDashboard,
  User,
  Briefcase,
  Bookmark,
  FileText,
  Bell,
  Brain,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    title: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    title: "Browse Internships",
    icon: Briefcase,
    path: "/",
  },
  {
    title: "Saved",
    icon: Bookmark,
    path: "/saved",
  },
  {
    title: "Applied",
    icon: FileText,
    path: "/applied",
  },
  {
    title: "Resume Analyzer",
    icon: Brain,
    path: "/resume-analyzer",
  },
  {
    title: "Alerts",
    icon: Bell,
    path: "/alerts",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <div className="w-72 min-h-screen bg-white shadow-xl p-6">

      <h2 className="text-3xl font-bold text-blue-600 mb-10">
        Startup Connect
      </h2>

      <div className="space-y-3">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-2xl transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-blue-50 text-slate-700"
                }`
              }
            >
              <Icon size={22} />

              {item.title}
            </NavLink>
          );
        })}

      </div>

      <button className="mt-12 flex items-center gap-3 text-red-600 hover:bg-red-50 px-5 py-4 rounded-2xl w-full transition">
        <LogOut size={22} />
        Logout
      </button>

    </div>
  );
}

export default Sidebar;