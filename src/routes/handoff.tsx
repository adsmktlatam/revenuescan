import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, CheckCircle2, Circle, ShieldCheck, Eye } from "lucide-react";
import { AppShell, PageHead, card } from "@/components/AppShell";
import { closedDeal as d, fmt } from "@/lib/seed";

export const Route = createFileRoute("/handoff")({
  head: () => ({
    meta: [
      { title: "Paredes Celulares — Mycelium" },
      { name: "description", content: "Hand-off inteligente entre Ventas y Operaciones: cada área ve solo la información que le corresponde." },
      { property: "og:title", content: "Paredes Celulares — Mycelium" },
      { property: "og:description", content: "Gobernanza de información entre Ventas y Operaciones." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Handoff,
});

const policy = [
  { field: "Margen y precio de lista", sales: true, ops: false, fin: true },
  { field: "Comisión del AE", sales: true, ops: false, fin: true },
  { field: "Condiciones de pago", sales: true, ops: false, fin: true },
  { field: "Checklist de implementación", sales: true, ops: true, fin: false },
  { field: "SLAs comprometidos", sales: true, ops: true, fin: true },
  { field: "Contacto técnico del cliente", sales: true, ops: true, fin: false },
];

function Handoff() {
  const [view, setView] = useState<"sales" | "ops">("sales");
  const isSales = view === "sales";
  return (
    <AppShell>
      <PageHead kicker="Caso de uso 03" title="Hand-off inteligente · Paredes Celulares" sub="Un acuerdo recién cerrado, dos áreas, dos vistas. Mycelium aplica las reglas de acceso automáticamente." />
      <div className="mb-6 inline-flex rounded-lg border border-border bg-surface p-1" role="tablist">
        {(["sales", "ops"] as const).map((v) => (
          <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm transition ${view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            <Eye className="size-4" />{v === "sales" ? "Ver como Ventas" : "Ver como Operaciones"}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className={`${card} p-6 glow-border`}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <div className="min-w-0">
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">Cerrado ganado · {d.closed}</span>
              <h2 className="mt-2 truncate text-2xl font-semibold">{d.company}</h2>
              <p className="text-sm text-muted-foreground">Owner: {d.owner}</p>
            </div>
            <div className="text-right font-mono text-2xl">{isSales ? fmt(d.amount) : <span className="inline-flex items-center gap-1 text-base text-muted-foreground"><Lock className="size-4" />oculto</span>}</div>
          </div>

          {isSales ? (
            <div key="s" className="mt-6 grid gap-3 sm:grid-cols-2 animate-in fade-in">
              {[["Margen bruto", d.sales.margin], ["Precio de lista", d.sales.listPrice], ["Descuento", d.sales.discount], ["Comisión AE", d.sales.commission], ["Términos de pago", d.sales.paymentTerms]].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-border bg-surface p-4"><div className="text-xs text-muted-foreground">{k}</div><div className="mt-1 text-lg font-semibold">{v}</div></div>
              ))}
              <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">Operaciones ya recibió el checklist técnico automáticamente.</div>
            </div>
          ) : (
            <div key="o" className="mt-6 space-y-6 animate-in fade-in">
              <div>
                <h3 className="text-sm font-medium">Checklist de implementación</h3>
                <ul className="mt-3 space-y-2">
                  {d.ops.checklist.map((c) => (
                    <li key={c.t} className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm">
                      {c.done ? <CheckCircle2 className="size-4 text-primary" /> : <Circle className="size-4 text-muted-foreground" />}{c.t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {d.ops.slas.map((s) => <div key={s.k} className="rounded-lg border border-border bg-surface p-4"><div className="text-xs text-muted-foreground">{s.k}</div><div className="mt-1 text-lg font-semibold text-accent">{s.v}</div></div>)}
              </div>
              <p className="text-sm text-muted-foreground">Contacto técnico: <span className="text-foreground">{d.ops.contacts}</span></p>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground"><Lock className="size-3.5" />Margen, comisiones y condiciones financieras ocultas por política de Finanzas.</div>
            </div>
          )}
        </div>

        <div className={`${card} h-fit p-5`}>
          <div className="flex items-center gap-2 text-sm font-medium"><ShieldCheck className="size-4 text-primary" />Política de acceso</div>
          <table className="mt-4 w-full text-sm">
            <thead><tr className="text-xs text-muted-foreground"><th className="pb-2 text-left font-normal">Dato</th><th className="pb-2 font-normal">Ventas</th><th className="pb-2 font-normal">Ops</th><th className="pb-2 font-normal">Fin.</th></tr></thead>
            <tbody>
              {policy.map((p) => (
                <tr key={p.field} className={`border-t border-border ${(isSales ? p.sales : p.ops) ? "" : "opacity-50"}`}>
                  <td className="py-2 pr-2">{p.field}</td>
                  {[p.sales, p.ops, p.fin].map((ok, i) => <td key={i} className="py-2 text-center">{ok ? <span className="text-primary">●</span> : <Lock className="mx-auto size-3.5 text-muted-foreground" />}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-muted-foreground">Las reglas se aplican antes de que cualquier modelo de IA lea la información: ningún asistente puede filtrar datos que el usuario no puede ver.</p>
        </div>
      </div>
    </AppShell>
  );
}
