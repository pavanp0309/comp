import type { Route } from './+types/home';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'X1 Design System - Playground' },
    { name: 'description', content: 'Testing environment for X1 Design System components' },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-accent flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 py-8 text-center">
        <h1 className="text-4xl font-bold text-default mb-4">X1 Design System Playground</h1>
        <p className="text-lg text-subtle mb-8">
          Testing environment for DataTable and other components
        </p>
      </div>
    </div>
  );
}
