import {
  Mail,
  Phone,
  MapPin,
  Download,
} from "lucide-react";

import useResume from "../hooks/useResume";

function ResumePreview() {
  const { resume } = useResume();

  function handlePrint() {
    window.print();
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-6">

          <div>

            <h1 className="text-3xl font-bold">
              Resume Preview
            </h1>

            <p className="text-slate-500 mt-1">
              Review your resume before applying.
            </p>

          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
          >
            <Download size={18} />
            Download / Print
          </button>

        </div>

        <div className="bg-white shadow-lg p-10 rounded-xl">

          <div className="border-b pb-6">

            <h1 className="text-4xl font-bold">
              {resume.name || "Your Name"}
            </h1>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">

              {resume.email && (
                <span className="flex items-center gap-2">
                  <Mail size={16} />
                  {resume.email}
                </span>
              )}

              {resume.phone && (
                <span className="flex items-center gap-2">
                  <Phone size={16} />
                  {resume.phone}
                </span>
              )}

              {resume.location && (
                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  {resume.location}
                </span>
              )}

            </div>

          </div>

          {resume.summary && (
            <section className="mt-7">

              <h2 className="text-xl font-bold border-b pb-2">
                Professional Summary
              </h2>

              <p className="text-slate-600 mt-3">
                {resume.summary}
              </p>

            </section>
          )}

          {resume.skills?.length > 0 && (
            <section className="mt-7">

              <h2 className="text-xl font-bold border-b pb-2">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2 mt-3">

                {resume.skills.map(
                  (skill, index) => (

                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg"
                    >
                      {skill}
                    </span>

                  )
                )}

              </div>

            </section>
          )}

          {resume.education?.length > 0 && (
            <section className="mt-7">

              <h2 className="text-xl font-bold border-b pb-2">
                Education
              </h2>

              <div className="mt-3 space-y-3">

                {resume.education.map(
                  (item, index) => (

                    <div key={index}>

                      <p className="font-semibold">
                        {item.degree ||
                          item.title}
                      </p>

                      <p className="text-slate-500">
                        {item.institution}
                      </p>

                    </div>

                  )
                )}

              </div>

            </section>
          )}

          {resume.experience?.length > 0 && (
            <section className="mt-7">

              <h2 className="text-xl font-bold border-b pb-2">
                Experience
              </h2>

              <div className="mt-3 space-y-4">

                {resume.experience.map(
                  (item, index) => (

                    <div key={index}>

                      <p className="font-semibold">
                        {item.role ||
                          item.title}
                      </p>

                      <p className="text-slate-500">
                        {item.company}
                      </p>

                      <p className="text-slate-600 mt-1">
                        {item.description}
                      </p>

                    </div>

                  )
                )}

              </div>

            </section>
          )}

          {resume.projects?.length > 0 && (
            <section className="mt-7">

              <h2 className="text-xl font-bold border-b pb-2">
                Projects
              </h2>

              <div className="mt-3 space-y-4">

                {resume.projects.map(
                  (project, index) => (

                    <div key={index}>

                      <p className="font-semibold">
                        {project.name ||
                          project.title}
                      </p>

                      <p className="text-slate-600 mt-1">
                        {project.description}
                      </p>

                    </div>

                  )
                )}

              </div>

            </section>
          )}

          {resume.certifications?.length > 0 && (
            <section className="mt-7">

              <h2 className="text-xl font-bold border-b pb-2">
                Certifications
              </h2>

              <ul className="mt-3 list-disc list-inside text-slate-600">

                {resume.certifications.map(
                  (certificate, index) => (

                    <li key={index}>
                      {typeof certificate ===
                      "string"
                        ? certificate
                        : certificate.name}
                    </li>

                  )
                )}

              </ul>

            </section>
          )}

        </div>

      </div>

    </div>
  );
}

export default ResumePreview;