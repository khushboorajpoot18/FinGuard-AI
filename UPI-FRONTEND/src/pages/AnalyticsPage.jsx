import { useState, useEffect } from "react";
import { getAnalyticsBreakdown } from "../api/analyticsApi";
import useToast from "../hooks/useToast";
import Card from "../components/common/Card";
import { SkeletonCard } from "../components/common/Skeleton";
import MonthlyTrendChart from "../components/charts/MonthlyTrendChart";
import FraudByCityChart from "../components/charts/FraudByCityChart";
import FraudByMerchantChart from "../components/charts/FraudByMerchantChart";
import RiskScoreHistogram from "../components/charts/RiskScoreHistogram";

const AnalyticsPage = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      setLoading(true);
      try {
        const data = await getAnalyticsBreakdown();
        setAnalytics(data);
      } catch (error) {
        showToast("Failed to load analytics", "error");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, [showToast]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-gray-400">
        Based on the most recent {analytics.sampleSize} transactions analyzed by the fraud engine.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Monthly Fraud Trend
          </p>
          <MonthlyTrendChart data={analytics.monthlyTrend} />
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Risk Score Distribution
          </p>
          <RiskScoreHistogram data={analytics.riskScoreHistogram} />
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Fraud by City
          </p>
          <FraudByCityChart data={analytics.fraudByCity} />
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Fraud by Merchant
          </p>
          <FraudByMerchantChart data={analytics.fraudByMerchant} />
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
