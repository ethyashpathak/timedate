import { useState } from "react";
import { DateTimeRangePicker } from "./components";
import type { InstantRange } from "./components/types";
import "./App.css";

const normalizeEpoch = (ms: number) => {
  const d = new Date(ms);
  d.setSeconds(0, 0);
  return d.getTime();
};

function App() {
  const now = normalizeEpoch(Date.now());

  const [range, setRange] = useState<InstantRange>({
    start: now,
    end: now + 60 * 60 * 1000,
  });

  const handleRangeChange = (newRange: InstantRange) => {
    setRange(newRange);

    console.log("New Range:", {
      start: new Date(newRange.start).toISOString(),
      end: new Date(newRange.end).toISOString(),
    });
  };

  const durationMinutes = Math.round((range.end - range.start) / 1000 / 60);

return (
  <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 p-6">
    <div className="w-full h-[calc(100vh-3rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden grid grid-cols-1 xl:grid-cols-2">
      
      <div className="overflow-y-auto p-12">
        <DateTimeRangePicker value={range} onChange={handleRangeChange} />
      </div>

      <div className="overflow-y-auto p-12 border-l border-slate-200 bg-gradient-to-br from-slate-50 to-white">
        <h3 className="text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">
          Stored Output
        </h3>

        <div className="space-y-6 text-lg">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-md">
            <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">
              Start
            </div>
            <div className="text-2xl font-extrabold text-slate-900 break-all">
              {range.start}
            </div>
            <div className="mt-2 text-sm text-slate-600">
              {new Date(range.start).toLocaleString()}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-md">
            <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">
              End
            </div>
            <div className="text-2xl font-extrabold text-slate-900 break-all">
              {range.end}
            </div>
            <div className="mt-2 text-sm text-slate-600">
              {new Date(range.end).toLocaleString()}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 shadow-md">
            <div className="text-sm font-bold text-blue-700 uppercase tracking-widest mb-2">
              Duration
            </div>
            <div className="text-3xl font-extrabold text-blue-900">
              {durationMinutes} minutes
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm text-slate-500 leading-relaxed">
          Note: The stored values are UTC epoch timestamps (ms). Display is
          based on your browser timezone unless explicitly formatted.
        </p>
      </div>
    </div>
  </div>
);
}

export default App;
