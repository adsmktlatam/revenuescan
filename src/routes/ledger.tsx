import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Search, CheckCircle2, CircleDashed, FileText, MessageSquare, Mail, Database, Check, BellRing } from "lucide-react";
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
type Ev = (typeof ledgerEvents)[number];
type Cond = { label: string; done: boolean; evidence: string };
type Answer = { q: string; answer: ReactNode; meta: string; events: Ev[]; condTitle: string; conditions: Cond[]; alert: string; alertTo: string; openDefault: number };

const answers: Answer[] = [
  { q: ledgerQuestion, openDefault: 1, meta: "4 fuentes · 4 evidencias citadas · confianza alta",
    answer: <>El 30% lo <b>aprobó Carlos Ibáñez (Finanzas) el 3 de octubre</b>, a cambio de que Globex <b>pague el año completo por adelantado</b>. La condición quedó firmada en la <b>cláusula 7.2</b> del contrato. <span className="text-warning">El pago anticipado aún no se ha recibido</span> y venció el 7 de noviembre.</>,
    events: ledgerEvents, condTitle: "Condiciones de la aprobación", conditions: ledgerConditions,
    alert: "Alertar a Sofía y Finanzas del pago pendiente", alertTo: "Sofía Vega y #finanzas-deals" },
  { q: "¿Quién aprobó la última versión del contrato de Globex?", openDefault: 2, meta: "3 fuentes · 4 evidencias citadas · confianza alta",
    answer: <>La versión final (<b>Contrato_Globex_v4</b>) la <b>aprobó Mariana Ruiz (Legal) el 7 de octubre</b> tras ajustar la cláusula 7.2, y la <b>firmó Juan Paredes (CTO de Globex) el 8 de octubre</b>. La v3 había sido rechazada porque no incluía la condición de pago anticipado que pidió Finanzas.</>,
    events: [
      { date: "04 oct · 11:30", source: "Drive", who: "Sofía Vega (AE)", title: "Se sube la v3 del contrato", quote: "Contrato_Globex_v3.docx — descuento del 30% sin condiciones de pago.", ref: "Drive · /Contratos/Globex" },
      { date: "06 oct · 09:12", source: "Slack", who: "Mariana Ruiz (Legal)", title: "Legal rechaza la v3", quote: "La v3 no refleja lo que aprobó Finanzas. Agrego la cláusula 7.2 de pago anticipado y la subo como v4.", ref: "#legal-contratos · hilo Globex" },
      { date: "07 oct · 17:05", source: "Gmail", who: "Mariana Ruiz (Legal)", title: "Legal aprueba la v4", quote: "Aprobada la v4 con cláusula 7.2. Pueden enviarla a firma.", ref: "Hilo «Globex – revisión legal v4»" },
      { date: "08 oct · 18:20", source: "Drive", who: "Juan Paredes (CTO Globex)", title: "Firma del cliente", quote: "Contrato_Globex_v4_firmado.pdf — firmado electrónicamente por J. Paredes, 08/10/2026 18:20.", ref: "Contrato_Globex_v4_firmado.pdf · pág. 9" },
    ] as Ev[],
    condTitle: "Cadena de aprobación", conditions: [
      { label: "Revisión comercial (AE)", done: true, evidence: "Sofía Vega · 4 oct" },
      { label: "Aprobación de Legal", done: true, evidence: "Mariana Ruiz · 7 oct" },
      { label: "Firma del cliente", done: true, evidence: "Juan Paredes · 8 oct" },
      { label: "Contrato cargado en HubSpot", done: false, evidence: "El deal #GLX-2291 aún enlaza la v3" },
    ],
    alert: "Pedir a Sofía que enlace la v4 en HubSpot", alertTo: "Sofía Vega" },
  { q: "¿Qué condiciones siguen pendientes en Globex?", openDefault: 0, meta: "4 fuentes · 3 evidencias citadas · confianza media-alta",
    answer: <>Quedan <b>2 condiciones abiertas</b>: el <span className="text-warning">pago anual anticipado (factura INV-8812, vencida el 7 de noviembre)</span> y la <b>expansión a 3 regiones</b> que Globex prometió el 2 de octubre y no se ha vuelto a mencionar. Si el pago no llega, el descuento debería bajar al <b>15%</b> según Finanzas.</>,
    events: [
      { date: "07 nov · 00:00", source: "HubSpot", who: "Sistema de facturación", title: "Factura INV-8812 vencida", quote: "INV-8812 · $84.000 · Estado: vencida · 0 pagos registrados", ref: "Deal #GLX-2291 · pestaña Facturas" },
      { date: "12 nov · 15:47", source: "Gmail", who: "Juan Paredes (CTO Globex)", title: "Globex pide más plazo", quote: "Nuestro área de compras está cerrando el trimestre; el pago saldría la última semana de noviembre.", ref: "Hilo «Globex – factura INV-8812»" },
      { date: "02 oct · 10:14", source: "Gmail", who: "Sofía Vega (AE)", title: "Promesa de expansión", quote: "Si llegan a un 30% firmamos este trimestre y lo extendemos a 3 regiones.", ref: "Hilo «Globex – propuesta enterprise»" },
    ] as Ev[],
    condTitle: "Estado de las condiciones", conditions: [
      { label: "Pago anual anticipado", done: false, evidence: "INV-8812 vencida · 21 días de retraso" },
      { label: "Expansión a 3 regiones", done: false, evidence: "Sin mención desde el 2 oct" },
      { label: "Cláusula 7.2 firmada", done: true, evidence: "Drive · contrato v4" },
      { label: "Entornos US, EU y LATAM provisionados", done: true, evidence: "Checklist de Operaciones" },
    ],
    alert: "Alertar a Sofía y Finanzas del pago pendiente", alertTo: "Sofía Vega y #finanzas-deals" },
];
const suggestions = answers.map((a) => a.q);
const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "");
function match(text: string): Answer {
  const n = norm(text);
  return answers.find((a) => norm(a.q) === n)
    ?? (/(quien|contrato|version|firm)/.test(n) ? answers[1]! : /(pendiente|falta|condicion)/.test(n) ? answers[2]! : answers[0]!);
}

