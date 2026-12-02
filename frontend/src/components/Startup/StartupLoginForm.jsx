import { useState } from "react";
import { Building2, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../Auth/AuthLayout";
import AuthBanner from "../Auth/AuthBanner";
import AuthInput from "../Auth/AuthInput";
import useAuth from "../../hooks/useAuth";

function StartupLoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const startupName = formData.email.split("@")[0].toUpperCase() || "Startup";
    const startupId = `startup-tenant-${Math.abs(
      formData.email.split("").reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) | 0, 0) % 1000
    )}`;

    login({
      id: startupId,
      startupId: startupId,
      name: startupName,
      email: formData.email,
      role: "startup",
    });

    navigate("/startup/dashboard");
  }

  return (
    <AuthLayout
      left={<AuthBanner />}
      right={
        <>
          <div className="text-center mb-8">

            <div className="flex justify-center mb-5">
              <div className="bg-blue-100 p-4 rounded-full">
                <Building2 className="text-blue-600" size={34} />
              </div>
            </div>

            <h2 className="text-3xl font-bold">
              Startup Login
            </h2>

            <p className="text-slate-500 mt-3">
              Login to manage internships and applicants.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <AuthInput
              label="Official Email"
              name="email"
              type="email"
              icon={Mail}
              placeholder="startup@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Login
            </button>

            <div className="text-center mt-5">

              <p className="text-slate-500">
                New Startup?
              </p>

              <Link
                to="/startup/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Create Startup Account
              </Link>

            </div>

          </form>
        </>
      }
    />
  );
}

export default StartupLoginForm;