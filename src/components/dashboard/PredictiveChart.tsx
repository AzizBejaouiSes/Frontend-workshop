import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import { marketingData } from "../../services/marketingData";
import { predictTraffic } from "../../utils/predictiveML";
import { Brain } from "lucide-react";

/**
 * Module Analyse Prédictive - Workshop 2 : Tableau de bord avec Framework JS et Machine Learning
 * Prévisions du trafic via régression linéaire (ML côté client)
 */
export default function PredictiveChart() {
  const result = predictTraffic(marketingData.traffic, 7);
  const chartData = result.map((r) => ({
    date: r.date.slice(5).replace("-", "/"),
    Réel: r.real,
    Prédit: r.predicted,
  }));

  const lastRealIndex = marketingData.traffic.length - 1;

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md border-2 border-[#4361ee]/20">
      <div className="flex items-center gap-2 mb-4">
        <Brain size={22} className="text-[#4361ee]" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Analyse prédictive (Machine Learning)
        </h3>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Prévision du trafic par régression linéaire (moindres carrés). La zone
        après la ligne pointillée correspond aux prédictions pour les 7
        prochains jours.
      </p>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#eee"
              className="dark:stroke-[#333]"
            />
            <XAxis dataKey="date" stroke="#666" tick={{ fontSize: 11 }} />
            <YAxis stroke="#666" tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) =>
                value != null ? value.toLocaleString() : "-"
              }
              contentStyle={{
                background: "var(--tooltip-bg, #fff)",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <ReferenceLine
              x={chartData[lastRealIndex]?.date}
              stroke="#888"
              strokeDasharray="5 5"
              label={{ value: "Aujourd'hui", position: "top" }}
            />
            <Line
              type="monotone"
              dataKey="Réel"
              stroke="#4361ee"
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Trafic réel"
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="Prédit"
              stroke="#f72585"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={{ r: 3 }}
              name="Prédiction ML"
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span
            className="w-3 h-0.5 bg-[#4361ee] rounded"
            style={{ width: 12 }}
          />
          <span className="text-gray-600 dark:text-gray-400">
            Données réelles
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-0.5 border-t-2 border-dashed border-[#f72585]" />
          <span className="text-gray-600 dark:text-gray-400">
            Prédiction (régression linéaire)
          </span>
        </div>
      </div>
    </div>
  );
}
