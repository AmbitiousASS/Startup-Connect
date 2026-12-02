import { useState } from "react";

function EditProfileForm() {
  const [formData, setFormData] = useState({
    name: "Aishwarya Salunkhe",
    email: "student@email.com",
    phone: "+91 9876543210",
    college: "GH Raisoni College",
    location: "Pune",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Profile Updated Successfully!");
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

      <h2 className="text-2xl font-bold mb-8">
        Edit Profile
      </h2>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded-xl p-3"
          placeholder="Full Name"
        />

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="border rounded-xl p-3"
          placeholder="Email"
        />

        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="border rounded-xl p-3"
          placeholder="Phone"
        />

        <input
          name="college"
          value={formData.college}
          onChange={handleChange}
          className="border rounded-xl p-3"
          placeholder="College"
        />

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="border rounded-xl p-3 md:col-span-2"
          placeholder="Location"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl md:col-span-2"
        >
          Save Changes
        </button>

      </form>

    </div>
  );
}

export default EditProfileForm;