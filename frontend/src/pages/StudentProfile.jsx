import { useState } from "react";
import useStudent from "../hooks/useStudent";

function StudentProfile() {
  const { profile, updateProfile } = useStudent();

  const [formData, setFormData] = useState(profile);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    updateProfile({
      ...formData,
      skills:
        typeof formData.skills === "string"
          ? formData.skills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean)
          : formData.skills,
    });

    alert("Profile updated successfully!");
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto">

        <div className="bg-white rounded-3xl shadow-sm p-8">

          <h1 className="text-3xl font-bold">
            Student Profile
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Keep your profile updated for better internship
            opportunities.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-medium">
                  Full Name
                </label>

                <input
                  name="name"
                  value={formData.name || ""}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  Email
                </label>

                <input
                  name="email"
                  type="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  Phone
                </label>

                <input
                  name="phone"
                  value={formData.phone || ""}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  College
                </label>

                <input
                  name="college"
                  value={formData.college || ""}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  Degree
                </label>

                <input
                  name="degree"
                  value={formData.degree || ""}
                  onChange={handleChange}
                  placeholder="B.Tech"
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  Branch
                </label>

                <input
                  name="branch"
                  value={formData.branch || ""}
                  onChange={handleChange}
                  placeholder="Information Technology"
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  Graduation Year
                </label>

                <input
                  name="graduationYear"
                  value={formData.graduationYear || ""}
                  onChange={handleChange}
                  placeholder="2027"
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="font-medium">
                  Skills
                </label>

                <input
                  name="skills"
                  value={
                    Array.isArray(formData.skills)
                      ? formData.skills.join(", ")
                      : formData.skills || ""
                  }
                  onChange={handleChange}
                  placeholder="Java, React, SQL, DSA"
                  className="w-full mt-2 border rounded-xl p-3"
                />
              </div>

            </div>

            <div>
              <label className="font-medium">
                About Me
              </label>

              <textarea
                name="bio"
                rows="5"
                value={formData.bio || ""}
                onChange={handleChange}
                placeholder="Tell startups about yourself..."
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            <div className="flex justify-end">

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
              >
                Save Profile
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default StudentProfile;