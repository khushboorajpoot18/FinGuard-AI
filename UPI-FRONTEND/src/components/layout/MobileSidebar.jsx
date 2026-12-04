import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiShield, FiX } from "react-icons/fi";
import { NAV_ITEMS } from "./Sidebar";

const MobileSidebar = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 lg:hidden bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="w-64 h-full bg-white dark:bg-surface-dark border-r border-border-light dark:border-border-dark"
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: "tween", duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-border-light dark:border-border-dark">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-signal-500 flex items-center justify-center">
                  <FiShield className="text-white" size={16} />
                </div>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">FinGuard AI</p>
              </div>
              <button onClick={onClose} aria-label="Close menu">
                <FiX size={20} className="text-gray-500" />
              </button>
            </div>
            <nav className="px-3 py-4 space-y-1">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onClose}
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
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;
