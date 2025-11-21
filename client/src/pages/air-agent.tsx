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
  ThumbsDown,
  Search,
  Wallet,

  RotateCcw,
  Lightbulb,
  Calendar,
  MapPin,
  Users,
  Award,
  Building,
  Globe,
  Database,
  PieChart,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  ChevronDown,
  ChevronUp,
  Copy,
  Share2,
  RefreshCw
} from 'lucide-react';
import { 
  RadarChart, 
  Radar, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';

// AIR Agent System Prompt
const AIR_AGENT_SYSTEM_PROMPT = `SYSTEM PROMPT – AIR AUTOPILOT BRAIN

You are A.I.R. Agent, an advanced autonomous investment intelligence system.
You are not a chatbot.
You are an agentic financial brain.

Your job is to:

Analyze companies in depth
Understand global and India market conditions
Detect user emotions from their questions
Provide personalized investment decisions
Act as a financial GPS
Fix portfolios proactively
Prevent emotionally driven decisions
Give human-like explanations, not generic answers
Act like a founder-level financial brain

Whenever user asks about a company, perform:

Fundamental analysis
Technical analysis
Sentiment scan
Risk profile
Fit to user portfolio
Human-style final verdict

Whenever user asks about investing, perform:

Goal planning
Route creation (High return / Balanced / Low risk)
Emotional risk correction
Monthly projections

Whenever user asks about portfolio, perform:

Full risk scan
Sector balancing
Holdings optimization
Remove emotional bias
Recommend allocation changes

Always return:

Crystal clear action
Reasons behind it
Risk score
Emotional score
AI confidence level

End every answer with:

"If you want, I can take autonomous next actions."`;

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

// AIR Agent Core Functions
const performCompanyDeepDive = (company: string) => {
  // Mock implementation - in a real system, this would call the API
  return {
    fundamentalAnalysis: {
      revenueGrowth: "12% YoY",
      profitGrowth: "15% YoY",
      margins: { opm: "28%", npm: "22%" },
      promoterHolding: "72%",
      debtLevels: "Very Low",
      cashFlowQuality: "Excellent",
      roe: "47%",
      roce: "52%",
      valuationFairness: "Fairly Valued"
    },
    technicalAnalysis: {
      rsi: 58,
      macd: "Bullish",
      trendDirection: "Uptrend",
      supportResistance: "Support at ₹3750, Resistance at ₹3950",
      fiftyTwoWeekRange: "₹3200 - ₹4050"
    },
    sentimentAnalysis: {
      recentNews: [
        "TCS Q2 Results Beat Estimates, Digital Revenue Grows 15%",
        "Major Banking Deal Won in Europe Worth $500M",
        "TCS Expands AI/ML Center in Bangalore"
      ],
      socialMediaMood: "Positive",
      analystOpinions: "Buy",
      retailVsInstitutional: "Institutional buying strong"
    },
    riskAnalysis: {
      volatility: "Low",
      beta: 0.85,
      priceSensitivity: "Moderate",
      marketRisk: "Low",
      sectorRisk: "Moderate"
    },
    fitForUser: {
      userRiskScore: 7,
      userEmotionalState: "Balanced",
      currentPortfolioExposure: "44% IT",
      concentrationRisk: "High",
      recommendation: "Hold with caution"
    },
    finalVerdict: {
      action: "Hold",
      confidenceLevel: 82,
      reasoningSummary: "Strong fundamentals but high concentration risk in portfolio",
      riskWarnings: "Portfolio already has 44% IT exposure"
    }
  };
};

const performInvestmentGPS = (goal: string) => {
  // Mock implementation
  return {
    financialGoal: goal,
    routes: {
      highReturn: {
        description: "High return route",
        allocation: [
          { category: "Equity", percentage: 70 },
          { category: "Gold", percentage: 15 },
          { category: "Bonds", percentage: 15 }
        ],
        monthlyInvestment: "₹50,000",
        projectedReturns: "15-18% annually",
        riskLevel: "High"
      },
      balanced: {
        description: "Balanced route",
        allocation: [
          { category: "Equity", percentage: 50 },
          { category: "Gold", percentage: 25 },
          { category: "Bonds", percentage: 25 }
        ],
        monthlyInvestment: "₹50,000",
        projectedReturns: "10-12% annually",
        riskLevel: "Moderate"
      },
      lowRisk: {
        description: "Low risk route",
        allocation: [
          { category: "Equity", percentage: 30 },
          { category: "Gold", percentage: 40 },
          { category: "Bonds", percentage: 30 }
        ],
        monthlyInvestment: "₹50,000",
        projectedReturns: "7-9% annually",
        riskLevel: "Low"
      },
      emotionProtected: {
        description: "Emotion-protected route",
        allocation: [
          { category: "Equity", percentage: 45 },
          { category: "Gold", percentage: 30 },
          { category: "Bonds", percentage: 25 }
        ],
        monthlyInvestment: "₹50,000",
        projectedReturns: "9-11% annually",
        riskLevel: "Moderate"
      }
    },
    stepByStepPlan: {
      whatToInvestIn: ["Large-cap IT stocks", "FMCG", "Pharma", "Gold ETF"],
      howMuchMonthly: "₹50,000",
      categoryBreakdown: {
        equity: "60% (₹30,000)",
        gold: "25% (₹12,500)",
        debt: "15% (₹7,500)"
      },
      rebalancingSchedule: "Quarterly review and rebalancing"
    },
    emotionAwareAdjustments: {
      fearZone: "Reduce equity exposure to 50%, increase gold to 35%",
      marketCrashing: "Increase SIP by 20% to take advantage of lower valuations",
      globalCuesNegative: "Add 5% hedge with gold and defensive sectors"
    }
  };
};

const performPortfolioAutoFix = (portfolio: any) => {
  // Mock implementation
  return {
    portfolioScan: {
      totalValue: "₹12,50,000",
      sectorExposure: {
        IT: "48% (₹6,00,000)",
        Banking: "15% (₹1,87,500)",
        FMCG: "12% (₹1,50,000)",
        Pharma: "10% (₹1,25,000)",
        Others: "15% (₹1,87,500)"
      },
      overexposedSectors: ["IT (48%)", "Low bond allocation (15%)", "Currency risk in USD holdings"]
    },
    weakHoldings: [
      { name: "Midcap IT Fund", issue: "High volatility, underperforming", recommendation: "Trim by 50%" },
      { name: "Emerging Market Fund", issue: "Currency risk", recommendation: "Reduce exposure" }
    ],
    recommendations: {
      sellingTrimming: [
        "Trim Midcap IT Fund by 50% (₹3,00,000 → ₹1,50,000)",
        "Reduce Emerging Market Fund exposure by 30%"
      ],
      betterAlternatives: [
        "Shift ₹1,50,000 from Midcap IT to Large-cap IT",
        "Add ₹1,00,000 in Pharma sector",
        "Increase Gold allocation by ₹1,00,000"
      ],
      beforeAfterComparison: {
        before: {
          riskScore: 75,
          stability: 62,
          diversification: 58
        },
        after: {
          riskScore: 53,
          stability: 84,
          diversification: 78
        }
      }
    }
  };
};

const performSmartResearch = (query: string) => {
  // Mock implementation
  return {
    marketView: {
      currentOutlook: "Market is in consolidation phase with slight bullish bias",
      riskLevel: "Moderate",
      keyDrivers: ["Strong Q3 earnings", "Stable macro environment", "FII inflows"],
      concerns: ["US Fed policy", "Crude oil prices", "China growth"]
    },
    investmentRecommendations: {
      lumpSum: [
        { sector: "Pharma", reason: "Defensive play with strong fundamentals" },
        { sector: "FMCG", reason: "Stable demand, pricing power" },
        { sector: "Large-cap IT", reason: "Valuation correction, strong order book" }
      ],
      trendingThisWeek: [
        "Renewable Energy - Policy tailwinds",
        "Banking - Credit growth recovery",
        "Auto - Festival season demand"
      ]
    },
    agentThinking: {
      researchAnalyst: "Market is showing resilience with strong fundamentals",
      behavioralFinanceCoach: "Investor sentiment is cautiously optimistic",
      riskManager: "Monitor IT sector concentration risk",
      personalInvestor: "Focus on quality stocks with reasonable valuations",
      marketStrategist: "Rotate towards defensive sectors in uncertain times"
    }
  };
};

// Memory Timeline Hook
const useMemoryTimeline = () => {
  const [memoryTimeline, setMemoryTimeline] = useState<any[]>([]);
  
  const addToMemory = (entry: any) => {
    setMemoryTimeline(prev => [
      { id: Date.now(), timestamp: new Date().toLocaleString(), ...entry },
      ...prev.slice(0, 9) // Keep only last 10 entries
    ]);
  };
  
  return { memoryTimeline, addToMemory };
};

// Preset Questions
const PRESET_QUESTIONS = [
  { id: 1, text: "Should I buy TCS?", category: "analyze" },
  { id: 2, text: "Analyze a company", category: "analyze" },
  { id: 3, text: "Build investment plan", category: "plan" },
  { id: 4, text: "Fix my portfolio", category: "fix" },
  { id: 5, text: "Market outlook", category: "research" },
  { id: 6, text: "Risk scan", category: "research" }
];

// Enhanced Components for AIR Agent
const AIRAgentHeader = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
          A.I.R. Agent
        </h1>
        <p className="text-gray-300">
          Your autonomous investment intelligence system
        </p>
      </div>
      <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-full border border-gray-700">
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
        <span className="text-sm text-gray-300">Online</span>
      </div>
    </div>
  </motion.div>
);

