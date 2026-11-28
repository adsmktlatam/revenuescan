export type Source = "HubSpot" | "Gmail" | "Slack" | "Drive";

export const sources: { id: Source; label: string; items: string; x: number; y: number }[] = [
  { id: "HubSpot", label: "HubSpot CRM", items: "412 deals · 1.284 contactos", x: 18, y: 22 },
  { id: "Gmail", label: "Gmail", items: "9.870 hilos de correo", x: 82, y: 20 },
  { id: "Slack", label: "Slack", items: "#ventas · #finanzas · #ops", x: 16, y: 78 },
  { id: "Drive", label: "Google Drive", items: "236 contratos y propuestas", x: 84, y: 80 },
];

export const blindSpots = [
  { kind: "Deals dormidos", value: "7", detail: "$184.500 sin actividad hace más de 14 días", tone: "warning" },
  { kind: "Acuerdos no documentados", value: "3", detail: "Descuentos aprobados en Slack que no están en HubSpot", tone: "destructive" },
  { kind: "Silos Ventas ↔ Ops", value: "5", detail: "Deals cerrados sin checklist de implementación", tone: "accent" },
] as const;

export type ScanSource = { id: string; label: string; items: string; x: number; y: number };
export type ScanScenario = {
  id: string; pain: string; role: string; risk: string; riskAmount: number | null;
  sources: ScanSource[]; relations: string;
  blindSpots: readonly { kind: string; value: string; detail: string; tone: "warning" | "destructive" | "accent" }[];
};

function scanSources(entries: [string, string][]): ScanSource[] {
  return entries.map(([label, items], i) => ({ id: label, label, items, x: i % 2 === 0 ? 25 : 75, y: i < 2 ? 20 : 80 }));
}

export const scanScenarios: [ScanScenario, ...ScanScenario[]] = [
  {
    id: "pipeline", pain: "Pipeline dormido y deals fríos", role: "Head of Sales",
    risk: "$184.500 en riesgo", riskAmount: 184500,
    sources: scanSources(sources.map((source) => [source.label, source.items])),
    relations: "2.140 relaciones entre personas, deals y documentos", blindSpots,
  },
  {
    id: "churn", pain: "Churn oculto y fuga en renovaciones", role: "Customer Success / RevOps",
    risk: "$96.000 ARR en riesgo inminente", riskAmount: 96000,
    sources: scanSources([
      ["Zendesk / Intercom", "310 tickets de soporte"],
      ["Gong · soporte", "82 llamadas de quejas"],
      ["Mixpanel / Telemetría", "14 caídas de actividad en producto"],
      ["HubSpot CRM", "Cuentas clave y renovaciones de Q1"],
    ]),
    relations: "Tickets, quejas, actividad de producto y renovaciones cruzados",
    blindSpots: [
      { kind: "Cuentas con caída de uso", value: "3", detail: "Cuentas clave redujeron logins un 40% tras el último bug", tone: "warning" },
      { kind: "Tickets críticos sin resolver", value: "5", detail: "Incidencias críticas de soporte aún abiertas", tone: "destructive" },
      { kind: "Renovaciones en Q1 en riesgo", value: "2", detail: "Renovaciones expuestas a churn por quejas y caída de actividad", tone: "accent" },
    ],
  },
  {
    id: "margin", pain: "Fuga de margen por descuentos no autorizados", role: "CFO / Finanzas",
    risk: "$42.000 en margen no presupuestado", riskAmount: 42000,
    sources: scanSources([
      ["Slack · #finanzas-deals", "28 hilos de negociación en Slack"],
      ["Stripe Billing", "45 facturas con descuento"],
      ["HubSpot CRM", "Deals y aprobaciones de descuento"],
      ["Google Drive · contratos", "12 contratos firmados · PDFs"],
    ]),
    relations: "Aprobaciones, descuentos, facturas y condiciones contractuales cruzados",
    blindSpots: [
      { kind: "Descuentos sin aprobación", value: "3", detail: "Contratos con 25–30% de descuento sin aprobación de Finanzas", tone: "destructive" },
      { kind: "Facturas desfasadas en Stripe", value: "4", detail: "Descuentos facturados que no coinciden con lo contratado", tone: "warning" },
      { kind: "Condiciones de pago anual rotas", value: "2", detail: "Condiciones de pago anual incumplidas", tone: "accent" },
    ],
  },
  {
    id: "delivery", pain: "Cuellos de botella en delivery y SLAs rotos", role: "Operaciones / Delivery",
    risk: "4 contratos con riesgo de penalización por SLA ($35.000)", riskAmount: 35000,
    sources: scanSources([
      ["Linear / Jira", "24 épicas en Linear"],
      ["Gong · llamadas de cierre", "9 compromisos de entrega en llamadas"],
      ["Slack · #deploy-ops", "Bloqueos y dependencias de delivery"],
      ["Notion Specs", "5 SLAs especiales"],
    ]),
    relations: "Compromisos de venta, capacidad técnica y SLAs cruzados",
    blindSpots: [
      { kind: "Contratos con SLA en riesgo", value: "4", detail: "Entrega prometida en 7 días vs. 21 días reales del equipo técnico", tone: "destructive" },
      { kind: "Dependencias no levantadas", value: "3", detail: "Dependencias técnicas sin resolver para cumplir los compromisos", tone: "warning" },
      { kind: "Tickets bloqueados", value: "6", detail: "Tickets de implementación bloqueados en delivery", tone: "accent" },
    ],
  },
  {
    id: "orphan", pain: "Cuentas huérfanas por rotación de vendedores", role: "Head of Sales",
    risk: "$145.000 en 5 cuentas reasignadas sin contexto", riskAmount: 145000,
    sources: scanSources([
      ["Gmail · rep saliente", "1.420 correos archivados"],
      ["Google Meet", "38 videollamadas grabadas"],
      ["Notion · notas personales", "Objeciones de las últimas reuniones"],
      ["HubSpot CRM", "12 cuentas reasignadas"],
    ]),
    relations: "Correos, reuniones y notas del rep saliente vinculados a las cuentas reasignadas",
    blindSpots: [
      { kind: "Cuentas reasignadas sin contexto", value: "5", detail: "$145.000 en cuentas sin continuidad comercial", tone: "warning" },
      { kind: "Objeciones atrapadas en Notion", value: "—", detail: "Objeciones clave de las últimas reuniones en Notion personal sin subir a HubSpot", tone: "destructive" },
      { kind: "Contactos clave sin registrar", value: "4", detail: "Contactos clave ausentes de HubSpot tras la reasignación", tone: "accent" },
    ],
  },
  {
    id: "legal", pain: "Cláusulas de riesgo legal no autorizadas", role: "Legal / Compliance",
    risk: "2 contratos enterprise con cláusulas de riesgo crítico", riskAmount: null,
    sources: scanSources([
      ["Google Drive / SharePoint", "87 contratos ejecutados"],
      ["DocuSign", "29 addendums"],
      ["Gmail de Legal", "14 cláusulas modificadas"],
      ["Slack · #legal-review", "Revisiones y vistos buenos de Legal"],
    ]),
    relations: "Contratos ejecutados, versiones, cláusulas y aprobaciones legales cruzados",
    blindSpots: [
      { kind: "Contratos de riesgo crítico", value: "2", detail: "Indemnización ilimitada y penalizaciones de soporte 24/7 firmadas sin el visto bueno de Legal", tone: "destructive" },
      { kind: "Addendums sin versión final", value: "4", detail: "Addendums sin versión final documentada", tone: "warning" },
      { kind: "NDA vencido", value: "1", detail: "Acuerdo de confidencialidad vencido", tone: "accent" },
    ],
  },
];

