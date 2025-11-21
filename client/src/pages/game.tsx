import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  AlertTriangle, 
  DollarSign, 
  BarChart3, 
  Activity, 
  Globe, 
  Target, 
  Brain, 
  Sparkles,
  Sparkle,
  Flame,
  Snowflake,
  Wind,
  Eye,
  EyeOff,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Types
interface Stock {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  history: number[];
}

interface NewsItem {
  id: string;
  headline: string;
  impact: "positive" | "negative" | "neutral";
  timestamp: number;
}

interface EmotionalEvent {
  id: string;
  type: "fear" | "greed" | "fomo" | "panic" | "overconfidence" | "confusion";
  title: string;
  description: string;
  options: string[];
}

interface Portfolio {
  cash: number;
  stocks: { [key: string]: number }; // symbol: quantity
  history: { time: number; value: number }[];
}

interface GameResult {
  finalValue: number;
  initialValue: number;
  profitLoss: number;
  profitLossPercent: number;
  emotionalScore: number;
  decisionScore: number;
  personalityType: string;
  personalityDescription: string;
  aiAdvice: string;
}

// Mock data generators
const generateStocks = (): Stock[] => [
  { id: "tcs", name: "Tata Consultancy Services", symbol: "TCS", price: 3850.50, change: 45.20, changePercent: 1.19, volume: 1250000, history: [3800, 3810, 3805, 3820, 3835, 3840, 3830, 3845, 3850, 3850.50] },
  { id: "reliance", name: "Reliance Industries", symbol: "RELIANCE", price: 2850.75, change: -12.30, changePercent: -0.43, volume: 980000, history: [2860, 2855, 2865, 2870, 2862, 2858, 2855, 2852, 2851, 2850.75] },
  { id: "hdfc", name: "HDFC Bank", symbol: "HDFCBANK", price: 1720.25, change: 8.50, changePercent: 0.50, volume: 2100000, history: [1710, 1712, 1715, 1718, 1719, 1720, 1721, 1720.5, 1720.2, 1720.25] },
  { id: "infosys", name: "Infosys", symbol: "INFY", price: 1540.80, change: -5.20, changePercent: -0.34, volume: 875000, history: [1545, 1542, 1543, 1541, 1540, 1539, 1540, 1540.5, 1540.7, 1540.80] },
  { id: "icici", name: "ICICI Bank", symbol: "ICICIBANK", price: 1020.60, change: 15.40, changePercent: 1.53, volume: 3200000, history: [1005, 1008, 1010, 1012, 1015, 1018, 1019, 1020, 1020.3, 1020.60] },
  { id: "tatamotors", name: "Tata Motors", symbol: "TATAMOTORS", price: 780.90, change: -8.10, changePercent: -1.03, volume: 1560000, history: [790, 788, 785, 783, 782, 781, 780, 779, 780, 780.90] }
];

const generateNews = (): NewsItem[] => [
  { id: "1", headline: "RBI says inflation remains a concern", impact: "negative", timestamp: Date.now() - 30000 },
  { id: "2", headline: "Global markets open weak", impact: "negative", timestamp: Date.now() - 25000 },
  { id: "3", headline: "Tech stocks surge on AI partnership news", impact: "positive", timestamp: Date.now() - 20000 },
  { id: "4", headline: "Oil prices rise 3% today", impact: "negative", timestamp: Date.now() - 15000 },
  { id: "5", headline: "Government announces new infrastructure spending", impact: "positive", timestamp: Date.now() - 10000 },
  { id: "6", headline: "Central bank hints at rate cut", impact: "positive", timestamp: Date.now() - 5000 }
];

