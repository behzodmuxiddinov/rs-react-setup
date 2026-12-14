import { Component, type ErrorInfo, type ReactNode } from 'react';

interface FallbackProps {
  error: Error;
  reset: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (props: FallbackProps) => ReactNode;
  onError?: (error: Error, info: ErrorInfo) => void;
  onReset?: () => void;
  resetKeys?: unknown[];
}

interface ErrorBoundaryState {
  error: Error | null;
}

const keysChanged = (a: unknown[] = [], b: unknown[] = []) =>
  a.length !== b.length || a.some((item, i) => !Object.is(item, b[i]));

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (this.props.onError) {
      this.props.onError(error, info);
      return;
    }
    console.error('[ErrorBoundary]', error, '\nComponent stack:', info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.error && keysChanged(prevProps.resetKeys, this.props.resetKeys)) {
      this.reset();
    }
  }

  reset = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const props = { error, reset: this.reset };
    return this.props.fallback ? this.props.fallback(props) : <DefaultFallback {...props} />;
  }
}

function DefaultFallback({ error, reset }: FallbackProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-space-4 rounded-xl border border-border bg-surface p-space-4"
    >
      <p className="font-semibold">Something went wrong.</p>
      {import.meta.env.DEV && (
        <pre className="max-w-full overflow-auto text-sm opacity-70">{error.message}</pre>
      )}
      <button
        type="button"
        onClick={reset}
        className="h-input cursor-pointer rounded-md bg-primary px-space-7 text-button font-semibold text-on-primary hover:bg-primary-hover"
      >
        Try again
      </button>
    </div>
  );
}
