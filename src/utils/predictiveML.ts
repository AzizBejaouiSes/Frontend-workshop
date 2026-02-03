/**
 * Analyse prédictive (Workshop 2) : régression linéaire simple pour prévisions
 * Machine Learning côté client avec Framework JS
 */

export interface DataPoint {
  x: number;
  y: number;
}

/**
 * Régression linéaire : y = ax + b
 * Méthode des moindres carrés
 */
export function linearRegression(points: DataPoint[]): {
  a: number;
  b: number;
} {
  const n = points.length;
  let sumX = 0,
    sumY = 0,
    sumXY = 0,
    sumX2 = 0;
  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
    sumXY += p.x * p.y;
    sumX2 += p.x * p.x;
  }
  const denom = n * sumX2 - sumX * sumX;
  if (Math.abs(denom) < 1e-10) return { a: 0, b: sumY / n };
  const a = (n * sumXY - sumX * sumY) / denom;
  const b = (sumY - a * sumX) / n;
  return { a, b };
}

/**
 * Prédit les prochaines valeurs à partir d'une série historique
 */
export function predictNext(
  values: number[],
  horizon: number
): { historical: number[]; predicted: number[]; dates: string[] } {
  const points: DataPoint[] = values.map((y, i) => ({ x: i, y }));
  const { a, b } = linearRegression(points);
  const historical = values;
  const predicted: number[] = [];
  for (let i = 0; i < horizon; i++) {
    predicted.push(Math.max(0, Math.round(a * (values.length + i) + b)));
  }
  const startDate = new Date("2023-10-01");
  const dates: string[] = [];
  for (let i = 0; i < values.length + horizon; i++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return {
    historical,
    predicted,
    dates: dates.slice(values.length, values.length + horizon),
  };
}

/**
 * Prédiction du trafic pour les N prochains jours
 */
export function predictTraffic(
  trafficHistory: { date: string; visitors: number }[],
  nextDays: number = 7
): { date: string; real?: number; predicted: number }[] {
  const values = trafficHistory.map((t) => t.visitors);
  const { a, b } = linearRegression(values.map((y, i) => ({ x: i, y })));
  const result: { date: string; real?: number; predicted: number }[] =
    trafficHistory.map((t, i) => ({
      date: t.date,
      real: t.visitors,
      predicted: Math.max(0, Math.round(a * i + b)),
    }));
  const lastDate = new Date(trafficHistory[trafficHistory.length - 1].date);
  for (let i = 0; i < nextDays; i++) {
    const d = new Date(lastDate);
    d.setDate(d.getDate() + i + 1);
    const x = trafficHistory.length + i;
    result.push({
      date: d.toISOString().slice(0, 10),
      predicted: Math.max(0, Math.round(a * x + b)),
    });
  }
  return result;
}
