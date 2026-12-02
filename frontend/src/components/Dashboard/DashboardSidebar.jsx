import {
  LayoutDashboard,
  Briefcase,
  Bookmark,
  FileText,
  BrainCircuit,
  Settings,
  LogOut,
} from "lucide-react";

function DashboardSidebar() {
  const menuItems = [
    { icon: LayoutDashboard, title: "Dashboard" },
    { icon: Briefcase, title: "Applications" },
    { icon: Bookmark, title: "Saved Internships" },
    { icon: FileText, title: "My Resume" },
    { icon: BrainCircuit, title: "AI Career Mentor" },
    { icon: Settings, title: "Settings" },
  ];

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-200 shadow-sm flex flex-col">

      {/* Logo */}

      <div className="p-8 border-b">

        <h2 className="text-2xl font-bold text-blue-600">
          Startup Connect
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Student Dashboard
        </p>

      </div>

      {/* Menu */}

      <nav className="flex-1 px-5 py-6 space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition text-slate-700"
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.title}
              </span>
            </button>
          );
        })}

      </nav>

      {/* Logout */}

      <div className="p-5 border-t">

        <button className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-3 font-semibold transition">

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default DashboardSidebar;