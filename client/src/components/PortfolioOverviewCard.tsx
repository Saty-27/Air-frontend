import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function PortfolioOverviewCard() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Increased tilt range to match the example (up to 18°)
    const rotateY = ((x - centerX) / centerX) * 18;
    const rotateX = ((centerY - y) / centerY) * 18;
    
    setMousePosition({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative w-full max-w-[900px] rounded-[22px] border border-white/20 bg-[#0B0F19]/80 backdrop-blur-[20px] p-8 overflow-hidden"
      style={{
        transformPerspective: 1200,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(108, 99, 255, 0.1)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        handleMouseLeave();
        setIsHovered(false);
      }}
      animate={{
        rotateX: mousePosition.x || (isHovered ? 2 : 5), // Default tilt: 5° X
        rotateY: mousePosition.y || (isHovered ? 2 : -8), // Default tilt: -8° Y
        y: isHovered ? -8 : 0,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      ></div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-[22px] shadow-[0_0_30px_rgba(108,99,255,0.3)] pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col lg:flex-row gap-8">
        {/* LEFT SIDE - DONUT CHART */}
        <div className="lg:w-1/2 flex items-center justify-center">
          <div className="relative h-64 w-64">
            {/* Donut Chart Rings */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
              {/* Outer ring - Purple */}
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#6D4BFF"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.85 }}
                transition={{ duration: 2, ease: "easeOut" }}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(109, 75, 255, 0.7))'
                }}
              />
              
              {/* Middle ring - Cyan */}
              <motion.circle
                cx="50"
                cy="50"
                r="30"
                fill="none"
                stroke="#00FFE7"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.65 }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(0, 255, 231, 0.7))'
                }}
              />
              
              {/* Inner ring - Teal */}
              <motion.circle
                cx="50"
                cy="50"
                r="20"
                fill="none"
                stroke="#00FFC6"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.45 }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(0, 255, 198, 0.7))'
                }}
              />
            </svg>
            
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-semibold text-white mb-1">Your Portfolio</div>
                <div className="text-3xl font-bold text-[#00FFE7] mb-1">+12.4%</div>
                <div className="text-sm text-gray-400">This Quarter</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* RIGHT SIDE - METRICS AND RECOMMENDATIONS */}
        <div className="lg:w-1/2">
          {/* Metrics */}
          <div className="space-y-6 mb-8">
            {/* Total Value */}
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Total Value</span>
                <span className="font-bold text-white">₹12,45,678</span>
              </div>
              <motion.div 
                className="w-full h-3 bg-gray-800 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              >
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#00FFE7] to-[#4B00FF] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.div>
              </motion.div>
            </div>
            
            {/* Risk Level */}
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Risk Level</span>
                <span className="font-bold text-yellow-400">Moderate</span>
              </div>
              <motion.div 
                className="w-full h-3 bg-gray-800 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              >
                <motion.div 
                  className="h-full bg-yellow-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "60%" }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                ></motion.div>
              </motion.div>
            </div>
            
            {/* Emotional Stability */}
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Emotional Stability</span>
                <span className="font-bold text-green-400">High</span>
              </div>
              <motion.div 
                className="w-full h-3 bg-gray-800 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
              >
                <motion.div 
                  className="h-full bg-green-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                ></motion.div>
              </motion.div>
            </div>
          </div>
          
          {/* Rebalancing Recommendations */}
          <div>
            <h4 className="font-bold mb-4 text-lg text-white">Rebalancing Recommendations</h4>
            <div className="space-y-4">
              {/* Increase tech allocation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(109, 75, 255, 0.4)"
                }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 backdrop-blur-sm"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-bold">⚡</span>
                </div>
                <div>
                  <div className="font-medium text-white">Increase tech allocation by 5%</div>
                  <div className="text-sm text-gray-400">By 5% for higher returns</div>
                </div>
              </motion.div>
              
              {/* Reduce energy exposure */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(0, 255, 198, 0.4)"
                }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-teal-500/10 to-green-500/10 border border-teal-500/20 backdrop-blur-sm"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-teal-500 to-green-500 flex items-center justify-center">
                  <span className="text-white font-bold">🧩</span>
                </div>
                <div>
                  <div className="font-medium text-white">Reduce energy exposure</div>
                  <div className="text-sm text-gray-400">By 3% to lower risk</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}