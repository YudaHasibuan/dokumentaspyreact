"use client";

import React, { useState } from "react";

interface PipelineStage {
  title: string;
  text: string;
  visualTitle: string;
  visualCode: string;
}

export default function AstPipeline() {
  const [activeStage, setActiveStage] = useState<"lexer" | "parser" | "ast" | "codegen">("lexer");

  const stages: Record<"lexer" | "parser" | "ast" | "codegen", PipelineStage> = {
    lexer: {
      title: "Lexical Analysis (lexer.py)",
      text: "Scanner PyReact memecah file .pyreact menjadi serangkaian token logis. Istimewanya, lexer kami mendukung dual-syntax (struktur kurung kurawal JavaScript {} dan blok indentasi spasial Python) secara berbarengan dalam satu berkas, menghasilkan stream token yang bersih.",
      visualTitle: "Data Transform: Source Code → Token Stream",
      visualCode: `[INPUT SOURCE]
server {
    def hello():
        return "world"
}

[OUTPUT TOKENS]
[
  {"type": "KEYWORD", "value": "server"},
  {"type": "LBRACE",  "value": "{"},
  {"type": "KEYWORD", "value": "def"},
  {"type": "IDENT",   "value": "hello"},
  {"type": "LPAR",    "value": "("},
  {"type": "RPAR",    "value": ")"},
  {"type": "COLON",   "value": ":"},
  {"type": "KEYWORD", "value": "return"},
  {"type": "STRING",  "value": "\\"world\\""},
  {"type": "RBRACE",  "value": "}"}
]`,
    },
    parser: {
      title: "AST Parsing (parser.py)",
      text: "Parser mengonsumsi token stream dari Lexer dan menyusunnya ke dalam Abstract Syntax Tree (AST) terpadu. Parser memetakan 11 jenis node AST khusus seperti ServerBlockNode, ComponentBlockNode, DBModelNode, dan realtime socket definitions.",
      visualTitle: "Data Transform: Token Stream → AST Nodes",
      visualCode: `{
  "type": "Program",
  "body": [
    {
      "type": "ServerBlockNode",
      "functions": [
        {
          "type": "FunctionDefNode",
          "name": "hello",
          "params": [],
          "body": [
            {
              "type": "ReturnStatementNode",
              "value": "\\"world\\""
            }
          ]
        }
      ]
    }
  ]
}`,
    },
    ast: {
      title: "Abstract Syntax Tree (AST)",
      text: "Representasi struktur pohon dari kode sumber Anda. Node pohon AST memisahkan deklarasi backend Python murni dari kode deklarasi component React JSX, menjaga integritas batasan client-server sebelum codegen dimulai.",
      visualTitle: "Data Transform: AST Separation",
      visualCode: `[Unified AST Root]
    ├── [ServerBlockNode] ──> (Flask/FastAPI Backend Target)
    │     └── hello() ──> Route: "/api/hello"
    │
    └── [ComponentBlockNode] ──> (React Frontend Target)
          └── Render: <div>Hello World</div>`,
    },
    codegen: {
      title: "Code Generation (codegen.py)",
      text: "Mesin generator meluncurkan transpilasi multi-target. Dari AST tunggal, ia mengekspor berkas backend Flask/FastAPI (routes & SQLAlchemy models) dan berkas frontend React (JSX components & PyBridge™ client) secara asinkronus.",
      visualTitle: "Data Transform: AST Nodes → Target Code",
      visualCode: `[dist/backend/routes.py]
@app.route("/api/hello", methods=["POST"])
def api_hello():
    return jsonify("world")

[dist/frontend/src/pybridge.js]
export const hello = () => rpc("/api/hello");`,
    },
  };

  const currentStage = stages[activeStage];

  return (
    <div className="w-full max-w-5xl mx-auto my-6 px-4">
      {/* Node Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#090E1A] border border-[#162440] rounded-2xl p-8 relative overflow-hidden select-none">
        
        {/* Lexer */}
        <div
          onClick={() => setActiveStage("lexer")}
          className={`flex-1 w-full bg-[#090E1A] border rounded-xl p-4 text-center cursor-pointer transition-all hover:-translate-y-0.5 ${
            activeStage === "lexer"
              ? "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)] bg-[#121A30]"
              : "border-[#162440] hover:border-blue-500 hover:bg-[#121A30]"
          }`}
        >
          <div className="font-bold text-sm text-slate-100">Lexer</div>
          <div className="text-[10px] text-slate-400 mt-1">Tokenizer</div>
        </div>

        {/* Arrow 1 */}
        <div className="text-slate-600 font-bold rotate-90 md:rotate-0 flex items-center justify-center animate-pulse">
          ➔
        </div>

        {/* Parser */}
        <div
          onClick={() => setActiveStage("parser")}
          className={`flex-1 w-full bg-[#090E1A] border rounded-xl p-4 text-center cursor-pointer transition-all hover:-translate-y-0.5 ${
            activeStage === "parser"
              ? "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)] bg-[#121A30]"
              : "border-[#162440] hover:border-blue-500 hover:bg-[#121A30]"
          }`}
        >
          <div className="font-bold text-sm text-slate-100">Parser</div>
          <div className="text-[10px] text-slate-400 mt-1">Tree Generator</div>
        </div>

        {/* Arrow 2 */}
        <div className="text-slate-600 font-bold rotate-90 md:rotate-0 flex items-center justify-center animate-pulse">
          ➔
        </div>

        {/* AST */}
        <div
          onClick={() => setActiveStage("ast")}
          className={`flex-1 w-full bg-[#090E1A] border rounded-xl p-4 text-center cursor-pointer transition-all hover:-translate-y-0.5 ${
            activeStage === "ast"
              ? "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)] bg-[#121A30]"
              : "border-[#162440] hover:border-blue-500 hover:bg-[#121A30]"
          }`}
        >
          <div className="font-bold text-sm text-slate-100">AST</div>
          <div className="text-[10px] text-slate-400 mt-1">Abstract Syntax Tree</div>
        </div>

        {/* Arrow 3 */}
        <div className="text-slate-600 font-bold rotate-90 md:rotate-0 flex items-center justify-center animate-pulse">
          ➔
        </div>

        {/* Codegen */}
        <div
          onClick={() => setActiveStage("codegen")}
          className={`flex-1 w-full bg-[#090E1A] border rounded-xl p-4 text-center cursor-pointer transition-all hover:-translate-y-0.5 ${
            activeStage === "codegen"
              ? "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)] bg-[#121A30]"
              : "border-[#162440] hover:border-blue-500 hover:bg-[#121A30]"
          }`}
        >
          <div className="font-bold text-sm text-slate-100">Codegen</div>
          <div className="text-[10px] text-slate-400 mt-1">Multi-Target Output</div>
        </div>

      </div>

      {/* Details Box */}
      <div className="mt-6 bg-[#060913] border border-[#162440] rounded-xl p-6 text-left grid grid-cols-1 md:grid-cols-2 gap-6 shadow-lg">
        
        {/* Left Side: Explanations */}
        <div className="flex flex-col justify-center">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 select-none">
            {currentStage.title}
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            {currentStage.text}
          </p>
        </div>

        {/* Right Side: Code Transformation */}
        <div className="flex flex-col">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2.5 select-none">
            {currentStage.visualTitle}
          </div>
          <div className="bg-black/30 border border-[#162440] rounded-lg p-4 font-mono text-[10px] leading-relaxed text-[#818CF8] max-h-[200px] overflow-y-auto">
            <pre className="whitespace-pre">{currentStage.visualCode}</pre>
          </div>
        </div>

      </div>
    </div>
  );
}
