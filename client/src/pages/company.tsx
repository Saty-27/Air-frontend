import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowLeft, TrendingUp, TrendingDown, Activity, Zap, Cpu, Brain, Target, Shield, TrendingUp as TrendingUpIcon, DollarSign, Users, Calendar, AlertTriangle, Lightbulb, Clock, User, BarChart3, Send, MessageCircle } from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FloatingParticles } from "@/components/FloatingParticles";
import type { CompanySentiment } from "@shared/schema";
import { useState, useEffect } from "react";

export default function Company() {
  const [, params] = useRoute("/company/:name");
  const [, setLocation] = useLocation();
  const companyName = params?.name;
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [intelligencePacket, setIntelligencePacket] = useState<any>(null);
  const [isLoadingPacket, setIsLoadingPacket] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{role: string, content: string}>>([
    { role: 'assistant', content: 'Hello! I\'m your AI Company Guide. Ask me anything about this company, and I\'ll help you navigate and understand the data.' }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  // 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  const { data, isLoading } = useQuery<CompanySentiment>({
    queryKey: ["/api/company", companyName],
    queryFn: async () => {
      const response = await fetch(`/api/company/${companyName}`);
      if (!response.ok) {
        throw new Error("Company not found");
      }
      return response.json();
    },
    enabled: !!companyName,
  });

  // Typing animation effect for agent summary
  useEffect(() => {
    if (!data) return;
    
    const agentText = `Based on my analysis, ${data.name} is showing ${data.sentiment === "positive" ? "strong momentum" : data.sentiment === "negative" ? "concerning signals" : "stable patterns"} with a sentiment score of ${data.sentimentScore.toFixed(2)}. ${data.priceChange >= 0 ? `The stock has gained ${data.priceChangePercent.toFixed(2)}%, indicating positive market response.` : `The stock has declined ${Math.abs(data.priceChangePercent).toFixed(2)}%, suggesting some investor caution.`}`;
    
    let currentIndex = 0;
    setDisplayedText("");
    setIsTyping(true);
    
    const typingInterval = setInterval(() => {
      if (currentIndex < agentText.length) {
        setDisplayedText(agentText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 15);

    return () => clearInterval(typingInterval);
  }, [data]);

  // Fetch Company Intelligence Packet
  useEffect(() => {
    if (!data) return;
    
    const fetchIntelligencePacket = async () => {
      try {
        setIsLoadingPacket(true);
        const mockData = createMockCompanyData();
        if (!mockData) return;
        
        const response = await fetch('/api/intelligence/packet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(mockData),
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch intelligence packet');
        }
        
        const packetData = await response.json();
        setIntelligencePacket(packetData);
      } catch (error) {
        console.error('Error fetching intelligence packet:', error);
      } finally {
        setIsLoadingPacket(false);
      }
    };
    
    fetchIntelligencePacket();
  }, [data]);

  // Handle chat messages
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;
    
    // Add user message to chat
    const userMessage = { role: 'user', content: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput("");
    setIsChatLoading(true);
    
    try {
      // Generate AI response based on company data and user question
      const aiResponse = generateAIResponse(chatInput);
      
      // Add AI response to chat
      setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Generate AI response based on company data and user question
  const generateAIResponse = (question: string): string => {
    if (!data || !intelligencePacket) {
      return "I'm still loading company data. Please wait a moment and try again.";
    }
    
    const questionLower = question.toLowerCase();
    
    // Handle specific questions
    if (questionLower.includes('stable') || questionLower.includes('stability')) {
      return `Based on the Stability Profile, this company is rated as ${intelligencePacket.stability_rating}. This is determined by factors like price volatility, market cap, and financial consistency. The stock shows ${data.priceChange >= 0 ? 'positive' : 'negative'} momentum with a ${data.priceChangePercent?.toFixed(2)}% change.`;
    }
    
    if (questionLower.includes('summarize') || questionLower.includes('summary')) {
      return `Here's a quick 5-line summary:\n1. Financial trend: ${intelligencePacket.ai_deep_dive.substring(0, 50)}...\n2. Emotional trend: Market sentiment is ${data.sentiment}\n3. Risk level: Strength score ${intelligencePacket.strength_score}, Weakness score ${intelligencePacket.weakness_score}\n4. Opportunity: Opportunity score is ${intelligencePacket.opportunity_score}\n5. Recommendation: ${intelligencePacket.final_action_call}`;
    }
    
    if (questionLower.includes('check first') || questionLower.includes('start')) {
      return "I recommend checking the sections in this order: 1) Overview, 2) Financial Health, 3) Quarterly Results, 4) Risk Assessment, 5) Future Forecast. This will give you a comprehensive understanding of the company.";
    }
    
    if (questionLower.includes('rsi') || questionLower.includes('technical')) {
      return `RSI (Relative Strength Index) measures the speed and change of price movements. It ranges from 0-100, where below 30 is oversold (good buying opportunity) and above 70 is overbought (good selling opportunity). For this company, the RSI is ${intelligencePacket.technical_outlook.split('RSI at ')[1]?.split(' ')[0] || 'not available'}, indicating ${parseFloat(intelligencePacket.technical_outlook.split('RSI at ')[1]?.split(' ')[0]) > 70 ? 'overbought' : parseFloat(intelligencePacket.technical_outlook.split('RSI at ')[1]?.split(' ')[0]) < 30 ? 'oversold' : 'balanced'} conditions.`;
    }
    
    if (questionLower.includes('compare') || questionLower.includes('peer')) {
      const peerInfo = intelligencePacket.peer_comparison && intelligencePacket.peer_comparison.length > 0 
        ? intelligencePacket.peer_comparison.map((peer: any) => `${peer.name}: ${peer.performance}`).join(', ') 
        : 'no peer comparison data available';
      return `Based on peer comparison data, ${data.name} is performing relative to its competitors. Peer information: ${peerInfo}. This company's performance should be evaluated in the context of these industry benchmarks.`;
    }
    
    if (questionLower.includes('should i invest') || questionLower.includes('should i buy')) {
      return `Based on the Final Action Call: ${intelligencePacket.final_action_call}. This recommendation is derived from multiple factors including financial health (strength score: ${intelligencePacket.strength_score}), risk profile (weakness score: ${intelligencePacket.weakness_score}), opportunities (${intelligencePacket.opportunity_score}), and future outlook (confidence: ${intelligencePacket.future_prediction.long_term_confidence}%). For personalized advice, please consult with a financial advisor.`;
    }
    
    if (questionLower.includes('explain') && (questionLower.includes('eps') || questionLower.includes('earnings per share'))) {
      return "EPS (Earnings Per Share) measures the portion of a company's profit allocated to each outstanding share of common stock. It's calculated by dividing net income by the number of outstanding shares. A higher EPS generally indicates better profitability. It's a key metric investors use to assess corporate value and compare companies.";
    }
    
    if (questionLower.includes('explain') && (questionLower.includes('roe') || questionLower.includes('return on equity'))) {
      return "ROE (Return on Equity) measures a company's profitability relative to shareholders' equity. It's calculated by dividing net income by shareholders' equity. An ROE of 15% or higher is generally considered strong. This company's ROE is ${intelligencePacket.financials?.roe || 'not available'}, indicating ${parseFloat(intelligencePacket.financials?.roe) > 15 ? 'strong' : 'moderate'} profitability relative to shareholder investment.";
    }
    
    if (questionLower.includes('risk') || questionLower.includes('danger')) {
      return `Risk Assessment:
High Risk: ${intelligencePacket.risk_assessment.high_risk.join(', ')}
Medium Risk: ${intelligencePacket.risk_assessment.medium_risk.join(', ')}
Low Risk: ${intelligencePacket.risk_assessment.low_risk.join(', ')}

Overall risk profile is ${intelligencePacket.stability_rating.toLowerCase()}, with strength score ${intelligencePacket.strength_score} and weakness score ${intelligencePacket.weakness_score}.`;
    }
    
    if (questionLower.includes('valuation') || questionLower.includes('overvalued') || questionLower.includes('undervalued')) {
      return intelligencePacket.valuation_insights || "Valuation analysis is based on comparing the company's metrics to industry peers and historical averages. This helps determine if the stock price is fair, overvalued, or undervalued relative to its fundamentals.";
    }
    
    if (questionLower.includes('1 minute') || questionLower.includes('quick') || questionLower.includes('short')) {
      return intelligencePacket.ai_summary_1_minute || `This company behaves like a steady ship — ${data.priceChange >= 0 ? 'slow but extremely stable' : 'cautious but reliable'}.`;
    }
    
    if (questionLower.includes('expert') || questionLower.includes('detailed')) {
      return intelligencePacket.ai_deep_dive || "For a detailed expert analysis, please check the Company Intelligence Packet section which contains comprehensive financial, technical, and market analysis.";
    }
    
    if (questionLower.includes('beginner') || questionLower.includes('simple')) {
      return `For beginners: ${intelligencePacket.beginner_recommendation || 'This company offers a ' + intelligencePacket.stability_rating.toLowerCase() + ' investment profile. Approach this opportunity with a long-term perspective and only invest what you can afford to hold through market cycles.'}`;
    }
    
    // Default response
    return `I'm your AI Company Guide for ${data.name}. I can help you understand financial metrics, navigate the page, and provide insights. Try asking:\n• "Should I invest in this company?"\n• "Explain the RSI like I'm a beginner"\n• "Compare this to its peers"\n• "What should I check first?"\n• "Why is this stock stable?"\n• "Give me a 1-minute breakdown"`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
        <FloatingParticles />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 space-y-8">
          <div className="glass rounded-3xl p-8 animate-pulse">
            <div className="h-32 bg-white/10 rounded-2xl" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-3xl p-8 h-96 animate-pulse" />
            <div className="glass rounded-3xl p-8 h-96 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A] flex items-center justify-center">
        <FloatingParticles />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 glass-card rounded-3xl p-12 max-w-md text-center"
        >
          <div className="text-7xl mb-6">🔍</div>
          <h2 className="text-3xl font-bold mb-4 orbitron-font neon-text">Company Not Found</h2>
          <p className="text-muted-foreground mb-8">
            We couldn't find data for "{companyName}"
          </p>
          <Button 
            onClick={() => setLocation("/")} 
            data-testid="button-back-home"
            className="bg-primary hover:bg-primary/80 neon-glow"
          >
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  const chartData = data.trend.map((value, index) => ({
    day: `Day ${index + 1}`,
    price: value,
  }));

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "from-emerald-400 to-teal-400";
      case "negative": return "from-rose-400 to-red-400";
      default: return "from-amber-400 to-yellow-400";
    }
  };

  // Create mock company data for intelligence packet
  const createMockCompanyData = () => {
    if (!data) return null;
    
    return {
      company_name: data.name,
      symbol: data.name.substring(0, 4).toUpperCase(),
      sector: "Technology",
      industry: "Software Services",
      current_price: data.currentPrice.toString(),
      price_change: data.priceChange.toString(),
      market_cap: "$150B",
      overview: "Leading technology company with strong market presence",
      financials: {
        revenue: ["100B", "110B", "120B", "130B"],
        profit: ["15B", "18B", "20B", "22B"],
        margins: ["15%", "16%", "17%", "17%"],
        cashflow: ["12B", "14B", "16B", "18B"],
        roe: "25",
        roce: "30",
        de_ratio: "0.3"
      },
      quarterly_results: [
        { quarter: "Q1 2024", revenue: "30B", profit: "5B" },
        { quarter: "Q2 2024", revenue: "32B", profit: "5.5B" },
        { quarter: "Q3 2024", revenue: "34B", profit: "6B" },
        { quarter: "Q4 2024", revenue: "36B", profit: "6.5B" }
      ],
      technicals: {
        rsi: "65",
        macd: "Bullish",
        support: "$145",
        resistance: "$165",
        trend: "Bullish"
      },
      peer_comparison: [
        { name: "Competitor A", performance: "+12%" },
        { name: "Competitor B", performance: "+8%" },
        { name: "Competitor C", performance: "+15%" }
      ],
      shareholding_pattern: {
        promoter: "75",
        fis: "15",
        dis: "5",
        retail: "5"
      },
      risk_factors: [
        "High competition in the sector",
        "Regulatory changes",
        "Currency fluctuations"
      ],
      innovation: {
        rnd_spend: "$5B",
        patents: "1500",
        initiatives: "AI and Cloud Computing"
      },
      dividend_history: [
        { year: "2024", amount: "$2.50" },
        { year: "2023", amount: "$2.20" },
        { year: "2022", amount: "$2.00" }
      ],
      events_timeline: [
        { date: "2024-01-15", event: "Product Launch" },
        { date: "2024-03-20", event: "Strategic Partnership" },
        { date: "2024-05-10", event: "Quarterly Results" }
      ],
      news_sentiment: {
        positive: ["Strong quarterly results", "New product launch"],
        neutral: ["Market update", "Industry report"],
        negative: ["Competition concerns"]
      },
      prediction_data: {
        short_term_factors: ["Positive earnings outlook", "Strong demand"],
        long_term_factors: ["AI growth potential", "Market expansion"]
      }
    };
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="text-center text-white text-2xl font-bold">
          Company Page Loaded Successfully
        </div>
      </div>
    </div>
  );
}
