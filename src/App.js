import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   PASTE THIS ENTIRE FILE INTO YOUR src/App.js
   Then install the Google Font by adding this to your
   public/index.html <head>:

   <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet"/>
───────────────────────────────────────────────────────────── */

// ─── CURRICULUM DATA ────────────────────────────────────────
const CURRICULUM = {
  1: {
    label: "Year 1",
    emoji: "🌱",
    subjects: [
      { id: "y1-math", name: "Mathematics", icon: "📐" },
      { id: "y1-phys", name: "Physics", icon: "⚛️" },
      { id: "y1-prog", name: "Fundamentals of Programming with C", icon: "💻" },
      { id: "y1-net",  name: "Fundamentals of Networking", icon: "🌐" },
      { id: "y1-web",  name: "Web Development with JavaScript", icon: "🕸️" },
      { id: "y1-php",  name: "PHP", icon: "🐘" },
      { id: "y1-db",   name: "Basics of Database", icon: "🗄️" },
      { id: "y1-eng",  name: "English", icon: "📝" },
      { id: "y1-emb",  name: "Embedded Systems (Hardware)", icon: "🔌" },
      { id: "y1-html", name: "Web User Interface with HTML and CSS", icon: "🎨" },
      { id: "y1-gui",  name: "GUI with Figma, Photoshop & Adobe Suite", icon: "🖌️" },
    ],
  },
  2: {
    label: "Year 2",
    emoji: "🌿",
    subjects: [
      { id: "y2-math", name: "Mathematics", icon: "📐" },
      { id: "y2-phys", name: "Physics", icon: "⚛️" },
      { id: "y2-ds",   name: "Data Structures with C++", icon: "🌳" },
      { id: "y2-net",  name: "Advanced Networking", icon: "🌐" },
      { id: "y2-java", name: "OOP and Web Development with Java", icon: "☕" },
      { id: "y2-se",   name: "Software Engineering", icon: "⚙️" },
      { id: "y2-db",   name: "Advanced Database", icon: "🗄️" },
      { id: "y2-eng",  name: "English", icon: "📝" },
      { id: "y2-emb",  name: "Embedded Systems (Integrate HW with SW)", icon: "🔌" },
      { id: "y2-web3", name: "Web 3 with Solidity", icon: "⛓️" },
      { id: "y2-3d",   name: "3D Modelling with Blender", icon: "🧊" },
    ],
  },
  3: {
    label: "Year 3",
    emoji: "🌳",
    subjects: [
      { id: "y3-math",  name: "Mathematics", icon: "📐" },
      { id: "y3-phys",  name: "Physics", icon: "⚛️" },
      { id: "y3-ml",    name: "Machine Learning with Python", icon: "🤖" },
      { id: "y3-cyber", name: "Cybersecurity", icon: "🔒" },
      { id: "y3-mob",   name: "Mobile Apps Development with React Native", icon: "📱" },
      { id: "y3-pm",    name: "Information Technology with Project Management", icon: "📊" },
      { id: "y3-devops",name: "DevOps", icon: "🚀" },
      { id: "y3-eng",   name: "English", icon: "📝" },
      { id: "y3-robot", name: "Intelligent Robotics & Embedded Systems", icon: "🦾" },
    ],
  },
};

// ─── MOCK USERS ─────────────────────────────────────────────
const USERS = {
  admin:   { pass: "admin123",   role: "admin",   name: "Admin" },
  student: { pass: "student123", role: "student", name: "Student" },
};

// ─── HELPERS ────────────────────────────────────────────────
function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1048576).toFixed(1) + " MB";
}
function getFileIcon(name) {
  const ext = (name.split(".").pop() || "").toLowerCase();
  return { pdf:"📕", doc:"📘", docx:"📘", pptx:"📙", ppt:"📙", txt:"📄", jpg:"🖼️", png:"🖼️" }[ext] || "📄";
}

