import { useState } from "react";
import { Upload } from "lucide-react";

function ResumeUpload() {
  const [fileName, setFileName] = useState("");

  function handleUpload(e) {
    if (e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

      <h2 className="text-2xl font-bold mb-6">
        Upload Resume
      </h2>

      <label className="border-2 border-dashed border-blue-300 rounded-2xl p-10 flex flex-col items-center cursor-pointer hover:bg-slate-50">

        <Upload size={40} className="text-blue-600" />

        <p className="mt-4 font-semibold">
          Click to Upload Resume
        </p>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          hidden
          onChange={handleUpload}
        />

      </label>

      {fileName && (
        <p className="mt-5 text-green-600 font-semibold">
          Uploaded: {fileName}
        </p>
      )}

    </div>
  );
}

export default ResumeUpload;