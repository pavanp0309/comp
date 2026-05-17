import { Component, type ComponentType, type ErrorInfo, type ReactNode } from 'react';
import { ErrorFallback, type FallbackProps } from './ErrorFallback';

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  FallbackComponent?: ComponentType<FallbackProps>;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  onReset?: () => void;
  resetKeys?: Array<string | number>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ComponentErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Component Error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && this.props.resetKeys) {
      if (prevProps.resetKeys?.some((key, index) => key !== this.props.resetKeys?.[index])) {
        this.reset();
      }
    }
  }

  reset = () => {
    this.props.onReset?.();
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const { fallback, FallbackComponent } = this.props;
      const error = this.state.error ?? new Error('Unknown error');
      const fallbackProps: FallbackProps = {
        error,
        resetErrorBoundary: this.reset,
      };

      // Priority: fallback (static) > FallbackComponent > default ErrorFallback
      if (fallback) {
        return fallback;
      }

      if (FallbackComponent) {
        return <FallbackComponent {...fallbackProps} />;
      }

      return <ErrorFallback {...fallbackProps} />;
    }

    return this.props.children;
  }
}
