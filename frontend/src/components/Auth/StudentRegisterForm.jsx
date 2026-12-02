import { useState } from "react";

import {
  User,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  Code,
  Lock,
} from "lucide-react";

import AuthLayout from "./AuthLayout";
import AuthBanner from "./AuthBanner";
import AuthInput from "./AuthInput";
import ResumeUpload from "./ResumeUpload";
import PasswordStrength from "./PasswordStrength";

function StudentRegisterForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    branch: "",
    graduationYear: "",
    skills: "",
    linkedin: "",
    github: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <AuthLayout
      left={<AuthBanner />}
      right={
        <>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Create Student Account
            </h2>

            <p className="text-gray-600 mt-2">
              Join Startup Connect and start your startup journey.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <AuthInput
              label="Full Name"
              name="fullName"
              icon={User}
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Email"
              name="email"
              type="email"
              icon={Mail}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="Phone"
              name="phone"
              icon={Phone}
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <AuthInput
              label="College"
              name="college"
              icon={GraduationCap}
              placeholder="Enter your college"
              value={formData.college}
              onChange={handleChange}
            />

            <AuthInput
              label="Degree"
              name="degree"
              icon={BookOpen}
              placeholder="B.Tech / BCA / MCA"
              value={formData.degree}
              onChange={handleChange}
            />

            <AuthInput
              label="Branch"
              name="branch"
              icon={Code}
              placeholder="Computer Engineering"
              value={formData.branch}
              onChange={handleChange}
            />

            <AuthInput
              label="LinkedIn Profile"
              name="linkedin"
              placeholder="https://linkedin.com/in/username"
              value={formData.linkedin}
              onChange={handleChange}
            />

            <AuthInput
              label="GitHub Profile"
              name="github"
              placeholder="https://github.com/username"
              value={formData.github}
              onChange={handleChange}
            />

            <ResumeUpload />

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
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Create Account
            </button>
          </form>
        </>
      }
    />
  );
}

export default StudentRegisterForm;