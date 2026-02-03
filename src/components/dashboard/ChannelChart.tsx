import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { ArrowUpRight } from "lucide-react";
import { marketingData } from "../../services/marketingData";

const COLORS = ["#4361ee", "#4cc9f0", "#7209b7", "#f72585", "#ff9e00"];

interface ChannelChartProps {
  dateRange?: string;
}

export default function ChannelChart({
  dateRange: _dateRange,
}: ChannelChartProps) {
  const dataWithColors = marketingData.channels.map((c, i) => ({
    name: c.name,
    value: c.value,
    color: COLORS[i % COLORS.length],
  }));

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Canaux d'acquisition
        </h3>
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#4cc9f0]/10 text-[#4cc9f0] text-sm font-medium">
          <ArrowUpRight size={16} />
          <span>+12.4%</span>
        </div>
      </div>
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataWithColors}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {dataWithColors.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [`${value}%`, ""]}
              contentStyle={{
                background: "var(--tooltip-bg, #fff)",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        Le trafic organique reste le canal principal avec{" "}
        <strong className="text-[#4361ee]">40%</strong> des acquisitions. Les
        réseaux sociaux montrent la plus forte croissance ce mois-ci.
      </p>
    </div>
  );
}
