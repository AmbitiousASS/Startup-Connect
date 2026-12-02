import { Link } from "react-router-dom";
import SearchBar from "../components/Hero/SearchBar";
import InternshipSearch from "../components/Internships/InternshipsSection";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* ================= HERO ================= */}

      <section className="bg-linear-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-24 text-center">

          <p className="uppercase tracking-widest text-blue-200 font-semibold mb-4">
            Startup Connect
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Find Your Next
            <span className="text-blue-200">
              {" "}Startup Internship
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-blue-100">
            Discover meaningful internship opportunities at India's
            growing startups and build real-world experience.
          </p>

          <SearchBar />

        </div>

      </section>

      {/* ================= INTERNSHIPS ================= */}

      <InternshipSearch />

      {/* ================= STARTUPS ================= */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-5">

            <div>

              <p className="text-blue-600 font-semibold uppercase tracking-wide">
                Explore Companies
              </p>

              <h2 className="text-4xl font-bold text-slate-900 mt-2">
                Discover Growing Startups
              </h2>

              <p className="text-slate-500 mt-3 max-w-2xl">
                Explore startups that are building innovative products
                and looking for talented students.
              </p>

            </div>

            {/* Connection 4 */}

            <Link
              to="/startups"
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold transition"
            >
              View All Startups
            </Link>

          </div>

          {/* Startup Preview */}

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">

              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-5">

                <span className="text-2xl font-bold text-green-600">
                  Z
                </span>

              </div>

              <h3 className="text-xl font-bold">
                Zepto
              </h3>

              <p className="text-slate-500 mt-2">
                Quick commerce and technology-driven startup.
              </p>

              <Link
                to="/startups"
                className="inline-block mt-5 text-blue-600 font-semibold"
              >
                View Startup →
              </Link>

            </div>

            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">

              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-5">

                <span className="text-2xl font-bold text-blue-600">
                  R
                </span>

              </div>

              <h3 className="text-xl font-bold">
                Razorpay
              </h3>

              <p className="text-slate-500 mt-2">
                Fintech company building modern payment infrastructure.
              </p>

              <Link
                to="/startups"
                className="inline-block mt-5 text-blue-600 font-semibold"
              >
                View Startup →
              </Link>

            </div>

            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 flex flex-col justify-between">

              <div>
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-5 overflow-hidden p-2 border border-slate-100">
                  <img
                    src="https://logo.clearbit.com/cloudsek.com"
                    alt="CloudSEK Logo"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://ui-avatars.com/api/?name=CloudSEK&background=0D9488&color=fff";
                    }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900">
                    CloudSEK
                  </h3>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>

                <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                  Cybersecurity and digital threat prediction platform protecting global enterprises.
                </p>
              </div>

              <Link
                to="/startups"
                className="inline-block mt-5 text-blue-600 font-semibold text-sm hover:underline"
              >
                View Openings →
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= AI SECTION ================= */}

      <section className="py-20 bg-slate-900 text-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-3xl">

            <p className="text-blue-400 font-semibold uppercase tracking-wide text-xs">
              AI-Powered Career Accelerator
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-3 tracking-tight">
              Build a stronger career with AI
            </h2>

            <p className="text-slate-300 text-lg mt-4 leading-relaxed">
              Get instant ATS resume feedback, practice tailored technical interview questions,
              and discover high-impact skills mapped directly to real startup openings.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/ai-mentor"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition shadow-lg shadow-blue-600/30"
              >
                <span>Launch AI Career Suite</span>
                <span>→</span>
              </Link>
            </div>

          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">

            {/* Card 1: Resume Review */}
            <div className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-3xl p-7 transition flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-400/20 text-blue-400 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <span className="text-2xl">📄</span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  Resume Review & ATS
                </h3>

                <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                  Get instant AI-driven feedback on your resume keywords, STAR formatting, and ATS score.
                </p>
              </div>

              <Link
                to="/ai-mentor?tool=resume"
                className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-3 rounded-xl transition text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Review Resume</span>
                <span>→</span>
              </Link>
            </div>

            {/* Card 2: Interview Prep */}
            <div className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-3xl p-7 transition flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <span className="text-2xl">💬</span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  Interview Simulator
                </h3>

                <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                  Practice real coding and design questions with hints, talking points, and model answers.
                </p>
              </div>

              <Link
                to="/ai-mentor?tool=interview"
                className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-3 rounded-xl transition text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Practice Interview</span>
                <span>→</span>
              </Link>
            </div>

            {/* Card 3: Skill Recommendation */}
            <div className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-3xl p-7 transition flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-400/20 text-purple-400 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <span className="text-2xl">⚡</span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  Skill Roadmaps
                </h3>

                <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                  Discover the must-have stacks and frameworks actively sought by 50+ partner startups.
                </p>
              </div>

              <Link
                to="/ai-mentor?tool=skills"
                className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-3 rounded-xl transition text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Explore Skills</span>
                <span>→</span>
              </Link>
            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="py-20 bg-blue-600 text-white text-center">

        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-4xl font-bold">
            Ready to start your internship journey?
          </h2>

          <p className="mt-4 text-blue-100 text-lg">
            Explore opportunities from startups and start building
            real-world experience.
          </p>

          <Link
            to="/internships"
            className="inline-block mt-8 bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold transition"
          >
            Explore Internships
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;