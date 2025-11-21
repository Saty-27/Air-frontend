"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Shield, 
  Zap, 
  Brain, 
  BarChart3, 
  Target, 
  DollarSign, 
  Activity,
  Menu,
  X,
  Send,
  Sparkles,
  Heart,
  Clock,
  Eye,
  ArrowRight,
  Bell,
  User,
  Star,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { 
  RadarChart, 
  Radar, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line
} from 'recharts';

// Mock data generators
const generateMarketData = () => ({
  nifty: { value: 21450, change: 0.8 },
  bankNifty: { value: 47200, change: 1.2 },
  usdInr: { value: 83.25, change: -0.3 },
  crudeOil: { value: 89.4, change: 2.1 },
  gold: { value: 72100, change: 0.5 },
  globalCues: [
    { region: 'US', mood: 'Positive', indicator: '+0.4%' },
    { region: 'Europe', mood: 'Neutral', indicator: '-0.1%' },
    { region: 'Asia', mood: 'Mixed', indicator: '+0.2%' }
  ],
  indiaVix: { value: 15.8, change: -1.2 },
  sectorHeatmap: [
    { sector: 'Banking', change: 2.1, color: '#10B981' },
    { sector: 'IT', change: -0.8, color: '#EF4444' },
    { sector: 'Auto', change: 1.5, color: '#10B981' },
    { sector: 'Pharma', change: 0.9, color: '#10B981' },
    { sector: 'FMCG', change: 0.3, color: '#FBBF24' },
    { sector: 'Energy', change: 3.2, color: '#10B981' },
    { sector: 'Telecom', change: -0.5, color: '#EF4444' },
    { sector: 'Media', change: 1.8, color: '#10B981' }
  ]
});

const generatePortfolioData = () => ({
  totalValue: 1250000,
  allocation: [
    { name: 'Equity', value: 650000, percentage: 52 },
    { name: 'Gold', value: 187500, percentage: 15 },
    { name: 'Bonds', value: 250000, percentage: 20 },
    { name: 'Cash', value: 87500, percentage: 7 },
    { name: 'F&O', value: 75000, percentage: 6 }
  ],
  diversificationScore: 78,
  topRisk: "High Tech Exposure: 44%",
  hedgePower: 65,
  warnings: [
    { id: 1, message: "Tech sector concentration", severity: "high" },
    { id: 2, message: "Low bond allocation", severity: "medium" },
    { id: 3, message: "Currency risk in USD holdings", severity: "low" }
  ]
});

const generateEmotionData = () => ({
  panicLevel: 25,
  fomoLevel: 75,
  reactionSpeed: 82,
  greedSensitivity: 68,
  patienceLevel: 45,
  riskAppetite: 70,
  summary: "Your behavior shows controlled panic but high FOMO during bull runs. This can lead to buying at tops. AIR suggests waiting for stable setups before entering trending sectors."
});

// New mock data generator for Alert Feed
const generateAlertFeedData = () => ({
  alerts: [
    { id: 1, message: "📈 Pharma entering strength today.", severity: "medium", trend: [10, 15, 20, 25, 30] },
    { id: 2, message: "⚠️ IT Midcaps showing volatility due to US Tech weakness.", severity: "high", trend: [30, 28, 25, 22, 20] },
    { id: 3, message: "📉 Gold hedge recommended (+0.8% sentiment).", severity: "medium", trend: [5, 8, 12, 15, 18] },
    { id: 4, message: "🔥 FMCG undervalued compared to benchmarks.", severity: "low", trend: [20, 22, 25, 28, 30] },
    { id: 5, message: "🧠 Your panic score increased today.", severity: "high", trend: [15, 20, 25, 30, 35] }
  ],
  predictionPanel: {
    shortTermOutlook: "Sideways",
    opportunitySector: "FMCG",
    safeSector: "Pharma",
    highRiskSector: "IT Midcap",
    volatilityLevel: "Medium (VIX: 14.6)"
  }
});

const generateRiskAlerts = () => [
  { id: 1, message: "TCS may face volatility due to US Tech news.", severity: "high" },
  { id: 2, message: "Gold expected to rise - hedge 5-8%.", severity: "medium" },
  { id: 3, message: "Midcap exposure high - volatility risk.", severity: "high" },
  { id: 4, message: "Crude up 3% - Auto sector impact expected.", severity: "medium" }
];

const generateSmartMoves = () => [
  { id: 1, action: "Shift 15% from Tech → FMCG", priority: "high" },
  { id: 2, action: "Increase Gold from 4% to 10%", priority: "medium" },
  { id: 3, action: "Avoid midcap IT this week", priority: "high" },
  { id: 4, action: "Accumulate Pharma during dips", priority: "medium" }
];

// New mock data generator for Auto-Fix
const generateAutoFixData = () => ({
  executionPlan: [
    "Reduce Tech exposure from 44% → 28%",
    "Increase Pharma from 12% → 18%",
    "Add 8% Gold hedge",
    "Improve diversification score from 62 → 84"
  ],
  aiReasoning: "Based on your emotional profile, market volatility, and risk imbalance, AIR determined an overexposure to Tech and insufficient hedging. Rebalancing improves long-term stability.",
  improvement: {
    riskReduction: 22,
    stabilityIncrease: 34,
    volatilityImpact: "Lowered"
  }
});

