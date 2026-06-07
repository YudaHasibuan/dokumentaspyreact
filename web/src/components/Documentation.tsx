"use client";

import React, { useState } from "react";

interface ExplorerFile {
  path: string;
  code: string;
}

export default function Documentation() {
  const [activeArticle, setActiveArticle] = useState("pengenalan");
  const [activeFile, setActiveFile] = useState("app_py");

  const fileContents: Record<string, ExplorerFile> = {
    app_py: {
      path: "dist/backend/app.py",
      code: `# Flask App Entrypoint\nfrom flask import Flask\nfrom .routes import register_routes\nfrom .models import db\n\napp = Flask(__name__)\ndb.init_app(app)\nregister_routes(app)\n\nif __name__ == "__main__":\n    app.run(port=5000)`,
    },
    routes_py: {
      path: "dist/backend/routes.py",
      code: `# Generated API endpoints\nfrom flask import jsonify, request\nfrom .generated_api import tambah_kontak\n\ndef register_routes(app):\n    @app.route("/api/tambah_kontak", methods=["POST"])\n    def route_tambah_kontak():\n        data = request.json\n        res = tambah_kontak(data.get("nama"), data.get("email"))\n        return jsonify(res)`,
    },
    models_py: {
      path: "dist/backend/models.py",
      code: `# SQLAlchemy DB Models\nfrom flask_sqlalchemy import SQLAlchemy\n\ndb = SQLAlchemy()\n\nclass User(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    username = db.Column(db.String(80), unique=True, nullable=False)\n    email = db.Column(db.String(120), unique=True, nullable=False)`,
    },
    app_jsx: {
      path: "dist/frontend/src/App.jsx",
      code: `// React Router Component Routing\nimport React from 'react';\nimport { BrowserRouter, Routes, Route } from 'react-router-dom';\nimport { ContactForm } from './ContactForm';\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path="/" element={<ContactForm />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}`,
    },
    pybridge_js: {
      path: "dist/frontend/src/pybridge.js",
      code: `// PyBridge RPC SDK Client\nasync function rpc(url, payload) {\n  const res = await fetch(url, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify(payload)\n  });\n  return res.json();\n}\n\nexport const server = {\n  tambah_kontak: (nama, email) => rpc('/api/tambah_kontak', { nama, email }),\n  predict_image: (file) => rpc('/api/predict_image', { file })\n};`,
    },
  };

  const navGroups = [
    {
      title: "Mulai Cepat",
      items: [
        { id: "pengenalan", label: "Pengenalan" },
        { id: "instalasi", label: "Instalasi & CLI" },
        { id: "struktur", label: "Struktur File" },
      ],
    },
    {
      title: "Blok Bahasa",
      items: [
        { id: "block-server", label: "server {}" },
        { id: "block-component", label: "component" },
        { id: "block-realtime", label: "realtime {}" },
        { id: "block-database", label: "database & model" },
      ],
    },
    {
      title: "Fitur Lanjutan",
      items: [
        { id: "routing", label: "Routing & Pages" },
        { id: "testing", label: "Testing Framework" },
        { id: "ide-extension", label: "VS Code Extension" },
        { id: "fitur-lanjutan", label: "WebRTC, GraphQL & RBAC" },
      ],
    },
    {
      title: "Deployment",
      items: [{ id: "deploy-cloud", label: "PyReact Cloud" }],
    },
  ];

  const handleCopy = (text: string, e: React.MouseEvent<HTMLButtonElement>) => {
    navigator.clipboard.writeText(text);
    const btn = e.currentTarget;
    const oldText = btn.textContent;
    btn.textContent = "Copied!";
    btn.style.backgroundColor = "var(--color-accent)";
    setTimeout(() => {
      btn.textContent = oldText;
      btn.style.backgroundColor = "";
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 text-left">
      {/* Sidebar Navigation */}
      <aside className="lg:sticky lg:top-24 h-auto lg:h-[calc(100vh-140px)] overflow-y-auto pr-4 border-b lg:border-b-0 border-[#162440] pb-6 lg:pb-0">
        {navGroups.map((group) => (
          <div key={group.title} className="mb-6">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">
              {group.title}
            </h4>
            <ul className="flex flex-col gap-1 list-none p-0">
              {group.items.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveArticle(item.id);
                      const el = document.getElementById("docs-content-wrapper");
                      if (el && window.innerWidth <= 1024) {
                        el.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-all select-none ${
                      activeArticle === item.id
                        ? "text-blue-400 bg-blue-500/10 font-semibold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/35"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      {/* Main Documentation Area */}
      <main
        id="docs-content-wrapper"
        className="bg-[#090E1A] border border-[#162440] rounded-2xl p-6 md:p-10 shadow-lg min-h-[450px]"
      >
        {/* Page 1: Pengenalan */}
        {activeArticle === "pengenalan" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Pengenalan PyReact
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              <strong>PyReact</strong> adalah sebuah bahasa pemrograman fullstack terintegrasi (
              <em>Unified Fullstack Language</em>) berbasis Python. Framework ini diciptakan untuk
              mereduksi fragmentasi pengembangan aplikasi web modern yang memaksa developer membagi logika
              aplikasi ke dalam frontend dan backend secara terpisah.
            </p>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6">
              Dengan menggunakan PyReact, Anda cukup mendefinisikan seluruh logika aplikasi web (backend,
              UI, database, states, dan AI model pipelines) di dalam satu file berkas dengan ekstensi{" "}
              <code>.pyreact</code>.
            </p>
            <h3 className="text-lg font-semibold text-slate-200 mb-3">Filosofi Utama</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              PyReact memegang teguh prinsip <strong>Zero-Cost & Open Source</strong>. Seluruh toolchain
              compiler, dev server, dan dependency bersifat open-source (lisensi MIT/BSD/Apache 2.0).
              Default database menggunakan SQLite lokal tanpa biaya server tambahan, dan deploy dapat
              dipasang ke platform manapun secara gratis.
            </p>
          </article>
        )}

        {/* Page 2: Instalasi */}
        {activeArticle === "instalasi" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Instalasi & CLI Commands
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              PyReact dapat diinstal melalui registry PyPI dengan nama package <code>pyreact-web</code>.
            </p>
            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-emerald-400 mb-6 whitespace-pre overflow-x-auto">
              pip install pyreact-web
              <button
                onClick={(e) => handleCopy("pip install pyreact-web", e)}
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-200 mb-3.5">Perintah CLI Utama</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#162440] text-sm text-left">
                <thead>
                  <tr className="bg-[#1f2e4d]/30 text-slate-200 font-semibold border-b border-[#162440]">
                    <th className="p-3 border-r border-[#162440]">Perintah CLI</th>
                    <th className="p-3">Deskripsi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#162440] text-slate-400">
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact new &lt;nama&gt;</td>
                    <td className="p-3">Membuat struktur folder proyek boilerplate PyReact baru.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact new &lt;nama&gt; --template &lt;template&gt;</td>
                    <td className="p-3">Membuat proyek dengan template pilihan: <code>saas</code>, <code>ai-dashboard</code>, atau <code>landing-page</code>.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact dev</td>
                    <td className="p-3">Menjalankan server pengembangan Flask + Vite dengan Live-Reload.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact dev --heal</td>
                    <td className="p-3">Mengaktifkan compiler dengan penyembuhan AI otomatis (Self-Healing).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact compile [file]</td>
                    <td className="p-3">Mengompilasi file <code>.pyreact</code> menjadi folder <code>dist/</code> produksi.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact build</td>
                    <td className="p-3">Membangun bundel frontend dan backend siap produksi.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact serve</td>
                    <td className="p-3">Menjalankan backend versi produksi menggunakan Waitress / Gunicorn.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact deploy</td>
                    <td className="p-3">Mengunggah build secara langsung ke PyReact Cloud.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs border-r border-[#162440]">pyreact test</td>
                    <td className="p-3">Menjalankan unit testing backend, E2E Playwright, dan snapshot testing secara simultan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        )}

        {/* Page 3: Struktur File */}
        {activeArticle === "struktur" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Struktur Hasil Kompilasi
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Saat Anda menjalankan perintah <code>pyreact compile app.pyreact</code>, compiler secara
              otomatis mentranspilasikan dan memisah kode tersebut ke dalam direktori <code>dist/</code>{" "}
              dengan struktur berikut:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] border border-[#162440] rounded-xl overflow-hidden bg-[#070B14] shadow-md my-4">
              {/* Explorer Sidebar */}
              <div className="bg-[#131b2e]/30 border-r border-[#162440] p-3 flex flex-col gap-1.5 text-left">
                <div className="text-[10px] font-bold text-slate-500 px-2 pb-2 border-b border-[#162440] mb-1">
                  WORKSPACE FILES
                </div>
                {[
                  { key: "app_py", label: "backend/app.py" },
                  { key: "routes_py", label: "backend/routes.py" },
                  { key: "models_py", label: "backend/models.py" },
                  { key: "app_jsx", label: "frontend/src/App.jsx" },
                  { key: "pybridge_js", label: "frontend/src/pybridge.js" },
                ].map((file) => (
                  <button
                    key={file.key}
                    onClick={() => setActiveFile(file.key)}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-mono select-none text-left w-full transition-all ${
                      activeFile === file.key
                        ? "bg-blue-500/10 text-blue-400 font-semibold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    📄 {file.label}
                  </button>
                ))}
              </div>

              {/* Code Pane */}
              <div className="flex flex-col text-left">
                <div className="bg-[#131b2e]/60 border-b border-[#162440] px-4 py-2 font-mono text-[10px] text-slate-500">
                  {fileContents[activeFile].path}
                </div>
                <div className="relative group p-4 font-mono text-xs text-[#818CF8] bg-black/35 min-h-[160px] max-h-[280px] overflow-y-auto whitespace-pre leading-relaxed">
                  {fileContents[activeFile].code}
                  <button
                    onClick={(e) => handleCopy(fileContents[activeFile].code, e)}
                    className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Page 4: Block Server */}
        {activeArticle === "block-server" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Blok Server {"{}"}
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Semua logika Python backend dideklarasikan di dalam blok <code>server {"{}"}</code>. Semua
              fungsi yang Anda tulis di dalam blok ini otomatis terekspos sebagai API RPC via PyBridge™.
            </p>

            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-[#818CF8] mb-6 whitespace-pre overflow-x-auto leading-relaxed">
              {`server {
    def tambah_kontak(nama: String, email: String):
        db.add(Contact(name=nama, email=email))
        db.commit()
        return {"status": "success"}
}`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'server {\n    def tambah_kontak(nama: String, email: String):\n        db.add(Contact(name=nama, email=email))\n        db.commit()\n        return {"status": "success"}\n}',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-200 mb-3">Type Validation & Auto Schema</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Parameter yang memiliki type annotations (seperti <code>String</code>, <code>Number</code>,
              atau <code>Boolean</code>) akan secara otomatis dibuatkan skema Pydantic validation di backend
              dan file type definition <code>pybridge.d.ts</code> untuk TypeScript di sisi frontend.
            </p>
          </article>
        )}

        {/* Page 5: Block Component */}
        {activeArticle === "block-component" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Blok Component
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Komponen antarmuka (UI) ditulis menggunakan sintaks <code>component Nama():</code>. Compiler
              mentranspilasikan blok ini menjadi kode React.js fungsional di frontend.
            </p>

            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-[#818CF8] mb-6 whitespace-pre overflow-x-auto leading-relaxed">
              {`component ContactForm():
    nama, set_nama = use_state("")
    email, set_email = use_state("")
    pesan, set_pesan = use_state("")

    def kirim():
        # Memanggil backend RPC secara langsung
        res = server.tambah_kontak(nama, email)
        if res.status == "success":
            set_pesan("Kontak berhasil disimpan!")

    return """
    <UI.Card title="Hubungi Kami">
        <UI.Input label="Nama" value={nama} onChange={set_nama} />
        <UI.Input label="Email" value={email} onChange={set_email} />
        <button onClick={kirim}>Kirim Kontak</button>
        {pesan and <p>{pesan}</p>}
    </UI.Card>
    """`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'component ContactForm():\n    nama, set_nama = use_state("")\n    email, set_email = use_state("")\n    pesan, set_pesan = use_state("")\n\n    def kirim():\n        res = server.tambah_kontak(nama, email)\n        if res.status == "success":\n            set_pesan("Kontak berhasil disimpan!")\n\n    return """\n    <UI.Card title="Hubungi Kami">\n        <UI.Input label="Nama" value={nama} onChange={set_nama} />\n        <UI.Input label="Email" value={email} onChange={set_email} />\n        <button onClick={kirim}>Kirim Kontak</button>\n        {pesan and <p>{pesan}</p>}\n    </UI.Card>\n    """',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>
          </article>
        )}

        {/* Page 6: Block Realtime */}
        {activeArticle === "block-realtime" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Blok Realtime {"{}"}
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              PyReact mendukung komunikasi data dua arah real-time melalui WebSocket dan Server-Sent Events
              (SSE). Anda mendefinisikan saluran (channels) di dalam blok <code>realtime {"{}"}</code>.
            </p>

            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-[#818CF8] mb-4 whitespace-pre overflow-x-auto leading-relaxed">
              {`realtime {
    channel "chat" {
        on_connect: authenticate_user
        on_message: broadcast_chat_message
        on_disconnect: track_offline_user
    }
}`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'realtime {\n    channel "chat" {\n        on_connect: authenticate_user\n        on_message: broadcast_chat_message\n        on_disconnect: track_offline_user\n    }\n}',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Di sisi frontend, Anda dapat mensinkronisasikan state real-time secara kolaboratif menggunakan
              hook <code>useRealtimeChannel</code> yang menangani pertukaran pesan secara otomatis dengan
              fallback aman.
            </p>
          </article>
        )}

        {/* Page 7: Block Database */}
        {activeArticle === "block-database" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Blok Database & Models
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Blok <code>database {"{}"}</code> digunakan untuk memicu konfigurasi ORM SQLAlchemy di backend
              Python secara otomatis tanpa boilerplate setup.
            </p>

            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-[#818CF8] mb-6 whitespace-pre overflow-x-auto leading-relaxed">
              {`database {
    model User {
        id: Integer [primary_key]
        username: String [unique]
        email: String
    }
}`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'database {\n    model User {\n        id: Integer [primary_key]\n        username: String [unique]\n        email: String\n    }\n}',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-200 mb-3">Automated Database Migrations</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Compiler PyReact mendeteksi setiap kali ada perubahan nama field atau tipe data pada model
              ORM Anda, dan memicu <code>ALTER TABLE</code> secara otomatis pada runtime backend tanpa
              perlu mengorbankan atau menghapus data yang telah tersimpan.
            </p>
          </article>
        )}

        {/* Page 8: Routing & Pages */}
        {activeArticle === "routing" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              File-System Routing & Pages Block
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              PyReact mendukung router terintegrasi penuh. Routing dapat diatur melalui deklarasi blok{" "}
              <code>pages {"{}"}</code> atau secara otomatis menggunakan konvensi struktur folder{" "}
              <code>pages/</code> (gaya Next.js).
            </p>

            <h3 className="text-lg font-semibold text-slate-200 mb-3">Blok Pages</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Deklarasikan route secara eksplisit di dalam berkas <code>.pyreact</code> Anda dengan opsi
              route guard <code>[guard]</code> dan custom layout <code>[layout=NamaKomponen]</code>:
            </p>
            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-[#818CF8] mb-6 whitespace-pre overflow-x-auto leading-relaxed">
              {`pages {
    Home      = "/"
    About     = "/about"
    Dashboard = "/dashboard" [guard]
    Settings  = "/settings"  [guard, layout=AppLayout]
    Profile   = "/profile/:id"
    Login     = "/login"
}`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'pages {\n    Home      = "/"\n    About     = "/about"\n    Dashboard = "/dashboard" [guard]\n    Settings  = "/settings"  [guard, layout=AppLayout]\n    Profile   = "/profile/:id"\n    Login     = "/login"\n}',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-200 mb-3">File-System Routing</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Jika Anda menempatkan berkas <code>.pyreact</code> di dalam folder <code>pages/</code>,
              compiler secara otomatis memetakannya ke URL route:
            </p>
            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-[#818CF8] mb-4 whitespace-pre overflow-x-auto leading-relaxed">
              {`pages/
├── index.pyreact          →  /
├── about.pyreact          →  /about
├── blog/
│   ├── index.pyreact      →  /blog
│   └── [slug].pyreact    →  /blog/:slug (Dynamic Segment)
├── 404.pyreact            →  * (Not Found fallback)
└── _layout.pyreact        →  Layout wrapper global`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'pages/\n├── index.pyreact          →  /\n├── about.pyreact          →  /about\n├── blog/\n│   ├── index.pyreact      →  /blog\n│   └── [slug].pyreact    →  /blog/:slug (Dynamic Segment)\n├── 404.pyreact            →  * (Not Found fallback)\n└── _layout.pyreact        →  Layout wrapper global',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Compiler secara otomatis mengonversinya menjadi <code>BrowserRouter</code> dan <code>Routes</code>{" "}
              berbasis <code>react-router-dom</code> v6 dengan Lazy Loading dinamis memanfaatkan{" "}
              <code>React.lazy()</code> dan <code>Suspense</code> loader.
            </p>
          </article>
        )}

        {/* Page 9: Testing Framework */}
        {activeArticle === "testing" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Testing Framework Terpadu
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              PyReact dilengkapi dengan ekosistem pengujian bawaan yang menggabungkan Vitest untuk pengujian
              klien, PyTest untuk backend, dan Playwright untuk integrasi E2E.
            </p>

            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-emerald-400 mb-6 whitespace-pre overflow-x-auto leading-relaxed">
              pyreact test
              <button
                onClick={(e) => handleCopy("pyreact test", e)}
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-200 mb-3.5">Jenis Pengujian Bawaan</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#162440] text-sm text-left">
                <thead>
                  <tr className="bg-[#1f2e4d]/30 text-slate-200 font-semibold border-b border-[#162440]">
                    <th className="p-3 border-r border-[#162440]">Modul Tes</th>
                    <th className="p-3">Deskripsi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#162440] text-slate-400">
                  <tr>
                    <td className="p-3 font-semibold border-r border-[#162440]">Backend RPC Testing</td>
                    <td className="p-3">Unit test otomatis untuk RPC backend (<code>test_backend_generated.py</code>) yang dibuat berdasarkan tipe parameter di blok <code>server</code>.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold border-r border-[#162440]">Frontend Snapshot Testing</td>
                    <td className="p-3">Membandingkan output render JSX statis dari komponen UI dengan berkas snapshot baseline menggunakan renderer static tanpa Node.js.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold border-r border-[#162440]">End-to-End Testing</td>
                    <td className="p-3">Menjalankan skrip browser otomatis Playwright (<code>test_e2e_generated.py</code>) untuk menguji userflow aplikasi web utuh.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        )}

        {/* Page 10: VS Code Extension */}
        {activeArticle === "ide-extension" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              VS Code IDE Extension & LSP
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-5">
              Untuk memberikan pengalaman pengembang terbaik (DX), PyReact menyediakan ekstensi editor VS Code
              resmi yang ditenagai oleh Language Server Protocol (LSP) custom.
            </p>

            <h3 className="text-lg font-semibold text-slate-200 mb-3.5">Fitur Utama Ekstensi</h3>
            <ul className="list-disc pl-5 flex flex-col gap-2.5 text-slate-400 text-sm leading-relaxed">
              <li>
                <strong>Hybrid Syntax Highlighting</strong>: Deteksi dan pewarnaan kode ganda (Python murni
                pada blok <code>server</code> dan JavaScript/JSX pada blok <code>component</code>).
              </li>
              <li>
                <strong>IntelliSense Autocomplete</strong>: Sugesti otomatis yang cerdas saat mengetik server API
                (<code>server.</code>), database (<code>db.</code>), global state (<code>shared.</code>), dan hook
                React bawaan.
              </li>
              <li>
                <strong>Cross-Boundary Jump-to-Definition</strong>: Cukup klik kiri sambil menekan <code>Ctrl</code>{" "}
                pada pemanggilan fungsi <code>server.nama_fungsi()</code> di UI JSX untuk melompat langsung ke baris
                deklarasi <code>def nama_fungsi()</code> di backend Python.
              </li>
              <li>
                <strong>Inline Diagnostics & Quick Fix</strong>: Tampilan garis bawah merah di editor jika terjadi
                sintaks error saat menulis file <code>.pyreact</code> dengan saran perbaikan otomatis.
              </li>
            </ul>
          </article>
        )}

        {/* Page 11: Fitur Lanjutan */}
        {activeArticle === "fitur-lanjutan" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              Advanced Features (v1.2.2)
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6">
              Peta jalan pengembangan PyReact telah merilis rilis enterprise v1.2.2 yang menyertakan integrasi
              sistem kolaboratif, database terdistribusi, dan media streaming real-time.
            </p>

            <h3 className="text-lg font-semibold text-slate-200 mb-2.5">1. GraphQL API Engine</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Selain PyBridge™ RPC, compiler secara otomatis mengekspor skema GraphQL berdasarkan model ORM
              database Anda. Endpoint GraphQL siap pakai terekspos di <code>/graphql</code> dengan client hooks:
              <code>useQuery</code> dan <code>useMutation</code>.
            </p>

            <h3 className="text-lg font-semibold text-slate-200 mb-2.5">2. Role-Based Access Control (RBAC)</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Lindungi fungsi backend dan elemen UI menggunakan manajemen role JWT terenkripsi:
            </p>
            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs text-[#818CF8] mb-5 whitespace-pre overflow-x-auto leading-relaxed">
              {`# Di backend Python:
@role_required("admin")
def hapus_akun(user_id):
    ...

# Di frontend React JSX:
<RBACGuard role="admin" fallback={<p>Akses Ditolak</p>}>
    <UI.Button onClick={hapus}>Hapus Pengguna</UI.Button>
</RBACGuard>`}
            </div>

            <h3 className="text-lg font-semibold text-slate-200 mb-2.5">3. WebRTC P2P Video/Audio Streaming</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              PyReact menyediakan signaling server WebSocket bawaan dan hook media klien untuk membuat streaming
              audio/video interaktif secara instan menggunakan komponen siap pakai: <code>UI.VideoCall</code> dan
              <code>UI.AudioRoom</code>.
            </p>

            <h3 className="text-lg font-semibold text-slate-200 mb-2.5">4. Multi-Database & Distributed Transactions</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Mendukung setup koneksi dan migrasi terdistribusi secara atomik untuk PostgreSQL, MongoDB, dan
              Redis di samping SQLite lokal. Compiler mengelola dynamic connection pooling secara otomatis pada tingkat
              runtime.
            </p>
          </article>
        )}

        {/* Page 12: Deploy Cloud */}
        {activeArticle === "deploy-cloud" && (
          <article className="animate-fadeIn">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 border-b border-[#162440] pb-3 mb-5 tracking-tight">
              PyReact Cloud Registry
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              Mempublikasikan aplikasi web Anda ke produksi menjadi sangat instan dengan PyReact Cloud.
            </p>

            <div className="relative group bg-[#060913] border border-[#162440] rounded-lg p-4 font-mono text-xs md:text-sm text-emerald-400 mb-5 whitespace-pre overflow-x-auto leading-relaxed">
              {`# Atur secret environment token aplikasi Anda
pyreact secrets set DB_SECRET "super-secret-key-123"

# Jalankan perintah deploy instan
pyreact deploy`}
              <button
                onClick={(e) =>
                  handleCopy(
                    'pyreact secrets set DB_SECRET "super-secret-key-123"\n\npyreact deploy',
                    e
                  )
                }
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 bg-[#131b2e]/60 border border-[#162440] hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] text-slate-400 transition-all"
              >
                Copy
              </button>
            </div>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Perintah di atas akan mengompres folder <code>dist/</code> hasil build produksi, menyertakan
              rahasia Anda secara terenkripsi, lalu mengunggahnya langsung ke cluster deployment awan PyReact.
              Proyek Anda akan aktif dengan SSL gratis dalam hitungan detik.
            </p>
          </article>
        )}
      </main>
    </div>
  );
}
