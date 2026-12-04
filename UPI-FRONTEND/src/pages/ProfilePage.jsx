import { FiUser, FiMail, FiShield } from "react-icons/fi";
import useAuth from "../hooks/useAuth";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) return null;

  const initials = user.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-xl space-y-4">
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-signal-500 text-white text-xl font-bold flex items-center justify-center">
            {initials}
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{user.name}</p>
            <span className="inline-block mt-1">
              <Badge label={user.role === "admin" ? "Admin" : "Fraud Analyst"} kind="neutral" className="capitalize" />
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter dark:bg-white/5">
            <FiUser className="text-gray-400" size={16} />
            <div>
              <p className="text-xs text-gray-400">Full name</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter dark:bg-white/5">
            <FiMail className="text-gray-400" size={16} />
            <div>
              <p className="text-xs text-gray-400">Email address</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter dark:bg-white/5">
            <FiShield className="text-gray-400" size={16} />
            <div>
              <p className="text-xs text-gray-400">Role</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
