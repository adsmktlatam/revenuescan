import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, RotateCcw, Sparkle } from "lucide-react";
import { AppShell, ModelTag, card } from "@/components/AppShell";
import { scanScenarios, type ScanScenario } from "@/lib/seed";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shadow Scan — Mycelium" },
      { name: "description", content: "Onboarding sin formularios: Mycelium cruza tus fuentes y detecta riesgos en ventas, renovaciones, margen, delivery y contratos." },
      { property: "og:title", content: "Shadow Scan — Mycelium" },
      { property: "og:description", content: "Onboarding sin formularios que detecta puntos ciegos comerciales al instante." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});

const roles = ["Head of Sales", "RevOps Lead", "Account Executive", "CFO / Finanzas", "Customer Success / RevOps", "Operaciones / Delivery", "Legal / Compliance"];
const pains = scanScenarios.map((scenario) => scenario.pain);

function Onboarding() {
  const [step, setStep] = useState<"chat" | "scan" | "aha">("chat");
  const [role, setRole] = useState<string | null>(null);
  const [pain, setPain] = useState<string | null>(null);
  const scenario = scanScenarios.find((item) => item.pain === pain) ?? scanScenarios[0];
  const reset = () => { setRole(null); setPain(null); setStep("chat"); };
  const pickScenario = (id: string) => {
    const next = scanScenarios.find((item) => item.id === id);
    if (!next) return;
    setPain(next.pain);
    setRole(next.role);
    if (step === "chat") setStep("scan");
  };

  return (
    <AppShell>
      <div className="mb-8 max-w-2xl">
        <label id="scenario-label" className="mb-2 block text-xs font-medium text-muted-foreground">Selector rápido de escenario</label>
        <Select value={pain ? scenario.id : ""} onValueChange={pickScenario}>
          <SelectTrigger aria-labelledby="scenario-label" className="h-auto min-h-10 whitespace-normal [&>span]:line-clamp-none [&>span]:text-left">
            <SelectValue placeholder="Elegir escenario" />
          </SelectTrigger>
          <SelectContent>
            {scanScenarios.map((item, i) => <SelectItem key={item.id} value={item.id} className="max-w-[calc(100vw-3rem)] whitespace-normal">{i + 1}. {item.pain}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      {step === "chat" && (
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Zero-Form Shadow Scan</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Comienza con tu <span className="text-bio">segundo cerebro</span></h1>
          <p className="mt-2 text-muted-foreground">Sin formularios. Dos preguntas y Mycelium mapea dónde vive la información de tu equipo.</p>
          <div className="mt-8 space-y-4">
            <Bot text="Hola, soy Mycelium. ¿Cuál es tu rol?" />
            <Choices items={roles} value={role} onPick={setRole} />
            {role && <User text={role} onChange={() => { setRole(null); setPain(null); }} />}
            {role && <Bot text={`Perfecto. Como ${role}, ¿qué te quita más tiempo hoy?`} />}
            {role && <Choices items={pains} value={pain} onPick={setPain} />}
            {pain && <User text={pain} onChange={() => setPain(null)} />}
            {pain && (
              <div className="flex items-center justify-between gap-4 pt-2">
                <ModelTag model="Claude" task="entrevista" />
                <Button onClick={() => setStep("scan")} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground glow-border">
                  Conectar mis fuentes <ArrowRight className="size-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
      {step === "scan" && <Scan key={scenario.id} scenario={scenario} onDone={() => setStep("aha")} />}
      {step === "aha" && <Aha role={role ?? scenario.role} scenario={scenario} onReset={reset} onChangePain={() => { setPain(null); setStep("chat"); }} />}
    </AppShell>
  );
}

function Bot({ text }: { text: string }) {
  return (
    <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-1">
      <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><Sparkle className="size-3.5" /></div>
      <p className="pt-1">{text}</p>
    </div>
  );
}
function User({ text, onChange }: { text: string; onChange: () => void }) {
  return (
    <div className="flex items-center justify-end gap-2 animate-in fade-in">
      <Button variant="link" size="sm" onClick={onChange} className="text-xs text-muted-foreground underline-offset-2 hover:text-primary hover:underline">Cambiar</Button>
      <p className="rounded-2xl rounded-br-sm bg-secondary px-4 py-2 text-sm">{text}</p>
    </div>
  );
}
function Choices({ items, value, onPick }: { items: string[]; value: string | null; onPick: (v: string) => void }) {
  if (value) return null;
  return (
    <div className="flex flex-wrap gap-2 pl-10">
      {items.map((i) => (
        <Button variant="outline" key={i} onClick={() => onPick(i)} className="h-auto whitespace-normal rounded-lg border border-border px-3 py-1.5 text-left text-sm text-muted-foreground transition hover:border-primary/50 hover:text-foreground">{i}</Button>
      ))}
    </div>
  );
}

const extra = [[35, 40], [62, 35], [50, 66], [30, 58], [70, 60], [45, 25], [58, 80]] as const;

function Scan({ scenario, onDone }: { scenario: ScanScenario; onDone: () => void }) {
  const sources = scenario.sources;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= sources.length + 2) return;
    const t = setTimeout(() => setN(n + 1), 900);
    return () => clearTimeout(t);
  }, [n]);
  const done = n >= sources.length + 2;
  return (
    <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" preserveAspectRatio="none">
          {sources.map((s, i) => i < n && (
            <g key={s.id}>
              <line x1="50" y1="50" x2={s.x} y2={s.y} stroke="var(--primary)" strokeWidth=".35" strokeDasharray="80" strokeDashoffset="80" className="animate-dash" />
              {extra.slice(0, i + 3).map(([x, y], k) => (
                <line key={k} x1={s.x} y1={s.y} x2={x} y2={y} stroke="var(--accent)" strokeOpacity=".35" strokeWidth=".2" strokeDasharray="80" strokeDashoffset="80" className="animate-dash" />
              ))}
            </g>
          ))}
          {n > sources.length && extra.map(([x, y], k) => <line key={k} x1="50" y1="50" x2={x} y2={y} stroke="var(--primary)" strokeOpacity=".5" strokeWidth=".2" strokeDasharray="80" strokeDashoffset="80" className="animate-dash" />)}
          {extra.map(([x, y], k) => <circle key={k} cx={x} cy={y} r=".9" fill="var(--accent)" className="animate-node" style={{ animationDelay: `${k * .3}s` }} opacity={n > 1 ? 1 : 0} />)}
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary/15 glow-border">
          <span className="size-5 rounded-full bg-primary animate-node" />
        </div>
        {sources.map((s, i) => (
          <div key={s.id} className={`absolute -translate-x-1/2 -translate-y-1/2 w-[45%] max-w-44 rounded-lg border px-2 py-1.5 text-center text-xs transition-all duration-500 ${i < n ? "border-primary/50 bg-card text-foreground glow-border" : "border-border bg-card/60 text-muted-foreground"}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            {s.label}
          </div>
        ))}
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Ingesta en curso</p>
        <h2 className="mt-2 text-2xl font-semibold">Tejiendo tu red de conocimiento</h2>
        <ul className="mt-6 space-y-3">
          {sources.map((s, i) => (
            <li key={s.id} className="flex items-center gap-3">
              <span className={`grid size-6 place-items-center rounded-full border ${i < n ? "border-primary bg-primary/15 text-primary" : "border-border"}`}>{i < n && <Check className="size-3.5" />}</span>
              <div><div className="text-sm">{s.label}</div><div className="font-mono text-xs text-muted-foreground">{i < n ? s.items : "esperando…"}</div></div>
            </li>
          ))}
          <li className="flex items-center gap-3">
            <span className={`grid size-6 place-items-center rounded-full border ${n > sources.length ? "border-accent bg-accent/15 text-accent" : "border-border"}`}>{n > sources.length && <Check className="size-3.5" />}</span>
            <div><div className="text-sm">Cruce de entidades</div><div className="font-mono text-xs text-muted-foreground">{n > sources.length ? scenario.relations : "…"}</div></div>
          </li>
        </ul>
        <p className="mt-6 text-xs text-muted-foreground">Datos de demostración precargados · no se requieren credenciales.</p>
        <Button disabled={!done} onClick={onDone} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-40">
          Ver mi diagnóstico <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

function Aha({ role, scenario, onReset, onChangePain }: { role: string; scenario: ScanScenario; onReset: () => void; onChangePain: () => void }) {
  const tone = { warning: "text-warning", destructive: "text-destructive", accent: "text-accent" } as const;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Diagnóstico inicial · {role}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={onChangePain} className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">Cambiar escenario / dolor</Button>
          <Button variant="outline" size="sm" onClick={onReset} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"><RotateCcw className="size-3.5" />Reiniciar demo</Button>
        </div>
      </div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl"><span className="text-bio">{scenario.risk}</span></h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{scenario.pain} · Esto es lo que tu equipo no está viendo hoy.</p>
      <section className="mt-8 border-y border-border py-6">
        <div className="flex items-center justify-between"><span className="text-sm font-medium">¡Aha! Puntos ciegos detectados</span><ModelTag model="Claude" task="análisis" /></div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {scenario.blindSpots.map((b) => (
            <div key={b.kind} className="rounded-lg border border-border bg-surface p-5">
              <div className={`text-4xl font-semibold ${tone[b.tone]}`}>{b.value}</div>
              <div className="mt-2 font-medium">{b.kind}</div>
              <div className="mt-1 text-sm text-muted-foreground">{b.detail}</div>
            </div>
          ))}
        </div>
      </section>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { to: "/radar" as const, t: "Reactivar deals fríos", d: "Lista priorizada + follow-up en 1 clic" },
          { to: "/ledger" as const, t: "Auditar el descuento a Globex", d: "Quién lo aprobó y bajo qué condición" },
          { to: "/handoff" as const, t: "Pasar Globex a Operaciones", d: "Cada área ve solo lo que necesita" },
        ].map((c) => (
          <Link key={c.to} to={c.to} className={`${card} group p-5 transition hover:border-primary/40`}>
            <div className="flex items-center justify-between font-medium">{c.t}<ArrowRight className="size-4 text-primary transition group-hover:translate-x-1" /></div>
            <div className="mt-1 text-sm text-muted-foreground">{c.d}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
