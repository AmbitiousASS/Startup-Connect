import { UserCircle } from "lucide-react";

function ProfileHeader() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

      <div className="flex items-center gap-6">

        <UserCircle
          size={90}
          className="text-blue-600"
        />

        <div>

          <h1 className="text-3xl font-bold">
            Aishwarya Salunkhe
          </h1>

          <p className="text-slate-500 mt-2">
            Information Technology Student
          </p>

          <span className="inline-block mt-4 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Student
          </span>

        </div>

      </div>

    </div>
  );
}

export default ProfileHeader;