// ─── CSS-IN-JS STYLES ───────────────────────────────────────
const getStyles = (dark) => `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        ${dark ? "#060d1f"   : "#f0f4ff"};
    --surface:   ${dark ? "#0d1a35"   : "#ffffff"};
    --surface2:  ${dark ? "#122045"   : "#e8edf8"};
    --border:    ${dark ? "#1e3060"   : "#ccd6f0"};
    --accent:    ${dark ? "#4a8fff"   : "#0a2d6e"};
    --accent2:   ${dark ? "#2d6bda"   : "#1a4da8"};
    --glow:      ${dark ? "#4a8fff22" : "#0a2d6e18"};
    --text:      ${dark ? "#e8f0ff"   : "#0d1b3e"};
    --text2:     ${dark ? "#8ba4d4"   : "#4a5a80"};
    --text3:     ${dark ? "#4a6090"   : "#8a9ab8"};
    --danger:    #c0392b;
    --success:   #16a34a;
    --shadow:    ${dark ? "0 4px 32px #00000060" : "0 4px 24px #0a2d6e18"};
    --radius:    14px;
    --tr:        0.22s cubic-bezier(.4,0,.2,1);
  }

  body, #root {
    font-family: 'Sora', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    transition: background var(--tr), color var(--tr);
  }

  /* grid bg */
  body::before {
    content:''; position:fixed; inset:0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 40px 40px;
    opacity: 0.22; pointer-events:none; z-index:0;
  }

  .z1 { position:relative; z-index:1; }

  /* card */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    transition: background var(--tr), border var(--tr);
  }

  /* btn */
  .btn {
    display:inline-flex; align-items:center; gap:8px;
    padding:10px 20px; border-radius:10px; border:none;
    cursor:pointer; font-family:'Sora',sans-serif;
    font-size:14px; font-weight:600;
    transition: all var(--tr); white-space:nowrap;
  }
  .btn-primary { background:var(--accent); color:#fff; }
  .btn-primary:hover { background:var(--accent2); transform:translateY(-1px); box-shadow:0 6px 20px var(--glow); }
  .btn-primary:disabled { opacity:.5; cursor:not-allowed; transform:none; }
  .btn-ghost { background:var(--surface2); color:var(--text); border:1px solid var(--border); }
  .btn-ghost:hover { background:var(--glow); border-color:var(--accent); color:var(--accent); }
  .btn-danger { background:var(--danger); color:#fff; }
  .btn-danger:hover { opacity:.85; }
  .btn-sm { padding:6px 14px; font-size:12px; border-radius:8px; }

  /* input */
  .input {
    width:100%; padding:12px 16px; border-radius:10px;
    border:1.5px solid var(--border); background:var(--surface2);
    color:var(--text); font-family:'Sora',sans-serif; font-size:14px;
    outline:none; transition: border var(--tr), box-shadow var(--tr);
  }
  .input:focus { border-color:var(--accent); box-shadow:0 0 0 3px var(--glow); }

  /* badge */
  .badge { display:inline-flex; align-items:center; padding:3px 10px; border-radius:99px; font-size:11px; font-weight:600; letter-spacing:.03em; }
  .badge-blue  { background:var(--glow); color:var(--accent); border:1px solid #4a8fff40; }
  .badge-gold  { background:#f59e0b20; color:#f59e0b;  border:1px solid #f59e0b40; }

  /* login */
  .login-page { min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; animation:fadeUp .5s ease; }
  .login-box  { width:100%; max-width:420px; padding:48px 40px; border-radius:20px; }
  .logo-mark  { width:56px; height:56px; background:var(--accent); border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:24px; box-shadow:0 8px 24px var(--glow); }
  .login-title{ font-size:28px; font-weight:800; margin-bottom:4px; }
  .login-sub  { color:var(--text2); font-size:14px; margin-bottom:32px; }
  .role-tabs  { display:flex; gap:8px; margin-bottom:24px; background:var(--surface2); padding:4px; border-radius:10px; border:1px solid var(--border); }
  .role-tab   { flex:1; text-align:center; padding:8px 0; border-radius:7px; cursor:pointer; font-size:13px; font-weight:600; color:var(--text2); transition:all var(--tr); border:none; background:transparent; font-family:'Sora',sans-serif; }
  .role-tab.active { background:var(--accent); color:#fff; box-shadow:0 2px 8px var(--glow); }
  .form-label { font-size:12px; font-weight:600; color:var(--text2); margin-bottom:6px; display:block; letter-spacing:.04em; text-transform:uppercase; }
  .form-group { margin-bottom:18px; }
  .login-btn  { width:100%; padding:13px; font-size:15px; border-radius:12px; margin-top:4px; justify-content:center; }
  .login-hint { margin-top:16px; font-size:12px; color:var(--text3); text-align:center; }
  .error-msg  { background:#c0392b18; color:var(--danger); border:1px solid #c0392b30; border-radius:8px; padding:10px 14px; font-size:13px; margin-bottom:16px; }

  /* topbar */
  .topbar { height:60px; display:flex; align-items:center; justify-content:space-between; padding:0 24px; background:var(--surface); border-bottom:1px solid var(--border); position:sticky; top:0; z-index:100; }
  .topbar-brand { font-size:16px; font-weight:800; display:flex; align-items:center; gap:10px; }
  .brand-dot { width:8px; height:8px; border-radius:50%; background:var(--accent); }
  .topbar-right { display:flex; align-items:center; gap:12px; }
  .user-chip { display:flex; align-items:center; gap:8px; padding:6px 12px; background:var(--surface2); border-radius:99px; font-size:13px; font-weight:600; border:1px solid var(--border); }
  .avatar { width:28px; height:28px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; color:#fff; }

  /* theme toggle */
  .theme-toggle { width:48px; height:26px; background:var(--surface2); border-radius:99px; border:1.5px solid var(--border); cursor:pointer; position:relative; transition:background var(--tr); flex-shrink:0; padding:0; }
  .toggle-knob  { position:absolute; top:3px; left:${dark ? "23px" : "3px"}; width:18px; height:18px; border-radius:50%; background:var(--accent); transition:left var(--tr); }

  /* main */
  .main-content { flex:1; padding:32px 24px; max-width:1100px; margin:0 auto; width:100%; }

  /* year nav */
  .year-nav { display:flex; gap:8px; margin-bottom:28px; flex-wrap:wrap; }
  .year-btn  { padding:10px 22px; border-radius:10px; border:1.5px solid var(--border); background:var(--surface); color:var(--text2); cursor:pointer; font-family:'Sora',sans-serif; font-size:13px; font-weight:700; transition:all var(--tr); }
  .year-btn:hover  { border-color:var(--accent); color:var(--accent); }
  .year-btn.active { background:var(--accent); color:#fff; border-color:var(--accent); box-shadow:0 4px 16px var(--glow); }

  /* subjects */
  .subjects-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:14px; }
  .subject-card { padding:22px 20px; border-radius:var(--radius); cursor:pointer; transition:all var(--tr); position:relative; overflow:hidden; }
  .subject-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:var(--accent); opacity:0; transition:opacity var(--tr); }
  .subject-card:hover { transform:translateY(-3px); box-shadow:0 8px 30px var(--glow); border-color:var(--accent); }
  .subject-card:hover::before { opacity:1; }
  .subject-icon  { font-size:28px; margin-bottom:12px; }
  .subject-name  { font-size:15px; font-weight:700; margin-bottom:4px; }
  .subject-count { font-size:12px; color:var(--text2); }

  /* modal */
  .modal-overlay { position:fixed; inset:0; background:#00000080; backdrop-filter:blur(4px); z-index:1000; display:flex; align-items:center; justify-content:center; padding:24px; animation:fadeIn .2s ease; }
  .modal         { width:100%; max-width:580px; max-height:82vh; border-radius:20px; overflow:hidden; display:flex; flex-direction:column; animation:slideUp .25s cubic-bezier(.4,0,.2,1); }
  .modal-header  { padding:24px 28px 20px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; flex-shrink:0; }
  .modal-title   { font-size:18px; font-weight:800; }
  .modal-body    { padding:24px 28px; overflow-y:auto; flex:1; }
  .modal-close   { width:32px; height:32px; border-radius:8px; background:var(--surface2); border:1px solid var(--border); cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center; transition:all var(--tr); color:var(--text); }
  .modal-close:hover { background:var(--danger); color:#fff; border-color:var(--danger); }

  /* upload */
  .upload-zone { border:2px dashed var(--border); border-radius:var(--radius); padding:36px 24px; text-align:center; cursor:pointer; transition:all var(--tr); margin-bottom:16px; background:var(--surface2); }
  .upload-zone:hover, .upload-zone.dragover { border-color:var(--accent); background:var(--glow); }
  .upload-zone-icon { font-size:36px; margin-bottom:12px; }
  .upload-zone-text { font-size:14px; font-weight:600; color:var(--text2); }
  .upload-zone-sub  { font-size:12px; color:var(--text3); margin-top:4px; }
  .selected-file    { background:var(--surface2); border:1px solid var(--border); border-radius:10px; padding:12px 16px; display:flex; align-items:center; gap:10px; font-size:13px; margin-bottom:16px; }

  /* papers */
  .paper-item       { display:flex; align-items:center; gap:14px; padding:14px 16px; border-radius:10px; border:1px solid var(--border); margin-bottom:10px; transition:all var(--tr); background:var(--surface2); }
  .paper-item:hover { border-color:var(--accent); background:var(--glow); }
  .paper-icon  { font-size:22px; flex-shrink:0; }
  .paper-info  { flex:1; min-width:0; }
  .paper-name  { font-size:13px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .paper-meta  { font-size:11px; color:var(--text2); margin-top:2px; font-family:'JetBrains Mono',monospace; }
  .paper-actions { display:flex; gap:6px; flex-shrink:0; }

  /* empty */
  .empty-state { text-align:center; padding:40px 20px; color:var(--text2); }
  .empty-icon  { font-size:48px; margin-bottom:12px; }
  .empty-title { font-weight:700; font-size:16px; margin-bottom:4px; color:var(--text); }
  .empty-sub   { font-size:13px; }

  /* toast */
  .toast-container { position:fixed; bottom:24px; right:24px; z-index:9999; display:flex; flex-direction:column; gap:8px; }
  .toast         { padding:12px 18px; border-radius:10px; background:var(--surface); border:1px solid var(--border); box-shadow:var(--shadow); font-size:13px; font-weight:600; display:flex; align-items:center; gap:10px; animation:slideLeft .3s ease; max-width:300px; }
  .toast.success { border-color:#16a34a40; background:#16a34a10; }
  .toast.error   { border-color:#c0392b40; background:#c0392b10; }

  .divider { border:none; border-top:1px solid var(--border); margin:16px 0; }
  .section-label { font-size:12px; font-weight:700; color:var(--text2); text-transform:uppercase; letter-spacing:.06em; margin-bottom:12px; }

  .spinner { width:16px; height:16px; border:2px solid #fff4; border-top-color:#fff; border-radius:50%; animation:spin .7s linear infinite; }

  @keyframes fadeIn  { from{opacity:0}          to{opacity:1} }
  @keyframes fadeUp  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
  @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:none} }
  @keyframes slideLeft{ from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:none} }
  @keyframes spin    { to{transform:rotate(360deg)} }
`;