const generateEmotionalEvents = (): EmotionalEvent[] => [
  {
    id: "1",
    type: "fear",
    title: "Market Dip Alert",
    description: "Market suddenly dips -1.8% in 5 minutes. Fear rising.",
    options: ["Buy now", "Sell 20%", "Hold", "Move to Gold", "Hedge", "Diversify"]
  },
  {
    id: "2",
    type: "greed",
    title: "Tech Rally",
    description: "Tech stocks jump 3% on breakthrough news. Temptation to chase.",
    options: ["Buy more", "Take profit", "Hold", "Ignore", "Book Profit", "Switch Sectors"]
  },
  {
    id: "3",
    type: "fomo",
    title: "Sector Rotation",
    description: "Banking stocks rally while you hold tech. FOMO pressure.",
    options: ["Switch sectors", "Stay put", "Average down", "Book partial profit", "Diversify", "Hedge"]
  },
  {
    id: "4",
    type: "panic",
    title: "Bad News Flash",
    description: "Unexpected negative news about a major holding. Panic selling temptation.",
    options: ["Sell everything", "Sell 50%", "Hold", "Buy more", "Hedge", "Wait and watch"]
  },
  {
    id: "5",
    type: "overconfidence",
    title: "Early Profit",
    description: "You're up 5% on a position. Overconfidence temptation.",
    options: ["Add more", "Take partial profit", "Hold", "Exit completely", "Book Profit", "Diversify"]
  },
  {
    id: "6",
    type: "confusion",
    title: "Mixed Signals",
    description: "Technical indicators conflict. Confusion about next move.",
    options: ["Wait and watch", "Average down", "Cut losses", "Seek advice", "Hold", "Hedge"]
  }
];

const initialPortfolio = (): Portfolio => ({
  cash: 100000,
  stocks: {},
  history: [{ time: 0, value: 100000 }]
});

// AI Decision Engine
const getAIReaction = (eventType: string, action: string): { score: number; message: string } => {
  const reactions: Record<string, Record<string, { score: number; message: string }>> = {
    fear: {
      "Buy now": { score: 5, message: "Brave move! Buying during dips can be profitable." },
      "Sell 20%": { score: -3, message: "Selling a small portion shows caution, but don't miss the recovery." },
      "Hold": { score: 10, message: "Great decision! Staying calm during volatility is key." },
      "Move to Gold": { score: 2, message: "Hedging with gold is smart, but don't abandon your positions." },
      "Hedge": { score: 6, message: "Smart risk management! Hedging protects your portfolio." },
      "Diversify": { score: 4, message: "Good strategy! Diversification reduces risk." }
    },
    greed: {
      "Buy more": { score: -5, message: "Chasing hype is risky. Consider taking some profit." },
      "Take profit": { score: 10, message: "Excellent! Locking in gains protects your portfolio." },
      "Hold": { score: 3, message: "Holding during rallies can work, but be cautious." },
      "Ignore": { score: 7, message: "Not getting caught up in hype is wise." },
      "Book Profit": { score: 9, message: "Smart move! Taking profits locks in gains." },
      "Switch Sectors": { score: 1, message: "Sector rotation can be beneficial, but timing is key." }
    },
    fomo: {
      "Switch sectors": { score: -2, message: "Chasing performance often leads to buying high and selling low." },
      "Stay put": { score: 8, message: "Sticking to your plan despite FOMO is commendable." },
      "Average down": { score: -4, message: "Adding to a losing position increases risk." },
      "Book partial profit": { score: 5, message: "Taking some profit while staying invested is balanced." },
      "Diversify": { score: 6, message: "Wise choice! Diversification helps manage FOMO pressure." },
      "Hedge": { score: 7, message: "Good risk management! Hedging protects against sector rotation risks." }
    },
    panic: {
      "Sell everything": { score: -10, message: "Panic selling usually leads to regret. Markets often recover." },
      "Sell 50%": { score: -5, message: "Selling half reduces risk but may miss the recovery." },
      "Hold": { score: 10, message: "Outstanding! Staying calm during panic shows emotional strength." },
      "Buy more": { score: 7, message: "Contrarian buying during panic can be profitable, but risky." },
      "Hedge": { score: 8, message: "Smart move! Hedging protects while maintaining positions." },
      "Wait and watch": { score: 6, message: "Patience is key during panic. Waiting for clarity is wise." }
    },
    overconfidence: {
      "Add more": { score: -3, message: "Adding to a winning position increases risk. Consider taking profit." },
      "Take partial profit": { score: 10, message: "Perfect! Taking some profit locks in gains while staying invested." },
      "Hold": { score: 5, message: "Holding can work, but don't get overconfident." },
      "Exit completely": { score: 8, message: "Taking all profit eliminates risk. Conservative but safe." },
      "Book Profit": { score: 9, message: "Excellent decision! Locking in gains prevents overconfidence losses." },
      "Diversify": { score: 7, message: "Smart strategy! Diversification prevents overconcentration risks." }
    },
    confusion: {
      "Wait and watch": { score: 7, message: "Waiting for clarity during confusion is prudent." },
      "Average down": { score: -5, message: "Averaging down increases your risk exposure." },
      "Cut losses": { score: 3, message: "Cutting losses prevents bigger losses but may miss recovery." },
      "Seek advice": { score: 5, message: "Seeking advice during confusion shows wisdom." },
      "Hold": { score: 4, message: "Holding during confusion can work if your fundamentals are strong." },
      "Hedge": { score: 6, message: "Smart risk management! Hedging provides protection during uncertain times." }
    }
  };

  return reactions[eventType]?.[action] || { score: 0, message: "Interesting choice. Let's see how it plays out." };
};

