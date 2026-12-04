import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  getFraudCases,
  getFraudCaseById,
  claimFraudCase,
  addCaseNote,
  resolveFraudCase,
} from "../api/fraudApi";
import useToast from "../hooks/useToast";
import Card from "../components/common/Card";
import Select from "../components/common/Select";
import Pagination from "../components/common/Pagination";
import CaseList from "../components/fraud/CaseList";
import CaseDetails from "../components/fraud/CaseDetails";
import { RISK_LEVELS, CASE_STATUSES } from "../constants/riskLevels";

const FraudCasesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [riskLevel, setRiskLevel] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ cases: [], pages: 1 });
  const [loading, setLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState(null);
  const [claiming, setClaiming] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [addingNote, setAddingNote] = useState(false);

  const loadCases = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (status) params.status = status;
      if (riskLevel) params.riskLevel = riskLevel;

      const result = await getFraudCases(params);
      setData(result);
    } catch (error) {
      showToast("Failed to load fraud cases", "error");
    } finally {
      setLoading(false);
    }
  }, [page, status, riskLevel, showToast]);

  useEffect(() => {
    loadCases();
  }, [loadCases]);

  const handleSelectCase = async (fraudCase) => {
    try {
      const fullCase = await getFraudCaseById(fraudCase._id);
      setSelectedCase(fullCase);
    } catch (error) {
      showToast("Failed to load case details", "error");
    }
  };

  const refreshSelectedCase = async (id) => {
    const fullCase = await getFraudCaseById(id);
    setSelectedCase(fullCase);
  };

  const handleClaim = async () => {
    setClaiming(true);
    try {
      await claimFraudCase(selectedCase._id);
      await refreshSelectedCase(selectedCase._id);
      showToast("Case assigned to you", "success");
      loadCases();
    } catch (error) {
      showToast("Failed to claim case", "error");
    } finally {
      setClaiming(false);
    }
  };

  const handleResolve = async (resolution) => {
    setResolving(true);
    try {
      await resolveFraudCase(selectedCase._id, resolution);
      await refreshSelectedCase(selectedCase._id);
      showToast("Case resolved", "success");
      loadCases();
    } catch (error) {
      showToast("Failed to resolve case", "error");
    } finally {
      setResolving(false);
    }
  };

  const handleAddNote = async (text) => {
    setAddingNote(true);
    try {
      await addCaseNote(selectedCase._id, text);
      await refreshSelectedCase(selectedCase._id);
      showToast("Note added", "success");
    } catch (error) {
      showToast("Failed to add note", "error");
    } finally {
      setAddingNote(false);
    }
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
    setSearchParams(value ? { status: value } : {});
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <Select value={status} onChange={handleStatusChange} options={CASE_STATUSES} placeholder="All statuses" />
        <Select value={riskLevel} onChange={setRiskLevel} options={RISK_LEVELS} placeholder="All risk levels" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-2 overflow-hidden">
          <CaseList
            cases={data.cases}
            loading={loading}
            selectedId={selectedCase?._id}
            onSelect={handleSelectCase}
          />
          <Pagination page={page} pages={data.pages} onPageChange={setPage} />
        </Card>

        <Card className="lg:col-span-3">
          <CaseDetails
            fraudCase={selectedCase}
            onClaim={handleClaim}
            onResolve={handleResolve}
            onAddNote={handleAddNote}
            claiming={claiming}
            resolving={resolving}
            addingNote={addingNote}
          />
        </Card>
      </div>
    </div>
  );
};

export default FraudCasesPage;
