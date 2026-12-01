import { describe, expect, it } from "vitest";
import { asentamientosEjemplo } from "./asentamientos-ejemplo";

describe("el control de asentamientos del teléfono", () => {
  const a = asentamientosEjemplo();

  it("sale del motor con las catorce visitas de Torre Alameda", () => {
    expect(a).not.toBeNull();
    expect(a!.name).toBe("Torre Alameda");
    expect(a!.pointCount).toBe(8);
    expect(a!.visits).toHaveLength(14);
  });

  it("la tendencia baja y la banda contiene al promedio", () => {
    const v = a!.visits;
    expect(v.at(-1)!.mean).toBeLessThan(v[0]!.mean);
    for (const x of v) {
      expect(x.min).toBeLessThanOrEqual(x.mean);
      expect(x.mean).toBeLessThanOrEqual(x.max);
    }
  });

  it("el máximo de la última visita pasa la precaución de un edificio, y el semáforo lo dice", () => {
    expect(a!.thresholds).toEqual({ caution: 25, alert: 50, alarm: 75 });
    expect(Math.abs(a!.maxSettlement.value)).toBeGreaterThan(a!.thresholds.caution);
    expect(Math.abs(a!.maxSettlement.value)).toBeLessThan(a!.thresholds.alert);
    expect(a!.status).toBe("caution");
  });
});
