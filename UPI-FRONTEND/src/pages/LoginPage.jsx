import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiShield, FiMail, FiLock, FiUser } from "react-icons/fi";
import useAuth from "../hooks/useAuth";
import useToast from "../hooks/useToast";
import Button from "../components/common/Button";

const LoginPage = () => {
  const { user, login, register, loading: authLoading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "analyst" });
  const [submitting, setSubmitting] = useState(false);

  if (!authLoading && user) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isRegisterMode) {
        await register(form.name, form.email, form.password, form.role);
        showToast("Account created successfully", "success");
      } else {
        await login(form.email, form.password);
        showToast("Welcome back", "success");
      }
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Something went wrong. Please try again.";
      showToast(message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-lighter dark:bg-surface-darker px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl shadow-lg p-8"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-signal-500 flex items-center justify-center mb-3">
            <FiShield className="text-white" size={22} />
          </div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">FinGuard AI</h1>
          <p className="text-xs text-gray-400 mt-1">Intelligent UPI Fraud Detection Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegisterMode && (
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                required
                value={form.name}
                onChange={handleChange("name")}
                placeholder="Full name"
                className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
              />
            </div>
          )}

          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="email"
              required
              value={form.email}
              onChange={handleChange("email")}
              placeholder="Email address"
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={handleChange("password")}
              placeholder="Password"
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
            />
          </div>

          {isRegisterMode && (
            <select
              value={form.role}
              onChange={handleChange("role")}
              className="w-full px-3 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
            >
              <option value="analyst">Fraud Analyst</option>
              <option value="admin">Admin</option>
            </select>
          )}

          <Button type="submit" loading={submitting} className="w-full">
            {isRegisterMode ? "Create account" : "Log in"}
          </Button>
        </form>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
          {isRegisterMode ? "Already have an account?" : "New to FinGuard AI?"}{" "}
          <button
            onClick={() => setIsRegisterMode((prev) => !prev)}
            className="text-signal-500 font-medium hover:underline"
          >
            {isRegisterMode ? "Log in" : "Create an account"}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