export type ColdDeal = {
  id: string; company: string; contact: string; role: string; amount: number; days: number;
  stage: string; channel: "Llamada" | "Correo"; objection: string; quote: string; quoteSource: string;
  resources: { label: string; url: string }[]; score: number;
};

export const coldDeals: ColdDeal[] = [
  { id: "d1", company: "Initech", contact: "Laura Méndez", role: "VP de Operaciones", amount: 62000, days: 23, stage: "Propuesta enviada", channel: "Llamada",
    objection: "Integración con Salesforce", quote: "Nos gusta, pero no sé si se va a integrar bien con Salesforce; ya tuvimos una mala experiencia el año pasado.",
    quoteSource: "Transcripción de llamada · Gong · 4 nov", score: 92,
    resources: [{ label: "Guía de integración nativa con Salesforce", url: "https://docs.mycelium.demo/salesforce" }, { label: "Caso de éxito: Hooli migró en 9 días", url: "https://mycelium.demo/casos/hooli" }] },
  { id: "d2", company: "Umbrella Corp", contact: "Diego Rivas", role: "CFO", amount: 48500, days: 19, stage: "Negociación", channel: "Correo",
    objection: "Precio vs. presupuesto Q1", quote: "El presupuesto de Q1 está cerrado; tendríamos que ver un esquema de pago diferente.",
    quoteSource: "Correo de Diego Rivas · 9 nov", score: 85,
    resources: [{ label: "Calculadora de ROI", url: "https://mycelium.demo/roi" }, { label: "Opciones de pago trimestral", url: "https://mycelium.demo/pagos" }] },
  { id: "d3", company: "Stark Logistics", contact: "Ana Torres", role: "Head of IT", amount: 41000, days: 17, stage: "Evaluación técnica", channel: "Llamada",
    objection: "Seguridad y cumplimiento SOC 2", quote: "Mi equipo de seguridad necesita ver el reporte SOC 2 antes de avanzar.",
    quoteSource: "Notas de llamada en HubSpot · 11 nov", score: 78,
    resources: [{ label: "Reporte SOC 2 Tipo II", url: "https://trust.mycelium.demo/soc2" }, { label: "Cuestionario de seguridad completado", url: "https://trust.mycelium.demo/caiq" }] },
  { id: "d4", company: "Wayne Retail", contact: "Martín Ochoa", role: "Director Comercial", amount: 33000, days: 15, stage: "Propuesta enviada", channel: "Correo",
    objection: "Tiempo de implementación", quote: "Nuestro pico de temporada empieza en enero; no podemos tener un proyecto largo.",
    quoteSource: "Correo de Martín Ochoa · 13 nov", score: 71,
    resources: [{ label: "Plan de arranque en 14 días", url: "https://mycelium.demo/arranque" }] },
];

