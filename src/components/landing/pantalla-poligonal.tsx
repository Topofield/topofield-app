// La pantalla del escritorio del hero (Fase 47): el paso Ajuste de una
// poligonal, dibujado en SVG para que escale nítido a cualquier ancho. No es
// una captura: es una versión simplificada de la pantalla real, con los datos
// que calcula el motor (`poligonalEjemplo`).

import { formatRotation } from "@/components/polygonal/georeference-plan";
import { decimalToDms } from "@/lib/calculations/angles";
import { plotFrame, scaleBarMeters } from "@/lib/design/polygonal-plot";
import type { PoligonalEjemplo } from "@/lib/landing/poligonal-ejemplo";
import { formatPrecision } from "@/lib/utils/format";
import { PRECISION_ORDER_LABELS } from "@/types/project";

export const ESCRITORIO = { width: 1200, height: 720 } as const;

/** Segundos entre el trazo de un lado y el del siguiente. */
const PASO = 0.28;
const ESPERA = 0.5;

const px = (v: number) => Math.round(v * 100) / 100;

function azimut(grados: number): string {
  const { deg, min, sec } = decimalToDms(grados);
  return formatRotation(deg, min, sec);
}

const signo = (v: number, d = 3) => (v > 0 ? "+" : "") + v.toFixed(d);

/** Una pastilla de estado de la cabecera del proceso. */
function Chip({ x, y, w, texto, tono }: { x: number; y: number; w: number; texto: string; tono: "neutral" | "mira" | "ok" }) {
  const fondo = tono === "ok" ? "fill-success-bg" : tono === "mira" ? "fill-mira-bg" : "fill-sel";
  const tinta = tono === "ok" ? "fill-success" : tono === "mira" ? "fill-mira-ink" : "fill-ink-2";
  return (
    <g>
      <rect x={x} y={y} width={w} height={22} rx={11} className={fondo} />
      <text x={x + w / 2} y={y + 15} textAnchor="middle" className={`${tinta} text-[11px] font-medium`}>
        {texto}
      </text>
    </g>
  );
}

function Kpi({ x, y, nombre, valor, destacado = false }: { x: number; y: number; nombre: string; valor: string; destacado?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={252}
        height={64}
        rx={8}
        className={destacado ? "fill-success-bg stroke-success" : "fill-card stroke-rule"}
        strokeWidth={destacado ? 1.25 : 1}
      />
      <text x={x + 14} y={y + 24} className={`${destacado ? "fill-success" : "fill-ink-2"} text-[12px]`}>
        {nombre}
      </text>
      <text x={x + 14} y={y + 50} className={`${destacado ? "fill-success" : "fill-ink"} font-display text-[20px] font-semibold`}>
        {valor}
      </text>
    </g>
  );
}

