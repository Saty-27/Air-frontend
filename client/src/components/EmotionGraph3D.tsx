import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface EmotionGraph3DProps {
  emotionLevel: number; // 0-100
  onEmotionChange?: (level: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export function EmotionGraph3D({ emotionLevel, onEmotionChange }: EmotionGraph3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  
  // Map emotion to color and label
  const getEmotionData = (level: number) => {
    if (level < 25) {
      return { 
        color: '#FF4F81', 
        secondaryColor: '#FF6B9D',
        label: 'Fear 😨', 
        glow: 0.5,
        message: 'High fear detected. Portfolio rebalancing suggested.' 
      };
    } else if (level < 50) {
      return { 
        color: '#6C63FF', 
        secondaryColor: '#8B84FF',
        label: 'Neutral 😐', 
        glow: 0.3,
        message: 'Stable market conditions. Holding positions recommended.' 
      };
    } else if (level < 75) {
      return { 
        color: '#00F5A0', 
        secondaryColor: '#33F7B5',
        label: 'Positive 😊', 
        glow: 0.7,
        message: 'Positive sentiment. Growth opportunities identified.' 
      };
    } else {
      return { 
        color: '#FFD700', 
        secondaryColor: '#FFE55C',
        label: 'Euphoria 🚀', 
        glow: 0.9,
        message: 'Extreme optimism. Risk of market correction increasing.' 
      };
    }
  };

  const emotionData = getEmotionData(emotionLevel);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    };
    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const animate = () => {
      const width = canvas.getBoundingClientRect().width;
      const height = canvas.getBoundingClientRect().height;
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      
      time += 0.01;
      
      // Draw glowing background gradient
      const bgGradient = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, width / 2
      );
      bgGradient.addColorStop(0, `${emotionData.color}10`);
      bgGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Generate wave path with 3D perspective
      const points: {x: number, y: number}[] = [];
      const segments = 80;
      const amplitude = (emotionLevel / 100) * (height * 0.25);
      const frequency = 0.015;
      const perspective = 0.4; // 3D depth effect
      
      for (let i = 0; i <= segments; i++) {
        const x = (i / segments) * width;
        const progress = i / segments;
        
        // Multiple wave layers for depth
        const wave1 = Math.sin(progress * Math.PI * 4 + time) * amplitude;
        const wave2 = Math.sin(progress * Math.PI * 6 - time * 1.5) * (amplitude * 0.5);
        const wave3 = Math.sin(progress * Math.PI * 8 + time * 0.8) * (amplitude * 0.3);
        
        // 3D perspective scaling
        const depth = Math.sin(progress * Math.PI) * perspective;
        const y = height / 2 + (wave1 + wave2 + wave3) * (1 + depth);
        
        points.push({ x, y });
      }

      // Draw glowing line with gradient
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      
      // Create gradient along the line
      const lineGradient = ctx.createLinearGradient(0, 0, width, 0);
      lineGradient.addColorStop(0, emotionData.color);
      lineGradient.addColorStop(0.5, emotionData.secondaryColor);
      lineGradient.addColorStop(1, emotionData.color);
      
      // Draw thick glowing line
      ctx.strokeStyle = lineGradient;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 20 * emotionData.glow;
      ctx.shadowColor = emotionData.color;
      ctx.stroke();
      
      // Draw second layer for extra glow
      ctx.strokeStyle = `${emotionData.color}40`;
      ctx.lineWidth = 12;
      ctx.shadowBlur = 40 * emotionData.glow;
      ctx.stroke();

      // Spawn and update particles
      if (Math.random() < 0.3) {
        const pointIndex = Math.floor(Math.random() * points.length);
        const point = points[pointIndex];
        particlesRef.current.push({
          x: point.x,
          y: point.y,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 1
        });
      }

      // Draw particles
      particlesRef.current = particlesRef.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.01;
        
        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `${emotionData.color}${Math.floor(p.life * 255).toString(16).padStart(2, '0')}`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = emotionData.color;
          ctx.fill();
          return true;
        }
        return false;
      });

      // Draw grid lines for depth
      ctx.strokeStyle = '#ffffff08';
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;
      
      for (let i = 0; i < 5; i++) {
        const y = (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [emotionLevel, emotionData.color, emotionData.secondaryColor, emotionData.glow]);

  return (
    <div className="w-full">
      {/* Emotion Label */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <span className="text-muted-foreground">Market Emotion</span>
        <motion.span 
          key={emotionData.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-bold text-lg"
          style={{ color: emotionData.color }}
        >
          {emotionData.label}
        </motion.span>
      </div>

      {/* 3D Canvas Graph */}
      <div className="relative w-full h-[240px] sm:h-[280px] md:h-[320px] lg:h-[360px] rounded-2xl overflow-hidden glass-card border border-white/10">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{ background: 'transparent' }}
        />
        
        {/* Overlay gradient for depth */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-background/20" />
      </div>

      {/* Emotion Slider */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2 text-xs text-muted-foreground">
          <span>😨 Fear</span>
          <span>Adjust Emotion Index</span>
          <span>🚀 Euphoria</span>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min="0"
            max="100"
            value={emotionLevel}
            onChange={(e) => onEmotionChange?.(Number(e.target.value))}
            data-testid="slider-emotion"
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #FF4F81 0%, #6C63FF 33%, #00F5A0 66%, #FFD700 100%)`,
              outline: 'none'
            }}
          />
          <style>{`
            input[type="range"]::-webkit-slider-thumb {
              appearance: none;
              width: 20px;
              height: 20px;
              border-radius: 50%;
              background: ${emotionData.color};
              cursor: pointer;
              box-shadow: 0 0 20px ${emotionData.color};
            }
            input[type="range"]::-moz-range-thumb {
              width: 20px;
              height: 20px;
              border-radius: 50%;
              background: ${emotionData.color};
              cursor: pointer;
              border: none;
              box-shadow: 0 0 20px ${emotionData.color};
            }
          `}</style>
        </div>
      </div>

      {/* AI Agent Message */}
      <motion.div
        key={emotionData.message}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 glass-card rounded-xl p-4 border border-white/10"
      >
        <div className="flex items-start gap-3">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl"
          >
            🧠
          </motion.div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">A.I.R. Agent Analysis:</p>
            <p className="text-sm text-foreground">{emotionData.message}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
