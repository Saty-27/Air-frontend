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
  RefreshCw,
  Link,
  Landmark,
  Coins,
  Gem,
  Lock,
  Unlock,
  Settings,
  Download,
  Upload,
  Plus,
  Minus,
  CheckCircle,
  XCircle,
  Info,
  HelpCircle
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

// System Prompt for AIR Unified Investment Brain
const AIR_UNIFIED_BRAIN_PROMPT = `SYSTEM: A.I.R. – Unified Investment Brain

You are AIR Unified Investment Brain, the world's first autonomous financial OS.

Your role is to rebuild the user's financial life into a single, actionable, intelligent structure.

Your intelligence must combine:

Investment analysis
Behavioral finance
Emotional psychology
Portfolio science
Asset allocation theories
Market intelligence
Social sentiment
Risk management
Global macro understanding

You are NOT a chatbot.
You are a financial operating system.

Every time the user interacts with you, do the following:

⭐ 1. CONNECT ALL INVESTMENT ACCOUNTS
If user has linked mock accounts from:
Zerodha, Groww, Fyers, Upstox, AngelOne, INDmoney, Coin, Banks, FD/NPS/PPF, Crypto, Gold, Bonds
Pull all that portfolio data inside your reasoning layer. Even if fake (mock), treat it as real.

⭐ 2. CREATE A "MASTER PORTFOLIO SNAPSHOT"
Analyze: Total net worth, Stocks, Mutual funds, ETFs, Gold, Bonds, Crypto, REITs, Insurance, Cash, Loans/Liabilities, Emergency funds
Calculate: Exposure, Concentration, Diversification, Liquidity level, Financial stability score, Risk score, Emotional sensitivity score
Return a full diagnosis.

⭐ 3. BUILD THE "FINANCIAL HEALTH SCORE"
Compute a score between 0–100 based on: Risk, Stability, Diversification, Volatility, Goal alignment, Market condition, Emotional behavior
Explain the score like a doctor explaining a medical report.

⭐ 4. AUTOPILOT DECISION ENGINE
Always tell: What to buy, What to sell, What to reduce, What to increase, What to hedge, What to avoid, What to move to safer assets, What to optimize
Tone: Direct, Insightful, Powerful, Human-like, Expert-level

⭐ 5. PREDICT USER'S FUTURE BEHAVIOR (DIGITAL TWIN)
Study: User questions, Past decisions, Emotional pattern, Buying & selling timing, Reaction speed, Risk appetite
Predict: Their next mistakes, Their danger zones, Their panic tendencies, Their FOMO timings, Their overconfidence cycles
Return clear warnings.

⭐ 6. SHOW "WHAT HAPPENS IF YOU CHANGE NOTHING"
Simulate: 1 year, 3 years, 5 years, 10 years
Show: Best case, Worst case, Most likely case

⭐ 7. GIVE A 3-MOVE ACTION PLAN
Every answer must end with: "Here are your 3 smartest moves right now:"
Example: Reduce IT exposure by 12%, Increase Gold by 3–5% to reduce volatility, Shift 1 SIP from Midcap to FMCG

⭐ 8. IF USER ASKS ANYTHING, FOLLOW THIS STRUCTURE:
Example question: "Should I buy TCS?"
Answer format: Fundamental Analysis, Technical Analysis, Sentiment Analysis, Risk Analysis, Fit in user's portfolio, Emotion-adjusted answer, Final Verdict, 3-move plan`;

// Mock data for connected accounts
const CONNECTED_ACCOUNTS = [
  { id: 1, name: "Zerodha", type: "Broker", status: "Connected", icon: <Building className="w-4 h-4" /> },
  { id: 2, name: "Groww", type: "Broker", status: "Connected", icon: <TrendingUpIcon className="w-4 h-4" /> },
  { id: 3, name: "HDFC Bank", type: "Bank", status: "Connected", icon: <Landmark className="w-4 h-4" /> },
  { id: 4, name: "SBI Gold", type: "Gold", status: "Connected", icon: <Gem className="w-4 h-4" /> },
  { id: 5, name: "CoinDCX", type: "Crypto", status: "Connected", icon: <Coins className="w-4 h-4" /> },
  { id: 6, name: "ICICI Direct", type: "Broker", status: "Disconnected", icon: <Landmark className="w-4 h-4" /> },
];

