const SPECIAL_PROJECT_KEYWORDS = new Set([
    "retrofit",
    "brownfield",
    "revamp",
    "amc",
    "camc",
    "maintenance",
    "spares",
    "replacement",
    "bau",
    "acb",
    "Expansion"
  ]);

function isSpecialProject(text) {
    if (!text) return false;
    const t = text.toLowerCase();
    for (const k of SPECIAL_PROJECT_KEYWORDS) {
      if (t.includes(k)) return true;
    }
    return false;
  }
  export default function ResultsTable({ rows, filter, search })
  {
  const filtered = rows.filter(r => {
    const matchesFilter =
      filter === "ALL" || r.status === filter;
  
    const matchesSearch =
      !search ||
      r.project.toLowerCase().includes(search.toLowerCase()) ||
      (r.match && r.match.toLowerCase().includes(search.toLowerCase()));
  
    return matchesFilter && matchesSearch;
  });
  
  
    return (
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="overflow-x-auto max-h-[70vh]">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-slate-100">
              <tr>
                {["Source", "Project", "Best Match", "Score", "Status", "Lead"].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-400">
                    No results
                  </td>
                </tr>
              )}
  
              {filtered.map((r, i) => (
                <tr key={i}
                className={`border-t hover:bg-slate-50 ${
                  isSpecialProject(r.project) ? "bg-[#f5e6d3]" : ""
                }`}>
                  <td className="px-4 py-3 font-semibold">{r.source}</td>
                  <td className="px-4 py-3 truncate">{r.project}</td>
                  <td className="px-4 py-3 truncate">{r.match || "—"}</td>
                  <td className="px-4 py-3">{r.score.toFixed(2)}</td>
                  <td className="px-4 py-3">{r.status}</td>
                  <td className="px-4 py-3">{r.lead}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  