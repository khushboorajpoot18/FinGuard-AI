import { useState, useEffect, useCallback } from "react";
import { getFraudCases } from "../api/fraudApi";

const READ_IDS_KEY = "finguard_read_notifications";

const getReadIds = () => {
  try {
    return JSON.parse(localStorage.getItem(READ_IDS_KEY)) || [];
  } catch {
    return [];
  }
};

// FinGuard's backend doesn't have a dedicated notifications endpoint, so we
// derive notifications from open High/Critical fraud cases instead — these
// are exactly the transactions an analyst needs to be alerted about.
const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const readIds = getReadIds();
      const [highRes, criticalRes] = await Promise.all([
        getFraudCases({ status: "Open", riskLevel: "High", limit: 20 }),
        getFraudCases({ status: "Open", riskLevel: "Critical", limit: 20 }),
      ]);

      const combined = [...highRes.cases, ...criticalRes.cases]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((fraudCase) => ({
          id: fraudCase._id,
          title:
            fraudCase.riskLevel === "Critical"
              ? "Critical risk transaction flagged"
              : "High risk transaction flagged",
          message: `Customer ${fraudCase.customerId} — risk score ${fraudCase.riskScore}/100. ${
            fraudCase.reasons?.[0] || "Review the case for details."
          }`,
          riskLevel: fraudCase.riskLevel,
          createdAt: fraudCase.createdAt,
          isRead: readIds.includes(fraudCase._id),
        }));

      setNotifications(combined);
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAsRead = (id) => {
    const readIds = getReadIds();
    if (!readIds.includes(id)) {
      localStorage.setItem(READ_IDS_KEY, JSON.stringify([...readIds, id]));
    }
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    const allIds = notifications.map((n) => n.id);
    localStorage.setItem(READ_IDS_KEY, JSON.stringify(allIds));
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return { notifications, loading, unreadCount, markAsRead, markAllAsRead, refresh: loadNotifications };
};

export default useNotifications;
