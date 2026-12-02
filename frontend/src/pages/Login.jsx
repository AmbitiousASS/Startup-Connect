import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    const userData = {
      id:
        formData.role === "student"
          ? "student-1"
          : "startup-1",

      name:
        formData.role === "student"
          ? "Aishwarya"
          : "Startup Admin",

      email: formData.email,

      role: formData.role,

      companyId:
        formData.role === "startup"
          ? "startup-1"
          : undefined,

      companyName:
        formData.role === "startup"
          ? "TechNova Labs"
          : undefined,
    };

    login(userData);

    if (formData.role === "student") {
      navigate("/student/dashboard");
    } else {
      navigate("/startup/dashboard");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-md">

        <div className="bg-white rounded-3xl shadow-lg p-8">

          {/* Header */}

          <div className="text-center mb-8">

            <h1 className="text-3xl font-bold text-slate-900">
              Welcome Back
            </h1>

            <p className="text-slate-500 mt-2">
              Login to your Startup Connect account
            </p>

          </div>

          {/* Error */}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 mb-5 text-sm">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}

            <div>

              <label className="font-medium text-slate-700">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full mt-2 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

            {/* Password */}

            <div>

              <label className="font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full mt-2 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

            {/* Role */}

            <div>

              <label className="font-medium text-slate-700">
                Login As
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full mt-2 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              >

                <option value="student">
                  Student
                </option>

                <option value="startup">
                  Startup
                </option>

              </select>

            </div>

            {/* Login Button */}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Login
            </button>

          </form>

          {/* Register */}

          <div className="text-center mt-7">

            <p className="text-slate-500">
              Don't have an account?
            </p>

            <div className="flex justify-center gap-4 mt-3">

              <Link
                to="/student/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Student Register
              </Link>

              <Link
                to="/company/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Startup Register
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;