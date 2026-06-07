"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ParticlesBackground from "@/components/ParticlesBackground";
import CliSimulator from "@/components/CliSimulator";
import RpcVisualizer from "@/components/RpcVisualizer";
import StudioDesigner from "@/components/StudioDesigner";
import AstPipeline from "@/components/AstPipeline";
import Documentation from "@/components/Documentation";
import PerformanceBenchmark from "@/components/PerformanceBenchmark";
import FaqAccordion from "@/components/FaqAccordion";
import DevToolsHUD from "@/components/DevToolsHUD";

export default function Home() {
  const [rotatedWord, setRotatedWord] = useState("AI-Powered");
  const [fadeState, setFadeState] = useState("fade-in");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [compilerStatus, setCompilerStatus] = useState("[AST] Scanning...");
  const [compilerProgress, setCompilerProgress] = useState(25);

  useEffect(() => {
    const statuses = [
      { text: "[AST] Scanning components...", progress: 25 },
      { text: "[AST] Error: Missing async token", progress: 50 },
      { text: "[AI] Auto-healing applied", progress: 80 },
      { text: "[Build] Ready in 0.8ms (100%)", progress: 100 },
    ];
    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % statuses.length;
      setCompilerStatus(statuses[step].text);
      setCompilerProgress(statuses[step].progress);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Hero word rotator
  useEffect(() => {
    const words = ["AI-Powered", "Fast", "Secure", "Zero-Cost", "Open-Source"];
    let idx = 0;

    const interval = setInterval(() => {
      setFadeState("fade-out");
      setTimeout(() => {
        idx = (idx + 1) % words.length;
        setRotatedWord(words[idx]);
        setFadeState("fade-in");
      }, 250);
    }, 3000);

    return () => clearInterval(interval);
  }, []);



  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-slate-100 flex flex-col">
      {/* 3D Wave & Framer Motion Mesh Background with Glass Blobs */}
      <ParticlesBackground />

      {/* Floating Capsule Header */}
      <header className="sticky top-0 z-50 w-full px-4 pt-4 md:pt-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {/* Logo capsule */}
          <a href="#" className="capsule-nav px-5 py-2.5 flex items-center gap-2 group hover:border-white/20 transition-all">
            <svg
              className="w-5.5 h-5.5 transition-all duration-300 group-hover:scale-110"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="reactGradHeader" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
                <linearGradient id="pythonGradHeader" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
                <linearGradient id="orbitGradHeader" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
              <ellipse 
                cx="16" 
                cy="16" 
                rx="13" 
                ry="5" 
                transform="rotate(-30 16 16)" 
                stroke="url(#orbitGradHeader)" 
                strokeWidth="2" 
                fill="none" 
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <path 
                d="M 16,4 H 22 A 6,6 0 0,1 28,10 V 14 A 6,6 0 0,1 22,20 H 18 V 16 H 22 A 2,2 0 0,0 24,14 V 12 A 2,2 0 0,0 22,10 H 14 A 2,2 0 0,0 12,12 V 18 A 6,6 0 0,1 6,24 H 4 V 20 H 6 A 2,2 0 0,0 8,18 V 12 A 8,8 0 0,1 16,4 Z" 
                fill="url(#reactGradHeader)" 
              />
              <path 
                d="M 16,4 H 22 A 6,6 0 0,1 28,10 V 14 A 6,6 0 0,1 22,20 H 18 V 16 H 22 A 2,2 0 0,0 24,14 V 12 A 2,2 0 0,0 22,10 H 14 A 2,2 0 0,0 12,12 V 18 A 6,6 0 0,1 6,24 H 4 V 20 H 6 A 2,2 0 0,0 8,18 V 12 A 8,8 0 0,1 16,4 Z" 
                fill="url(#pythonGradHeader)" 
                transform="rotate(180 16 16)" 
              />
              <circle cx="14.5" cy="7" r="1.2" fill="#090d16" />
              <circle cx="17.5" cy="25" r="1.2" fill="#090d16" />
            </svg>
            <span className="font-bold text-sm tracking-wider text-white select-none">
              pyreact
            </span>
          </a>

          {/* Nav Links capsule */}
          <nav className="hidden md:flex items-center gap-6 capsule-nav px-6 py-2.5 text-[11px] font-medium tracking-wider text-slate-400 select-none">
            <a href="#features" className="hover:text-white transition-colors">FITUR</a>
            <a href="#sandbox" className="hover:text-white transition-colors">STUDIO</a>
            <a href="#pipeline" className="hover:text-white transition-colors">ARSITEKTUR</a>
            <a href="#docs" className="hover:text-white transition-colors">DOKUMENTASI</a>
            <a href="#benchmarks" className="hover:text-white transition-colors">BENCHMARK</a>
          </nav>

          {/* Action button capsule */}
          <div className="flex items-center gap-3">
            <a
              href="#docs"
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-[0_2px_10px_rgba(234,88,12,0.25)] hover:shadow-[0_4px_15px_rgba(234,88,12,0.4)] hover:-translate-y-0.5 select-none"
            >
              mulai sekarang
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-grow flex flex-col items-center">
        
        {/* HERO SECTION */}
        <section className="relative w-full max-w-5xl mx-auto px-6 pt-16 md:pt-24 pb-16 flex flex-col items-center">
          {/* Animated RPC Router Card (Left Side Floating) */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: -20 }}
            animate={{ opacity: [0, 1], y: [0, -12, 0] }}
            transition={{
              opacity: { delay: 0.6, duration: 0.8 },
              y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
            }}
            className="absolute top-[25%] left-[2%] md:left-[4%] hidden lg:flex flex-col w-52 bg-[#090d16]/80 border border-white/10 rounded-xl p-3.5 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.7)] select-none text-left font-mono text-[10px]"
          >
            <div className="flex items-center gap-1.5 mb-2 border-b border-white/5 pb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 devtools-dot-pulse" />
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[8px]">pybridge™ router</span>
            </div>
            <div className="text-blue-400 font-bold">@pyreact.rpc</div>
            <div className="text-slate-200 pl-2">
              <span className="text-purple-400">async def</span> <span className="text-yellow-200">fetch_users</span>():
            </div>
            <div className="text-slate-400 pl-4">
              <span className="text-purple-400">return</span> db.query()
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full mt-3 overflow-hidden relative">
              <motion.div 
                animate={{ x: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute top-0 left-0 h-full w-16 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              />
            </div>
          </motion.div>

          {/* Animated Compiler Health Card (Right Side Floating) */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: [0, 1], y: [0, 12, 0] }}
            transition={{
              opacity: { delay: 0.6, duration: 0.8 },
              y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }
            }}
            className="absolute top-[20%] right-[2%] md:right-[4%] hidden lg:flex flex-col w-52 bg-[#090d16]/80 border border-white/10 rounded-xl p-3.5 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.7)] select-none text-left font-mono text-[10px]"
          >
            <div className="flex items-center gap-1.5 mb-2 border-b border-white/5 pb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 devtools-dot-pulse" />
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[8px]">compiler diagnostic</span>
            </div>
            <div className="text-slate-300 min-h-[26px] font-semibold">
              {compilerStatus}
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full mt-3 overflow-hidden">
              <motion.div 
                animate={{ width: `${compilerProgress}%` }}
                transition={{ duration: 0.4 }}
                className="h-full bg-gradient-to-r from-orange-500 to-red-500"
              />
            </div>
          </motion.div>

          {/* Stacked uppercase title */}
          <div className="flex flex-col items-center text-center max-w-4xl z-10 select-none">
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15,
                  }
                }
              }}
              className="text-7xl sm:text-8xl md:text-[11rem] font-extrabold tracking-tighter text-white leading-[0.9] text-center mb-6"
            >
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-metallic-orange block"
              >
                PY
              </motion.span>
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-metallic block"
              >
                REACT
              </motion.span>
            </motion.h1>
            
            {/* Capsule with 2 buttons inside */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-8 flex items-center bg-black/60 border border-white/10 rounded-full p-1.5 backdrop-blur-md mb-12 hover:border-white/20 transition-colors duration-300"
            >
              <a
                href="#docs"
                className="border border-white/20 hover:border-white/45 bg-white/5 hover:bg-white/10 text-white/90 hover:text-white px-6 py-2.5 text-xs font-medium rounded-full transition-all duration-300 backdrop-blur-md"
              >
                pelajari dokumen
              </a>
              <a
                href="#docs"
                className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white px-6 py-2.5 text-xs font-semibold ml-2 rounded-full transition-all duration-300 shadow-[0_4px_15px_rgba(234,88,12,0.35)] hover:shadow-[0_6px_20px_rgba(234,88,12,0.5)] hover:-translate-y-0.5"
              >
                coba demo
              </a>
            </motion.div>
          </div>

          {/* Editorial Split Paragraph Section */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 mt-12 pt-12 border-t border-white/5 relative z-10">
            <div className="md:col-span-4 flex flex-col justify-start">
              <p className="text-xs text-slate-400 tracking-wider leading-relaxed text-left">
                menggabungkan runtime python & react, memberikan performa ekstrem dan zero-cost.
              </p>
            </div>
            <div className="md:col-span-8">
              <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light text-left md:pl-8">
                Dengan menyatukan runtime server Python dan client React, PyReact mengeliminasi kerumitan pengelolaan API endpoints. Panggil metode backend Python secara asinkronus langsung dari handler UI JSX layaknya fungsi lokal tanpa REST endpoints atau payload schemas manual.
              </p>
            </div>
          </div>
        </section>

        {/* BRAND LOGOS */}
        <section className="w-full max-w-5xl mx-auto px-6 py-10 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Python Card */}
            <div className="benefit-card flex items-center justify-center py-5 px-6 hover:border-blue-500/35 transition-all select-none gap-3 group">
              <svg className="w-6 h-6 transition-transform group-hover:scale-110 duration-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.895 2c-2.316.014-4.488.204-5.385.787-1.402.91-1.464 2.155-1.464 3.754v1.892h6.97v1.033h-8.03C2.463 9.466 2 10.155 2 11.754v3.136c0 1.6 1.057 2.658 2.657 2.658h1.623v-2.285c0-1.6 1.057-2.658 2.658-2.658h5.36c1.6 0 2.658-1.058 2.658-2.658V7.599c0-1.6-1.058-2.657-2.658-2.657H9.593V4.4c0-1.6 1.066-2.4 2.302-2.4h3.693c1.236 0 2.302.8 2.302 2.4V6h2.053C21.537 6 22 6.537 22 8.136V4.945c0-1.599-.463-2.288-2.022-2.812C18.66 1.5 15.688 1.977 11.895 2z" fill="#3776AB"/>
                <path d="M12.105 22c2.316-.014 4.488-.204 5.385-.787 1.402-.91 1.464-2.155 1.464-3.754v-1.892h-6.97v-1.033h8.03c1.523 0 1.986-.689 1.986-2.288v-3.136c0-1.6-1.057-2.658-2.657-2.658h-1.623v2.285c0 1.6-1.057 2.658-2.658 2.658h-5.36c-1.6 0-2.658 1.058-2.658 2.658v5.343c0 1.6 1.058 2.657 2.658 2.657h5.36v0.542c0 1.6-1.066 2.4-2.302 2.4H9.721c-1.236 0-2.302-.8-2.302-2.4V18H5.366C3.767 18 3.304 17.463 3.304 15.864v3.191c0 1.599.463 2.288 2.022 2.812C6.644 22.25 9.616 22.023 12.105 22z" fill="#FFD343"/>
                <circle cx="9" cy="6" r="0.75" fill="#fff"/>
                <circle cx="15" cy="18" r="0.75" fill="#111"/>
              </svg>
              <span className="text-lg font-bold text-white/80 tracking-wider">Python</span>
            </div>

            {/* React Card */}
            <div className="benefit-card flex items-center justify-center py-5 px-6 hover:border-cyan-500/35 transition-all select-none gap-3 group">
              <svg className="w-6 h-6 transition-transform group-hover:rotate-45 duration-500" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="0" cy="0" r="2.05" fill="#00d8ff"/>
                <g stroke="#00d8ff" strokeWidth="1" fill="none">
                  <ellipse rx="11" ry="4.2"/>
                  <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                  <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                </g>
              </svg>
              <span className="text-lg font-bold text-white/80 tracking-wider">React</span>
            </div>

            {/* FastAPI Card */}
            <div className="benefit-card flex items-center justify-center py-5 px-6 hover:border-emerald-500/35 transition-all select-none gap-3 group">
              <svg className="w-6 h-6 transition-transform group-hover:scale-110 duration-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#059669" />
                <path d="M13.5 4L6 13.5H12L10.5 20L18 10.5H12L13.5 4Z" fill="white" />
              </svg>
              <span className="text-lg font-bold text-white/80 tracking-wider">FastAPI</span>
            </div>

            {/* PyPI Card */}
            <div className="benefit-card flex items-center justify-center py-5 px-6 hover:border-orange-500/35 transition-all select-none gap-3 group">
              <svg className="w-6 h-6 transition-transform group-hover:translate-y-[-2px] duration-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L20 6.5L12 11L4 6.5L12 2Z" fill="#3775A9" />
                <path d="M4 6.5V15.5L12 20V11L4 6.5Z" fill="#FFD242" />
                <path d="M12 11V20L20 15.5V6.5L12 11Z" fill="#2D6897" />
                <path d="M12 11L20 6.5M12 11L4 6.5M12 11V20" stroke="#111827" strokeWidth="0.5" />
              </svg>
              <span className="text-lg font-bold text-white/80 tracking-wider">PyPI</span>
            </div>
          </div>
        </section>

        {/* CLI Terminal Typing Simulator */}
        <section className="w-full max-w-5xl mx-auto px-6 py-12 relative z-10 flex justify-center">
          <CliSimulator />
        </section>

        {/* OUR BENEFITS SECTION (Screenshot Style) */}
        <section className="w-full max-w-5xl mx-auto px-6 py-20 relative z-10 border-t border-white/5">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">KEUNGGULAN</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2">Our Benefits</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Benefit 1 */}
            <div className="benefit-card p-8 flex flex-col justify-between min-h-[350px]">
              <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white mb-4 text-left">RPC Pipeline Tanpa Hambatan</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light text-left">
                  Tulis fungsi database server Anda secara terpisah, lalu panggil langsung dari client JSX. PyBridge RPC secara asinkron menangani seluruh serialisasi parameter dan respon tanpa menulis endpoints API manual.
                </p>
              </div>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider text-left mt-8">01 / pybridge™ engine</span>
            </div>

            {/* Benefit 2 (Center with 3D Blob) */}
            <div className="benefit-card p-8 flex flex-col justify-between min-h-[350px] relative overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center p-6 opacity-85 group-hover:scale-105 transition-transform duration-500">
                <img 
                  src="/3d_metallic_orb.png" 
                  alt="Expertise and Industry Knowledge" 
                  className="w-48 h-48 object-contain filter drop-shadow-[0_0_30px_rgba(249,115,22,0.2)]"
                />
              </div>
              <div className="z-10 mt-auto flex flex-col text-left">
                <h3 className="text-xl font-bold text-white mb-2">Kompilasi Cepat Core Engine</h3>
                <span className="text-xs text-slate-400 font-light">Rust-based transpilation untuk performa ekstrem.</span>
              </div>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider text-left z-10 mt-4">02 / rust compiler</span>
            </div>

            {/* Benefit 3 */}
            <div className="benefit-card p-8 flex flex-col justify-between min-h-[350px]">
              <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white mb-4 text-left">Self-Healing Compiler AI</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light text-left">
                  Dilengkapi dengan modul penganalisis AST mandiri. Ketika compiler mendeteksi kesalahan sintaksis ganda antara Python dan JSX, ia menyarankan perbaikan kode secara otomatis untuk efisiensi pengerjaan.
                </p>
              </div>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider text-left mt-8">03 / diagnostics engine</span>
            </div>
          </div>
        </section>

        {/* BENTO FEATURES GRID SECTION */}
        <section id="features" className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">FITUR UTAMA</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">Segala Yang Anda Butuhkan Untuk Skala Global</h2>
          </motion.div>
 
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Unified Single File */}
            <motion.div
              whileHover={{
                y: -6,
                borderColor: "rgba(249, 115, 22, 0.35)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="benefit-card p-8 flex flex-col text-left cursor-pointer relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-xl text-orange-400 mb-6">
                📄
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Unified Dual-Syntax</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tulis blok <code>server {"{}"}</code> berbasis Python murni dan blok <code>component</code> berbasis
                React JSX secara berdampingan. Compiler memisahkan target build secara terotomatisasi.
              </p>
            </motion.div>
 
            {/* Card 2: PyBridge RPC Pipeline */}
            <motion.div
              whileHover={{
                y: -6,
                borderColor: "rgba(59, 130, 246, 0.35)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="benefit-card p-8 flex flex-col text-left cursor-pointer relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-xl text-blue-400 mb-6">
                🛰️
              </div>
              <h3 className="text-lg font-bold text-white mb-2">PyBridge™ RPC Pipeline</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Panggil metode backend Python secara asinkronus langsung dari handler UI JSX layaknya fungsi lokal.
                Tanpa konfigurasi REST endpoints, router API, ataupun payload schemas manual.
              </p>
            </motion.div>
 
            {/* Card 3: Database ORM Auto-Sync */}
            <motion.div
              whileHover={{
                y: -6,
                borderColor: "rgba(139, 92, 246, 0.35)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="benefit-card p-8 flex flex-col text-left cursor-pointer relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-xl text-purple-400 mb-6">
                💾
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Database ORM Auto-Sync</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Ubah model data Anda langsung di blok <code>database</code>. Compiler secara cerdas melakukan schema migration
                dan runtime SQLite/PostgreSQL update tanpa menghapus data Anda.
              </p>
            </motion.div>
 
            {/* Card 4: Self-Healing Compiler */}
            <motion.div
              whileHover={{
                y: -6,
                borderColor: "rgba(249, 115, 22, 0.35)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="benefit-card p-8 flex flex-col text-left cursor-pointer relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-xl text-amber-400 mb-6">
                🩹
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Self-Healing Compiler</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Compiler dilengkapi dengan agen penyembuh AI. Apabila terjadi kompilasi error, ia menganalisis AST
                dan memberikan diagnostik perbaikan sintaks otomatis secara real-time.
              </p>
            </motion.div>
          </div>
        </section>

        {/* PYBRIDGE RPC VISUALIZER SECTION */}
        <section className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-[#162440]/50 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">TRANSPARAN RPC</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">Pemanggilan API Lintas Batas Tanpa Hambatan</h2>
            <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">
              Lihat bagaimana pemanggilan fungsi server tereksekusi melintasi jaringan dan memperbarui database
              secara langsung menggunakan visualisasi interaktif di bawah ini.
            </p>
          </motion.div>
          <RpcVisualizer />
        </section>

        {/* PYREACT VISUAL STUDIO SANDBOX SECTION */}
        <section id="sandbox" className="w-full max-w-7xl mx-auto px-6 py-20 border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">STUDIO DESIGNER</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">Workspace Pembuat UI Visual</h2>
            <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">
              Rancang UI aplikasi Anda secara visual dengan editor drag/klik interaktif. Compiler menghasilkan kode
              sumber <code>.pyreact</code> yang siap dikompilasi secara real-time.
            </p>
          </motion.div>
          <StudioDesigner />
        </section>

        {/* COMPILER PIPELINE ARSITEKTUR SECTION */}
        <section id="pipeline" className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">COMPILER PIPELINE</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">Bagaimana Compiler Bekerja</h2>
            <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">
              Ketahui langkah demi langkah pemrosesan kode ganda hingga ditranspilasikan menjadi aset produksi di bawah ini.
            </p>
          </motion.div>
          <AstPipeline />
        </section>

        {/* DOCUMENTATION EXPLORER SECTION */}
        <section id="docs" className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">DOKUMENTASI</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">Pelajari Ekosistem PyReact</h2>
          </motion.div>
          <Documentation />
        </section>

        {/* PERFORMANCE BENCHMARK SECTION */}
        <section id="benchmarks" className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">PERFORMANCE</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">Kompilasi Tanpa Hambatan</h2>
            <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">
              Dengan Rust-based core engine, rasakan perbedaan kecepatan waktu kompilasi dibandingkan kerangka kerja
              web tradisional.
            </p>
          </motion.div>
          <PerformanceBenchmark />
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section id="faq" className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">FAQ</span>
            <h2 className="text-3xl font-extrabold text-slate-100 mt-2">Pertanyaan Yang Sering Diajukan</h2>
          </motion.div>
          <FaqAccordion />
        </section>

        {/* ZERO-COST COMMITMENT SECTION */}
        <section id="pricing" className="w-full max-w-4xl mx-auto px-6 py-20 border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pricing-card border-beam-card p-10 md:p-14 relative flex flex-col items-center"
          >
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full uppercase tracking-wider mb-6 select-none z-10">
              Komitmen Zero-Cost
            </span>
            <h2 className="text-3xl font-extrabold text-slate-100 z-10">PyReact Community Edition</h2>
            <div className="text-5xl md:text-6xl font-extrabold text-white mt-5 mb-3 z-10 tracking-tight">
              $0<span className="text-sm font-normal text-slate-500"> / selamanya</span>
            </div>
            <p className="text-slate-400 text-sm max-w-lg leading-relaxed mb-8 z-10">
              Semua fitur compiler, SDK, router, generator CLI, database ORM, dan deployment template didistribusikan gratis di bawah lisensi MIT.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-slate-300 text-sm text-left max-w-xl mb-10 z-10 w-full">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 mt-0.5 select-none font-bold">
                  ✓
                </span>
                <span>Compiler Unified Fullstack (.pyreact)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 mt-0.5 select-none font-bold">
                  ✓
                </span>
                <span>Autentikasi JWT & ORM SQLAlchemy Bawaan</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 mt-0.5 select-none font-bold">
                  ✓
                </span>
                <span>Self-Healing Compiler & LSP Extension</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 mt-0.5 select-none font-bold">
                  ✓
                </span>
                <span>Dukungan Multi-Target (FastAPI/Flask/Edge)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 mt-0.5 select-none font-bold">
                  ✓
                </span>
                <span>Real-time Engine WebSocket & WebRTC P2P</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 mt-0.5 select-none font-bold">
                  ✓
                </span>
                <span>Kompatibilitas Penuh Ekosistem npm & PyPI</span>
              </li>
            </ul>
            <a
              href="#docs"
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-semibold px-10 py-3.5 rounded-full transition-all duration-300 shadow-[0_6px_20px_rgba(234,88,12,0.3)] hover:shadow-[0_8px_25px_rgba(234,88,12,0.45)] hover:-translate-y-0.5 select-none z-10"
            >
              Mulai Sekarang (Gratis)
            </a>
          </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 bg-black/80 py-12 select-none">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2">
            <svg
              className="w-6.5 h-6.5 transition-all duration-300 hover:scale-110"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="reactGradFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
                <linearGradient id="pythonGradFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
                <linearGradient id="orbitGradFooter" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
              <ellipse 
                cx="16" 
                cy="16" 
                rx="13" 
                ry="5" 
                transform="rotate(-30 16 16)" 
                stroke="url(#orbitGradFooter)" 
                strokeWidth="2" 
                fill="none" 
                className="opacity-80 hover:opacity-100 transition-opacity"
              />
              <path 
                d="M 16,4 H 22 A 6,6 0 0,1 28,10 V 14 A 6,6 0 0,1 22,20 H 18 V 16 H 22 A 2,2 0 0,0 24,14 V 12 A 2,2 0 0,0 22,10 H 14 A 2,2 0 0,0 12,12 V 18 A 6,6 0 0,1 6,24 H 4 V 20 H 6 A 2,2 0 0,0 8,18 V 12 A 8,8 0 0,1 16,4 Z" 
                fill="url(#reactGradFooter)" 
              />
              <path 
                d="M 16,4 H 22 A 6,6 0 0,1 28,10 V 14 A 6,6 0 0,1 22,20 H 18 V 16 H 22 A 2,2 0 0,0 24,14 V 12 A 2,2 0 0,0 22,10 H 14 A 2,2 0 0,0 12,12 V 18 A 6,6 0 0,1 6,24 H 4 V 20 H 6 A 2,2 0 0,0 8,18 V 12 A 8,8 0 0,1 16,4 Z" 
                fill="url(#pythonGradFooter)" 
                transform="rotate(180 16 16)" 
              />
              <circle cx="14.5" cy="7" r="1.2" fill="#090d16" />
              <circle cx="17.5" cy="25" r="1.2" fill="#090d16" />
            </svg>
            <span className="font-bold text-slate-200">PyReact</span>
          </a>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-400">
            <a href="#features" className="hover:text-slate-200 transition-colors">Fitur</a>
            <a href="#sandbox" className="hover:text-slate-200 transition-colors">Studio</a>
            <a href="#pipeline" className="hover:text-slate-200 transition-colors">Arsitektur</a>
            <a href="#docs" className="hover:text-slate-200 transition-colors">Dokumentasi</a>
            <a href="https://pypi.org/project/pyreact-web/" className="hover:text-slate-200 transition-colors" target="_blank">PyPI Registry</a>
          </div>
          <div className="text-[10px] text-slate-500 text-center md:text-right">
            © 2026 Yuda Hasibuan. Dirilis di bawah lisensi MIT. Dibuat dengan antusias untuk ekosistem open-source dunia.
          </div>
        </div>
      </footer>

      {/* Floating PyReact DevTools HUD Overlay */}
      <DevToolsHUD />
    </div>
  );
}
