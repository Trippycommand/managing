import { VERTICALS } from "../lib/verticals";

export default function Header({ activeVertical, setActiveVertical }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 space-y-3">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Opportunity Mining Platform
            </h1>
            <p className="text-xs text-slate-500">
              Vertical-wise Sales Intelligence
            </p>
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
            DEV
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {VERTICALS.map(v => (
            <button
              key={v}
              onClick={() => setActiveVertical(v)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition
                ${activeVertical === v
                  ? v === "Healthcare"
                    ? "bg-emerald-600 text-white"
                    : v === "Higher Education"
                    ? "bg-orange-600 text-white"
                    : "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                

                }`}
            >
              {v}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
}
