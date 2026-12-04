// A simple pulsing placeholder block used while data is loading
const Skeleton = ({ className = "" }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-white/10 rounded-md ${className}`}
    />
  );
};

export const SkeletonCard = () => (
  <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-5 space-y-3">
    <Skeleton className="h-4 w-24" />
    <Skeleton className="h-8 w-32" />
    <Skeleton className="h-3 w-20" />
  </div>
);

export const SkeletonRow = () => (
  <div className="flex items-center gap-4 p-4 border-b border-border-light dark:border-border-dark">
    <Skeleton className="h-4 w-24" />
    <Skeleton className="h-4 w-20" />
    <Skeleton className="h-4 w-28" />
    <Skeleton className="h-4 w-16" />
    <Skeleton className="h-6 w-20 rounded-full ml-auto" />
  </div>
);

export default Skeleton;
