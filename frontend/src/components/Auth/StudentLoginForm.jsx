import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

function StudentLoginForm() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {

    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    // Temporary login
    navigate("/dashboard");

  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-10">

      <h2 className="text-4xl font-bold text-slate-900">
        Welcome Back 👋
      </h2>

      <p className="mt-2 text-slate-500">
        Login to continue your startup journey.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
      >

        {/* Email */}

        <div className="relative">

          <Mail
            className="absolute left-4 top-4 text-slate-400"
            size={20}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* Password */}

        <div className="relative">

          <Lock
            className="absolute left-4 top-4 text-slate-400"
            size={20}
          />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border rounded-xl pl-12 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-4 text-slate-500"
          >

            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}

          </button>

        </div>

        {/* Remember */}

        <div className="flex justify-between items-center">

          <label className="flex items-center gap-2 text-sm">

            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
            />

            Remember Me

          </label>

          <Link
            to="/forgot-password"
            className="text-blue-600 text-sm"
          >
            Forgot Password?
          </Link>

        </div>

        {/* Login */}
        <div className="text-right mb-6">
              <a
           href="/forgot-password"
          className="text-blue-600 hover:underline text-sm"
          >
    Forgot Password?
  </a>
</div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2"
        >
          Login
          <ArrowRight size={18} />
        </button>

        {/* Divider */}

        <div className="text-center text-slate-400">
          OR
        </div>

        {/* Google */}

        <button
          type="button"
          className="w-full border rounded-xl py-3 hover:bg-slate-50 transition"
        >
          Continue with Google
        </button>

        {/* Register */}

        <p className="text-center text-slate-600">

          Don't have an account?{" "}

          <Link
            to="/student/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>

        </p>

      </form>

    </div>
  );
}

export default StudentLoginForm;