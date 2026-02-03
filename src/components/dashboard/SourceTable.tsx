import { marketingData } from "../../services/marketingData";

interface SourceTableProps {
  dateRange?: string;
}

export default function SourceTable({
  dateRange: _dateRange,
}: SourceTableProps) {
  const sources = marketingData.sources;

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Sources de trafic
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-[#333]">
              <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">
                Source
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                Visites
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                Conversions
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                Taux
              </th>
            </tr>
          </thead>
          <tbody>
            {sources.map((row, i) => (
              <tr
                key={i}
                className="border-b border-gray-100 dark:border-[#2d2d2d] hover:bg-gray-50 dark:hover:bg-[#2d2d2d]"
              >
                <td className="py-3 font-medium text-gray-800 dark:text-white">
                  {row.source}
                </td>
                <td className="text-right py-3 text-gray-600 dark:text-gray-400">
                  {row.visits.toLocaleString()}
                </td>
                <td className="text-right py-3 text-gray-800 dark:text-white">
                  {row.conversions}
                </td>
                <td className="text-right py-3 text-[#4361ee] font-medium">
                  {row.rate}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
