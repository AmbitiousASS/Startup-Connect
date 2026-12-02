import {
  LayoutDashboard,
  User,
  PlusCircle,
  Bell,
  Settings,
  BarChart3,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function StartupSidebar() {
  const links = [
    {
      name: "Dashboard",
      path: "/startup/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Profile",
      path: "/startup/profile",
      icon: User,
    },
    {
      name: "Post Internship",
      path: "/startup/post-internship",
      icon: PlusCircle,
    },
    {
      name: "Analytics",
      path: "/startup/analytics",
      icon: BarChart3,
    },
    {
      name: "Notifications",
      path: "/startup/notifications",
      icon: Bell,
    },
    {
      name: "Settings",
      path: "/startup/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="w-72 bg-white shadow min-h-screen p-6">

      <h1 className="text-2xl font-bold text-blue-600 mb-8">
        Startup Panel
      </h1>

      <div className="space-y-2">

        {links.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 p-4 rounded-xl transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-100"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
            
          );
        })}

      </div>
    <div className="mt-10 border-t pt-6">

  <button
    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl"
  >
    Logout
  </button>

</div>
    </div>
  );
}

export default StartupSidebar;