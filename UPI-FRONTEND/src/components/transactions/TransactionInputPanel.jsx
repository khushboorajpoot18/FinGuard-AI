
import { useRef, useState } from "react";
import { FiUpload, FiPlusCircle, FiFileText } from "react-icons/fi";

const initialForm = {
  customerId: "",
  amount: "",
  merchant: "",
  location: "",
  device: "",
  timestamp: "",
};

// Handles commas inside quoted CSV values.
const parseCSVLine = (line) => {
  const values = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"' && line[i + 1] === '"' && insideQuotes) {
      current += '"';
      i += 1;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      values.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current.trim());
  return values;
};

const parseCSV = (text) => {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim());

  if (lines.length < 2) {
    throw new Error("CSV must contain a header and at least one data row.");
  }

  const headers = parseCSVLine(lines[0]).map((header) =>
    header.trim().toLowerCase()
  );

  const requiredHeaders = [
    "customerid",
    "amount",
    "merchant",
    "location",
    "device",
  ];

  const missingHeaders = requiredHeaders.filter(
    (header) => !headers.includes(header)
  );

  if (missingHeaders.length) {
    throw new Error(`Missing CSV columns: ${missingHeaders.join(", ")}`);
  }

  const rows = [];
  const errors = [];

  lines.slice(1).forEach((line, index) => {
    const values = parseCSVLine(line);
    const row = {};

    headers.forEach((header, columnIndex) => {
      row[header] = values[columnIndex] ?? "";
    });

    const transaction = {
      customerId: row.customerid?.trim(),
      amount: Number(row.amount),
      merchant: row.merchant?.trim(),
      location: row.location?.trim(),
      device: row.device?.trim(),
    };

    const rowNumber = index + 2;

    if (
      !transaction.customerId ||
      !transaction.merchant ||
      !transaction.location ||
      !transaction.device ||
      !Number.isFinite(transaction.amount) ||
      transaction.amount <= 0
    ) {
      errors.push(`Row ${rowNumber}: missing or invalid required values.`);
      return;
    }

    if (row.timestamp?.trim()) {
      const date = new Date(row.timestamp.trim());

      if (Number.isNaN(date.getTime())) {
        errors.push(`Row ${rowNumber}: invalid timestamp.`);
        return;
      }

      transaction.timestamp = date.toISOString();
    }

    rows.push(transaction);
  });

  return { rows, errors };
};

