import startups from "../../data/startups";
import StartupCard from "../ui/StartupCard";

function FeaturedStartups() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

           <h2 className="text-5xl font-bold text-slate-900">
             Discover India's Fastest Growing Startups
            </h2>

       <p className="mt-5 text-gray-600 text-lg max-w-3xl mx-auto">
        Apply to internships from carefully selected startups across FinTech,
       AI, SaaS, HealthTech, Quick Commerce and more.
        </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {startups.map((startup) => (
            <StartupCard
              key={startup.id}
              startup={startup}
            />
          ))}

        </div>

        <div className="text-center mt-16">

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-10 py-4 rounded-xl font-semibold text-lg">
            View All Startups
          </button>

        </div>

      </div>

    </section>
  );
}

export default FeaturedStartups;