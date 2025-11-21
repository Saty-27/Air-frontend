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
  HelpCircle,
  MessageSquare,
  Maximize2,
  Minimize2,
  Bot,
  Cpu,
  Radio,
  Wifi,
  Battery,
  Zap as Lightning,
  Eye as EyeIcon,
  EyeOff,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  MoreHorizontal,
  CornerUpLeft,
  CornerDownRight,
  Database,
  PieChart,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon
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
  { id: 1, name: "Zerodha", type: "Broker", status: "Connected", icon: <TrendingUpIcon className="w-4 h-4" /> },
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

// Agent Actions
const AGENT_ACTIONS = [
  "Scan My Portfolio",
  "Fix My Portfolio",
  "Analyze TCS",
  "Reduce My Risk",
  "Increase My Returns",
  "Monthly Plan",
  "Long-Term Strategy",
  "Buy vs Don't Buy",
  "Tax Optimization",
  "Emotion Check"
];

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

// Enhanced Agent Panel Component
const AgentPanel = ({ isExpanded, setIsExpanded, messages, inputText, setInputText, handleSend, isProcessing }: { 
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  messages: any[];
  inputText: string;
  setInputText: (text: string) => void;
  handleSend: () => void;
  isProcessing: boolean;
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6 overflow-hidden"
      initial={false}
      animate={{ height: isExpanded ? "auto" : "auto" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Agent Header */}
      <div className="p-4 border-b border-cyan-500/30 flex items-center justify-between bg-gradient-to-r from-gray-900 to-black">
        <div className="flex items-center">
          <div className="relative mr-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <Brain className="text-white" size={20} />
            </div>
            <motion.div 
              className="absolute inset-0 rounded-full bg-cyan-500/30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 0.3, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
          <div>
            <h2 className="font-bold text-white">A.I.R. Brain</h2>
            <p className="text-xs text-cyan-400">Autonomous Investment Reagent</p>
          </div>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 rounded-lg hover:bg-gray-800/50"
        >
          {isExpanded ? <Minimize2 size={20} className="text-gray-400" /> : <Maximize2 size={20} className="text-gray-400" />}
        </button>
      </div>
      
      {/* Agent Content */}
      <div className="p-4">
        {isExpanded ? (
          <>
            {/* Messages */}
            <div className="h-64 overflow-y-auto mb-4 space-y-4 pr-2">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'ai' ? (
                    <div className="max-w-[85%] bg-gray-800/50 rounded-2xl p-4 border border-gray-700">
                      <div className="flex items-center mb-2">
                        <Brain className="text-cyan-400 mr-2" size={16} />
                        <span className="text-xs font-medium text-cyan-400">A.I.R. Brain</span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                    </div>
                  ) : (
                    <div className="max-w-[85%] bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-4 text-white">
                      <p className="text-sm">{message.text}</p>
                    </div>
                  )}
                </div>
              ))}
              {isProcessing && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] bg-gray-800/50 rounded-2xl p-4 border border-gray-700">
                    <div className="flex items-center mb-2">
                      <Brain className="text-cyan-400 mr-2" size={16} />
                      <span className="text-xs font-medium text-cyan-400">A.I.R. Brain</span>
                    </div>
                    <div className="flex items-center">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                      <span className="text-sm ml-2">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-4">
              {AGENT_ACTIONS.map((action, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setInputText(action);
                    handleSend();
                  }}
                  className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-2 py-1.5 rounded-lg truncate"
                >
                  {action}
                </button>
              ))}
            </div>
            
            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isProcessing && handleSend()}
                placeholder="Ask A.I.R. Brain anything..."
                className="flex-1 bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder:text-gray-500"
                disabled={isProcessing}
              />
              <button
                onClick={handleSend}
                disabled={isProcessing || !inputText.trim()}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="py-4">
            <p className="text-gray-400 text-sm text-center">
              "I am your investment brain. I make decisions for you. I prevent stupid mistakes. I protect your future wealth."
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Floating Chat Panel Component
const FloatingChatPanel = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Good morning, Satyam. I scanned your portfolio. You have 42% IT exposure. Diversification risk detected. Would you like me to fix it?", sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  const handleSend = () => {
    if (!inputText.trim()) return;
    
    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsProcessing(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: "I've analyzed your request. Based on your portfolio composition and current market conditions, here's my recommendation: Reduce IT exposure by 12%, Increase Gold by 3-5% to reduce volatility, and Shift 1 SIP from Midcap IT to FMCG sector. Would you like me to execute these changes?",
        sender: 'ai'
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 1500);
  };
  
  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full shadow-lg shadow-cyan-500/30 z-40"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <MessageSquare className="text-white" size={24} />
        </motion.button>
      )}
      
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full md:w-96 bg-gradient-to-br from-gray-900 to-black border-l border-cyan-500/30 shadow-2xl shadow-cyan-500/20 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-cyan-500/30 flex items-center justify-between bg-gradient-to-r from-gray-900 to-black">
              <div className="flex items-center">
                <div className="relative mr-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                    <Brain className="text-white" size={16} />
                  </div>
                  <motion.div 
                    className="absolute inset-0 rounded-full bg-cyan-500/30"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 0.3, 0.7]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
                <div>
                  <h2 className="font-bold text-white">A.I.R. Brain</h2>
                  <p className="text-xs text-cyan-400">Always Online</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-800/50"
              >
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'ai' ? (
                    <div className="max-w-[85%] bg-gray-800/50 rounded-2xl p-4 border border-gray-700">
                      <div className="flex items-center mb-2">
                        <Brain className="text-cyan-400 mr-2" size={16} />
                        <span className="text-xs font-medium text-cyan-400">A.I.R. Brain</span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                    </div>
                  ) : (
                    <div className="max-w-[85%] bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-4 text-white">
                      <p className="text-sm">{message.text}</p>
                    </div>
                  )}
                </div>
              ))}
              {isProcessing && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] bg-gray-800/50 rounded-2xl p-4 border border-gray-700">
                    <div className="flex items-center mb-2">
                      <Brain className="text-cyan-400 mr-2" size={16} />
                      <span className="text-xs font-medium text-cyan-400">A.I.R. Brain</span>
                    </div>
                    <div className="flex items-center">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                      <span className="text-sm ml-2">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Action Buttons */}
            <div className="p-4 border-t border-cyan-500/30">
              <div className="grid grid-cols-3 gap-2 mb-3">
                <button className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-2 py-1.5 rounded-lg truncate">
                  Scan Portfolio
                </button>
                <button className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-2 py-1.5 rounded-lg truncate">
                  Fix Portfolio
                </button>
                <button className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-2 py-1.5 rounded-lg truncate">
                  Risk Check
                </button>
              </div>
              
              {/* Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !isProcessing && handleSend()}
                  placeholder="Ask A.I.R. Brain..."
                  className="flex-1 bg-gray-800/50 border border-gray-700 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder:text-gray-500"
                  disabled={isProcessing}
                />
                <button
                  onClick={handleSend}
                  disabled={isProcessing || !inputText.trim()}
                  className="px-3 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Agent Thinking Modal
const AgentThinkingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 max-w-md w-full text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <Brain className="text-white" size={32} />
            </div>
            <motion.div 
              className="absolute inset-0 rounded-full bg-cyan-500/30"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.7, 0.3, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">A.I.R. Brain is Thinking</h2>
        <p className="text-gray-400 mb-6">Running advanced algorithms to optimize your portfolio</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700">
            <span className="text-sm">Running risk algorithms...</span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <RefreshCw className="text-cyan-400" size={16} />
            </motion.div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700">
            <span className="text-sm">Scanning 8 markets...</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700">
            <span className="text-sm">Predicting next 30 days...</span>
            <TrendingUpIcon className="text-cyan-400" size={16} />
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700">
            <span className="text-sm">Rebalancing recommendations...</span>
            <Target className="text-cyan-400" size={16} />
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-lg text-sm"
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  );
};

// Autonomous Command Panel
const AutonomousCommandPanel = () => {
  const [activeTab, setActiveTab] = useState('actions');
  
  const tabs = [
    { id: 'actions', label: 'Actions', icon: <Zap size={16} /> },
    { id: 'alerts', label: 'Alerts', icon: <AlertTriangle size={16} /> },
    { id: 'rebalancing', label: 'Rebalancing', icon: <RefreshCw size={16} /> },
    { id: 'predictions', label: 'Predictions', icon: <TrendingUpIcon size={16} /> }
  ];
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Cpu className="mr-2 text-cyan-400" /> A.I.R. Autonomous Command Panel
      </h2>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-700 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium flex items-center ${
              activeTab === tab.id
                ? 'text-cyan-400 border-b-2 border-cyan-500'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            {tab.icon}
            <span className="ml-2">{tab.label}</span>
          </button>
        ))}
      </div>
      
      {/* Tab Content */}
      <div className="h-64 overflow-y-auto">
        {activeTab === 'actions' && (
          <div className="space-y-3">
            <div className="p-3 bg-green-900/20 border border-green-700/50 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="text-green-400 mr-2" size={16} />
                <span className="text-sm">Portfolio scan completed</span>
              </div>
            </div>
            <div className="p-3 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
              <div className="flex items-center">
                <RefreshCw className="text-yellow-400 mr-2" size={16} />
                <span className="text-sm">Rebalancing recommendation generated</span>
              </div>
            </div>
            <div className="p-3 bg-blue-900/20 border border-blue-700/50 rounded-lg">
              <div className="flex items-center">
                <Target className="text-blue-400 mr-2" size={16} />
                <span className="text-sm">Risk assessment updated</span>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'alerts' && (
          <div className="space-y-3">
            <div className="p-3 bg-red-900/20 border border-red-700/50 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="text-red-400 mr-2" size={16} />
                <span className="text-sm">High IT exposure detected (42%)</span>
              </div>
            </div>
            <div className="p-3 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="text-yellow-400 mr-2" size={16} />
                <span className="text-sm">Market volatility increasing</span>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'rebalancing' && (
          <div className="space-y-3">
            <div className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm">IT Sector</span>
                <span className="text-sm text-red-400">42% → 30%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full" 
                  style={{ width: '30%' }}
                ></div>
              </div>
            </div>
            <div className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm">Gold</span>
                <span className="text-sm text-green-400">8% → 12%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-500 to-amber-500 h-2 rounded-full" 
                  style={{ width: '12%' }}
                ></div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'predictions' && (
          <div className="space-y-3">
            <div className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm">Next 30 Days</span>
                <span className="text-sm text-green-400">+8-12%</span>
              </div>
            </div>
            <div className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm">Risk Level</span>
                <span className="text-sm text-yellow-400">Moderate</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Main Components (simplified for brevity)
const ConnectedAccounts = () => (
  <motion.div 
    className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 mb-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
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
      transition={{ duration: 0.5, delay: 0.3 }}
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

// Main AIR Unified Brain Enhanced Page Component
const AIRUnifiedBrainEnhancedPage = () => {
  const [isAgentExpanded, setIsAgentExpanded] = useState(true);
  const [isChatPanelOpen, setIsChatPanelOpen] = useState(false);
  const [isThinkingModalOpen, setIsThinkingModalOpen] = useState(false);
  const [agentMessages, setAgentMessages] = useState([
    { id: 1, text: "Good morning, Satyam. I scanned your portfolio. You have 42% IT exposure. Diversification risk detected. Would you like me to fix it?", sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const handleAgentSend = () => {
    if (!inputText.trim() || isProcessing) return;
    
    // Add user message
    const newUserMessage = {
      id: agentMessages.length + 1,
      text: inputText,
      sender: 'user'
    };
    
    setAgentMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsProcessing(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: agentMessages.length + 2,
        text: "I've analyzed your request. Based on your portfolio composition and current market conditions, here's my recommendation: Reduce IT exposure by 12%, Increase Gold by 3-5% to reduce volatility, and Shift 1 SIP from Midcap IT to FMCG sector. Would you like me to execute these changes?",
        sender: 'ai'
      };
      
      setAgentMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 1500);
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
            <a href="/air-agent" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Agent</a>
            <a href="/air-unified-brain-enhanced" className="text-cyan-400 font-medium border-b-2 border-cyan-500 pb-1">AIR Brain</a>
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
              <a href="/air-agent" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Agent</a>
              <a href="/air-unified-brain-enhanced" className="text-cyan-400 font-medium py-2 px-4 rounded-lg bg-gray-800/50 border-l-4 border-cyan-500">AIR Brain</a>
            </nav>
          </motion.div>
        )}
        
        {/* Main Content */}
        <div className="space-y-6">
          <AIRBrainHeader />
          <AgentPanel 
            isExpanded={isAgentExpanded}
            setIsExpanded={setIsAgentExpanded}
            messages={agentMessages}
            inputText={inputText}
            setInputText={setInputText}
            handleSend={handleAgentSend}
            isProcessing={isProcessing}
          />
          <AutonomousCommandPanel />
          <ConnectedAccounts />
          <MasterPortfolioSnapshot />
        </div>
      </div>
      
      {/* Floating Chat Panel */}
      <FloatingChatPanel isOpen={isChatPanelOpen} setIsOpen={setIsChatPanelOpen} />
      
      {/* Agent Thinking Modal */}
      <AgentThinkingModal isOpen={isThinkingModalOpen} onClose={() => setIsThinkingModalOpen(false)} />
    </div>
  );
};

export default AIRUnifiedBrainEnhancedPage;