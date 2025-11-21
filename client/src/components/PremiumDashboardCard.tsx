import React from "react";

const PremiumDashboardCard = () => {
  return (
    <div className="relative w-[800px] h-[500px] rounded-[22px] overflow-hidden">
      <video 
        width="800" 
        height="500" 
        className="w-full h-full object-cover"
        autoPlay 
        loop 
        muted 
        playsInline
        controls
      >
        <source src="/AirvVIDEO.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default PremiumDashboardCard;