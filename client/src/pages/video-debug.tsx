import React from 'react';
import VideoDebugTest from '@/components/VideoDebugTest';

export default function VideoDebugPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-3xl font-bold mb-8">Video Debug Page</h1>
      <VideoDebugTest />
    </div>
  );
}