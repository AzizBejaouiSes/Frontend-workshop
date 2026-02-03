import { marketingData } from "../../services/marketingData";
import { MapPin } from "lucide-react";

interface LocationMapProps {
  dateRange?: string;
}

export default function LocationMap({
  dateRange: _dateRange,
}: LocationMapProps) {
  const locations = marketingData.locations;

  return (
    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <MapPin size={20} className="text-[#4361ee]" />
        Répartition géographique
      </h3>
      <div className="space-y-3">
        {locations.map((loc, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-[#2d2d2d] hover:bg-gray-100 dark:hover:bg-[#333] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4361ee]/20 flex items-center justify-center">
                <MapPin size={14} className="text-[#4361ee]" />
              </div>
              <div>
                <span className="font-medium text-gray-800 dark:text-white">
                  {loc.name}
                </span>
                <span className="block text-xs text-gray-500 dark:text-gray-400">
                  {loc.lat.toFixed(2)}°, {loc.lng.toFixed(2)}°
                </span>
              </div>
            </div>
            <span className="font-semibold text-[#4361ee]">
              {loc.visitors.toLocaleString()} visites
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
        Données agrégées par ville (coordonnées indicatives).
      </p>
    </div>
  );
}
