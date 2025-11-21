import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, TrendingUp, TrendingDown, Zap, Activity, Globe, DollarSign, BarChart3, Flame, AlertCircle, ArrowUpRight, ArrowDownRight, Target, Cpu, IndianRupee } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EnhancedMarketOverview } from "@shared/schema";
import { FloatingParticles } from "@/components/FloatingParticles";
import { useEffect, useRef, useState } from "react";

export default function Market() {
  const [, setLocation] = useLocation();
  const [selectedTimeframe, setSelectedTimeframe] = useState<"1D" | "1W" | "1M" | "3M" | "6M" | "1Y" | "5Y">("1M");

  const { data: market, isLoading } = useQuery<EnhancedMarketOverview>({
    queryKey: ["/api/market/enhanced"],
  });

  if (isLoading || !market) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Zap className="h-12 w-12 text-primary" />
        </motion.div>
      </div>
    );
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case "positive":
      case "very positive":
        return "text-emerald-400";
      case "negative":
        return "text-rose-400";
      default:
        return "text-violet-400";
    }
  };

  const sentimentPercentage = market.sentimentScore * 100;

  // Dynamic emotion emojis based on market performance
  const getMarketEmoji = (changePercent: number) => {
    if (changePercent >= 2.0) return "🚀"; // Rocket for strong gains
    if (changePercent >= 1.0) return "💪"; // Strong/muscular for good gains
    if (changePercent >= 0.5) return "😄"; // Very happy for moderate gains
    if (changePercent >= 0.0) return "😊"; // Happy for small gains
    if (changePercent >= -0.5) return "😐"; // Neutral for small losses
    if (changePercent >= -1.0) return "😰"; // Anxious for moderate losses
    if (changePercent >= -2.0) return "😢"; // Sad for significant losses
    return "💀"; // Skull for heavy losses
  };

  const getVixEmoji = (status: string) => {
    switch (status) {
      case "low": return "😌"; // Calm/relaxed
      case "moderate": return "🤔"; // Thoughtful
      case "elevated": return "😬"; // Nervous
      case "high": return "😱"; // Shocked/fearful
      default: return "😐";
    }
  };

  return (
    <div className="min-h-screen relative">
      <FloatingParticles />
      
      <header className="sticky top-0 z-40 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            data-testid="button-back"
            className="hover-elevate"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Back</span>
          </Button>
          <div className="flex items-center gap-3">
            <BarChart3 className="h-6 w-6 text-secondary" />
            <h1 className="text-xl sm:text-2xl font-bold text-gradient-violet">India Market Intelligence</h1>
          </div>
        </div>
      </header>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 sm:space-y-12">
        {/* India Market Heat Indicators */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl opacity-20 blur-2xl" />
          <div className="relative glass-card rounded-3xl p-6 sm:p-12">
            <div className="text-center mb-8">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl sm:text-3xl font-bold mb-2 flex items-center justify-center gap-2"
              >
                <Flame className="h-6 w-6 sm:h-8 sm:w-8 text-orange-400" />
                India Market Heat
              </motion.h2>
              <p className="text-sm sm:text-base text-muted-foreground" data-testid="text-market-timestamp">
                Last updated: {market.timestamp}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {/* NIFTY 50 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid="card-nifty50"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">NIFTY 50</h3>
                  <motion.span 
                    className="text-4xl sm:text-5xl"
                    initial={{ scale: 0 }}
                    animate={{ 
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ 
                      type: "spring", 
                      delay: 0.6,
                      scale: {
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut"
                      }
                    }}
                  >
                    {getMarketEmoji(market.indiaHeat.nifty50.changePercent)}
                  </motion.span>
                </div>
                <div className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-nifty50-value">
                  {market.indiaHeat.nifty50.value.toLocaleString()}
                </div>
                <div className={`flex items-center gap-2 mb-4 ${market.indiaHeat.nifty50.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`} data-testid="text-nifty50-change">
                  {market.indiaHeat.nifty50.change >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  <span className="text-xl font-semibold">
                    {market.indiaHeat.nifty50.change >= 0 ? '+' : ''}{market.indiaHeat.nifty50.change.toFixed(2)} ({market.indiaHeat.nifty50.changePercent >= 0 ? '+' : ''}{market.indiaHeat.nifty50.changePercent.toFixed(2)}%)
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={60}>
                  <LineChart data={market.indiaHeat.nifty50.trend.map((v, i) => ({ value: v, index: i }))}>
                    <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {/* SENSEX */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid="card-sensex"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">SENSEX</h3>
                  <motion.span 
                    className="text-4xl sm:text-5xl"
                    initial={{ scale: 0 }}
                    animate={{ 
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ 
                      type: "spring", 
                      delay: 0.7,
                      scale: {
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut",
                        delay: 0.3
                      }
                    }}
                  >
                    {getMarketEmoji(market.indiaHeat.sensex.changePercent)}
                  </motion.span>
                </div>
                <div className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-sensex-value">
                  {market.indiaHeat.sensex.value.toLocaleString()}
                </div>
                <div className={`flex items-center gap-2 mb-4 ${market.indiaHeat.sensex.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`} data-testid="text-sensex-change">
                  {market.indiaHeat.sensex.change >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  <span className="text-xl font-semibold">
                    {market.indiaHeat.sensex.change >= 0 ? '+' : ''}{market.indiaHeat.sensex.change.toFixed(2)} ({market.indiaHeat.sensex.changePercent >= 0 ? '+' : ''}{market.indiaHeat.sensex.changePercent.toFixed(2)}%)
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={60}>
                  <LineChart data={market.indiaHeat.sensex.trend.map((v, i) => ({ value: v, index: i }))}>
                    <Line type="monotone" dataKey="value" stroke="hsl(var(--secondary))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Bank Nifty */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="glass rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid="card-banknifty"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Bank Nifty</h3>
                  <motion.span 
                    className="text-4xl sm:text-5xl"
                    initial={{ scale: 0 }}
                    animate={{ 
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ 
                      type: "spring", 
                      delay: 0.75,
                      scale: {
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut",
                        delay: 0.4
                      }
                    }}
                  >
                    {getMarketEmoji(market.indiaHeat.bankNifty.changePercent)}
                  </motion.span>
                </div>
                <div className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-banknifty-value">
                  {market.indiaHeat.bankNifty.value.toLocaleString()}
                </div>
                <div className={`flex items-center gap-2 mb-4 ${market.indiaHeat.bankNifty.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`} data-testid="text-banknifty-change">
                  {market.indiaHeat.bankNifty.change >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  <span className="text-xl font-semibold">
                    {market.indiaHeat.bankNifty.change >= 0 ? '+' : ''}{market.indiaHeat.bankNifty.change.toFixed(2)} ({market.indiaHeat.bankNifty.changePercent >= 0 ? '+' : ''}{market.indiaHeat.bankNifty.changePercent.toFixed(2)}%)
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={60}>
                  <LineChart data={market.indiaHeat.bankNifty.trend.map((v, i) => ({ value: v, index: i }))}>
                    <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {/* NIFTY MIDCAP */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.58 }}
                className="glass rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid="card-niftymidcap"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">NIFTY MIDCAP</h3>
                  <motion.span 
                    className="text-4xl sm:text-5xl"
                    initial={{ scale: 0 }}
                    animate={{ 
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ 
                      type: "spring", 
                      delay: 0.78,
                      scale: {
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut",
                        delay: 0.5
                      }
                    }}
                  >
                    {getMarketEmoji(market.indiaHeat.niftyMidcap.changePercent)}
                  </motion.span>
                </div>
                <div className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-niftymidcap-value">
                  {market.indiaHeat.niftyMidcap.value.toLocaleString()}
                </div>
                <div className={`flex items-center gap-2 mb-4 ${market.indiaHeat.niftyMidcap.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`} data-testid="text-niftymidcap-change">
                  {market.indiaHeat.niftyMidcap.change >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  <span className="text-xl font-semibold">
                    {market.indiaHeat.niftyMidcap.change >= 0 ? '+' : ''}{market.indiaHeat.niftyMidcap.change.toFixed(2)} ({market.indiaHeat.niftyMidcap.changePercent >= 0 ? '+' : ''}{market.indiaHeat.niftyMidcap.changePercent.toFixed(2)}%)
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={60}>
                  <LineChart data={market.indiaHeat.niftyMidcap.trend.map((v, i) => ({ value: v, index: i }))}>
                    <Line type="monotone" dataKey="value" stroke="#a78bfa" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {/* India VIX */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid="card-indiavix"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">India VIX</h3>
                  <motion.span 
                    className="text-4xl sm:text-5xl"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ 
                      scale: market.indiaHeat.indiaVix.status === 'high' ? [1, 1.3, 1] : [1, 1.1, 1],
                      rotate: 0
                    }}
                    transition={{ 
                      type: "spring", 
                      delay: 0.8,
                      scale: {
                        repeat: Infinity,
                        duration: market.indiaHeat.indiaVix.status === 'high' ? 1 : 2.5,
                        ease: "easeInOut",
                        delay: 0.6
                      }
                    }}
                  >
                    {getVixEmoji(market.indiaHeat.indiaVix.status)}
                  </motion.span>
                </div>
                <div className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-indiavix-value">
                  {market.indiaHeat.indiaVix.value.toFixed(2)}
                </div>
                <Badge 
                  variant="outline" 
                  className={`mb-4 ${market.indiaHeat.indiaVix.status === 'low' ? 'border-emerald-500 text-emerald-400' : 'border-orange-500 text-orange-400'}`}
                  data-testid="badge-indiavix-status"
                >
                  {market.indiaHeat.indiaVix.status.toUpperCase()} Volatility
                </Badge>
                <p className="text-sm text-muted-foreground">{market.indiaHeat.indiaVix.description}</p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Panoramic Market Graph */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary rounded-3xl opacity-15 blur-2xl" />
          <div className="relative glass-card rounded-3xl p-6 sm:p-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
                  <Activity className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-primary" />
                  NIFTY 50 Performance
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Market trends across multiple timeframes
                </p>
              </div>
              
              {/* Timeframe Toggle Buttons */}
              <div className="flex flex-wrap gap-1 sm:gap-2">
                {(["1D", "1W", "1M", "3M", "6M", "1Y", "5Y"] as const).map((timeframe) => (
                  <Button
                    key={timeframe}
                    variant={selectedTimeframe === timeframe ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTimeframe(timeframe)}
                    className="min-w-[2rem] sm:min-w-[3rem] text-xs sm:text-sm"
                    data-testid={`button-timeframe-${timeframe}`}
                  >
                    {timeframe}
                  </Button>
                ))}
              </div>
            </div>

            {/* Multi-layer Chart */}
            <div className="space-y-6">
              {/* Price & Average Chart */}
              <div className="h-[300px] sm:h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart 
                    data={market.marketHistory[selectedTimeframe]}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      dataKey="timestamp" 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fontSize: 12 }}
                      domain={['dataMin - 100', 'dataMax + 100']}
                    />
                    <Tooltip 
                      contentStyle={{
                        background: "rgba(0, 0, 0, 0.8)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        borderRadius: "12px",
                        padding: "12px"
                      }}
                      labelStyle={{ color: "hsl(var(--foreground))" }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      fill="url(#priceGradient)"
                      filter="url(#glow)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="average" 
                      stroke="hsl(var(--secondary))" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Volume Chart */}
              <div className="h-[120px] sm:h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart 
                    data={market.marketHistory[selectedTimeframe]}
                    margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      dataKey="timestamp" 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fontSize: 10 }}
                      tickFormatter={(value) => {
                        if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
                        if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                        return value.toString();
                      }}
                    />
                    <Tooltip 
                      contentStyle={{
                        background: "rgba(0, 0, 0, 0.8)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        borderRadius: "12px",
                        padding: "12px"
                      }}
                      labelStyle={{ color: "hsl(var(--foreground))" }}
                      formatter={(value: number) => {
                        if (value >= 1000000000) return `${(value / 1000000000).toFixed(2)}B`;
                        if (value >= 1000000) return `${(value / 1000000).toFixed(2)}M`;
                        return value.toLocaleString();
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="volume" 
                      stroke="hsl(var(--secondary))" 
                      strokeWidth={1}
                      fill="url(#volumeGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Chart Legend */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-1 bg-primary rounded" />
                  <span className="text-muted-foreground">Price</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-1 bg-secondary rounded border-dashed border border-secondary" />
                  <span className="text-muted-foreground">Moving Average</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-1 bg-secondary/50 rounded" />
                  <span className="text-muted-foreground">Volume</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Market Breadth */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
            <Target className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            Market Breadth
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <Card className="glass-card hover-elevate" data-testid="card-adv-decl">
              <CardHeader>
                <CardTitle className="text-lg">Advancers vs Decliners</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-semibold">Advancers</span>
                    <span className="text-2xl font-bold text-emerald-400">{market.marketBreadth.advancers}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-rose-400 font-semibold">Decliners</span>
                    <span className="text-2xl font-bold text-rose-400">{market.marketBreadth.decliners}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Unchanged</span>
                    <span className="text-xl font-bold">{market.marketBreadth.unchanged}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card hover-elevate" data-testid="card-52week">
              <CardHeader>
                <CardTitle className="text-lg">52-Week Extremes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-semibold">New Highs</span>
                    <span className="text-2xl font-bold text-emerald-400">{market.marketBreadth.new52WeekHighs}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-rose-400 font-semibold">New Lows</span>
                    <span className="text-2xl font-bold text-rose-400">{market.marketBreadth.new52WeekLows}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card hover-elevate" data-testid="card-market-mood">
              <CardHeader>
                <CardTitle className="text-lg">Market Mood</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <motion.div 
                    className="text-6xl mb-3"
                    animate={{ 
                      scale: [1, 1.15, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                      ease: "easeInOut"
                    }}
                  >
                    {market.overallSentiment === 'positive' ? '🎉' : market.overallSentiment === 'negative' ? '⚠️' : '🤷'}
                  </motion.div>
                  <div className={`text-2xl font-bold capitalize mb-1 ${
                    market.overallSentiment === 'positive' ? 'text-emerald-400' : 
                    market.overallSentiment === 'negative' ? 'text-rose-400' : 
                    'text-violet-400'
                  }`}>
                    {market.overallSentiment}
                  </div>
                  <div className="text-lg text-muted-foreground">{Math.round(sentimentPercentage)}% Confidence</div>
                  <motion.div 
                    className="mt-3 w-full bg-white/5 rounded-full h-2 overflow-hidden"
                  >
                    <motion.div
                      className={`h-full ${
                        market.overallSentiment === 'positive' ? 'bg-emerald-500' : 
                        market.overallSentiment === 'negative' ? 'bg-rose-500' : 
                        'bg-violet-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${sentimentPercentage}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Top Gainers */}
            <Card className="glass-card" data-testid="card-top-gainers">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-400" />
                  Top Gainers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {market.marketBreadth.topGainers.map((stock, i) => (
                    <div key={i} className="flex items-center justify-between p-3 glass rounded-lg hover-elevate" data-testid={`stock-gainer-${i}`}>
                      <div>
                        <div className="font-semibold">{stock.name}</div>
                        <div className="text-sm text-muted-foreground">₹{stock.price.toFixed(2)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-400 font-bold">+{stock.changePercent.toFixed(2)}%</div>
                        <div className="text-xs text-emerald-400">+₹{stock.change.toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Losers */}
            <Card className="glass-card" data-testid="card-top-losers">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-rose-400" />
                  Top Losers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {market.marketBreadth.topLosers.map((stock, i) => (
                    <div key={i} className="flex items-center justify-between p-3 glass rounded-lg hover-elevate" data-testid={`stock-loser-${i}`}>
                      <div>
                        <div className="font-semibold">{stock.name}</div>
                        <div className="text-sm text-muted-foreground">₹{stock.price.toFixed(2)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-rose-400 font-bold">{stock.changePercent.toFixed(2)}%</div>
                        <div className="text-xs text-rose-400">₹{stock.change.toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Most Active */}
            <Card className="glass-card" data-testid="card-most-active">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Most Active
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {market.marketBreadth.mostActiveByVolume.map((stock, i) => (
                    <div key={i} className="flex items-center justify-between p-3 glass rounded-lg hover-elevate" data-testid={`stock-active-${i}`}>
                      <div>
                        <div className="font-semibold">{stock.name}</div>
                        <div className="text-sm text-primary">{stock.volume} shares</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">₹{stock.price.toFixed(2)}</div>
                        <div className={`text-xs ${stock.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Global Markets */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
            <Globe className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
            Global Markets
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {market.globalMarkets.map((gmarket, i) => (
              <motion.div
                key={gmarket.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid={`card-global-${i}`}
              >
                <h4 className="font-semibold mb-2">{gmarket.name}</h4>
                <div className="text-2xl font-bold mb-1">{gmarket.value.toLocaleString()}</div>
                <div className={`flex items-center gap-1 text-sm mb-3 ${gmarket.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {gmarket.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  {gmarket.change >= 0 ? '+' : ''}{gmarket.changePercent.toFixed(2)}%
                </div>
                <ResponsiveContainer width="100%" height={50}>
                  <LineChart data={gmarket.sparkline.map((v, idx) => ({ value: v, index: idx }))}>
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke={gmarket.change >= 0 ? "hsl(var(--emerald))" : "hsl(var(--rose))"} 
                      strokeWidth={2} 
                      dot={false} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Sector Heatmap */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            India Sector Heatmap
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {market.sectorHeatmap.map((sector, i) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-4 sm:p-6 hover-elevate"
                data-testid={`card-sector-${i}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-lg">{sector.name}</h4>
                  <span className="text-3xl">{sector.emoji}</span>
                </div>
                <div className={`text-3xl font-bold mb-2 ${sector.performance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {sector.performance >= 0 ? '+' : ''}{sector.performance.toFixed(2)}%
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="text-xs">{sector.volatility} Vol</Badge>
                  <Badge variant="outline" className={`text-xs ${getSentimentColor(sector.sentiment)}`}>
                    {sector.sentiment}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{sector.description}</p>
                <div className="mt-3 w-full bg-white/5 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className={`h-full ${sector.performance >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(Math.abs(sector.performance) * 30, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Top Companies Carousel */}
        <CompanyCarousel companies={market.topCompanies} />

        {/* Macroeconomic Indicators */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
            <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-secondary" />
            Macroeconomic Indicators
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <Card className="glass-card hover-elevate" data-testid="card-rbi-rate">
              <CardHeader>
                <CardTitle className="text-lg">RBI Repo Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{market.macroIndicators.rbiRepoRate.value.toFixed(2)}%</div>
                <Badge variant="outline" className="mb-2">Trend: {market.macroIndicators.rbiRepoRate.trend}</Badge>
                <p className="text-sm text-muted-foreground">{market.macroIndicators.rbiRepoRate.lastChange}</p>
              </CardContent>
            </Card>

            <Card className="glass-card hover-elevate" data-testid="card-crude-oil">
              <CardHeader>
                <CardTitle className="text-lg">Crude Oil (Brent)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">${market.macroIndicators.crudeOil.value.toFixed(2)}</div>
                <div className={`flex items-center gap-1 ${market.macroIndicators.crudeOil.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {market.macroIndicators.crudeOil.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {market.macroIndicators.crudeOil.change >= 0 ? '+' : ''}{market.macroIndicators.crudeOil.change.toFixed(2)} {market.macroIndicators.crudeOil.unit}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card hover-elevate" data-testid="card-gold">
              <CardHeader>
                <CardTitle className="text-lg">Gold</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">₹{market.macroIndicators.gold.value.toLocaleString()}</div>
                <div className={`flex items-center gap-1 ${market.macroIndicators.gold.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {market.macroIndicators.gold.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {market.macroIndicators.gold.change >= 0 ? '+' : ''}₹{market.macroIndicators.gold.change} {market.macroIndicators.gold.unit}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card hover-elevate" data-testid="card-usdinr">
              <CardHeader>
                <CardTitle className="text-lg">USD/INR</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">₹{market.macroIndicators.usdInr.value.toFixed(2)}</div>
                <div className={`flex items-center gap-1 ${market.macroIndicators.usdInr.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {market.macroIndicators.usdInr.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {market.macroIndicators.usdInr.change >= 0 ? '+' : ''}{market.macroIndicators.usdInr.change.toFixed(2)}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card hover-elevate col-span-1 sm:col-span-2" data-testid="card-fiidii">
              <CardHeader>
                <CardTitle className="text-lg">Foreign & Domestic Institutional Flows</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">FII (Foreign)</div>
                    <div className={`text-2xl font-bold ${market.macroIndicators.fiiDii.fii.type === 'inflow' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {market.macroIndicators.fiiDii.fii.type === 'inflow' ? '+' : '-'}₹{market.macroIndicators.fiiDii.fii.value} Cr
                    </div>
                    <Badge variant="outline" className="mt-2 capitalize">{market.macroIndicators.fiiDii.fii.type}</Badge>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">DII (Domestic)</div>
                    <div className={`text-2xl font-bold ${market.macroIndicators.fiiDii.dii.type === 'inflow' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {market.macroIndicators.fiiDii.dii.type === 'inflow' ? '+' : '-'}₹{market.macroIndicators.fiiDii.dii.value} Cr
                    </div>
                    <Badge variant="outline" className="mt-2 capitalize">{market.macroIndicators.fiiDii.dii.type}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* AI Trending Keywords */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
            <Cpu className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            AI Market Signals
          </h3>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {market.trendingKeywords.map((keyword, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                data-testid={`keyword-${i}`}
              >
                <Badge 
                  variant="outline" 
                  className="text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 hover-elevate"
                >
                  <span className="mr-1 sm:mr-2">{keyword.emoji}</span>
                  <span className="hidden xs:inline">{keyword.keyword}</span>
                  <span className="xs:hidden">{keyword.keyword.substring(0, 8)}{keyword.keyword.length > 8 ? '...' : ''}</span>
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

// Company Carousel Component
function CompanyCarousel({ companies }: { companies: any[] }) {
  const [, setLocation] = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  useEffect(() => {
    if (!isAutoScrolling || !scrollRef.current) return;

    const scroll = () => {
      if (!scrollRef.current) return;
      
      if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth - scrollRef.current.clientWidth) {
        scrollRef.current.scrollLeft = 0;
      } else {
        scrollRef.current.scrollLeft += 1;
      }
    };

    const interval = setInterval(scroll, 30);
    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
          <IndianRupee className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
          Top Indian Companies
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsAutoScrolling(!isAutoScrolling)}
          data-testid="button-carousel-toggle"
        >
          {isAutoScrolling ? 'Pause' : 'Play'}
        </Button>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseEnter={() => setIsAutoScrolling(false)}
        onMouseLeave={() => setIsAutoScrolling(true)}
      >
        {companies.map((company, i) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="min-w-[280px] sm:min-w-[320px] glass-card rounded-2xl p-6 hover-elevate cursor-pointer"
            onClick={() => setLocation(`/company/${company.id}`)}
            data-testid={`card-company-${i}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-bold text-lg">{company.name}</h4>
                <p className="text-sm text-muted-foreground">{company.marketCap}</p>
              </div>
              <span className="text-3xl">{company.emoji}</span>
            </div>
            
            <div className="text-2xl font-bold mb-1">₹{company.price.toFixed(2)}</div>
            <div className={`flex items-center gap-1 mb-3 ${company.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {company.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              {company.change >= 0 ? '+' : ''}₹{company.change.toFixed(2)} ({company.changePercent >= 0 ? '+' : ''}{company.changePercent.toFixed(2)}%)
            </div>
            
            <ResponsiveContainer width="100%" height={60}>
              <LineChart data={company.sparkline.map((v: number, idx: number) => ({ value: v, index: idx }))}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke={company.change >= 0 ? "hsl(var(--emerald))" : "hsl(var(--rose))"} 
                  strokeWidth={2} 
                  dot={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
