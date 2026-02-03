import { Bell, Search, Calendar, Sun, Moon } from "lucide-react";

interface HeaderProps {
  toggleSidebar: () => void;
  toggleDarkMode: () => void;
  darkMode: boolean;
  dateRange: string;
  setDateRange: (v: string) => void;
}

export default function Header({
  toggleSidebar,
  toggleDarkMode,
  darkMode,
  dateRange,
  setDateRange,
}: HeaderProps) {
  return (
    <header className="flex justify-between items-center px-4 md:px-6 h-[70px] bg-white dark:bg-[#1e1e1e] shadow-sm sticky top-0 z-[100] border-b border-transparent dark:border-[#333]">
      <div className="flex items-center gap-4 md:gap-5">
        <button
          type="button"
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#333] transition-all md:hidden"
          onClick={toggleSidebar}
          aria-label="Menu"
        >
          <div className="flex flex-col gap-1 w-6">
            <span className="h-0.5 bg-gray-800 dark:bg-white rounded w-5" />
            <span className="h-0.5 bg-gray-800 dark:bg-white rounded w-6" />
            <span className="h-0.5 bg-gray-800 dark:bg-white rounded w-4" />
          </div>
        </button>
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-[#2d2d2d] rounded-full pl-4 pr-4 py-2 gap-2 w-[200px] lg:w-[280px]">
          <Search size={18} className="text-gray-500 shrink-0" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-transparent border-none outline-none w-full text-sm dark:text-white placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-[#2d2d2d] rounded-full">
          <Calendar size={16} className="text-gray-600 dark:text-gray-400" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent border-none outline-none text-sm cursor-pointer dark:text-white"
          >
            <option value="today">Aujourd'hui</option>
            <option value="last7">7 derniers jours</option>
            <option value="last30">30 derniers jours</option>
            <option value="last90">90 derniers jours</option>
            <option value="custom">Personnalisé</option>
          </select>
        </div>

        <button
          type="button"
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#333] transition-all"
          onClick={toggleDarkMode}
          aria-label={darkMode ? "Mode clair" : "Mode sombre"}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          type="button"
          className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#333] transition-all"
        >
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-[18px] h-[18px] rounded-full bg-[#f72585] text-white text-[10px] flex items-center justify-center">
            3
          </span>
        </button>

        <div className="hidden sm:flex items-center gap-3 pl-2">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Bjaoui"
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold dark:text-white">
              Mohamed Aziz Bjaoui
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              AI Engineer
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
