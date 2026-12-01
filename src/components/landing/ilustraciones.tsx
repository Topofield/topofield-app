// Las ilustraciones de la página de presentación (Fase 47). Dibujos de trazo
// fino con los tokens de la app —tinta, regla y el amarillo «mira»—, así que
// siguen al tema oscuro. Son decorativas: el texto de cada sección dice lo
// mismo, y van con `aria-hidden`.

import type { ReactNode } from "react";

function Lienzo({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className="block h-auto w-full font-sans" fill="none">
      {children}
    </svg>
  );
}

/** La libreta: una lectura marcada al escribirla. */
export function IlusCaptura() {
  const filas = [
    ["E1", "124°29′42″", "11.606"],
    ["E2", "148°41′41″", "12.835"],
    ["E3", "91°01′13″", "36.985"],
    ["E4", "100°27′43″", "18.117"],
  ];
  return (
    <Lienzo w={300} h={180}>
      <rect x={20.5} y={16.5} width={259} height={147} rx={6} className="fill-card stroke-rule-strong" />
      <text x={36} y={40} className="fill-ink-2 text-[10px]">Est.</text>
      <text x={150} y={40} textAnchor="end" className="fill-ink-2 text-[10px]">Ángulo</text>
      <text x={262} y={40} textAnchor="end" className="fill-ink-2 text-[10px]">Dist. (m)</text>
      <line x1={32} y1={48} x2={268} y2={48} className="stroke-rule" />
      {filas.map(([e, a, d], i) => {
        const y = 68 + i * 24;
        const marcada = i === 2;
        return (
          <g key={e}>
            {marcada && <rect x={86} y={y - 14} width={70} height={20} rx={3} className="fill-warning-bg stroke-warning" />}
            <text x={36} y={y} className="fill-ink text-[11px] font-medium">{e}</text>
            <text x={150} y={y} textAnchor="end" className={`${marcada ? "fill-warning" : "fill-ink"} font-mono text-[11px]`}>{a}</text>
            <text x={262} y={y} textAnchor="end" className="fill-ink font-mono text-[11px]">{d}</text>
          </g>
        );
      })}
      <path d="M156 116 L186 138" className="stroke-warning" strokeWidth={1.25} />
      <rect x={168} y={136} width={104} height={20} rx={10} className="fill-warning-bg" />
      <text x={220} y={150} textAnchor="middle" className="fill-warning text-[10px] font-medium">Dispersión 12″ &gt; 5″</text>
    </Lienzo>
  );
}

/** El cálculo: la poligonal sin compensar y la ajustada, con su error de cierre. */
export function IlusCalculo() {
  return (
    <Lienzo w={300} h={180}>
      <path d="M72 140 L58 70 L118 30 L226 46 L240 128 L150 150" className="stroke-ink-3" strokeWidth={1.25} strokeDasharray="4 4" />
      <path d="M78 138 L62 68 L120 32 L224 50 L236 130 Z" className="stroke-ink" strokeWidth={2} strokeLinejoin="round" />
      {(
        [
          [78, 138],
          [62, 68],
          [120, 32],
          [224, 50],
          [236, 130],
        ] as const
      ).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 4.5 : 3} className={i === 0 ? "fill-mira-strong" : "fill-ink"} />
      ))}
      <path d="M150 150 L80 140" className="stroke-mira-strong" strokeWidth={1.75} />
      <path d="M88 136 L80 140 L88 145" className="stroke-mira-strong" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={146} y={88} width={104} height={22} rx={11} className="fill-mira-bg" />
      <text x={198} y={103} textAnchor="middle" className="fill-mira-ink font-mono text-[10px]">1:7.045 · 3.er orden</text>
    </Lienzo>
  );
}

/** El informe: la portada del PDF y, delante, la hoja con su fórmula. */
export function IlusInforme() {
  return (
    <Lienzo w={300} h={180}>
      <rect x={44.5} y={14.5} width={110} height={146} rx={4} className="fill-card stroke-rule-strong" />
      <text x={58} y={36} className="fill-mira-strong text-[7px] font-semibold tracking-wider">INFORME TÉCNICO</text>
      <rect x={58} y={44} width={74} height={7} rx={1} className="fill-ink" />
      {[60, 70, 80, 90].map((y) => (
        <rect key={y} x={58} y={y} width={y === 90 ? 50 : 82} height={3.5} rx={1} className="fill-rule" />
      ))}
      <line x1={58} y1={102} x2={140} y2={102} className="stroke-mira-strong" />
      {[112, 120, 128, 136, 144].map((y) => (
        <rect key={y} x={58} y={y} width={82} height={3} rx={1} className="fill-rule" />
      ))}
      <rect x={118.5} y={46.5} width={160} height={118} rx={4} className="fill-card stroke-ink" />
      <rect x={119} y={47} width={159} height={20} className="fill-sel" />
      <text x={128} y={61} className="fill-ink-2 font-mono text-[9px] italic">fx</text>
      <text x={144} y={61} className="fill-ink font-mono text-[9px]">=G5*COS(RADIANES(F5))</text>
      {[0, 1, 2, 3, 4].map((r) => (
        <line key={r} x1={119} y1={86 + r * 16} x2={278} y2={86 + r * 16} className="stroke-rule" />
      ))}
      {[158, 198, 238].map((x) => (
        <line key={x} x1={x} y1={67} x2={x} y2={164} className="stroke-rule" />
      ))}
      <rect x={198} y={102} width={40} height={16} className="fill-mira-bg stroke-mira-strong" strokeWidth={1.5} />
      <text x={234} y={114} textAnchor="end" className="fill-ink font-mono text-[9px]">-6.878</text>
      <text x={194} y={98} textAnchor="end" className="fill-ink-2 font-mono text-[9px]">11.606</text>
      <text x={234} y={98} textAnchor="end" className="fill-ink-2 font-mono text-[9px]">-20.733</text>
    </Lienzo>
  );
}

