import { marketingData } from "../../services/marketingData";

interface CampaignTableProps {
  dateRange?: string;
}

export default function CampaignTable({
  dateRange: _dateRange,
}: CampaignTableProps) {
  const campaigns = marketingData.campaigns;

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Performance des campagnes
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-[#333]">
              <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">
                Campagne
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                ROI
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                Coût
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                Conversions
              </th>
              <th className="text-right py-3 font-medium text-gray-600 dark:text-gray-400">
                Statut
              </th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((row) => (
              <tr
                key={row.id}
                className="border-b border-gray-100 dark:border-[#2d2d2d] hover:bg-gray-50 dark:hover:bg-[#2d2d2d]"
              >
                <td className="py-3 font-medium text-gray-800 dark:text-white">
                  {row.name}
                </td>
                <td className="text-right py-3 text-[#4361ee] font-medium">
                  {row.roi}x
                </td>
                <td className="text-right py-3 text-gray-600 dark:text-gray-400">
                  {row.cost.toLocaleString()} €
                </td>
                <td className="text-right py-3 text-gray-800 dark:text-white">
                  {row.conversions}
                </td>
                <td className="text-right py-3">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      row.status === "active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                    }`}
                  >
                    {row.status === "active" ? "Actif" : "Terminé"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
