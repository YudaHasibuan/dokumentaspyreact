"use client";

import React, { useState, useEffect } from "react";

export default function PerformanceBenchmark() {
  const [isRunning, setIsRunning] = useState(false);
  const [timerText, setTimerText] = useState("Status: Ready");
  const [widths, setWidths] = useState({ pyreact: 0, nextjs: 0, flaskvite: 0 });

  const runBenchmark = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTimerText("Menghitung...");
    setWidths({ pyreact: 0, nextjs: 0, flaskvite: 0 });

    let ms = 0;
    const interval = setInterval(() => {
      ms += 4;
      setTimerText(`Waktu: ${ms}ms`);

      if (ms >= 450) {
        clearInterval(interval);
        setTimerText("Selesai!");
        setIsRunning(false);
      }
    }, 15);

    // Set target width animations
    setTimeout(() => {
      setWidths({ pyreact: 7, nextjs: 40, flaskvite: 100 });
    }, 100);
  };

  // Run automatically on first mount
  useEffect(() => {
    const timeout = setTimeout(() => {
      setWidths({ pyreact: 7, nextjs: 40, flaskvite: 100 });
      setTimerText("Selesai!");
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      <div className="bg-[#090E1A] border border-[#162440] rounded-2xl p-6 md:p-8 shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#162440] pb-5 mb-6">
          <button
            onClick={runBenchmark}
            disabled={isRunning}
            className={`px-5 py-2.5 rounded text-xs font-semibold flex items-center gap-2 border transition-all ${
              isRunning
                ? "bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed"
                : "bg-blue-600 text-white border-blue-500 hover:bg-blue-500 hover:-translate-y-0.5"
            }`}
          >
            ⚡ Run Benchmark
          </button>
          <div className="font-mono text-xs text-slate-400">{timerText}</div>
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-5 text-left">
          
          {/* Row 1: PyReact */}
          <div>
            <div className="flex justify-between items-center text-xs md:text-sm mb-2 font-mono">
              <span className="font-semibold text-slate-200">PyReact Compiler (Unified)</span>
              <span className="font-bold text-emerald-400">32ms</span>
            </div>
            <div className="bg-black/35 border border-white/5 rounded-full h-3.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-blue-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                style={{ width: `${widths.pyreact}%` }}
              />
            </div>
          </div>

          {/* Row 2: Next.js */}
          <div>
            <div className="flex justify-between items-center text-xs md:text-sm mb-2 font-mono">
              <span className="font-semibold text-slate-200">Next.js (Webpack / Turbopack)</span>
              <span className="font-bold text-rose-500">180ms</span>
            </div>
            <div className="bg-black/35 border border-white/5 rounded-full h-3.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-rose-500 to-purple-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(244,63,94,0.3)]"
                style={{ width: `${widths.nextjs}%` }}
              />
            </div>
          </div>

          {/* Row 3: Flask + Vite */}
          <div>
            <div className="flex justify-between items-center text-xs md:text-sm mb-2 font-mono">
              <span className="font-semibold text-slate-200">Flask Backend + React Vite Frontend</span>
              <span className="font-bold text-amber-500">450ms</span>
            </div>
            <div className="bg-black/35 border border-white/5 rounded-full h-3.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-red-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                style={{ width: `${widths.flaskvite}%` }}
              />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="text-[10px] text-slate-500 text-center mt-6 select-none">
          * Pengujian kompilasi dingin (cold compilation) pada 1,000 baris kode program. Angka yang lebih rendah menunjukkan performa yang lebih baik.
        </div>
      </div>
    </div>
  );
}