// ─── TOAST HOOK ─────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const show = (msg, type = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };
  return { toasts, show };
}

// ─── MAIN APP ────────────────────────────────────────────────
export default function App() {
  const [dark, setDark]           = useState(false);
  const [user, setUser]           = useState(null);
  const [currentRole, setRole]    = useState("student");
  const [year, setYear]           = useState(1);
  const [papers, setPapers]       = useState({});  // { subjectId: [paper,...] }
  const [activeSubject, setActive]= useState(null);
  const { toasts, show }          = useToast();

  // Inject styles
  useEffect(() => {
    let el = document.getElementById("pp-styles");
    if (!el) { el = document.createElement("style"); el.id = "pp-styles"; document.head.appendChild(el); }
    el.textContent = getStyles(dark);
  }, [dark]);

  const addPaper = (subjectId, paper) =>
    setPapers((prev) => ({ ...prev, [subjectId]: [paper, ...(prev[subjectId] || [])] }));
  const deletePaper = (subjectId, idx) =>
    setPapers((prev) => { const arr = [...(prev[subjectId] || [])]; arr.splice(idx, 1); return { ...prev, [subjectId]: arr }; });

  const subjectPapers = (id) => papers[id] || [];

  if (!user) {
    return (
      <>
        <LoginPage
          currentRole={currentRole}
          setRole={setRole}
          onLogin={(u) => setUser(u)}
          dark={dark}
          toggleDark={() => setDark((d) => !d)}
        />
        <ToastList toasts={toasts} />
      </>
    );
  }

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }} className="z1">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-brand">
            <span>📚</span>
            <span>PastPapers Portal</span>
            <div className="brand-dot" />
          </div>
          <div className="topbar-right">
            <button className="theme-toggle" onClick={() => setDark((d) => !d)} title="Toggle theme">
              <div className="toggle-knob" />
            </button>
            <div className="user-chip">
              <div className="avatar">{user.name[0]}</div>
              <span>{user.name}</span>
              <span className={`badge ${user.role === "admin" ? "badge-gold" : "badge-blue"}`}>
                {user.role === "admin" ? "🛡️ Admin" : "🎓 Student"}
              </span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setUser(null)}>Sign Out</button>
          </div>
        </div>

        {/* MAIN */}
        <div className="main-content z1">
          {/* Year tabs */}
          <div className="year-nav">
            {Object.entries(CURRICULUM).map(([yr, data]) => (
              <button
                key={yr}
                className={`year-btn${Number(yr) === year ? " active" : ""}`}
                onClick={() => setYear(Number(yr))}
              >
                {data.emoji} {data.label}
              </button>
            ))}
          </div>

          {/* Section header */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>{CURRICULUM[year].label} Subjects</div>
            <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
              {CURRICULUM[year].subjects.length} subjects · Click a subject to view or upload past papers
            </div>
          </div>

          {/* Subjects grid */}
          <div className="subjects-grid">
            {CURRICULUM[year].subjects.map((sub) => {
              const count = subjectPapers(sub.id).length;
              return (
                <div key={sub.id} className="card subject-card" onClick={() => setActive(sub)}>
                  <div className="subject-icon">{sub.icon}</div>
                  <div className="subject-name">{sub.name}</div>
                  <div className="subject-count">{count} paper{count !== 1 ? "s" : ""} available</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SUBJECT MODAL */}
      {activeSubject && (
        <SubjectModal
          subject={activeSubject}
          year={year}
          papers={subjectPapers(activeSubject.id)}
          user={user}
          onClose={() => setActive(null)}
          onUpload={(paper) => { addPaper(activeSubject.id, paper); show("✅ Paper uploaded successfully!"); }}
          onDelete={(idx) => { deletePaper(activeSubject.id, idx); show("🗑️ Paper deleted"); }}
          onDownload={(p) => show("⬇️ Downloading " + p.name)}
        />
      )}

      <ToastList toasts={toasts} />
    </>
  );
}

// ─── LOGIN PAGE ──────────────────────────────────────────────
function LoginPage({ currentRole, setRole, onLogin, dark, toggleDark }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const doLogin = () => {
    setError("");
    const u = username.trim().toLowerCase();
    const found = USERS[u];
    if (!found || found.pass !== password) {
      setError("Invalid username or password. Try admin/admin123 or student/student123.");
      return;
    }
    if (found.role !== currentRole) {
      setError(`That account is a "${found.role}" account. Please select the correct role tab.`);
      return;
    }
    setLoading(true);
    setTimeout(() => { onLogin({ username: u, ...found }); setLoading(false); }, 700);
  };

  return (
    <div className="login-page z1">
      {/* Dark toggle top-right */}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 10 }}>
        <button className="theme-toggle" onClick={toggleDark} title="Toggle theme">
          <div className="toggle-knob" />
        </button>
      </div>

      <div className="card login-box">
        <div className="logo-mark">📚</div>
        <div className="login-title">PastPapers Portal</div>
        <div className="login-sub">Access past examination papers for your courses</div>

        {/* Role tabs */}
        <div className="role-tabs">
          <button className={`role-tab${currentRole === "student" ? " active" : ""}`} onClick={() => setRole("student")}>
            🎓 Student
          </button>
          <button className={`role-tab${currentRole === "admin" ? " active" : ""}`} onClick={() => setRole("admin")}>
            🛡️ Admin
          </button>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <div className="form-group">
          <label className="form-label">Username</label>
          <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="input" type="password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doLogin()}
            placeholder="••••••••"
          />
        </div>
        <button className="btn btn-primary login-btn" onClick={doLogin} disabled={loading}>
          {loading ? <><div className="spinner" /> Signing in…</> : "Sign In"}
        </button>
        <div className="login-hint">Demo — Admin: admin / admin123 · Student: student / student123</div>
      </div>
    </div>
  );
}