const getPersonalityType = (emotionalScore: number, decisionScore: number): { type: string; description: string } => {
  if (emotionalScore > 70 && decisionScore > 70) {
    return {
      type: "Balanced Thinker",
      description: "You choose logic over emotion. Excellent investor profile."
    };
  } else if (emotionalScore > 70) {
    return {
      type: "Calm Investor",
      description: "You stay stable during volatility. Great emotional control."
    };
  } else if (decisionScore > 70) {
    return {
      type: "Strategic Analyst",
      description: "You make smart decisions. Keep building emotional resilience."
    };
  } else if (emotionalScore < 30) {
    return {
      type: "Emotional Investor",
      description: "You react quickly to market moves. Work on patience."
    };
  } else if (decisionScore < 30) {
    return {
      type: "Impulsive Trader",
      description: "You make quick decisions. Focus on research and planning."
    };
  } else {
    return {
      type: "Learning Investor",
      description: "You're developing good habits. Keep practicing emotional discipline."
    };
  }
};

const getAIAdvice = (emotionalScore: number, decisionScore: number): string => {
  if (emotionalScore > 70 && decisionScore > 70) {
    return "Your biggest strength is balance between emotion and logic. Keep refining your strategy.";
  } else if (emotionalScore > 70) {
    return "Your emotional control is excellent, but work on decision-making skills.";
  } else if (decisionScore > 70) {
    return "Your decisions are smart, but improve emotional resilience during volatility.";
  } else if (emotionalScore < 30) {
    return "You let emotions drive decisions. Try thinking long-term and avoid impulsive moves.";
  } else {
    return "Focus on developing a consistent strategy and emotional discipline.";
  }
};

