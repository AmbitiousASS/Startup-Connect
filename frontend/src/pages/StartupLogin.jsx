import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Building2, ShieldCheck, ArrowRight } from "lucide-react";

import useAuth from "../hooks/useAuth";

const demoStartups = [
  {
    id: "startup-1",
    startupId: "startup-1",
    name: "Zepto",
    email: "recruiter@zepto.in",
    description: "Quick Commerce Leader",
    color: "border-purple-200 bg-purple-50/50 hover:bg-purple-50 text-purple-900",
  },
  {
    id: "startup-2",
    startupId: "startup-2",
    name: "Razorpay",
    email: "talent@razorpay.com",
    description: "Fintech & Payments Infrastructure",
    color: "border-blue-200 bg-blue-50/50 hover:bg-blue-50 text-blue-900",
  },
  {
    id: "startup-3",
    startupId: "startup-3",
    name: "CloudSEK",
    email: "hr@cloudsek.com",
    description: "Cybersecurity & Threat Intelligence",
    color: "border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-900",
  },
];

function StartupLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleDemoLogin(startup) {
    login({
      id: startup.id,
      startupId: startup.startupId,
      name: startup.name,
      email: startup.email,
      role: "startup",
    });
    navigate("/startup/dashboard");
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Check if email corresponds to a known startup or new tenant
    let matched = demoStartups.find(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    );

    const startupName = matched
      ? matched.name
      : email.split("@")[0].toUpperCase() || "My Startup";

    const startupId = matched
      ? matched.startupId
      : `startup-tenant-${Math.abs(
          email.split("").reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) | 0, 0) % 1000
        )}`;

    login({
      id: startupId,
      startupId: startupId,
      name: startupName,
      email: email,
      role: "startup",
    });

    navigate("/startup/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-lg rounded-3xl shadow-sm border border-slate-100 p-8 md:p-10">

        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Building2 size={30} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">
            Startup Recruiter Portal
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            Sign in to manage isolated job postings, pipelines & applicants.
          </p>
        </div>

        {/* Quick Demo Switcher */}
        <div className="mb-8 p-5 bg-slate-50 border border-slate-200 rounded-2xl">
          <div className="flex items-center gap-2 mb-3 text-slate-700 font-semibold text-xs uppercase tracking-wider">
            <ShieldCheck size={16} className="text-blue-600" />
            Quick Test Accounts (Verify Tenant Isolation)
          </div>
          <div className="space-y-2">
            {demoStartups.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleDemoLogin(s)}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between text-sm ${s.color}`}
              >
                <div>
                  <span className="font-bold">{s.name}</span>
                  <span className="text-xs opacity-75 ml-2">({s.id})</span>
                  <p className="text-xs opacity-80 mt-0.5">{s.description}</p>
                </div>
                <ArrowRight size={16} className="opacity-60" />
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <div>

            <label className="font-medium text-slate-700 text-sm">
              Official Company Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="recruiter@yourstartup.com"
              required
              className="w-full mt-1.5 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

          <div>

            <label className="font-medium text-slate-700 text-sm">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="••••••••"
              required
              className="w-full mt-1.5 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-sm transition text-sm mt-2"
          >
            Sign In with Email
          </button>

        </form>

        <p className="text-center text-slate-500 text-sm mt-6">

          Don't have a startup account?{" "}

          <Link
            to="/startup/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register Startup
          </Link>

        </p>

      </div>

    </div>
  );
}

export default StartupLogin;