import { Brain } from "lucide-react";

// Simple placeholder component for the 3D brain
export default function Brain3D() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <Brain className="h-16 w-16 text-primary mx-auto mb-4" />
        <p className="text-lg font-semibold">3D Investment Brain</p>
        <p className="text-muted-foreground">Interactive visualization</p>
      </div>
    </div>
  );
}