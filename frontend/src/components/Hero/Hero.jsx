import SearchBar from "./SearchBar";
import HeroStats from "./HeroStats";

function Hero() {
  return (
    <section className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-6">

      <h1 className="text-6xl font-bold text-slate-900 text-center">
        Find Your Dream Startup Internship
      </h1>

      <p className="text-xl text-gray-600 mt-6 text-center max-w-2xl">
        Connect with innovative startups, gain real-world experience,
        and kickstart your career.
      </p>

      <SearchBar />

      <HeroStats />

    </section>
  );
}

export default Hero;