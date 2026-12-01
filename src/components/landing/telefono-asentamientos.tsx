// El teléfono del hero (Fase 47): el panel de un control de asentamientos en
// campo, con la tendencia, la banda entre puntos y los umbrales. Dibujado en
// SVG con lo que calcula el motor (`asentamientosEjemplo`), como el escritorio.

import { linearScale, timeScale } from "@/lib/design/chart-scale";
import type { AsentamientosEjemplo } from "@/lib/landing/asentamientos-ejemplo";
import { formatSignedMm } from "@/lib/utils/format";
import { ALERT_LEVEL_LABELS, type AlertLevel } from "@/types/settlement";

export const TELEFONO = { width: 390, height: 800 } as const;

const SEMAFORO: Record<AlertLevel, string> = {
  normal: "fill-semaphore-green",
  caution: "fill-semaphore-yellow",
  alert: "fill-semaphore-orange",
  alarm: "fill-semaphore-red",
};

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const mes = (iso: string) => `${MESES[Number(iso.slice(5, 7)) - 1]} ${iso.slice(2, 4)}`;

const px = (v: number) => Math.round(v * 100) / 100;

export function TelefonoAsentamientos({ datos }: { datos: AsentamientosEjemplo }) {
  const { visits, thresholds } = datos;

  // La gráfica: de +5 mm a un poco más allá del umbral de alerta.
  const g = { x: 62, y: 418, w: 282, h: 222 };
  const x = timeScale(visits.map((v) => v.date), [g.x, g.x + g.w]);
  const y = linearScale([5, -(thresholds.alert + 6)], [g.y, g.y + g.h]);
  const at = (v: { date: string }) => x(v.date);

  const banda =
    visits.map((v) => `${px(at(v))},${px(y(v.max))}`).join(" ") +
    " " +
    [...visits].reverse().map((v) => `${px(at(v))},${px(y(v.min))}`).join(" ");
  const media = visits.map((v, i) => `${i === 0 ? "M" : "L"}${px(at(v))} ${px(y(v.mean))}`).join(" ");
  const ultima = visits.at(-1)!;

  const marcas = [0, -thresholds.caution, -thresholds.alert];

  return (
    <svg
      viewBox={`0 0 ${TELEFONO.width} ${TELEFONO.height}`}
      role="img"
      aria-label={`Teléfono con el panel de un control de asentamientos: ${datos.pointCount} puntos, ${visits.length} visitas, asentamiento máximo ${formatSignedMm(datos.maxSettlement.value)} milímetros, estado ${ALERT_LEVEL_LABELS[datos.status].toLowerCase()}, y la gráfica de la tendencia con los umbrales de precaución y alerta`}
      className="block h-auto w-full font-sans select-none"
    >
      {/* El cuerpo y la pantalla. */}
      <rect x={1} y={1} width={388} height={798} rx={58} className="fill-black stroke-rule-strong" strokeWidth={1.5} />
      <rect x={13} y={13} width={364} height={774} rx={47} className="fill-paper" />
      <rect x={146} y={26} width={98} height={28} rx={14} className="fill-black" />
      <text x={52} y={46} className="fill-ink text-[14px] font-semibold">9:41</text>
      <g className="fill-ink">
        <rect x={300} y={38} width={3} height={8} rx={1} />
        <rect x={305} y={35} width={3} height={11} rx={1} />
        <rect x={310} y={32} width={3} height={14} rx={1} />
        <rect x={320} y={34} width={22} height={11} rx={3} fill="none" className="stroke-ink" strokeWidth={1.2} />
        <rect x={322} y={36} width={15} height={7} rx={1.5} />
      </g>

      {/* La barra de la aplicación. */}
      <line x1={13} y1={110} x2={377} y2={110} className="stroke-rule" />
      <path d="M40 74 49 91H31Z" fill="none" strokeWidth={1.75} strokeLinejoin="round" className="stroke-mira-strong" />
      <circle cx={40} cy={85.5} r={2.25} className="fill-mira-strong" />
      <text x={62} y={89} className="fill-ink-2 text-[13px]">‹ Obra Calle 26</text>
      <circle cx={346} cy={84} r={14} className="fill-card stroke-rule-strong" />
      <text x={346} y={89} textAnchor="middle" className="fill-ink font-display text-[13px] font-semibold">A</text>

      {/* La cabecera del lugar. */}
      <text x={32} y={148} className="fill-ink-2 text-[12px]">Control de asentamientos · Edificio</text>
      <text x={32} y={180} className="fill-ink font-display text-[26px] font-bold">{datos.name}</text>
      <rect x={32} y={196} width={118} height={26} rx={13} className="fill-card stroke-rule" />
      <circle cx={48} cy={209} r={6} className={SEMAFORO[datos.status]} />
      <text x={60} y={214} className="fill-ink text-[12px] font-medium">{ALERT_LEVEL_LABELS[datos.status]}</text>
      <text x={160} y={214} className="fill-ink-2 text-[12px]">
        {datos.pointCount} puntos · {visits.length} visitas
      </text>

      {/* Los indicadores. */}
      {[
        { x: 32, nombre: "Asentamiento máx.", valor: formatSignedMm(datos.maxSettlement.value), extra: `mm · ${datos.maxSettlement.code}` },
        { x: 202, nombre: "Promedio actual", valor: formatSignedMm(ultima.mean), extra: "mm" },
      ].map((k) => (
        <g key={k.nombre}>
          <rect x={k.x} y={240} width={156} height={76} rx={10} className="fill-card stroke-rule" />
          <text x={k.x + 14} y={264} className="fill-ink-2 text-[12px]">{k.nombre}</text>
          <text x={k.x + 14} y={298} className="fill-ink font-mono text-[22px] font-bold">
            {k.valor}
            <tspan className="fill-ink-2 font-sans text-[12px] font-normal"> {k.extra}</tspan>
          </text>
        </g>
      ))}

      {/* La tendencia. */}
      <rect x={20} y={334} width={350} height={374} rx={12} className="fill-card stroke-rule" />
      <text x={38} y={366} className="fill-ink font-display text-[17px] font-semibold">Tendencia</text>
      <rect x={232} y={348} width={124} height={28} rx={6} className="fill-card stroke-rule-strong" />
      <rect x={233} y={349} width={64} height={26} rx={5} className="fill-mira-bg" />
      <text x={265} y={366} textAnchor="middle" className="fill-mira-ink text-[11px]">Promedio</text>
      <text x={326} y={366} textAnchor="middle" className="fill-ink-2 text-[11px]">Por punto</text>

      {marcas.map((m) => (
        <g key={m}>
          <line x1={g.x} y1={px(y(m))} x2={g.x + g.w} y2={px(y(m))} className="stroke-rule" />
          <text x={g.x - 8} y={px(y(m)) + 4} textAnchor="end" className="fill-ink-2 text-[11px]">{m}</text>
        </g>
      ))}
      <polygon points={banda} className="fill-mira-bg" />
      <line
        x1={g.x}
        y1={px(y(-thresholds.caution))}
        x2={g.x + g.w}
        y2={px(y(-thresholds.caution))}
        className="stroke-warning"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />
      <text x={g.x + g.w} y={px(y(-thresholds.caution)) - 6} textAnchor="end" className="fill-warning text-[11px]">
        Precaución −{thresholds.caution} mm
      </text>
      <line
        x1={g.x}
        y1={px(y(-thresholds.alert))}
        x2={g.x + g.w}
        y2={px(y(-thresholds.alert))}
        className="stroke-semaphore-orange"
        strokeWidth={1.5}
        strokeDasharray="2 3"
      />
      <text x={g.x + g.w} y={px(y(-thresholds.alert)) - 6} textAnchor="end" className="fill-semaphore-orange text-[11px]">
        Alerta −{thresholds.alert} mm
      </text>
      <path
        d={media}
        pathLength={1}
        fill="none"
        className="curva-trazada stroke-ink"
        strokeWidth={2.25}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {visits.map((v, i) => (
        <circle
          key={v.date}
          cx={px(at(v))}
          cy={px(y(v.mean))}
          r={i === visits.length - 1 ? 4.5 : 2.75}
          className={i === visits.length - 1 ? "fill-mira-strong stroke-card" : "fill-ink"}
          strokeWidth={1.5}
        />
      ))}
      <text x={g.x} y={g.y + g.h + 22} className="fill-ink-2 text-[11px]">{mes(visits[0]!.date)}</text>
      <text x={g.x + g.w} y={g.y + g.h + 22} textAnchor="end" className="fill-ink-2 text-[11px]">{mes(ultima.date)}</text>
      <g>
        <line x1={38} y1={686} x2={58} y2={686} className="stroke-ink" strokeWidth={2.25} />
        <text x={64} y={690} className="fill-ink-2 text-[11px]">Promedio</text>
        <rect x={128} y={680} width={20} height={12} className="fill-mira-bg" />
        <text x={154} y={690} className="fill-ink-2 text-[11px]">Rango entre puntos</text>
      </g>

      {/* La barra de inicio. */}
      <rect x={128} y={762} width={134} height={5} rx={2.5} className="fill-ink" />
    </svg>
  );
}
