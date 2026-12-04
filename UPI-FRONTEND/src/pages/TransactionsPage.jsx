
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { getTransactions, createTransaction } from "../api/transactionApi";
import useDebounce from "../hooks/useDebounce";
import useToast from "../hooks/useToast";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Pagination from "../components/common/Pagination";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionsTable from "../components/transactions/TransactionsTable";
import TransactionDetailsModal from "../components/transactions/TransactionDetailsModal";
import TransactionInputPanel from "../components/transactions/TransactionInputPanel";

const SAMPLE_MERCHANTS = [
  "Electronics Store",
  "Grocery Mart",
  "Fuel Station",
  "Online Wallet Top-up",
  "Crypto Exchange",
];

const SAMPLE_LOCATIONS = ["Mumbai", "Delhi", "Bengaluru", "Bhopal", "Pune"];

const TransactionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [riskLevel, setRiskLevel] = useState(searchParams.get("riskLevel") || "");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ transactions: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [generating, setGenerating] = useState(false);

  const debouncedSearch = useDebounce(search, 400);

  const loadTransactions = useCallback(async () => {
    setLoading(true);

    try {
      const params = { page, limit: 10 };
      if (riskLevel) params.riskLevel = riskLevel;

      const result = await getTransactions(params);

      const filtered = debouncedSearch
        ? result.transactions.filter((transaction) =>
            [
              transaction.customerId,
              transaction.merchant,
              transaction.transactionId,
            ]
              .join(" ")
              .toLowerCase()
              .includes(debouncedSearch.toLowerCase())
          )
        : result.transactions;

      setData({ ...result, transactions: filtered });
    } catch (error) {
      showToast("Failed to load transactions", "error");
    } finally {
      setLoading(false);
    }
  }, [page, riskLevel, debouncedSearch, showToast]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handleRiskLevelChange = (value) => {
    setRiskLevel(value);
    setPage(1);
    setSearchParams(value ? { riskLevel: value } : {});
  };

  const handleManualSubmit = async (transaction) => {
    try {
      await createTransaction(transaction);
      showToast("Transaction analyzed successfully", "success");
      setPage(1);
      await loadTransactions();
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        "Failed to analyze transaction";

      showToast(message, "error");
    }
  };

  const handleCSVSubmit = async (transactions) => {
    let successCount = 0;
    let failedCount = 0;

    for (const transaction of transactions) {
      try {
        await createTransaction(transaction);
        successCount += 1;
      } catch (error) {
        failedCount += 1;
      }
    }

    if (successCount > 0) {
      showToast(`${successCount} transaction(s) analyzed successfully`, "success");
    }

    if (failedCount > 0) {
      showToast(`${failedCount} transaction(s) could not be processed`, "error");
    }

    setPage(1);
    await loadTransactions();

    return { successCount, failedCount };
  };

  const handleGenerateTestTransaction = async () => {
    setGenerating(true);

    try {
      const amount = Math.floor(Math.random() * 60000) + 500;

      await createTransaction({
        customerId: `CUST${1000 + Math.floor(Math.random() * 20)}`,
        amount,
        merchant:
          SAMPLE_MERCHANTS[
            Math.floor(Math.random() * SAMPLE_MERCHANTS.length)
          ],
        location:
          SAMPLE_LOCATIONS[
            Math.floor(Math.random() * SAMPLE_LOCATIONS.length)
          ],
        device: `DEVICE-${Math.floor(Math.random() * 9000) + 1000}`,
      });

      showToast("Test transaction submitted for analysis", "success");
      await loadTransactions();
    } catch (error) {
      showToast("Failed to generate test transaction", "error");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-5">
      <TransactionInputPanel
        onManualSubmit={handleManualSubmit}
        onCsvSubmit={handleCSVSubmit}
      />

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <TransactionFilters
          search={search}
          onSearchChange={setSearch}
          riskLevel={riskLevel}
          onRiskLevelChange={handleRiskLevelChange}
        />

        <Button
          onClick={handleGenerateTestTransaction}
          loading={generating}
          variant="secondary"
          className="shrink-0"
        >
          <FiPlus size={15} /> Simulate Transaction
        </Button>
      </div>

      <Card>
        <TransactionsTable
          transactions={data.transactions}
          loading={loading}
          onRowClick={setSelectedTransaction}
        />
        <Pagination
          page={page}
          pages={data.pages}
          onPageChange={setPage}
        />
      </Card>

      <TransactionDetailsModal
        transaction={selectedTransaction}
        isOpen={!!selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
};

export default TransactionsPage;
