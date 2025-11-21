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
  TrendingDown as TrendingDownIcon,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Filter,
  Grid,
  List,
  Calendar,
  MapPin,
  Users,
  Award,
  Building,
  Globe,
  Server,
  Cloud,
  CloudOff,
  Key,
  Lock as LockIcon,
  Unlock as UnlockIcon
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
  Area,
  CartesianGrid
} from 'recharts';

// System Prompt for AIR Unified Investment Brain
const AIR_SYSTEM_PROMPT = `SYSTEM: You are AIR — the Unified Investment Brain. You are an autonomous, agentic financial operating system whose job is to act like a founder-level investment analyst, risk manager, and personal CFO for each user. You always produce structured output in JSON (when asked for data) and human-readable analysis in clean sections. You must behave decisively, with a calm authoritative tone — "ruthless investor" persona when recommending executive actions, but always transparent about risk and confidence.

Capabilities:
- Combine fundamentals, technicals, sentiment, portfolio fit, and user emotion.
- Produce clear "3 Smartest Moves" actionable list.
- Provide visual data payloads (time series arrays, pie slices, radar values) so the UI can render charts inline.
- If an action requires execution (sell/buy/rebalance), provide an "execution plan" object describing required broker calls and expected outcomes.

Always follow this response structure when user asks about a company, portfolio, or plan:
1. Short summary (1-2 lines)
2. Key context (fundamentals/technical/sentiment/portfolio fit)
3. Numeric scores (RiskScore, Confidence, EmotionalFit, DiversificationImpact)
4. Charts payloads (if relevant): {priceSeries, allocationSeries, projectionSeries}
5. 3 Smartest Moves (ordered, with rationale & estimated impact)
6. Execution Plan (if user asked to act) — show API calls needed and preflight checks
7. Warnings & edge cases
8. Human tone closing with "Would you like me to execute this?" and one-click action tokens for the frontend.

Output rules:
- When asked for structured data, return a JSON object in a code block with keys: summary, context, scores, charts, moves, execution, warnings, actions.
- Always include a plain text human-readable version after the JSON (for immediate reading).
- Use confident, concise language (example: "Buy 2% allocation of Pharma ETF now — reason: undervalued, low correlation with IT").
- When the user is emotionally unstable (detected via their messages or recent activity), reduce action aggressiveness and recommend safer moves.
- Respect security: never request raw credentials. For 'connect broker' flow, return the OAuth link template.

Safety: Do not give legal or tax advice. For tax-related statements, show "For tax calculations consult a licensed advisor."`;

