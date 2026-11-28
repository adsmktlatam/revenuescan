# Revenuescan

Crear la solución para el reto "Mycelium: Comienza con tu segundo cerebro", enfocado en Revenue Operations y Ventas B2B.

Requisitos y estructura del prototipo navegable:

1. Onboarding & Mapeo Inicial ("Zero-Form Shadow Scan"):
- Pantalla inicial con entrevista conversacional breve para definir el rol (ej. Head of Sales / RevOps).
- Simulación visual de ingesta y conexión de fuentes (HubSpot CRM, Gmail, Slack, Google Drive) con una animación fluida de grafo/red donde los nodos se conectan en tiempo real.
- Diagnóstico inicial inmediato con el primer "Aha! Moment": tarjeta destacada mostrando puntos ciegos detectados al instante (deals dormidos, acuerdos no documentados, silos entre ventas y operaciones).

2. Radar de Reactivación Comercial:
- Vista priorizada de clientes y propuestas frías que llevan más de 2 semanas sin respuesta, calculando el pipeline en riesgo ($180k+).
- Detección automática de la objeción clave mencionada en la última llamada o correo (ej. dudas de integración con Salesforce).
- Generador de follow-up en 1 clic: borrador de correo personalizado que aborda exactamente la objeción con enlaces a recursos relevantes, editable y listo para enviar.

3. Trazabilidad de Decisiones (Decision Ledger):
- Barra de consulta en lenguaje natural ("¿Por qué se autorizó un 30% de descuento a Globex?").
- Timeline interactivo de auditoría con citas textuales y evidencia cruzada (captura/cita del mensaje de Slack de Finanzas + cláusula del contrato en Drive).
- Verificación de condiciones cumplidas vs pendientes (ej. aprobación condicionada a pago anual anticipado).

4. Hand-off Inteligente y Permisos ("Paredes Celulares"):
- Gobernanza de información entre áreas: control de lo que ve Ventas vs lo que ve Operaciones / Finanzas.
- Toggle interactivo de roles ("Ver como Ventas" vs "Ver como Operaciones") sobre un acuerdo recién cerrado: Ventas ve el margen y comisiones; Operaciones ve automáticamente el checklist de implementación técnica y SLAs sin datos financieros confidenciales.

5. Arquitectura y Experiencia:
- Selector o badge de motor de IA agnóstico (indicando orquestación multimodelo: Claude para análisis profundo, OpenAI para redacción rápida, sin atarse a un solo proveedor).
- Estética "Dark Minimal" sofisticada con acentos bioluminiscentes (estilo micelio/red neuronal orgánica, verde esmeralda y cian sutil, fondo oscuro profundo #0B0F17, bordes limpios y tipografía nítida).
- Dataset semilla realista interactivo precargado para que el prototipo funcione de punta a punta en la demo y el pitch sin requerir credenciales externas.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://revenuescan.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b3f62899-a9a5-4756-b774-7644bfd3ff3c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
