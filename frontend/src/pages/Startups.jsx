import startups from "../data/startupData";

function Startups() {
  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <span className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-semibold mb-5">
            Explore Startups
          </span>

          <h1 className="text-5xl font-bold text-slate-900">
            Discover India's
            <span className="text-blue-600"> Emerging Startups</span>
          </h1>

          <p className="mt-5 text-lg text-slate-600 max-w-3xl mx-auto">
            Explore innovative companies and discover internship
            opportunities where you can gain real-world experience.
          </p>

        </div>

      </section>

      <section className="py-16">

        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

            {startups.map((startup) => (

              <div
                key={startup.id}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg border border-slate-100 transition flex flex-col justify-between"
              >

                <div>
                  <div className="flex items-center gap-4 mb-5">

                    <img
                      src={startup.logo}
                      alt={`${startup.name} Logo`}
                      className="w-14 h-14 rounded-2xl border border-slate-100 object-contain p-1.5 bg-slate-50 shadow-2xs"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(startup.name)}&background=0D8ABC&color=fff`;
                      }}
                    />

                    <div>

                      <h2 className="text-xl font-bold text-slate-900">
                        {startup.name}
                      </h2>

                      <p className="text-blue-600 text-xs font-semibold">
                        {startup.industry}
                      </p>

                    </div>

                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {startup.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex justify-between items-center">

                  <span className="text-xs text-slate-500 font-medium">
                    📍 {startup.location}
                  </span>

                  <a
                    href={`/internships?search=${encodeURIComponent(startup.name)}`}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition"
                  >
                    View Openings →
                  </a>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </div>
  );
}

export default Startups;