/** Poligonales: la ajustada con la elipse de error de cada vértice. */
export function IlusPoligonal() {
  const v: [number, number][] = [
    [60, 150],
    [44, 72],
    [118, 28],
    [236, 52],
    [250, 146],
    [156, 176],
  ];
  return (
    <Lienzo w={300} h={200}>
      <path d={`M${v.map(([x, y]) => `${x} ${y}`).join(" L")} Z`} className="stroke-ink" strokeWidth={2} strokeLinejoin="round" />
      {v.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={14 + (i % 3) * 3} ry={6 + (i % 2) * 2} transform={`rotate(${-30 + i * 22} ${x} ${y})`} className="stroke-mira-strong" strokeWidth={1.25} />
          <circle cx={x} cy={y} r={3} className="fill-ink" />
        </g>
      ))}
      <path d="M270 42 L270 18 M265 25 L270 18 L275 25" className="stroke-ink-2" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" />
      <text x={270} y={54} textAnchor="middle" className="fill-ink-2 text-[9px]">N</text>
    </Lienzo>
  );
}

/** Nivelación: el perfil de ida y de vuelta, armada por armada. */
export function IlusNivelacion() {
  const ida = "M24 168 L56 150 L92 140 L126 118 L160 106 L196 84 L232 70 L270 46";
  const vuelta = "M24 172 L56 155 L92 144 L126 123 L160 110 L196 89 L232 74 L270 49";
  return (
    <Lienzo w={300} h={200}>
      {[40, 80, 120, 160].map((y) => (
        <line key={y} x1={16} y1={y} x2={284} y2={y} className="stroke-rule" />
      ))}
      <path d={vuelta} className="stroke-ink-3" strokeWidth={1.25} strokeDasharray="4 4" />
      <path d={ida} className="stroke-ink" strokeWidth={2} strokeLinejoin="round" />
      {(
        [
          [56, 150],
          [126, 118],
          [196, 84],
        ] as const
      ).map(([x, y]) => (
        <g key={x}>
          <line x1={x} y1={y} x2={x} y2={y - 34} className="stroke-mira-strong" strokeWidth={1.5} />
          <path d={`M${x - 8} ${y - 34} L${x + 8} ${y - 34}`} className="stroke-mira-strong" strokeWidth={3} strokeLinecap="round" />
          <path d={`M${x} ${y - 30} L${x - 7} ${y - 12} M${x} ${y - 30} L${x + 7} ${y - 12}`} className="stroke-ink-2" strokeWidth={1} />
        </g>
      ))}
      <path d="M24 168 l-7 12 h14 Z" className="fill-ink" />
      <path d="M270 46 l-7 12 h14 Z" className="fill-ink" />
      <text x={24} y={194} textAnchor="middle" className="fill-ink-2 font-mono text-[9px]">BM-1</text>
      <text x={270} y={74} textAnchor="middle" className="fill-ink-2 font-mono text-[9px]">BM-2</text>
    </Lienzo>
  );
}

/** Asentamientos: cada punto hacia abajo y uno que cruza el umbral. */
export function IlusAsentamientos() {
  const curvas = [
    "M20 36 C80 44 140 62 280 78",
    "M20 36 C80 50 140 80 280 104",
    "M20 36 C80 56 150 104 280 150",
    "M20 36 C80 46 150 70 280 90",
  ];
  return (
    <Lienzo w={300} h={200}>
      <line x1={20} y1={36} x2={284} y2={36} className="stroke-rule-strong" />
      <line x1={20} y1={124} x2={284} y2={124} className="stroke-warning" strokeWidth={1.25} strokeDasharray="6 4" />
      <text x={284} y={118} textAnchor="end" className="fill-warning text-[9px]">Precaución −25 mm</text>
      <line x1={20} y1={176} x2={284} y2={176} className="stroke-semaphore-orange" strokeWidth={1.25} strokeDasharray="2 3" />
      <text x={284} y={170} textAnchor="end" className="fill-semaphore-orange text-[9px]">Alerta −50 mm</text>
      {curvas.map((d, i) => (
        <path key={i} d={d} className={i === 2 ? "stroke-ink" : "stroke-ink-3"} strokeWidth={i === 2 ? 2 : 1.25} />
      ))}
      <circle cx={232} cy={124} r={5} className="fill-semaphore-yellow" />
      <circle cx={232} cy={124} r={10} className="stroke-semaphore-yellow" strokeWidth={1.25} />
    </Lienzo>
  );
}

