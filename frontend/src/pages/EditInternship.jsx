import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import useInternships from "../hooks/useInternships";
import useAuth from "../hooks/useAuth";

function EditInternship() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { internships, updateInternship } = useInternships();

  const currentStartupId = user?.startupId || user?.companyId || user?.id || "startup-1";

  const internship = internships.find(
    (item) => String(item.id) === String(id)
  );

  const [formData, setFormData] = useState(
    internship || {
      role: "",
      category: "",
      location: "",
      mode: "Remote",
      stipend: "",
      duration: "",
      description: "",
      requirements: [],
    }
  );

  if (!internship) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm max-w-md w-full">
          <h1 className="text-2xl font-bold text-slate-900">
            Internship Not Found
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            This internship listing does not exist.
          </p>
          <Link
            to="/startup/dashboard"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Tenant authorization check:
  if (internship.startupId !== currentStartupId) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm max-w-md w-full border border-rose-100">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Unauthorized
          </h1>
          <p className="text-slate-500 mt-3 text-sm leading-6">
            You do not own this internship posting and cannot edit it.
          </p>
          <Link
            to="/startup/dashboard"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm"
          >
            Back to My Dashboard
          </Link>
        </div>
      </div>
    );
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    updateInternship({
      ...formData,
      requirements:
        typeof formData.requirements === "string"
          ? formData.requirements
              .split(",")
              .map((skill) => skill.trim())
          : formData.requirements,
    });

    navigate("/startup/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow p-8">

        <h1 className="text-3xl font-bold mb-8">
          Edit Internship
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="font-medium">
              Internship Role
            </label>

            <input
              type="text"
              name="role"
              value={formData.role || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-medium">
              Category
            </label>

            <input
              type="text"
              name="category"
              value={formData.category || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-medium">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-medium">
              Work Mode
            </label>

            <select
              name="mode"
              value={formData.mode || "Remote"}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            >
              <option>Remote</option>
              <option>Hybrid</option>
              <option>On-site</option>
            </select>
          </div>

          <div>
            <label className="font-medium">
              Stipend
            </label>

            <input
              type="text"
              name="stipend"
              value={formData.stipend || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-medium">
              Duration
            </label>

            <input
              type="text"
              name="duration"
              value={formData.duration || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-medium">
              Required Skills
            </label>

            <input
              type="text"
              name="requirements"
              value={
                Array.isArray(formData.requirements)
                  ? formData.requirements.join(", ")
                  : formData.requirements || ""
              }
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-medium">
              Description
            </label>

            <textarea
              rows="6"
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={() => navigate("/startup/dashboard")}
              className="px-6 py-3 border rounded-xl"
            >
              Cancel
            </button>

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
  );
}

export default EditInternship;