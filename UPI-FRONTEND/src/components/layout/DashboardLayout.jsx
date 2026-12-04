import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileSidebar from "./MobileSidebar";
import Topbar from "./Topbar";

const PAGE_TITLES = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/fraud-cases": "Fraud Cases",
  "/analytics": "Analytics",
  "/notifications": "Notifications",
  "/profile": "Profile",
  "/settings": "Settings",
};

const getTitle = (pathname) => {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith("/transactions/")) return "Transaction Details";
  return "FinGuard AI";
};

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-surface-lighter dark:bg-surface-darker">
      <Sidebar />
      <MobileSidebar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 min-w-0">
        <Topbar onMenuClick={() => setMobileOpen(true)} title={getTitle(location.pathname)} />
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