const generateOptimizedPortfolio = () => ({
  current: [
    { name: 'Equity', value: 52 },
    { name: 'Gold', value: 15 },
    { name: 'Bonds', value: 20 },
    { name: 'Cash', value: 7 },
    { name: 'F&O', value: 6 }
  ],
  optimized: [
    { name: 'Equity', value: 42 },
    { name: 'Gold', value: 18 },
    { name: 'Bonds', value: 25 },
    { name: 'Cash', value: 10 },
    { name: 'F&O', value: 5 }
  ],
  improvement: {
    riskReduction: 22,
    stabilityIncrease: 34
  }
});

const generateDailyBriefing = () => `
Nifty expected to open flat.
Global cues neutral.
Avoid aggressive buying today.
Add small quantity in Pharma.
Watch Gold as hedge if VIX rises.
Stay patient during sudden dips.
`;

const generatePredictions = () => ({
  shortTerm: {
    outlook: "Consolidation expected with minor upside",
    opportunitySector: "Pharma & FMCG",
    safeSector: "Utilities & Consumer Staples",
    highRiskSector: "IT & Midcaps"
  },
  longTerm: {
    trend: "Bullish with 15-20% upside potential in 12 months",
    keyDriver: "Economic recovery and corporate earnings growth",
    caution: "Monitor inflation and geopolitical tensions"
  }
});

// Components
const AgentGreetingCard = ({ userData }: { userData: any }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
      Good Evening, {userData.name} 👋
    </h1>
    <p className="text-gray-300 mb-6">Your AIR Autonomous Investment Agent has prepared today's intelligence briefing.</p>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <motion.div 
        className="bg-gray-800/50 p-4 rounded-xl border border-gray-700"
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <div className="flex items-center mb-2">
          <TrendingUp className="text-green-400 mr-2" size={20} />
          <span className="text-sm text-gray-400">Market Mood</span>
        </div>
        <p className="font-semibold">{userData.marketMood}</p>
      </motion.div>
      
      <motion.div 
        className="bg-gray-800/50 p-4 rounded-xl border border-gray-700"
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <div className="flex items-center mb-2">
          <Heart className="text-pink-400 mr-2" size={20} />
          <span className="text-sm text-gray-400">Fear/Greed Index</span>
        </div>
        <p className="font-semibold">{userData.fearGreedIndex}/100</p>
      </motion.div>
      
      <motion.div 
        className="bg-gray-800/50 p-4 rounded-xl border border-gray-700"
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <div className="flex items-center mb-2">
          <Shield className="text-yellow-400 mr-2" size={20} />
          <span className="text-sm text-gray-400">Your Risk Score</span>
        </div>
        <p className="font-semibold">{userData.riskScore}/10</p>
      </motion.div>
      
      <motion.div 
        className="bg-gray-800/50 p-4 rounded-xl border border-gray-700"
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <div className="flex items-center mb-2">
          <Brain className="text-purple-400 mr-2" size={20} />
          <span className="text-sm text-gray-400">Emotional Stability</span>
        </div>
        <p className="font-semibold">{userData.emotionalScore}%</p>
      </motion.div>
    </div>
  </motion.div>
);

