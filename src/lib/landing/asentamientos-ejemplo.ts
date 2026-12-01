// El control de asentamientos del teléfono de la página de presentación
// (Fase 47).
//
// Como la poligonal del escritorio, no son cifras escritas a mano: es Torre
// Alameda, el lugar simulado del proyecto de ejemplo, con sus libretas por el
// mismo camino que el guardado de una visita (`recalculateSite`) y resumido
// como lo resume el panel del lugar (`summarizeSite`).

import { summarizeSite } from "@/lib/calculations/settlement-summary";
import { thresholdsFor } from "@/lib/calculations/tolerances";
import { recalculateSite } from "@/lib/calculations/visit-record";
import { ASENTAMIENTO_DEMO } from "@/lib/demo/fixtures";
import { ALAMEDA_AMARRES, alamedaBook } from "@/lib/demo/torre-alameda";
import { ALERT_LEVELS, type AlertLevel, type PointInput, type VisitResult } from "@/types/settlement";

export interface VisitaEjemplo {
  date: string;
  /** Promedio encadenado de la visita, en mm. */
  mean: number;
  /** Menor y mayor acumulado: la banda de la tendencia. */
  min: number;
  max: number;
}

export interface AsentamientosEjemplo {
  name: string;
  pointCount: number;
  visits: VisitaEjemplo[];
  /** Los umbrales del acumulado, en mm (positivos: se dibujan hacia abajo). */
  thresholds: { caution: number; alert: number; alarm: number };
  /** El acumulado de mayor magnitud de la última visita. */
  maxSettlement: { code: string; value: number };
  /** La velocidad de mayor magnitud de la última visita, en mm/mes. */
  maxVelocity: { code: string; value: number } | null;
  /** El peor nivel de la última visita. */
  status: AlertLevel;
}

function peor(niveles: AlertLevel[]): AlertLevel {
  return niveles.reduce<AlertLevel>(
    (a, b) => (ALERT_LEVELS.indexOf(b) > ALERT_LEVELS.indexOf(a) ? b : a),
    "normal",
  );
}

/** Torre Alameda, calculada. `null` si el motor no da una serie completa. */
export function asentamientosEjemplo(): AsentamientosEjemplo | null {
  const f = ASENTAMIENTO_DEMO;
  const points: PointInput[] = f.points.map((p) => ({
    id: p.code,
    code: p.code,
    initialElevation: p.c0,
    activeFrom: null,
    retiredOn: null,
  }));
  const thresholds = thresholdsFor("edificio");
  const site = recalculateSite({
    points,
    benchmarks: ALAMEDA_AMARRES.map((a) => ({ code: a.code, elevation: a.elevation })),
    thresholds,
    visits: f.visits.map((v, i) => ({
      id: `v${i}`,
      visitNumber: i,
      date: v.date,
      rows: alamedaBook(v, i, f.precisionOrder),
    })),
  });

  const history: VisitResult[] = site.map(({ visitId, readings }, i) => ({
    visitId,
    visitNumber: i,
    date: f.visits[i]!.date,
    readings,
    worstAlert: peor(readings.map((r) => r.alertStatus)),
  }));
  const summary = summarizeSite({ visits: history });
  const latest = summary.latest;
  if (!latest?.maxSettlement) return null;

  const visits: VisitaEjemplo[] = [];
  for (const v of summary.visits) {
    if (v.mean == null || v.min == null || v.max == null) return null;
    visits.push({ date: v.date, mean: v.mean, min: v.min, max: v.max });
  }

  return {
    name: f.name,
    pointCount: f.points.length,
    visits,
    thresholds: {
      caution: thresholds.accumulatedCaution,
      alert: thresholds.accumulatedAlert,
      alarm: thresholds.accumulatedAlarm,
    },
    maxSettlement: { code: latest.maxSettlement.pointId, value: latest.maxSettlement.value },
    maxVelocity: latest.maxVelocity
      ? { code: latest.maxVelocity.pointId, value: latest.maxVelocity.value }
      : null,
    status: latest.worstAlert,
  };
}
