import { useState } from "react";
import { parseCSV } from "../lib/shared/csvParser";
import { getVertical } from "../lib/verticalRegistry";
import { buildCompanySet } from "../lib/verticals/pharma/companyExtractor";

import FileUpload from "./FileUpload";
import FilterBar from "./FilterBar";
import ResultsTable from "./ResultsTable";

export default function Matcher({ activeVertical }) {
  const [bFile, setBFile] = useState(null);
  const [eaFile, setEaFile] = useState(null);
  const [epFile, setEpFile] = useState(null);
  const [threshold, setThreshold] = useState(65);
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [hideMatchBelow, setHideMatchBelow] = useState("");
  const [search, setSearch] = useState("");

  const run = async () => {
    if (!bFile || (!eaFile && !epFile)) {
      alert("Upload Buildings and at least one EA or EP file");
      return;
    }

    /* =========================
       LOAD BUILDINGS
    ========================= */

    const allBuildings = await parseCSV(bFile);

    // 🔥 Build dynamic pharma company set from B database
    const dynamicCompanySet =
      activeVertical === "Pharma"
        ? buildCompanySet(allBuildings)
        : null;

    const vertical = getVertical(activeVertical);

    // Apply vertical filter if exists
    const buildings = vertical.filter
      ? allBuildings.filter(b => vertical.filter(b))
      : allBuildings;

    let result = [];

    /* =========================
       PROCESS EA / EP FILES
    ========================= */

    const runOne = async (file, label) => {
      const data = await parseCSV(file);

      const filteredData = vertical.filter
        ? data.filter(project => vertical.filter(project))
        : data;

      return filteredData.map(project => {
        let best = { score: 0, match: "" };

        buildings.forEach(b => {
          const score =
            activeVertical === "Pharma"
              ? vertical.match(project, b, dynamicCompanySet)
              : vertical.match(project, b);

          if (score > best.score) {
            best = { score, match: b };
          }
        });

        let status = "NO";
        let lead = "NEW LEAD";
        let match = "";

        if (best.score >= threshold) {
          status = "YES";
          lead = "EXISTS";
          match = best.match;
        } else if (best.score >= 35) {
          status = "REVIEW";
          lead = "CHECK";
          match =
            hideMatchBelow && best.score < Number(hideMatchBelow)
              ? ""
              : best.match;
        }

        return {
          source: label,
          project,
          match,
          score: best.score,
          status,
          lead
        };
      });
    };

    if (eaFile) result.push(...(await runOne(eaFile, "EA")));
    if (epFile) result.push(...(await runOne(epFile, "EP")));

    setRows(result);
  };

  /* =========================
     FILTERED ROW COUNT
  ========================= */

  const filteredCount =
    filter === "ALL"
      ? rows.length
      : rows.filter(r => r.status === filter).length;

  return (
    <div className="min-h-screen bg-gradient-to-br p-8 from-slate-100 to-slate-200">
      <div className="max-w-7xl mx-auto space-y-6">
        <FileUpload
          setBFile={setBFile}
          setEaFile={setEaFile}
          setEpFile={setEpFile}
          threshold={threshold}
          setThreshold={setThreshold}
          setHideMatchBelow={setHideMatchBelow}
          activeVertical={activeVertical}
          run={run}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          activeVertical={activeVertical}
          search={search}
          setSearch={setSearch}
        />

        <div className="flex justify-between items-center">
          <div className="text-sm font-medium text-slate-700">
            Showing{" "}
            <span className="font-semibold">{filteredCount}</span> of{" "}
            <span className="font-semibold">{rows.length}</span> results
          </div>
        </div>

        <ResultsTable rows={rows} filter={filter} search={search} />
      </div>
    </div>
  );
}
