import React from "react";
import PremiumDashboardCard from "@/components/PremiumDashboardCard";

export default function SimpleLandingPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">A.I.R. Landing Page Test</h1>
        <PremiumDashboardCard />
      </div>
    </div>
  );
}