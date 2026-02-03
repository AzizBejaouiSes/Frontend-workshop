import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { marketingData } from "../../services/marketingData";

interface TrafficChartProps {
  dateRange?: string;
}

export default function TrafficChart({
  dateRange: _dateRange,
}: TrafficChartProps) {
  const data = marketingData.traffic.map((t) => ({
    date: t.date.slice(5).replace("-", "/"),
    visiteurs: t.visitors,
    sessions: Math.round(t.visitors * 1.15),
    taux: 38 + Math.floor(Math.random() * 10),
  }));

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-5">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Évolution du trafic
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            className="px-3 py-1.5 text-sm rounded-md bg-[#4361ee] text-white"
          >
            Journalier
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-sm rounded-md border border-gray-200 dark:border-[#444] hover:border-[#4361ee] dark:hover:border-[#4361ee]"
          >
            Hebdomadaire
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-sm rounded-md border border-gray-200 dark:border-[#444] hover:border-[#4361ee]"
          >
            Mensuel
          </button>
        </div>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#eee"
              className="dark:stroke-[#333]"
            />
            <XAxis dataKey="date" stroke="#666" tick={{ fontSize: 12 }} />
            <YAxis stroke="#666" tick={{ fontSize: 12 }} />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#666"
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                background: "var(--tooltip-bg, #fff)",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
              }}
              formatter={(value: number, name: string) => [
                name === "taux" ? `${value}%` : value.toLocaleString(),
                name,
              ]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="visiteurs"
              stroke="#4361ee"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Visiteurs"
            />
            <Line
              type="monotone"
              dataKey="sessions"
              stroke="#4cc9f0"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 4 }}
              name="Sessions"
            />
            <Line
              type="monotone"
              dataKey="taux"
              stroke="#f72585"
              strokeWidth={2}
              yAxisId="right"
              orientation="right"
              dot={{ r: 4 }}
              name="Taux de rebond %"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-6 pt-4 mt-4 border-t border-gray-200 dark:border-[#333]">
        <div>
          <span className="text-xs text-gray-500 dark:text-gray-400 block">
            Visiteurs totaux
          </span>
          <span className="text-lg font-semibold dark:text-white">
            {data.reduce((a, b) => a + b.visiteurs, 0).toLocaleString()}
          </span>
        </div>
        <div>
          <span className="text-xs text-gray-500 dark:text-gray-400 block">
            Sessions
          </span>
          <span className="text-lg font-semibold dark:text-white">
            {data.reduce((a, b) => a + b.sessions, 0).toLocaleString()}
          </span>
        </div>
        <div>
          <span className="text-xs text-gray-500 dark:text-gray-400 block">
            Taux de rebond moyen
          </span>
          <span className="text-lg font-semibold dark:text-white">
            {(data.reduce((a, b) => a + b.taux, 0) / data.length).toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
