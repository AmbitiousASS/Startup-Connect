import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useStartup from "../hooks/useStartup";

function EditStartupProfile() {
  const { startup, updateStartup } = useStartup();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: startup.name,
    email: startup.email,
    website: startup.website,
    location: startup.location,
    description: startup.description,
    industry: startup.industry,
    founded: startup.founded,
    employees: startup.employees,
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    updateStartup(formData);

    navigate("/startup/profile");
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto">

        <div className="bg-white rounded-3xl shadow-sm p-8">

          <h1 className="text-3xl font-bold">
            Edit Startup Profile
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Update your startup information.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div>

              <label className="font-medium">
                Startup Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />

            </div>

            <div>

              <label className="font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />

            </div>

            <div>

              <label className="font-medium">
                Website
              </label>

              <input
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />

            </div>

            <div>

              <label className="font-medium">
                Location
              </label>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />

            </div>

            <div>

              <label className="font-medium">
                Industry
              </label>

              <input
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />

            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>

                <label className="font-medium">
                  Founded
                </label>

                <input
                  name="founded"
                  value={formData.founded}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl p-3"
                />

              </div>

              <div>

                <label className="font-medium">
                  Employees
                </label>

                <input
                  name="employees"
                  value={formData.employees}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl p-3"
                />

              </div>

            </div>

            <div>

              <label className="font-medium">
                Description
              </label>

              <textarea
                rows="6"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              />

            </div>

            <div className="flex justify-end">

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
              >
                Save Changes
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditStartupProfile;