import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, CheckCircle2, CircleDashed, FileText, MessageSquare, Mail, Database } from "lucide-react";
import { AppShell, ModelTag, PageHead, card } from "@/components/AppShell";
import { ledgerConditions, ledgerEvents, ledgerQuestion, type Source } from "@/lib/seed";

export const Route = createFileRoute("/ledger")({
  head: () => ({
    meta: [
      { title: "Decision Ledger — Mycelium" },
      { name: "description", content: "Pregunta en lenguaje natural y obtén la trazabilidad completa de una decisión comercial, con evidencia citada." },
      { property: "og:title", content: "Decision Ledger — Mycelium" },
      { property: "og:description", content: "Trazabilidad de decisiones comerciales con evidencia citada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ledger,
});

const icon: Record<Source, typeof Mail> = { Gmail: Mail, Slack: MessageSquare, Drive: FileText, HubSpot: Database };
const suggestions = [ledgerQuestion, "¿Quién aprobó la última versión del contrato de Globex?", "¿Qué condiciones siguen pendientes en Globex?"];

function Ledger() {
  const [q, setQ] = useState(ledgerQuestion);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [open, setOpen] = useState<number | null>(1);
  const ask = (text?: string) => { if (text) setQ(text); setState("loading"); setTimeout(() => setState("done"), 1000); };
  const done = ledgerConditions.filter((c) => c.done).length;

  return (
    <AppShell>
      <PageHead kicker="Caso de uso 02" title="Decision Ledger" sub="Cada decisión comercial, con su porqué, quién la tomó y la evidencia original. Sin interrumpir a nadie." />
      <form onSubmit={(e) => { e.preventDefault(); ask(); }} className={`${card} flex items-center gap-3 p-2 pl-4 focus-within:border-primary/50`}>
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input aria-label="Pregunta" value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent py-2 outline-hidden" />
        <button className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Preguntar</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => <button key={s} onClick={() => ask(s)} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:text-foreground">{s}</button>)}
      </div>

      {state === "loading" && <p className="mt-10 animate-pulse font-mono text-sm text-primary">Cruzando Gmail, Slack, HubSpot y Drive…</p>}
      {state === "done" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className={`${card} p-5 glow-border`}>
              <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-wider text-muted-foreground">Respuesta</span><ModelTag model="Claude" task="razonamiento" /></div>
              <p className="mt-3 leading-relaxed">El 30% lo <b>aprobó Carlos Ibáñez (Finanzas) el 3 de octubre</b>, a cambio de que Globex <b>pague el año completo por adelantado</b>. La condición quedó firmada en la <b>cláusula 7.2</b> del contrato. <span className="text-warning">El pago anticipado aún no se ha recibido</span> y venció el 7 de noviembre.</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">4 fuentes · 4 evidencias citadas · confianza alta</p>
            </div>
            <h3 className="mb-4 mt-8 text-sm font-medium text-muted-foreground">Timeline de auditoría</h3>
            <ol className="relative space-y-4 border-l border-primary/30 pl-6">
              {ledgerEvents.map((e, i) => {
                const I = icon[e.source];
                const isOpen = open === i;
                return (
                  <li key={i} className="relative">
                    <span className={`absolute -left-[31px] top-4 grid size-3.5 place-items-center rounded-full border-2 ${isOpen ? "border-primary bg-primary" : "border-primary/60 bg-background"}`} />
                    <button onClick={() => setOpen(isOpen ? null : i)} className={`${card} block w-full p-4 text-left transition ${isOpen ? "border-primary/40" : "hover:border-primary/25"}`}>
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                        <div className="min-w-0"><div className="font-medium">{e.title}</div><div className="truncate text-xs text-muted-foreground">{e.who}</div></div>
                        <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground"><I className="size-3.5 text-accent" />{e.date}</div>
                      </div>
                      {isOpen && (
                        <div className="mt-3 rounded-lg border border-border bg-surface p-3">
                          {e.source === "Slack" ? (
                            <div className="flex gap-3">
                              <div className="grid size-8 shrink-0 place-items-center rounded-md bg-accent/20 text-xs font-semibold text-accent">CI</div>
                              <div><div className="text-sm"><b>Carlos Ibáñez</b> <span className="text-xs text-muted-foreground">16:42</span></div><p className="text-sm">{e.quote}</p></div>
                            </div>
                          ) : (
                            <p className={`text-sm ${e.source === "Drive" ? "font-mono text-[13px]" : "italic"}`}>"{e.quote}"</p>
                          )}
                          <p className="mt-2 text-xs text-muted-foreground">{e.source} · {e.ref}</p>
                        </div>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className={`${card} h-fit p-5`}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Condiciones de la aprobación</div>
            <div className="mt-2 text-2xl font-semibold">{done}/{ledgerConditions.length} <span className="text-base font-normal text-muted-foreground">cumplidas</span></div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${(done / ledgerConditions.length) * 100}%` }} /></div>
            <ul className="mt-5 space-y-4">
              {ledgerConditions.map((c) => (
                <li key={c.label} className="flex gap-3">
                  {c.done ? <CheckCircle2 className="size-5 shrink-0 text-primary" /> : <CircleDashed className="size-5 shrink-0 text-warning" />}
                  <div><div className="text-sm">{c.label}</div><div className="text-xs text-muted-foreground">{c.evidence}</div></div>
                </li>
              ))}
            </ul>
            <button className="mt-6 w-full rounded-lg border border-warning/40 px-3 py-2 text-sm text-warning hover:bg-warning/10">Alertar a Sofía y Finanzas del pago pendiente</button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
