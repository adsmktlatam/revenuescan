import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Cpu } from "lucide-react";

const nav = [
  { to: "/", label: "Shadow Scan" },
  { to: "/radar", label: "Radar" },
  { to: "/ledger", label: "Decision Ledger" },
  { to: "/handoff", label: "Paredes Celulares" },
] as const;

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
      <g stroke="var(--primary)" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <path d="M16 16 L6 7 M16 16 L27 8 M16 16 L7 26 M16 16 L26 25 M6 7 L4 15 M27 8 L29 16" opacity=".7" />
      </g>
      <circle cx="16" cy="16" r="4" fill="var(--primary)" />
      {[[6,7],[27,8],[7,26],[26,25]].map(([x,y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="var(--accent)" />)}
    </svg>
  );
}

const engines = [
  { id: "auto", label: "Orquestación auto", desc: "Mycelium elige el mejor modelo por tarea" },
  { id: "claude", label: "Claude", desc: "Análisis profundo y razonamiento sobre evidencia" },
  { id: "openai", label: "OpenAI", desc: "Redacción rápida de correos y resúmenes" },
  { id: "gemini", label: "Gemini", desc: "Contexto largo: contratos y documentos" },
];

export function EngineBadge() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState("auto");
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
        <Cpu className="size-3.5 text-primary" />
        <span className="font-mono">{engines.find((e) => e.id === sel)?.label}</span>
        <span className="size-1.5 rounded-full bg-primary animate-node" />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-border bg-popover p-2 shadow-2xl">
          <p className="px-2 pb-2 pt-1 text-[11px] uppercase tracking-wider text-muted-foreground">Motor de IA agnóstico</p>
          {engines.map((e) => (
            <button key={e.id} onClick={() => { setSel(e.id); setOpen(false); }} className={`block w-full rounded-lg px-2 py-2 text-left hover:bg-muted ${sel === e.id ? "bg-muted" : ""}`}>
              <div className="text-sm">{e.label}</div>
              <div className="text-xs text-muted-foreground">{e.desc}</div>
            </button>
          ))}
          <p className="px-2 pt-2 text-[11px] text-muted-foreground">Tus datos viven en Mycelium, no en el proveedor. Cambia de modelo sin migrar nada.</p>
        </div>
      )}
    </div>
  );
}

export function ModelTag({ model, task }: { model: string; task: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
      <span className="size-1.5 rounded-full bg-accent" />{model} · {task}
    </span>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight"><Logo />Mycelium<span className="text-xs font-normal text-muted-foreground">RevOps</span></Link>
          <nav className="hidden flex-1 items-center gap-1 md:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground" activeProps={{ className: "bg-muted text-foreground" }}>{n.label}</Link>
            ))}
          </nav>
          <div className="ml-auto"><EngineBadge /></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden">
          {nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="shrink-0 rounded-md px-3 py-1 text-xs text-muted-foreground" activeProps={{ className: "bg-muted text-foreground" }}>{n.label}</Link>)}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}

export function PageHead({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="mb-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{sub}</p>
    </div>
  );
}

export const card = "rounded-xl border border-border bg-card";
