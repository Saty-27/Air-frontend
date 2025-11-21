import React from 'react';
import PremiumDashboardCard from '../components/PremiumDashboardCard';

export default function VideoComponentTest() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8 text-white">Premium Dashboard Card Test</h1>
        <PremiumDashboardCard />
      </div>
    </div>
  );
}