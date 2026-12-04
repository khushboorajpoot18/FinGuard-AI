import { useState, useEffect, useCallback } from "react";
import { FiActivity, FiAlertTriangle, FiFolder, FiCheckCircle } from "react-icons/fi";
import { getSummary, getRiskDistribution, getFraudTrend } from "../api/dashboardApi";
import { getTransactions } from "../api/transactionApi";
import useToast from "../hooks/useToast";
import Card from "../components/common/Card";
import { SkeletonCard } from "../components/common/Skeleton";
import StatCard from "../components/dashboard/StatCard";
import RiskLevelCards from "../components/dashboard/RiskLevelCards";
import RecentTransactionsTable from "../components/dashboard/RecentTransactionsTable";
import AIFraudAlerts from "../components/dashboard/AIFraudAlerts";
import QuickFilters from "../components/dashboard/QuickFilters";
import DemoControls from "../components/dashboard/DemoControls";
import RiskDistributionChart from "../components/charts/RiskDistributionChart";
import FraudTrendChart from "../components/charts/FraudTrendChart";

const DashboardPage = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [distribution, setDistribution] = useState(null);
  const [trend, setTrend] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);

  const loadDashboard = useCallback(
    async (isInitialLoad = false) => {
      if (isInitialLoad) setLoading(true);
      try {
        const [summaryData, distributionData, trendData, transactionsData] = await Promise.all([
          getSummary(),
          getRiskDistribution(),
          getFraudTrend(),
          getTransactions({ page: 1, limit: 8 }),
        ]);

        setSummary(summaryData);
        setDistribution(distributionData);
        setTrend(trendData);
        setRecentTransactions(transactionsData.transactions);
      } catch (error) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        if (isInitialLoad) setLoading(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    loadDashboard(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Populate the platform with realistic demo transactions, or start fresh.
        </p>
        <DemoControls onDataChanged={() => loadDashboard(false)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Transactions"
          value={summary?.totalTransactions ?? 0}
          icon={FiActivity}
          accentClass="text-signal-500 bg-signal-500/10"
        />
        <StatCard
          label="Flagged Transactions"
          value={summary?.flaggedTransactions ?? 0}
          icon={FiAlertTriangle}
          accentClass="text-orange-500 bg-orange-500/10"
        />
        <StatCard
          label="Open Cases"
          value={summary?.openCases ?? 0}
          icon={FiFolder}
          accentClass="text-amber-500 bg-amber-500/10"
        />
        <StatCard
          label="Resolved Cases"
          value={summary?.resolvedCases ?? 0}
          icon={FiCheckCircle}
          accentClass="text-emerald-500 bg-emerald-500/10"
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Quick Filters
        </p>
        <QuickFilters />
      </div>

      <RiskLevelCards distribution={distribution} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Risk Distribution
          </p>
          <RiskDistributionChart data={distribution} />
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Fraud Trend (Last 7 Days)
          </p>
          <FraudTrendChart data={trend} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Recent Transactions
          </p>
          <RecentTransactionsTable transactions={recentTransactions} />
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            AI Fraud Alerts
          </p>
          <AIFraudAlerts transactions={recentTransactions} />
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
