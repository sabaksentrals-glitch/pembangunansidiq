import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ClipboardCheck, Mic, Play, Send, Trash2, Users } from "lucide-react";
import { answerQuestion } from "@/lib/eproyek/chat";
import { doneProjects, runningProjects, spendOf, verifyCount } from "@/lib/eproyek/calc";
import { fmtClock, fmtDate } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import { DataTable, Logo, Money, SearchBox, useGo, useTitle, type Col } from "./ui";
import type { Project } from "@/lib/eproyek/types";

export function LoginPage() {
  useTitle("Sign In | eProyek");
  const login = useEproyek((s) => s.login);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  return (
    <div className="login-page">
      <form
        className="login-card"
        onSubmit={(e) => {
          e.preventDefault();
          if (!login(username, password)) setErr("Username atau password salah.");
        }}
      >
        <div className="login-deco" aria-hidden>
          <span className="sq a" />
          <span className="sq b" />
          <span className="sq c" />
          <span className="sq d" />
          <span className="sq e" />
          <span className="sq f" />
        </div>
        <div className="login-logo">
          <Logo badge />
        </div>
        <p className="login-copy">
          Let's get you signed in. Masukkan
          <br />
          username dan password Anda untuk
          <br />
          melanjutkan.
        </p>
        <label className="field">
          <span>
            Username <span className="req">*</span>
          </span>
          <input className="control" autoFocus value={username} placeholder="Enter Username" onChange={(e) => setUsername(e.target.value)} />
        </label>
        <div className="login-gap" />
        <label className="field">
          <span>
            Password <span className="req">*</span>
          </span>
          <input className="control" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {err ? <div className="err" style={{ marginTop: 8 }}>{err}</div> : null}
        <button className="btn btn-indigo btn-block" type="submit">
          Login
        </button>
      </form>
      <footer className="footer">© 2026 WSCreator. All right reserved</footer>
    </div>
  );
}

export function DashboardPage() {
  useTitle("Dashboard | eProyek");
  const go = useGo();
  const data = useEproyek();
  const v = verifyCount(data);
  const running = runningProjects(data);
  const done = doneProjects(data);
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const cols = (withEnd = true): Col<Project>[] => [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "name", header: "NAMA PROYEK", sort: (r) => r.name, render: (r) => r.name },
    { key: "budget", header: "BUDGET", align: "right", sort: (r) => r.budget, render: (r) => <Money value={r.budget} /> },
    {
      key: "end",
      header: "TANGGAL SELESAI",
      sort: (r) => (withEnd ? r.doneDate || r.estDate : r.estDate),
      render: (r) => fmtDate(withEnd && r.status === "done" ? r.doneDate : r.estDate),
    },
    {
      key: "act",
      header: "#",
      align: "center",
      render: (r) => (
        <button className="icon-btn blue" type="button" aria-label="Detail" onClick={() => go(`/project-details&id=${r.id}`)}>
          <Users size={14} />
        </button>
      ),
    },
  ];
  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Dashboard</h1>
      </div>
      <div className="stat-grid">
        <button className="stat-card" type="button" onClick={() => go("/verification")}>
          <span className="stat-ico purple"><ClipboardCheck size={20} /></span>
          <span className="stat-copy">
            <div className="stat-num">{v.total}</div>
            <div className="stat-label">Verifikasi Hapus</div>
          </span>
        </button>
        <button className="stat-card" type="button" onClick={() => go("/project-running")}>
          <span className="stat-ico green"><CheckCircle2 size={20} /></span>
          <span className="stat-copy">
            <div className="stat-num">{running.length}</div>
            <div className="stat-label">Project Berjalan</div>
          </span>
        </button>
        <button className="stat-card" type="button" onClick={() => go("/project-success")}>
          <span className="stat-ico blue"><Users size={20} /></span>
          <span className="stat-copy">
            <div className="stat-num">{done.length}</div>
            <div className="stat-label">Project Selesai</div>
          </span>
        </button>
      </div>
      <div className="dash-grid">
        <section className="panel">
          <div className="panel-h">Project Berjalan</div>
          <DataTable
            rows={running.filter((p) => p.name.toLowerCase().includes(q1.toLowerCase()))}
            columns={cols(false)}
            pageSizes={[10, 25, 50, 100]}
            defaultPageSize={10}
            footer="en"
            empty="No data available in table"
            resetKey={q1}
            sizePlace="top"
            entriesLabel="entries per page"
            topRight={<SearchBox value={q1} onChange={setQ1} placeholder="Search:" />}
          />
        </section>
        <section className="panel">
          <div className="panel-h">Proyek Selesai</div>
          <DataTable
            rows={done.filter((p) => p.name.toLowerCase().includes(q2.toLowerCase()))}
            columns={cols(true)}
            pageSizes={[10, 25, 50, 100]}
            defaultPageSize={10}
            footer="en"
            empty="No data available in table"
            resetKey={q2}
            sizePlace="top"
            entriesLabel="entries per page"
            topRight={<SearchBox value={q2} onChange={setQ2} placeholder="Search:" />}
          />
        </section>
      </div>
      <span style={{ display: "none" }}>{spendOf(data, running[0]?.id || "").total}</span>
    </div>
  );
}

