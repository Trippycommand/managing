import { useState } from "react";
import Header from "../components/Header";
import Matcher from "../components/Matcher";
import { VERTICALS } from "../lib/verticals";

export default function Home() {
  const [activeVertical, setActiveVertical] = useState(VERTICALS[0]);

  return (
    <>
      <Header
        activeVertical={activeVertical}
        setActiveVertical={setActiveVertical}
      />

      <main>
        {activeVertical === "Pharma" ||
          activeVertical === "Healthcare" ||
          activeVertical === "Higher Education" ? (
          <Matcher activeVertical={activeVertical} />
        ) : (
          <ComingSoon vertical={activeVertical} />
        )}

      </main>
    </>
  );
}

function ComingSoon({ vertical }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
      <div className="bg-white rounded-2xl shadow p-10 text-center max-w-md">
        <h2 className="text-2xl font-bold">{vertical}</h2>
        <p className="mt-3 text-slate-600">
          Mining for this vertical will be available soon.
        </p>
      </div>
    </div>
  );
}
