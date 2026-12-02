import { useRef, useState } from "react";
import { Upload, FileText, Trash2 } from "lucide-react";

function ResumeUploadStep({
  formData,
  setFormData,
  nextStep,
  prevStep,
}) {
  const inputRef = useRef(null);

  const [error, setError] = useState("");

  const handleFile = (file) => {
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Maximum file size is 5MB.");
      return;
    }

    setError("");

    setFormData({
      ...formData,
      resume: file,
    });
  };

  return (
    <div>

      <h2 className="text-3xl font-bold">
        Upload Resume
      </h2>

      <p className="text-slate-500 mt-2">
        Upload your latest resume in PDF format.
      </p>

      <div
        onClick={() => inputRef.current.click()}
        className="mt-10 border-2 border-dashed border-blue-300 rounded-3xl p-16 text-center cursor-pointer hover:bg-blue-50 transition"
      >

        <Upload
          size={60}
          className="mx-auto text-blue-600"
        />

        <h3 className="mt-6 text-xl font-semibold">
          Drag & Drop Resume
        </h3>

        <p className="text-slate-500 mt-2">
          or click to browse
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          hidden
          onChange={(e) =>
            handleFile(e.target.files[0])
          }
        />

      </div>

      {error && (
        <p className="mt-5 text-red-500">
          {error}
        </p>
      )}

      {formData.resume && (

        <div className="mt-8 flex justify-between items-center bg-green-50 border border-green-200 rounded-xl p-5">

          <div className="flex items-center gap-4">

            <FileText
              className="text-green-600"
              size={30}
            />

            <div>

              <h3 className="font-semibold">
                {formData.resume.name}
              </h3>

              <p className="text-sm text-slate-500">
                {(formData.resume.size / 1024).toFixed(1)} KB
              </p>

            </div>

          </div>

          <button
            onClick={() =>
              setFormData({
                ...formData,
                resume: null,
              })
            }
          >
            <Trash2 className="text-red-500" />
          </button>

        </div>

      )}

      <div className="flex justify-between mt-10">

        <button
          onClick={prevStep}
          className="border px-8 py-3 rounded-xl hover:bg-slate-100"
        >
          Back
        </button>

        <button
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
        >
          Next →
        </button>

      </div>

    </div>
  );
}

export default ResumeUploadStep;