export function ChatPage() {
  useTitle("Chat AI | eProyek");
  const data = useEproyek();
  const push = useEproyek((s) => s.pushChat);
  const clear = useEproyek((s) => s.clearChat);
  const toast = useUi((s) => s.toast);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [data.chats, typing]);

  function send(message: string) {
    const q = message.trim();
    if (!q) return;
    setText("");
    setTyping(true);
    const reply = answerQuestion(useEproyek.getState(), q);
    window.setTimeout(() => {
      push(q, reply);
      setTyping(false);
    }, 280);
  }

  function play(t: string) {
    const synth = window.speechSynthesis;
    if (!synth) {
      toast("Suara tidak tersedia di browser ini");
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "id-ID";
    synth.speak(u);
  }

  function mic() {
    const Ctor = (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }).SpeechRecognition
      || (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition;
    if (!Ctor) {
      toast("Mikrofon tidak tersedia di browser ini");
      return;
    }
    const rec = new Ctor();
    rec.lang = "id-ID";
    rec.onresult = (ev) => {
      const said = ev.results[0]?.[0]?.transcript || "";
      setText(said);
    };
    try {
      rec.start();
    } catch {
      toast("Mikrofon sedang dipakai");
    }
  }

  return (
    <section className="panel chat-card">
      <div className="panel-h">
        <div>
          <div>AI Assistant</div>
          <div className="status-live">Local AI Connected</div>
        </div>
        <button className="icon-btn red" type="button" aria-label="Hapus riwayat" onClick={() => clear()}>
          <Trash2 size={14} />
        </button>
      </div>
      <div className="chat-log">
        {data.chats.length === 0 ? <div className="empty">Tanyakan data proyek, dompet, gaji, atau pembelian.</div> : null}
        {data.chats.map((m) => (
          <div key={m.id} className={`bubble ${m.role}`}>
            <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
            <div className="bubble-tools">
              <button type="button" onClick={() => play(m.text)}>
                <Play size={12} /> Play
              </button>
              <span>{fmtClock(new Date(m.time))}</span>
            </div>
          </div>
        ))}
        {typing ? <div className="bubble ai">Menyusun jawaban...</div> : null}
        <div ref={end} />
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send(text);
        }}
      >
        <input className="control" placeholder="Enter message..." value={text} onChange={(e) => setText(e.target.value)} />
        <button className="icon-plain" type="button" aria-label="Mikrofon" onClick={mic}>
          <Mic size={18} />
        </button>
        <button className="btn btn-indigo" type="submit">
          <Send size={14} /> Send
        </button>
      </form>
    </section>
  );
}

interface Rec {
  lang: string;
  start: () => void;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
}
