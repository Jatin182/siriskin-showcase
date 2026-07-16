import { Component } from 'react';

// Catches render crashes anywhere below it and shows a graceful fallback
// instead of a blank black page.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[SIRISKIN] Render error:', error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    // Reset when the user navigates away from the broken page
    if (this.state.hasError && prevProps.locationKey !== this.props.locationKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="font-cormorant text-champagne text-5xl font-light">✦</p>
          <p className="font-cormorant text-ivory text-3xl font-light">Something went wrong</p>
          <p className="font-jost text-stone text-sm max-w-sm">
            An unexpected error occurred on this page. It's been logged — try going back home.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={() => { this.setState({ hasError: false }); window.location.href = '/'; }}
              className="btn-luxury btn-luxury-gold text-[10px] px-8"
            >
              GO HOME
            </button>
            <button
              onClick={() => window.location.reload()}
              className="font-jost text-[10px] tracking-[0.2em] uppercase text-champagne border-b border-champagne/40 pb-0.5 hover:border-champagne transition-colors"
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
