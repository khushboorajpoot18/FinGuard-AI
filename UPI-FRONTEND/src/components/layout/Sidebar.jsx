import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiList,
  FiShield,
  FiBarChart2,
  FiBell,
  FiUser,
  FiSettings,
} from "react-icons/fi";

export const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/transactions", label: "Transactions", icon: FiList },
  { to: "/fraud-cases", label: "Fraud Cases", icon: FiShield },
  { to: "/analytics", label: "Analytics", icon: FiBarChart2 },
  { to: "/notifications", label: "Notifications", icon: FiBell },
  { to: "/profile", label: "Profile", icon: FiUser },
  { to: "/settings", label: "Settings", icon: FiSettings },
];

const Sidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col w-60 shrink-0 h-screen sticky top-0 bg-white dark:bg-surface-dark border-r border-border-light dark:border-border-dark">
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-border-light dark:border-border-dark">
        <div className="w-8 h-8 rounded-lg bg-signal-500 flex items-center justify-center">
          <FiShield className="text-white" size={16} />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">
            FinGuard AI
          </p>
          <p className="text-[11px] text-gray-400 leading-tight">Fraud Risk Platform</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-signal-500/10 text-signal-500"
                  : "text-gray-600 dark:text-gray-400 hover:bg-surface-lighter dark:hover:bg-white/5"
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-border-light dark:border-border-dark">
        <p className="text-[11px] text-gray-400 leading-relaxed">
          Internal fraud monitoring tool. Transactions shown are analyzed via
          simulated UPI data.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