const TransactionInputPanel = ({ onManualSubmit, onCsvSubmit }) => {
  const [form, setForm] = useState(initialForm);
  const [manualLoading, setManualLoading] = useState(false);
  const [csvLoading, setCsvLoading] = useState(false);
  const [csvRows, setCsvRows] = useState([]);
  const [csvErrors, setCsvErrors] = useState([]);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleManualSubmit = async (event) => {
    event.preventDefault();
    setManualLoading(true);

    try {
      const payload = {
        customerId: form.customerId.trim(),
        amount: Number(form.amount),
        merchant: form.merchant.trim(),
        location: form.location.trim(),
        device: form.device.trim(),
      };

      if (form.timestamp) {
        payload.timestamp = new Date(form.timestamp).toISOString();
      }

      await onManualSubmit(payload);
      setForm(initialForm);
    } finally {
      setManualLoading(false);
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];

    setCsvRows([]);
    setCsvErrors([]);
    setFileName("");

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setCsvErrors(["Please select a .csv file."]);
      event.target.value = "";
      return;
    }

    try {
      const text = await file.text();
      const result = parseCSV(text);

      setCsvRows(result.rows);
      setCsvErrors(result.errors);
      setFileName(file.name);
    } catch (error) {
      setCsvErrors([error.message || "Could not read this CSV file."]);
    }
  };

  const handleCSVSubmit = async () => {
    if (!csvRows.length) return;

    setCsvLoading(true);

    try {
      await onCsvSubmit(csvRows);
      setCsvRows([]);
      setCsvErrors([]);
      setFileName("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } finally {
      setCsvLoading(false);
    }
  };

  const downloadTemplate = () => {
    const csv =
      "customerId,amount,merchant,location,device,timestamp\n" +
      "CUST1001,2500,Grocery Mart,Bhopal,DEVICE1001,2026-12-04T10:30:00\n" +
      "CUST1002,75000,Crypto Exchange,Delhi,DEVICE2002,2026-12-04T23:45:00";

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "finguard_transactions_template.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      {/* Manual transaction entry */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex items-center gap-2">
          <FiPlusCircle className="text-blue-600" size={20} />
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Add Transaction Manually
            </h2>
            <p className="text-xs text-gray-500">
              Enter transaction details for fraud analysis
            </p>
          </div>
        </div>

        <form onSubmit={handleManualSubmit} className="space-y-3">
          <div>
            <label className={labelClass}>Customer ID *</label>
            <input
              className={inputClass}
              name="customerId"
              value={form.customerId}
              onChange={handleChange}
              placeholder="e.g. CUST1001"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Amount (₹) *</label>
            <input
              className={inputClass}
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="e.g. 2500"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Merchant *</label>
            <input
              className={inputClass}
              name="merchant"
              value={form.merchant}
              onChange={handleChange}
              placeholder="e.g. Grocery Mart"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Location *</label>
            <input
              className={inputClass}
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Bhopal"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Device ID *</label>
            <input
              className={inputClass}
              name="device"
              value={form.device}
              onChange={handleChange}
              placeholder="e.g. DEVICE1001"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Transaction Date & Time</label>
            <input
              className={inputClass}
              name="timestamp"
              type="datetime-local"
              value={form.timestamp}
              onChange={handleChange}
            />
            <p className="mt-1 text-xs text-gray-500">
              Optional. Current time is used if left empty.
            </p>
          </div>

          <button
            type="submit"
            disabled={manualLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiPlusCircle size={16} />
            {manualLoading ? "Analyzing..." : "Analyze Transaction"}
          </button>
        </form>
      </section>

      {/* CSV upload */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex items-center gap-2">
          <FiUpload className="text-blue-600" size={20} />
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Upload Transactions CSV
            </h2>
            <p className="text-xs text-gray-500">
              Import multiple transactions for analysis
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={downloadTemplate}
          className="mb-4 text-sm font-medium text-blue-600 hover:underline"
        >
          Download sample CSV template
        </button>

        <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center dark:border-gray-700">
          <FiFileText className="mx-auto mb-2 text-gray-400" size={32} />
          <p className="mb-1 text-sm font-medium text-gray-800 dark:text-gray-200">
            Choose a CSV file
          </p>
          <p className="mb-4 text-xs text-gray-500">
            Required columns: customerId, amount, merchant, location, device
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-medium file:text-blue-700 hover:file:bg-blue-100 dark:text-gray-300"
          />
        </div>

        {fileName && (
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            Selected: <strong>{fileName}</strong>
          </p>
        )}

        {csvRows.length > 0 && (
          <div className="mt-4 rounded-lg bg-blue-50 p-3 dark:bg-blue-950/30">
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">
              {csvRows.length} valid transaction(s) ready
            </p>
            <p className="mt-1 text-xs text-blue-700 dark:text-blue-400">
              These rows will be submitted one by one for risk analysis.
            </p>
          </div>
        )}

        {csvErrors.length > 0 && (
          <div className="mt-3 max-h-32 overflow-y-auto rounded-lg bg-red-50 p-3 dark:bg-red-950/30">
            <p className="mb-1 text-sm font-semibold text-red-700 dark:text-red-300">
              CSV validation issues
            </p>
            {csvErrors.map((error, index) => (
              <p key={index} className="text-xs text-red-600 dark:text-red-400">
                {error}
              </p>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={handleCSVSubmit}
          disabled={!csvRows.length || csvLoading}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiUpload size={16} />
          {csvLoading
            ? "Processing CSV..."
            : `Analyze ${csvRows.length || ""} Transactions`}
        </button>
      </section>
    </div>
  );
};

export default TransactionInputPanel;
