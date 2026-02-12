export default function FilterBar({
  filter,
  setFilter,
  activeVertical,
  search,
  setSearch
}) {
  return (
    <div className="flex justify-between items-center gap-4">

      {/* LEFT: FILTER BUTTONS */}
      <div className="flex gap-3">
        {["ALL", "YES", "REVIEW", "NO"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium
              ${
                filter === f
                  ? activeVertical === "Healthcare"
                    ? "bg-emerald-600 text-white"
                    : activeVertical === "Higher Education"
                    ? "bg-orange-600 text-white"
                    : "bg-blue-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
          >
            {f === "YES" ? "EXISTS" : f === "NO" ? "NEW LEAD" : f}
          </button>
        ))}
      </div>

      {/* RIGHT: SEARCH BAR */}
      <div>
        <input
          type="text"
          placeholder="Search project..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 text-sm rounded-lg border border-slate-300
                     focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
    </div>
  );
}
