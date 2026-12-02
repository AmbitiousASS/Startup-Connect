import { Upload, FileText } from "lucide-react";

function ResumeUpload() {
  return (
    <div className="mb-6">

      <label className="block text-sm font-semibold text-slate-700 mb-3">
        Resume
      </label>

      <div
        className="
        border-2
        border-dashed
        border-blue-300
        rounded-2xl
        bg-blue-50
        hover:bg-blue-100
        transition
        cursor-pointer
        p-10
        text-center
        "
      >
        <Upload
          size={42}
          className="mx-auto text-blue-600"
        />

        <h3 className="mt-4 text-xl font-semibold text-slate-800">
          Upload Your Resume
        </h3>

        <p className="text-gray-600 mt-2">
          Drag & Drop or Click to Upload
        </p>

        <p className="text-sm text-gray-500 mt-2">
          PDF, DOC or DOCX (Maximum 5MB)
        </p>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
        />
      </div>

      <div className="flex items-center gap-2 mt-4 text-gray-600">

        <FileText size={18} />

        Resume will be used for AI Resume Review.

      </div>

    </div>
  );
}

export default ResumeUpload;