const MarketScanner = ({ marketData }: { marketData: any }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <BarChart3 className="mr-2 text-cyan-400" /> Autonomous Market Scanner
    </h2>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">Nifty</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">{marketData.nifty.value.toLocaleString()}</span>
          <span className={`ml-2 text-sm ${marketData.nifty.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {marketData.nifty.change >= 0 ? '+' : ''}{marketData.nifty.change}%
          </span>
          {marketData.nifty.change >= 0 ? <TrendingUp size={16} className="ml-1 text-green-400" /> : <TrendingDown size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">Bank Nifty</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">{marketData.bankNifty.value.toLocaleString()}</span>
          <span className={`ml-2 text-sm ${marketData.bankNifty.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {marketData.bankNifty.change >= 0 ? '+' : ''}{marketData.bankNifty.change}%
          </span>
          {marketData.bankNifty.change >= 0 ? <TrendingUp size={16} className="ml-1 text-green-400" /> : <TrendingDown size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">USD/INR</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">{marketData.usdInr.value}</span>
          <span className={`ml-2 text-sm ${marketData.usdInr.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {marketData.usdInr.change >= 0 ? '+' : ''}{marketData.usdInr.change}%
          </span>
          {marketData.usdInr.change >= 0 ? <TrendingUp size={16} className="ml-1 text-green-400" /> : <TrendingDown size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">Crude Oil</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">${marketData.crudeOil.value}</span>
          <span className={`ml-2 text-sm ${marketData.crudeOil.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {marketData.crudeOil.change >= 0 ? '+' : ''}{marketData.crudeOil.change}%
          </span>
          {marketData.crudeOil.change >= 0 ? <TrendingUp size={16} className="ml-1 text-green-400" /> : <TrendingDown size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
    </div>
    
    <div className="mb-6">
      <h3 className="font-semibold text-gray-300 mb-3">Global Cues</h3>
      <div className="flex space-x-4">
        {marketData.globalCues.map((cue: any, index: number) => (
          <div key={index} className="bg-gray-800/50 px-4 py-2 rounded-lg border border-gray-700">
            <span className="text-sm font-medium">{cue.region}</span>
            <div className="flex items-center mt-1">
              <span className={`text-xs ${cue.mood === 'Positive' ? 'text-green-400' : cue.mood === 'Negative' ? 'text-red-400' : 'text-yellow-400'}`}>
                {cue.indicator}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
    
    <div>
      <h3 className="font-semibold text-gray-300 mb-3">Sector Heatmap</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
        {marketData.sectorHeatmap.map((sector: any, index: number) => (
          <motion.div 
            key={index}
            className="bg-gray-800/50 p-3 rounded-lg border border-gray-700 text-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <p className="text-xs text-gray-400 mb-1">{sector.sector}</p>
            <div className="flex items-center justify-center">
              <span className={`text-sm font-semibold ${sector.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {sector.change >= 0 ? '+' : ''}{sector.change}%
              </span>
              {sector.change >= 0 ? <TrendingUp size={12} className="ml-1 text-green-400" /> : <TrendingDown size={12} className="ml-1 text-red-400" />}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

const PortfolioXRay = ({ portfolioData }: { portfolioData: any }) => {
  const COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899'];
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Eye className="mr-2 text-cyan-400" /> Portfolio X-Ray
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-4">Asset Allocation</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={portfolioData.allocation}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="percentage"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {portfolioData.allocation.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-4">Portfolio Metrics</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-400">Diversification Score</span>
                <span className="text-sm font-semibold">{portfolioData.diversificationScore}/100</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" 
                  style={{ width: `${portfolioData.diversificationScore}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-400">Hedge Power</span>
                <span className="text-sm font-semibold">{portfolioData.hedgePower}/100</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                  style={{ width: `${portfolioData.hedgePower}%` }}
                ></div>
              </div>
            </div>
            
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
              <p className="text-sm text-gray-400">Top Risk</p>
              <p className="font-semibold text-red-400">{portfolioData.topRisk}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-300 mb-3">Portfolio Warnings</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {portfolioData.warnings.map((warning: any) => (
            <div 
              key={warning.id} 
              className={`p-3 rounded-lg border ${
                warning.severity === 'high' 
                  ? 'bg-red-900/20 border-red-700' 
                  : warning.severity === 'medium' 
                    ? 'bg-yellow-900/20 border-yellow-700' 
                    : 'bg-blue-900/20 border-blue-700'
              }`}
            >
              <div className="flex items-start">
                <AlertTriangle 
                  size={16} 
                  className={`mt-0.5 mr-2 ${
                    warning.severity === 'high' 
                      ? 'text-red-400' 
                      : warning.severity === 'medium' 
                        ? 'text-yellow-400' 
                        : 'text-blue-400'
                  }`} 
                />
                <p className="text-sm">{warning.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const EmotionDNA = ({ emotionData }: { emotionData: any }) => {
  const emotionChartData = [
    { subject: 'Panic', A: emotionData.panicLevel, fullMark: 100 },
    { subject: 'FOMO', A: emotionData.fomoLevel, fullMark: 100 },
    { subject: 'Reaction', A: emotionData.reactionSpeed, fullMark: 100 },
    { subject: 'Greed', A: emotionData.greedSensitivity, fullMark: 100 },
    { subject: 'Patience', A: emotionData.patienceLevel, fullMark: 100 },
    { subject: 'Risk', A: emotionData.riskAppetite, fullMark: 100 }
  ];
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Brain className="mr-2 text-cyan-400" /> Behavioral Finance Engine
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-4">Emotion DNA Profile</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={emotionChartData}>
                <PolarGrid stroke="#4B5563" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                <Radar
                  name="Emotions"
                  dataKey="A"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  formatter={(value) => [`${value}%`, 'Score']}
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-4">Behavioral Insights</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-400">Panic Level</span>
                <span className="text-sm font-semibold">{emotionData.panicLevel}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full" 
                  style={{ width: `${emotionData.panicLevel}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-400">FOMO Level</span>
                <span className="text-sm font-semibold">{emotionData.fomoLevel}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" 
                  style={{ width: `${emotionData.fomoLevel}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-400">Reaction Speed</span>
                <span className="text-sm font-semibold">{emotionData.reactionSpeed}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-500 to-amber-500 h-2 rounded-full" 
                  style={{ width: `${emotionData.reactionSpeed}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-400">Risk Appetite</span>
                <span className="text-sm font-semibold">{emotionData.riskAppetite}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                  style={{ width: `${emotionData.riskAppetite}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-300 italic">"{emotionData.summary}"</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// New AutonomousAlertFeed Component
const AutonomousAlertFeed = () => {
  const alertData = generateAlertFeedData();
  const [showModal, setShowModal] = useState(false);
  
  // Function to get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-900/20 border-red-700';
      case 'medium': return 'bg-yellow-900/20 border-yellow-700';
      case 'low': return 'bg-blue-900/20 border-blue-700';
      default: return 'bg-gray-800/50 border-gray-700';
    }
  };
  
  // Function to get severity text color
  const getSeverityTextColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <AlertTriangle className="mr-2 text-cyan-400" /> Autonomous Alert + Prediction Feed
        </h2>
        <button 
          onClick={() => setShowModal(true)}
          className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-3 py-1.5 rounded-full flex items-center"
        >
          <Bell className="mr-1" size={14} />
          Enable AI Push Alerts
        </button>
      </div>
      
      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-gray-300 flex items-center">
          <Zap className="mr-2 text-cyan-400" /> Real-Time Alerts
        </h3>
        
        {alertData.alerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            className={`p-4 rounded-lg border flex flex-col ${getSeverityColor(alert.severity)}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
          >
            <div className="flex items-start mb-2">
              <AlertTriangle 
                size={16} 
                className={`mr-3 mt-0.5 ${getSeverityTextColor(alert.severity)}`} 
              />
              <p className="text-sm flex-1">{alert.message}</p>
            </div>
            <div className="h-8 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={alert.trend.map((value, i) => ({ name: i, value }))}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={alert.severity === 'high' ? '#EF4444' : alert.severity === 'medium' ? '#FBBF24' : '#3B82F6'} 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
        <h3 className="font-semibold text-gray-300 mb-4 flex items-center">
          <TrendingUp className="mr-2 text-cyan-400" /> Prediction Panel
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-400">Short-term outlook</p>
            <p className="text-sm font-semibold">Sideways</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Opportunity Sector</p>
            <p className="text-sm font-semibold text-green-400">FMCG</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Safe Sector</p>
            <p className="text-sm font-semibold text-blue-400">Pharma</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">High-Risk Sector</p>
            <p className="text-sm font-semibold text-red-400">IT Midcap</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm text-gray-400">Volatility Level</p>
            <p className="text-sm font-semibold">Medium (VIX: 14.6)</p>
          </div>
        </div>
      </div>
      
      {/* Modal for AI Push Alerts */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white flex items-center">
                  <Bell className="mr-2 text-cyan-400" /> AI Push Alerts
                </h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-1 rounded-full hover:bg-gray-800"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              
              <p className="text-gray-300 mb-6">
                AIR will notify you when opportunities or risks arise. (Mock Only)
              </p>
              
              <div className="flex justify-end">
                <button 
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const RiskAlerts = ({ alerts }: { alerts: any[] }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.4 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <AlertTriangle className="mr-2 text-cyan-400" /> Autonomous Risk Alerts
    </h2>
    
    <div className="space-y-3">
      {alerts.map((alert, index) => (
        <motion.div
          key={alert.id}
          className={`p-4 rounded-lg border flex items-start ${
            alert.severity === 'high' 
              ? 'bg-red-900/20 border-red-700' 
              : alert.severity === 'medium' 
                ? 'bg-yellow-900/20 border-yellow-700' 
                : 'bg-blue-900/20 border-blue-700'
          }`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * index }}
        >
          <AlertTriangle 
            size={20} 
            className={`mr-3 mt-0.5 ${
              alert.severity === 'high' 
                ? 'text-red-400' 
                : alert.severity === 'medium' 
                  ? 'text-yellow-400' 
                  : 'text-blue-400'
            }`} 
          />
          <p className="text-sm">{alert.message}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const AISmartMoves = ({ moves }: { moves: any[] }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.5 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Zap className="mr-2 text-cyan-400" /> AI Smart Recommendations
    </h2>
    
    <div className="space-y-3">
      {moves.map((move, index) => (
        <motion.div
          key={move.id}
          className="p-4 rounded-lg border border-gray-700 bg-gray-800/50 flex items-start"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * index }}
        >
          <Target 
            size={20} 
            className={`mr-3 mt-0.5 ${
              move.priority === 'high' 
                ? 'text-red-400' 
                : move.priority === 'medium' 
                  ? 'text-yellow-400' 
                  : 'text-green-400'
            }`} 
          />
          <p className="text-sm">{move.action}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

// New AutoInvestmentWorkflow Component
const AutoInvestmentWorkflow = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const autoFixData = generateAutoFixData();
  const optimizedData = generateOptimizedPortfolio();
  
  const handleAutoFix = () => {
    setIsProcessing(true);
    setShowResults(false);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowResults(true);
    }, 2000);
  };
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Zap className="mr-2 text-cyan-400" /> Autonomous Investment Workflow Automation
      </h2>
      
      {!isProcessing && !showResults && (
        <div className="flex justify-center py-6">
          <button 
            onClick={handleAutoFix}
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white font-bold hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center text-lg"
          >
            <Zap size={24} className="mr-2" />
            AUTO FIX MY PORTFOLIO
          </button>
        </div>
      )}
      
      {isProcessing && (
        <motion.div 
          className="flex flex-col items-center justify-center py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="relative mb-6">
            <div className="w-16 h-16 border-4 border-cyan-500/30 rounded-full"></div>
            <motion.div 
              className="absolute top-0 left-0 w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            ></motion.div>
          </div>
          
          <div className="space-y-2 text-center">
            <motion.p 
              className="text-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Analyzing risk exposure...
            </motion.p>
            <motion.p 
              className="text-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Evaluating emotional DNA...
            </motion.p>
            <motion.p 
              className="text-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Scanning market volatility...
            </motion.p>
            <motion.p 
              className="text-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Simulating 14,000 scenarios...
            </motion.p>
            <motion.p 
              className="text-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
            >
              Generating optimized portfolio...
            </motion.p>
          </div>
        </motion.div>
      )}
      
      {showResults && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-gray-300 mb-3 flex items-center">
                <Target className="mr-2 text-cyan-400" /> Execution Plan
              </h3>
              <ul className="space-y-2">
                {autoFixData.executionPlan.map((step, index) => (
                  <li key={index} className="text-sm flex items-start">
                    <ArrowRight className="mr-2 mt-0.5 text-cyan-400 flex-shrink-0" size={16} />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-gray-300 mb-3 flex items-center">
                <Brain className="mr-2 text-cyan-400" /> AI Reasoning
              </h3>
              <p className="text-sm text-gray-300 italic">
                "{autoFixData.aiReasoning}"
              </p>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold text-gray-300 mb-4 text-center">Optimized Portfolio</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-center text-gray-400 mb-4">BEFORE</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={optimizedData.current}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {optimizedData.current.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899'][index % 5]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              <div>
                <h4 className="text-center text-gray-400 mb-4">AFTER</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={optimizedData.optimized}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {optimizedData.optimized.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899'][index % 5]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 p-4 rounded-lg border border-red-700/50 text-center">
              <p className="text-red-300">
                Risk reduced by <span className="font-bold">{autoFixData.improvement.riskReduction}%</span>
              </p>
            </div>
            <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-4 rounded-lg border border-green-700/50 text-center">
              <p className="text-green-300">
                Stability increased by <span className="font-bold">{autoFixData.improvement.stabilityIncrease}%</span>
              </p>
            </div>
            <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 p-4 rounded-lg border border-blue-700/50 text-center">
              <p className="text-cyan-300">
                Volatility impact <span className="font-bold">{autoFixData.improvement.volatilityImpact}</span>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

const OptimizedPortfolio = ({ optimizedData }: { optimizedData: any }) => {
  const COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899'];
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <BarChart3 className="mr-2 text-cyan-400" /> Optimized Portfolio
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-center text-gray-300 mb-4">Current Allocation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={optimizedData.current}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {optimizedData.current.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div>
          <h3 className="text-center text-gray-300 mb-4">Optimized Allocation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={optimizedData.optimized}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {optimizedData.optimized.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="mt-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 rounded-lg border border-cyan-700/50 text-center">
        <p className="text-cyan-300">
          Optimized portfolio reduces risk by <span className="font-bold">{optimizedData.improvement.riskReduction}%</span> and increases stability by <span className="font-bold">{optimizedData.improvement.stabilityIncrease}%</span>
        </p>
      </div>
    </motion.div>
  );
};

const DailyBriefing = ({ briefing }: { briefing: string }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.7 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Activity className="mr-2 text-cyan-400" /> Daily Intelligence Strategy
    </h2>
    
    <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
      <div className="whitespace-pre-line text-sm text-gray-300 leading-relaxed">
        {briefing}
      </div>
    </div>
    
    <div className="mt-4 flex justify-center">
      <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center">
        <Sparkles size={16} className="mr-2" />
        Generate New Briefing
      </button>
    </div>
  </motion.div>
);

const Predictions = ({ predictions }: { predictions: any }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.8 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <TrendingUp className="mr-2 text-cyan-400" /> Market Predictions
    </h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
        <h3 className="font-semibold text-gray-300 mb-3">Short-Term Outlook</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-400">Market Outlook</p>
            <p className="text-sm">{predictions.shortTerm.outlook}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Opportunity Sector</p>
            <p className="text-sm text-green-400">{predictions.shortTerm.opportunitySector}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Safe Sector</p>
            <p className="text-sm text-blue-400">{predictions.shortTerm.safeSector}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">High-Risk Sector</p>
            <p className="text-sm text-red-400">{predictions.shortTerm.highRiskSector}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
        <h3 className="font-semibold text-gray-300 mb-3">Long-Term Trend</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-400">Overall Trend</p>
            <p className="text-sm">{predictions.longTerm.trend}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Key Driver</p>
            <p className="text-sm">{predictions.longTerm.keyDriver}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Caution</p>
            <p className="text-sm text-yellow-400">{predictions.longTerm.caution}</p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// New InvestorPersonalityPassport Component
const InvestorPersonalityPassport = () => {
  const [showShareModal, setShowShareModal] = useState(false);
  
  // Mock personality data
  const personalityData = {
    title: "THE CALM STRATEGIST",
    badge: "Strategist",
    strengths: [
      "High patience in volatility",
      "Strong pattern recognition",
      "Good long-term discipline"
    ],
    weaknesses: [
      "Falls for FOMO in bull runs",
      "Panics on global news drops"
    ],
    bestConditions: "Performs best in sideways or low-volatility markets",
    idealStrategies: [
      "SIP",
      "Large-cap bias",
      "Minimum 15% gold hedge",
      "Avoid midcaps in high VIX"
    ],
    mistakesToAvoid: [
      "Buying at peaks",
      "Emotional exits during dips"
    ]
  };
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.85 }}
    >
      {/* Hologram effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <h2 className="text-xl font-bold text-white mb-4 flex items-center relative z-10">
        <User className="mr-2 text-cyan-400" /> Investor Personality Passport
      </h2>
      
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          {/* Personality Badge */}
          <div className="flex flex-col items-center">
            <motion.div 
              className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-3 relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm"></div>
              <Star className="text-white" size={48} />
            </motion.div>
            <h3 className="text-lg font-bold text-cyan-400">{personalityData.badge}</h3>
            <p className="text-sm text-gray-400">Rank: Platinum</p>
          </div>
          
          {/* Personality Title and Description */}
          <div className="flex-1">
            <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 rounded-lg border border-cyan-700/50 mb-4">
              <h3 className="text-2xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                {personalityData.title}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <h4 className="font-semibold text-gray-300 mb-2 flex items-center">
                  <ThumbsUp className="mr-2 text-green-400" /> Strengths
                </h4>
                <ul className="space-y-1">
                  {personalityData.strengths.map((strength, index) => (
                    <li key={index} className="text-sm flex items-start">
                      <ArrowRight className="mr-2 mt-0.5 text-cyan-400 flex-shrink-0" size={14} />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <h4 className="font-semibold text-gray-300 mb-2 flex items-center">
                  <ThumbsDown className="mr-2 text-red-400" /> Weaknesses
                </h4>
                <ul className="space-y-1">
                  {personalityData.weaknesses.map((weakness, index) => (
                    <li key={index} className="text-sm flex items-start">
                      <ArrowRight className="mr-2 mt-0.5 text-cyan-400 flex-shrink-0" size={14} />
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <h4 className="font-semibold text-gray-300 mb-2">Best Market Conditions</h4>
            <p className="text-sm">{personalityData.bestConditions}</p>
          </div>
          
          <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <h4 className="font-semibold text-gray-300 mb-2">Ideal Strategies</h4>
            <ul className="space-y-1">
              {personalityData.idealStrategies.map((strategy, index) => (
                <li key={index} className="text-sm flex items-start">
                  <ArrowRight className="mr-2 mt-0.5 text-cyan-400 flex-shrink-0" size={14} />
                  {strategy}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 mb-6">
          <h4 className="font-semibold text-gray-300 mb-2">Mistakes To Avoid</h4>
          <ul className="space-y-1">
            {personalityData.mistakesToAvoid.map((mistake, index) => (
              <li key={index} className="text-sm flex items-start">
                <AlertTriangle className="mr-2 mt-0.5 text-yellow-400 flex-shrink-0" size={14} />
                {mistake}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex justify-center">
          <button 
            onClick={() => setShowShareModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center"
          >
            <Send className="mr-2" size={16} />
            Share My Personality Passport
          </button>
        </div>
      </div>
      
      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white flex items-center">
                  <Send className="mr-2 text-cyan-400" /> Share Personality Passport
                </h3>
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="p-1 rounded-full hover:bg-gray-800"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              
              <p className="text-gray-300 mb-6">
                Your Investor Personality Passport has been shared! (Mock Only)
              </p>
              
              <div className="flex justify-end">
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const AgentChatbox = ({ isOpen, setIsOpen, isMobile }: { isOpen: boolean; setIsOpen: (open: boolean) => void; isMobile: boolean }) => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hello! I'm A.I.R — Autonomous Investmenting Agent. I'm your autonomous financial intelligence. How can I assist you today? 🤖🧠", 
      sender: 'ai' 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const quickActions = [
    "Analyze my portfolio 📊",
    "What should I buy today? 🚀",
    "Why is the market falling? 📉",
    "Tell me my emotional bias 🧠",
    "Give me today's plan 🎯"
  ];
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSend = () => {
    if (inputText.trim() === '') return;
    
    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    
    // Simulate AI response after a delay
    setTimeout(() => {
      // Generate mock JSON response based on user input
      let aiResponse;
      
      if (inputText.toLowerCase().includes('portfolio')) {
        aiResponse = {
          "human_text": "Your tech exposure looks strong — a mild rebalance could boost stability 📊🧠",
          "emotion": "📈",
          "action": "hold",
          "reason": "Tech momentum is positive but diversification gives better protection 🛡️",
          "current_allocation": "Tech 50%, Energy 20%, FMCG 15%, Banking 10%, Gold 5%",
          "suggested_allocation": "Tech 40%, FMCG 25%, Banking 20%, Gold 15%",
          "projected_return_percent": 9,
          "risk_level": "Moderate",
          "graph": {
            "label": "Projected Portfolio Value 📊",
            "trend_emoji": "📈",
            "time_unit": "day",
            "data": [
              {"date":"Day 1","value":10000},
              {"date":"Day 2","value":10060},
              {"date":"Day 3","value":10110},
              {"date":"Day 4","value":10180},
              {"date":"Day 5","value":10240}
            ]
          }
        };
      } else if (inputText.toLowerCase().includes('buy')) {
        aiResponse = {
          "human_text": "FMCG sector showing strong defensive characteristics — ideal entry point 🚀💰",
          "emotion": "🚀",
          "action": "buy",
          "reason": "Low volatility with consistent dividend history 🟢",
          "current_allocation": "Tech 45%, Energy 25%, FMCG 10%, Banking 15%, Gold 5%",
          "suggested_allocation": "Tech 40%, Energy 20%, FMCG 20%, Banking 15%, Gold 5%",
          "projected_return_percent": 12,
          "risk_level": "Low",
          "graph": {
            "label": "Projected Sector Growth 📈",
            "trend_emoji": "🚀",
            "time_unit": "month",
            "data": [
              {"date":"Month 1","value":10000},
              {"date":"Month 2","value":10200},
              {"date":"Month 3","value":10450},
              {"date":"Month 4","value":10700},
              {"date":"Month 5","value":11000}
            ]
          }
        };
      } else if (inputText.toLowerCase().includes('falling') || inputText.toLowerCase().includes('market')) {
        aiResponse = {
          "human_text": "Market correction underway — protect your downside with strategic hedging 📉🛡️",
          "emotion": "📉",
          "action": "hold",
          "reason": "Volatility spike detected, but fundamentals remain intact 📊",
          "current_allocation": "Tech 50%, Energy 20%, FMCG 15%, Banking 10%, Gold 5%",
          "suggested_allocation": "Tech 45%, Energy 20%, FMCG 20%, Banking 10%, Gold 5%",
          "projected_return_percent": 7,
          "risk_level": "High",
          "graph": {
            "label": "Risk Mitigation Path 🛡️",
            "trend_emoji": "📉",
            "time_unit": "week",
            "data": [
              {"date":"Week 1","value":10000},
              {"date":"Week 2","value":9950},
              {"date":"Week 3","value":9980},
              {"date":"Week 4","value":10020},
              {"date":"Week 5","value":10050}
            ]
          }
        };
      } else if (inputText.toLowerCase().includes('emotion') || inputText.toLowerCase().includes('bias')) {
        aiResponse = {
          "human_text": "Your emotional profile shows high FOMO but controlled panic — this can lead to buying at tops 🧠⚠️",
          "emotion": "🧠",
          "action": "wait",
          "reason": "Market is at resistance with high emotional activity — patience is key 🕐",
          "current_allocation": "Tech 50%, Energy 20%, FMCG 15%, Banking 10%, Gold 5%",
          "suggested_allocation": "Tech 50%, Energy 20%, FMCG 15%, Banking 10%, Gold 5%",
          "projected_return_percent": 8,
          "risk_level": "Moderate",
          "graph": {
            "label": "Emotional Stability Index 🧠",
            "trend_emoji": "📊",
            "time_unit": "hour",
            "data": [
              {"date":"9AM","value":65},
              {"date":"12PM","value":70},
              {"date":"3PM","value":68},
              {"date":"6PM","value":72},
              {"date":"9PM","value":69}
            ]
          }
        };
      } else {
        // Default response
        aiResponse = {
          "human_text": "I've processed your query and generated a personalized market insight for you 📈✨",
          "emotion": "🤖",
          "action": "analyze",
          "reason": "Based on current market conditions and your portfolio structure 📊",
          "current_allocation": "Tech 50%, Energy 20%, FMCG 15%, Banking 10%, Gold 5%",
          "suggested_allocation": "Tech 45%, Energy 20%, FMCG 20%, Banking 10%, Gold 5%",
          "projected_return_percent": 8,
          "risk_level": "Moderate",
          "graph": {
            "label": "Market Trajectory Forecast 📈",
            "trend_emoji": "🔮",
            "time_unit": "day",
            "data": [
              {"date":"Day 1","value":10000},
              {"date":"Day 2","value":10050},
              {"date":"Day 3","value":10120},
              {"date":"Day 4","value":10180},
              {"date":"Day 5","value":10250}
            ]
          }
        };
      }
      
      // Add AI response
      const newAiMessage = {
        id: messages.length + 2,
        text: JSON.stringify(aiResponse),
        sender: 'ai'
      };
      
      setMessages(prev => [...prev, newAiMessage]);
    }, 1000);
  };
  
  const handleQuickAction = (action: string) => {
    setInputText(action);
  };
  
  return (
    <>
      {isMobile ? (
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex flex-col h-full">
                <div className="p-4 bg-gradient-to-r from-gray-900 to-black border-b border-cyan-500/30 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <Sparkles className="mr-2 text-cyan-400" />
                    A.I.R Chat
                  </h2>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full hover:bg-gray-800"
                  >
                    <X size={24} className="text-gray-400" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[80%] rounded-2xl p-4 ${
                          message.sender === 'user' 
                            ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none' 
                            : 'bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700'
                        }`}
                      >
                        {message.sender === 'ai' ? (
                          <AIResponseMessage response={message.text} />
                        ) : (
                          <p>{message.text}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                <div className="p-4 bg-gradient-to-r from-gray-900 to-black border-t border-cyan-500/30">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickAction(action)}
                        className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-3 py-1.5 rounded-full"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                  <div className="flex">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Ask A.I.R anything about markets..."
                      className="flex-1 bg-gray-800/50 border border-gray-700 rounded-l-2xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <button
                      onClick={handleSend}
                      className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 rounded-r-2xl hover:from-cyan-500 hover:to-blue-500 transition-all"
                    >
                      <Send size={20} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <motion.div 
          className={`bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 flex flex-col ${
            isOpen ? 'w-96 ml-6' : 'w-16'
          }`}
          initial={false}
          animate={{ width: isOpen ? 384 : 64 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? (
            <>
              <div className="p-4 border-b border-cyan-500/30 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <Sparkles className="mr-2 text-cyan-400" />
                  A.I.R Chat
                </h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-800"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[80%] rounded-2xl p-4 ${
                        message.sender === 'user' 
                          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none' 
                          : 'bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700'
                      }`}
                    >
                      {message.sender === 'ai' ? (
                        <AIResponseMessage response={message.text} />
                      ) : (
                        <p>{message.text}</p>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              
              <div className="p-4 border-t border-cyan-500/30">
                <div className="flex flex-wrap gap-2 mb-3">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action)}
                      className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-3 py-1.5 rounded-full"
                    >
                      {action}
                    </button>
                  ))}
                </div>
                <div className="flex">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask A.I.R anything..."
                    className="flex-1 bg-gray-800/50 border border-gray-700 rounded-l-2xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <button
                    onClick={handleSend}
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 px-4 rounded-r-2xl hover:from-cyan-500 hover:to-blue-500 transition-all"
                  >
                    <Send size={16} className="text-white" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-2">
              <button 
                onClick={() => setIsOpen(true)}
                className="p-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all mb-4"
              >
                <Sparkles size={24} className="text-white" />
              </button>
              <p className="text-xs text-gray-400 text-center">Open A.I.R Chat</p>
            </div>
          )}
        </motion.div>
      )}
    </>
  );
};

// AI Response Message Component
const AIResponseMessage = ({ response }: { response: string }) => {
  try {
    const data = JSON.parse(response);
    
    return (
      <div className="space-y-3">
        <p className="flex items-center">
          {data.emotion} <span className="ml-2 font-medium">{data.human_text}</span>
        </p>
        
        <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400">{data.graph.label}</span>
            <span className="text-xs">{data.graph.trend_emoji}</span>
          </div>
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.graph.data}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={{ stroke: '#3B82F6', strokeWidth: 2, r: 3, fill: '#1e3a8a' }}
                  activeDot={{ r: 5, fill: '#3B82F6' }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
                  formatter={(value) => [`${value}`, 'Value']}
                  labelFormatter={(label) => `${data.graph.time_unit}: ${label}`}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-2 rounded border border-cyan-700/50">
            <p className="text-xs text-gray-400">Action</p>
            <p className="font-medium">{data.action.toUpperCase()}</p>
          </div>
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-2 rounded border border-purple-700/50">
            <p className="text-xs text-gray-400">Risk Level</p>
            <p className="font-medium">{data.risk_level}</p>
          </div>
        </div>
        
        <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">Reason</p>
          <p className="text-sm">{data.reason}</p>
        </div>
        
        <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700">
          <p className="text-xs text-gray-400 mb-1">Current Allocation</p>
          <p className="text-sm">{data.current_allocation}</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-3 rounded-lg border border-green-700/50">
          <p className="text-xs text-gray-400 mb-1">Suggested Allocation</p>
          <p className="text-sm">{data.suggested_allocation}</p>
        </div>
        
        <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 p-3 rounded-lg border border-amber-700/50">
          <p className="text-center font-bold">
            Projected Return: <span className="text-green-400">+{data.projected_return_percent}%</span>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    return <p>{response}</p>;
  }
};

// Main AgentPage Component
const AgentPage = () => {
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsChatOpen(false);
      }
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  // Mock data
  const userData = {
    name: "Alex",
    marketMood: "Bullish",
    fearGreedIndex: 72,
    riskScore: 7,
    emotionalScore: 65
  };
  
  const marketData = generateMarketData();
  const portfolioData = generatePortfolioData();
  const emotionData = generateEmotionData();
  const alerts = generateRiskAlerts();
  const moves = generateSmartMoves();
  const optimizedData = generateOptimizedPortfolio();
  const briefing = generateDailyBriefing();
  const predictions = generatePredictions();
  
  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              A.I.R — Autonomous Investmenting Agent
            </h1>
          </div>
          
          {isMobile ? (
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg bg-gray-800/50 border border-gray-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          ) : (
            <nav className="flex space-x-6">
              <a href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Dashboard</a>
              <a href="/agent" className="text-white font-medium border-b-2 border-cyan-500 pb-1">Agent</a>
            <a href="/air-agent" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Agent</a>
            <a href="/air-unified-brain" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Brain</a>
            <a href="/air-unified-brain-enhanced" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Brain Enhanced</a>
              <a href="/game" className="text-gray-400 hover:text-gray-300 transition-colors">Game</a>
              <a href="/market" className="text-gray-400 hover:text-gray-300 transition-colors">Market</a>
            </nav>
          )}
        </header>
        
        {isMobile && isMenuOpen && (
          <motion.div 
            className="md:hidden bg-gray-900/90 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-cyan-500/30"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex flex-col space-y-3">
              <a href="/" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Dashboard</a>
              <a href="/agent" className="text-white font-medium py-2 px-4 rounded-lg bg-gray-800/50 border-l-4 border-cyan-500">Agent</a>
              <a href="/air-agent" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Agent</a>
              <a href="/air-unified-brain" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Brain</a>
              <a href="/air-unified-brain-enhanced" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Brain Enhanced</a>
              <a href="/game" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Game</a>
              <a href="/market" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Market</a>
            </nav>
          </motion.div>
        )}
        
        {/* Main Content */}
        <div className={`flex flex-col ${isMobile ? '' : 'lg:flex-row'}`}>
          {/* Left Column - Main Content */}
          <div className={`${isMobile ? 'w-full' : isChatOpen ? 'w-full lg:w-3/4' : 'w-full'}`}>
            <AgentGreetingCard userData={userData} />
            <MarketScanner marketData={marketData} />
            <PortfolioXRay portfolioData={portfolioData} />
            <EmotionDNA emotionData={emotionData} />
            
            {/* Autonomous Alert Feed - New Component */}
            <AutonomousAlertFeed />
            
            <RiskAlerts alerts={alerts} />
            <AISmartMoves moves={moves} />
            
            {/* AutoInvestmentWorkflow - New Component */}
            <AutoInvestmentWorkflow />
            
            <OptimizedPortfolio optimizedData={optimizedData} />
            <DailyBriefing briefing={briefing} />
            <Predictions predictions={predictions} />
            
            {/* Investor Personality Passport - New Component */}
            <InvestorPersonalityPassport />
          </div>
          
          {/* Right Column - Chatbox */}
          {!isMobile && (
            <AgentChatbox 
              isOpen={isChatOpen} 
              setIsOpen={setIsChatOpen} 
              isMobile={isMobile} 
            />
          )}
        </div>
        
        {/* Floating Action Button for Mobile Chat */}
        {isMobile && (
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full shadow-lg shadow-cyan-500/30 z-40"
          >
            <Sparkles size={24} className="text-white" />
          </button>
        )}
        
        {/* Mobile Chat Popup */}
        {isMobile && isChatOpen && (
          <div className="fixed bottom-24 right-6 w-[calc(100%-3rem)] max-w-md z-40">
            <AgentChatbox 
              isOpen={isChatOpen} 
              setIsOpen={setIsChatOpen} 
              isMobile={isMobile} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentPage;