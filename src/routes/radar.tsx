import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, Mail, Phone, Send, Wand2, Check } from "lucide-react";
import { AppShell, ModelTag, PageHead, card } from "@/components/AppShell";
import { coldDeals, fmt, type ColdDeal } from "@/lib/seed";

export const Route = createFileRoute("/radar")({
  head: () => ({
    meta: [
      { title: "Radar de Reactivación — Mycelium" },
      { name: "description", content: "Deals fríos priorizados, objeción clave detectada y follow-up personalizado en 1 clic." },
      { property: "og:title", content: "Radar de Reactivación — Mycelium" },
      { property: "og:description", content: "Deals fríos priorizados y follow-up en 1 clic." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Radar,
});

function draftFor(d: ColdDeal) {
  const first = d.contact.split(" ")[0];
  return `Hola ${first},

En nuestra última conversación mencionaste: "${d.quote}" — tiene todo el sentido y quería responderlo directamente.

Sobre ${d.objection.toLowerCase()}: preparé dos recursos que lo resuelven punto por punto:
${d.resources.map((r) => `• ${r.label}: ${r.url}`).join("\n")}

¿Te parece si agendamos 20 minutos esta semana con tu equipo para revisarlo juntos? Puedo adaptar la propuesta de ${fmt(d.amount)} según lo que salga.

Un saludo,
Sofía Vega`;
}

function Radar() {
  const [selId, setSelId] = useState(coldDeals[0]!.id);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [loadingIds, setLoadingIds] = useState<Record<string, boolean>>({});
  const sel = coldDeals.find((d) => d.id === selId) ?? coldDeals[0]!;
  const total = coldDeals.reduce((a, d) => a + d.amount, 0);
  const draft = drafts[sel.id];
  const loading = !!loadingIds[sel.id];

  const generate = () => {
    const deal = sel;
    setLoadingIds((p) => ({ ...p, [deal.id]: true }));
    setTimeout(() => { setDrafts((p) => ({ ...p, [deal.id]: draftFor(deal) })); setLoadingIds((p) => ({ ...p, [deal.id]: false })); }, 900);
  };

  return (
    <AppShell>
      <PageHead kicker="Caso de uso 01" title="Radar de Reactivación Comercial" sub="«¿Qué clientes no han respondido en dos semanas?» — priorizados por monto, probabilidad y señal de la última interacción." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Pipeline en riesgo" value={fmt(total)} className="text-warning" />
        <Stat label="Deals > 14 días sin respuesta" value={String(coldDeals.length)} />
        <Stat label="Objeciones detectadas" value={`${coldDeals.length}/${coldDeals.length}`} className="text-primary" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-3">
          {coldDeals.map((d) => (
            <button key={d.id} onClick={() => setSelId(d.id)} className={`${card} block w-full p-4 text-left transition ${d.id === sel.id ? "border-primary/50 glow-border" : "hover:border-primary/30"}`}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <div className="truncate font-medium">{d.company}</div>
                  <div className="truncate text-xs text-muted-foreground">{d.contact} · {d.stage}</div>
                </div>
                <div className="text-right"><div className="font-mono text-sm">{fmt(d.amount)}</div><div className="text-xs text-warning">{d.days} días</div></div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-muted-foreground"><AlertTriangle className="size-3 text-warning" />{d.objection}</span>
                {sent[d.id] ? <span className="text-primary">Enviado ✓</span> : loadingIds[d.id] ? <span className="animate-pulse text-primary">redactando…</span> : drafts[d.id] ? <span className="text-accent">Borrador listo</span> : <span className="font-mono text-muted-foreground">prioridad {d.score}</span>}
              </div>
            </button>
          ))}
        </div>
        <div key={sel.id} className="space-y-4 animate-in fade-in slide-in-from-right-2 duration-300">
          <div className={`${card} p-5`}>
            <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-wider text-muted-foreground">Objeción clave detectada</span><ModelTag model="Claude" task="análisis" /></div>
            <h3 className="mt-2 text-xl font-semibold">{sel.objection}</h3>
            <blockquote className="mt-3 border-l-2 border-primary pl-4 text-sm italic text-foreground/90">"{sel.quote}"</blockquote>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">{sel.channel === "Llamada" ? <Phone className="size-3" /> : <Mail className="size-3" />}{sel.quoteSource} · {sel.contact}, {sel.role}</p>
          </div>
          <div className={`${card} p-5`}>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Follow-up personalizado</span>
              {draft && <ModelTag model="OpenAI" task="redacción" />}
            </div>
            {!draft ? (
              <button onClick={generate} disabled={loading} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground glow-border disabled:opacity-60">
                <Wand2 className="size-4" />{loading ? "Redactando con contexto de la llamada…" : "Generar follow-up en 1 clic"}
              </button>
            ) : (
              <>
                <div className="mt-3 text-sm text-muted-foreground">Para: <span className="text-foreground">{sel.contact}</span> · Asunto: <span className="text-foreground">Re: {sel.objection} — recursos para {sel.company}</span></div>
                <textarea value={draft} onChange={(e) => setDrafts((p) => ({ ...p, [sel.id]: e.target.value }))} rows={14} className="mt-3 w-full resize-y rounded-lg border border-input bg-surface p-3 font-mono text-[13px] leading-relaxed outline-hidden focus:border-primary/50" />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {sel.resources.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="rounded-full border border-border px-2.5 py-1 text-xs text-accent hover:border-accent/50">{r.label}</a>)}
                  <button onClick={() => setSent((p) => ({ ...p, [sel.id]: true }))} disabled={sent[sel.id]} className="ml-auto inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60">
                    {sent[sel.id] ? <><Check className="size-4" />Enviado desde Gmail</> : <><Send className="size-4" />Enviar</>}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return <div className={`${card} p-4`}><div className="text-xs text-muted-foreground">{label}</div><div className={`mt-1 text-2xl font-semibold ${className}`}>{value}</div></div>;
}