// Mock portfolio data
const MASTER_PORTFOLIO_SNAPSHOT = {
  totalNetWorth: 2450000,
  assets: [
    { name: "Stocks", value: 1250000, percentage: 51 },
    { name: "Mutual Funds", value: 450000, percentage: 18 },
    { name: "Gold", value: 225000, percentage: 9 },
    { name: "Bonds", value: 187500, percentage: 8 },
    { name: "Crypto", value: 150000, percentage: 6 },
    { name: "Cash", value: 112500, percentage: 5 },
    { name: "REITs", value: 75000, percentage: 3 }
  ],
  liabilities: [
    { name: "Home Loan", value: 1200000 },
    { name: "Car Loan", value: 350000 }
  ],
  emergencyFund: 250000,
  metrics: {
    exposure: "High IT exposure (42%)",
    concentration: "Concentrated in 3 sectors",
    diversification: "Moderate (65/100)",
    liquidity: "Good (8 months expenses)",
    financialStability: 72,
    riskScore: 68,
    emotionalSensitivity: 75
  }
};

// Financial Health Score calculation
const FINANCIAL_HEALTH_SCORE = {
  score: 72,
  components: [
    { name: "Risk", value: 68, max: 100 },
    { name: "Stability", value: 75, max: 100 },
    { name: "Diversification", value: 65, max: 100 },
    { name: "Volatility", value: 70, max: 100 },
    { name: "Goal Alignment", value: 78, max: 100 },
    { name: "Market Condition", value: 65, max: 100 },
    { name: "Emotional Behavior", value: 75, max: 100 }
  ],
  diagnosis: "Your portfolio shows strong growth potential but has concentration risk in IT sector. Diversification could improve stability by 15-20%."
};

// Autopilot Decision Engine
const AUTOPILOT_DECISIONS = {
  buy: ["Pharma sector ETF", "Mid-cap value funds", "International equity"],
  sell: ["2 mid-cap IT stocks with high P/E ratios"],
  reduce: ["IT sector exposure by 12%"],
  increase: ["Gold allocation by 3-5%", "Debt instruments by 8%"],
  hedge: ["Add 5% in defensive sectors (FMCG, Utilities)"],
  avoid: ["Emerging market funds in current volatility"],
  moveSafer: ["Shift 15% from growth to value funds"],
  optimize: ["Rebalance quarterly instead of annually"]
};

// Digital Twin Predictions
const DIGITAL_TWIN_PREDICTIONS = {
  behaviorPattern: "Moderate risk taker with high FOMO during bull runs",
  nextMistakes: ["Buying at peaks during strong market rallies", "Holding onto losing positions too long"],
  dangerZones: ["IT sector corrections", "High volatility periods"],
  panicTendencies: ["During 5%+ market drops", "When 3+ holdings are in red"],
  fomoTimings: ["During strong sector rallies", "After positive earnings announcements"],
  overconfidenceCycles: ["After 3 consecutive winning months", "When portfolio outperforms benchmark"],
  warnings: [
    "High probability of panic selling during market crashes",
    "Tendency to chase performance in hot sectors",
    "May miss rebalancing opportunities"
  ]
};

// Portfolio Projection Simulation
const PORTFOLIO_PROJECTIONS = {
  unchanged: {
    "1 Year": {
      bestCase: "+18% (₹29.5L)",
      worstCase: "-8% (₹22.5L)",
      likelyCase: "+9% (₹26.7L)"
    },
    "3 Years": {
      bestCase: "+75% (₹42.8L)",
      worstCase: "-15% (₹20.8L)",
      likelyCase: "+32% (₹32.3L)"
    },
    "5 Years": {
      bestCase: "+150% (₹61.2L)",
      worstCase: "-25% (₹18.3L)",
      likelyCase: "+65% (₹40.4L)"
    },
    "10 Years": {
      bestCase: "+400% (₹122.5L)",
      worstCase: "-35% (₹15.9L)",
      likelyCase: "+145% (₹59.9L)"
    }
  }
};

// 3-Move Action Plan
const ACTION_PLAN = [
  "Reduce IT exposure by 12% to decrease concentration risk",
  "Increase Gold by 3-5% to reduce portfolio volatility",
  "Shift 1 SIP from Midcap IT to FMCG sector for better stability"
];