export const ledgerQuestion = "¿Por qué se autorizó un 30% de descuento a Globex?";

export const ledgerEvents = [
  { date: "02 oct · 10:14", source: "Gmail" as Source, who: "Sofía Vega (AE)", title: "Globex pide descuento", quote: "Si llegan a un 30% firmamos este trimestre y lo extendemos a 3 regiones.", ref: "Hilo «Globex – propuesta enterprise»" },
  { date: "03 oct · 16:42", source: "Slack" as Source, who: "Carlos Ibáñez (Finanzas)", title: "Finanzas aprueba con condición", quote: "Ok con el 30% solo si pagan el año completo por adelantado. Si no, máximo 15%.", ref: "#finanzas-deals · mensaje fijado" },
  { date: "05 oct · 09:03", source: "HubSpot" as Source, who: "Sofía Vega (AE)", title: "Deal actualizado", quote: "Monto: $120.000 → $84.000 · Descuento 30% · Etapa: Contrato", ref: "Deal #GLX-2291" },
  { date: "08 oct · 18:20", source: "Drive" as Source, who: "Legal", title: "Cláusula firmada en contrato", quote: "Cláusula 7.2 — El descuento del 30% queda sujeto al pago anual anticipado dentro de los 30 días posteriores a la firma.", ref: "Contrato_Globex_v4_firmado.pdf · pág. 6" },
];

export const ledgerConditions = [
  { label: "Aprobación de Finanzas documentada", done: true, evidence: "Slack #finanzas-deals, 3 oct" },
  { label: "Cláusula de pago anticipado en contrato", done: true, evidence: "Drive · cláusula 7.2" },
  { label: "Pago anual anticipado recibido", done: false, evidence: "Vence 7 nov · factura INV-8812 pendiente" },
  { label: "Expansión a 3 regiones confirmada", done: false, evidence: "Sin mención desde el 2 oct" },
];

export type ClosedDeal = typeof closedDeal;

export const closedDeal = {
  id: "globex", company: "Globex Logistics", amount: 84000, closed: "08 oct 2026", owner: "Sofía Vega",
  sales: { margin: "61%", listPrice: "$120.000", discount: "30%", commission: "$6.720 (8%)", paymentTerms: "Anual anticipado" },
  ops: {
    checklist: [
      { t: "Kickoff con equipo técnico de Globex", done: true },
      { t: "Provisionar 3 entornos (US, EU, LATAM)", done: true },
      { t: "Conector SSO (Okta)", done: false },
      { t: "Migración de datos históricos", done: false },
      { t: "Capacitación a 40 usuarios", done: false },
    ],
    slas: [{ k: "Disponibilidad", v: "99,9%" }, { k: "Respuesta P1", v: "1 hora" }, { k: "Go-live comprometido", v: "15 dic 2026" }],
    contacts: "Juan Paredes (CTO Globex) · jparedes@globex.demo",
  },
};

export const closedDeals: ClosedDeal[] = [
  closedDeal,
  {
    id: "stark", company: "Stark AI", amount: 126000, closed: "21 nov 2026", owner: "Andrés Lira",
    sales: { margin: "68%", listPrice: "$140.000", discount: "10%", commission: "$10.080 (8%)", paymentTerms: "Trimestral · net 30" },
    ops: {
      checklist: [
        { t: "Kickoff con equipo de datos de Stark AI", done: true },
        { t: "Revisión de seguridad SOC 2 + DPA firmado", done: true },
        { t: "Conector con Snowflake", done: true },
        { t: "API de ingesta en tiempo real", done: false },
        { t: "Workshop con 12 data scientists", done: false },
        { t: "Revisión de adopción a 30 días", done: false },
      ],
      slas: [{ k: "Disponibilidad", v: "99,95%" }, { k: "Respuesta P1", v: "30 min" }, { k: "Go-live comprometido", v: "20 ene 2027" }],
      contacts: "Elena Mora (Head of Data, Stark AI) · emora@starkai.demo",
    },
  },
];

export const fmt = (n: number) => "$" + n.toLocaleString("es-ES");
