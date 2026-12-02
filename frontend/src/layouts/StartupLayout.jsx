import StartupSidebar from "../components/Startup/StartupSidebar";

function StartupLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <StartupSidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}

export default StartupLayout;