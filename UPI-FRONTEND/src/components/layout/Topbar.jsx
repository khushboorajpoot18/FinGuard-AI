import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiMenu, FiSun, FiMoon, FiBell, FiLogOut, FiUser, FiSettings } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";
import useNotifications from "../../hooks/useNotifications";

const Topbar = ({ onMenuClick, title }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { unreadCount } = useNotifications();
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 bg-white/80 dark:bg-surface-dark/80 backdrop-blur border-b border-border-light dark:border-border-dark">
      <div className="flex items-center gap-3">
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-surface-lighter dark:hover:bg-white/5"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <FiMenu size={20} className="text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-surface-lighter dark:hover:bg-white/5 text-gray-600 dark:text-gray-300"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        <button
          onClick={() => navigate("/notifications")}
          className="relative p-2 rounded-lg hover:bg-surface-lighter dark:hover:bg-white/5 text-gray-600 dark:text-gray-300"
          aria-label="Notifications"
        >
          <FiBell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-surface-lighter dark:hover:bg-white/5"
          >
            <div className="w-8 h-8 rounded-full bg-signal-500 text-white text-xs font-semibold flex items-center justify-center">
              {initials || <FiUser size={14} />}
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-lg py-1">
              <div className="px-3 py-2 border-b border-border-light dark:border-border-dark">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-400 truncate">{user?.role}</p>
              </div>
              <button
                onClick={() => {
                  navigate("/profile");
                  setProfileOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-surface-lighter dark:hover:bg-white/5"
              >
                <FiUser size={15} /> Profile
              </button>
              <button
                onClick={() => {
                  navigate("/settings");
                  setProfileOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-surface-lighter dark:hover:bg-white/5"
              >
                <FiSettings size={15} /> Settings
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10"
              >
                <FiLogOut size={15} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
