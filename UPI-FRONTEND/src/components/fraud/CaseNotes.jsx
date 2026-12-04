import { useState } from "react";
import { FiSend } from "react-icons/fi";
import Button from "../common/Button";
import { formatDateTime } from "../../utils/formatters";

const CaseNotes = ({ notes, onAddNote, submitting }) => {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await onAddNote(text.trim());
    setText("");
  };

  return (
    <div>
      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
        Investigation Notes
      </p>

      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {notes?.length > 0 ? (
          notes.map((note, i) => (
            <div key={i} className="bg-surface-lighter dark:bg-white/5 rounded-lg p-3">
              <p className="text-sm text-gray-700 dark:text-gray-300">{note.text}</p>
              <p className="text-xs text-gray-400 mt-1.5">
                {note.addedBy?.name || "Analyst"} · {formatDateTime(note.addedAt)}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-400">No notes added yet.</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add an investigation note..."
          className="flex-1 px-3 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
        />
        <Button type="submit" loading={submitting} disabled={!text.trim()}>
          <FiSend size={14} />
        </Button>
      </form>
    </div>
  );
};

export default CaseNotes;
