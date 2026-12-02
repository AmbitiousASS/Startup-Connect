function ResumePreviewCard() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border p-8">

        <h1 className="text-4xl font-bold mb-8">
          Resume Preview
        </h1>

        <iframe
          title="Resume Preview"
          src="https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf"
          className="w-full h-175 rounded-2xl border"
        />

      </div>

    </div>
  );
}

export default ResumePreviewCard;