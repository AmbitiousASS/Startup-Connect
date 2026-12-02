import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SuccessAlert from "../Common/SuccessAlert";
import useInternships from "../../hooks/useInternships";
import useAuth from "../../hooks/useAuth";

function PostInternshipForm() {
  const { addInternship } = useInternships();

  const { user } = useAuth();

  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    role: "",
    category: "",
    location: "",
    workMode: "Remote",
    stipend: "",
    duration: "",
    openings: "",
    deadline: "",
    experience: "Fresher",
    description: "",
    skills: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    addInternship({
      ...formData,

      company:
        user?.name ||
        user?.companyName ||
        "Your Startup",

      startupId:
        user?.startupId ||
        user?.companyId ||
        user?.id ||
        null,
    });

    setSuccess(true);

    setTimeout(() => {
      navigate("/startup/dashboard");
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto">

        <div className="bg-white rounded-3xl shadow-sm p-8">

          <h1 className="text-3xl font-bold text-slate-900">
            Post New Internship
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Fill in the details below to publish a new internship.
          </p>

          {success && (
            <div className="mb-6">
              <SuccessAlert
                message="Internship posted successfully."
              />
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Role */}
            <div>
              <label className="font-medium">
                Internship Role
              </label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Frontend Developer Intern"
                required
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Category */}
            <div>
              <label className="font-medium">
                Category
              </label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Software Development"
                required
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Location */}
            <div>
              <label className="font-medium">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Pune"
                required
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Work Mode */}
            <div>
              <label className="font-medium">
                Work Mode
              </label>

              <select
                name="workMode"
                value={formData.workMode}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              >
                <option value="Remote">
                  Remote
                </option>

                <option value="Hybrid">
                  Hybrid
                </option>

                <option value="On-site">
                  On-site
                </option>
              </select>
            </div>

            {/* Stipend */}
            <div>
              <label className="font-medium">
                Monthly Stipend
              </label>

              <input
                type="text"
                name="stipend"
                value={formData.stipend}
                onChange={handleChange}
                placeholder="₹30,000"
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="font-medium">
                Duration
              </label>

              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="6 Months"
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Openings */}
            <div>
              <label className="font-medium">
                Openings
              </label>

              <input
                type="number"
                name="openings"
                value={formData.openings}
                onChange={handleChange}
                min="1"
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Deadline */}
            <div>
              <label className="font-medium">
                Application Deadline
              </label>

              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="font-medium">
                Experience
              </label>

              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              >
                <option value="Fresher">
                  Fresher
                </option>

                <option value="0-1 Years">
                  0-1 Years
                </option>

                <option value="1-2 Years">
                  1-2 Years
                </option>
              </select>
            </div>

            {/* Skills */}
            <div>
              <label className="font-medium">
                Required Skills
              </label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Java, Spring Boot, SQL"
                className="w-full mt-2 border rounded-xl p-3"
              />

              <p className="text-sm text-slate-400 mt-2">
                Separate skills using commas.
              </p>
            </div>

            {/* Description */}
            <div>
              <label className="font-medium">
                Internship Description
              </label>

              <textarea
                rows="8"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write internship description..."
                required
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-4">

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                Publish Internship
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default PostInternshipForm;