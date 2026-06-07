"use client";

import React, { useState, useRef, useEffect } from "react";

interface LogLine {
  text: string;
  type: "send" | "process" | "receive";
  time: string;
}

export default function RpcVisualizer() {
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [packetState, setPacketState] = useState<"idle" | "request" | "response">("idle");
  const [directionText, setDirectionText] = useState("NETWORK READY");
  const [directionColor, setDirectionColor] = useState("text-[#64748B]");
  const loggerEndRef = useRef<HTMLDivElement>(null);

  const appendLogLine = (text: string, type: "send" | "process" | "receive") => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { text, type, time }]);
  };

  useEffect(() => {
    if (loggerEndRef.current) {
      loggerEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const triggerRpcCall = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setLogs([]); // Clear logs

    appendLogLine("🚀 Memulai Pemanggilan RPC dari Frontend...", "send");
    setPacketState("request");
    setDirectionText("REQUEST →");
    setDirectionColor("text-blue-500 font-bold");

    // Network delay representation
    setTimeout(() => {
      appendLogLine("🛰️ Paket data terkirim melalui jaringan (Latency: 2ms)", "send");
    }, 400);

    // Arrive at server after 1.2s (animation completion)
    setTimeout(() => {
      appendLogLine("📥 Request diterima backend/routes.py", "process");
      appendLogLine('⚙️ Menjalankan fungsi tambah_kontak(nama="John Doe", email="john@example.com")', "process");
      appendLogLine("💾 Menulis record baru ke SQLite db.Model...", "process");

      setPacketState("idle");
      setDirectionText("PROCESSING...");
      setDirectionColor("text-purple-400 font-bold");

      // Server finishes and sends response after 800ms
      setTimeout(() => {
        setPacketState("response");
        setDirectionText("← RESPONSE");
        setDirectionColor("text-emerald-500 font-bold");
        appendLogLine("📤 Server membalas dengan status: success, id: 101", "receive");
      }, 800);
    }, 1200);

    // Animation completely finishes after 3.2s
    setTimeout(() => {
      appendLogLine("🎉 Response sukses diterima oleh App.jsx!", "receive");
      appendLogLine("📦 Data: { status: 'success', id: 101 }", "receive");

      // Dispatch event to DevTools HUD
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("pyreact-rpc-log", {
            detail: {
              method: "POST",
              url: "/api/tambah_kontak",
              payload: { nama: "John Doe", email: "john@example.com" },
              response: { status: "success", id: 101 },
              status: "success",
            },
          })
        );
      }

      setPacketState("idle");
      setDirectionText("NETWORK IDLE");
      setDirectionColor("text-[#64748B]");
      setIsAnimating(false);
    }, 3200);
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-8 px-4">
      {/* Visualizer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_180px_1fr] items-center gap-6">
        
        {/* Left Card: Client (React) */}
        <div className="bg-[#090E1A] border border-[#162440] rounded-xl p-5 shadow-lg relative border-beam-card">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 border-b border-[#162440] pb-3 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            <span>frontend/App.jsx</span>
          </div>
          <pre className="text-left font-mono text-xs text-slate-300 leading-5 select-none overflow-x-auto">
            <code>
              {`// React Client component
import { server } from './pybridge';

function ContactForm() {
  const onSubmit = async () => {
    // Direct server RPC invocation
    const res = await `}
              <span className="text-blue-400 font-semibold">server.tambah_kontak</span>
              {`({
      nama: "John Doe",
      email: "john@example.com"
    });
    alert(res.status); // success
  };

  return <button onClick={onSubmit}>Kirim</button>;
}`}
            </code>
          </pre>
        </div>

        {/* Center: Network pipeline channel */}
        <div className="relative flex flex-col items-center justify-center h-24">
          <span className={`font-mono text-[10px] tracking-widest mb-1 transition-all duration-300 ${directionColor}`}>
            {directionText}
          </span>
          <div className="w-full h-1 bg-[#162440] relative rounded-full">
            {/* Packet Dot */}
            {packetState === "request" && (
              <div className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)] rpc-packet-send" />
            )}
            {packetState === "response" && (
              <div className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)] rpc-packet-receive" />
            )}
          </div>
          
          <button
            onClick={triggerRpcCall}
            disabled={isAnimating}
            className={`mt-4 px-3.5 py-1.5 rounded text-xs font-semibold select-none border transition-all ${
              isAnimating
                ? "bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed"
                : "bg-blue-600 text-white border-blue-500 hover:bg-blue-500 hover:shadow-[0_0_12px_rgba(59,130,246,0.4)] hover:-translate-y-0.5"
            }`}
          >
            Trigger RPC Call
          </button>
        </div>

        {/* Right Card: Server (Python) */}
        <div className="bg-[#090E1A] border border-[#162440] rounded-xl p-5 shadow-lg relative border-beam-card">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 border-b border-[#162440] pb-3 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span>backend/routes.py</span>
          </div>
          <pre className="text-left font-mono text-xs text-slate-300 leading-5 select-none overflow-x-auto">
            <code>
              {`# Auto-generated backend API routes
from flask import jsonify, request
from .models import db, User

@app.route("/api/tambah_kontak", methods=["POST"])
def `}
              <span className="text-emerald-400 font-semibold">route_tambah_kontak</span>
              {`():
    data = request.json
    # Write to SQLite Database
    u = User(username=data["nama"], email=data["email"])
    db.session.add(u)
    db.session.commit()
    return jsonify({
        "status": "success",
        "id": u.id
    })`}
            </code>
          </pre>
        </div>

      </div>

      {/* Transaction Log Panel */}
      <div className="mt-6 bg-[#04070E] border border-[#162440] rounded-lg overflow-hidden text-left font-mono text-xs shadow-inner">
        <div className="bg-slate-900/40 border-b border-[#162440] px-4 py-2 text-slate-400 font-bold tracking-wider text-[10px]">
          RPC TRANSACTION LOG
        </div>
        <div className="p-4 min-h-[90px] max-h-[150px] overflow-y-auto flex flex-col gap-1.5 scrollbar-thin">
          {logs.length === 0 ? (
            <span className="text-slate-500 italic">Menunggu transaksi... Klik "Trigger RPC Call" di atas untuk mensimulasikan.</span>
          ) : (
            logs.map((log, idx) => (
              <span
                key={idx}
                className={`block ${
                  log.type === "send"
                    ? "text-blue-400"
                    : log.type === "process"
                    ? "text-purple-400"
                    : "text-emerald-400"
                }`}
              >
                [{log.time}] {log.text}
              </span>
            ))
          )}
          <div ref={loggerEndRef} />
        </div>
      </div>
    </div>
  );
}