/** La validación: una armada desequilibrada, avisada al escribirla. */
export function IlusValidacion() {
  return (
    <Lienzo w={480} h={300}>
      <rect x={20.5} y={20.5} width={439} height={259} rx={10} className="fill-card stroke-rule-strong" />
      <text x={44} y={56} className="fill-ink font-display text-[16px] font-semibold">Armada 4</text>
      <text x={436} y={56} textAnchor="end" className="fill-ink-2 text-[12px]">Ida · Segundo orden</text>
      {[
        { x: 44, label: "Vista atrás (m)", valor: "1.2345", dist: "38.2" },
        { x: 252, label: "Vista adelante (m)", valor: "3.8761", dist: "49.0", mal: true },
      ].map((c) => (
        <g key={c.label}>
          <text x={c.x} y={92} className="fill-ink-2 text-[12px]">{c.label}</text>
          <rect x={c.x + 0.5} y={102.5} width={183} height={38} rx={6} className="fill-card stroke-rule-strong" />
          <text x={c.x + 14} y={127} className="fill-ink font-mono text-[15px]">{c.valor}</text>
          <text x={c.x} y={166} className="fill-ink-2 text-[12px]">Distancia (m)</text>
          <rect
            x={c.x + 0.5}
            y={176.5}
            width={183}
            height={38}
            rx={6}
            className={c.mal ? "fill-warning-bg stroke-warning" : "fill-card stroke-rule-strong"}
            strokeWidth={c.mal ? 1.5 : 1}
          />
          <text x={c.x + 14} y={201} className={`${c.mal ? "fill-warning" : "fill-ink"} font-mono text-[15px]`}>{c.dist}</text>
        </g>
      ))}
      <rect x={44} y={232} width={392} height={28} rx={6} className="fill-warning-bg" />
      <circle cx={60} cy={246} r={6} className="fill-warning" />
      <text x={60} y={250} textAnchor="middle" className="fill-card text-[10px] font-bold">!</text>
      <text x={74} y={251} className="fill-warning text-[12px]">10.8 m de diferencia; el límite del orden es 10 m</text>
    </Lienzo>
  );
}

/** El Excel del informe: cada celda con su fórmula. */
export function IlusExcel() {
  const cab = ["Lado", "Az.", "Dist.", "Proy. N", "Proy. E"];
  const filas = [
    ["V10–D1", "181°51′", "20.744", "-20.733", "-0.669"],
    ["D1–D2", "126°20′", "11.606", "-6.878", "9.349"],
    ["D2–D3", "95°02′", "12.835", "-1.127", "12.786"],
    ["D3–D4", "6°03′", "36.985", "36.779", "3.902"],
  ];
  const xs = [36, 140, 214, 298, 384];
  return (
    <Lienzo w={480} h={300}>
      <rect x={20.5} y={20.5} width={439} height={259} rx={10} className="fill-card stroke-rule-strong" />
      <rect x={21} y={21} width={438} height={36} rx={10} className="fill-sel" />
      <text x={36} y={44} className="fill-ink-2 font-mono text-[12px] italic">fx</text>
      <line x1={58} y1={30} x2={58} y2={48} className="stroke-rule-strong" />
      <text x={70} y={44} className="fill-ink font-mono text-[12px]">=G6*COS(RADIANES(F6))</text>
      {cab.map((c, i) => (
        <text key={c} x={xs[i]! + (i === 0 ? 0 : 60)} y={84} textAnchor={i === 0 ? "start" : "end"} className="fill-ink-2 text-[12px]">
          {c}
        </text>
      ))}
      <line x1={36} y1={96} x2={444} y2={96} className="stroke-rule" />
      {filas.map((f, r) => {
        const y = 124 + r * 34;
        return (
          <g key={f[0]}>
            {r === 1 && <rect x={300} y={y - 20} width={66} height={28} className="fill-mira-bg stroke-mira-strong" strokeWidth={1.75} />}
            {f.map((c, i) => (
              <text
                key={i}
                x={xs[i]! + (i === 0 ? 0 : 60)}
                y={y}
                textAnchor={i === 0 ? "start" : "end"}
                className={`${i === 0 ? "fill-ink font-medium" : "fill-ink font-mono"} text-[12px]`}
              >
                {c}
              </text>
            ))}
            <line x1={36} y1={y + 12} x2={444} y2={y + 12} className="stroke-rule" />
          </g>
        );
      })}
    </Lienzo>
  );
}
