import {
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  Eye,
  DollarSign,
} from "lucide-react";
import { marketingData } from "../../services/marketingData";

interface KpiCardsProps {
  dateRange?: string;
}

const formatNum = (n: number) => n.toLocaleString("fr-FR");
const formatPct = (n: number) => `${n.toFixed(1)}%`;

export default function KpiCards({ dateRange: _dateRange }: KpiCardsProps) {
  const { kpis } = marketingData;
  const kpiList = [
    {
      title: "Visiteurs",
      value: formatNum(kpis.visitors),
      change: "+12.5%",
      isPositive: true,
      icon: Users,
      color: "blue",
    },
    {
      title: "Conversions",
      value: formatNum(kpis.conversions),
      change: "+8.2%",
      isPositive: true,
      icon: ShoppingCart,
      color: "green",
    },
    {
      title: "Taux de Conversion",
      value: formatPct(kpis.conversionRate),
      change: "-0.5%",
      isPositive: false,
      icon: TrendingUp,
      color: "purple",
    },
    {
      title: "Revenu",
      value: "42 580 €",
      change: "+15.3%",
      isPositive: true,
      icon: DollarSign,
      color: "orange",
    },
    {
      title: "Taux de Rebond",
      value: formatPct(kpis.bounceRate),
      change: "-2.1%",
      isPositive: true,
      icon: Eye,
      color: "red",
    },
    {
      title: "CPA Moyen",
      value: "3,42 €",
      change: "-0.8%",
      isPositive: true,
      icon: TrendingDown,
      color: "teal",
    },
  ];

  const borderColors: Record<string, string> = {
    blue: "border-t-[#4361ee]",
    green: "border-t-[#4CAF50]",
    purple: "border-t-[#9C27B0]",
    orange: "border-t-[#FF9800]",
    red: "border-t-[#F44336]",
    teal: "border-t-[#009688]",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {kpiList.map((kpi, index) => (
        <div
          key={index}
          className={`bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg border-t-4 ${
            borderColors[kpi.color]
          }`}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4361ee] to-[#4361ee]/10 flex items-center justify-center text-[#4361ee]">
              <kpi.icon size={24} />
            </div>
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                kpi.isPositive
                  ? "bg-[#4cc9f0]/10 text-[#4cc9f0]"
                  : "bg-[#f72585]/10 text-[#f72585]"
              }`}
            >
              {kpi.isPositive ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              <span>{kpi.change}</span>
            </div>
          </div>
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
              {kpi.value}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {kpi.title}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-1.5 bg-gray-100 dark:bg-[#2d2d2d] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: kpi.isPositive ? "70%" : "30%",
                  backgroundColor: kpi.isPositive
                    ? "var(--success-color)"
                    : "var(--warning-color)",
                }}
              />
            </div>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              vs période précédente
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
