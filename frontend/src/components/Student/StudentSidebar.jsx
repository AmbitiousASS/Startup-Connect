import {
  User,
  LayoutDashboard,
  Bookmark,
  FileText,
  Bell,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function StudentSidebar() {
  const menus = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/student/dashboard",
    },
    {
      name: "Profile",
      icon: User,
      path: "/student/profile",
    },
    {
      name: "Saved",
      icon: Bookmark,
      path: "/saved",
    },
    {
      name: "Resume",
      icon: FileText,
      path: "/student/resume",
    },
    {
      name: "Notifications",
      icon: Bell,
      path: "/student/notifications",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/student/settings",
    },
  ];

  return (
    <div className="w-72 bg-white shadow min-h-screen p-6">

      <h1 className="text-2xl font-bold text-blue-600 mb-8">
        Student Panel
      </h1>

      <div className="space-y-2">

        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.name}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-100"
                }`
              }
            >
              <Icon size={20} />
              {menu.name}
            </NavLink>
          );
        })}

      </div>

    </div>
  );
}

export default StudentSidebar;