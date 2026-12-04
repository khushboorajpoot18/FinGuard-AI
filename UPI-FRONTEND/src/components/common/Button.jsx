const VARIANT_CLASSES = {
  primary: "bg-signal-500 hover:bg-signal-600 text-white",
  secondary:
    "bg-transparent border border-border-light dark:border-border-dark text-gray-700 dark:text-gray-200 hover:bg-surface-lighter dark:hover:bg-white/5",
  danger: "bg-red-600 hover:bg-red-700 text-white",
  ghost: "bg-transparent hover:bg-surface-lighter dark:hover:bg-white/5 text-gray-600 dark:text-gray-300",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  loading = false,
  ...props
}) => {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
};

export default Button;
