import { useState } from "react";
import { useLocation } from "wouter";
import SimpleBrain3D from "@/components/SimpleBrain3D";

export default function BrainTest() {
  const [, setLocation] = useLocation();
  
  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-3xl font-bold mb-8 text-white">Brain 3D Test</h1>
      <div className="w-full h-96 bg-gray-900 rounded-2xl p-4">
        <SimpleBrain3D />
      </div>
    </div>
  );
}