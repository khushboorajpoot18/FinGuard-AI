import { useState } from "react";
import { FiSun, FiMoon, FiBell, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";
import useToast from "../hooks/useToast";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [emailAlerts, setEmailAlerts] = useState(
    () => localStorage.getItem("finguard_email_alerts") !== "false"
  );

  const handleToggleEmailAlerts = () => {
    const next = !emailAlerts;
    setEmailAlerts(next);
    localStorage.setItem("finguard_email_alerts", String(next));
    showToast(next ? "Email alerts enabled" : "Email alerts disabled", "info");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="max-w-xl space-y-4">
      <Card className="p-5">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Appearance</p>
        <div className="flex items-center justify-between p-3 rounded-lg bg-surface-lighter dark:bg-white/5">
          <div className="flex items-center gap-3">
            {theme === "dark" ? (
              <FiMoon className="text-gray-400" size={16} />
            ) : (
              <FiSun className="text-gray-400" size={16} />
            )}
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Theme</p>
              <p className="text-xs text-gray-400 capitalize">{theme} mode</p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className="relative w-11 h-6 rounded-full bg-signal-500 transition-colors"
          >
            <span
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                theme === "dark" ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Notifications</p>
        <div className="flex items-center justify-between p-3 rounded-lg bg-surface-lighter dark:bg-white/5">
          <div className="flex items-center gap-3">
            <FiBell className="text-gray-400" size={16} />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Email alerts</p>
              <p className="text-xs text-gray-400">Get notified about new High/Critical cases</p>
            </div>
          </div>
          <button
            onClick={handleToggleEmailAlerts}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              emailAlerts ? "bg-signal-500" : "bg-gray-300 dark:bg-white/10"
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                emailAlerts ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Account</p>
        <Button variant="danger" onClick={handleLogout}>
          <FiLogOut size={15} /> Log out
        </Button>
      </Card>
    </div>
  );
};

export default SettingsPage;
