import React from 'react';
import { createRoot } from 'react-dom/client';
import PremiumDashboardCard from './components/PremiumDashboardCard';

function TestApp() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <PremiumDashboardCard />
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<TestApp />);