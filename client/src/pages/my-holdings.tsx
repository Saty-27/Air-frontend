import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Trash2, 
  Zap, 
  PieChart as PieChartIcon, 
  Target, 
  Calculator, 
  IndianRupee,
  Building2,
  Coins,
  Wallet,
  Globe,
  Activity,
  Sparkles,
  ZapIcon,
  BarChart3,
  MapPin,
  RefreshCw,
  Users,
  Shield,
  Leaf,
  Car,
  Fuel,
  Home,
  Landmark,
  Bitcoin,
  Gem,
  CircleDollarSign,
  ArrowUpDown,
  Eye,
  EyeOff,
  AlertTriangle
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, LineChart, Line } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FloatingParticles } from "@/components/FloatingParticles";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { PortfolioAnalysis, TaxCalculationResult } from "@shared/schema";

// Types for our enhanced portfolio system
interface EnhancedHolding {
  id: string;
  company: string;
  symbol: string;
  category: string;
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  investedAmount: number;
  currentValue: number;
  absoluteReturn: number;
  percentageReturn: number;
  sector: string;
  volatilityScore: number;
  riskCategory: string;
  sentiment: string;
  marketCap: string;
  dividendYield?: number;
  eps?: number;
}

interface PortfolioCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  currentValue: number;
  investedAmount: number;
  absoluteReturn: number;
  percentageReturn: number;
  percentageOfPortfolio: number;
  color: string;
  holdings: EnhancedHolding[];
}

interface SectorAllocation {
  name: string;
  value: number;
  percentage: number;
  color: string;
  performance: number;
  volatility: number;
}

interface GeographicalExposure {
  region: string;
  percentage: number;
  color: string;
  companies: string[];
  riskFactor: string;
}

interface AIOptimizationSuggestion {
  action: string;
  category: string;
  currentAllocation: number;
  suggestedAllocation: number;
  reason: string;
  expectedImprovement: string;
  stocksToConsider: string[];
}

interface PortfolioProjection {
  timeline: string[];
  currentPortfolio: number[];
  optimizedPortfolio: number[];
  currentRisk: number;
  optimizedRisk: number;
  currentReturn: number;
  optimizedReturn: number;
}

const formatINR = (value: number): string => {
  return value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const formatCompactNumber = (value: number): string => {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)}Cr`;
  } else if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)}L`;
  } else if (value >= 1000) {
    return `₹${(value / 1000).toFixed(2)}K`;
  }
  return `₹${value.toFixed(2)}`;
};

