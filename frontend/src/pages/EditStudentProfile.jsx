import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EditStudentProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "Aishwarya Salunkhe",
    college: "GH Raisoni College",
    branch: "Information Technology",
    email: "aishwarya@gmail.com",
    skills: "Java, React, SQL",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert("Profile Updated Successfully");

    navigate("/student/profile");
  }

  return (
    <div className="min-h-screen bg-slate-100 p-10">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow p-8">

        <h1 className="text-3xl font-bold mb-8">
          Edit Profile
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            className="w-full border rounded-xl p-3"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            className="w-full border rounded-xl p-3"
            name="college"
            value={form.college}
            onChange={handleChange}
          />

          <input
            className="w-full border rounded-xl p-3"
            name="branch"
            value={form.branch}
            onChange={handleChange}
          />

          <input
            className="w-full border rounded-xl p-3"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            className="w-full border rounded-xl p-3"
            rows="5"
            name="skills"
            value={form.skills}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Save Changes
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditStudentProfile;