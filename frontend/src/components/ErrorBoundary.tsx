import React from 'react';

type Props = { children: React.ReactNode; title?: string };
type State = { error: Error | null };

/** Keeps one failed contract panel from taking down the dashboard shell. */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State { return { error }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) { console.error('Contract invocation boundary caught an error', error, info.componentStack); }
  reset = () => this.setState({ error: null });
  render() {
    if (!this.state.error) return this.props.children;
    return <section role="alert" aria-live="assertive" className="glass-panel" data-testid="contract-error-boundary"><h2>{this.props.title ?? 'Contract invocation failed'}</h2><p>The invocation panel recovered without losing the rest of the dashboard.</p><button type="button" onClick={this.reset}>Retry panel</button></section>;
  }
}
export default ErrorBoundary;
