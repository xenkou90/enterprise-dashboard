import { ThemeToggle } from './features/theme';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="bg-surface border border-border-default rounded-xl p-8 shadow-sm max-w-md w-full">
        <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-text-primary">
          Theme system active
        </h1>
        <ThemeToggle />
        </div>
        <p className="text-text-secondary mb-6">
          Click the icon to toggle. Refresh the page — your choice persists.
        </p>

        <div className="flex gap-2 mb-6">
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-brand text-brand-foreground">
            Brand
          </span>
          <span className="px-3 py-1 rounded-full text-sm font-medium text-success border border-border-default">
            Success
          </span>
          <span className="px-3 py-1 rounded-full text-sm font-medium text-warning border border-border-default">
            Warning
          </span>
          <span className="px-3 py-1 rounded-full text-sm font-medium text-danger border border-border-default">
            Danger
          </span>
        </div>

        <button className="w-full py-2 rounded-lg bg-brand hover:bg-brand-hover text-brand-foreground font-medium transition-colors">
          Primary action
        </button>
      </div>
    </div>
  );
}

export default App;