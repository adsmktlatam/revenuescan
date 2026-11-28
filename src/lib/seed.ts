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
