import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { 
  ArrowLeft, 
  Send, 
  Zap, 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  PieChart,
  BarChart3,
  Target,
  Shield,
  Calendar,
  Users,
  Globe,
  Database,
  Search,
  RefreshCw,
  Plus,
  Minus,
  CheckCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  Wallet,
  Building2,
  LineChart,
  ChevronDown,
  ChevronUp,
  Code,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { apiRequest } from "@/lib/queryClient";
import type { ChatMessage } from "@shared/schema";

// Chart components
import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';

// Types for our enhanced chat system
interface CompanyIdentity {
  name: string;
  symbol: string;
  sector: string;
  marketCap: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  emoji: string;
  sentiment: string;
}

interface TechnicalAnalysis {
  rsi: number;
  macd: string;
  movingAverages: {
    ma10: number;
    ma20: number;
    ma50: number;
    ma200: number;
  };
  strength: number;
}

interface Fundamentals {
  pe: number;
  pb: number;
  roe: number;
  roce: number;
  debtToEquity: number;
  dividendYield: number;
}

interface SentimentData {
  socialMedia: { mood: string; emoji: string };
  news: { sentiment: string; emoji: string };
  retailCrowd: { feeling: string; emoji: string };
}

interface MarketTrend {
  niftyTrend: string;
  sectorTrend: string;
  fiiActivity: string;
  volatility: string;
  emojiSummary: string;
}

interface ResearchSource {
  source: string;
  description: string;
}

interface LongTermProjection {
  stock: string;
  minReturn: number;
  maxReturn: number;
}

interface PortfolioData {
  totalNetWorth: number;
  allocation: Array<{ name: string; value: number; percentage: number }>;
  concentrationRisk: string;
  diversificationScore: number;
  rebalancingRecommendation: string[];
  emotionalCompatibility: { fomo: string; stabilityScore: number };
}

interface MarketPerformance {
  indices: Array<{ name: string; price: number; change: number; changePercent: number; emoji: string }>;
  sectorHeatmap: Array<{ sector: string; change: number; emoji: string }>;
  globalMarkets: Array<{ region: string; mood: string; emoji: string }>;
  sentimentMeter: { crowd: string; institutions: string; volatility: string };
  conclusion: { mood: string; emoji: string; summary: string };
}

// Enhanced JSON schema types
interface AIRContext {
  company?: any;
  market?: any;
  portfolio?: any;
}

interface AIRScores {
  risk: number;
  confidence: number;
  emotionalStability: number;
  diversification: number;
}

interface AIRCharts {
  priceSeries: Array<{ ts: number; close: number }>;
  allocationSeries: Array<{ label: string; value: number }>;
  projectionSeries: Array<{ period: string; best: number; likely: number; worst: number }>;
}

interface AIRMove {
  id: string;
  title?: string;
  type?: string;
  action: string;
  target: string;
  amountPercent: number;
  rationale: string;
  impact: string;
  confidence?: number;
}

interface AIRExecution {
  planId: string;
  steps: Array<{ broker: string; symbol: string; action: string; qty: number; type: string }>;
  preflight: {
    cashNeeded?: number;
    slippage?: number;
    oauthUrl?: string;
  };
}

interface AIRWarning {
  message: string;
}

interface AIRSource {
  name: string;
  url: string;
}

interface AIRAction {
  label: string;
  token: string;
}

interface AIRJsonResponse {
  summary: string;
  beginnerOverview?: string;
  context: AIRContext;
  scores: AIRScores;
  charts: AIRCharts;
  moves: AIRMove[];
  execution: AIRExecution;
  warnings: string[];
  sources: AIRSource[];
  actions: AIRAction[];
}

interface AIRMessage extends ChatMessage {
  companyIdentity?: CompanyIdentity;
  technicalAnalysis?: TechnicalAnalysis;
  fundamentals?: Fundamentals;
  sentiment?: SentimentData;
  marketTrend?: MarketTrend;
  researchSources?: ResearchSource[];
  longTermProjection?: LongTermProjection[];
  portfolioData?: PortfolioData;
  marketPerformance?: MarketPerformance;
  executionPlan?: any;
  riskIndicators?: any;
  buySellSignals?: any;
  jsonResponse?: AIRJsonResponse;
}

export default function AIRBrain() {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<AIRMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [showJson, setShowJson] = useState<Record<string, boolean>>({});

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // API call for AI query
  const aiQueryMutation = useMutation({
    mutationFn: async (text: string) => {
      const response = await apiRequest("POST", "/api/ai/query", {
        userId: "u123",
        sessionId: "s456",
        text,
        context: { page: "planner", portfolioId: "p789" }
      });
      return await response.json();
    }
  });

  // API call for portfolio scan
  const portfolioQuery = useQuery({
    queryKey: ["/api/portfolio/scan", "u123"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/portfolio/scan?userId=u123");
      return await response.json();
    },
    enabled: false
  });

  // API call for market overview
  const marketQuery = useQuery({
    queryKey: ["/api/market/overview"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/market/overview");
      return await response.json();
    },
    enabled: false
  });

  // API call for company analysis
  const companyQuery = useQuery({
    queryKey: ["/api/company/TCS/analysis", "1y"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/company/TCS/analysis?period=1y");
      return await response.json();
    },
    enabled: false
  });

  // API call for broker OAuth
  const brokerOAuthMutation = useMutation({
    mutationFn: async (provider: string) => {
      const response = await apiRequest("GET", `/api/broker/oauth?provider=${provider}&userId=u123`);
      return await response.json();
    }
  });

  // API call for execution
  const executeMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/execute", data);
      return await response.json();
    }
  });

  const handleSend = async () => {
    if (inputValue.trim()) {
      const userMessage: AIRMessage = {
        role: "user",
        content: inputValue,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages(prev => [...prev, userMessage]);
      
      setIsThinking(true);
      
      try {
        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const lowerMessage = inputValue.toLowerCase();
        let response: AIRMessage;
        
        if (lowerMessage.includes("analyze") && lowerMessage.includes("tcs")) {
          // Trigger company analysis
          companyQuery.refetch();
          
          response = {
            role: "assistant",
            content: "Here's my comprehensive analysis of TCS for you:",
            timestamp: new Date().toLocaleTimeString(),
            jsonResponse: {
              summary: "Buy 3% allocation into TCS as a core long-term position. Fundamentals are strong; technical momentum is mild. Risk: moderate. Confidence: 72/100.",
              beginnerOverview: "TCS is India's largest IT services company. If you're new: buying small SIPs is safer than lumpsum. Key numbers to watch: P/E, ROE, revenue growth, RSI.",
              context: {
                company: {
                  name: "Tata Consultancy Services",
                  symbol: "TCS",
                  sector: "Information Technology",
                  marketCap: "₹12.8 Lakh Crore",
                  currentPrice: 3842.50,
                  priceChange: 45.30,
                  priceChangePercent: 1.19,
                  emoji: "😊",
                  sentiment: "Bullish"
                }
              },
              scores: {
                risk: 40,
                confidence: 72,
                emotionalStability: 62,
                diversification: 68
              },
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
                  impact: "expected volatility reduction",
                  confidence: 72
                }
              ],
              execution: {
                planId: "plan-tcs-001",
                steps: [
                  { broker: "zerodha", symbol: "TCS", action: "BUY", qty: 10, type: "market" }
                ],
                preflight: { cashNeeded: 36540, slippage: 0.002 }
              },
              warnings: ["PE is slightly elevated; avoid buying at intraday peaks."],
              sources: [
                { name: "Market Data API", url: "mock" },
                { name: "News sentiment API", url: "mock" },
                { name: "Social media signals", url: "mock" },
                { name: "Technical pattern engine", url: "mock" }
              ],
              actions: [
                { label: "Execute m1", token: "exec_plan-tcs-001" },
                { label: "Connect Zerodha", token: "connect_zerodha" }
              ]
            },
            companyIdentity: {
              name: "Tata Consultancy Services",
              symbol: "TCS",
              sector: "Information Technology",
              marketCap: "₹12.8 Lakh Crore",
              currentPrice: 3842.50,
              priceChange: 45.30,
              priceChangePercent: 1.19,
              emoji: "😊",
              sentiment: "Bullish"
            },
            technicalAnalysis: {
              rsi: 66,
              macd: "Slightly Positive",
              movingAverages: {
                ma10: 3820,
                ma20: 3780,
                ma50: 3720,
                ma200: 3580
              },
              strength: 72
            },
            fundamentals: {
              pe: 28.5,
              pb: 12.4,
              roe: 22.3,
              roce: 25.8,
              debtToEquity: 0.2,
              dividendYield: 1.8
            },
            sentiment: {
              socialMedia: { mood: "Mildly Bullish", emoji: "😃" },
              news: { sentiment: "Neutral", emoji: "🙂" },
              retailCrowd: { feeling: "Fear", emoji: "😟" }
            },
            marketTrend: {
              niftyTrend: "Mild Bullish",
              sectorTrend: "Strong",
              fiiActivity: "Increasing",
              volatility: "Slightly High",
              emojiSummary: "🙂"
            },
            researchSources: [
              { source: "Market Data API", description: "Real-time price and volume data" },
              { source: "News sentiment API", description: "Analysis of recent news articles" },
              { source: "Social media signals", description: "Twitter and Reddit sentiment analysis" },
              { source: "Technical pattern engine", description: "Chart pattern recognition algorithms" }
            ]
          };
        } else if (lowerMessage.includes("market") && lowerMessage.includes("performance")) {
          // Trigger market overview
          marketQuery.refetch();
          
          response = {
            role: "assistant",
            content: "Here's the current market performance:",
            timestamp: new Date().toLocaleTimeString(),
            jsonResponse: {
              summary: "Market is showing mild bullish sentiment with strong FII inflows. IT sector is weak but Pharma and Auto are strong.",
              beginnerOverview: "The market is like a tide - sometimes it's coming in (bullish) and sometimes going out (bearish). Right now it's coming in slowly.",
              context: {
                market: {
                  mood: "Mild Bullish",
                  indices: [
                    { name: "Nifty 50", value: 21854.05, change: 112.30 },
                    { name: "Bank Nifty", value: 56242.85, change: 384.50 }
                  ]
                }
              },
              scores: {
                risk: 35,
                confidence: 68,
                emotionalStability: 55,
                diversification: 72
              },
              charts: {
                priceSeries: [
                  { ts: 1700000000, close: 21500 },
                  { ts: 1700086400, close: 21600 },
                  { ts: 1700172800, close: 21700 },
                  { ts: 1700259200, close: 21800 },
                  { ts: 1700345600, close: 21854 }
                ],
                allocationSeries: [
                  { label: "Nifty 50", value: 45 },
                  { label: "Bank Nifty", value: 25 },
                  { label: "Midcap", value: 15 },
                  { label: "Global", value: 10 },
                  { label: "Debt", value: 5 }
                ],
                projectionSeries: [
                  { period: "1m", best: 5, likely: 2, worst: -3 },
                  { period: "3m", best: 12, likely: 6, worst: -5 },
                  { period: "6m", best: 20, likely: 10, worst: -8 }
                ]
              },
              moves: [
                {
                  id: "m2",
                  action: "hold",
                  target: "market",
                  amountPercent: 0,
                  rationale: "Market showing positive momentum with strong FII inflows",
                  impact: "potential for 5-10% upside in next 3 months",
                  confidence: 68
                }
              ],
              execution: {
                planId: "plan-market-001",
                steps: [],
                preflight: {}
              },
              warnings: ["Monitor global cues as US Fed policy uncertainty remains"],
              sources: [
                { name: "NSE Data", url: "mock" },
                { name: "BSE Data", url: "mock" },
                { name: "Global Markets API", url: "mock" }
              ],
              actions: [
                { label: "Refresh Data", token: "refresh_market" }
              ]
            },
            marketPerformance: {
              indices: [
                { name: "Nifty 50", price: 21854.05, change: 112.30, changePercent: 0.5, emoji: "😊" },
                { name: "Bank Nifty", price: 56242.85, change: 384.50, changePercent: 0.69, emoji: "😊" }
              ],
              sectorHeatmap: [
                { sector: "IT", change: -0.8, emoji: "🔴" },
                { sector: "Pharma", change: 0.9, emoji: "🟢" },
                { sector: "Auto", change: 1.4, emoji: "🟢" },
                { sector: "FMCG", change: 0.2, emoji: "🟡" }
              ],
              globalMarkets: [
                { region: "US", mood: "Positive", emoji: "😊" },
                { region: "EU", mood: "Neutral", emoji: "🙂" },
                { region: "Asia", mood: "Mixed", emoji: "😐" }
              ],
              sentimentMeter: {
                crowd: "Neutral",
                institutions: "Bullish",
                volatility: "Elevated"
              },
              conclusion: {
                mood: "Neutral to Slightly Bullish",
                emoji: "🙂",
                summary: "FII buying is increasing. IT weak, but Pharma & Auto strong."
              }
            }
          };
        } else if (lowerMessage.includes("connect") && (lowerMessage.includes("zerodha") || lowerMessage.includes("broker"))) {
          // Trigger broker connection
          brokerOAuthMutation.mutate("zerodha");
          
          response = {
            role: "assistant",
            content: "Zerodha connected successfully 🎉. Here's your portfolio analysis:",
            timestamp: new Date().toLocaleTimeString(),
            jsonResponse: {
              summary: "Portfolio scan complete. High IT exposure detected. Recommended rebalancing to reduce concentration risk.",
              beginnerOverview: "Your portfolio is like a basket of fruits. Right now it has too many apples (IT stocks). A good basket has variety.",
              context: {
                portfolio: {
                  totalNetWorth: 2450000,
                  itExposure: 42,
                  diversificationScore: 68
                }
              },
              scores: {
                risk: 55,
                confidence: 75,
                emotionalStability: 62,
                diversification: 68
              },
              charts: {
                priceSeries: [],
                allocationSeries: [
                  { label: "Equity", value: 51 },
                  { label: "Debt", value: 18 },
                  { label: "Gold", value: 9 },
                  { label: "Crypto", value: 6 },
                  { label: "Cash", value: 5 },
                  { label: "REITs", value: 3 }
                ],
                projectionSeries: [
                  { period: "1y", best: 15, likely: 10, worst: -5 },
                  { period: "3y", best: 50, likely: 35, worst: -10 },
                  { period: "5y", best: 100, likely: 70, worst: -15 }
                ]
              },
              moves: [
                {
                  id: "m3",
                  action: "rebalance",
                  target: "portfolio",
                  amountPercent: 12,
                  rationale: "Reduce IT exposure from 42% to 30% to improve diversification",
                  impact: "reduced volatility by 8-12%",
                  confidence: 78
                }
              ],
              execution: {
                planId: "plan-portfolio-001",
                steps: [
                  { broker: "zerodha", symbol: "INFY", action: "SELL", qty: 50, type: "market" },
                  { broker: "zerodha", symbol: "TECHETF", action: "BUY", qty: 30, type: "market" }
                ],
                preflight: { 
                  cashNeeded: 0, 
                  slippage: 0.005,
                  oauthUrl: "https://kite.zerodha.com/connect?request_token=abc123def456"
                }
              },
              warnings: ["High concentration in IT sector (42%) increases portfolio risk"],
              sources: [
                { name: "Zerodha Portfolio API", url: "mock" },
                { name: "Risk Analysis Engine", url: "mock" }
              ],
              actions: [
                { label: "Execute Rebalance", token: "exec_rebalance" },
                { label: "View Detailed Report", token: "view_report" }
              ]
            },
            portfolioData: {
              totalNetWorth: 2450000,
              allocation: [
                { name: "Equity", value: 1250000, percentage: 51 },
                { name: "Debt", value: 450000, percentage: 18 },
                { name: "Gold", value: 225000, percentage: 9 },
                { name: "Crypto", value: 150000, percentage: 6 },
                { name: "Cash", value: 112500, percentage: 5 },
                { name: "REITs", value: 75000, percentage: 3 }
              ],
              concentrationRisk: "High exposure to IT (42%)",
              diversificationScore: 68,
              rebalancingRecommendation: [
                "Reduce IT by 12%",
                "Increase Gold by 3%",
                "Add Pharma ETF"
              ],
              emotionalCompatibility: {
                fomo: "High FOMO during market rallies 🟡",
                stabilityScore: 62
              }
            }
          };
        } else if (lowerMessage.includes("should") && lowerMessage.includes("invest")) {
          response = {
            role: "assistant",
            content: "Based on my analysis, here's my recommendation:",
            timestamp: new Date().toLocaleTimeString(),
            jsonResponse: {
              summary: "Invest via SIP today with focus on diversification. Avoid lumpsum due to current volatility.",
              beginnerOverview: "Think of investing like planting a tree. You can plant one big tree (lumpsum) or many small ones over time (SIP). SIP is safer.",
              context: {},
              scores: {
                risk: 45,
                confidence: 70,
                emotionalStability: 65,
                diversification: 72
              },
              charts: {
                priceSeries: [],
                allocationSeries: [],
                projectionSeries: [
                  { period: "1y", best: 18, likely: 12, worst: -5 },
                  { period: "3y", best: 65, likely: 45, worst: -10 },
                  { period: "5y", best: 130, likely: 90, worst: -20 }
                ]
              },
              moves: [
                {
                  id: "m4",
                  action: "sip",
                  target: "investment",
                  amountPercent: 5,
                  rationale: "SIP reduces timing risk in volatile markets",
                  impact: "better average entry price over time",
                  confidence: 82
                }
              ],
              execution: {
                planId: "plan-invest-001",
                steps: [],
                preflight: {}
              },
              warnings: ["Avoid lumpsum investing in current market conditions"],
              sources: [
                { name: "Market Timing Model", url: "mock" },
                { name: "Risk Assessment Engine", url: "mock" }
              ],
              actions: [
                { label: "Start SIP Plan", token: "start_sip" }
              ]
            },
            executionPlan: {
              marketScan: "Nifty trend: Mild Bullish 🙂",
              sectorAnalysis: "IT weak, Pharma & Auto strong",
              macroTrend: "Global markets mixed",
              portfolioFit: "Good for SIP, not ideal for lumpsum",
              emotionalCheck: "Stable emotional state",
              finalRecommendation: "Invest via SIP today 👍🙂. Avoid lump-sum (wait for lower volatility)"
            }
          };
        } else if (lowerMessage.includes("best") && (lowerMessage.includes("sector") || lowerMessage.includes("pick"))) {
          response = {
            role: "assistant",
            content: "Based on current market conditions, here are the best growing sectors:",
            timestamp: new Date().toLocaleTimeString(),
            jsonResponse: {
              summary: "Pharma and Auto sectors showing strongest growth potential. IT sector faces headwinds but TCS remains a solid core holding.",
              beginnerOverview: "Sectors are like different types of businesses in a shopping mall. Some floors are busier (growing) than others.",
              context: {},
              scores: {
                risk: 42,
                confidence: 75,
                emotionalStability: 68,
                diversification: 75
              },
              charts: {
                priceSeries: [],
                allocationSeries: [],
                projectionSeries: [
                  { period: "1y", best: 20, likely: 15, worst: -3 },
                  { period: "3y", best: 70, likely: 50, worst: -10 },
                  { period: "5y", best: 140, likely: 100, worst: -20 }
                ]
              },
              moves: [
                {
                  id: "m5",
                  action: "increase",
                  target: "Pharma",
                  amountPercent: 5,
                  rationale: "Strong fundamentals and favorable regulatory environment",
                  impact: "potential 15-20% annual returns",
                  confidence: 78
                }
              ],
              execution: {
                planId: "plan-sector-001",
                steps: [],
                preflight: {}
              },
              warnings: ["IT sector faces headwinds but quality stocks like TCS still attractive"],
              sources: [
                { name: "Sector Rotation Model", url: "mock" },
                { name: "Fundamental Analysis Engine", url: "mock" }
              ],
              actions: [
                { label: "Explore Pharma Stocks", token: "explore_pharma" }
              ]
            },
            longTermProjection: [
              { stock: "TCS", minReturn: 14, maxReturn: 16 },
              { stock: "HDFC Bank", minReturn: 12, maxReturn: 14 },
              { stock: "UltraTech", minReturn: 15, maxReturn: 17 },
              { stock: "Infosys", minReturn: 13, maxReturn: 15 }
            ]
          };
        } else {
          // Default response with AI query
          const aiResponse = await aiQueryMutation.mutateAsync(inputValue);
          
          response = {
            role: "assistant",
            content: aiResponse.humanText || "I'm A.I.R. - your Unified Investment Brain. I can analyze stocks, scan your portfolio, show market performance, and provide investment recommendations. Try asking me to 'Analyze TCS' or 'Show market performance'.",
            timestamp: new Date().toLocaleTimeString(),
            jsonResponse: aiResponse.jsonResponse
          };
        }
        
        setMessages(prev => [...prev, response]);
      } catch (error) {
        console.error("Error processing request:", error);
        setMessages(prev => [...prev, {
          role: "assistant",
          content: "Sorry, I encountered an error processing your request. Please try again.",
          timestamp: new Date().toLocaleTimeString()
        }]);
      } finally {
        setIsThinking(false);
      }
      
      setInputValue("");
    }
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const toggleJson = (messageId: string) => {
    setShowJson(prev => ({
      ...prev,
      [messageId]: !prev[messageId]
    }));
  };

  const quickActions = [
    { label: "Analyze TCS", query: "Analyze TCS" },
    { label: "Market Performance", query: "Show market performance" },
    { label: "Connect Zerodha", query: "Connect Zerodha and scan my portfolio" },
    { label: "Investment Advice", query: "Should I invest today?" },
    { label: "Best Sectors", query: "What is the best growing sector?" },
    { label: "Long-term Picks", query: "I want to invest long-term, which stock is best?" },
  ];

  // Chart components
  const PriceChart = ({ data }: { data: Array<{ ts: number; close: number }> }) => (
    <div className="h-32">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="ts" 
            hide 
            domain={['auto', 'auto']} 
            tickFormatter={(ts) => new Date(ts * 1000).toLocaleDateString()} 
          />
          <YAxis hide domain={['auto', 'auto']} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
            formatter={(value) => [`${value}`, 'Price']}
            labelFormatter={(ts) => new Date(ts * 1000).toLocaleDateString()}
          />
          <Line 
            type="monotone" 
            dataKey="close" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={{ stroke: '#3B82F6', strokeWidth: 2, r: 2, fill: '#1e3a8a' }}
            activeDot={{ r: 4, fill: '#3B82F6' }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );

  const AllocationChart = ({ data }: { data: Array<{ label: string; value: number }> }) => {
    const COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#6366F1', '#F97316'];
    
    return (
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={60}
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
    );
  };

  const ProjectionChart = ({ data }: { data: Array<{ period: string; best: number; likely: number; worst: number }> }) => (
    <div className="h-40">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="period" tick={{ fontSize: 10 }} />
          <YAxis tick={{ fontSize: 10 }} domain={[-30, 160]} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
            formatter={(value) => [`${value}%`, 'Return']}
          />
          <Line 
            type="monotone" 
            dataKey="best" 
            stroke="#10B981" 
            strokeWidth={2}
            dot={{ stroke: '#10B981', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5 }}
            name="Best Case"
          />
          <Line 
            type="monotone" 
            dataKey="likely" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={{ stroke: '#3B82F6', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5 }}
            name="Likely Case"
          />
          <Line 
            type="monotone" 
            dataKey="worst" 
            stroke="#EF4444" 
            strokeWidth={2}
            dot={{ stroke: '#EF4444', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5 }}
            name="Worst Case"
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );

  const StrengthMeter = ({ value }: { value: number }) => (
    <div className="w-full bg-gray-700 rounded-full h-2">
      <div 
        className="bg-blue-500 h-2 rounded-full" 
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );

  const RiskIndicator = ({ level }: { level: string }) => {
    const getColor = () => {
      if (level === "High") return "bg-red-500";
      if (level === "Medium") return "bg-yellow-500";
      return "bg-green-500";
    };
    
    return (
      <div className={`w-3 h-3 rounded-full ${getColor()}`}></div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="text-sm sm:text-base"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span className="hidden xs:inline">Back to Home</span>
            <span className="xs:hidden">Back</span>
          </Button>
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <span className="font-semibold text-base">🧠 A.I.R. Unified Brain Chatroom</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* History Panel */}
        <aside className="w-64 sm:w-72 md:w-80 border-r p-4 sm:p-6 overflow-y-auto hidden lg:block">
          <h2 className="font-semibold mb-3 sm:mb-4 text-lg">🧠 Brain History</h2>
          <div className="space-y-2 sm:space-y-3">
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
              <h3 className="font-medium text-sm mb-1">Recent Queries</h3>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Analyze TCS</li>
                <li>• Market performance</li>
                <li>• Portfolio scan</li>
              </ul>
            </div>
            
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
              <h3 className="font-medium text-sm mb-1">Previous Analysis</h3>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• TCS Technicals</li>
                <li>• HDFC Fundamentals</li>
              </ul>
            </div>
            
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
              <h3 className="font-medium text-sm mb-1">Emotional Warnings</h3>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• High FOMO detected</li>
                <li>• Risk aversion low</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 p-3 sm:p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="text-2xl sm:text-3xl mb-2">💡</div>
            <h3 className="font-semibold text-sm mb-1">Pro Tip</h3>
            <p className="text-xs text-muted-foreground">
              Ask me anything about investments, stocks, or market analysis. I'll provide comprehensive insights inside this chatroom.
            </p>
          </div>
        </aside>

        {/* Main Chat Surface */}
        <main className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="max-w-4xl mx-auto">
              {messages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12 sm:py-20"
                >
                  <div className="text-5xl sm:text-7xl mb-4 sm:mb-6">🤖💬</div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                    Welcome to A.I.R. Unified Investment Brain
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-6 sm:mb-8 px-4">
                    I'm your autonomous investment reagent. Ask me to analyze stocks, scan your portfolio, 
                    show market performance, or provide investment recommendations - all inside this chatroom.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-md sm:max-w-2xl mx-auto">
                    {quickActions.map((action, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        onClick={() => {
                          const userMessage: AIRMessage = {
                            role: "user",
                            content: action.query,
                            timestamp: new Date().toLocaleTimeString(),
                          };
                          setMessages(prev => [...prev, userMessage]);
                          setInputValue(action.query);
                          handleSend();
                        }}
                        className="h-auto py-3 sm:py-4 text-sm sm:text-base"
                      >
                        <span className="hidden xs:inline">{action.label}</span>
                        <span className="xs:hidden">{action.label.substring(0, 12)}{action.label.length > 12 ? '...' : ''}</span>
                      </Button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[95%] sm:max-w-[90%] ${message.role === "user" ? "order-2" : "order-1"}`}>
                        <div className={`flex items-start gap-2 sm:gap-3 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === "user" ? "bg-primary text-primary-foreground" : "bg-gradient-to-br from-primary/20 to-accent/20"
                          }`}>
                            {message.role === "user" ? "👤" : "🤖"}
                          </div>
                          
                          <div className={`flex-1 ${message.role === "user" ? "text-right" : "text-left"}`}>
                            <Card className={message.role === "user" ? "bg-primary text-primary-foreground" : ""}>
                              <CardContent className="p-3 sm:p-4">
                                <p className="leading-relaxed whitespace-pre-wrap text-sm sm:text-base">{message.content}</p>
                                
                                {/* Beginner Overview */}
                                {message.jsonResponse?.beginnerOverview && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Target className="mr-2 h-4 w-4" />
                                        Beginner — What you should know
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`beginner-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`beginner-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`beginner-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="text-sm"
                                        >
                                          <p>{message.jsonResponse.beginnerOverview}</p>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Executive Summary */}
                                {message.jsonResponse?.summary && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-gradient-to-r from-blue-900/30 to-indigo-900/30 rounded-lg border border-blue-700/50"
                                  >
                                    <h3 className="font-semibold text-base flex items-center mb-2">
                                      <Zap className="mr-2 h-4 w-4 text-yellow-400" />
                                      Executive Summary
                                    </h3>
                                    <p className="text-sm">{message.jsonResponse.summary}</p>
                                  </motion.div>
                                )}
                                
                                {/* Company Identity Card */}
                                {message.companyIdentity && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Building2 className="mr-2 h-4 w-4" />
                                        Company Identity
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`identity-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`identity-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`identity-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                                        >
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Company</p>
                                            <p className="font-medium">{message.companyIdentity.name} ({message.companyIdentity.symbol})</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Sector</p>
                                            <p className="font-medium">{message.companyIdentity.sector}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Market Cap</p>
                                            <p className="font-medium">{message.companyIdentity.marketCap}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Price</p>
                                            <p className="font-medium">
                                              ₹{message.companyIdentity.currentPrice.toLocaleString()} 
                                              <span className={`ml-2 ${message.companyIdentity.priceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                {message.companyIdentity.priceChange >= 0 ? '+' : ''}{message.companyIdentity.priceChangePercent}%
                                              </span>
                                            </p>
                                          </div>
                                          <div className="col-span-2 bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Sentiment</p>
                                            <p className="font-medium flex items-center">
                                              <span className="mr-2 text-lg">{message.companyIdentity.emoji}</span>
                                              {message.companyIdentity.sentiment}
                                            </p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Technical Analysis */}
                                {message.technicalAnalysis && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Activity className="mr-2 h-4 w-4" />
                                        Technical Analysis
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`tech-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`tech-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`tech-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                                        >
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">RSI</p>
                                            <p className="font-medium">{message.technicalAnalysis.rsi}</p>
                                            <StrengthMeter value={message.technicalAnalysis.rsi} />
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">MACD</p>
                                            <p className="font-medium">{message.technicalAnalysis.macd}</p>
                                          </div>
                                          <div className="col-span-2 bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Moving Averages</p>
                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                              <div>
                                                <p className="text-xs">MA10</p>
                                                <p className="font-medium">₹{message.technicalAnalysis.movingAverages.ma10.toLocaleString()}</p>
                                              </div>
                                              <div>
                                                <p className="text-xs">MA20</p>
                                                <p className="font-medium">₹{message.technicalAnalysis.movingAverages.ma20.toLocaleString()}</p>
                                              </div>
                                              <div>
                                                <p className="text-xs">MA50</p>
                                                <p className="font-medium">₹{message.technicalAnalysis.movingAverages.ma50.toLocaleString()}</p>
                                              </div>
                                              <div>
                                                <p className="text-xs">MA200</p>
                                                <p className="font-medium">₹{message.technicalAnalysis.movingAverages.ma200.toLocaleString()}</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="col-span-2 bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Strength Meter</p>
                                            <div className="flex items-center">
                                              <span className="text-sm mr-2">{message.technicalAnalysis.strength}/100</span>
                                              <StrengthMeter value={message.technicalAnalysis.strength} />
                                            </div>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Fundamentals */}
                                {message.fundamentals && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Database className="mr-2 h-4 w-4" />
                                        Fundamentals
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`fund-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`fund-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`fund-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                                        >
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">P/E Ratio</p>
                                            <p className="font-medium">{message.fundamentals.pe}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">P/B Ratio</p>
                                            <p className="font-medium">{message.fundamentals.pb}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">ROE</p>
                                            <p className="font-medium">{message.fundamentals.roe}%</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">ROCE</p>
                                            <p className="font-medium">{message.fundamentals.roce}%</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Debt/Equity</p>
                                            <p className="font-medium">{message.fundamentals.debtToEquity}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Dividend Yield</p>
                                            <p className="font-medium">{message.fundamentals.dividendYield}%</p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Sentiment */}
                                {message.sentiment && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Users className="mr-2 h-4 w-4" />
                                        Sentiment Analysis
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`sent-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`sent-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`sent-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                                        >
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Social Media</p>
                                            <p className="font-medium flex items-center">
                                              <span className="mr-2">{message.sentiment.socialMedia.emoji}</span>
                                              {message.sentiment.socialMedia.mood}
                                            </p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">News Sentiment</p>
                                            <p className="font-medium flex items-center">
                                              <span className="mr-2">{message.sentiment.news.emoji}</span>
                                              {message.sentiment.news.sentiment}
                                            </p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Retail Crowd</p>
                                            <p className="font-medium flex items-center">
                                              <span className="mr-2">{message.sentiment.retailCrowd.emoji}</span>
                                              {message.sentiment.retailCrowd.feeling}
                                            </p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Market Trend Analysis */}
                                {message.marketTrend && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <TrendingUp className="mr-2 h-4 w-4" />
                                        Market Trend Analysis
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`trend-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`trend-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`trend-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                                        >
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Nifty Trend</p>
                                            <p className="font-medium">{message.marketTrend.niftyTrend}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Sector Trend</p>
                                            <p className="font-medium">{message.marketTrend.sectorTrend}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">FII Activity</p>
                                            <p className="font-medium">{message.marketTrend.fiiActivity}</p>
                                          </div>
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Volatility</p>
                                            <p className="font-medium">{message.marketTrend.volatility}</p>
                                          </div>
                                          <div className="col-span-2 bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Emoji Summary</p>
                                            <p className="font-medium text-2xl">{message.marketTrend.emojiSummary}</p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Research Sources */}
                                {message.researchSources && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Search className="mr-2 h-4 w-4" />
                                        Research Sources
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`sources-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`sources-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`sources-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="space-y-2"
                                        >
                                          {message.researchSources.map((source, idx) => (
                                            <div key={idx} className="bg-background/20 p-3 rounded-lg">
                                              <p className="font-medium text-sm">{source.source}</p>
                                              <p className="text-xs text-muted-foreground mt-1">{source.description}</p>
                                            </div>
                                          ))}
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Long-term Investment Suitability */}
                                {message.longTermProjection && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Calendar className="mr-2 h-4 w-4" />
                                        Long-term Return Projection
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`projection-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`projection-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`projection-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="space-y-3"
                                        >
                                          {message.longTermProjection.map((stock, idx) => (
                                            <div key={idx} className="bg-background/20 p-3 rounded-lg">
                                              <div className="flex justify-between items-center mb-2">
                                                <p className="font-medium">{stock.stock}</p>
                                                <p className="text-sm">{stock.minReturn}% – {stock.maxReturn}%</p>
                                              </div>
                                              <div className="w-full bg-gray-700 rounded-full h-2">
                                                <div 
                                                  className="bg-green-500 h-2 rounded-full" 
                                                  style={{ width: `${(stock.maxReturn / 20) * 100}%` }}
                                                ></div>
                                              </div>
                                            </div>
                                          ))}
                                          <div className="bg-background/20 p-3 rounded-lg border border-green-500/50">
                                            <p className="font-medium flex items-center">
                                              <Target className="mr-2 h-4 w-4 text-green-500" />
                                              Best Pick for Long-Term: TCS
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">
                                              Reason: High stability, strong fundamentals, strong cash flow.
                                            </p>
                                            <p className="text-xs mt-2">
                                              Confidence Score: <span className="font-medium">83/100</span>
                                            </p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Market Performance */}
                                {message.marketPerformance && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <BarChart3 className="mr-2 h-4 w-4" />
                                        Market Performance
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`market-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`market-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`market-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="space-y-4"
                                        >
                                          {/* Indices */}
                                          <div>
                                            <h4 className="text-sm font-medium mb-2">Indices</h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                              {message.marketPerformance.indices.map((index, idx) => (
                                                <div key={idx} className="bg-background/20 p-3 rounded-lg">
                                                  <div className="flex justify-between items-center mb-1">
                                                    <p className="font-medium text-sm">{index.name}</p>
                                                    <span className="text-lg">{index.emoji}</span>
                                                  </div>
                                                  <p className="text-sm">
                                                    {index.price.toLocaleString()} 
                                                    <span className={`ml-2 ${index.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                      {index.change >= 0 ? '+' : ''}{index.changePercent}%
                                                    </span>
                                                  </p>
                                                  <div className="mt-2 h-8">
                                                    <PriceChart data={[{ ts: 1700000000, close: index.price - 100 }, { ts: 1700086400, close: index.price - 50 }, { ts: 1700172800, close: index.price - 25 }, { ts: 1700259200, close: index.price }, { ts: 1700345600, close: index.price + 25 }, { ts: 1700432000, close: index.price + 50 }].map((p, i) => ({ ...p, ts: p.ts + i * 86400 }))} />
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                          
                                          {/* Sector Heatmap */}
                                          <div>
                                            <h4 className="text-sm font-medium mb-2">Sector Heatmap</h4>
                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                              {message.marketPerformance.sectorHeatmap.map((sector, idx) => (
                                                <div key={idx} className="bg-background/20 p-2 rounded-lg text-center">
                                                  <p className="text-xs mb-1">{sector.sector}</p>
                                                  <p className={`text-sm font-medium ${sector.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                    {sector.change >= 0 ? '+' : ''}{sector.change}%
                                                  </p>
                                                  <p className="text-lg mt-1">{sector.emoji}</p>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                          
                                          {/* Global Markets */}
                                          <div>
                                            <h4 className="text-sm font-medium mb-2">Global Markets</h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                              {message.marketPerformance.globalMarkets.map((market, idx) => (
                                                <div key={idx} className="bg-background/20 p-2 rounded-lg text-center">
                                                  <p className="text-xs mb-1">{market.region}</p>
                                                  <p className="text-sm font-medium">{market.mood}</p>
                                                  <p className="text-lg mt-1">{market.emoji}</p>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                          
                                          {/* Sentiment Meter */}
                                          <div>
                                            <h4 className="text-sm font-medium mb-2">Sentiment Meter</h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                              <div className="bg-background/20 p-2 rounded-lg text-center">
                                                <p className="text-xs mb-1">Crowd</p>
                                                <p className="text-sm font-medium">{message.marketPerformance.sentimentMeter.crowd}</p>
                                              </div>
                                              <div className="bg-background/20 p-2 rounded-lg text-center">
                                                <p className="text-xs mb-1">Institutions</p>
                                                <p className="text-sm font-medium">{message.marketPerformance.sentimentMeter.institutions}</p>
                                              </div>
                                              <div className="bg-background/20 p-2 rounded-lg text-center">
                                                <p className="text-xs mb-1">Volatility</p>
                                                <p className="text-sm font-medium">{message.marketPerformance.sentimentMeter.volatility}</p>
                                              </div>
                                            </div>
                                          </div>
                                          
                                          {/* Market Conclusion */}
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="font-medium flex items-center">
                                              <Brain className="mr-2 h-4 w-4" />
                                              Market Mood: {message.marketPerformance.conclusion.mood}
                                            </p>
                                            <p className="text-2xl mt-2 text-center">{message.marketPerformance.conclusion.emoji}</p>
                                            <p className="text-xs text-muted-foreground mt-2">{message.marketPerformance.conclusion.summary}</p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Portfolio Data */}
                                {message.portfolioData && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <PieChart className="mr-2 h-4 w-4" />
                                        Portfolio Analysis
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`portfolio-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`portfolio-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`portfolio-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="space-y-4"
                                        >
                                          {/* Total Net Worth */}
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Total Net Worth</p>
                                            <p className="font-medium text-lg">₹{message.portfolioData.totalNetWorth.toLocaleString()}</p>
                                          </div>
                                          
                                          {/* Allocation Breakdown */}
                                          <div>
                                            <h4 className="text-sm font-medium mb-2">Allocation Breakdown</h4>
                                            <div className="h-40">
                                              <AllocationChart data={message.portfolioData.allocation.map(a => ({ label: a.name, value: a.percentage }))} />
                                            </div>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                                              {message.portfolioData.allocation.map((item, idx) => (
                                                <div key={idx} className="bg-background/20 p-2 rounded text-xs">
                                                  <p className="font-medium">{item.name}</p>
                                                  <p>{item.percentage}%</p>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                          
                                          {/* Concentration Risk */}
                                          <div className="bg-red-900/20 p-3 rounded-lg border border-red-700/50">
                                            <p className="font-medium flex items-center text-red-400">
                                              <AlertTriangle className="mr-2 h-4 w-4" />
                                              {message.portfolioData.concentrationRisk}
                                            </p>
                                          </div>
                                          
                                          {/* Diversification Score */}
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Diversification Score</p>
                                            <div className="flex items-center">
                                              <span className="text-sm mr-2">{message.portfolioData.diversificationScore}/100</span>
                                              <StrengthMeter value={message.portfolioData.diversificationScore} />
                                            </div>
                                          </div>
                                          
                                          {/* Rebalancing Recommendation */}
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-2">Rebalancing Recommendation</p>
                                            <ul className="space-y-1">
                                              {message.portfolioData.rebalancingRecommendation.map((rec, idx) => (
                                                <li key={idx} className="text-sm flex items-start">
                                                  <Plus className="mr-2 h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                                  {rec}
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                          
                                          {/* Emotional Compatibility */}
                                          <div className="bg-background/20 p-3 rounded-lg">
                                            <p className="text-xs text-muted-foreground mb-1">Emotional Compatibility</p>
                                            <p className="text-sm mb-2">{message.portfolioData.emotionalCompatibility.fomo}</p>
                                            <p className="text-xs">
                                              Emotional Stability Score: <span className="font-medium">{message.portfolioData.emotionalCompatibility.stabilityScore}/100</span>
                                            </p>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Smart Moves */}
                                {message.jsonResponse?.moves && message.jsonResponse.moves.length > 0 && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <h3 className="font-semibold text-base flex items-center mb-3">
                                      <Zap className="mr-2 h-4 w-4 text-yellow-400" />
                                      3 Smartest Moves
                                    </h3>
                                    
                                    <div className="space-y-3">
                                      {message.jsonResponse.moves.map((move, idx) => (
                                        <div key={idx} className="bg-background/20 p-3 rounded-lg">
                                          <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-medium text-sm">{move.title || `${move.action} ${move.target}`}</h4>
                                            {move.confidence && (
                                              <Badge variant="secondary" className="text-xs">
                                                {move.confidence}% confidence
                                              </Badge>
                                            )}
                                          </div>
                                          <p className="text-xs mb-2">{move.rationale}</p>
                                          <p className="text-xs">
                                            <span className="font-medium">Impact:</span> {move.impact}
                                          </p>
                                          <Button 
                                            size="sm" 
                                            className="mt-2 text-xs h-7"
                                            onClick={() => {
                                              // Handle move execution
                                              console.log("Executing move:", move);
                                            }}
                                          >
                                            Accept Move
                                          </Button>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                                
                                {/* Execution Plan */}
                                {message.jsonResponse?.execution && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Shield className="mr-2 h-4 w-4" />
                                        Broker Action Panel
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`exec-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`exec-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`exec-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="space-y-3"
                                        >
                                          {message.jsonResponse.execution.preflight.oauthUrl ? (
                                            <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-700/50">
                                              <p className="font-medium flex items-center text-blue-400 mb-2">
                                                <ExternalLink className="mr-2 h-4 w-4" />
                                                Connect Broker
                                              </p>
                                              <p className="text-xs text-muted-foreground mb-3">
                                                Connect your broker account to execute trades automatically
                                              </p>
                                              <Button 
                                                size="sm" 
                                                className="text-xs h-7"
                                                onClick={() => {
                                                  // Open OAuth URL in new window
                                                  window.open(message.jsonResponse?.execution.preflight.oauthUrl, '_blank');
                                                }}
                                              >
                                                Connect Zerodha
                                              </Button>
                                            </div>
                                          ) : (
                                            <div className="bg-background/20 p-3 rounded-lg">
                                              <p className="text-xs text-muted-foreground mb-1">Plan ID</p>
                                              <p className="font-medium text-sm">{message.jsonResponse.execution.planId}</p>
                                            </div>
                                          )}
                                          
                                          {message.jsonResponse.execution.preflight.cashNeeded && (
                                            <div className="bg-background/20 p-3 rounded-lg">
                                              <p className="text-xs text-muted-foreground mb-1">Cash Needed</p>
                                              <p className="font-medium text-sm">₹{message.jsonResponse.execution.preflight.cashNeeded.toLocaleString()}</p>
                                            </div>
                                          )}
                                          
                                          {message.jsonResponse.execution.preflight.slippage && (
                                            <div className="bg-background/20 p-3 rounded-lg">
                                              <p className="text-xs text-muted-foreground mb-1">Expected Slippage</p>
                                              <p className="font-medium text-sm">{(message.jsonResponse.execution.preflight.slippage * 100).toFixed(2)}%</p>
                                            </div>
                                          )}
                                          
                                          {message.jsonResponse.execution.steps.length > 0 && (
                                            <div className="bg-background/20 p-3 rounded-lg">
                                              <p className="text-xs text-muted-foreground mb-1">Execution Steps</p>
                                              <ul className="space-y-1 mt-2">
                                                {message.jsonResponse.execution.steps.map((step, idx) => (
                                                  <li key={idx} className="text-xs flex items-center">
                                                    <span className="font-medium mr-2">{step.action}</span>
                                                    <span>{step.qty} shares of {step.symbol} via {step.broker}</span>
                                                  </li>
                                                ))}
                                              </ul>
                                            </div>
                                          )}
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Warnings */}
                                {message.jsonResponse?.warnings && message.jsonResponse.warnings.length > 0 && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-red-900/20 rounded-lg border border-red-700/50"
                                  >
                                    <h3 className="font-semibold text-base flex items-center mb-2 text-red-400">
                                      <AlertTriangle className="mr-2 h-4 w-4" />
                                      Warnings
                                    </h3>
                                    <ul className="space-y-1">
                                      {message.jsonResponse.warnings.map((warning, idx) => (
                                        <li key={idx} className="text-xs flex items-start">
                                          <AlertTriangle className="mr-2 h-3 w-3 text-red-400 flex-shrink-0 mt-0.5" />
                                          {warning}
                                        </li>
                                      ))}
                                    </ul>
                                  </motion.div>
                                )}
                                
                                {/* Sources */}
                                {message.jsonResponse?.sources && message.jsonResponse.sources.length > 0 && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-4 p-4 bg-background/10 rounded-lg border border-border/20"
                                  >
                                    <div className="flex justify-between items-start mb-3">
                                      <h3 className="font-semibold text-base flex items-center">
                                        <Search className="mr-2 h-4 w-4" />
                                        Sources
                                      </h3>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => toggleSection(`sources-${index}`)}
                                        className="h-6 px-2"
                                      >
                                        {expandedSections[`sources-${index}`] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                      </Button>
                                    </div>
                                    
                                    <AnimatePresence>
                                      {expandedSections[`sources-${index}`] !== false && (
                                        <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="space-y-2"
                                        >
                                          {message.jsonResponse.sources.map((source, idx) => (
                                            <div key={idx} className="bg-background/20 p-3 rounded-lg">
                                              <p className="font-medium text-sm">{source.name}</p>
                                              <p className="text-xs text-muted-foreground mt-1">{source.url}</p>
                                            </div>
                                          ))}
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                )}
                                
                                {/* Actions */}
                                {message.jsonResponse?.actions && message.jsonResponse.actions.length > 0 && (
                                  <div className="mt-4 flex flex-wrap gap-2">
                                    {message.jsonResponse.actions.map((action, idx) => (
                                      <Button
                                        key={idx}
                                        size="sm"
                                        variant="outline"
                                        className="text-xs h-8"
                                        onClick={() => {
                                          // Handle action
                                          console.log("Action triggered:", action);
                                        }}
                                      >
                                        {action.label}
                                      </Button>
                                    ))}
                                  </div>
                                )}
                                
                                {/* JSON Toggle */}
                                <div className="mt-4">
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={() => toggleJson(`json-${index}`)}
                                    className="h-6 px-2 text-xs"
                                  >
                                    <Code className="mr-2 h-3 w-3" />
                                    {showJson[`json-${index}`] ? "Hide JSON" : "Show JSON"}
                                  </Button>
                                  
                                  <AnimatePresence>
                                    {showJson[`json-${index}`] && (
                                      <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mt-2"
                                      >
                                        <pre className="bg-background/20 p-3 rounded-lg text-xs overflow-x-auto">
                                          {JSON.stringify(message.jsonResponse, null, 2)}
                                        </pre>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              </CardContent>
                            </Card>
                            <p className="text-xs text-muted-foreground mt-1 px-1">
                              {message.timestamp}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Thinking Animation */}
                  {isThinking && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                          <Brain className="h-5 w-5 text-primary" />
                        </div>
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2">
                              <RefreshCw className="h-4 w-4 text-primary animate-spin" />
                              <span className="text-sm">Scanning portfolio → Running risk models → Aggregating market signals (news, social, flows) → Composing plan</span>
                            </div>
                            <div className="flex gap-1 mt-2">
                              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.2s" }} />
                              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.4s" }} />
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="border-t p-3 sm:p-4 bg-background">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const userMessage: AIRMessage = {
                        role: "user",
                        content: action.query,
                        timestamp: new Date().toLocaleTimeString(),
                      };
                      setMessages(prev => [...prev, userMessage]);
                      setInputValue(action.query);
                      handleSend();
                    }}
                    disabled={isThinking || aiQueryMutation.isPending}
                    className="text-xs h-8 px-2"
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
              
              {/* Input */}
              <div className="flex gap-2 sm:gap-3">
                <Input
                  placeholder="Ask me about stocks, portfolio analysis, or market insights..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  disabled={isThinking || aiQueryMutation.isPending}
                  className="flex-1 text-sm sm:text-base"
                />
                <Button 
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isThinking || aiQueryMutation.isPending}
                  size="sm"
                  className="px-3 sm:px-4"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
