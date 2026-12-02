import StudentSidebar from "../components/Student/StudentSidebar";

function StudentLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <StudentSidebar />

      <main className="flex-1 p-8">
        {children}
      </main>

    </div>
  );
}

export default StudentLayout;