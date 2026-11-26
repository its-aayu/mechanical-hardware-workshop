import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, buttonClasses } from '@/components/common/Button';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application error:', error, errorInfo);
  }

  handleRefresh = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="max-w-md text-center">
            <AlertTriangle className="mx-auto mb-5 h-12 w-12 text-orange-500" />

            <h1 className="mb-3 text-2xl font-bold">
              Something went wrong
            </h1>

            <p className="mb-6 text-gray-600">
              We encountered an unexpected error. Please refresh the page.
              If the problem continues, contact our support team.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <Button onClick={this.handleRefresh}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh page
              </Button>

              <Link to="/" className={buttonClasses('outline')}>
                Back to Home
              </Link>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}