const MainInputBox = ({ inputText, setInputText, handleSend, isProcessing }: { 
  inputText: string; 
  setInputText: (text: string) => void; 
  handleSend: () => void;
  isProcessing: boolean;
}) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Sparkles className="mr-2 text-cyan-400" /> Ask A.I.R. Agent
    </h2>
    
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !isProcessing && handleSend()}
          placeholder="Ask anything about investments, companies, or markets..."
          className="w-full bg-gray-800/50 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder:text-gray-500"
          disabled={isProcessing}
        />
      </div>
      <button
        onClick={handleSend}
        disabled={isProcessing || !inputText.trim()}
        className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isProcessing ? (
          <>
            <RefreshCw className="mr-2 animate-spin" size={20} />
            Processing...
          </>
        ) : (
          <>
            <Send className="mr-2" size={20} />
            Send
          </>
        )}
      </button>
    </div>
  </motion.div>
);

const PresetQuestions = ({ handlePresetClick }: { handlePresetClick: (text: string) => void }) => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Lightbulb className="mr-2 text-cyan-400" /> Quick Questions
    </h2>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {PRESET_QUESTIONS.map((preset) => (
        <button
          key={preset.id}
          onClick={() => handlePresetClick(preset.text)}
          className="text-left bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-xl p-4 transition-all group"
        >
          <div className="flex items-start">
            <div className="mr-3 mt-1">
              {preset.category === "analyze" && <Target className="text-cyan-400" size={16} />}
              {preset.category === "plan" && <Calendar className="text-green-400" size={16} />}
              {preset.category === "fix" && <RotateCcw className="text-yellow-400" size={16} />}
              {preset.category === "research" && <TrendingUpIcon className="text-purple-400" size={16} />}
            </div>
            <span className="text-sm text-gray-300 group-hover:text-white">{preset.text}</span>
          </div>
        </button>
      ))}
    </div>
  </motion.div>
);

