import { useState } from "react";
import {
  Building2,
  User,
  Mail,
  Phone,
  Globe,
  MapPin,
  Users,
  Calendar,
  Lock,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../Auth/AuthLayout";
import AuthInput from "../Auth/AuthInput";
import PasswordStrength from "../Auth/PasswordStrength";
import useAuth from "../../hooks/useAuth";

function StartupRegisterForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    companyName: "",
    founderName: "",
    email: "",
    phone: "",
    website: "",
    location: "",
    industry: "",
    companySize: "",
    foundedYear: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const startupId = `startup-${Date.now()}`;

    login({
      id: startupId,
      startupId: startupId,
      name: formData.companyName || "My Startup",
      email: formData.email,
      role: "startup",
      location: formData.location,
      industry: formData.industry,
      website: formData.website,
    });

    navigate("/startup/dashboard");
  }

  return (
    <AuthLayout
      left={
        <div className="text-white max-w-lg">

          <div className="bg-blue-600 p-5 rounded-full w-fit mb-8">
            <Building2 size={42} />
          </div>

          <h1 className="text-5xl font-bold text-slate-900">
            Hire talented interns for your startup.
          </h1>

          <p className="text-slate-600 mt-6 text-lg leading-8">
            Create your startup profile, post internships,
            receive applications and manage candidates
            from one dashboard.
          </p>

        </div>
      }

      right={
        <>
          <div className="mb-8">

            <h2 className="text-3xl font-bold">
              Startup Registration
            </h2>

            <p className="text-slate-500 mt-2">
              Register your startup on Startup Connect.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <AuthInput
              label="Company Name"
              name="companyName"
              icon={Building2}
              placeholder="Enter company name"
              value={formData.companyName}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Founder / HR Name"
              name="founderName"
              icon={User}
              placeholder="Enter founder name"
              value={formData.founderName}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Official Email"
              name="email"
              type="email"
              icon={Mail}
              placeholder="company@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Phone"
              name="phone"
              icon={Phone}
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Website"
              name="website"
              icon={Globe}
              placeholder="https://company.com"
              value={formData.website}
              onChange={handleChange}
            />

            <AuthInput
              label="Headquarters"
              name="location"
              icon={MapPin}
              placeholder="Bengaluru"
              value={formData.location}
              onChange={handleChange}
            />

            <AuthInput
              label="Industry"
              name="industry"
              icon={Building2}
              placeholder="FinTech / AI / SaaS"
              value={formData.industry}
              onChange={handleChange}
            />

            <AuthInput
              label="Company Size"
              name="companySize"
              icon={Users}
              placeholder="10-50 Employees"
              value={formData.companySize}
              onChange={handleChange}
            />

            <AuthInput
              label="Founded Year"
              name="foundedYear"
              icon={Calendar}
              placeholder="2022"
              value={formData.foundedYear}
              onChange={handleChange}
            />

            <AuthInput
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <PasswordStrength password={formData.password} />

            <AuthInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              icon={Lock}
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Register Startup
            </button>

            <div className="text-center">

              <p className="text-slate-500">
                Already have an account?
              </p>

              <Link
                to="/startup/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Login
              </Link>

            </div>

          </form>
        </>
      }
    />
  );
}

export default StartupRegisterForm;