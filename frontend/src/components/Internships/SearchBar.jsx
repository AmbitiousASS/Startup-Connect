function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search internships..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full border rounded-xl p-4"
    />
  );
}

export default SearchBar;