import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import portfoliavide from "../assets/AirvIDEO.mp4"
 
import { 
  Search, 
  TrendingUp, 
  BarChart3, 
  MessageSquare, 
  ArrowRight, 
  Zap, 
  Activity, 
  Target, 
  Brain, 
  Sparkle, 
  AlertTriangle, 
  Smile, 
  Frown, 
  Meh, 
  DollarSign, 
  Globe, 
  Menu, 
  X,
  Play,
  Pause,
  RotateCcw,
  PieChart,
  Shield,
  Rocket,
  Users,
  Cpu,
  Database,
  Eye,
  Lock,
  Smartphone,
  Cloud
} from "lucide-react";
import { Button } from "@/components/ui/button";
import VideoDebugTest from "@/components/VideoDebugTest";
import Brain3D from "@/components/Brain3D";

export default function AIRLanding() {
  const [, setLocation] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [autopilotActive, setAutopilotActive] = useState(false);
  
  // Emotion data for market sectors
  const sectors = [
    { name: "Tech", sentiment: "optimistic", color: "#00F5A0", emoji: "🚀" },
    { name: "Pharma", sentiment: "bullish", color: "#95E1D3", emoji: "📈" },
    { name: "Auto", sentiment: "cautious", color: "#FFD93D", emoji: "⚠️" },
    { name: "Energy", sentiment: "volatile", color: "#FF6B6B", emoji: "⚡" },
    { name: "Finance", sentiment: "stable", color: "#4ECDC4", emoji: "💰" },
    { name: "Real Estate", sentiment: "recovering", color: "#6BCF7F", emoji: "🏠" },
  ];
  
  // Pain points data
  const painPoints = [
    { 
      icon: Frown, 
      title: "People panic & sell too early", 
      color: "text-red-400",
      description: "Emotional selling at market lows"
    },
    { 
      icon: AlertTriangle, 
      title: "Buy too much in greed", 
      color: "text-yellow-400",
      description: "Overexposure during market peaks"
    },
    { 
      icon: Meh, 
      title: "Freeze during opportunity", 
      color: "text-blue-400",
      description: "Missed buying opportunities"
    }
  ];
  
  // How it works steps
  const steps = [
    {
      icon: Brain,
      title: "Detect Emotion",
      description: "Reads emotional signal from chat, behavior, portfolio patterns.",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: Activity,
      title: "Analyze Markets",
      description: "Sector strength, global sentiment, news intensity, volatility.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Optimize Portfolio",
      description: "Autonomous rebalancing + instructions + predictions.",
      color: "from-emerald-500 to-teal-500"
    }
  ];
  
  // Advanced features
  const advancedFeatures = [
    { icon: Cpu, title: "Multimodal Sentiment", description: "News + social analysis" },
    { icon: Database, title: "Behavioral Patterns", description: "Historical behavior tracking" },
    { icon: Eye, title: "Market Predictions", description: "AI-powered forecasting" },
    { icon: Lock, title: "Emotional Bias History", description: "Personal bias tracking" }
  ];
  
  // Brokers
  const brokers = [
    { name: "Zerodha", color: "#F48024" },
    { name: "Upstox", color: "#1C6CEA" },
    { name: "AngelOne", color: "#00C1D4" }
  ];
  
  // Example prompts for AI agent
  const examplePrompts = [
    "Analyze TCS today",
    "Should I invest ₹10,000?",
    "Scan my portfolio",
    "Best sectors right now?",
    "Long term picks?"
  ];
  
  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/10"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      {/* Glassmorphic Navigation */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-2 sm:gap-3 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            onClick={() => setLocation("/")}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)",
                  width: "80px",
                  height: "80px",
                  left: "-16px",
                  top: "-16px",
                }}
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              <div className="h-12 w-12 sm:h-16 sm:w-16 relative z-10 flex items-center justify-center">
                <Brain className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              </div>
              
              <motion.div
                className="absolute inset-0 rounded-full blur-2xl"
                style={{
                  background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(108,99,255,0.2) 50%, transparent 70%)",
                }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-wider text-gradient-violet">A.I.R.</h1>
              <p className="text-xs hidden sm:block text-muted-foreground">Autonomous Investment Reagent</p>
            </div>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2 md:gap-4">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/market")}
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden sm:inline">Market</span>
              <span className="sm:hidden">Market</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/portfolio")}
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">Portfolio Analyzer</span>
              <span className="md:hidden">Portfolio</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/planner")}
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">Investment Planner</span>
              <span className="md:hidden">Planner</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/game")}
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">Market Simulator</span>
              <span className="md:hidden">Game</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/agent")}
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">AI Agent</span>
              <span className="md:hidden">Agent</span>
            </Button>
            
            <motion.div
              className="ml-4 relative"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="w-3 h-3 rounded-full bg-secondary" />
              <div className="absolute inset-0 w-3 h-3 rounded-full bg-secondary/50 animate-pulse-ring" />
            </motion.div>
          </nav>
          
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
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 py-4 px-4"
          >
            <div className="flex flex-col gap-2">
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/market"); setIsMenuOpen(false); }}
                className="hover-elevate text-left justify-start py-3"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Market
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/portfolio"); setIsMenuOpen(false); }}
                className="hover-elevate text-left justify-start py-3"
              >
                <TrendingUp className="h-5 w-5 mr-2" />
                Portfolio Analyzer
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/planner"); setIsMenuOpen(false); }}
                className="hover-elevate text-left justify-start py-3"
              >
                <Brain className="h-5 w-5 mr-2" />
                Investment Planner
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/game"); setIsMenuOpen(false); }}
                className="hover-elevate text-left justify-start py-3"
              >
                <Zap className="h-5 w-5 mr-2" />
                Market Simulator
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/agent"); setIsMenuOpen(false); }}
                className="hover-elevate text-left justify-start py-3"
              >
                <Sparkle className="h-5 w-5 mr-2" />
                AI Agent
              </Button>
            </div>
          </motion.nav>
        )}
      </motion.header>

      {/* SECTION 1 - HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 sm:pt-32 pb-12 sm:pb-20 overflow-x-hidden">
        <div className="relative max-w-6xl mx-auto text-center z-10">
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-tight"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient">Autonomous Investment Reagent</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-8 sm:mb-12 px-4 max-w-3xl mx-auto"
          >
            Emotion × Intelligence × Automation — The Future of Wealth Building.
          </motion.p>

   <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-5xl mx-auto"
            style={{ perspective: "1000px" }}
          >
            <div 
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10"
              style={{ 
                transform: "rotateY(10deg) rotateX(5deg)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}
            >
              {/* Dashboard Header */}
             <video src={portfoliavide}  autoPlay
    muted
    loop></video>
            </div>
          </motion.div>

          {/* 3D Brain Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8 sm:mb-12 max-w-2xl mx-auto h-64 sm:h-80 md:h-96"
          >
            <Brain3D />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16 px-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                onClick={() => setLocation("/agent")}
                className="relative w-full sm:w-auto bg-gradient-to-r from-primary to-secondary text-white rounded-2xl px-6 sm:px-8 font-semibold transition-all duration-300 min-h-[48px]"
                style={{
                  boxShadow: "0 0 30px rgba(108,99,255,0.3)"
                }}
              >
                <Zap className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Explore A.I. Agent
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="outline"
                onClick={() => setLocation("/market")}
                className="glass w-full sm:w-auto border-primary/40 hover:border-primary/60 text-foreground rounded-2xl px-6 sm:px-8 transition-all duration-300 hover:shadow-[0_0_25px_rgba(108,99,255,0.4)] min-h-[48px]"
              >
                <BarChart3 className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Analyze Market
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="outline"
                onClick={() => setLocation("/portfolio")}
                className="glass w-full sm:w-auto border-secondary/40 hover:border-secondary/60 text-foreground rounded-2xl px-6 sm:px-8 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,245,160,0.4)] min-h-[48px]"
              >
                <TrendingUp className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Scan My Portfolio
              </Button>
            </motion.div>
          </motion.div>
          
          {/* Video Debug Test - Temporary for troubleshooting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-8 sm:mb-12 flex justify-center"
          >
            <div className="flex justify-center mt-10">
              {/* Uncomment the following line to enable debug testing */}
              {/* <VideoDebugTest /> */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - ONE SENTENCE USP */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              The world's first <span className="text-gradient">Emotional+Intelligent</span> investment autopilot.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - THE A.I.R. BRAIN */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Meet the <span className="text-gradient">A.I.R. Brain</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Emotional Intelligence Engine
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center mb-16">
            {/* Left: User Emotion Input */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-center lg:text-left">User Emotion Input</h3>
              <div className="space-y-4">
                {[
                  { emotion: "Fear", icon: Frown, color: "text-red-400" },
                  { emotion: "FOMO", icon: AlertTriangle, color: "text-yellow-400" },
                  { emotion: "Anger", icon: Frown, color: "text-orange-400" },
                  { emotion: "Greed", icon: AlertTriangle, color: "text-green-400" }
                ].map((item, index) => (
                  <motion.div
                    key={item.emotion}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-card rounded-2xl p-4 flex items-center gap-3"
                  >
                    <item.icon className={`h-6 w-6 ${item.color}`} />
                    <span className="font-medium">{item.emotion}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Center: Brain Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-80 lg:h-96 rounded-3xl border-2 border-primary/30 flex items-center justify-center"
            >
              <Brain3D />
            </motion.div>

            {/* Right: Market Intelligence Output */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-center lg:text-right">Market Intelligence Output</h3>
              <div className="space-y-4">
                {[
                  { output: "Signals", icon: Zap, color: "text-blue-400" },
                  { output: "Trends", icon: TrendingUp, color: "text-purple-400" },
                  { output: "Allocation", icon: PieChart, color: "text-green-400" }
                ].map((item, index) => (
                  <motion.div
                    key={item.output}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-card rounded-2xl p-4 flex items-center gap-3 justify-end"
                  >
                    <span className="font-medium">{item.output}</span>
                    <item.icon className={`h-6 w-6 ${item.color}`} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Brain,
                title: "Emotion Detection",
                description: "Reads fear, greed, risk impulses."
              },
              {
                icon: Globe,
                title: "Market Decoding",
                description: "Understands macro, news, global markets, sector flows."
              },
              {
                icon: Target,
                title: "Portfolio Optimization",
                description: "Automatic rebalancing using psychological + financial signals."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass-card rounded-3xl p-6 sm:p-8 text-center border border-white/10 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - LIVE MARKET EMOTION BOARD */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Live Market <span className="text-gradient">Emotion</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Realtime emotions shaping India's financial markets.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {sectors.map((sector, index) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="relative glass-card rounded-2xl p-6 border-2 cursor-pointer"
                style={{ 
                  borderColor: `${sector.color}40`,
                }}
              >
                <div 
                  className="absolute -inset-1 rounded-2xl blur-xl opacity-30"
                  style={{ backgroundColor: sector.color }}
                />
                <div className="relative">
                  <div className="text-4xl mb-3">{sector.emoji}</div>
                  <h3 className="text-xl font-bold mb-1">{sector.name}</h3>
                  <p 
                    className="font-semibold capitalize"
                    style={{ color: sector.color }}
                  >
                    {sector.sentiment}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - WHY A.I.R.? */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Why <span className="text-gradient">A.I.R.</span>?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {painPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-3xl p-6 sm:p-8 text-center border border-white/10"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <point.icon className={`h-8 w-8 ${point.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{point.title}</h3>
                <p className="text-muted-foreground">{point.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-6 sm:p-8 md:p-12 text-center border border-white/10 max-w-4xl mx-auto"
          >
            <Zap className="h-12 w-12 text-primary mx-auto mb-6" />
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              A.I.R predicts human behavior and corrects it automatically.
            </h3>
            <p className="text-lg text-muted-foreground">
              Clean. Simple. Intelligent.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6 - HOW A.I.R. WORKS */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              How <span className="text-gradient">A.I.R.</span> Works
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className={`absolute -inset-1 bg-gradient-to-br ${step.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500`} />
                <div className={`relative glass-card rounded-3xl p-6 sm:p-8 border border-white/10 group-hover:border-primary/30 transition-all duration-300`}>
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6`}>
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 - MEET YOUR AI AGENT */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Meet Your <span className="text-gradient">AI Agent</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Premium chat experience with emotional intelligence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Chat Interface */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-6 border border-white/10"
            >
              <div className="space-y-6">
                {examplePrompts.map((prompt, index) => (
                  <motion.div
                    key={prompt}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-primary/10 rounded-2xl p-4 cursor-pointer hover:bg-primary/20 transition-colors"
                    onClick={() => console.log(`Selected prompt: ${prompt}`)}
                  >
                    <p className="text-foreground">{prompt}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: Agent Avatar Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-8 w-64 h-64">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center">
                  <Brain className="h-16 w-16 text-primary" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Your AI Investment Advisor</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Powered by advanced emotional intelligence algorithms to guide your financial decisions
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 8 - PORTFOLIO ANALYZER PREVIEW */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Portfolio Analyzer <span className="text-gradient">Preview</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Premium dashboard with 3D visualization
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-5xl mx-auto"
            style={{ perspective: "1000px" }}
          >
            <div 
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10"
              style={{ 
                transform: "rotateY(10deg) rotateX(5deg)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}
            >
              {/* Dashboard Header */}
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold">Portfolio Overview</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Export</Button>
                  <Button size="sm">Rebalance</Button>
                </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Pie Chart Placeholder */}
                <div className="aspect-square rounded-2xl bg-primary/5 flex items-center justify-center">
                  <div className="relative w-48 h-48 rounded-full border-8 border-primary/20">
                    <div className="absolute inset-0 rounded-full border-8 border-secondary" style={{ clipPath: "polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 50%)" }} />
                    <div className="absolute inset-4 rounded-full border-8 border-primary" style={{ clipPath: "polygon(50% 50%, 0% 50%, 0% 100%, 100% 100%, 100% 0%, 50% 0%)" }} />
                  </div>
                </div>
                
                {/* Metrics */}
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Total Value</span>
                      <span className="font-bold">₹12,45,678</span>
                    </div>
                    <div className="w-full bg-primary/10 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Risk Level</span>
                      <span className="font-bold text-yellow-400">Moderate</span>
                    </div>
                    <div className="w-full bg-primary/10 rounded-full h-2">
                      <div className="bg-yellow-400 h-2 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Emotional Stability</span>
                      <span className="font-bold text-green-400">High</span>
                    </div>
                    <div className="w-full bg-primary/10 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <h4 className="font-bold mb-3">Rebalancing Recommendations</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary" />
                        <span>Increase tech allocation by 5%</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-secondary" />
                        <span>Reduce energy exposure by 3%</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 9 - MARKET SIMULATOR */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Market <span className="text-gradient">Simulator</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Gamified investment experience with real-time emotions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Fear/Greed Slider */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-6 border border-white/10"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Fear/Greed Index
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-red-400">Fear</span>
                  <span className="text-green-400">Greed</span>
                </div>
                <div className="relative h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 rounded-full">
                  <div className="absolute top-0 left-3/4 w-1 h-4 -mt-1 bg-white rounded-full"></div>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-bold">72</span>
                  <span className="text-muted-foreground ml-2">Greed</span>
                </div>
              </div>
            </motion.div>

            {/* Emotion Events */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-6 border border-white/10"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-secondary" />
                Emotion Events
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-red-500/10">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                  <div>
                    <p className="font-medium">Market Crash Fear</p>
                    <p className="text-xs text-muted-foreground">-2.3% in 10 mins</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  <div>
                    <p className="font-medium">FOMO Buying Spree</p>
                    <p className="text-xs text-muted-foreground">+1.8% in 5 mins</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Portfolio Changes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-6 border border-white/10"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-400" />
                Portfolio Impact
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Current Value</span>
                  <span className="font-bold">₹12,45,678</span>
                </div>
                <div className="flex justify-between">
                  <span>Change (24h)</span>
                  <span className="font-bold text-green-400">+₹24,567 (+2.0%)</span>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <div className="flex justify-between text-sm">
                    <span>Emotional Score</span>
                    <span className="font-bold">85/100</span>
                  </div>
                  <div className="w-full bg-primary/10 rounded-full h-2 mt-1">
                    <div className="bg-green-400 h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 10 - A.I.R. BRAIN ENHANCED */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              <span className="text-gradient">A.I.R. Brain Enhanced</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced features for sophisticated investors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {advancedFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass-card rounded-3xl p-6 border border-white/10 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Hex Mesh Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 relative h-64 rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-5 gap-4">
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-12 h-12 border-2 border-primary/30"
                    style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                    animate={{
                      backgroundColor: ["transparent", "#6C63FF20", "transparent"],
                      borderColor: ["#6C63FF40", "#6C63FF80", "#6C63FF40"]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 11 - CONNECT YOUR BROKER */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Connect Your <span className="text-gradient">Broker</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              One-click integration with leading Indian brokers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {brokers.map((broker, index) => (
              <motion.div
                key={broker.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass-card rounded-3xl p-8 border border-white/10 text-center"
              >
                <div 
                  className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
                  style={{ backgroundColor: `${broker.color}20` }}
                >
                  <Smartphone className="h-8 w-8" style={{ color: broker.color }} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{broker.name}</h3>
                <ul className="space-y-3 text-left max-w-xs mx-auto">
                  <li className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <span>One-click connect</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-secondary" />
                    <span>Portfolio scan</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-green-400" />
                    <span>Emotional analysis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-400" />
                    <span>Asset quality score</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-purple-400" />
                    <span>Bias detection</span>
                  </li>
                </ul>
                <Button 
                  className="mt-6 w-full"
                  style={{ backgroundColor: broker.color }}
                >
                  Connect {broker.name}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 - GAME-CHANGER FEATURE */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              One <span className="text-gradient">GAME-CHANGER</span> Feature
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-6 sm:p-8 md:p-12 border border-white/10 max-w-4xl mx-auto text-center"
          >
            <Rocket className="h-16 w-16 text-primary mx-auto mb-6" />
            <h3 className="text-3xl sm:text-4xl font-bold mb-6">
              🔥 A.I.R AutoPilot — Autonomous Investing Mode
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-left">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Eye className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">AI monitors your emotion</h4>
                    <p className="text-muted-foreground">Real-time emotional state tracking</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">AI monitors market</h4>
                    <p className="text-muted-foreground">Global sentiment and trend analysis</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Zap className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">AI sends alert BEFORE you do stupidity</h4>
                    <p className="text-muted-foreground">Pre-emptive behavioral correction</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="h-6 w-6 text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">AI corrects your portfolio automatically</h4>
                    <p className="text-muted-foreground">Autonomous rebalancing</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-6 border-t border-white/10">
              <Button 
                size="lg"
                className="relative bg-gradient-to-r from-primary to-secondary text-white rounded-2xl px-8 py-6 text-lg font-semibold"
                onClick={() => setAutopilotActive(!autopilotActive)}
              >
                {autopilotActive ? (
                  <>
                    <Pause className="mr-2 h-5 w-5" />
                    Deactivate AutoPilot
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-5 w-5" />
                    Activate AutoPilot
                  </>
                )}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-30 blur-xl" />
              </Button>
              
              {autopilotActive && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/30"
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <span className="font-bold text-green-400">AutoPilot Active</span>
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  </div>
                  <p className="mt-2 text-green-400">Monitoring your portfolio and market conditions 24/7</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 13 - FINAL CTA */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl opacity-30 group-hover:opacity-50 blur-2xl transition-all duration-500" />
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 lg:p-12 border border-white/10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
                Invest Smarter. Stay Emotionless. Build Long-Term Wealth.
              </h2>
              
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                <Button
                  size="lg"
                  onClick={() => setLocation("/agent")}
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-2xl px-8 py-6 text-lg glow hover:glow-lg transition-all duration-300"
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Try AIR Agent
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setLocation("/portfolio")}
                  className="glass border-primary/30 hover:border-primary/50 text-foreground rounded-2xl px-8 py-6 text-lg hover-elevate"
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Analyze Your Portfolio
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => console.log("Join waitlist")}
                  className="glass border-secondary/30 hover:border-secondary/50 text-foreground rounded-2xl px-8 py-6 text-lg hover-elevate"
                >
                  <Users className="mr-2 h-5 w-5" />
                  Join Waitlist
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}