function Ledger() {
  const [q, setQ] = useState(ledgerQuestion);
  const [state, setState] = useState<"loading" | "done">("done");
  const [current, setCurrent] = useState<Answer>(answers[0]!);
  const [open, setOpen] = useState<number | null>(1);
  const [alerts, setAlerts] = useState<Record<string, "sending" | "sent">>({});
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const ask = (text?: string) => {
    const t = text ?? q;
    if (text) setQ(text);
    const a = match(t);
    setState("loading");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setCurrent(a); setOpen(a.openDefault); setState("done"); }, 900);
  };
  const sendAlert = () => {
    const key = current.q;
    setAlerts((p) => ({ ...p, [key]: "sending" }));
    setTimeout(() => setAlerts((p) => ({ ...p, [key]: "sent" })), 900);
  };
  const alertState = alerts[current.q];
  const conds = current.conditions;
  const done = conds.filter((c) => c.done).length;

  return (
    <AppShell>
      <PageHead kicker="Caso de uso 02" title="Decision Ledger" sub="Cada decisión comercial, con su porqué, quién la tomó y la evidencia original. Sin interrumpir a nadie." />
      <form onSubmit={(e) => { e.preventDefault(); ask(); }} className={`${card} flex items-center gap-3 p-2 pl-4 focus-within:border-primary/50`}>
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input aria-label="Pregunta" value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent py-2 outline-hidden" />
        <button className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Preguntar</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => <button key={s} onClick={() => ask(s)} aria-pressed={current.q === s} className={`rounded-full border px-3 py-1 text-xs transition ${current.q === s && state === "done" ? "border-primary/60 bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{s}</button>)}
      </div>

      {state === "loading" && <p className="mt-10 animate-pulse font-mono text-sm text-primary">Cruzando Gmail, Slack, HubSpot y Drive…</p>}
      {state === "done" && (
        <div key={current.q} className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr] animate-in fade-in">
          <div>
            <div className={`${card} p-5 glow-border`}>
              <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-wider text-muted-foreground">Respuesta</span><ModelTag model="Claude" task="razonamiento" /></div>
              <p className="mt-3 leading-relaxed">{current.answer}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{current.meta}</p>
            </div>
            <h3 className="mb-4 mt-8 text-sm font-medium text-muted-foreground">Timeline de auditoría</h3>
            <ol className="relative space-y-4 border-l border-primary/30 pl-6">
              {current.events.map((e, i) => {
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
                              <div className="grid size-8 shrink-0 place-items-center rounded-md bg-accent/20 text-xs font-semibold text-accent">{e.who.split(" ").slice(0, 2).map((w) => w[0]).join("")}</div>
                              <div><div className="text-sm"><b>{e.who.replace(/ \(.*\)/, "")}</b> <span className="text-xs text-muted-foreground">{e.date.split("· ")[1]}</span></div><p className="text-sm">{e.quote}</p></div>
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
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{current.condTitle}</div>
            <div className="mt-2 text-2xl font-semibold">{done}/{conds.length} <span className="text-base font-normal text-muted-foreground">cumplidas</span></div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${(done / conds.length) * 100}%` }} /></div>
            <ul className="mt-5 space-y-4">
              {conds.map((c) => (
                <li key={c.label} className="flex gap-3">
                  {c.done ? <CheckCircle2 className="size-5 shrink-0 text-primary" /> : <CircleDashed className="size-5 shrink-0 text-warning" />}
                  <div><div className="text-sm">{c.label}</div><div className="text-xs text-muted-foreground">{c.evidence}</div></div>
                </li>
              ))}
            </ul>
            {alertState === "sent" ? (
              <div role="status" className="mt-6 rounded-lg border border-primary/40 bg-primary/10 p-3 text-sm animate-in fade-in">
                <div className="flex items-center gap-2 font-medium text-primary"><Check className="size-4" />Alerta enviada</div>
                <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                  <li className="flex items-center gap-1.5"><MessageSquare className="size-3.5 text-accent" />Slack · mensaje directo a {current.alertTo}</li>
                  <li className="flex items-center gap-1.5"><Mail className="size-3.5 text-accent" />Correo con resumen y evidencias citadas</li>
                </ul>
              </div>
            ) : (
              <button onClick={sendAlert} disabled={alertState === "sending"} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-warning/40 px-3 py-2 text-sm text-warning hover:bg-warning/10 disabled:opacity-60">
                <BellRing className="size-4" />{alertState === "sending" ? "Enviando a Slack y correo…" : current.alert}
              </button>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