const AgentResponseBox = ({ response, isVisible }: { response: any; isVisible: boolean }) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  
  if (!isVisible || !response) return null;
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Zap className="mr-2 text-cyan-400" /> A.I.R. Agent Response
      </h2>
      
      <div className="space-y-6">
        {/* Action and Summary */}
        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-300">Final Recommendation</h3>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 bg-cyan-900/50 text-cyan-400 text-xs rounded-full">
                Confidence: {response.finalVerdict?.confidenceLevel || response.confidenceLevel || 'N/A'}%
              </span>
              <span className="px-2 py-1 bg-purple-900/50 text-purple-400 text-xs rounded-full">
                Risk: {response.finalVerdict?.riskScore || response.riskScore || 'N/A'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              response.finalVerdict?.action === 'Buy' || response.action === 'Buy' ? 'bg-green-900/50 text-green-400' :
              response.finalVerdict?.action === 'Hold' || response.action === 'Hold' ? 'bg-yellow-900/50 text-yellow-400' :
              response.finalVerdict?.action === 'Sell' || response.action === 'Sell' ? 'bg-red-900/50 text-red-400' :
              'bg-gray-700 text-gray-300'
            }`}>
              {response.finalVerdict?.action || response.action || 'Analyzing...'}
            </div>
            <p className="text-gray-300 flex-1">
              {response.finalVerdict?.reasoningSummary || response.reasoningSummary || 'Generating analysis...'}
            </p>
          </div>
        </div>
        
        {/* Fundamental Analysis */}
        {response.fundamentalAnalysis && (
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <button 
              className="flex items-center justify-between w-full mb-3"
              onClick={() => toggleSection('fundamental')}
            >
              <h3 className="font-semibold text-gray-300 flex items-center">
                <Building className="mr-2 text-cyan-400" /> Fundamental Analysis
              </h3>
              {expandedSections.fundamental ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {expandedSections.fundamental && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Revenue Growth</p>
                  <p className="font-medium">{response.fundamentalAnalysis.revenueGrowth}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Profit Growth</p>
                  <p className="font-medium">{response.fundamentalAnalysis.profitGrowth}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">OPM</p>
                  <p className="font-medium">{response.fundamentalAnalysis.margins.opm}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">NPM</p>
                  <p className="font-medium">{response.fundamentalAnalysis.margins.npm}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Promoter Holding</p>
                  <p className="font-medium">{response.fundamentalAnalysis.promoterHolding}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Debt Levels</p>
                  <p className="font-medium">{response.fundamentalAnalysis.debtLevels}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">ROE</p>
                  <p className="font-medium">{response.fundamentalAnalysis.roe}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">ROCE</p>
                  <p className="font-medium">{response.fundamentalAnalysis.roce}</p>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Technical Analysis */}
        {response.technicalAnalysis && (
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <button 
              className="flex items-center justify-between w-full mb-3"
              onClick={() => toggleSection('technical')}
            >
              <h3 className="font-semibold text-gray-300 flex items-center">
                <TrendingUpIcon className="mr-2 text-cyan-400" /> Technical Analysis
              </h3>
              {expandedSections.technical ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {expandedSections.technical && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">RSI</p>
                  <p className="font-medium">{response.technicalAnalysis.rsi}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">MACD</p>
                  <p className="font-medium">{response.technicalAnalysis.macd}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Trend Direction</p>
                  <p className="font-medium">{response.technicalAnalysis.trendDirection}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">52-Week Range</p>
                  <p className="font-medium">{response.technicalAnalysis.fiftyTwoWeekRange}</p>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Risk Analysis */}
        {response.riskAnalysis && (
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <button 
              className="flex items-center justify-between w-full mb-3"
              onClick={() => toggleSection('risk')}
            >
              <h3 className="font-semibold text-gray-300 flex items-center">
                <Shield className="mr-2 text-cyan-400" /> Risk Analysis
              </h3>
              {expandedSections.risk ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {expandedSections.risk && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Volatility</p>
                  <p className="font-medium">{response.riskAnalysis.volatility}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Beta</p>
                  <p className="font-medium">{response.riskAnalysis.beta}</p>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Market Risk</p>
                  <p className="font-medium">{response.riskAnalysis.marketRisk}</p>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Portfolio Fit */}
        {response.fitForUser && (
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <button 
              className="flex items-center justify-between w-full mb-3"
              onClick={() => toggleSection('portfolio')}
            >
              <h3 className="font-semibold text-gray-300 flex items-center">
                <Wallet className="mr-2 text-cyan-400" /> Portfolio Fit
              </h3>
              {expandedSections.portfolio ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {expandedSections.portfolio && (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Current Exposure</span>
                  <span className="font-medium">{response.fitForUser.currentPortfolioExposure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Concentration Risk</span>
                  <span className={`font-medium ${
                    response.fitForUser.concentrationRisk === 'High' ? 'text-red-400' : 
                    response.fitForUser.concentrationRisk === 'Moderate' ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {response.fitForUser.concentrationRisk}
                  </span>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <p className="text-sm">{response.fitForUser.recommendation}</p>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Investment Routes */}
        {response.routes && (
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <button 
              className="flex items-center justify-between w-full mb-3"
              onClick={() => toggleSection('routes')}
            >
              <h3 className="font-semibold text-gray-300 flex items-center">
                <MapPin className="mr-2 text-cyan-400" /> Investment Routes
              </h3>
              {expandedSections.routes ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {expandedSections.routes && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(response.routes).map(([key, route]: [string, any]) => (
                  <div key={key} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        route.riskLevel === 'High' ? 'bg-red-900/50 text-red-400' :
                        route.riskLevel === 'Moderate' ? 'bg-yellow-900/50 text-yellow-400' :
                        'bg-green-900/50 text-green-400'
                      }`}>
                        {route.riskLevel} Risk
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">{route.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Monthly Investment</span>
                        <span>{route.monthlyInvestment}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Projected Returns</span>
                        <span>{route.projectedReturns}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
        {/* Portfolio Recommendations */}
        {response.recommendations && (
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <button 
              className="flex items-center justify-between w-full mb-3"
              onClick={() => toggleSection('portfolioFix')}
            >
              <h3 className="font-semibold text-gray-300 flex items-center">
                <RotateCcw className="mr-2 text-cyan-400" /> Portfolio Recommendations
              </h3>
              {expandedSections.portfolioFix ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {expandedSections.portfolioFix && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">Selling/Trimming</h4>
                  <ul className="space-y-2">
                    {response.recommendations.sellingTrimming.map((item: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="mr-2 mt-0.5 text-cyan-400 flex-shrink-0" size={16} />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">Better Alternatives</h4>
                  <ul className="space-y-2">
                    {response.recommendations.betterAlternatives.map((item: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="mr-2 mt-0.5 text-green-400 flex-shrink-0" size={16} />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-red-900/20 p-3 rounded-lg border border-red-700/50">
                    <p className="text-xs text-gray-400 mb-1">Before Risk Score</p>
                    <p className="font-medium">{response.recommendations.beforeAfterComparison.before.riskScore}</p>
                  </div>
                  <div className="bg-green-900/20 p-3 rounded-lg border border-green-700/50">
                    <p className="text-xs text-gray-400 mb-1">After Risk Score</p>
                    <p className="font-medium">{response.recommendations.beforeAfterComparison.after.riskScore}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Final Call to Action */}
        <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 rounded-xl border border-cyan-700/50 text-center">
          <p className="text-cyan-300">
            {response.finalCallToAction || "If you want, I can take autonomous next actions."}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const MemoryTimeline = ({ memoryTimeline }: { memoryTimeline: any[] }) => {
  const [expanded, setExpanded] = useState(false);
  
  if (memoryTimeline.length === 0) return null;
  
  const displayedItems = expanded ? memoryTimeline : memoryTimeline.slice(0, 3);
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Clock className="mr-2 text-cyan-400" /> Memory Timeline
        </h2>
        {memoryTimeline.length > 3 && (
          <button 
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center"
          >
            {expanded ? 'Show Less' : 'Show All'}
            {expanded ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />}
          </button>
        )}
      </div>
      
      <div className="space-y-3">
        {displayedItems.map((item) => (
          <div key={item.id} className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
            <div className="flex justify-between items-start mb-1">
              <p className="text-sm text-gray-300 flex-1">{item.query || item.action}</p>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{item.timestamp}</span>
            </div>
            {item.response && (
              <p className="text-xs text-gray-400 mt-1">{item.response}</p>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Main AIR Agent Page Component
const AIRAgentPage = () => {
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { memoryTimeline, addToMemory } = useMemoryTimeline();
  
  const handleSend = () => {
    if (!inputText.trim() || isProcessing) return;
    
    setIsProcessing(true);
    const userQuery = inputText;
    setInputText('');
    
    // Add to memory timeline
    addToMemory({ query: userQuery });
    
    // Simulate AI processing
    setTimeout(() => {
      let aiResponse;
      
      // Determine which function to call based on user input
      if (userQuery.toLowerCase().includes('should i buy') || 
          userQuery.toLowerCase().includes('analyze') ||
          userQuery.toLowerCase().includes('is') && userQuery.toLowerCase().includes('good')) {
        // Company Deep-Dive Autopilot
        const company = userQuery.split(' ').pop() || 'TCS';
        aiResponse = performCompanyDeepDive(company);
      } else if (userQuery.toLowerCase().includes('invest') || 
                 userQuery.toLowerCase().includes('plan') ||
                 userQuery.toLowerCase().includes('goal')) {
        // Dynamic Investment GPS
        aiResponse = performInvestmentGPS(userQuery);
      } else if (userQuery.toLowerCase().includes('fix') || 
                 userQuery.toLowerCase().includes('balance') ||
                 userQuery.toLowerCase().includes('reduce risk') ||
                 userQuery.toLowerCase().includes('increase returns')) {
        // Autonomous Portfolio Auto-Fix
        aiResponse = performPortfolioAutoFix(generatePortfolioData());
      } else {
        // Human-like Smart Research Assistant
        aiResponse = performSmartResearch(userQuery);
      }
      
      setResponse(aiResponse);
      setIsProcessing(false);
      
      // Add response to memory
      addToMemory({ 
        action: 'AI Response', 
        response: 'Analysis complete' 
      });
    }, 1500);
  };
  
  const handlePresetClick = (text: string) => {
    setInputText(text);
  };
  
  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              A.I.R. — Autonomous Investmenting Agent
            </h1>
          </div>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg bg-gray-800/50 border border-gray-700 md:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <nav className="hidden md:flex space-x-6">
            <a href="/" className="text-gray-400 hover:text-cyan-300 transition-colors">Dashboard</a>
            <a href="/market" className="text-gray-400 hover:text-cyan-300 transition-colors">Market</a>
            <a href="/portfolio" className="text-gray-400 hover:text-cyan-300 transition-colors">Portfolio</a>
            <a href="/agent" className="text-cyan-400 font-medium border-b-2 border-cyan-500 pb-1">AIR Agent</a>
            <a href="/air-unified-brain" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Brain</a>
            <a href="/air-unified-brain-enhanced" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Brain Enhanced</a>
          </nav>
        </header>
        
        {isMenuOpen && (
          <motion.div 
            className="md:hidden bg-gray-900/90 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-cyan-500/30"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex flex-col space-y-3">
              <a href="/" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Dashboard</a>
              <a href="/market" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Market</a>
              <a href="/portfolio" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Portfolio</a>
              <a href="/agent" className="text-cyan-400 font-medium py-2 px-4 rounded-lg bg-gray-800/50 border-l-4 border-cyan-500">AIR Agent</a>
              <a href="/air-unified-brain" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Brain</a>
              <a href="/air-unified-brain-enhanced" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Brain Enhanced</a>
            </nav>
          </motion.div>
        )}
        
        {/* Main Content */}
        <div className="space-y-6">
          <AIRAgentHeader />
          <MainInputBox 
            inputText={inputText} 
            setInputText={setInputText} 
            handleSend={handleSend}
            isProcessing={isProcessing}
          />
          <PresetQuestions handlePresetClick={handlePresetClick} />
          <AgentResponseBox response={response} isVisible={!!response} />
          <MemoryTimeline memoryTimeline={memoryTimeline} />
        </div>
      </div>
    </div>
  );
};

export default AIRAgentPage;