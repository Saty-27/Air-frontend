import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { 
  Brain, 
  Zap, 
  BarChart3, 
  TrendingUp,
  Menu, 
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AIRLandingSimple() {
  const [, setLocation] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Simple Navigation */}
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
              <div className="h-12 w-12 sm:h-16 sm:w-16 relative z-10 flex items-center justify-center">
                <Brain className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              </div>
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
                <Brain className="h-5 w-5 mr-2" />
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
    </div>
  );
}