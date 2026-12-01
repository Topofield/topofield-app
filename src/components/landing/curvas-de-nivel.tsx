// Curvas de nivel de fondo (Fase 47): el relieve de un cerro dibujado con
// líneas cerradas, como en un plano topográfico. Decorativas y deterministas
// (sin azar): el servidor y el navegador pintan lo mismo.

import { cn } from "@/lib/utils/cn";

interface Cerro {
  cx: number;
  cy: number;
  /** Radio de la curva más externa. */
  r: number;
  curvas: number;
  /** Desfase de las ondulaciones, para que dos cerros no se parezcan. */
  fase: number;
}

/** Una curva cerrada alrededor de (cx, cy), ondulada con tres armónicos. */
function curva({ cx, cy, fase }: Cerro, radio: number): string {
  const n = 72;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const k =
      1 +
      0.13 * Math.sin(2 * t + fase) +
      0.07 * Math.sin(3 * t + fase * 1.7) +
      0.04 * Math.cos(5 * t + fase * 0.6);
    const x = cx + Math.cos(t) * radio * k * 1.35;
    const y = cy + Math.sin(t) * radio * k;
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

const CERROS: Cerro[] = [
  { cx: 260, cy: 330, r: 300, curvas: 9, fase: 0.4 },
  { cx: 1220, cy: 180, r: 260, curvas: 8, fase: 2.1 },
  { cx: 980, cy: 760, r: 220, curvas: 6, fase: 4.2 },
];

export function CurvasDeNivel({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      fill="none"
    >
      {CERROS.flatMap((c) =>
        Array.from({ length: c.curvas }, (_, i) => {
          const radio = (c.r * (c.curvas - i)) / c.curvas;
          // Cada quinta curva es «índice», más marcada, como en los planos.
          const indice = i % 5 === 0;
          return (
            <path
              key={`${c.cx}-${i}`}
              d={curva(c, radio)}
              className={indice ? "stroke-rule-strong" : "stroke-rule"}
              strokeWidth={indice ? 1.25 : 1}
              vectorEffect="non-scaling-stroke"
            />
          );
        }),
      )}
    </svg>
  );
}
