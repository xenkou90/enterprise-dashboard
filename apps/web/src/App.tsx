import { cn } from './lib/cn';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className={cn('text-4xl font-bold text-gray-900 mb-4')}>
          Tailwind is working
        </h1>
        <p className="text-gray-600">
          If you can see this styled, we're ready for Section 2.
        </p>
      </div>
    </div>
  );
}

export default App;