export function PantallaPoligonal({ poligonal }: { poligonal: PoligonalEjemplo }) {
  const { lados, vertices } = poligonal;

  // El dibujo: la ajustada en su tarjeta, a escala 1:1.
  const dib = { x: 772, y: 410, w: 376, h: 268 };
  const marco = plotFrame(vertices, dib.w, dib.h, 34);
  const puntos = vertices.map((v) => ({ code: v.code, x: dib.x + marco.toX(v.east), y: dib.y + marco.toY(v.north) }));
  const unicos = puntos.slice(0, -1);
  const centro = {
    x: unicos.reduce((s, p) => s + p.x, 0) / unicos.length,
    y: unicos.reduce((s, p) => s + p.y, 0) / unicos.length,
  };
  const barraM = scaleBarMeters(marco.metersPerPixel, 80);
  const barraPx = barraM / marco.metersPerPixel;

  const columnas = [
    { x: 64, ancla: "start" as const, titulo: "Lado" },
    { x: 330, ancla: "end" as const, titulo: "Azimut" },
    { x: 440, ancla: "end" as const, titulo: "Dist. (m)" },
    { x: 560, ancla: "end" as const, titulo: "Proy. N" },
    { x: 690, ancla: "end" as const, titulo: "Proy. E" },
  ];

  return (
    <svg
      viewBox={`0 0 ${ESCRITORIO.width} ${ESCRITORIO.height}`}
      role="img"
      aria-label={`Pantalla de ajuste de una poligonal cerrada de ${lados.length} lados: error angular ${poligonal.errorAngular.toFixed(1)} segundos, precisión ${formatPrecision(poligonal.precision)}, ${poligonal.orden ? PRECISION_ORDER_LABELS[poligonal.orden].toLowerCase() : "sin orden"}, con la tabla de lados y el dibujo de la poligonal`}
      className="block h-auto w-full font-sans select-none"
    >
      <rect width={ESCRITORIO.width} height={ESCRITORIO.height} className="fill-paper" />

      {/* La barra de la aplicación. */}
      <rect width={ESCRITORIO.width} height={48} className="fill-card" />
      <line x1={0} y1={48} x2={ESCRITORIO.width} y2={48} className="stroke-rule" />
      <path d="M33 14 42 31H24Z" fill="none" strokeWidth={1.75} strokeLinejoin="round" className="stroke-mira-strong" />
      <circle cx={33} cy={25.5} r={2.25} className="fill-mira-strong" />
      <text x={52} y={30} className="fill-ink font-display text-[17px] font-bold">TopoField</text>
      <line x1={148} y1={16} x2={148} y2={32} className="stroke-rule" />
      <text x={162} y={29} className="fill-ink-2 text-[13px]">
        Dashboard  ›  Obra Calle 26  ›  <tspan className="fill-ink">Poligonal V10</tspan>
      </text>
      <text x={1086} y={29} textAnchor="end" className="fill-ink-2 text-[13px]">Manual</text>
      <circle cx={1150} cy={24} r={14} className="fill-paper stroke-rule-strong" />
      <text x={1150} y={29} textAnchor="middle" className="fill-ink font-display text-[13px] font-semibold">A</text>

      {/* La cabecera del proceso. */}
      <rect x={40} y={70} width={1120} height={108} rx={10} className="fill-card stroke-rule" />
      <Chip x={64} y={88} w={122} texto="Poligonal cerrada" tono="neutral" />
      <Chip x={194} y={88} w={84} texto="Calculado" tono="mira" />
      <Chip x={286} y={88} w={98} texto={poligonal.orden ? PRECISION_ORDER_LABELS[poligonal.orden] : "Sin orden"} tono="ok" />
      <text x={64} y={142} className="fill-ink font-display text-[26px] font-bold">Poligonal V10</text>
      <text x={64} y={164} className="fill-ink-2 text-[12px]">
        Amarrada a TT4  ·  Estación total Leica TS06 Plus  ·  Guardado hace 2 min
      </text>
      <rect x={936} y={104} width={96} height={34} rx={6} className="fill-mira" />
      <text x={984} y={126} textAnchor="middle" className="fill-on-mira text-[13px] font-medium">Exportar PDF</text>
      <rect x={1042} y={104} width={96} height={34} rx={6} className="fill-card stroke-rule-strong" />
      <text x={1090} y={126} textAnchor="middle" className="fill-ink text-[13px]">Excel</text>

      {/* Los pasos. */}
      {[
        { n: 1, t: "Datos", x: 52 },
        { n: 2, t: "Ajuste", x: 138, activo: true },
        { n: 3, t: "Informe", x: 234 },
      ].map((p) => (
        <g key={p.n}>
          <circle cx={p.x + 10} cy={206} r={10} className={p.activo ? "fill-mira" : "fill-transparent"} />
          <text x={p.x + 10} y={210} textAnchor="middle" className={`${p.activo ? "fill-on-mira" : "fill-ink-2"} text-[11px] font-semibold`}>
            {p.n}
          </text>
          <text x={p.x + 26} y={211} className={`${p.activo ? "fill-ink font-semibold" : "fill-ink-2"} text-[14px]`}>
            {p.t}
          </text>
          {p.activo && <rect x={p.x - 8} y={226} width={92} height={3} className="fill-mira-strong" />}
        </g>
      ))}
      <line x1={40} y1={229} x2={1160} y2={229} className="stroke-rule" />

      {/* El veredicto del cierre. */}
      <rect x={40} y={246} width={1120} height={146} rx={10} className="fill-card stroke-rule" />
      <text x={64} y={276} className="fill-ink font-display text-[15px] font-semibold">Método de ajuste</text>
      {["Brújula (Bowditch)", "Tránsito", "Crandall", "Mínimos cuadrados"].map((m, i) => {
        const anchos = [140, 82, 82, 136];
        const x = 210 + anchos.slice(0, i).reduce((a, b) => a + b, 0);
        return (
          <g key={m}>
            <rect x={x} y={258} width={anchos[i]} height={28} className={i === 0 ? "fill-mira-bg stroke-mira-strong" : "fill-card stroke-rule-strong"} />
            <text x={x + anchos[i]! / 2} y={277} textAnchor="middle" className={`${i === 0 ? "fill-mira-ink" : "fill-ink-2"} text-[12px]`}>
              {m}
            </text>
          </g>
        );
      })}
      <Kpi x={64} y={306} nombre="Error angular" valor={`${signo(poligonal.errorAngular, 1)}″`} />
      <Kpi x={330} y={306} nombre="Error de cierre lineal" valor={`${poligonal.errorLineal.toFixed(3)} m`} />
      <Kpi x={596} y={306} nombre="Precisión relativa" valor={formatPrecision(poligonal.precision)} />
      <Kpi
        x={862}
        y={306}
        nombre="Orden alcanzado"
        valor={poligonal.orden ? PRECISION_ORDER_LABELS[poligonal.orden] : "Ninguno"}
        destacado
      />

      {/* La poligonal ajustada. */}
      <rect x={40} y={408} width={708} height={296} rx={10} className="fill-card stroke-rule" />
      <text x={64} y={438} className="fill-ink font-display text-[15px] font-semibold">Poligonal ajustada · Brújula (Bowditch)</text>
      {columnas.map((c) => (
        <text key={c.titulo} x={c.x} y={470} textAnchor={c.ancla} className="fill-ink-2 text-[12px]">
          {c.titulo}
        </text>
      ))}
      <line x1={64} y1={480} x2={724} y2={480} className="stroke-rule" />
      {lados.map((l, i) => {
        const y = 504 + i * 32;
        return (
          <g key={l.desde + i}>
            <text x={64} y={y} className="fill-ink text-[13px] font-medium">
              {l.desde} → {l.hasta}
            </text>
            <text x={330} y={y} textAnchor="end" className="fill-ink text-[13px]">{azimut(l.azimut)}</text>
            <text x={440} y={y} textAnchor="end" className="fill-ink text-[13px]">{l.distancia.toFixed(3)}</text>
            <text x={560} y={y} textAnchor="end" className="fill-ink text-[13px]">{signo(l.proyN)}</text>
            <text x={690} y={y} textAnchor="end" className="fill-ink text-[13px]">{signo(l.proyE)}</text>
            <line x1={64} y1={y + 12} x2={724} y2={y + 12} className="stroke-rule" />
          </g>
        );
      })}

      {/* El dibujo. */}
      <rect x={764} y={408} width={396} height={296} rx={10} className="fill-card stroke-rule" />
      <text x={788} y={438} className="fill-ink font-display text-[15px] font-semibold">Dibujo</text>
      {puntos.slice(0, -1).map((p, i) => {
        const q = puntos[i + 1]!;
        return (
          <line
            key={`lado-${i}`}
            x1={px(p.x)}
            y1={px(p.y)}
            x2={px(q.x)}
            y2={px(q.y)}
            pathLength={1}
            className="lado-trazado stroke-ink"
            strokeWidth={2.25}
            strokeLinecap="round"
            style={{ animationDelay: `${ESPERA + i * PASO}s` }}
          />
        );
      })}
      {unicos.map((p, i) => {
        const dx = p.x - centro.x;
        const dy = p.y - centro.y;
        const d = Math.hypot(dx, dy) || 1;
        const ancla = dx / d > 0.35 ? "start" : dx / d < -0.35 ? "end" : "middle";
        return (
          <g key={p.code + i}>
            <circle
              cx={px(p.x)}
              cy={px(p.y)}
              r={i === 0 ? 5 : 3.5}
              className={i === 0 ? "fill-mira-strong stroke-card" : "fill-ink stroke-card"}
              strokeWidth={1.5}
            />
            <text
              x={px(p.x + (dx / d) * 15)}
              y={px(p.y + (dy / d) * 15)}
              textAnchor={ancla}
              dominantBaseline="middle"
              className="fill-ink text-[12px] font-medium"
            >
              {p.code}
            </text>
          </g>
        );
      })}
      <g className="fill-ink-2 stroke-ink-2">
        <path d="M1132 446 L1132 426 M1127 433 L1132 426 L1137 433" fill="none" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
        <text x={1132} y={460} textAnchor="middle" stroke="none" className="text-[11px]">N</text>
        <line x1={788} y1={684} x2={px(788 + barraPx)} y2={684} strokeWidth={2} />
        <text x={788} y={676} stroke="none" className="text-[11px]">{barraM} m</text>
      </g>
    </svg>
  );
}
