import StudentLayout from "../layouts/StudentLayout";
import { useNavigate } from "react-router-dom";
function StudentResume() {
const navigate = useNavigate();

function handleUpload() {
  alert("Resume Uploaded Successfully");
  navigate("/resume-preview");
}
  return (
    <StudentLayout>

      <div className="bg-white rounded-3xl shadow p-8">

        <h1 className="text-3xl font-bold">
          Resume
        </h1>

        <p className="mt-4 text-slate-500">
          Upload and manage your resume here.
        </p>

        <button
  onClick={handleUpload}
  className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
>
  Upload Resume
</button>

      </div>

    </StudentLayout>
  );
}

export default StudentResume;