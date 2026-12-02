function Upload() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">
        Upload Resume
      </h2>

      <p className="text-slate-500 mt-3">
        Upload your resume for AI analysis.
      </p>

      <input
        type="file"
        className="mt-8 w-full border rounded-xl p-3"
      />

      <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl">
        Analyze Resume
      </button>

    </div>
  );
}

export default Upload;