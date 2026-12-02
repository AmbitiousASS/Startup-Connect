import { Search, MapPin } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(e) {
    e.preventDefault();

    const searchParams = new URLSearchParams();

    if (search.trim()) {
      searchParams.set("search", search.trim());
    }

    if (location.trim()) {
      searchParams.set("location", location.trim());
    }

    navigate(`/internships?${searchParams.toString()}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mt-10 w-full max-w-3xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 flex flex-col md:flex-row gap-3">

        {/* Internship Search */}

        <div className="flex items-center flex-1 px-4">
          <Search
            className="text-blue-600"
            size={22}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Internship, Skill or Startup..."
            className="w-full ml-3 outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Location */}

        <div className="flex items-center flex-1 px-4 border-l border-gray-200">
          <MapPin
            className="text-blue-600"
            size={22}
          />

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="w-full ml-3 outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Search Button */}

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-xl font-semibold"
        >
          Search
        </button>

      </div>
    </form>
  );
}

export default SearchBar;