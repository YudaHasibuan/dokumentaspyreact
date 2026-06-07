"use client";

import React, { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items: FaqItem[] = [
    {
      q: "Dapatkah saya menggunakan package npm dan pip secara bersamaan?",
      a: "Ya! Compiler PyReact mendeteksi impor pip (di dalam blok server) dan impor npm (di dalam komponen UI). Saat proses build, compiler otomatis menginstal dependensi Python ke environment virtual, dan dependensi Node ke node_modules menggunakan pnpm/npm secara paralel.",
    },
    {
      q: "Bagaimana cara kerja autentikasi bawaan PyReact?",
      a: "PyReact menyediakan modul @auth siap pakai. Cukup tambahkan use_auth() di sisi client, dan sistem runtime akan mengelola session token berbasis HttpOnly JWT secara otomatis tanpa perlu menulis kode login token manual di backend.",
    },
    {
      q: "Apakah PyReact mendukung Server-Side Rendering (SSR)?",
      a: "Ya. Secara default, target deployment Flask/FastAPI merender HTML awal secara server-side (SSR) untuk SEO maksimal, kemudian melakukan hidrasi client-side menggunakan React untuk interaktivitas dinamis (PWA).",
    },
    {
      q: "Apakah ada integrasi editor untuk VS Code?",
      a: "Tentu. Kami memiliki VS Code Extension resmi yang mendukung syntax highlighting file .pyreact, autocomplete dua arah (prop types Python di dalam JSX), dan LSP (Language Server Protocol) untuk pengecekan tipe statis secara real-time.",
    },
  ];

  const toggleIndex = (idx: number) => {
    setActiveIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-6 flex flex-col gap-4 text-left">
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;

        return (
          <div
            key={idx}
            className="bg-[#090E1A] border border-[#162440] rounded-xl overflow-hidden hover:border-[#3b82f6]/30 hover:shadow-lg transition-all"
          >
            {/* Question Bar */}
            <button
              onClick={() => toggleIndex(idx)}
              className="w-full bg-transparent border-none p-5 flex justify-between items-center text-left text-slate-100 text-sm md:text-base font-semibold cursor-pointer outline-none select-none"
            >
              <span>{item.q}</span>
              <span
                className={`text-slate-400 text-lg transition-transform duration-300 ${
                  isActive ? "rotate-185 text-blue-500" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {/* Answer Frame */}
            <div
              className="transition-all duration-300 ease-in-out overflow-hidden"
              style={{
                maxHeight: isActive ? "200px" : "0px",
                borderTop: isActive ? "1px solid rgba(255, 255, 255, 0.03)" : "none",
              }}
            >
              <div className="p-5 text-slate-400 text-sm leading-relaxed bg-[#0b111e]/20">
                {item.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
