import {
  Home,
  BarChart3,
  TrendingUp,
  Users,
  Mail,
  Settings,
  LogOut,
  HelpCircle,
  FileText,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
}

const menuItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: BarChart3, label: "Analytics" },
  { icon: TrendingUp, label: "Campaigns" },
  { icon: Users, label: "Audience" },
  { icon: Mail, label: "Email Marketing" },
  { icon: FileText, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-white dark:bg-[#1e1e1e] shadow-lg z-[1000] transition-all duration-300 flex flex-col overflow-y-auto border-r border-transparent dark:border-[#333] ${
        isOpen ? "w-[250px] p-5" : "w-0 p-0 overflow-hidden"
      }`}
    >
      <div className="pb-6 border-b border-gray-200 dark:border-[#333]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4361ee] to-[#3a0ca3] flex items-center justify-center text-white font-bold text-xl">
            M
          </div>
          <span className="text-lg font-bold text-gray-800 dark:text-white">
            MarketingDash
          </span>
        </div>
      </div>

      <nav className="flex-1 py-6">
        <h3 className="text-[11px] uppercase text-gray-500 dark:text-gray-400 tracking-wider mb-3">
          MAIN MENU
        </h3>
        <ul className="flex flex-col gap-1">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  item.active
                    ? "bg-gradient-to-r from-[#4361ee]/10 to-[#4361ee]/5 text-[#4361ee] font-medium dark:from-[#4361ee]/20 dark:to-transparent"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#2d2d2d] hover:text-[#4361ee]"
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pt-6 border-t border-gray-200 dark:border-[#333]">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-100 dark:bg-[#2d2d2d] p-3 rounded-lg text-center">
            <span className="block text-xl font-bold text-[#4361ee]">24</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Campagnes
            </span>
          </div>
          <div className="bg-gray-100 dark:bg-[#2d2d2d] p-3 rounded-lg text-center">
            <span className="block text-xl font-bold text-[#4361ee]">
              12.5K
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Visites
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2d2d2d] text-gray-600 dark:text-gray-300 text-left w-full"
          >
            <HelpCircle size={18} />
            <span>Aide</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-left w-full"
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