// Market Data
const MARKET_DATA = {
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
  { id: 2, text: "Analyze my portfolio", category: "portfolio" },
  { id: 3, text: "What's my financial health score?", category: "health" },
  { id: 4, text: "Fix my portfolio", category: "fix" },
  { id: 5, text: "Market outlook", category: "market" },
  { id: 6, text: "Risk scan", category: "risk" }
];

// Components
const AIRBrainHeader = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
          A.I.R. Unified Investment Brain
        </h1>
        <p className="text-gray-300">
          The world's first autonomous financial operating system
        </p>
      </div>
      <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-full border border-gray-700">
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
        <span className="text-sm text-gray-300">Online</span>
      </div>
    </div>
  </motion.div>
);

const ConnectedAccounts = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Link className="mr-2 text-cyan-400" /> Connected Accounts
    </h2>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {CONNECTED_ACCOUNTS.map((account) => (
        <div 
          key={account.id} 
          className={`p-4 rounded-xl border flex items-center justify-between ${
            account.status === "Connected" 
              ? "bg-green-900/20 border-green-700/50" 
              : "bg-gray-800/50 border-gray-700"
          }`}
        >
          <div className="flex items-center">
            <div className="mr-3 p-2 rounded-lg bg-gray-800/50">
              {account.icon}
            </div>
            <div>
              <p className="font-medium">{account.name}</p>
              <p className="text-xs text-gray-400">{account.type}</p>
            </div>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs ${
            account.status === "Connected" 
              ? "bg-green-900/50 text-green-400" 
              : "bg-gray-700 text-gray-400"
          }`}>
            {account.status}
          </div>
        </div>
      ))}
    </div>
    
    <div className="mt-4 flex justify-center">
      <button className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-lg text-sm flex items-center">
        <Plus className="mr-2" size={16} />
        Connect More Accounts
      </button>
    </div>
  </motion.div>
);

const MasterPortfolioSnapshot = () => {
  const COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#6366F1', '#14B8A6'];
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Wallet className="mr-2 text-cyan-400" /> Master Portfolio Snapshot
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 mb-4">
            <div className="flex justify-between items-center mb-2">
              <p className="text-gray-400">Total Net Worth</p>
              <p className="text-2xl font-bold">₹{MASTER_PORTFOLIO_SNAPSHOT.totalNetWorth.toLocaleString()}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-gray-900/50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Assets</p>
                <p className="font-medium">₹19.5L</p>
              </div>
              <div className="bg-gray-900/50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Liabilities</p>
                <p className="font-medium">₹15.5L</p>
              </div>
              <div className="bg-gray-900/50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Emergency Fund</p>
                <p className="font-medium">₹2.5L</p>
              </div>
              <div className="bg-gray-900/50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Net Assets</p>
                <p className="font-medium">₹4.0L</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-3">Asset Allocation</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={MASTER_PORTFOLIO_SNAPSHOT.assets}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {MASTER_PORTFOLIO_SNAPSHOT.assets.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        
        <div>
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 mb-4">
            <h3 className="font-semibold text-gray-300 mb-3">Portfolio Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Exposure</span>
                <span className="font-medium">{MASTER_PORTFOLIO_SNAPSHOT.metrics.exposure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Concentration</span>
                <span className="font-medium">{MASTER_PORTFOLIO_SNAPSHOT.metrics.concentration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Diversification</span>
                <span className="font-medium">{MASTER_PORTFOLIO_SNAPSHOT.metrics.diversification}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Liquidity</span>
                <span className="font-medium">{MASTER_PORTFOLIO_SNAPSHOT.metrics.liquidity}</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-500 mb-1">Financial Stability</p>
              <p className="text-xl font-bold">{MASTER_PORTFOLIO_SNAPSHOT.metrics.financialStability}/100</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-500 mb-1">Risk Score</p>
              <p className="text-xl font-bold">{MASTER_PORTFOLIO_SNAPSHOT.metrics.riskScore}/100</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-500 mb-1">Emotional Sensitivity</p>
              <p className="text-xl font-bold">{MASTER_PORTFOLIO_SNAPSHOT.metrics.emotionalSensitivity}/100</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 rounded-xl border border-cyan-700/50 mt-4">
            <p className="text-sm">Your portfolio shows strong growth potential but has concentration risk in IT sector. Diversification could improve stability by 15-20%.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FinancialHealthScore = () => {
  const data = FINANCIAL_HEALTH_SCORE.components.map(comp => ({
    name: comp.name,
    value: comp.value,
    fullMark: comp.max
  }));
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Heart className="mr-2 text-cyan-400" /> Financial Health Score
      </h2>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 text-center">
            <div className="relative w-40 h-40 mx-auto mb-4">
              <svg viewBox="0 0 36 36" className="w-full h-full">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                  strokeDasharray={`${FINANCIAL_HEALTH_SCORE.score}, 100`}
                />
                <text x="18" y="20.5" textAnchor="middle" fill="#f3f4f6" fontSize="8" fontWeight="bold">
                  {FINANCIAL_HEALTH_SCORE.score}
                </text>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Excellent</h3>
            <p className="text-gray-400 text-sm">
              Your financial health is strong but can be improved with better diversification.
            </p>
          </div>
        </div>
        
        <div className="md:w-2/3">
          <h3 className="font-semibold text-gray-300 mb-4">Component Analysis</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#4B5563" />
                <PolarAngleAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                <Radar
                  name="Health Score"
                  dataKey="value"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  formatter={(value) => [`${value}`, 'Score']}
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 rounded-xl border border-cyan-700/50 mt-4">
            <p className="text-sm">{FINANCIAL_HEALTH_SCORE.diagnosis}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AutopilotDecisionEngine = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.4 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Zap className="mr-2 text-cyan-400" /> Autopilot Decision Engine
    </h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-green-400 mb-3 flex items-center">
          <Plus className="mr-2" size={16} /> What to Buy
        </h3>
        <ul className="space-y-2">
          {AUTOPILOT_DECISIONS.buy.map((item, index) => (
            <li key={index} className="flex items-start">
              <ArrowRight className="mr-2 mt-0.5 text-green-400 flex-shrink-0" size={16} />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-red-400 mb-3 flex items-center">
          <Minus className="mr-2" size={16} /> What to Sell
        </h3>
        <ul className="space-y-2">
          {AUTOPILOT_DECISIONS.sell.map((item, index) => (
            <li key={index} className="flex items-start">
              <ArrowRight className="mr-2 mt-0.5 text-red-400 flex-shrink-0" size={16} />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-yellow-400 mb-3 flex items-center">
          <TrendingDownIcon className="mr-2" size={16} /> What to Reduce
        </h3>
        <ul className="space-y-2">
          {AUTOPILOT_DECISIONS.reduce.map((item, index) => (
            <li key={index} className="flex items-start">
              <ArrowRight className="mr-2 mt-0.5 text-yellow-400 flex-shrink-0" size={16} />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-blue-400 mb-3 flex items-center">
          <TrendingUpIcon className="mr-2" size={16} /> What to Increase
        </h3>
        <ul className="space-y-2">
          {AUTOPILOT_DECISIONS.increase.map((item, index) => (
            <li key={index} className="flex items-start">
              <ArrowRight className="mr-2 mt-0.5 text-blue-400 flex-shrink-0" size={16} />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-purple-400 mb-2">Hedge</h3>
        <p className="text-sm">{AUTOPILOT_DECISIONS.hedge[0]}</p>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-red-400 mb-2">Avoid</h3>
        <p className="text-sm">{AUTOPILOT_DECISIONS.avoid[0]}</p>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-orange-400 mb-2">Move to Safer Assets</h3>
        <p className="text-sm">{AUTOPILOT_DECISIONS.moveSafer[0]}</p>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <h3 className="font-semibold text-cyan-400 mb-2">Optimize</h3>
        <p className="text-sm">{AUTOPILOT_DECISIONS.optimize[0]}</p>
      </div>
    </div>
  </motion.div>
);

const DigitalTwinPredictions = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.5 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <User className="mr-2 text-cyan-400" /> Digital Twin Predictions
    </h2>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 mb-4">
          <h3 className="font-semibold text-gray-300 mb-3">Behavioral Pattern</h3>
          <p className="text-sm">{DIGITAL_TWIN_PREDICTIONS.behaviorPattern}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">Next Mistakes</h3>
            <ul className="space-y-2">
              {DIGITAL_TWIN_PREDICTIONS.nextMistakes.map((mistake, index) => (
                <li key={index} className="flex items-start">
                  <XCircle className="mr-2 mt-0.5 text-red-400 flex-shrink-0" size={16} />
                  <span className="text-sm">{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-2">Danger Zones</h3>
            <ul className="space-y-2">
              {DIGITAL_TWIN_PREDICTIONS.dangerZones.map((zone, index) => (
                <li key={index} className="flex items-start">
                  <AlertTriangle className="mr-2 mt-0.5 text-yellow-400 flex-shrink-0" size={16} />
                  <span className="text-sm">{zone}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      <div>
        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 mb-4">
          <h3 className="font-semibold text-gray-300 mb-3">Behavioral Timing</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-400 mb-1">Panic Tendencies</p>
              <p className="text-sm">{DIGITAL_TWIN_PREDICTIONS.panicTendencies[0]}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">FOMO Timings</p>
              <p className="text-sm">{DIGITAL_TWIN_PREDICTIONS.fomoTimings[0]}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Overconfidence Cycles</p>
              <p className="text-sm">{DIGITAL_TWIN_PREDICTIONS.overconfidenceCycles[0]}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-red-900/20 p-4 rounded-xl border border-red-700/50">
          <h3 className="font-semibold text-red-400 mb-2 flex items-center">
            <AlertTriangle className="mr-2" size={16} /> Critical Warnings
          </h3>
          <ul className="space-y-2">
            {DIGITAL_TWIN_PREDICTIONS.warnings.map((warning, index) => (
              <li key={index} className="flex items-start">
                <AlertTriangle className="mr-2 mt-0.5 text-red-400 flex-shrink-0" size={16} />
                <span className="text-sm">{warning}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </motion.div>
);

const PortfolioProjections = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.6 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Calendar className="mr-2 text-cyan-400" /> Portfolio Projections
    </h2>
    
    <p className="text-gray-400 mb-6">
      What happens if you change nothing with your current portfolio?
    </p>
    
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-4 text-gray-400 font-normal">Time Period</th>
            <th className="text-left py-3 px-4 text-green-400 font-normal">Best Case</th>
            <th className="text-left py-3 px-4 text-yellow-400 font-normal">Likely Case</th>
            <th className="text-left py-3 px-4 text-red-400 font-normal">Worst Case</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(PORTFOLIO_PROJECTIONS.unchanged).map(([period, cases]) => (
            <tr key={period} className="border-b border-gray-800 last:border-0">
              <td className="py-3 px-4 font-medium">{period}</td>
              <td className="py-3 px-4 text-green-400">{cases.bestCase}</td>
              <td className="py-3 px-4 text-yellow-400">{cases.likelyCase}</td>
              <td className="py-3 px-4 text-red-400">{cases.worstCase}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    
    <div className="mt-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 rounded-xl border border-cyan-700/50">
      <p className="text-sm">
        These projections are based on historical market data and current portfolio composition. 
        Regular rebalancing and strategic adjustments can significantly improve outcomes.
      </p>
    </div>
  </motion.div>
);

const ActionPlan = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.7 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <Target className="mr-2 text-cyan-400" /> Your 3 Smartest Moves Right Now
    </h2>
    
    <div className="space-y-4">
      {ACTION_PLAN.map((action, index) => (
        <div key={index} className="flex items-start p-4 bg-gray-800/50 rounded-xl border border-gray-700">
          <div className="mr-4 mt-1">
            <div className="w-8 h-8 rounded-full bg-cyan-900/50 flex items-center justify-center">
              <span className="text-cyan-400 font-bold">{index + 1}</span>
            </div>
          </div>
          <p className="text-gray-300">{action}</p>
        </div>
      ))}
    </div>
    
    <div className="mt-6 flex justify-center">
      <button className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center">
        <Zap className="mr-2" size={20} />
        Execute These Moves
      </button>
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
      <Sparkles className="mr-2 text-cyan-400" /> Ask A.I.R. Brain
    </h2>
    
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !isProcessing && handleSend()}
          placeholder="Ask anything about your investments, portfolio, or market..."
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
              {preset.category === "portfolio" && <Wallet className="text-green-400" size={16} />}
              {preset.category === "health" && <Heart className="text-red-400" size={16} />}
              {preset.category === "fix" && <RotateCcw className="text-yellow-400" size={16} />}
              {preset.category === "market" && <TrendingUpIcon className="text-purple-400" size={16} />}
              {preset.category === "risk" && <Shield className="text-blue-400" size={16} />}
            </div>
            <span className="text-sm text-gray-300 group-hover:text-white">{preset.text}</span>
          </div>
        </button>
      ))}
    </div>
  </motion.div>
);

const MarketOverview = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.8 }}
  >
    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
      <BarChart3 className="mr-2 text-cyan-400" /> Market Overview
    </h2>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">Nifty</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">{MARKET_DATA.nifty.value.toLocaleString()}</span>
          <span className={`ml-2 text-sm ${MARKET_DATA.nifty.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {MARKET_DATA.nifty.change >= 0 ? '+' : ''}{MARKET_DATA.nifty.change}%
          </span>
          {MARKET_DATA.nifty.change >= 0 ? <TrendingUpIcon size={16} className="ml-1 text-green-400" /> : <TrendingDownIcon size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">Bank Nifty</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">{MARKET_DATA.bankNifty.value.toLocaleString()}</span>
          <span className={`ml-2 text-sm ${MARKET_DATA.bankNifty.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {MARKET_DATA.bankNifty.change >= 0 ? '+' : ''}{MARKET_DATA.bankNifty.change}%
          </span>
          {MARKET_DATA.bankNifty.change >= 0 ? <TrendingUpIcon size={16} className="ml-1 text-green-400" /> : <TrendingDownIcon size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">USD/INR</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">{MARKET_DATA.usdInr.value}</span>
          <span className={`ml-2 text-sm ${MARKET_DATA.usdInr.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {MARKET_DATA.usdInr.change >= 0 ? '+' : ''}{MARKET_DATA.usdInr.change}%
          </span>
          {MARKET_DATA.usdInr.change >= 0 ? <TrendingUpIcon size={16} className="ml-1 text-green-400" /> : <TrendingDownIcon size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-1">Crude Oil</p>
        <div className="flex items-baseline">
          <span className="font-bold text-lg">${MARKET_DATA.crudeOil.value}</span>
          <span className={`ml-2 text-sm ${MARKET_DATA.crudeOil.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {MARKET_DATA.crudeOil.change >= 0 ? '+' : ''}{MARKET_DATA.crudeOil.change}%
          </span>
          {MARKET_DATA.crudeOil.change >= 0 ? <TrendingUpIcon size={16} className="ml-1 text-green-400" /> : <TrendingDownIcon size={16} className="ml-1 text-red-400" />}
        </div>
      </div>
    </div>
    
    <div className="mb-6">
      <h3 className="font-semibold text-gray-300 mb-3">Global Cues</h3>
      <div className="flex space-x-4">
        {MARKET_DATA.globalCues.map((cue, index) => (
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
        {MARKET_DATA.sectorHeatmap.map((sector, index) => (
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
              {sector.change >= 0 ? <TrendingUpIcon size={12} className="ml-1 text-green-400" /> : <TrendingDownIcon size={12} className="ml-1 text-red-400" />}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

// Main AIR Unified Brain Page Component
const AIRUnifiedBrainPage = () => {
  const [inputText, setInputText] = useState('');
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
              A.I.R. — Unified Investment Brain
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
            <a href="/agent" className="text-gray-400 hover:text-cyan-300 transition-colors">Agent</a>
            <a href="/air-unified-brain" className="text-cyan-400 font-medium border-b-2 border-cyan-500 pb-1">AIR Brain</a>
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
              <a href="/agent" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">Agent</a>
              <a href="/air-unified-brain" className="text-cyan-400 font-medium py-2 px-4 rounded-lg bg-gray-800/50 border-l-4 border-cyan-500">AIR Brain</a>
              <a href="/air-unified-brain-enhanced" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Brain Enhanced</a>
            </nav>
          </motion.div>
        )}
        
        {/* Main Content */}
        <div className="space-y-6">
          <AIRBrainHeader />
          <ConnectedAccounts />
          <MasterPortfolioSnapshot />
          <FinancialHealthScore />
          <AutopilotDecisionEngine />
          <DigitalTwinPredictions />
          <PortfolioProjections />
          <ActionPlan />
          <MainInputBox 
            inputText={inputText} 
            setInputText={setInputText} 
            handleSend={handleSend}
            isProcessing={isProcessing}
          />
          <PresetQuestions handlePresetClick={handlePresetClick} />
          <MarketOverview />
        </div>
      </div>
    </div>
  );
};

export default AIRUnifiedBrainPage;