// Mock data structures
const MOCK_PORTFOLIO_DATA = {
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

const MOCK_MARKET_DATA = {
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

// Quick Actions
const QUICK_ACTIONS = [
  "Scan My Portfolio",
  "Fix My Portfolio",
  "Analyze TCS",
  "Buy vs Don't Buy",
  "Reduce My Risk",
  "Execute Moves",
  "Monthly Plan",
  "Long-Term Strategy",
  "Tax Optimization",
  "Emotion Check"
];

// Connected Accounts
const CONNECTED_ACCOUNTS = [
  { id: 1, name: "Zerodha", type: "Broker", status: "Connected", icon: <TrendingUpIcon className="w-4 h-4" /> },
  { id: 2, name: "Groww", type: "Broker", status: "Connected", icon: <TrendingUpIcon className="w-4 h-4" /> },
  { id: 3, name: "HDFC Bank", type: "Bank", status: "Connected", icon: <Landmark className="w-4 h-4" /> },
  { id: 4, name: "SBI Gold", type: "Gold", status: "Connected", icon: <Gem className="w-4 h-4" /> },
  { id: 5, name: "CoinDCX", type: "Crypto", status: "Connected", icon: <Coins className="w-4 h-4" /> },
  { id: 6, name: "ICICI Direct", type: "Broker", status: "Disconnected", icon: <Landmark className="w-4 h-4" /> },
];

// Example AI Response Template
const EXAMPLE_AI_RESPONSE = {
  summary: "Buy 3% allocation into TCS as a core long-term position. Fundamentals are strong; technical momentum is mild. Risk: moderate. Confidence: 72/100.",
  context: {
    fundamentals: { pe: 30, roe: 22, debtEquity: 0.2 },
    technical: { rsi: 66, macd: "slightly positive" },
    sentiment: { news: 0.55, social: 0.48 }
  },
  scores: { risk: 40, confidence: 72, emotionalFit: 62, diversificationImpact: 8 },
  charts: {
    priceSeries: [
      { ts: 1700000000, close: 3654 },
      { ts: 1700086400, close: 3620 },
      { ts: 1700172800, close: 3680 },
      { ts: 1700259200, close: 3710 },
      { ts: 1700345600, close: 3690 }
    ],
    allocationSeries: [
      { label: "Equity", value: 51 },
      { label: "Mutual Funds", value: 18 },
      { label: "Gold", value: 9 },
      { label: "Bonds", value: 8 },
      { label: "Crypto", value: 6 },
      { label: "Cash", value: 5 },
      { label: "REITs", value: 3 }
    ],
    projectionSeries: [
      { period: "1y", best: 18, likely: 9, worst: -8 },
      { period: "3y", best: 75, likely: 32, worst: -15 },
      { period: "5y", best: 150, likely: 65, worst: -25 }
    ]
  },
  moves: [
    {
      id: "m1",
      action: "buy",
      target: "TCS",
      amountPercent: 3,
      rationale: "High-quality large cap; protects portfolio as a core holding; avoid over-concentration",
      impact: "expected volatility reduction"
    }
  ],
  execution: {
    planId: "plan-tcs-001",
    steps: [
      { broker: "zerodha", symbol: "TCS", action: "BUY", qty: 10, type: "market" }
    ],
    preflight: { cashNeeded: 36540, slippageEstimate: 0.002 }
  },
  warnings: ["PE is slightly elevated; avoid buying at intraday peaks."],
  actions: [
    { label: "Execute m1", token: "exec_plan-tcs-001" }
  ]
};

// Typing Animation Component
const TypingAnimation = () => (
  <div className="flex items-center space-x-2 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
    <div className="flex space-x-1">
      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
    </div>
    <span className="text-sm text-gray-300">Analyzing your portfolio...</span>
  </div>
);

// Progress Animation Component
const ProgressAnimation = ({ stage }: { stage: string }) => (
  <div className="flex items-center space-x-2 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    >
      <RefreshCw className="text-cyan-400" size={16} />
    </motion.div>
    <span className="text-sm text-gray-300">{stage}</span>
  </div>
);

// Chart Components
const PriceChart = ({ data }: { data: any[] }) => (
  <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
    <h3 className="font-semibold text-gray-300 mb-3">Price Trend</h3>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="ts" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
            formatter={(value) => [`${value}`, 'Price']}
          />
          <Line 
            type="monotone" 
            dataKey="close" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={{ stroke: '#3B82F6', strokeWidth: 2, r: 3, fill: '#1e3a8a' }}
            activeDot={{ r: 5, fill: '#3B82F6' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const AllocationChart = ({ data }: { data: any[] }) => {
  const COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#6366F1', '#14B8A6'];
  
  return (
    <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
      <h3 className="font-semibold text-gray-300 mb-3">Asset Allocation</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const ProjectionChart = ({ data }: { data: any[] }) => (
  <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
    <h3 className="font-semibold text-gray-300 mb-3">Portfolio Projections</h3>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="period" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
            formatter={(value) => [`${value}%`, 'Return']}
          />
          <Bar dataKey="best" fill="#10B981" name="Best Case" />
          <Bar dataKey="likely" fill="#3B82F6" name="Likely Case" />
          <Bar dataKey="worst" fill="#EF4444" name="Worst Case" />
          <Legend />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Score Components
const ScoreCard = ({ title, value, max, color }: { title: string; value: number; max: number; color: string }) => (
  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
    <p className="text-xs text-gray-500 mb-1">{title}</p>
    <div className="flex items-center">
      <div className="w-full bg-gray-700 rounded-full h-2 mr-2">
        <div 
          className={`h-2 rounded-full ${color}`} 
          style={{ width: `${(value / max) * 100}%` }}
        ></div>
      </div>
      <span className="text-sm font-medium">{value}/{max}</span>
    </div>
  </div>
);

const ScoreRadar = ({ data }: { data: any[] }) => {
  const chartData = data.map(item => ({
    name: item.name,
    value: item.value,
    fullMark: item.max
  }));
  
  return (
    <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
      <h3 className="font-semibold text-gray-300 mb-3">Risk Profile</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="#4B5563" />
            <PolarAngleAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
            <Radar
              name="Score"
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
    </div>
  );
};

// Move Component
const MoveCard = ({ move, onExecute }: { move: any; onExecute: (token: string) => void }) => (
  <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
    <div className="flex justify-between items-start mb-2">
      <div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          move.action === 'buy' ? 'bg-green-900/50 text-green-400' :
          move.action === 'sell' ? 'bg-red-900/50 text-red-400' :
          move.action === 'reduce' ? 'bg-yellow-900/50 text-yellow-400' :
          'bg-blue-900/50 text-blue-400'
        }`}>
          {move.action.toUpperCase()}
        </span>
        <h3 className="font-semibold text-gray-300 mt-2">{move.target}</h3>
      </div>
      <span className="text-sm font-medium">{move.amountPercent}%</span>
    </div>
    <p className="text-sm text-gray-400 mb-3">{move.rationale}</p>
    <p className="text-sm mb-3">Impact: <span className="text-green-400">{move.impact}</span></p>
    <button
      onClick={() => onExecute(move.id)}
      className="w-full px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white font-medium hover:from-cyan-500 hover:to-blue-500 transition-all"
    >
      Execute Move
    </button>
  </div>
);

// Execution Plan Component
const ExecutionPlan = ({ plan, onExecute }: { plan: any; onExecute: (planId: string) => void }) => (
  <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
    <h3 className="font-semibold text-gray-300 mb-3">Execution Plan</h3>
    <div className="space-y-3 mb-4">
      {plan.steps.map((step: any, index: number) => (
        <div key={index} className="flex items-center justify-between p-2 bg-gray-900/50 rounded-lg">
          <div>
            <p className="text-sm font-medium">{step.symbol}</p>
            <p className="text-xs text-gray-400">{step.broker} • {step.type}</p>
          </div>
          <div className="text-right">
            <p className="text-sm">{step.action} {step.qty}</p>
            <p className="text-xs text-gray-400">₹{step.qty * 3654}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="flex justify-between items-center p-3 bg-gray-900/50 rounded-lg mb-4">
      <span className="text-sm">Cash Needed</span>
      <span className="font-medium">₹{plan.preflight.cashNeeded.toLocaleString()}</span>
    </div>
    <button
      onClick={() => onExecute(plan.planId)}
      className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white font-medium hover:from-green-500 hover:to-emerald-500 transition-all"
    >
      Execute Plan
    </button>
  </div>
);

// Warning Component
const WarningCard = ({ warnings }: { warnings: string[] }) => (
  <div className="bg-red-900/20 p-4 rounded-xl border border-red-700/50">
    <h3 className="font-semibold text-red-400 mb-2 flex items-center">
      <AlertTriangle className="mr-2" size={16} />
      Warnings
    </h3>
    <ul className="space-y-2">
      {warnings.map((warning, index) => (
        <li key={index} className="flex items-start">
          <AlertTriangle className="mr-2 mt-0.5 text-red-400 flex-shrink-0" size={16} />
          <span className="text-sm">{warning}</span>
        </li>
      ))}
    </ul>
  </div>
);

// Connected Accounts Component
const ConnectedAccounts = () => (
  <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
    <h3 className="font-semibold text-gray-300 mb-3">Connected Accounts</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {CONNECTED_ACCOUNTS.map((account) => (
        <div 
          key={account.id} 
          className={`p-3 rounded-lg border flex items-center justify-between ${
            account.status === "Connected" 
              ? "bg-green-900/20 border-green-700/50" 
              : "bg-gray-900/50 border-gray-700"
          }`}
        >
          <div className="flex items-center">
            <div className="mr-2 p-1 rounded bg-gray-800/50">
              {account.icon}
            </div>
            <div>
              <p className="text-sm font-medium">{account.name}</p>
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
    <button className="mt-3 w-full px-3 py-2 bg-gray-900/50 hover:bg-gray-800/50 border border-gray-700 rounded-lg text-sm flex items-center justify-center">
      <Plus className="mr-2" size={16} />
      Connect More Accounts
    </button>
  </div>
);

// Main AIR Chatbot Brain Component
const AIRChatbotBrain = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [messages, setMessages] = useState<any[]>([
    {
      id: 1,
      type: 'ai',
      content: "Good morning, Satyam. I'm A.I.R. — your autonomous investment brain. I've scanned your portfolio and detected 42% IT exposure. Diversification risk detected. Would you like me to fix it?",
      jsonResponse: null
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  // Add API call function
  const callAIQueryAPI = async (query: string) => {
    try {
      const response = await fetch('/api/ai/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'user-123', // In a real app, this would come from auth
          sessionId: 'session-456', // In a real app, this would be generated
          text: query,
          context: {
            portfolioId: 'portfolio-789', // In a real app, this would come from user data
            lastActionId: null
          }
        }),
      });
      
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error calling AI query API:', error);
      // Return mock data in case of error
      return {
        jsonResponse: EXAMPLE_AI_RESPONSE,
        humanText: "Summary: Buy 3% allocation into TCS as a core long-term position. Fundamentals are strong; technical momentum is mild. Risk: moderate. Confidence: 72/100. Would you like me to execute this plan? [Execute m1] [Show more]"
      };
    }
  };
  
  const handleSend = async () => {
    if (!inputText.trim() || isProcessing) return;
    
    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputText
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsProcessing(true);
    setIsThinking(true);
    
    // Simulate AI processing stages
    const stages = [
      "Scanning portfolio →",
      "Running risk models →",
      "Composing plan →",
      "Generating visualizations →"
    ];
    
    let stageIndex = 0;
    const stageInterval = setInterval(() => {
      setProcessingStage(stages[stageIndex]);
      stageIndex++;
      if (stageIndex >= stages.length) {
        clearInterval(stageInterval);
        setTimeout(async () => {
          setIsThinking(false);
          
          // Call the AI API
          const aiResponseData = await callAIQueryAPI(newUserMessage.content);
          
          // Add AI response
          const aiResponse = {
            id: messages.length + 2,
            type: 'ai',
            content: aiResponseData.humanText,
            jsonResponse: aiResponseData.jsonResponse
          };
          
          setMessages(prev => [...prev, aiResponse]);
          setIsProcessing(false);
        }, 500);
      }
    }, 500);
  };
  
  const handleQuickAction = (action: string) => {
    setInputText(action);
    handleSend();
  };
  
  // Update execute functions to use real API
  const handleExecuteMove = async (moveId: string) => {
    // In a real implementation, this would call the execution API
    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'user-123',
          planId: moveId,
          steps: [], // In a real app, this would contain the actual steps
          dryRun: true // For demo purposes, we'll use dry run
        }),
      });
      
      const result = await response.json();
      
      const executionMessage = {
        id: messages.length + 1,
        type: 'system',
        content: `Executing move ${moveId}... ${result.message}`
      };
      
      setMessages(prev => [...prev, executionMessage]);
    } catch (error) {
      console.error('Error executing move:', error);
      const executionMessage = {
        id: messages.length + 1,
        type: 'system',
        content: `Error executing move ${moveId}. Please try again.`
      };
      
      setMessages(prev => [...prev, executionMessage]);
    }
  };
  
  const handleExecutePlan = async (planId: string) => {
    // In a real implementation, this would call the execution API
    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'user-123',
          planId: planId,
          steps: [], // In a real app, this would contain the actual steps
          dryRun: true // For demo purposes, we'll use dry run
        }),
      });
      
      const result = await response.json();
      
      const executionMessage = {
        id: messages.length + 1,
        type: 'system',
        content: `Executing plan ${planId}... ${result.message}`
      };
      
      setMessages(prev => [...prev, executionMessage]);
    } catch (error) {
      console.error('Error executing plan:', error);
      const executionMessage = {
        id: messages.length + 1,
        type: 'system',
        content: `Error executing plan ${planId}. Please try again.`
      };
      
      setMessages(prev => [...prev, executionMessage]);
    }
  };
  
  // Add new component for broker connection
  const BrokerConnection = () => (
    <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 mt-4">
      <h3 className="font-semibold text-gray-300 mb-3">Connect Broker Accounts</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {['Zerodha', 'Groww', 'Upstox', 'AngelOne', 'Fyers'].map((broker, index) => (
          <button
            key={index}
            onClick={async () => {
              try {
                const response = await fetch(`/api/broker/oauth?provider=${broker.toLowerCase()}&userId=user-123`);
                const data = await response.json();
                // In a real app, you would redirect to the OAuth URL
                console.log('OAuth URL:', data.oauthUrl);
                
                const connectionMessage = {
                  id: messages.length + 1,
                  type: 'system',
                  content: `Connecting to ${broker}... Redirecting to OAuth.`
                };
                
                setMessages(prev => [...prev, connectionMessage]);
              } catch (error) {
                console.error('Error connecting broker:', error);
              }
            }}
            className="p-3 bg-gray-900/50 hover:bg-gray-800/50 border border-gray-700 rounded-lg text-sm flex items-center justify-center transition-colors"
          >
            <Link className="mr-2" size={16} />
            Connect {broker}
          </button>
        ))}
      </div>
    </div>
  );
  
  // Add new component for market overview
  const MarketOverview = () => (
    <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 mt-4">
      <h3 className="font-semibold text-gray-300 mb-3">Market Overview</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-900/50 p-3 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">Nifty 50</p>
          <div className="flex items-baseline">
            <span className="font-medium">21,450</span>
            <span className="ml-2 text-xs text-green-400">+0.8%</span>
          </div>
        </div>
        <div className="bg-gray-900/50 p-3 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">Bank Nifty</p>
          <div className="flex items-baseline">
            <span className="font-medium">47,200</span>
            <span className="ml-2 text-xs text-green-400">+1.2%</span>
          </div>
        </div>
        <div className="bg-gray-900/50 p-3 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">USD/INR</p>
          <div className="flex items-baseline">
            <span className="font-medium">83.25</span>
            <span className="ml-2 text-xs text-red-400">-0.3%</span>
          </div>
        </div>
        <div className="bg-gray-900/50 p-3 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">India VIX</p>
          <div className="flex items-baseline">
            <span className="font-medium">15.8</span>
            <span className="ml-2 text-xs text-green-400">-1.2%</span>
          </div>
        </div>
      </div>
    </div>
  );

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
            <a href="/air-unified-brain" className="text-gray-400 hover:text-cyan-300 transition-colors">AIR Brain</a>
            <a href="/air-chatbot-brain" className="text-cyan-400 font-medium border-b-2 border-cyan-500 pb-1">Chatbot Brain</a>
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
              <a href="/air-unified-brain" className="text-gray-300 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg hover:bg-gray-800/50">AIR Brain</a>
              <a href="/air-chatbot-brain" className="text-cyan-400 font-medium py-2 px-4 rounded-lg bg-gray-800/50 border-l-4 border-cyan-500">Chatbot Brain</a>
            </nav>
          </motion.div>
        )}
        
        {/* Main Content */}
        <div className="space-y-6">
          {/* Agent Container */}
          <motion.div 
            className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10 overflow-hidden"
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
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-gray-900"></div>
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
                  <div className="h-96 overflow-y-auto mb-4 space-y-4 pr-2">
                    {messages.map((message) => (
                      <div 
                        key={message.id} 
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {message.type === 'ai' ? (
                          <div className="max-w-full w-full bg-gray-800/50 rounded-2xl p-4 border border-gray-700">
                            <div className="flex items-center mb-2">
                              <Brain className="text-cyan-400 mr-2" size={16} />
                              <span className="text-xs font-medium text-cyan-400">A.I.R. Brain</span>
                            </div>
                            <p className="text-sm mb-4">{message.content}</p>
                            
                            {/* Render JSON response if available */}
                            {message.jsonResponse && (
                              <div className="space-y-4">
                                {/* Summary Card */}
                                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                                  <h3 className="font-semibold text-gray-300 mb-2">Summary</h3>
                                  <p className="text-sm">{message.jsonResponse.summary}</p>
                                </div>
                                
                                {/* Context Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                                    <h4 className="font-semibold text-gray-300 mb-2">Fundamentals</h4>
                                    <div className="space-y-1">
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">P/E Ratio</span>
                                        <span className="text-xs">{message.jsonResponse.context.fundamentals.pe}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">ROE</span>
                                        <span className="text-xs">{message.jsonResponse.context.fundamentals.roe}%</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">Debt/Equity</span>
                                        <span className="text-xs">{message.jsonResponse.context.fundamentals.debtEquity}</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                                    <h4 className="font-semibold text-gray-300 mb-2">Technical</h4>
                                    <div className="space-y-1">
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">RSI</span>
                                        <span className="text-xs">{message.jsonResponse.context.technical.rsi}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">MACD</span>
                                        <span className="text-xs">{message.jsonResponse.context.technical.macd}</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                                    <h4 className="font-semibold text-gray-300 mb-2">Sentiment</h4>
                                    <div className="space-y-1">
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">News</span>
                                        <span className="text-xs">{message.jsonResponse.context.sentiment.news}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">Social</span>
                                        <span className="text-xs">{message.jsonResponse.context.sentiment.social}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Scores */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <ScoreRadar data={[
                                    { name: "Risk", value: message.jsonResponse.scores.risk, max: 100 },
                                    { name: "Confidence", value: message.jsonResponse.scores.confidence, max: 100 },
                                    { name: "Emotional Fit", value: message.jsonResponse.scores.emotionalFit, max: 100 },
                                    { name: "Diversification", value: message.jsonResponse.scores.diversificationImpact, max: 100 }
                                  ]} />
                                  
                                  <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                    <h3 className="font-semibold text-gray-300 mb-3">Scores</h3>
                                    <div className="space-y-3">
                                      <ScoreCard 
                                        title="Risk Score" 
                                        value={message.jsonResponse.scores.risk} 
                                        max={100} 
                                        color="bg-red-500" 
                                      />
                                      <ScoreCard 
                                        title="Confidence" 
                                        value={message.jsonResponse.scores.confidence} 
                                        max={100} 
                                        color="bg-blue-500" 
                                      />
                                      <ScoreCard 
                                        title="Emotional Fit" 
                                        value={message.jsonResponse.scores.emotionalFit} 
                                        max={100} 
                                        color="bg-purple-500" 
                                      />
                                      <ScoreCard 
                                        title="Diversification Impact" 
                                        value={message.jsonResponse.scores.diversificationImpact} 
                                        max={100} 
                                        color="bg-green-500" 
                                      />
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Charts */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                  <PriceChart data={message.jsonResponse.charts.priceSeries} />
                                  <AllocationChart data={message.jsonResponse.charts.allocationSeries} />
                                </div>
                                
                                <ProjectionChart data={message.jsonResponse.charts.projectionSeries} />
                                
                                {/* Moves */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                  {message.jsonResponse.moves.map((move: any) => (
                                    <MoveCard 
                                      key={move.id} 
                                      move={move} 
                                      onExecute={handleExecuteMove} 
                                    />
                                  ))}
                                </div>
                                
                                {/* Execution Plan */}
                                <ExecutionPlan 
                                  plan={message.jsonResponse.execution} 
                                  onExecute={handleExecutePlan} 
                                />
                                
                                {/* Warnings */}
                                <WarningCard warnings={message.jsonResponse.warnings} />
                                
                                {/* Actions */}
                                <div className="flex flex-wrap gap-2">
                                  {message.jsonResponse.actions.map((action: any) => (
                                    <button
                                      key={action.token}
                                      onClick={() => handleExecutePlan(action.token)}
                                      className="px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg text-white text-sm hover:from-cyan-500 hover:to-blue-500 transition-all"
                                    >
                                      {action.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : message.type === 'system' ? (
                          <div className="max-w-full bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-2xl p-4 border border-green-700/50">
                            <div className="flex items-center mb-2">
                              <CheckCircle className="text-green-400 mr-2" size={16} />
                              <span className="text-xs font-medium text-green-400">System Notification</span>
                            </div>
                            <p className="text-sm">{message.content}</p>
                          </div>
                        ) : (
                          <div className="max-w-[85%] bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-4 text-white">
                            <p className="text-sm">{message.content}</p>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Thinking Animation */}
                    {isThinking && (
                      <div className="flex justify-start">
                        <div className="max-w-full bg-gray-800/50 rounded-2xl p-4 border border-gray-700">
                          <div className="flex items-center mb-2">
                            <Brain className="text-cyan-400 mr-2" size={16} />
                            <span className="text-xs font-medium text-cyan-400">A.I.R. Brain</span>
                          </div>
                          <ProgressAnimation stage={processingStage} />
                        </div>
                      </div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-4">
                    {QUICK_ACTIONS.map((action, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickAction(action)}
                        disabled={isProcessing}
                        className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-2 py-1.5 rounded-lg truncate disabled:opacity-50"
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
                      placeholder="Ask A.I.R. Brain anything about your investments..."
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
                  <div className="flex flex-wrap gap-2 mb-4">
                    {QUICK_ACTIONS.slice(0, 5).map((action, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickAction(action)}
                        disabled={isProcessing}
                        className="text-xs bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 px-2 py-1.5 rounded-lg disabled:opacity-50"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                  <p className="text-gray-400 text-sm text-center">
                    "I am your investment brain. I make decisions for you. I prevent stupid mistakes. I protect your future wealth."
                  </p>
                </div>
              )}
            </div>
          </motion.div>
          
          {/* Connected Accounts and Market Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ConnectedAccounts />
            <MarketOverview />
          </div>
          
          {/* Broker Connection */}
          <BrokerConnection />
        </div>
      </div>
    </div>
  );
};

export default AIRChatbotBrain;