export default function MyHoldings() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [portfolioValue, setPortfolioValue] = useState(0);
  const [portfolioGain, setPortfolioGain] = useState(0);
  const [portfolioGainPercent, setPortfolioGainPercent] = useState(0);
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [sectorAllocation, setSectorAllocation] = useState<SectorAllocation[]>([]);
  const [geographicalExposure, setGeographicalExposure] = useState<GeographicalExposure[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<AIOptimizationSuggestion[]>([]);
  const [projection, setProjection] = useState<PortfolioProjection | null>(null);
  const [showProjection, setShowProjection] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Mock data for demonstration
  useEffect(() => {
    // Simulate loading data
    setIsLoading(true);
    setTimeout(() => {
      // Mock portfolio data
      const mockCategories: PortfolioCategory[] = [
        {
          id: "equity",
          name: "Equity",
          icon: <Building2 className="h-5 w-5" />,
          currentValue: 4500000,
          investedAmount: 3200000,
          absoluteReturn: 1300000,
          percentageReturn: 40.63,
          percentageOfPortfolio: 65,
          color: "#6C63FF",
          holdings: [
            {
              id: "tcs",
              company: "Tata Consultancy Services",
              symbol: "TCS",
              category: "Equity",
              quantity: 1200,
              avgBuyPrice: 2800,
              currentPrice: 3850,
              investedAmount: 3360000,
              currentValue: 4620000,
              absoluteReturn: 1260000,
              percentageReturn: 37.5,
              sector: "IT Services",
              volatilityScore: 22,
              riskCategory: "Medium",
              sentiment: "Positive",
              marketCap: "Large Cap"
            },
            {
              id: "reliance",
              company: "Reliance Industries",
              symbol: "RELIANCE",
              category: "Equity",
              quantity: 800,
              avgBuyPrice: 2400,
              currentPrice: 2850,
              investedAmount: 1920000,
              currentValue: 2280000,
              absoluteReturn: 360000,
              percentageReturn: 18.75,
              sector: "Conglomerate",
              volatilityScore: 28,
              riskCategory: "Medium",
              sentiment: "Positive",
              marketCap: "Large Cap"
            }
          ]
        },
        {
          id: "gold",
          name: "Gold",
          icon: <Gem className="h-5 w-5" />,
          currentValue: 800000,
          investedAmount: 750000,
          absoluteReturn: 50000,
          percentageReturn: 6.67,
          percentageOfPortfolio: 11.5,
          color: "#FFD700",
          holdings: [
            {
              id: "gold-etf",
              company: "Gold BeES ETF",
              symbol: "GOLDBEES",
              category: "Gold",
              quantity: 2000,
              avgBuyPrice: 4000,
              currentPrice: 4100,
              investedAmount: 8000000,
              currentValue: 8200000,
              absoluteReturn: 200000,
              percentageReturn: 2.5,
              sector: "Precious Metals",
              volatilityScore: 15,
              riskCategory: "Low",
              sentiment: "Stable",
              marketCap: "N/A"
            }
          ]
        },
        {
          id: "bonds",
          name: "Bonds",
          icon: <Landmark className="h-5 w-5" />,
          currentValue: 600000,
          investedAmount: 580000,
          absoluteReturn: 20000,
          percentageReturn: 3.45,
          percentageOfPortfolio: 8.6,
          color: "#4ECDC4",
          holdings: [
            {
              id: "gsec",
              company: "Government Securities",
              symbol: "GSEC",
              category: "Bonds",
              quantity: 10000,
              avgBuyPrice: 60,
              currentPrice: 62,
              investedAmount: 600000,
              currentValue: 620000,
              absoluteReturn: 20000,
              percentageReturn: 3.33,
              sector: "Government Bonds",
              volatilityScore: 5,
              riskCategory: "Low",
              sentiment: "Stable",
              marketCap: "N/A"
            }
          ]
        },
        {
          id: "mutual-funds",
          name: "Mutual Funds",
          icon: <CircleDollarSign className="h-5 w-5" />,
          currentValue: 550000,
          investedAmount: 500000,
          absoluteReturn: 50000,
          percentageReturn: 10.0,
          percentageOfPortfolio: 7.9,
          color: "#FF6B6B",
          holdings: [
            {
              id: "hybrid-mf",
              company: "ICICI Pru Balanced Advantage",
              symbol: "ICICI80",
              category: "Mutual Funds",
              quantity: 5000,
              avgBuyPrice: 100,
              currentPrice: 110,
              investedAmount: 500000,
              currentValue: 550000,
              absoluteReturn: 50000,
              percentageReturn: 10.0,
              sector: "Hybrid Funds",
              volatilityScore: 18,
              riskCategory: "Medium",
              sentiment: "Positive",
              marketCap: "N/A"
            }
          ]
        },
        {
          id: "cash",
          name: "Cash/Idle Funds",
          icon: <Wallet className="h-5 w-5" />,
          currentValue: 490000,
          investedAmount: 490000,
          absoluteReturn: 0,
          percentageReturn: 0,
          percentageOfPortfolio: 7.0,
          color: "#95E1D3",
          holdings: [
            {
              id: "savings",
              company: "Savings Account",
              symbol: "CASH",
              category: "Cash",
              quantity: 1,
              avgBuyPrice: 490000,
              currentPrice: 490000,
              investedAmount: 490000,
              currentValue: 490000,
              absoluteReturn: 0,
              percentageReturn: 0,
              sector: "Cash",
              volatilityScore: 0,
              riskCategory: "Low",
              sentiment: "Stable",
              marketCap: "N/A"
            }
          ]
        }
      ];

      const mockSectorAllocation: SectorAllocation[] = [
        { name: "IT Services", value: 2500000, percentage: 36, color: "#6C63FF", performance: 15.2, volatility: 22 },
        { name: "Conglomerate", value: 2280000, percentage: 33, color: "#FF6B6B", performance: 8.7, volatility: 28 },
        { name: "Precious Metals", value: 820000, percentage: 12, color: "#FFD700", performance: 6.7, volatility: 15 },
        { name: "Government Bonds", value: 620000, percentage: 9, color: "#4ECDC4", performance: 3.3, volatility: 5 },
        { name: "Hybrid Funds", value: 550000, percentage: 8, color: "#FF9F1C", performance: 10.0, volatility: 18 },
        { name: "Cash", value: 490000, percentage: 7, color: "#95E1D3", performance: 0, volatility: 0 }
      ];

      const mockGeographicalExposure: GeographicalExposure[] = [
        { region: "India", percentage: 75, color: "#6C63FF", companies: ["TCS", "RELIANCE"], riskFactor: "Moderate" },
        { region: "USA", percentage: 15, color: "#FF6B6B", companies: ["TCS (US Revenue)"], riskFactor: "Low" },
        { region: "Global", percentage: 10, color: "#4ECDC4", companies: ["RELIANCE (Global Ops)"], riskFactor: "High" }
      ];

      const mockAISuggestions: AIOptimizationSuggestion[] = [
        {
          action: "Increase allocation",
          category: "Pharma",
          currentAllocation: 0,
          suggestedAllocation: 8,
          reason: "Current portfolio shows high exposure to IT sector (36%). Pharma sector demonstrates resilience and performance stability with lower volatility.",
          expectedImprovement: "Reduces portfolio volatility by 12% while maintaining similar returns",
          stocksToConsider: ["Sun Pharma", "Dr. Reddy's", "Cipla"]
        },
        {
          action: "Increase allocation",
          category: "FMCG",
          currentAllocation: 0,
          suggestedAllocation: 7,
          reason: "FMCG sector provides defensive characteristics during market downturns and consistent dividend income.",
          expectedImprovement: "Improves downside protection by 8% with stable long-term growth",
          stocksToConsider: ["HUL", "Nestle India", "Britannia"]
        },
        {
          action: "Reduce allocation",
          category: "IT Services",
          currentAllocation: 36,
          suggestedAllocation: 25,
          reason: "High concentration in IT sector (36%) creates vulnerability to global tech downturns and currency fluctuations.",
          expectedImprovement: "Reduces sector concentration risk by 11%",
          stocksToConsider: []
        }
      ];

      const mockProjection: PortfolioProjection = {
        timeline: ["Current", "6M", "1Y", "2Y", "3Y", "5Y"],
        currentPortfolio: [6940000, 7200000, 7500000, 8200000, 8800000, 9500000],
        optimizedPortfolio: [6940000, 7300000, 7750000, 8600000, 9400000, 10500000],
        currentRisk: 65,
        optimizedRisk: 52,
        currentReturn: 12.5,
        optimizedReturn: 14.2
      };

      // Calculate portfolio totals
      const totalValue = mockCategories.reduce((sum, cat) => sum + cat.currentValue, 0);
      const totalInvested = mockCategories.reduce((sum, cat) => sum + cat.investedAmount, 0);
      const totalGain = totalValue - totalInvested;
      const totalGainPercent = (totalGain / totalInvested) * 100;

      setCategories(mockCategories);
      setSectorAllocation(mockSectorAllocation);
      setGeographicalExposure(mockGeographicalExposure);
      setAiSuggestions(mockAISuggestions);
      setProjection(mockProjection);
      setPortfolioValue(totalValue);
      setPortfolioGain(totalGain);
      setPortfolioGainPercent(totalGainPercent);
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleConnectBroker = (broker: string) => {
    toast({
      title: `Connecting to ${broker}`,
      description: "Redirecting to secure authentication...",
    });
    // In a real implementation, this would redirect to OAuth flow
    setTimeout(() => {
      setIsConnected(true);
      toast({
        title: "Success!",
        description: "Broker connected successfully. Portfolio data loaded.",
      });
    }, 2000);
  };

  const toggleProjectionView = () => {
    setShowProjection(!showProjection);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "from-emerald-400 to-teal-400";
      case "High": return "from-rose-400 to-red-400";
      default: return "from-amber-400 to-yellow-400";
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Positive": return "text-emerald-400";
      case "Negative": return "text-rose-400";
      default: return "text-amber-400";
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
        <FloatingParticles />
        
        {/* Back Button */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="glass px-6 hover-elevate"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold mb-4 orbitron-font neon-text">My Holdings</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect your broker to get a complete panoramic view of your financial universe
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-12 max-w-4xl mx-auto"
          >
            <div className="text-center mb-8">
              <div className="text-8xl mb-6">🔗</div>
              <h2 className="text-3xl font-bold mb-4 orbitron-font">Connect Your Broker</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Securely connect your brokerage account to get real-time portfolio data and AI-powered insights
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[
                { name: "Zerodha", icon: "💰" },
                { name: "Groww", icon: "🌱" },
                { name: "Upstox", icon: "🔺" },
                { name: "Angel One", icon: "👼" },
                { name: "ICICI Direct", icon: "🏦" },
                { name: "HDFC Securities", icon: "🏛️" },
                { name: "Kotak Securities", icon: "🔷" },
                { name: "Fyers", icon: "🎯" }
              ].map((broker, index) => (
                <motion.div
                  key={broker.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-2xl p-6 flex flex-col items-center justify-center hover-elevate cursor-pointer transition-all"
                  onClick={() => handleConnectBroker(broker.name)}
                >
                  <div className="text-4xl mb-3">{broker.icon}</div>
                  <h3 className="font-semibold">{broker.name}</h3>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground">
                All connections are secured with bank-level encryption. We never store your credentials.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
      <FloatingParticles />
      
      {/* Back Button */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/")}
          className="glass px-6 hover-elevate"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 sm:space-y-8">
        {/* Portfolio Header with Animated Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 orbitron-font neon-text">My Holdings</h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl sm:max-w-2xl mx-auto">
            Your complete financial command center with AI-powered insights
          </p>
        </motion.div>

        {/* Portfolio Snapshot Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl sm:rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-all duration-500" />
          <div className="relative glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm text-muted-foreground mb-1">Total Portfolio Value</p>
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-mono neon-text">
                  ₹{formatINR(portfolioValue)}
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className={`flex items-center gap-1 sm:gap-2 ${portfolioGain >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {portfolioGain >= 0 ? (
                    <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />
                  ) : (
                    <TrendingDown className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />
                  )}
                  <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold font-mono">
                    {portfolioGain >= 0 ? "+" : ""}₹{formatINR(portfolioGain)} ({portfolioGainPercent.toFixed(2)}%)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">
                  Today's Gain: ₹{formatINR(portfolioGain * 0.02)} ({(portfolioGainPercent * 0.02).toFixed(2)}%)
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-xs sm:text-sm text-muted-foreground mb-1">Invested Amount</p>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold font-mono">
                  ₹{formatINR(portfolioValue - portfolioGain)}
                </p>
              </div>
            </div>
            
            {/* Animated gradient based on performance */}
            <div className="mt-4 sm:mt-6 h-1.5 sm:h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full ${portfolioGain >= 0 ? 'bg-gradient-to-r from-emerald-400 to-teal-400' : 'bg-gradient-to-r from-rose-400 to-red-400'}`}
                style={{ width: `${Math.min(100, Math.abs(portfolioGainPercent))}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Investment Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 orbitron-font">Investment Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="glass-card rounded-2xl p-4 sm:p-6 hover-elevate cursor-pointer"
                onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold">{category.name}</h3>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    {category.percentageOfPortfolio.toFixed(1)}%
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Current Value</p>
                    <p className="text-2xl font-bold">₹{formatCompactNumber(category.currentValue)}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Invested</p>
                      <p className="font-semibold">₹{formatCompactNumber(category.investedAmount)}</p>
                    </div>
                    <div className={`text-right ${category.absoluteReturn >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      <p className="text-sm">Return</p>
                      <p className="font-semibold">
                        {category.absoluteReturn >= 0 ? "+" : ""}₹{formatCompactNumber(category.absoluteReturn)} ({category.percentageReturn.toFixed(2)}%)
                      </p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${Math.min(100, category.percentageOfPortfolio)}%` }}
                    />
                  </div>
                </div>
                
                {/* Expandable holdings detail */}
                {activeCategory === category.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 pt-4 border-t border-border"
                  >
                    <h4 className="font-semibold mb-3">Holdings</h4>
                    <div className="space-y-3">
                      {category.holdings.map((holding) => (
                        <div key={holding.id} className="glass rounded-xl p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{holding.company}</p>
                              <p className="text-sm text-muted-foreground">{holding.quantity} shares @ ₹{formatINR(holding.avgBuyPrice)}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">₹{formatINR(holding.currentValue)}</p>
                              <p className={`text-sm ${holding.absoluteReturn >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                                {holding.absoluteReturn >= 0 ? "+" : ""}{holding.percentageReturn.toFixed(2)}%
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">{holding.sector}</Badge>
                            <Badge variant="outline" className="text-xs">{holding.riskCategory}</Badge>
                            <Badge variant="outline" className="text-xs">{holding.sentiment}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Diversification Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold orbitron-font">Portfolio Diversification</h2>
            <Button variant="outline" size="sm" className="text-xs sm:text-sm" onClick={toggleProjectionView}>
              {showProjection ? "Hide Projection" : "Show Projection"}
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  Asset Allocation
                </CardTitle>
                <CardDescription>
                  Distribution of your investments across different asset classes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categories}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="currentValue"
                        nameKey="name"
                        label={({ name, percentageOfPortfolio }) => `${name}: ${percentageOfPortfolio.toFixed(1)}%`}
                      >
                        {categories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`₹${formatINR(Number(value))}`, 'Value']}
                        labelFormatter={(name) => `Category: ${name}`}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-6 space-y-3">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: category.color }}
                        />
                        <span>{category.name}</span>
                      </div>
                      <span className="font-semibold">{category.percentageOfPortfolio.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Sector Distribution
                </CardTitle>
                <CardDescription>
                  Breakdown of equity investments by sector
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={sectorAllocation}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis 
                        type="category" 
                        dataKey="name" 
                        width={80}
                        tick={{ fontSize: 12 }}
                      />
                      <Tooltip 
                        formatter={(value) => [`₹${formatCompactNumber(Number(value))}`, 'Value']}
                        labelFormatter={(name) => `Sector: ${name}`}
                      />
                      <Bar dataKey="value" name="Investment Value">
                        {sectorAllocation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {sectorAllocation.map((sector) => (
                    <div key={sector.name} className="glass rounded-lg p-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">{sector.name}</p>
                          <p className="text-sm text-muted-foreground">{sector.percentage}% of equity</p>
                        </div>
                        <Badge variant="secondary">{sector.performance.toFixed(1)}%</Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">Volatility:</span>
                        <div className="w-full bg-muted rounded-full h-1.5">
                          <div 
                            className="h-1.5 rounded-full bg-primary"
                            style={{ width: `${sector.volatility}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Geographical Exposure Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5" />
                Geographical Exposure
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Global distribution of your portfolio's revenue exposure
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                {geographicalExposure.map((region) => (
                  <div key={region.region} className="glass rounded-xl p-3 sm:p-4 md:p-5 text-center">
                    <div 
                      className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl"
                      style={{ backgroundColor: `${region.color}20` }}
                    >
                      <MapPin className="h-8 w-8" style={{ color: region.color }} />
                    </div>
                    <h3 className="font-bold text-lg">{region.region}</h3>
                    <p className="text-3xl font-bold my-2" style={{ color: region.color }}>
                      {region.percentage}%
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Risk: {region.riskFactor}
                    </p>
                    <div className="text-xs text-muted-foreground">
                      <p>Key Holdings:</p>
                      <p>{region.companies.join(", ")}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 glass rounded-xl">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  AI Insight
                </h4>
                <p className="text-sm text-muted-foreground">
                  Your portfolio has significant exposure to Indian markets (75%). Consider increasing global diversification to reduce country-specific risks. 
                  The 15% US exposure provides some international diversification, but adding exposure to European or Asian markets could further balance your portfolio.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Rebalancing Engine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="glass-card border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <ZapIcon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                AI Rebalancing Engine
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Personalized portfolio optimization recommendations powered by emotion-driven intelligence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <Button className="w-full neon-glow mb-6" size="lg">
                    <ZapIcon className="h-5 w-5 mr-2" />
                    Generate AI Optimization Suggestions
                  </Button>
                  
                  <div className="space-y-4">
                    {aiSuggestions.map((suggestion, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass rounded-xl p-5"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <Badge 
                            variant={suggestion.action.includes("Increase") ? "default" : "destructive"}
                            className="text-sm"
                          >
                            {suggestion.action}
                          </Badge>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Current</p>
                            <p className="font-bold">{suggestion.currentAllocation}%</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Suggested</p>
                            <p className="font-bold text-primary">{suggestion.suggestedAllocation}%</p>
                          </div>
                        </div>
                        
                        <h3 className="font-semibold mb-2">{suggestion.category}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{suggestion.reason}</p>
                        <p className="text-sm mb-3">
                          <span className="font-semibold">Expected Improvement:</span> {suggestion.expectedImprovement}
                        </p>
                        
                        {suggestion.stocksToConsider.length > 0 && (
                          <div>
                            <p className="text-sm font-semibold mb-2">Stocks to Consider:</p>
                            <div className="flex flex-wrap gap-2">
                              {suggestion.stocksToConsider.map((stock, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {stock}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="md:w-1/3">
                  <div className="glass rounded-xl p-5 sticky top-24">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-secondary" />
                      Portfolio Health Score
                    </h3>
                    
                    <div className="text-center mb-6">
                      <div className="relative w-32 h-32 mx-auto">
                        <svg viewBox="0 0 36 36" className="w-full h-full">
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#eee"
                            strokeWidth="3"
                          />
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="3"
                            strokeDasharray="72, 100"
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#6C63FF" />
                              <stop offset="100%" stopColor="#00F5A0" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold">72</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">Out of 100</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Diversification</span>
                          <span className="font-semibold">65/100</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="h-2 rounded-full bg-primary" style={{ width: "65%" }} />
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Risk Management</span>
                          <span className="font-semibold">78/100</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="h-2 rounded-full bg-primary" style={{ width: "78%" }} />
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Sector Balance</span>
                          <span className="font-semibold">52/100</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="h-2 rounded-full bg-rose-500" style={{ width: "52%" }} />
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Geographical Spread</span>
                          <span className="font-semibold">68/100</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="h-2 rounded-full bg-primary" style={{ width: "68%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Simulated Portfolio Projection */}
        {showProjection && projection && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5" />
                  Simulated Portfolio Projection
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Comparison of current vs optimized portfolio performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80 mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={projection.timeline.map((time, index) => ({
                        time,
                        current: projection.currentPortfolio[index],
                        optimized: projection.optimizedPortfolio[index]
                      }))}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis 
                        tickFormatter={(value) => `₹${(value / 1000000).toFixed(1)}M`}
                      />
                      <Tooltip 
                        formatter={(value) => [`₹${formatINR(Number(value))}`, 'Value']}
                        labelFormatter={(label) => `Time: ${label}`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="current" 
                        name="Current Portfolio" 
                        stroke="#6C63FF" 
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="optimized" 
                        name="Optimized Portfolio" 
                        stroke="#00F5A0" 
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass rounded-xl p-5">
                    <h3 className="font-bold text-lg mb-4 text-center">Current Portfolio</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Expected Return:</span>
                        <span className="font-semibold">{projection.currentReturn.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Risk Level:</span>
                        <span className="font-semibold">{projection.currentRisk}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>5-Year Projection:</span>
                        <span className="font-semibold">₹{formatINR(projection.currentPortfolio[projection.currentPortfolio.length - 1])}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass rounded-xl p-5 border border-primary/30">
                    <h3 className="font-bold text-lg mb-4 text-center">Optimized Portfolio</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Expected Return:</span>
                        <span className="font-semibold text-primary">{projection.optimizedReturn.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Risk Level:</span>
                        <span className="font-semibold text-primary">{projection.optimizedRisk}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>5-Year Projection:</span>
                        <span className="font-semibold text-primary">₹{formatINR(projection.optimizedPortfolio[projection.optimizedPortfolio.length - 1])}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Personalized Beginner's Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                Personalized Beginner's Summary
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Simple explanation of your portfolio's health and improvement opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-6 glass rounded-xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Your Portfolio at a Glance</h3>
                    <p className="text-muted-foreground">
                      You currently have a well-diversified portfolio with a strong focus on equity investments. 
                      Your total portfolio value is ₹{formatINR(portfolioValue)}, with an overall gain of ₹{formatINR(portfolioGain)} ({portfolioGainPercent.toFixed(2)}%).
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass rounded-xl p-5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-emerald-400" />
                      What's Working Well
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                        <span>Strong performance in IT sector with 37.5% returns on TCS</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                        <span>Good diversification across 5 asset categories</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                        <span>Stable cash position providing liquidity</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="glass rounded-xl p-5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-400" />
                      Areas for Improvement
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                        <span>High concentration in IT sector (36%) creates vulnerability</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                        <span>Limited exposure to defensive sectors like Pharma and FMCG</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                        <span>Geographical diversification could be improved</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-6 p-5 glass rounded-xl bg-primary/5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ZapIcon className="h-4 w-4 text-primary" />
                      AI Recommendation
                    </h4>
                    <p className="text-sm">
                      Based on current market conditions and your risk profile, we recommend increasing your allocation to 
                      Pharma (8%) and FMCG (7%) sectors while reducing IT exposure from 36% to 25%. This adjustment would 
                      reduce portfolio volatility by approximately 12% while maintaining similar long-term returns. 
                      Consider adding stocks like Sun Pharma, Dr. Reddy's, HUL, and Nestle India to achieve this balance.
                    </p>
                  </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}