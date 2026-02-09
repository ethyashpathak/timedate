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
  const durationHours = Math.floor(durationMinutes / 60);
  const remainingMinutes = durationMinutes % 60;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-0 overflow-hidden">
      <div className="h-screen w-full grid grid-cols-1 xl:grid-cols-5">
        <div className="xl:col-span-3 overflow-y-auto bg-gradient-to-br from-slate-800 via-purple-900 to-slate-900 backdrop-blur-xl">
          <div className="min-h-full p-8 md:p-12 lg:p-16">
            <div className="max-w-5xl mx-auto">
              <DateTimeRangePicker value={range} onChange={handleRangeChange} />
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 overflow-y-auto bg-gradient-to-br from-slate-800 via-purple-900 to-slate-900 text-white">
          <div className="min-h-full p-8 md:p-12 lg:p-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 animate-pulse"></div>
                  <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-200">
                    Live Output
                  </h3>
                </div>
                <p className="text-lg text-purple-200 font-medium">
                  Real-time range monitoring
                </p>
              </div>

              <div className="space-y-6">
                <div className="group p-8 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/30 shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                    <div className="text-sm font-black text-blue-300 uppercase tracking-widest">
                      Start Time
                    </div>
                  </div>
                  <div className="text-4xl font-black text-white mb-4 break-all font-mono">
                    {range.start}
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
                    <div className="text-xl font-bold text-blue-200">
                      {new Date(range.start).toLocaleString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-12 bg-gradient-to-r from-transparent via-purple-400 to-transparent rounded-full"></div>
                    <div className="text-3xl">→</div>
                    <div className="h-1 w-12 bg-gradient-to-r from-transparent via-purple-400 to-transparent rounded-full"></div>
                  </div>
                </div>

                <div className="group p-8 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-400/30 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-purple-400"></div>
                    <div className="text-sm font-black text-purple-300 uppercase tracking-widest">
                      End Time
                    </div>
                  </div>
                  <div className="text-4xl font-black text-white mb-4 break-all font-mono">
                    {range.end}
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
                    <div className="text-xl font-bold text-purple-200">
                      {new Date(range.end).toLocaleString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>

                <div className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-emerald-500/30 to-teal-500/30 border-2 border-emerald-400/50 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 animate-pulse"></div>
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                      <div className="text-sm font-black text-emerald-300 uppercase tracking-widest">
                        Total Duration
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="text-6xl font-black text-white">
                        {durationHours > 0 && (
                          <span>
                            {durationHours}
                            <span className="text-3xl text-emerald-300 ml-2">
                              {durationHours === 1 ? "hour" : "hours"}
                            </span>
                          </span>
                        )}
                        {durationHours > 0 && remainingMinutes > 0 && (
                          <span className="text-4xl text-emerald-200 mx-3">+</span>
                        )}
                        {remainingMinutes > 0 && (
                          <span>
                            {remainingMinutes}
                            <span className="text-3xl text-emerald-300 ml-2">
                              {remainingMinutes === 1 ? "min" : "mins"}
                            </span>
                          </span>
                        )}
                        {durationMinutes === 0 && (
                          <span>
                            0<span className="text-3xl text-emerald-300 ml-2">mins</span>
                          </span>
                        )}
                      </div>
                      <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
                        <div className="text-2xl font-bold text-emerald-200">
                          {durationMinutes.toLocaleString()} total minutes
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">ℹ️</div>
                  <div className="text-sm text-purple-200 leading-relaxed">
                    <div className="font-bold mb-2">Technical Details</div>
                    <div>
                      Values are stored as UTC epoch timestamps in milliseconds.
                      Display formatting is based on your browser's timezone
                      unless explicitly configured otherwise.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;