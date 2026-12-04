import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-border-light dark:border-border-dark">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Page <span className="font-medium text-gray-900 dark:text-gray-200">{page}</span> of{" "}
        <span className="font-medium text-gray-900 dark:text-gray-200">{pages}</span>
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="p-2 rounded-lg border border-border-light dark:border-border-dark disabled:opacity-40 disabled:cursor-not-allowed hover:bg-surface-lighter dark:hover:bg-white/5"
          aria-label="Previous page"
        >
          <FiChevronLeft size={16} />
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pages}
          className="p-2 rounded-lg border border-border-light dark:border-border-dark disabled:opacity-40 disabled:cursor-not-allowed hover:bg-surface-lighter dark:hover:bg-white/5"
          aria-label="Next page"
        >
          <FiChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
