import { Component } from "react";
import { FiAlertTriangle } from "react-icons/fi";

// Catches JavaScript errors anywhere in its child component tree and shows a
// fallback UI instead of crashing the whole app.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("FinGuard AI encountered an error:", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-surface-lighter dark:bg-surface-darker px-4">
          <div className="text-center max-w-sm">
            <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <FiAlertTriangle size={26} className="text-red-500" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Something went wrong
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              FinGuard AI ran into an unexpected error. Reloading the page usually fixes this.
            </p>
            <button
              onClick={this.handleReload}
              className="mt-5 px-4 py-2 rounded-lg bg-signal-500 hover:bg-signal-600 text-white text-sm font-medium"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
