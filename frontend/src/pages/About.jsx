function About() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <span className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-semibold mb-5">
            About Startup Connect
          </span>

          <h1 className="text-5xl font-bold text-slate-900">
            Connecting Students With
            <span className="text-blue-600"> Growing Startups</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Startup Connect is an AI-powered internship platform designed
            to help students discover meaningful opportunities at
            innovative startups.
          </p>

        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10 items-center">

            <div>

              <h2 className="text-3xl font-bold text-slate-900 mb-5">
                Our Mission
              </h2>

              <p className="text-slate-600 leading-7 mb-4">
                Finding a good internship should not be difficult.
                Startup Connect brings students and startups together
                through a simple and transparent platform.
              </p>

              <p className="text-slate-600 leading-7">
                Students can discover internships, save opportunities,
                apply for positions and manage their applications from
                one place.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-sm p-8">

              <div className="grid grid-cols-2 gap-5">

                <div className="bg-blue-50 rounded-2xl p-6">
                  <h3 className="text-3xl font-bold text-blue-600">
                    50+
                  </h3>
                  <p className="text-slate-600 mt-2">
                    Internship Opportunities
                  </p>
                </div>

                <div className="bg-green-50 rounded-2xl p-6">
                  <h3 className="text-3xl font-bold text-green-600">
                    20+
                  </h3>
                  <p className="text-slate-600 mt-2">
                    Startup Categories
                  </p>
                </div>

                <div className="bg-purple-50 rounded-2xl p-6">
                  <h3 className="text-3xl font-bold text-purple-600">
                    AI
                  </h3>
                  <p className="text-slate-600 mt-2">
                    Smart Career Assistance
                  </p>
                </div>

                <div className="bg-orange-50 rounded-2xl p-6">
                  <h3 className="text-3xl font-bold text-orange-600">
                    1
                  </h3>
                  <p className="text-slate-600 mt-2">
                    Connected Platform
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            Why Startup Connect?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="rounded-2xl border p-7 hover:shadow-lg transition">

              <div className="text-3xl mb-4">
                🎯
              </div>

              <h3 className="text-xl font-bold mb-3">
                Relevant Opportunities
              </h3>

              <p className="text-slate-600">
                Discover internships based on your skills, interests
                and career goals.
              </p>

            </div>

            <div className="rounded-2xl border p-7 hover:shadow-lg transition">

              <div className="text-3xl mb-4">
                🤖
              </div>

              <h3 className="text-xl font-bold mb-3">
                AI Assistance
              </h3>

              <p className="text-slate-600">
                Get help with resumes, interview preparation and
                career-related questions.
              </p>

            </div>

            <div className="rounded-2xl border p-7 hover:shadow-lg transition">

              <div className="text-3xl mb-4">
                🚀
              </div>

              <h3 className="text-xl font-bold mb-3">
                Startup Experience
              </h3>

              <p className="text-slate-600">
                Gain practical experience by working with innovative
                and growing startups.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default About;