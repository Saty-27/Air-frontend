import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, useAnimation } from "framer-motion";
import { Search, TrendingUp, BarChart3, MessageSquare, ArrowRight, Zap, Activity, Target, Brain, Sparkle, AlertTriangle, Smile, Frown, Meh, DollarSign, Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FloatingParticles } from "@/components/FloatingParticles";
import { EmotionGraph3D } from "@/components/EmotionGraph3D";
import logoUrl from "../assets/logo.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [typedText, setTypedText] = useState("");
  const [currentChatIndex, setCurrentChatIndex] = useState(0);
  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [searchStatus, setSearchStatus] = useState("Analyze Now");
  const [emotionLevel, setEmotionLevel] = useState(72); // 0-100 emotion index
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Add state for hamburger menu

  const taglines = [
    { text: "Emotion + Intelligence = Smarter Investments", color: "text-gradient-violet" },
    { text: "Emotion + Precision = Safer Decisions", color: "text-gradient" },
    { text: "Emotion + AI = Predictive Power", color: "text-secondary" }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearching(true);
      setSearchStatus("Analyzing Emotion...");
      
      setTimeout(() => {
        setSearchStatus("Ready!");
        setTimeout(() => {
          setLocation(`/company/${encodeURIComponent(searchQuery.trim())}`);
        }, 500);
      }, 2000);
    }
  };
  
  // Rotate taglines every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const chatMessages = [
    { role: "user", text: "What's the sentiment for L&T this week?" },
    { role: "agent", text: "Optimistic — backed by government infra spending." },
    { role: "user", text: "Should I invest ₹10,000?" },
    { role: "agent", text: "Diversify — 40% Equity, 30% Gold, 30% Bonds.\nExpected ROI: +82% over 5 years" },
  ];

  useEffect(() => {
    const message = chatMessages[currentChatIndex];
    if (!message) return;

    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= message.text.length) {
        setTypedText(message.text.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentChatIndex((prev) => (prev + 1) % chatMessages.length);
          setTypedText("");
        }, 2000);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, [currentChatIndex]);

  const sectors = [
    { name: "Tech", sentiment: "optimistic", color: "#00F5A0", emoji: "🚀" },
    { name: "Energy", sentiment: "volatile", color: "#FF6B6B", emoji: "⚡" },
    { name: "Finance", sentiment: "stable", color: "#4ECDC4", emoji: "💰" },
    { name: "Pharma", sentiment: "bullish", color: "#95E1D3", emoji: "📈" },
    { name: "Auto", sentiment: "cautious", color: "#FFD93D", emoji: "⚠️" },
    { name: "Real Estate", sentiment: "recovering", color: "#6BCF7F", emoji: "🏠" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingParticles />
      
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
            data-testid="link-home"
          >
            <div className="relative">
              {/* White radial fade background */}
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
              
              <motion.img 
                src={logoUrl} 
                alt="A.I.R. Logo" 
                className="h-12 w-12 sm:h-16 sm:w-16 object-contain relative z-10"
                animate={{
                  filter: ["brightness(1)", "brightness(1.15)", "brightness(1)"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              {/* Enhanced white glow */}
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
          
          {/* Desktop Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2 md:gap-4">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/market")}
              data-testid="button-market"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden sm:inline">Market</span>
              <span className="sm:hidden">Market</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/portfolio")}
              data-testid="button-portfolio"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">Portfolio Analyzer</span>
              <span className="md:hidden">Portfolio</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/my-holdings")}
              data-testid="button-my-holdings"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">My Holdings</span>
              <span className="md:hidden">Holdings</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/planner")}
              data-testid="button-planner"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">Investment Planner</span>
              <span className="md:hidden">Planner</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/game")}
              data-testid="button-game"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">Market Simulator</span>
              <span className="md:hidden">Game</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/agent")}
              data-testid="button-agent"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">AI Agent</span>
              <span className="md:hidden">Agent</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/air-agent")}
              data-testid="button-air-agent"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">AIR Agent</span>
              <span className="md:hidden">AIR</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/air-unified-brain")}
              data-testid="button-air-brain"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">AIR Brain</span>
              <span className="md:hidden">Brain</span>
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/air-unified-brain-enhanced")}
              data-testid="button-air-brain-enhanced"
              className="hover-elevate text-xs sm:text-sm px-2 sm:px-4 min-h-[44px]"
            >
              <span className="hidden md:inline">AIR Brain Enhanced</span>
              <span className="md:hidden">Enhanced</span>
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
        
        {/* Mobile Navigation Menu - Shown when hamburger is clicked */}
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
                data-testid="mobile-button-market"
                className="hover-elevate text-left justify-start py-3"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Market
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/portfolio"); setIsMenuOpen(false); }}
                data-testid="mobile-button-portfolio"
                className="hover-elevate text-left justify-start py-3"
              >
                <TrendingUp className="h-5 w-5 mr-2" />
                Portfolio Analyzer
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/my-holdings"); setIsMenuOpen(false); }}
                data-testid="mobile-button-my-holdings"
                className="hover-elevate text-left justify-start py-3"
              >
                <DollarSign className="h-5 w-5 mr-2" />
                My Holdings
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/planner"); setIsMenuOpen(false); }}
                data-testid="mobile-button-planner"
                className="hover-elevate text-left justify-start py-3"
              >
                <Brain className="h-5 w-5 mr-2" />
                Investment Planner
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/game"); setIsMenuOpen(false); }}
                data-testid="mobile-button-game"
                className="hover-elevate text-left justify-start py-3"
              >
                <Zap className="h-5 w-5 mr-2" />
                Market Simulator
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/agent"); setIsMenuOpen(false); }}
                data-testid="mobile-button-agent"
                className="hover-elevate text-left justify-start py-3"
              >
                <Sparkle className="h-5 w-5 mr-2" />
                AI Agent
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/air-agent"); setIsMenuOpen(false); }}
                data-testid="mobile-button-air-agent"
                className="hover-elevate text-left justify-start py-3"
              >
                <Zap className="h-5 w-5 mr-2" />
                AIR Agent
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/air-unified-brain"); setIsMenuOpen(false); }}
                data-testid="mobile-button-air-brain"
                className="hover-elevate text-left justify-start py-3"
              >
                <Brain className="h-5 w-5 mr-2" />
                AIR Brain
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { setLocation("/air-unified-brain-enhanced"); setIsMenuOpen(false); }}
                data-testid="mobile-button-air-brain-enhanced"
                className="hover-elevate text-left justify-start py-3"
              >
                <Brain className="h-5 w-5 mr-2" />
                AIR Brain Enhanced
              </Button>
            </div>
          </motion.nav>
        )}
      </motion.header>

      {/* SECTION 1 - HERO / INTRO (Animated Loop Scene) */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 sm:pt-32 pb-12 sm:pb-20 overflow-x-hidden">
        {/* 3D Gradient Background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            background: "radial-gradient(ellipse at top left, rgba(108,99,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(0,245,160,0.1) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />

        {/* Reagent Pulse - Circular Waves */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`pulse-${i}`}
              className="absolute rounded-full border-2"
              style={{
                borderColor: i % 2 === 0 ? "rgba(108,99,255,0.2)" : "rgba(0,245,160,0.2)",
                width: "200px",
                height: "200px",
              }}
              animate={{
                scale: [1, 4, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 1.3,
                ease: "easeOut",
              }}
            />
          ))}
        </div>

        {/* Floating Neural Waves */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
              style={{
                width: "150%",
                left: "-25%",
                top: `${20 + i * 15}%`,
              }}
              animate={{
                x: ["-100%", "100%"],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "linear",
              }}
            />
          ))}
        </div>
        
        {/* Floating Icon Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute"
            style={{ top: "15%", right: "10%" }}
            animate={{ 
              y: [0, 15, 0], 
              rotate: [0, 5, -5, 0],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <TrendingUp className="w-8 h-8 text-secondary" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "30%", left: "8%" }}
            animate={{ 
              y: [0, -20, 0], 
              rotate: [0, -8, 8, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ repeat: Infinity, duration: 7, delay: 1, ease: "easeInOut" }}
          >
            <BarChart3 className="w-10 h-10 text-primary" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "60%", right: "15%" }}
            animate={{ 
              y: [0, 18, 0], 
              rotate: [0, 10, -10, 0],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ repeat: Infinity, duration: 5.5, delay: 0.5, ease: "easeInOut" }}
          >
            <Brain className="w-9 h-9 text-secondary" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "70%", left: "12%" }}
            animate={{ 
              y: [0, -15, 0], 
              scale: [1, 1.1, 1],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{ repeat: Infinity, duration: 6.5, delay: 1.5, ease: "easeInOut" }}
          >
            <DollarSign className="w-8 h-8 text-primary" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "20%", left: "20%" }}
            animate={{ 
              y: [0, 12, 0], 
              rotate: [0, -5, 5, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ repeat: Infinity, duration: 8, delay: 2, ease: "easeInOut" }}
          >
            <Globe className="w-7 h-7 text-secondary/70" />
          </motion.div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Main Heading - Now First */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-tight"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient">A.I.R.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-3 sm:mb-4 px-4"
          >
            Autonomous Investment Reagent
          </motion.p>

          {/* Dynamic Rotating Tagline - Moved Here */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-3xl mx-auto min-h-[3rem] sm:min-h-[4rem] flex items-center justify-center px-4"
          >
            <motion.p
              key={currentTaglineIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className={taglines[currentTaglineIndex].color}
            >
              {taglines[currentTaglineIndex].text}
            </motion.p>
          </motion.div>

          {/* 3D Emotion Reagent Graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-8 sm:mb-12 max-w-4xl mx-auto"
          >
            <EmotionGraph3D 
              emotionLevel={emotionLevel}
              onEmotionChange={setEmotionLevel}
            />
          </motion.div>

          {/* Action Buttons with Enhanced Hover Effects */}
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
                onClick={() => setLocation("/planner")}
                data-testid="button-explore-agent"
                className="relative w-full sm:w-auto bg-gradient-to-r from-primary to-secondary text-white rounded-2xl px-6 sm:px-8 font-semibold transition-all duration-300 min-h-[48px]"
                style={{
                  boxShadow: "0 0 30px rgba(108,99,255,0.3)"
                }}
              >
                <Zap className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Explore AI Agent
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
                data-testid="button-analyze-market"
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
                data-testid="button-my-portfolio"
                className="glass w-full sm:w-auto border-secondary/40 hover:border-secondary/60 text-foreground rounded-2xl px-6 sm:px-8 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,245,160,0.4)] min-h-[48px]"
              >
                <TrendingUp className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                My Portfolio
              </Button>
            </motion.div>
          </motion.div>

          {/* Intelligent Search Bar with Animation */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="px-4"
          >
            <div className="relative max-w-2xl mx-auto group">
              {/* Animated gradient glow on hover */}
              <motion.div 
                className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl blur-xl"
                animate={{
                  opacity: isSearching ? 0.5 : 0,
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Particles flowing when searching */}
              {isSearching && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={`particle-${i}`}
                      className="absolute w-1 h-1 bg-secondary rounded-full"
                      initial={{ x: 0, y: "50%", opacity: 0 }}
                      animate={{ 
                        x: "100%", 
                        y: "50%", 
                        opacity: [0, 1, 0] 
                      }}
                      transition={{
                        duration: 1.5,
                        delay: i * 0.15,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{ left: "10%", top: `${40 + i * 2}%` }}
                    />
                  ))}
                </div>
              )}
              
              <div className="relative glass-card rounded-3xl p-3 sm:p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex items-center gap-3 flex-1">
                  <motion.div
                    animate={isSearching ? { 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    } : {}}
                    transition={{ duration: 2, repeat: isSearching ? Infinity : 0, ease: "linear" }}
                  >
                    <Search className={`h-5 w-5 sm:h-6 sm:w-6 ml-2 sm:ml-4 ${isSearching ? 'text-secondary' : 'text-primary'}`} />
                  </motion.div>
                  <Input
                    type="search"
                    placeholder="Search any company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    disabled={isSearching}
                    data-testid="input-search"
                    className="flex-1 bg-transparent border-0 text-sm sm:text-lg focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/60 min-h-[44px]"
                  />
                </div>
                <motion.div
                  whileHover={!isSearching ? { scale: 1.05 } : {}}
                  whileTap={!isSearching ? { scale: 0.98 } : {}}
                  className="w-full sm:w-auto"
                >
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSearching}
                    data-testid="button-analyze"
                    className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary text-white rounded-2xl px-6 sm:px-8 font-semibold transition-all duration-300 min-h-[44px]"
                    style={{
                      boxShadow: isSearching ? "0 0 40px rgba(0,245,160,0.6)" : "0 0 20px rgba(108,99,255,0.3)"
                    }}
                  >
                    {searchStatus}
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.form>

          {/* Static Tagline at Bottom */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl mt-12 sm:mt-16 px-4 text-muted-foreground font-medium"
          >
            Emotion + Intelligence = Smarter Investments
          </motion.p>
        </div>
      </section>

      {/* SECTION 2 - WHY A.I.R.? (Problem Explanation) */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-gradient-violet">
              Why A.I.R.?
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-foreground/90 max-w-4xl mx-auto leading-relaxed px-4">
              Markets are driven by <span className="text-secondary">emotions</span>.<br />
              Investors <span className="text-red-400">panic</span>, <span className="text-yellow-400">overbuy</span>, or <span className="text-blue-400">freeze</span>.<br />
              <span className="text-gradient">A.I.R. understands emotion</span> — and helps you act intelligently.
            </p>
          </motion.div>

          {/* Emotion Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
            {[
              { 
                emotion: "Fear", 
                icon: Frown,
                problem: "Sell too soon", 
                color: "from-red-500/20 to-orange-500/20",
                borderColor: "border-red-500/30",
                iconColor: "#EF4444"
              },
              { 
                emotion: "Greed", 
                icon: AlertTriangle,
                problem: "Buy too much", 
                color: "from-yellow-500/20 to-amber-500/20",
                borderColor: "border-yellow-500/30",
                iconColor: "#EAB308"
              },
              { 
                emotion: "Neutral", 
                icon: Meh,
                problem: "Miss the opportunity", 
                color: "from-blue-500/20 to-cyan-500/20",
                borderColor: "border-blue-500/30",
                iconColor: "#3B82F6"
              },
            ].map((card, index) => (
              <motion.div
                key={card.emotion}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, scale: 1.03 }}
                className="relative group"
                data-testid={`card-emotion-${card.emotion.toLowerCase()}`}
              >
                <div className={`absolute -inset-1 bg-gradient-to-br ${card.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-all duration-500`} />
                <div className={`relative glass-card rounded-3xl p-6 sm:p-8 border-2 ${card.borderColor} hover-elevate transition-all duration-300`}>
                  <div className="mb-4 flex items-center justify-center">
                    <card.icon className="w-16 h-16" style={{ color: card.iconColor }} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-center">{card.emotion}</h3>
                  <p className="text-muted-foreground text-center text-lg mb-6">"{card.problem}"</p>
                  
                  {/* Hidden insight on hover */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: "auto" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-white/10">
                      <card.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-sm text-center text-muted-foreground">
                        A.I.R. detects this pattern and suggests rational actions
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Agent Voice Bubble */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-3xl mx-auto"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-xl opacity-30" />
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 text-center">
              <Zap className="h-10 w-10 sm:h-12 sm:w-12 text-primary mx-auto mb-4" />
              <p className="text-lg sm:text-xl md:text-2xl font-semibold text-gradient-violet">
                "I detect emotional imbalance — let's optimize your next move."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - HOW IT WORKS (3 Steps Animation) */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              How It <span className="text-gradient">Works</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {[
              {
                step: "1",
                title: "Detect Emotion",
                description: "Your emotions are data",
                icon: Brain,
                color: "from-violet-500 to-purple-500",
                animation: "pulse",
              },
              {
                step: "2",
                title: "Analyze Market",
                description: "Your market behavior — decoded",
                icon: Activity,
                color: "from-blue-500 to-cyan-500",
                animation: "spin",
              },
              {
                step: "3",
                title: "Optimize Portfolio",
                description: "Your next move — optimized",
                icon: Target,
                color: "from-emerald-500 to-teal-500",
                animation: "bounce",
              },
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative group"
                data-testid={`card-step-${step.step}`}
              >
                <div className={`absolute -inset-1 bg-gradient-to-br ${step.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-all duration-500`} />
                <div className="relative glass-card rounded-3xl p-6 sm:p-8 lg:p-10 text-center hover-elevate transition-all duration-300">
                  {/* Step Number */}
                  <div className="text-6xl font-bold text-primary/20 mb-4">
                    {step.step}
                  </div>

                  {/* Animated Icon */}
                  <motion.div
                    className="mb-6 inline-block"
                    animate={
                      step.animation === "pulse"
                        ? { scale: [1, 1.2, 1] }
                        : step.animation === "spin"
                        ? { rotate: [0, 360] }
                        : { y: [0, -10, 0] }
                    }
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                      <step.icon className="h-12 w-12 text-white" />
                    </div>
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-lg mb-6">{step.description}</p>

                  {/* Agent Bubble */}
                  <div className="glass rounded-2xl p-4 border border-primary/20">
                    <Zap className="h-5 w-5 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground italic">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow between steps */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-8 w-8 text-primary/50" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - AI AGENT SHOWCASE (Interactive Chat Demo) */}
      <section className="relative py-16 sm:py-20 lg:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-gradient-violet">
              Meet Your AI Agent
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
              Real-time conversational investment intelligence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left: Chat Interface */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-xl opacity-20" />
              <div className="relative glass-card rounded-3xl p-4 sm:p-6 lg:p-8 space-y-4" data-testid="chat-demo">
                {chatMessages.slice(0, currentChatIndex + 1).map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-4 ${
                        msg.role === "user"
                          ? "bg-primary/20 border border-primary/30"
                          : "bg-secondary/20 border border-secondary/30"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">
                        {index === currentChatIndex ? typedText : msg.text}
                        {index === currentChatIndex && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                            className="inline-block w-0.5 h-4 bg-foreground ml-1"
                          />
                        )}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: Agent Avatar */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center"
            >
              <motion.div
                className="relative mb-8"
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-primary via-secondary to-primary flex items-center justify-center relative">
                  <Zap className="h-32 w-32 text-white" />
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(108,99,255,0.5)",
                        "0 0 60px rgba(0,245,160,0.8)",
                        "0 0 20px rgba(108,99,255,0.5)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  />
                </div>

                {/* Sound Wave Effect */}
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-primary rounded-full"
                      animate={{
                        height: [10, 30, 10],
                      }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              <h3 className="text-3xl font-bold mb-4 text-gradient-violet">
                Your AI Investment Advisor
              </h3>
              <p className="text-lg text-muted-foreground text-center max-w-md">
                Powered by advanced emotional intelligence algorithms to guide your financial decisions
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - LIVE MARKET EMOTION (Sentiment Heatmap) */}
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
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 px-4">
              Live Market Sentiment: <span className="text-gradient-violet font-semibold">Cautious Optimism</span>
            </p>
          </motion.div>

          {/* Sentiment Heatmap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12"
          >
            {sectors.map((sector, index) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="relative group cursor-pointer"
                data-testid={`sector-${sector.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div 
                  className="absolute -inset-1 rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition-all duration-500"
                  style={{ backgroundColor: sector.color }}
                />
                <div 
                  className="relative glass-card rounded-3xl p-4 sm:p-6 lg:p-8 text-center border-2 hover-elevate transition-all duration-300"
                  style={{ borderColor: `${sector.color}40` }}
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3">
                    {sector.emoji}
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">{sector.name}</h3>
                  <p 
                    className="text-xs sm:text-sm font-semibold capitalize"
                    style={{ color: sector.color }}
                  >
                    {sector.sentiment}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Agent Insight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-xl opacity-30" />
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 lg:p-10 text-center">
              <Zap className="h-10 w-10 sm:h-12 sm:w-12 text-primary mx-auto mb-4" />
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-4 px-4">
                <span className="text-gradient-violet">"Tech shows recovery momentum,</span>
                <br className="hidden sm:block" />
                <span className="text-gradient-violet"> Energy remains volatile."</span>
              </p>
              <Button
                size="lg"
                onClick={() => setLocation("/market")}
                data-testid="button-view-full-analysis"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-2xl px-6 sm:px-8 glow hover:glow-lg transition-all duration-300 min-h-[44px]"
              >
                View Full Analysis
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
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
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 lg:p-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
                Ready to Start Your{" "}
                <span className="text-gradient">Intelligent</span> Investment Journey?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join the future of emotion-driven financial intelligence
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  size="lg"
                  onClick={() => setLocation("/market")}
                  data-testid="button-get-started"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-2xl px-12 py-6 text-lg glow hover:glow-lg transition-all duration-300"
                >
                  Get Started Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setLocation("/planner")}
                  data-testid="button-talk-to-ai"
                  className="glass border-primary/30 hover:border-primary/50 text-foreground rounded-2xl px-12 py-6 text-lg hover-elevate"
                >
                  Talk to AI Agent
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
