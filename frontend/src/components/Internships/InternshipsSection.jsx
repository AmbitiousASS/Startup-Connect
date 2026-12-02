import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import useInternships from "../../hooks/useInternships";
import InternshipCard from "./InternshipCard";

function InternshipsSection() {
  const { internships } = useInternships();

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const location = searchParams.get("location") || "";

  const filteredInternships = useMemo(() => {
    return internships.filter((internship) => {
      const searchText = search.toLowerCase().trim();
      const locationText = location.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        internship.role?.toLowerCase().includes(searchText) ||
        internship.company?.toLowerCase().includes(searchText) ||
        internship.category?.toLowerCase().includes(searchText) ||
        internship.description?.toLowerCase().includes(searchText) ||
        internship.requirements?.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      const matchesLocation =
        !locationText ||
        internship.location?.toLowerCase().includes(locationText);

      return matchesSearch && matchesLocation;
    });
  }, [internships, search, location]);

  function clearFilters() {
    setSearchParams({});
  }

  return (
    <section className="py-16 bg-slate-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-12">

          <h2 className="text-5xl font-bold text-slate-900">
            Latest Internship Opportunities
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Discover internships from India's fastest-growing startups.
          </p>

        </div>

        {/* Active Search */}

        {(search || location) && (
          <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-slate-100">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div>

                <p className="text-sm text-slate-500">
                  Search results
                </p>

                <p className="font-semibold text-slate-900 mt-1">

                  {search && (
                    <span>
                      Internship: "{search}"
                    </span>
                  )}

                  {search && location && (
                    <span className="mx-2">
                      •
                    </span>
                  )}

                  {location && (
                    <span>
                      Location: "{location}"
                    </span>
                  )}

                </p>

              </div>

              <button
                onClick={clearFilters}
                className="border border-slate-200 hover:bg-slate-50 px-5 py-2 rounded-xl font-semibold"
              >
                Clear Search
              </button>

            </div>

          </div>
        )}

        {/* Result Count */}

        <div className="mb-6">

          <p className="text-slate-500">
            {filteredInternships.length} internship
            {filteredInternships.length !== 1 ? "s" : ""} found
          </p>

        </div>

        {/* Internship Cards */}

        {filteredInternships.length === 0 ? (

          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">

            <h3 className="text-2xl font-bold text-slate-900">
              No internships found
            </h3>

            <p className="text-slate-500 mt-3">
              Try searching for another role, skill, startup or location.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Show All Internships
            </button>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 gap-8">

            {filteredInternships.map((internship) => (
              <InternshipCard
                key={internship.id}
                internship={internship}
              />
            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default InternshipsSection;