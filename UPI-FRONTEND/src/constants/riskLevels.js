// Central place for anything related to risk levels, so colors and labels
// stay consistent everywhere in the app (badges, charts, cards).
export const RISK_LEVELS = ["Low", "Medium", "High", "Critical"];

export const RISK_COLORS = {
  Low: "#16a34a",
  Medium: "#d97706",
  High: "#ea580c",
  Critical: "#dc2626",
};

export const RISK_BG_CLASSES = {
  Low: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30",
  Medium: "bg-amber-500/10 text-amber-500 border-amber-500/30",
  High: "bg-orange-500/10 text-orange-500 border-orange-500/30",
  Critical: "bg-red-500/10 text-red-500 border-red-500/30",
};

export const CASE_STATUSES = ["Open", "In Progress", "Resolved"];

export const CASE_STATUS_CLASSES = {
  Open: "bg-signal-500/10 text-signal-500 border-signal-500/30",
  "In Progress": "bg-amber-500/10 text-amber-500 border-amber-500/30",
  Resolved: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30",
};

export const RESOLUTIONS = ["Confirmed Fraud", "False Positive", "Escalated"];
