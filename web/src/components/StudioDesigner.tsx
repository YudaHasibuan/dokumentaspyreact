"use client";

import React, { useState, useEffect } from "react";

interface CanvasComponent {
  id: string;
  type: "card" | "input" | "button" | "chart" | "chatbot" | "alert";
  text: string;
  theme?: string;
  variant?: string;
  rpc?: string;
  chartType?: string;
  alertType?: string;
  agent?: string;
}

const renderToolIcon = (type: string) => {
  switch (type) {
    case "card":
      return (
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="card3dGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <path d="M4 14.5L12 18.5L20 14.5" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 11L12 15L20 11" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 4L4 8L12 12L20 8L12 4Z" fill="url(#card3dGrad)" stroke="#93c5fd" strokeWidth="1" />
        </svg>
      );
    case "input":
      return (
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="input3dGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="cursor3dGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <rect x="2" y="5" width="20" height="12" rx="3" fill="url(#input3dGrad)" stroke="#475569" strokeWidth="1" />
          <rect x="6" y="8" width="2.5" height="6" rx="1" fill="url(#cursor3dGrad)" />
          <path d="M3 6H21" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
          <path d="M10 11H18" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "button":
      return (
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="btn3dTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
          <rect x="3" y="8" width="18" height="10" rx="3" fill="#9a3412" />
          <rect x="3" y="5" width="18" height="10" rx="3" fill="url(#btn3dTop)" stroke="#ffedd5" strokeWidth="0.75" />
          <path d="M4 6.5C4 6 5 5.5 10 5.5" stroke="white" strokeWidth="0.75" strokeLinecap="round" strokeOpacity="0.4" />
        </svg>
      );
    case "chart":
      return (
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M4 19V14L7 12V17L4 19Z" fill="#10b981" />
          <path d="M7 12L10 14V19L7 17V12Z" fill="#047857" />
          <path d="M4 14L7 12L10 14L7 15L4 14Z" fill="#34d399" />
          
          <path d="M10 19V9L13 7V17L10 19Z" fill="#3b82f6" />
          <path d="M13 7L16 9V19L13 17V7Z" fill="#1d4ed8" />
          <path d="M10 9L13 7L16 9L13 10L10 9Z" fill="#60a5fa" />
          
          <path d="M16 19V12L19 10V17L16 19Z" fill="#8b5cf6" />
          <path d="M19 10L22 12V19L19 17V10Z" fill="#6d28d9" />
          <path d="M16 12L19 10L22 12L19 13L16 12Z" fill="#a78bfa" />
        </svg>
      );
    case "chatbot":
      return (
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <defs>
            <radialGradient id="sphere3d" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="60%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#4c1d95" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="8" fill="url(#sphere3d)" />
          <ellipse cx="10" cy="8" rx="3" ry="1.5" transform="rotate(-30 10 8)" fill="white" fillOpacity="0.4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(25 12 12)" stroke="#d8b4fe" strokeWidth="1.5" />
        </svg>
      );
    case "alert":
      return (
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="alert3dTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
          <path d="M12 2L2 20H22L12 2Z" fill="#9f1239" />
          <path d="M12 3L3 19H21L12 3Z" fill="url(#alert3dTop)" stroke="#fecdd3" strokeWidth="0.5" />
          <rect x="11.25" y="8" width="1.5" height="5" rx="0.5" fill="white" />
          <circle cx="12" cy="15" r="1" fill="white" />
        </svg>
      );
    default:
      return null;
  }
};

export default function StudioDesigner() {
  const [activeTab, setActiveTab] = useState<"toolbox" | "inspector">("toolbox");
  const [components, setComponents] = useState<CanvasComponent[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [generatedCode, setGeneratedCode] = useState("");

  // Interactive Live Preview & Developer Console States
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [rightTab, setRightTab] = useState<"code" | "console">("code");
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "System: PyReact DevServer initialized on http://localhost:3000",
    "Compiler: AST parsing completed. 0 warnings.",
    "Database: Connected to SQLite database 'pyreact.db'."
  ]);
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Halo! Saya adalah PyReact AI Assistant. Silakan tanyakan apa saja." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [closedAlerts, setClosedAlerts] = useState<Record<string, boolean>>({});
  const [btnLoading, setBtnLoading] = useState<Record<string, boolean>>({});
  const [chartSeed, setChartSeed] = useState(0);
  
  // Premium Layout & Code Switcher States
  const [viewportSize, setViewportSize] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [codeFileTab, setCodeFileTab] = useState<"dsl" | "server" | "client">("dsl");
  const [copied, setCopied] = useState(false);
  const [dbRecords, setDbRecords] = useState<Array<{ id: number; username: string; created_at: string }>>([
    { id: 1, username: "budi_santo", created_at: "12:01:10" },
    { id: 2, username: "putri_ayu", created_at: "12:04:45" },
  ]);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setConsoleLogs((prev) => [...prev, `[${time}] ${msg}`]);
  };

  const getServerCode = () => {
    return `# Compiled server.py (PyReact Framework)\nfrom pyreact import PyBridge, Database\n\napp = PyBridge()\ndb = Database("pyreact.db")\n\n@app.rpc\ndef handle_submit(data):\n    # Auto-generated RPC Endpoint\n    username = data.get("username", "anon")\n    db.execute("INSERT INTO User (username) VALUES (?)", username)\n    return {"status": "success", "message": "Saved to database"}\n`;
  };

  const getClientCode = () => {
    return `// Compiled client.js (PyReact Runtime)\nimport React, { useState } from "react";\nimport { UI, useRPC } from "@pyreact/core";\n\nexport default function VisualApp() {\n  const [inputValue, setInputValue] = useState("");\n  const { callRpc, loading } = useRPC("handle_submit");\n\n  return (\n    <UI.Page>\n      <UI.Card>\n        <UI.Input value={inputValue} onChange={setInputValue} />\n        <UI.Button loading={loading} onClick={() => callRpc({ username: inputValue })}>\n          Submit\n        </UI.Button>\n      </UI.Card>\n    </UI.Page>\n  );\n}\n`;
  };

  // Populate code based on components list
  useEffect(() => {
    if (components.length === 0) {
      setGeneratedCode(
        "# PyReact Studio Compiler (v1.2.2)\n# Klik elemen UI di kiri untuk mulai menyusun."
      );
      return;
    }

    const codeBody = components
      .map((comp) => {
        if (comp.type === "card") {
          return `        <UI.Card title="${comp.text}" theme="${comp.theme}">\n            <UI.Text>This is a custom visual card</UI.Text>\n        </UI.Card>`;
        } else if (comp.type === "input") {
          return `        <UI.Input label="${comp.text}" placeholder="Type here..." />`;
        } else if (comp.type === "button") {
          const rpcAttr = comp.rpc !== "none" ? ` onClick={server.${comp.rpc}}` : "";
          return `        <UI.Button variant="${comp.variant}"${rpcAttr}>${comp.text}</UI.Button>`;
        } else if (comp.type === "chart") {
          return `        <UI.Chart type="${comp.chartType}" title="${comp.text}" />`;
        } else if (comp.type === "chatbot") {
          return `        <UI.Chatbot agent="${comp.agent}" placeholder="${comp.text}" />`;
        } else if (comp.type === "alert") {
          return `        <UI.Alert type="${comp.alertType}">${comp.text}</UI.Alert>`;
        }
        return "";
      })
      .join("\n");

    const codeStr = `style {
    primary: "#3B82F6"
    font: "IBM Plex Sans"
}

database {
    model User {
        id: Integer [primary_key]
        username: String [unique]
    }
}

server {
    def handle_submit(data):
        # Auto-generated RPC Endpoint
        return {"status": "success", "message": "Saved"}
}

component VisualApp():
    # Dynamic state & reactivity
    loading, set_loading = use_state(False)

    return """
    <UI.Page>
${codeBody}
    </UI.Page>
    """`;

    setGeneratedCode(codeStr);
  }, [components]);

  const addComponent = (type: CanvasComponent["type"]) => {
    const newId = `${type}-${Date.now()}`;
    let newComp: CanvasComponent = { id: newId, type, text: type.toUpperCase() };

    if (type === "card") {
      newComp.text = "Visual Card Container";
      newComp.theme = "glass";
    } else if (type === "input") {
      newComp.text = "User Name";
    } else if (type === "button") {
      newComp.text = "Submit Data";
      newComp.variant = "primary";
      newComp.rpc = "none";
    } else if (type === "chart") {
      newComp.text = "Analytics Data";
      newComp.chartType = "bar";
    } else if (type === "chatbot") {
      newComp.text = "Ask AI...";
      newComp.agent = "SupportAgent";
    } else if (type === "alert") {
      newComp.text = "Operation completed successfully.";
      newComp.alertType = "success";
    }

    setComponents((prev) => [...prev, newComp]);
    setSelectedIndex(components.length); // Select new component
    setActiveTab("inspector"); // Open inspector
  };

  const handleComponentChange = (updatedFields: Partial<CanvasComponent>) => {
    if (selectedIndex === null) return;
    setComponents((prev) =>
      prev.map((comp, idx) =>
        idx === selectedIndex ? { ...comp, ...updatedFields } : comp
      )
    );
  };

  const moveComponent = (idx: number, dir: "up" | "down") => {
    if (dir === "up" && idx === 0) return;
    if (dir === "down" && idx === components.length - 1) return;

    const targetIdx = dir === "up" ? idx - 1 : idx + 1;
    setComponents((prev) => {
      const copy = [...prev];
      const temp = copy[idx];
      copy[idx] = copy[targetIdx];
      copy[targetIdx] = temp;
      return copy;
    });

    if (selectedIndex === idx) {
      setSelectedIndex(targetIdx);
    } else if (selectedIndex === targetIdx) {
      setSelectedIndex(idx);
    }
  };

  const deleteComponent = (idx: number) => {
    setComponents((prev) => prev.filter((_, i) => i !== idx));
    if (selectedIndex === idx) {
      setSelectedIndex(null);
      setActiveTab("toolbox");
    } else if (selectedIndex !== null && selectedIndex > idx) {
      setSelectedIndex((prev) => (prev !== null ? prev - 1 : null));
    }
  };

  const resetStudio = () => {
    setComponents([]);
    setSelectedIndex(null);
    setActiveTab("toolbox");
  };

  const selectedComp = selectedIndex !== null ? components[selectedIndex] : null;

  return (
    <div className="w-full max-w-6xl mx-auto my-6 grid grid-cols-1 lg:grid-cols-[250px_1.2fr_1fr] bg-[#070B14] border border-[#162440] rounded-2xl overflow-hidden shadow-2xl min-h-[550px]">
      
      {/* LEFT COLUMN: Sidebar (Toolbox / Inspector) */}
      <div className="bg-[#131b2e]/40 border-r border-[#162440] p-5 flex flex-col">
        {/* Sidebar tabs */}
        <div className="flex border-b border-[#162440] mb-4">
          <button
            onClick={() => setActiveTab("toolbox")}
            className={`flex-1 text-center py-2 text-xs font-semibold select-none border-b-2 transition-colors ${
              activeTab === "toolbox"
                ? "text-blue-500 border-blue-500 bg-blue-500/5"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            TOOLBOX
          </button>
          <button
            onClick={() => setActiveTab("inspector")}
            className={`flex-1 text-center py-2 text-xs font-semibold select-none border-b-2 transition-colors ${
              activeTab === "inspector"
                ? "text-blue-500 border-blue-500 bg-blue-500/5"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            INSPECTOR
          </button>
        </div>

        {/* Tab content: Toolbox */}
        {activeTab === "toolbox" && (
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-1.5 select-none">
              Klik untuk menambah
            </h4>
            {[
              { type: "card", label: "Card Container" },
              { type: "input", label: "Input Field" },
              { type: "button", label: "Action Button" },
              { type: "chart", label: "Data Chart" },
              { type: "chatbot", label: "AI Chatbot" },
              { type: "alert", label: "Alert Banner" },
            ].map((tool) => (
              <button
                key={tool.type}
                onClick={() => addComponent(tool.type as CanvasComponent["type"])}
                className="flex items-center gap-4 bg-[#090E1A]/85 border border-[#162440] hover:border-blue-500/60 hover:bg-[#101726]/85 text-slate-300 hover:text-white rounded-xl p-3 text-xs font-semibold text-left transition-all hover:translate-x-1.5 hover:shadow-[0_4px_12px_rgba(59,130,246,0.1)] group select-none"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0e172a] border border-white/5 flex items-center justify-center transition-all group-hover:scale-115 group-hover:border-blue-500/20 group-hover:bg-[#131d35]">
                  {renderToolIcon(tool.type)}
                </div>
                <span>{tool.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Tab content: Inspector */}
        {activeTab === "inspector" && (
          <div className="flex flex-col gap-4 text-left">
            {!selectedComp ? (
              <span className="text-xs text-slate-500 italic">
                Pilih elemen UI di preview canvas untuk mengedit properti.
              </span>
            ) : (
              <div className="flex flex-col gap-3.5">
                <div className="text-xs font-bold text-blue-400 border-b border-[#162440] pb-1.5">
                  Tipe: {selectedComp.type.toUpperCase()}
                </div>

                {/* Text Label */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {selectedComp.type === "card"
                      ? "Card Title"
                      : selectedComp.type === "input"
                      ? "Input Label"
                      : selectedComp.type === "button"
                      ? "Button Label"
                      : selectedComp.type === "chart"
                      ? "Chart Title"
                      : selectedComp.type === "chatbot"
                      ? "Placeholder text"
                      : "Alert Message"}
                  </label>
                  <input
                    type="text"
                    value={selectedComp.text}
                    onChange={(e) => handleComponentChange({ text: e.target.value })}
                    className="bg-black/40 border border-[#162440] rounded px-2.5 py-1.5 text-xs text-slate-100 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Theme: Card only */}
                {selectedComp.type === "card" && (
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Card Theme
                    </label>
                    <select
                      value={selectedComp.theme}
                      onChange={(e) => handleComponentChange({ theme: e.target.value })}
                      className="bg-black/40 border border-[#162440] rounded px-2 py-1.5 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                      <option value="glass">Glassmorphism</option>
                      <option value="gradient">Gradient Glow</option>
                      <option value="default">Solid OLED</option>
                    </select>
                  </div>
                )}

                {/* Variant: Button only */}
                {selectedComp.type === "button" && (
                  <>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Button Variant
                      </label>
                      <select
                        value={selectedComp.variant}
                        onChange={(e) => handleComponentChange({ variant: e.target.value })}
                        className="bg-black/40 border border-[#162440] rounded px-2 py-1.5 text-xs text-slate-300 outline-none focus:border-blue-500"
                      >
                        <option value="primary">Primary Blue</option>
                        <option value="secondary">Secondary Gray</option>
                        <option value="danger">Danger Red</option>
                        <option value="outline">Outline Transparent</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Bind Server RPC
                      </label>
                      <select
                        value={selectedComp.rpc}
                        onChange={(e) => handleComponentChange({ rpc: e.target.value })}
                        className="bg-black/40 border border-[#162440] rounded px-2 py-1.5 text-xs text-slate-300 outline-none focus:border-blue-500"
                      >
                        <option value="none">None (Static Client)</option>
                        <option value="handle_submit">server.handle_submit</option>
                        <option value="tambah_kontak">server.tambah_kontak</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Chart Type: Chart only */}
                {selectedComp.type === "chart" && (
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Chart Type
                    </label>
                    <select
                      value={selectedComp.chartType}
                      onChange={(e) => handleComponentChange({ chartType: e.target.value })}
                      className="bg-black/40 border border-[#162440] rounded px-2 py-1.5 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                      <option value="bar">Bar Chart</option>
                      <option value="line">Line Wave</option>
                      <option value="area">Area Chart</option>
                    </select>
                  </div>
                )}

                {/* Alert Type: Alert only */}
                {selectedComp.type === "alert" && (
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Alert Level
                    </label>
                    <select
                      value={selectedComp.alertType}
                      onChange={(e) => handleComponentChange({ alertType: e.target.value })}
                      className="bg-black/40 border border-[#162440] rounded px-2 py-1.5 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                      <option value="success">Success (Green)</option>
                      <option value="warning">Warning (Orange)</option>
                      <option value="error">Error (Red)</option>
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MIDDLE COLUMN: Browser Canvas Preview */}
      <div className="bg-radial from-[#1f2e4d]/15 to-transparent bg-[#080D1A] border-r border-[#162440] p-5 flex flex-col relative">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 select-none">
          <span>VISUAL APP CANVAS</span>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full select-none">
            {isPreviewMode ? "Live Preview" : "Edit Mode"}
          </span>
        </div>

        {/* Browser frame */}
        <div className="flex flex-col border border-[#162440] rounded-xl bg-[#080D1A] overflow-hidden shadow-xl flex-grow">
          {/* Browser header */}
          <div className="bg-[#131b2e]/85 border-b border-[#162440] px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5 flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="bg-black/35 border border-[#162440] rounded px-4 py-0.5 text-slate-500 text-[10px] font-mono text-center max-w-[200px] select-none">
                localhost:3000/pyreact-app
              </div>
            </div>

            {/* Responsive Viewport Switcher */}
            <div className="flex items-center bg-black/20 border border-[#162440] rounded-lg p-0.5">
              {[
                { size: "desktop", label: "Desktop", icon: (
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                )},
                { size: "tablet", label: "Tablet", icon: (
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                )},
                { size: "mobile", label: "Mobile", icon: (
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                )}
              ].map((vp) => (
                <button
                  key={vp.size}
                  onClick={() => {
                    setViewportSize(vp.size as any);
                    addLog(`Viewport: Changed preview size to ${vp.label}.`);
                  }}
                  title={`Pratinjau ${vp.label}`}
                  className={`p-1 rounded transition-all ${
                    viewportSize === vp.size
                      ? "bg-blue-500/25 text-blue-400 border border-blue-500/10"
                      : "text-slate-400 hover:text-slate-200 border border-transparent"
                  }`}
                >
                  {vp.icon}
                </button>
              ))}
            </div>

            {/* Live Toggle Mode */}
            <button
              onClick={() => {
                setIsPreviewMode(!isPreviewMode);
                addLog(`Mode: Switched to ${!isPreviewMode ? "LIVE PREVIEW" : "EDIT MODE"}.`);
              }}
              className={`text-[9px] font-bold px-3 py-1.5 rounded-full border transition-all select-none flex items-center gap-1.5 ${
                isPreviewMode
                  ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                  : "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/25"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isPreviewMode ? "bg-emerald-400 devtools-dot-pulse" : "bg-blue-400"}`} />
              {isPreviewMode ? "LIVE PREVIEW" : "EDIT MODE"}
            </button>
          </div>

          {/* Canvas workspace area */}
          <div className="flex-grow flex items-center justify-center p-3.5 bg-black/10 m-3.5 rounded-lg border-2 border-dashed border-[#1f2e4d]/30 overflow-hidden relative select-none">
            <div
              className={`w-full h-full min-h-[350px] relative canvas-dot-bg flex flex-col gap-4 p-5 overflow-y-auto transition-all duration-300 border border-[#162440]/60 bg-[#080D1A] rounded-xl ${
                viewportSize === "mobile"
                  ? "max-w-[340px] shadow-2xl shadow-black/80"
                  : viewportSize === "tablet"
                  ? "max-w-[580px] shadow-2xl shadow-black/80"
                  : "max-w-full"
              }`}
            >
              {components.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-8 text-center pointer-events-none select-none">
                  <svg className="w-16 h-16 mb-4 opacity-75 animate-bounce" style={{ animationDuration: '3s' }} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="folder3dGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#1d4ed8" />
                      </linearGradient>
                      <linearGradient id="gridGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1e293b" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </linearGradient>
                    </defs>
                    <path d="M32 4L56 16L32 28L8 16L32 4Z" fill="url(#gridGrad)" stroke="#334155" strokeWidth="1" />
                    <path d="M32 12L48 20L32 28L16 20L32 12Z" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
                    <path d="M18 38V22C18 20.8954 18.8954 20 20 20H28L32 24H44C45.1046 24 46 24.8954 46 26V38C46 39.1046 45.1046 40 44 40H20C18.8954 40 18 39.1046 18 38Z" fill="url(#folder3dGrad)" stroke="#60a5fa" strokeWidth="1" />
                    <path d="M24 16H36L40 20V32H24V16Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" transform="translate(2 2)" />
                    <line x1="28" y1="22" x2="34" y2="22" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="28" y1="26" x2="36" y2="26" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M18 30C18 28.8954 18.8954 28 20 28H44C45.1046 28 46 28.8954 46 30V38C46 39.1046 45.1046 40 44 40H20C18.8954 40 18 39.1046 18 38V30Z" fill="#2563eb" stroke="#3b82f6" strokeWidth="1" />
                    <path d="M32 24V34M32 34L28 30M32 34L36 30" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-xs font-semibold text-slate-400">Kanvas Visual Kosong</p>
                  <p className="text-[10px] text-slate-500 mt-1 max-w-[220px]">Klik atau seret komponen dari panel Toolbox di kiri untuk menyusun layout aplikasi Anda secara live.</p>
                </div>
              ) : (
                components.map((comp, idx) => {
                  const isSelected = selectedIndex === idx;

                  return (
                    <div
                      key={comp.id}
                      onClick={(e) => {
                        if (isPreviewMode) return;
                        e.stopPropagation();
                        setSelectedIndex(idx);
                        setActiveTab("inspector");
                      }}
                      className={`relative border transition-all ${
                        isPreviewMode
                          ? "border-transparent cursor-default p-1"
                          : `p-2.5 border-dashed cursor-pointer rounded-lg ${
                              isSelected
                                ? "border-blue-500 bg-[#1f2e4d]/10 shadow-[0_0_10px_rgba(59,130,246,0.15)]"
                                : "border-transparent hover:border-[#3b82f6]/40"
                            }`
                      }`}
                    >
                      {/* Figma Corner Handles */}
                      {!isPreviewMode && isSelected && (
                        <>
                          <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-blue-500 border border-white -translate-x-1/2 -translate-y-1/2 rounded-sm z-20" />
                          <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-blue-500 border border-white translate-x-1/2 -translate-y-1/2 rounded-sm z-20" />
                          <div className="absolute bottom-0 left-0 w-1.5 h-1.5 bg-blue-500 border border-white -translate-x-1/2 translate-y-1/2 rounded-sm z-20" />
                          <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-blue-500 border border-white translate-x-1/2 translate-y-1/2 rounded-sm z-20" />
                        </>
                      )}

                      {/* Component Badge / Controllers */}
                      {!isPreviewMode && (
                        <div
                          className={`absolute -top-3.5 right-3 bg-blue-600 text-white text-[9px] font-bold py-0.5 px-2 rounded shadow-md gap-2 items-center z-10 ${
                            isSelected || "group-hover:flex"
                          }`}
                          style={{ display: isSelected ? "flex" : "none" }}
                        >
                          <span>{comp.type.toUpperCase()}</span>
                          <div className="flex items-center gap-1 border-l border-white/20 pl-2 ml-1">
                            <button
                              onClick={(e) => {
                                  e.stopPropagation();
                                  moveComponent(idx, "up");
                              }}
                              className="hover:bg-white/20 p-0.5 rounded text-[8px]"
                            >
                              ▲
                            </button>
                            <button
                              onClick={(e) => {
                                  e.stopPropagation();
                                  moveComponent(idx, "down");
                              }}
                              className="hover:bg-white/20 p-0.5 rounded text-[8px]"
                            >
                              ▼
                            </button>
                            <button
                              onClick={(e) => {
                                  e.stopPropagation();
                                  deleteComponent(idx);
                              }}
                              className="hover:bg-red-500 p-0.5 rounded text-[8px]"
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Component Visual Representation */}
                      {comp.type === "card" && (
                        <div
                          className="p-4 border rounded-xl text-left"
                          style={{
                            background:
                              comp.theme === "gradient"
                                ? "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(168,85,247,0.1))"
                                : comp.theme === "default"
                                ? "#0b111e"
                                : "rgba(255,255,255,0.02)",
                            borderColor:
                              comp.theme === "gradient" ? "var(--color-primary)" : "rgba(255,255,255,0.08)",
                            backdropFilter: "blur(10px)",
                          }}
                        >
                          <strong className="text-slate-100 text-xs block">{comp.text}</strong>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Card container with visual padding.
                          </p>
                        </div>
                      )}

                      {comp.type === "input" && (
                        <div className="flex flex-col gap-1.5 text-left w-full">
                          <span className="text-[10px] text-slate-400 font-semibold">{comp.text}:</span>
                          <input
                            type="text"
                            value={inputValues[comp.id] || ""}
                            onChange={(e) => {
                              if (!isPreviewMode) return;
                              const val = e.target.value;
                              setInputValues((prev) => ({ ...prev, [comp.id]: val }));
                              addLog(`State update: input_${comp.id.split('-')[0]} = "${val}"`);
                            }}
                            placeholder="Ketik sesuatu..."
                            disabled={!isPreviewMode}
                            className={`bg-black/30 border border-[#162440] rounded px-3 py-1.5 text-xs text-slate-100 outline-none w-full transition-all ${
                              isPreviewMode
                                ? "focus:border-blue-500 bg-black/50"
                                : "cursor-not-allowed text-slate-400"
                            }`}
                          />
                        </div>
                      )}

                      {comp.type === "button" && (
                        <div className="flex items-center gap-3 text-left">
                          <button
                            onClick={() => {
                              if (!isPreviewMode) return;
                              if (btnLoading[comp.id]) return;
                              
                              addLog(`UI Click: Button "${comp.text}" clicked.`);
                              
                              if (comp.rpc && comp.rpc !== "none") {
                                setBtnLoading((prev) => ({ ...prev, [comp.id]: true }));
                                addLog(`RPC Invocation: Calling server.${comp.rpc}(data)`);
                                
                                setTimeout(() => {
                                  setBtnLoading((prev) => ({ ...prev, [comp.id]: false }));
                                  addLog(`RPC Response: {"status": "success", "message": "Saved"} (1.2ms)`);
                                  
                                  const typedName = Object.values(inputValues)[0] || "anon";
                                  addLog(`Database: INSERT INTO User (username) VALUES ('${typedName}')`);
                                  
                                  // Append row to simulation DB
                                  setDbRecords((prev) => [
                                    ...prev,
                                    {
                                      id: prev.length + 1,
                                      username: typedName,
                                      created_at: new Date().toLocaleTimeString()
                                    }
                                  ]);
                                }, 1000);
                              }
                            }}
                            disabled={!isPreviewMode && selectedIndex !== idx}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold text-white select-none transition-all flex items-center gap-2 ${
                              isPreviewMode
                                ? "hover:opacity-90 active:scale-95 cursor-pointer"
                                : "cursor-default"
                            }`}
                            style={{
                              background:
                                comp.variant === "secondary"
                                  ? "#334155"
                                  : comp.variant === "danger"
                                  ? "#EF4444"
                                  : comp.variant === "outline"
                                  ? "transparent"
                                  : "linear-gradient(to right, #3b82f6, #1d4ed8)",
                              border: comp.variant === "outline" ? "1px solid #162440" : "none",
                            }}
                          >
                            {btnLoading[comp.id] && (
                              <svg className="animate-spin -ml-1 mr-2 h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                            )}
                            {comp.text}
                          </button>
                          {comp.rpc !== "none" && !isPreviewMode && (
                            <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full select-none">
                              RPC: {comp.rpc}
                            </span>
                          )}
                        </div>
                      )}

                      {comp.type === "chart" && (
                        <div className="text-left w-full">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] text-slate-400 font-semibold block">
                              {comp.text} ({comp.chartType})
                            </span>
                            {isPreviewMode && (
                              <button
                                onClick={() => {
                                  setChartSeed((prev) => prev + 1);
                                  addLog("Dynamic State: Chart data seed refreshed.");
                                }}
                                className="text-[9px] text-blue-400 hover:text-blue-300 font-bold bg-blue-500/10 px-1.5 py-0.5 rounded select-none"
                              >
                                ACAK DATA
                              </button>
                            )}
                          </div>
                          {comp.chartType === "line" && (
                            <svg className="w-full h-12 stroke-blue-500" strokeWidth="2" fill="none">
                              <path d={`M0 ${30 + Math.sin(chartSeed) * 10} Q 50 ${5 + (chartSeed % 3) * 10}, 100 ${25 - Math.cos(chartSeed) * 10} T 200 ${5 + (chartSeed % 2) * 15}`} />
                            </svg>
                          )}
                          {comp.chartType === "area" && (
                            <svg className="w-full h-12 fill-none">
                              <path d={`M0 45 L0 ${25 + Math.sin(chartSeed) * 10} Q 50 ${10 + (chartSeed % 3) * 10}, 100 ${20 - Math.cos(chartSeed) * 5} T 200 ${10 + (chartSeed % 2) * 10} L200 45 Z`} fill="rgba(59,130,246,0.12)" />
                              <path d={`M0 ${25 + Math.sin(chartSeed) * 10} Q 50 ${10 + (chartSeed % 3) * 10}, 100 ${20 - Math.cos(chartSeed) * 5} T 200 ${10 + (chartSeed % 2) * 10}`} stroke="var(--color-primary)" strokeWidth="2" />
                            </svg>
                          )}
                          {comp.chartType === "bar" && (
                            <div className="h-12 flex items-end gap-1.5 pt-2">
                              <div className="flex-1 bg-blue-500 rounded-t-[2px] transition-all duration-300" style={{ height: `${30 + (chartSeed * 17) % 65}%` }} />
                              <div className="flex-1 bg-blue-500 rounded-t-[2px] transition-all duration-300" style={{ height: `${50 + (chartSeed * 29) % 45}%` }} />
                              <div className="flex-1 bg-blue-500 rounded-t-[2px] transition-all duration-300" style={{ height: `${25 + (chartSeed * 43) % 70}%` }} />
                              <div className="flex-1 bg-blue-500 rounded-t-[2px] transition-all duration-300" style={{ height: `${75 + (chartSeed * 13) % 25}%` }} />
                            </div>
                          )}
                        </div>
                      )}

                      {comp.type === "chatbot" && (
                        <div className="bg-black/35 border border-[#162440] rounded-xl overflow-hidden flex flex-col text-left w-full select-none">
                          {/* Header */}
                          <div className="bg-[#131b2e]/60 border-b border-[#162440] p-2 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-[#0e172a] border border-white/5 flex items-center justify-center">
                              {renderToolIcon("chatbot")}
                            </div>
                            <div className="text-[9px] text-slate-300 font-semibold">
                              Agent: <span className="text-purple-400 font-bold">{comp.agent}</span>
                            </div>
                          </div>
                          {/* Chat Messages */}
                          <div className="p-3 max-h-[140px] overflow-y-auto flex flex-col gap-2 font-mono text-[9px] min-h-[90px]">
                            {chatMessages.map((msg, mIdx) => (
                              <div
                                key={mIdx}
                                className={`rounded-lg p-2 max-w-[85%] leading-relaxed ${
                                  msg.sender === "user"
                                    ? "bg-blue-600/30 border border-blue-500/20 text-slate-100 self-end"
                                    : "bg-slate-900 border border-white/5 text-slate-300 self-start"
                                }`}
                              >
                                {msg.text}
                              </div>
                            ))}
                          </div>
                          {/* Chat input */}
                          {isPreviewMode ? (
                            <div className="border-t border-[#162440] p-1.5 flex gap-1.5 bg-black/10">
                              <input
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" && chatInput.trim()) {
                                    const text = chatInput.trim();
                                    setChatInput("");
                                    setChatMessages((prev) => [...prev, { sender: "user", text }]);
                                    addLog(`AI Prompt: Sent message to Agent ${comp.agent}: "${text}"`);
                                    
                                    setTimeout(() => {
                                      setChatMessages((prev) => [
                                        ...prev,
                                        {
                                          sender: "bot",
                                          text: `Sebagai ${comp.agent}, saya memproses data Anda untuk menghubungkan model Python secara asinkronus dengan antarmuka React ini.`
                                        }
                                      ]);
                                      addLog(`AI Response: Agent ${comp.agent} returned message reply.`);
                                    }, 800);
                                  }
                                }}
                                placeholder={comp.text}
                                className="bg-black/40 border border-[#162440] rounded px-2 py-1 text-[9px] text-slate-200 outline-none flex-grow focus:border-blue-500/60"
                              />
                              <button
                                onClick={() => {
                                  if (!chatInput.trim()) return;
                                  const text = chatInput.trim();
                                  setChatInput("");
                                  setChatMessages((prev) => [...prev, { sender: "user", text }]);
                                  addLog(`AI Prompt: Sent message to Agent ${comp.agent}: "${text}"`);
                                  
                                  setTimeout(() => {
                                    setChatMessages((prev) => [
                                      ...prev,
                                      {
                                        sender: "bot",
                                        text: `Sebagai ${comp.agent}, saya memproses data Anda untuk menghubungkan model Python secara asinkronus dengan antarmuka React ini.`
                                      }
                                    ]);
                                    addLog(`AI Response: Agent ${comp.agent} returned message reply.`);
                                  }, 800);
                                }}
                                className="bg-blue-600 hover:bg-blue-500 text-white rounded px-2.5 py-1 text-[9px] font-bold"
                              >
                                KIRIM
                              </button>
                            </div>
                          ) : (
                            <div className="bg-black/20 text-slate-500 p-2 text-center text-[9px] italic border-t border-[#162440]">
                              Aktifkan LIVE PREVIEW untuk berinteraksi dengan chatbot.
                            </div>
                          )}
                        </div>
                      )}

                      {comp.type === "alert" && (
                        closedAlerts[comp.id] ? null : (
                          <div
                            className="border rounded-lg px-3 py-2 text-xs text-left w-full select-none flex items-center justify-between"
                            style={{
                              background:
                                comp.alertType === "warning"
                                  ? "rgba(245, 158, 11, 0.1)"
                                  : comp.alertType === "error"
                                  ? "rgba(239, 68, 68, 0.1)"
                                  : "rgba(16, 185, 129, 0.1)",
                              borderColor:
                                comp.alertType === "warning"
                                  ? "rgba(245, 158, 11, 0.25)"
                                  : comp.alertType === "error"
                                  ? "rgba(239, 68, 68, 0.25)"
                                  : "rgba(16, 185, 129, 0.25)",
                              color:
                                comp.alertType === "warning"
                                  ? "#F59E0B"
                                  : comp.alertType === "error"
                                  ? "#EF4444"
                                  : "#10B981",
                            }}
                          >
                            <span>{comp.text}</span>
                            {isPreviewMode && (
                              <button
                                onClick={() => {
                                  setClosedAlerts((prev) => ({ ...prev, [comp.id]: true }));
                                  addLog(`UI Event: Alert banner closed.`);
                                }}
                                className="hover:bg-white/10 w-4 h-4 flex items-center justify-center rounded transition-colors text-sm font-bold ml-2"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Code Output & Log Console Tabs */}
      <div className="bg-[#04070D] p-5 flex flex-col text-left">
        <div className="flex border-b border-[#162440] mb-4">
          <button
            onClick={() => setRightTab("code")}
            className={`flex-1 text-center py-2 text-xs font-semibold select-none border-b-2 transition-colors ${
              rightTab === "code"
                ? "text-blue-500 border-blue-500 bg-blue-500/5"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            SOURCE CODE
          </button>
          <button
            onClick={() => setRightTab("console")}
            className={`flex-1 text-center py-2 text-xs font-semibold select-none border-b-2 transition-colors ${
              rightTab === "console"
                ? "text-blue-500 border-blue-500 bg-blue-500/5"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            SYSTEM CONSOLE
          </button>
        </div>

        {rightTab === "code" ? (
          <div className="flex flex-col flex-grow">
            <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase font-semibold mb-2 select-none">
              {/* File selection tabs inside Code view */}
              <div className="flex gap-2 bg-black/30 border border-[#162440] rounded p-0.5">
                {[
                  { tab: "dsl", label: "App.pyreact" },
                  { tab: "server", label: "server.py" },
                  { tab: "client", label: "client.js" }
                ].map((f) => (
                  <button
                    key={f.tab}
                    onClick={() => setCodeFileTab(f.tab as any)}
                    className={`px-2 py-0.5 rounded text-[9px] font-semibold transition-all ${
                      codeFileTab === f.tab
                        ? "bg-blue-500/20 text-blue-400 border border-blue-500/10"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Copy Code button with animate success */}
              <button
                onClick={() => {
                  let copyText = generatedCode;
                  if (codeFileTab === "server") copyText = getServerCode();
                  if (codeFileTab === "client") copyText = getClientCode();
                  navigator.clipboard.writeText(copyText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className={`text-[9px] font-bold px-2 py-1 rounded border flex items-center gap-1 transition-all ${
                  copied
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                    : "bg-[#162440]/40 text-slate-400 border-[#162440] hover:text-white"
                }`}
              >
                {copied ? (
                  <>
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>
            
            <div className="flex-grow overflow-auto bg-black/40 border border-[#162440] rounded-xl p-4 font-mono text-[11px] leading-relaxed text-[#818CF8] scrollbar-thin">
              <pre className="whitespace-pre font-mono">
                {codeFileTab === "dsl" && generatedCode}
                {codeFileTab === "server" && getServerCode()}
                {codeFileTab === "client" && getClientCode()}
              </pre>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-grow gap-4 min-h-[300px]">
            {/* Upper Log Console */}
            <div className="flex flex-col h-[200px]">
              <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase font-semibold mb-2 select-none">
                <span>EXECUTION LOGS</span>
                <button
                  onClick={() => setConsoleLogs(["[System] Console cleared."])}
                  className="text-[9px] text-slate-400 hover:text-slate-200 font-bold uppercase transition-colors"
                >
                  Clear
                </button>
              </div>
              <div className="flex-grow overflow-auto bg-[#02050a] border border-[#162440] rounded-xl p-3 font-mono text-[10px] leading-relaxed text-slate-300 scrollbar-thin flex flex-col gap-1">
                {consoleLogs.map((log, lIdx) => {
                  let color = "text-slate-400";
                  if (log.includes("RPC Invocation") || log.includes("Calling RPC")) color = "text-yellow-400";
                  else if (log.includes("RPC Response")) color = "text-emerald-400";
                  else if (log.includes("Database")) color = "text-cyan-400";
                  else if (log.includes("AI Prompt")) color = "text-purple-400";
                  else if (log.includes("AI Response")) color = "text-indigo-400";
                  else if (log.includes("System") || log.includes("Compiler")) color = "text-slate-500";
                  
                  return (
                    <div key={lIdx} className={color}>
                      {log}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Lower DB Engine Table */}
            <div className="flex flex-col h-[180px]">
              <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase font-semibold mb-2 select-none">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 devtools-dot-pulse" />
                  LIVE SQLITE DATABASE (pyreact.db)
                </span>
                <button
                  onClick={() => setDbRecords([])}
                  className="text-[9px] text-slate-400 hover:text-slate-200 font-bold uppercase transition-colors"
                >
                  Clear DB
                </button>
              </div>
              <div className="flex-grow overflow-auto bg-[#02050a] border border-[#162440] rounded-xl font-mono text-[9px] text-slate-300 scrollbar-thin">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-950 border-b border-[#162440] text-slate-400 text-left select-none">
                      <th className="p-2 border-r border-[#162440] w-12 text-center">ID</th>
                      <th className="p-2 border-r border-[#162440]">USERNAME</th>
                      <th className="p-2">CREATED_AT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dbRecords.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="p-4 text-center text-slate-500 italic select-none">
                          Database table is empty. Submit form in Live Preview to insert rows.
                        </td>
                      </tr>
                    ) : (
                      dbRecords.map((row) => (
                        <tr key={row.id} className="border-b border-[#162440]/40 hover:bg-white/5 transition-colors">
                          <td className="p-2 border-r border-[#162440] text-center text-slate-500">{row.id}</td>
                          <td className="p-2 border-r border-[#162440] text-cyan-400 font-semibold">{row.username}</td>
                          <td className="p-2 text-slate-400">{row.created_at}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
