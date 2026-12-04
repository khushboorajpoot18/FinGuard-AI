import { useState } from "react";
import { FiZap, FiTrash2 } from "react-icons/fi";
import { generateDemoData, resetDemoData } from "../../api/demoApi";
import useToast from "../../hooks/useToast";
import Button from "../common/Button";

// Lets analysts populate the platform with realistic demo transactions (or
// wipe them) without leaving the dashboard. Both actions call the real backend
// endpoints, then ask the parent to refresh everything on screen.
const DemoControls = ({ onDataChanged }) => {
  const { showToast } = useToast();
  const [generating, setGenerating] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const result = await generateDemoData();
      showToast(
        `Generated ${result.created} transactions (${result.flagged} flagged, ${result.casesCreated} cases created)`,
        "success"
      );
      await onDataChanged();
    } catch (error) {
      const message = error.response?.data?.message || "Failed to generate demo data";
      showToast(message, "error");
    } finally {
      setGenerating(false);
    }
  };

  const handleReset = async () => {
    const confirmed = window.confirm(
      "This will permanently delete all transactions, fraud cases, and behaviour profiles. User accounts are not affected. Continue?"
    );
    if (!confirmed) return;

    setResetting(true);
    try {
      await resetDemoData();
      showToast("Demo data has been reset", "success");
      await onDataChanged();
    } catch (error) {
      const message = error.response?.data?.message || "Failed to reset demo data";
      showToast(message, "error");
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={handleGenerate} loading={generating} disabled={resetting}>
        <FiZap size={15} /> Generate Demo Data
      </Button>
      <Button onClick={handleReset} loading={resetting} disabled={generating} variant="danger">
        <FiTrash2 size={15} /> Reset Demo Data
      </Button>
    </div>
  );
};

export default DemoControls;
