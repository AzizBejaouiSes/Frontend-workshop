import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { marketingData } from "../../services/marketingData";

interface TopPagesChartProps {
  dateRange?: string;
}

export default function TopPagesChart({
  dateRange: _dateRange,
}: TopPagesChartProps) {
  const data = [...marketingData.topPages].reverse();

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Top pages visitées
      </h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 20, right: 20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#eee"
              className="dark:stroke-[#333]"
            />
            <XAxis type="number" stroke="#666" tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="page"
              width={80}
              tick={{ fontSize: 11 }}
              stroke="#666"
            />
            <Tooltip
              formatter={(value: number) => [value.toLocaleString(), "Visites"]}
              contentStyle={{
                background: "var(--tooltip-bg, #fff)",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
              }}
            />
            <Bar
              dataKey="visits"
              fill="#4361ee"
              radius={[0, 4, 4, 0]}
              name="Visites"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
