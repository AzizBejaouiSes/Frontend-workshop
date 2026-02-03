import { useState } from "react";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import KpiCards from "../components/dashboard/KpiCards";
import TrafficChart from "../components/dashboard/TrafficChart";
import ChannelChart from "../components/dashboard/ChannelChart";
import CampaignTable from "../components/dashboard/CampaignTable";
import SourceTable from "../components/dashboard/SourceTable";
import LocationMap from "../components/dashboard/LocationMap";
import TopPagesChart from "../components/dashboard/TopPagesChart";
import PredictiveChart from "../components/dashboard/PredictiveChart";

export default function Dashboard() {
  const [dateRange, setDateRange] = useState("last30");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((o) => !o);
  const toggleDarkMode = () => {
    setDarkMode((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  return (
    <div
      className={`min-h-screen flex transition-colors ${
        darkMode ? "bg-[#121212] text-white" : "bg-[#f5f7fb] text-gray-900"
      }`}
    >
      <Sidebar isOpen={isSidebarOpen} />
      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[250px]" : "ml-0"
        }`}
      >
        <Header
          toggleSidebar={toggleSidebar}
          toggleDarkMode={toggleDarkMode}
          darkMode={darkMode}
          dateRange={dateRange}
          setDateRange={setDateRange}
        />

        <main className="p-4 md:p-6">
          {/* Vue d'ensemble - KPI */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              Vue d'ensemble
            </h2>
            <KpiCards dateRange={dateRange} />
          </section>

          {/* Analyse du trafic + Canaux */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            <div className="xl:col-span-2">
              <TrafficChart dateRange={dateRange} />
            </div>
            <div>
              <ChannelChart dateRange={dateRange} />
            </div>
          </div>

          {/* Analyse prédictive ML - Workshop 2 */}
          <section className="mb-6">
            <PredictiveChart />
          </section>

          {/* Top pages (barre horizontale) */}
          <section className="mb-6">
            <TopPagesChart dateRange={dateRange} />
          </section>

          {/* Performance campagnes + Sources + Carte */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <CampaignTable dateRange={dateRange} />
            </div>
            <div>
              <SourceTable dateRange={dateRange} />
            </div>
            <div>
              <LocationMap dateRange={dateRange} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
