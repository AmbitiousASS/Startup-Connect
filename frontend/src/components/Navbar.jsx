import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Menu as HeadlessMenu } from "@headlessui/react";
import { motion } from "framer-motion";
import logo from "../assets/logo/logo.png";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-md"
    >
      <div className="w-full px-2 lg:px-4">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Startup Connect"
              className="w-30 h-30 object-contain"
            />

            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Startup Connect
              </h1>

              <p className="text-xs text-gray-500">
                Find Startup Internships
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">

            <Link
              to="/"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Home
            </Link>

            <Link
              to="/internships"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Internships
            </Link>

            <Link
              to="/startups"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Startups
            </Link>

            <Link
              to="/about"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              About
            </Link>

            <Link
              to="/ai-mentor"
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              AI Mentor
            </Link>
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">

            <Link
              to="/login"
              className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition"
            >
              Login
            </Link>

            <HeadlessMenu as="div" className="relative">

              <HeadlessMenu.Button
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
              >
                Register
                <ChevronDown size={18} />
              </HeadlessMenu.Button>

              <HeadlessMenu.Items className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border overflow-hidden">

                <HeadlessMenu.Item>
                  {({ active }) => (
                    <Link
                      to="/student/register"
                      className={`block px-5 py-3 ${
                        active ? "bg-blue-50" : ""
                      }`}
                    >
                      👨‍🎓 Student Registration
                    </Link>
                  )}
                </HeadlessMenu.Item>

                <HeadlessMenu.Item>
                  {({ active }) => (
                    <Link
                      to="/startup/register"
                      className={`block px-5 py-3 ${
                        active ? "bg-blue-50" : ""
                      }`}
                    >
                      🚀 Startup Registration
                    </Link>
                  )}
                </HeadlessMenu.Item>

              </HeadlessMenu.Items>
            </HeadlessMenu>

          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:hidden pb-6 flex flex-col gap-4"
          >
            <Link to="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>

            <Link to="/internships" onClick={() => setMobileOpen(false)}>
              Internships
            </Link>

            <Link to="/startups" onClick={() => setMobileOpen(false)}>
              Startups
            </Link>

            <Link to="/about" onClick={() => setMobileOpen(false)}>
              About
            </Link>

            <Link to="/ai-mentor" onClick={() => setMobileOpen(false)}>
              AI Mentor
            </Link>

            <Link to="/login" onClick={() => setMobileOpen(false)}>
              Login
            </Link>

            <Link
              to="/student/register"
              onClick={() => setMobileOpen(false)}
            >
              Student Register
            </Link>

            <Link
              to="/startup/register"
              onClick={() => setMobileOpen(false)}
            >
              Startup Register
            </Link>
          </motion.div>
        )}

      </div>
    </motion.nav>
  );
}

export default Navbar;