import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle, FiXCircle, FiInfo } from "react-icons/fi";

const ICONS = {
  success: <FiCheckCircle className="text-emerald-500" size={18} />,
  error: <FiXCircle className="text-red-500" size={18} />,
  info: <FiInfo className="text-signal-500" size={18} />,
};

const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-xs">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className="flex items-start gap-2.5 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-lg rounded-xl p-3.5 cursor-pointer"
            onClick={() => removeToast(toast.id)}
          >
            {ICONS[toast.type]}
            <p className="text-sm text-gray-800 dark:text-gray-200 flex-1">{toast.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
