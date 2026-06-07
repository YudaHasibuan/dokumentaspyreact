"use client";

import React, { useState, useEffect, useRef } from "react";

interface RpcLogItem {
  id: string;
  time: string;
  method: string;
  url: string;
  payload: any;
  response: any;
  status: "success" | "pending" | "error";
}

export default function DevToolsHUD() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"rpc" | "state" | "ws">("rpc");
  const [rpcLogs, setRpcLogs] = useState<RpcLogItem[]>([
    {
      id: "ready",
      time: new Date().toLocaleTimeString(),
      method: "READY",
      url: "DevTools HUD Active. Waiting for RPC transaction...",
      payload: null,
      response: null,
      status: "success",
    },
  ]);

  const [sharedState, setSharedState] = useState({
    "auth.isAuthenticated": "false",
    "auth.user": "None",
    "auth.role": '"guest"',
    "db.sync.pending": "0",
    "sync.latency": '"0ms"',
  });

  const [wsChannels, setWsChannels] = useState([
    { name: "chat", status: "CONNECTED", listeners: 2 },
    { name: "notifications", status: "CONNECTED", listeners: 1 },
    { name: "metrics", status: "DISCONNECTED", listeners: 0 },
  ]);

  const logListEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleRpcLog = (e: Event) => {
      const customEvent = e as CustomEvent;
      const { method, url, payload, response, status } = customEvent.detail;

      const newLogItem: RpcLogItem = {
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        time: new Date().toLocaleTimeString(),
        method,
        url,
        payload,
        response,
        status,
      };

      setRpcLogs((prev) => {
        // Remove ready placeholder if present
        const filtered = prev.filter((item) => item.id !== "ready");
        return [...filtered, newLogItem];
      });

      // Update Shared State reflecting mock authenticated state after form submission
      setSharedState({
        "auth.isAuthenticated": "true",
        "auth.user": '"John Doe"',
        "auth.role": '"user"',
        "db.sync.pending": "0",
        "sync.latency": '"2ms"',
      });

      // Update WebSocket status (turn on metrics channel)
      setWsChannels([
        { name: "chat", status: "CONNECTED", listeners: 2 },
        { name: "notifications", status: "CONNECTED", listeners: 1 },
        { name: "metrics", status: "CONNECTED", listeners: 1 },
      ]);

      // Pop open DevTools HUD to show user the changes
      setIsOpen(true);
    };

    if (typeof window !== "undefined") {
      window.addEventListener("pyreact-rpc-log", handleRpcLog);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("pyreact-rpc-log", handleRpcLog);
      }
    };
  }, []);

  useEffect(() => {
    if (logListEndRef.current) {
      logListEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [rpcLogs, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* DevTools Floating HUD toggle button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#090E1A] border border-[#162440] hover:border-blue-500 rounded-full text-xs font-semibold text-slate-100 hover:text-white shadow-2xl hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all cursor-pointer select-none"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 devtools-dot-pulse" />
        <span>PyReact DevTools</span>
      </button>

      {/* DevTools HUD Dashboard Panel */}
      {isOpen && (
        <div className="w-[320px] md:w-[380px] bg-[#060913] border border-[#162440] rounded-xl shadow-2xl overflow-hidden mt-3 text-left animate-fadeIn">
          {/* Header */}
          <div className="bg-[#131b2e]/60 border-b border-[#162440] px-4 py-3 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 devtools-dot-pulse" />
              <span className="font-bold text-[10px] tracking-wider text-slate-300">
                PYREACT DEVTOOLS HUD
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-200 text-lg font-bold leading-none cursor-pointer"
            >
              &times;
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-[#090E1A] border-b border-[#162440] select-none">
            {[
              { id: "rpc", label: "RPC Calls" },
              { id: "state", label: "Shared State" },
              { id: "ws", label: "WebSocket" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2 text-[10px] font-bold text-center border-b-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "text-blue-500 border-blue-500 bg-blue-500/5"
                    : "text-slate-400 border-transparent hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Area */}
          <div className="p-4 h-[220px] overflow-y-auto font-mono text-[10px] leading-relaxed scrollbar-thin bg-black/10">
            
            {/* RPC Logs */}
            {activeTab === "rpc" && (
              <div className="flex flex-col gap-3">
                {rpcLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`border-b border-[#162440]/40 pb-2 ${
                      log.id === "ready" ? "text-slate-500 italic" : ""
                    }`}
                  >
                    <div className="flex justify-between items-center text-slate-400 text-[9px] mb-1">
                      <span>{log.time}</span>
                      {log.id !== "ready" && (
                        <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded text-[8px]">
                          {log.status.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="text-slate-200 font-semibold">
                      <span className="text-blue-400 mr-1.5">{log.method}</span>
                      {log.url}
                    </div>
                    {log.payload && (
                      <div className="text-[#818CF8] mt-1 bg-black/20 p-1 rounded">
                        payload: {JSON.stringify(log.payload)}
                      </div>
                    )}
                    {log.response && (
                      <div className="text-emerald-400 mt-1 bg-black/20 p-1 rounded">
                        response: {JSON.stringify(log.response)}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={logListEndRef} />
              </div>
            )}

            {/* Shared State Table */}
            {activeTab === "state" && (
              <div className="flex flex-col gap-1.5">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-[#162440] text-slate-500 text-[9px] font-bold text-left">
                      <th className="pb-1">State Key</th>
                      <th className="pb-1 text-right">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162440]/30 text-slate-300">
                    {Object.entries(sharedState).map(([key, val]) => (
                      <tr key={key}>
                        <td className="py-1.5 font-semibold text-slate-400">{key}</td>
                        <td className="py-1.5 text-right font-mono text-blue-400">
                          {val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* WebSocket Connection Channels */}
            {activeTab === "ws" && (
              <div className="flex flex-col gap-2">
                {wsChannels.map((ch) => (
                  <div
                    key={ch.name}
                    className="flex justify-between items-center bg-[#090E1A]/40 border border-[#162440] rounded p-2"
                  >
                    <div>
                      <div className="font-semibold text-slate-200">ws://{ch.name}</div>
                      <div className="text-[9px] text-slate-500">
                        Listeners: {ch.listeners}
                      </div>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                        ch.status === "CONNECTED"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-slate-800 text-slate-500"
                      }`}
                    >
                      {ch.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
