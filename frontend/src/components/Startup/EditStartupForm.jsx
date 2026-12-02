import { useState } from "react";
import useStartup from "../../hooks/useStartup";

function EditStartupForm() {
  const { startup, updateStartup } = useStartup();

  const [formData, setFormData] = useState(startup);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    updateStartup(formData);

    alert("Company Profile Updated Successfully");
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow p-8">

      <h1 className="text-3xl font-bold mb-8">
        Edit Startup Profile
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >

        <div>
          <label>Company Name</label>

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full mt-2 border rounded-xl p-3"
          />
        </div>

        <div>
          <label>Founder</label>

          <input
            type="text"
            name="founder"
            value={formData.founder}
            onChange={handleChange}
            className="w-full mt-2 border rounded-xl p-3"
          />
        </div>

        <div>
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-2 border rounded-xl p-3"
          />
        </div>

        <div>
          <label>Location</label>

          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full mt-2 border rounded-xl p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label>Website</label>

          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            className="w-full mt-2 border rounded-xl p-3"
          />
        </div>

        <div className="md:col-span-2 flex justify-end">

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Save Changes
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditStartupForm;