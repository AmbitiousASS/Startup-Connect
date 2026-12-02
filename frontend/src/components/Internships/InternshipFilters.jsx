import { Search, Filter } from "lucide-react";

function InternshipFilters({
  search,
  setSearch,
  category,
  setCategory,
  location,
  setLocation,
  mode,
  setMode,
}) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-8">

      <div className="flex items-center gap-3 mb-6">

        <Filter
          size={22}
          className="text-blue-600"
        />

        <h2 className="text-xl font-bold">
          Find Your Internship
        </h2>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="relative">

          <Search
            size={19}
            className="absolute left-3 top-3.5 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search role or company"
            className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >

          <option value="">
            All Categories
          </option>

          <option value="Software Development">
            Software Development
          </option>

          <option value="AI/ML">
            AI / ML
          </option>

          <option value="Data Science">
            Data Science
          </option>

          <option value="Product">
            Product
          </option>

          <option value="Design">
            Design
          </option>

          <option value="Marketing">
            Marketing
          </option>

        </select>

        <select
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >

          <option value="">
            All Locations
          </option>

          <option value="Pune">
            Pune
          </option>

          <option value="Mumbai">
            Mumbai
          </option>

          <option value="Bangalore">
            Bangalore
          </option>

          <option value="Hyderabad">
            Hyderabad
          </option>

          <option value="Delhi">
            Delhi
          </option>

          <option value="Remote">
            Remote
          </option>

        </select>

        <select
          value={mode}
          onChange={(e) =>
            setMode(e.target.value)
          }
          className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >

          <option value="">
            All Work Modes
          </option>

          <option value="Remote">
            Remote
          </option>

          <option value="Hybrid">
            Hybrid
          </option>

          <option value="On-site">
            On-site
          </option>

        </select>

      </div>

    </div>
  );
}

export default InternshipFilters;