// Utility functions
const formatCurrency = (value: number): string => {
  return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const calculatePortfolioValue = (portfolio: Portfolio, stocks: Stock[]): number => {
  let value = portfolio.cash;
  stocks.forEach(stock => {
    const quantity = portfolio.stocks[stock.symbol] || 0;
    value += quantity * stock.price;
  });
  return value;
};

export default function Game() {
  const [, setLocation] = useLocation();
  const [gameMode, setGameMode] = useState<"landing" | "playing" | "results">("landing");
  const [mode, setMode] = useState<"normal" | "crash" | "bull" | "budget" | "tournament">("normal");
  const [timeLeft, setTimeLeft] = useState(60);
  const [reactionSpeed, setReactionSpeed] = useState(0);
  const [stabilityIndex, setStabilityIndex] = useState(50);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [coins, setCoins] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [emotionalEvents, setEmotionalEvents] = useState<EmotionalEvent[]>([]);
  const [currentEvent, setCurrentEvent] = useState<EmotionalEvent | null>(null);
  const [portfolio, setPortfolio] = useState<Portfolio>(initialPortfolio());
  const [emotionalScore, setEmotionalScore] = useState(50);
  const [decisionScore, setDecisionScore] = useState(50);
  const [aiMessage, setAiMessage] = useState("");
  const [showAIResponse, setShowAIResponse] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const newsIndexRef = useRef(0);
  const eventIndexRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Trading functions
  const handleBuyStock = (symbol: string, quantity: number) => {
    setStocks(prevStocks => {
      const stock = prevStocks.find(s => s.symbol === symbol);
      if (!stock) return prevStocks;
      
      const cost = stock.price * quantity;
      if (portfolio.cash >= cost) {
        setPortfolio(prev => ({
          ...prev,
          cash: prev.cash - cost,
          stocks: {
            ...prev.stocks,
            [symbol]: (prev.stocks[symbol] || 0) + quantity
          }
        }));
      }
      return prevStocks;
    });
  };

  const handleSellStock = (symbol: string, quantity: number) => {
    setStocks(prevStocks => {
      const stock = prevStocks.find(s => s.symbol === symbol);
      if (!stock) return prevStocks;
      
      const ownedQuantity = portfolio.stocks[symbol] || 0;
      if (ownedQuantity >= quantity) {
        const revenue = stock.price * quantity;
        setPortfolio(prev => ({
          ...prev,
          cash: prev.cash + revenue,
          stocks: {
            ...prev.stocks,
            [symbol]: ownedQuantity - quantity
          }
        }));
      }
      return prevStocks;
    });
  };

  // Initialize game data
  useEffect(() => {
    if (gameMode === "playing") {
      setStocks(generateStocks());
      setNews(generateNews());
      setEmotionalEvents(generateEmotionalEvents());
      
      // Set initial time based on mode
      if (mode === "crash") setTimeLeft(45);
      else if (mode === "budget") setTimeLeft(90);
      else setTimeLeft(60);
    }
  }, [gameMode, mode]);

  // Game timer
  useEffect(() => {
    if (gameMode === "playing" && timeLeft > 0 && !isPaused) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
        
        // Update stock prices
        setStocks(prevStocks => {
          return prevStocks.map(stock => {
            // Random price movement
            const changePercent = (Math.random() - 0.5) * 2; // -1% to +1%
            const change = stock.price * (changePercent / 100);
            const newPrice = stock.price + change;
            
            // Update history (keep last 10 points)
            const newHistory = [...stock.history.slice(1), newPrice];
            
            return {
              ...stock,
              price: parseFloat(newPrice.toFixed(2)),
              change: parseFloat(change.toFixed(2)),
              changePercent: parseFloat(changePercent.toFixed(2)),
              history: newHistory
            };
          });
        });
        
        // Rotate news every 5 seconds
        if (timeLeft % 5 === 0) {
          newsIndexRef.current = (newsIndexRef.current + 1) % news.length;
        }
        
        // Trigger emotional events every 10-15 seconds
        if (timeLeft % 12 === 0 && emotionalEvents.length > 0) {
          eventIndexRef.current = (eventIndexRef.current + 1) % emotionalEvents.length;
          setCurrentEvent(emotionalEvents[eventIndexRef.current]);
          setShowAIResponse(false);
        }
      }, 1000);
    } else if (timeLeft === 0 && gameMode === "playing") {
      // Game ended
      endGame();
    }
    
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [gameMode, timeLeft, isPaused, news.length, emotionalEvents.length]);

  const startGame = () => {
    setGameMode("playing");
    setPortfolio(initialPortfolio());
    setEmotionalScore(50);
    setDecisionScore(50);
    setReactionSpeed(0);
    setStabilityIndex(50);
    setAchievements([]);
    setCoins(0);
    setCurrentEvent(null);
    setAiMessage("");
    setShowAIResponse(false);
    setIsPaused(false);
  };

  const endGame = () => {
    setGameMode("results");
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  const resetGame = () => {
    setGameMode("landing");
    setTimeLeft(60);
    setPortfolio(initialPortfolio());
    setEmotionalScore(50);
    setDecisionScore(50);
    setCurrentEvent(null);
    setAiMessage("");
    setShowAIResponse(false);
    setIsPaused(false);
    newsIndexRef.current = 0;
    eventIndexRef.current = 0;
  };

  const handleAction = (action: string) => {
    if (!currentEvent) return;
    
    const reaction = getAIReaction(currentEvent.type, action);
    setAiMessage(reaction.message);
    setShowAIResponse(true);
    
    // Update scores
    setEmotionalScore(prev => Math.max(0, Math.min(100, prev + reaction.score)));
    setDecisionScore(prev => Math.max(0, Math.min(100, prev + (reaction.score > 0 ? 2 : -1))));
    
    // Hide AI response after 3 seconds
    setTimeout(() => {
      setShowAIResponse(false);
      setCurrentEvent(null);
    }, 3000);
  };

  const getEmotionColor = (type: string) => {
    switch (type) {
      case "fear": return "text-blue-400";
      case "greed": return "text-yellow-400";
      case "fomo": return "text-purple-400";
      case "panic": return "text-red-400";
      case "overconfidence": return "text-orange-400";
      case "confusion": return "text-gray-400";
      default: return "text-white";
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "normal": return "from-blue-500 to-purple-500";
      case "crash": return "from-red-500 to-orange-500";
      case "bull": return "from-green-500 to-teal-500";
      case "budget": return "from-yellow-500 to-orange-500";
      case "tournament": return "from-purple-500 to-pink-500";
      default: return "from-blue-500 to-purple-500";
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "normal": return <Activity className="h-6 w-6" />;
      case "crash": return <Flame className="h-6 w-6" />;
      case "bull": return <TrendingUp className="h-6 w-6" />;
      case "budget": return <Target className="h-6 w-6" />;
      default: return <Activity className="h-6 w-6" />;
    }
  };

  // Calculate current portfolio value
  const currentPortfolioValue = calculatePortfolioValue(portfolio, stocks);
  const profitLoss = currentPortfolioValue - 100000;
  const profitLossPercent = (profitLoss / 100000) * 100;

  // Update portfolio history for charting (every 5 seconds)
  useEffect(() => {
    if (gameMode === "playing" && timeLeft % 5 === 0) {
      setPortfolio(prev => ({
        ...prev,
        history: [...prev.history.slice(-20), { time: 60 - timeLeft, value: currentPortfolioValue }]
      }));
    }
  }, [timeLeft, gameMode, currentPortfolioValue]);

  // Game results
  if (gameMode === "results") {
    // Calculate additional metrics
    const reactionSpeed = Math.max(0, Math.min(100, 100 - (timeLeft / 60) * 50)); // Speed based on time left
    const stabilityIndex = Math.max(0, Math.min(100, (emotionalScore + decisionScore) / 2));
    
    // Determine achievements
    const achievements = [];
    if (emotionalScore > 80) achievements.push("Emotional Master");
    if (decisionScore > 80) achievements.push("Strategic Genius");
    if (profitLoss > 5000) achievements.push("Profit King");
    if (reactionSpeed > 80) achievements.push("Lightning Fast");
    if (stabilityIndex > 80) achievements.push("Stable Investor");
    
    // Calculate coins earned
    const coinsEarned = Math.floor(Math.abs(profitLoss) / 1000) + achievements.length * 5;
    
    const personality = getPersonalityType(emotionalScore, decisionScore);
    const aiAdvice = getAIAdvice(emotionalScore, decisionScore);
    const result: GameResult = {
      finalValue: currentPortfolioValue,
      initialValue: 100000,
      profitLoss,
      profitLossPercent,
      emotionalScore,
      decisionScore,
      personalityType: personality.type,
      personalityDescription: personality.description,
      aiAdvice
    };

    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")}
              className="glass px-6 hover-elevate"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-2xl sm:text-3xl font-bold orbitron-font neon-text">AIR Market Simulator</h1>
            <div></div> {/* Spacer */}
          </div>

          {/* Results Screen */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-bold mb-4 orbitron-font neon-text">SIMULATION COMPLETE</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your emotional intelligence and decision-making skills have been analyzed
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Portfolio Results */}
            <div className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Portfolio Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Final Portfolio Value</p>
                      <motion.p 
                        className="text-5xl font-bold font-mono neon-text"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1, type: "spring" }}
                      >
                        {formatCurrency(currentPortfolioValue)}
                      </motion.p>
                    </div>
                    
                    <div className="flex justify-center">
                      <div className={`flex items-center gap-2 text-2xl font-semibold ${profitLoss >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {profitLoss >= 0 ? <TrendingUp className="h-6 w-6" /> : <TrendingDown className="h-6 w-6" />}
                        <span>{profitLoss >= 0 ? "+" : ""}{formatCurrency(profitLoss)} ({profitLossPercent.toFixed(2)}%)</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass rounded-xl p-4">
                        <p className="text-sm text-muted-foreground mb-1">Cash</p>
                        <p className="text-xl font-bold">{formatCurrency(portfolio.cash)}</p>
                      </div>
                      <div className="glass rounded-xl p-4">
                        <p className="text-sm text-muted-foreground mb-1">Stocks Value</p>
                        <p className="text-xl font-bold">{formatCurrency(currentPortfolioValue - portfolio.cash)}</p>
                      </div>
                    </div>
                    
                    {/* Additional Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass rounded-xl p-4">
                        <p className="text-sm text-muted-foreground mb-1">Reaction Speed</p>
                        <p className="text-xl font-bold">{reactionSpeed.toFixed(1)}/100</p>
                      </div>
                      <div className="glass rounded-xl p-4">
                        <p className="text-sm text-muted-foreground mb-1">Stability Index</p>
                        <p className="text-xl font-bold">{stabilityIndex.toFixed(1)}/100</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emotional Scores */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Emotional Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span>Emotional Control</span>
                        <span className="font-bold">{emotionalScore}/100</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <motion.div 
                          className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${emotionalScore}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-2">
                        <span>Decision Quality</span>
                        <span className="font-bold">{decisionScore}/100</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <motion.div 
                          className="h-3 rounded-full bg-gradient-to-r from-green-500 to-teal-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${decisionScore}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Personality & Advice */}
            <div className="space-y-6">
              {/* Personality Type */}
              <Card className="glass-card border-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Investor Personality
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="relative inline-block mb-6">
                      <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-75"></div>
                      <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <Zap className="h-12 w-12 text-primary" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{result.personalityType}</h3>
                    <p className="text-muted-foreground mb-6">{result.personalityDescription}</p>
                    
                    <div className="flex flex-wrap justify-center gap-2">
                      <Badge variant="outline" className="text-sm">
                        Emotional Score: {emotionalScore}/100
                      </Badge>
                      <Badge variant="outline" className="text-sm">
                        Decision Score: {decisionScore}/100
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Advice */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    AI Advisor Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="glass rounded-xl p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">A.I.R. Advisor</h4>
                        <p className="text-sm text-muted-foreground">Your personalized investment insights</p>
                      </div>
                    </div>
                    
                    <p className="text-lg leading-relaxed">
                      {result.aiAdvice}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {achievements.length > 0 ? (
                      achievements.map((achievement, index) => (
                        <Badge key={index} variant="default" className="text-sm">
                          {achievement}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-sm">Complete more sessions to earn achievements</p>
                    )}
                  </div>
                </CardContent>
              </Card>
              
              {/* Coins Earned */}
              <Card className="glass-card border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-yellow-500" />
                    Rewards
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Coins Earned</p>
                      <p className="text-2xl font-bold text-yellow-500">+{coinsEarned}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-yellow-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={resetGame}
                  className="flex-1 neon-glow"
                  size="lg"
                >
                  <RotateCcw className="h-5 w-5 mr-2" />
                  Play Again
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setLocation("/")}
                  className="flex-1"
                  size="lg"
                >
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Game Landing Screen
  if (gameMode === "landing") {
    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")}
              className="glass px-6 hover-elevate"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-3xl font-bold orbitron-font neon-text">AIR Market Simulator</h1>
            <div></div> {/* Spacer */}
          </div>

          {/* Hero Section */}
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 orbitron-font neon-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              EXPERIENCE THE MARKET IN REAL TIME
            </motion.h2>
            
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Welcome to the AIR Market Simulator.
              In this game, one trading day is compressed into 60 seconds.
              Stock prices move live. Emotions shift. News arrives unexpectedly.
              Your decisions shape your final portfolio value.
            </motion.p>
          </div>

          {/* Game Modes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {[
              { id: "normal", name: "Market Day", description: "Experience a typical market day with intraday ups and downs.", icon: <Activity className="h-8 w-8" />, duration: "60 seconds" },
              { id: "crash", name: "Crash Mode", description: "High volatility, panic selling, emotional decision pressure.", icon: <Flame className="h-8 w-8" />, duration: "45 seconds" },
              { id: "bull", name: "Bull Run", description: "Rising markets, hype-driven decisions, greed temptation.", icon: <TrendingUp className="h-8 w-8" />, duration: "60 seconds" },
              { id: "budget", name: "Budget Day Extreme", description: "Extremely high volatility with heavy news flow.", icon: <Target className="h-8 w-8" />, duration: "90 seconds" },
              { id: "tournament", name: "AIR Tournament", description: "Compete against other players in real-time.", icon: <Zap className="h-8 w-8" />, duration: "60 seconds" }
            ].map((gameMode, index) => (
              <motion.div
                key={gameMode.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`glass-card rounded-2xl p-6 cursor-pointer hover-elevate transition-all ${mode === gameMode.id ? "ring-2 ring-primary" : ""}`}
                onClick={() => setMode(gameMode.id as any)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getModeColor(gameMode.id)} flex items-center justify-center mb-4`}>
                    {gameMode.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{gameMode.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{gameMode.description}</p>
                  <Badge variant="secondary">{gameMode.duration}</Badge>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Start Button */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Button 
                onClick={startGame}
                className="text-xl px-12 py-6 bg-gradient-to-r from-primary to-secondary hover:opacity-90 neon-glow"
                size="lg"
              >
                <Play className="h-6 w-6 mr-2" />
                START SIMULATION
              </Button>
            </motion.div>
            
            <p className="text-muted-foreground mt-4">
              Selected Mode: <span className="font-semibold capitalize">{mode}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Game Simulation Screen
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A] overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="glass border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setIsPaused(!isPaused)}
                className="hover-elevate"
              >
                {isPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={resetGame}
                className="hover-elevate"
              >
                <RotateCcw className="h-5 w-5" />
              </Button>
              
              {/* Mobile Hamburger Menu Button */}
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden hover-elevate"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
            
            <div className="text-center hidden md:block">
              <h1 className="text-2xl font-bold orbitron-font neon-text">AIR MARKET SIMULATOR</h1>
              <p className="text-sm text-muted-foreground">Mode: <span className="capitalize">{mode}</span></p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-muted-foreground">Time Left</p>
                <p className="text-2xl font-bold font-mono">{timeLeft}s</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground hidden sm:block">Portfolio</p>
                <p className={`text-xl font-bold font-mono ${profitLoss >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {formatCurrency(currentPortfolioValue)}
                </p>
              </div>
            </div>
          </div>
          
          {/* Mobile Navigation Menu - Shown when hamburger is clicked */}
          {isMenuOpen && (
            <motion.nav 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 py-4 mt-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold orbitron-font neon-text">AIR MARKET SIMULATOR</h2>
                  <Badge variant="secondary" className="text-xs">{mode}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Time Left</p>
                    <p className="text-lg font-bold font-mono">{timeLeft}s</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Portfolio</p>
                    <p className={`text-lg font-bold font-mono ${profitLoss >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      {formatCurrency(currentPortfolioValue)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.nav>
          )}
        </div>

        {/* Main Game Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Live Market Panel */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Live Market Panel
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">NIFTY 50</h3>
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                    </div>
                    <p className="text-2xl font-bold">22,456.78</p>
                    <p className="text-sm text-emerald-400">+0.42%</p>
                    <div className="h-16 mt-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={[{ value: 22400 }, { value: 22410 }, { value: 22405 }, { value: 22420 }, { value: 22430 }, { value: 22435 }, { value: 22440 }, { value: 22445 }, { value: 22450 }, { value: 22456.78 }]}>
                          <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">BANK NIFTY</h3>
                      <TrendingDown className="h-4 w-4 text-rose-400" />
                    </div>
                    <p className="text-2xl font-bold">48,721.35</p>
                    <p className="text-sm text-rose-400">-0.28%</p>
                    <div className="h-16 mt-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={[{ value: 48800 }, { value: 48790 }, { value: 48780 }, { value: 48770 }, { value: 48760 }, { value: 48750 }, { value: 48740 }, { value: 48730 }, { value: 48725 }, { value: 48721.35 }]}>
                          <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">VIX</h3>
                      <Activity className="h-4 w-4 text-yellow-400" />
                    </div>
                    <p className="text-2xl font-bold">18.42</p>
                    <p className="text-sm text-yellow-400">+2.15%</p>
                    <div className="w-full bg-muted rounded-full h-2 mt-3">
                      <div className="h-2 rounded-full bg-gradient-to-r from-green-500 to-yellow-500" style={{ width: "65%" }}></div>
                    </div>
                  </div>
                  
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Sentiment</h3>
                      <Brain className="h-4 w-4 text-purple-400" />
                    </div>
                    <p className="text-2xl font-bold">Neutral</p>
                    <p className="text-sm text-purple-400">Mixed Signals</p>
                    <div className="flex items-center gap-1 mt-2">
                      <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                      <div className="w-3 h-3 rounded-full bg-purple-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stock Movement Grid */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Stock Movement Grid
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {stocks.map((stock) => (
                    <motion.div
                      key={stock.id}
                      className="glass rounded-xl p-4"
                      whileHover={{ y: -5 }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-sm">{stock.symbol}</h3>
                          <p className="text-xs text-muted-foreground truncate">{stock.name}</p>
                        </div>
                        <div className={`text-right ${stock.change >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                          {stock.change >= 0 ? <TrendingUp className="h-3 w-3 inline" /> : <TrendingDown className="h-3 w-3 inline" />}
                          <p className="text-xs font-semibold">{stock.changePercent >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%</p>
                        </div>
                      </div>
                      
                      <p className="text-lg font-bold mb-2">{formatCurrency(stock.price)}</p>
                      
                      <div className="h-12">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={stock.history.map((price, i) => ({ time: i, price }))}>
                            <Line 
                              type="monotone" 
                              dataKey="price" 
                              stroke={stock.change >= 0 ? "#10b981" : "#ef4444"} 
                              strokeWidth={2} 
                              dot={false} 
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">Vol: {(stock.volume / 1000000).toFixed(1)}M</span>
                        <div className="w-8 h-1 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${Math.min(100, (stock.volume / 5000000) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      {/* Trading Buttons */}
                      <div className="flex gap-2 mt-3">
                        <Button 
                          size="sm" 
                          className="flex-1 text-xs py-1 h-8"
                          onClick={() => handleBuyStock(stock.symbol, 1)}
                        >
                          Buy
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1 text-xs py-1 h-8"
                          onClick={() => handleSellStock(stock.symbol, 1)}
                        >
                          Sell
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Live News Ticker */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Live News Ticker
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 overflow-hidden">
                  <div className="animate-marquee space-y-4 py-2">
                    {[...news, ...news].map((item, index) => (
                      <motion.div
                        key={`${item.id}-${index}`}
                        className="glass rounded-lg p-3 flex items-start gap-3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                          item.impact === "positive" ? "bg-emerald-400" : 
                          item.impact === "negative" ? "bg-rose-400" : "bg-yellow-400"
                        }`}></div>
                        <p className="text-sm">{item.headline}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Action Board */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  AI Action Board
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex flex-col">
                  {currentEvent ? (
                    <div className="flex-1 flex flex-col">
                      <div className={`mb-4 p-4 rounded-xl ${getEmotionColor(currentEvent.type)}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="h-5 w-5" />
                          <h3 className="font-bold text-lg">{currentEvent.title}</h3>
                        </div>
                        <p className="text-sm">{currentEvent.description}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mt-auto">
                        {currentEvent.options.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            onClick={() => handleAction(option)}
                            className="text-xs h-auto py-2"
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ) : showAIResponse ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                      <p className="text-lg">{aiMessage}</p>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                        <Brain className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Waiting for Market Events</h3>
                      <p className="text-muted-foreground">Emotional events will appear here as the market moves</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Portfolio Summary */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Portfolio Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Cash</span>
                    <span className="font-bold">{formatCurrency(portfolio.cash)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Stocks Value</span>
                    <span className="font-bold">{formatCurrency(currentPortfolioValue - portfolio.cash)}</span>
                  </div>
                  
                  <div className="border-t border-border pt-2">
                    <div className="flex justify-between">
                      <span className="font-bold">Total Value</span>
                      <span className={`font-bold text-lg ${profitLoss >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {formatCurrency(currentPortfolioValue)}
                      </span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span>Profit/Loss</span>
                      <span className={`font-semibold ${profitLoss >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {profitLoss >= 0 ? "+" : ""}{formatCurrency(profitLoss)} ({profitLossPercent.toFixed(2)}%)
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Emotional Score</p>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" 
                          style={{ width: `${emotionalScore}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-center mt-1">{emotionalScore}/100</p>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Decision Score</p>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500" 
                          style={{ width: `${decisionScore}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-center mt-1">{decisionScore}/100</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}