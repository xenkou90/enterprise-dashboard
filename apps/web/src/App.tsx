import { AppRoutes } from './app/router';
import { ThemeToggle } from './features/theme';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <main className="p-8">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;