import { useNavigate } from "react-router-dom";
import { FiShieldOff } from "react-icons/fi";
import Button from "../components/common/Button";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-lighter dark:bg-surface-darker px-4">
      <div className="text-center max-w-sm">
        <div className="w-14 h-14 rounded-full bg-signal-500/10 flex items-center justify-center mx-auto mb-4">
          <FiShieldOff size={26} className="text-signal-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">404</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          This page doesn't exist or may have been moved.
        </p>
        <Button onClick={() => navigate("/")} className="mt-5">
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
