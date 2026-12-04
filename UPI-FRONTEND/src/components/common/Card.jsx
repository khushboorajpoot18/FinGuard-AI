// A simple reusable surface card used across the whole dashboard
const Card = ({ children, className = "", ...props }) => {
  return (
    <div
      className={`bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