// ─── SUBJECT MODAL ───────────────────────────────────────────
function SubjectModal({ subject, year, papers, user, onClose, onUpload, onDelete, onDownload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading]       = useState(false);
  const [dragging, setDragging]         = useState(false);
  const fileRef = useRef();

  const handleFile = (f) => { if (f) setSelectedFile(f); };
  const clearFile  = () => setSelectedFile(null);

  const doUpload = () => {
    if (!selectedFile) return;
    setUploading(true);
    setTimeout(() => {
      const url = URL.createObjectURL(selectedFile);
      onUpload({
        id: Date.now(), name: selectedFile.name,
        uploader: user.name, role: user.role,
        date: new Date().toLocaleDateString(),
        size: formatSize(selectedFile.size), url,
      });
      setSelectedFile(null);
      setUploading(false);
    }, 900);
  };

  const doDownload = (p) => {
    const a = document.createElement("a");
    a.href = p.url; a.download = p.name; a.click();
    onDownload(p);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="card modal">
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title">{subject.icon} {subject.name}</div>
            <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 2 }}>
              {CURRICULUM[year].label} · {papers.length} paper{papers.length !== 1 ? "s" : ""}
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Upload */}
          <div className="section-label">📤 Upload Past Paper</div>
          {!selectedFile ? (
            <div
              className={`upload-zone${dragging ? " dragover" : ""}`}
              onClick={() => fileRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
            >
              <div className="upload-zone-icon">📄</div>
              <div className="upload-zone-text">Click to browse or drag & drop</div>
              <div className="upload-zone-sub">PDF, DOCX, PPTX — any file accepted</div>
            </div>
          ) : (
            <div className="selected-file">
              <span>📎</span>
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {selectedFile.name} ({formatSize(selectedFile.size)})
              </span>
              <button className="btn btn-ghost btn-sm" onClick={clearFile}>✕</button>
            </div>
          )}

          <input
            type="file" ref={fileRef} style={{ display: "none" }}
            onChange={(e) => handleFile(e.target.files[0])}
          />

          <button
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={doUpload}
            disabled={!selectedFile || uploading}
          >
            {uploading ? <><div className="spinner" /> Uploading…</> : "Upload Paper"}
          </button>

          <hr className="divider" />

          {/* Papers list */}
          <div className="section-label">📂 Available Papers</div>
          {papers.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🗂️</div>
              <div className="empty-title">No papers yet</div>
              <div className="empty-sub">Upload the first past paper for this subject</div>
            </div>
          ) : (
            papers.map((p, i) => (
              <div key={p.id} className="paper-item">
                <div className="paper-icon">{getFileIcon(p.name)}</div>
                <div className="paper-info">
                  <div className="paper-name">{p.name}</div>
                  <div className="paper-meta">{p.uploader} · {p.role} · {p.date} · {p.size}</div>
                </div>
                <div className="paper-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => doDownload(p)}>⬇️ Download</button>
                  {user.role === "admin" && (
                    <button className="btn btn-danger btn-sm" onClick={() => onDelete(i)}>🗑</button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── TOAST LIST ─────────────────────────────────────────────
function ToastList({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>
      ))}
    </div>
  );
}
