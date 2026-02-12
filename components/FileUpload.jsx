export default function FileUpload({
  setBFile,
  setEaFile,
  setEpFile,
  threshold,
  setThreshold,
  hideMatchBelow,
  setHideMatchBelow,
  activeVertical,
  run,
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-7 gap-4 items-end">

      {/* FILE UPLOADS */}
      {[
        ["Buildings CSV", setBFile],
        ["EA CSV", setEaFile],
        ["EP CSV", setEpFile],
      ].map(([label, setter]) => (
        <div key={label}>
          <label className="text-sm font-medium text-slate-600">
            {label}
          </label>
          <input
            type="file"
            onChange={e => setter(e.target.files[0])}
            className="mt-1 w-full text-sm file:mr-3 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:bg-slate-100 file:text-slate-700
                       hover:file:bg-slate-200"
          />
        </div>
      ))}

      {/* EXISTS THRESHOLD */}
      <div>
        <label className="text-sm font-medium text-slate-600">
          Exists Threshold %
        </label>
        <input
          type="number"
          value={threshold}
          onChange={e => setThreshold(+e.target.value || 65)}
          className="mt-1 w-full rounded-lg border px-3 py-2"
        />
      </div>

      {/* 🔴 NEW: HIDE MATCH BELOW */}
      <div>
        <label className="text-sm font-medium text-slate-600">
          Hide match below %
        </label>
        <input
          type="number"
          placeholder="e.g. 45"
          value={hideMatchBelow}
          onChange={e => setHideMatchBelow(e.target.value)}
          className="mt-1 w-full rounded-lg border px-3 py-2"
        />
      </div>

      {/* RUN BUTTON */}
      <button
        onClick={run}
        className={`h-11 rounded-xl text-white font-semibold ${
          activeVertical === "Healthcare"
            ? "bg-emerald-600 hover:bg-emerald-700"
            : activeVertical === "Higher Education"
            ? "bg-orange-600 hover:bg-orange-700"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
        
      >
        Run Matcher
      </button>

    </div>
  );
}
