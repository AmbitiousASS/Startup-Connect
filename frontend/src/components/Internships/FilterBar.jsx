function FilterBar({ mode, setMode }) {
  const filters = ["All", "Remote", "Hybrid", "Onsite"];

  return (
    <div className="flex gap-4 mb-8 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setMode(filter)}
          className={`px-5 py-2 rounded-xl transition ${
            mode === filter
              ? "bg-blue-600 text-white"
              : "bg-slate-200 hover:bg-slate-300"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;