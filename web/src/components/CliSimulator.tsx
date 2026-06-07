"use client";

import React, { useEffect, useState, useRef } from "react";

interface CLICommand {
  type: "cmd" | "out";
  text: string;
  color?: string;
}

export default function CliSimulator() {
  const [lines, setLines] = useState<React.ReactNode[]>([]);
  const cliContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps: CLICommand[] = [
      { type: "cmd", text: "pyreact new saas_app --template saas" },
      { type: "out", text: "\n⚡ PyReact Framework v1.2.1 - Initializing..." },
      { type: "out", text: "✔ Created project: saas_app/", color: "#10B981" },
      { type: "out", text: "✔ Installed templates and local SQLite database.", color: "#10B981" },
      { type: "out", text: "✔ Initialized unified single-file: app.pyreact\n", color: "#10B981" },
      { type: "cmd", text: "pyreact compile" },
      { type: "out", text: "\n[COMPILE] Parsing app.pyreact..." },
      { type: "out", text: "[COMPILE] Unified AST generated successfully." },
      { type: "out", text: "[COMPILE] Transpiling backend Flask server..." },
      { type: "out", text: "[COMPILE] Transpiling frontend React JSX client..." },
      { type: "out", text: "[COMPILE] Injecting JWT Auth & SQLAlchemy model rules..." },
      { type: "out", text: "✔ Build complete! Outputs saved in dist/\n", color: "#10B981" },
      { type: "cmd", text: "pyreact deploy" },
      { type: "out", text: "\n[DEPLOY] Compressing build assets to deployment.zip..." },
      { type: "out", text: "[DEPLOY] Uploading to PyReact Cloud registry..." },
      { type: "out", text: "✔ Deployed successfully to https://saas-app.pyreact.cloud", color: "#10B981" },
    ];

    let isDestroyed = false;
    let stepIdx = 0;
    let loopId = 0;

    const executeSteps = async () => {
      if (isDestroyed) return;

      if (stepIdx >= steps.length) {
        // Hold for 5s, then start over
        await new Promise((resolve) => setTimeout(resolve, 5000));
        if (isDestroyed) return;
        stepIdx = 0;
        loopId++;
        executeSteps();
        return;
      }

      const step = steps[stepIdx];
      const keyId = `${loopId}-${stepIdx}`;

      if (step.type === "cmd") {
        // Typing animation
        const typedTextId = `typed-${keyId}`;
        const cursorId = `cursor-${keyId}`;
        const newEl = (
          <div key={`cmd-${keyId}`} className="flex mb-1.5 font-mono text-sm leading-6">
            <span className="text-blue-500 mr-2.5 select-none">$</span>
            <span className="text-slate-100" id={typedTextId}></span>
            <span className="inline-block w-2 h-4 bg-emerald-500 ml-1.5 animate-pulse" id={cursorId} />
          </div>
        );

        if (stepIdx === 0) {
          setLines([newEl]);
        } else {
          setLines((prev) => [...prev, newEl]);
        }

        let currentStr = "";
        for (let i = 0; i < step.text.length; i++) {
          if (isDestroyed) return;
          await new Promise((resolve) => setTimeout(resolve, 60));
          currentStr += step.text[i];
          
          const el = document.getElementById(typedTextId);
          if (el) el.textContent = currentStr;
        }

        // Remove cursor
        const cursorEl = document.getElementById(cursorId);
        if (cursorEl) cursorEl.remove();

        await new Promise((resolve) => setTimeout(resolve, 600));
        stepIdx++;
        executeSteps();
      } else {
        // Output logs immediately
        const newEl = (
          <div
            key={`out-${keyId}`}
            className="mb-1.5 font-mono text-sm leading-6"
            style={{ color: step.color || "#94A3B8" }}
          >
            {step.text}
          </div>
        );

        if (stepIdx === 0) {
          setLines([newEl]);
        } else {
          setLines((prev) => [...prev, newEl]);
        }
        
        stepIdx++;
        await new Promise((resolve) => setTimeout(resolve, 400));
        executeSteps();
      }
    };

    executeSteps();

    return () => {
      isDestroyed = true;
    };
  }, []);

  // Scroll to bottom on content change
  useEffect(() => {
    if (cliContentRef.current) {
      cliContentRef.current.scrollTop = cliContentRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div className="w-full max-w-[600px] bg-[#060913] border border-border-color rounded-xl shadow-2xl overflow-hidden text-left mb-24">
      {/* CLI Header */}
      <div className="bg-slate-900/40 border-b border-border-color px-4 py-3 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        </div>
        <div className="font-mono text-xs text-slate-400">Administrator@PyReact-Terminal</div>
        <div className="w-8" />
      </div>
      {/* CLI Content */}
      <div
        ref={cliContentRef}
        className="p-5 font-mono text-sm leading-6 text-emerald-200 h-[220px] overflow-y-auto"
      >
        {lines}
      </div>
    </div>
  );
}
