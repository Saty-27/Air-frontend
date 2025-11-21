import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, Plus, TrendingUp, TrendingDown, Trash2, Zap, PieChartIcon, Target, Calculator, IndianRupee } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FloatingParticles } from "@/components/FloatingParticles";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { PortfolioAnalysis, TaxCalculationResult } from "@shared/schema";

const formatINR = (value: number): string => {
  return value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export default function Portfolio() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [holdings, setHoldings] = useState<Array<{ company: string; shares: number; value: number }>>([]);
  const [newHolding, setNewHolding] = useState({ company: "", shares: "", value: "" });

  const [analysis, setAnalysis] = useState<PortfolioAnalysis | null>(null);
  
  const [taxCalc, setTaxCalc] = useState({
    investmentType: "equity" as "equity" | "mutualFund" | "bond",
    purchasePrice: "",
    salePrice: "",
    quantity: "",
    purchaseDate: "",
    saleDate: "",
  });
  const [taxResult, setTaxResult] = useState<TaxCalculationResult | null>(null);

  const analyzeMutation = useMutation({
    mutationFn: async (data: typeof holdings) => {
      const response = await apiRequest("POST", "/api/portfolio", { holdings: data });
      return response.json() as Promise<PortfolioAnalysis>;
    },
    onSuccess: (response) => {
      setAnalysis(response);
      toast({
        title: "Portfolio Analyzed",
        description: "AI suggestions are ready!",
      });
    },
  });

  const taxCalcMutation = useMutation({
    mutationFn: async (data: typeof taxCalc) => {
      const response = await apiRequest("POST", "/api/tax-calculator", {
        investmentType: data.investmentType,
        purchasePrice: parseFloat(data.purchasePrice),
        salePrice: parseFloat(data.salePrice),
        quantity: parseFloat(data.quantity),
        purchaseDate: data.purchaseDate,
        saleDate: data.saleDate,
      });
      return response.json() as Promise<TaxCalculationResult>;
    },
    onSuccess: (response) => {
      setTaxResult(response);
      toast({
        title: "Tax Calculated",
        description: response.message,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Calculation Error",
        description: error.message || "Failed to calculate tax",
        variant: "destructive",
      });
    },
  });

  const handleAddHolding = () => {
    if (newHolding.company && newHolding.shares && newHolding.value) {
      const holding = {
        company: newHolding.company,
        shares: parseFloat(newHolding.shares),
        value: parseFloat(newHolding.value),
      };
      setHoldings([...holdings, holding]);
      setNewHolding({ company: "", shares: "", value: "" });
    }
  };

  const handleRemoveHolding = (index: number) => {
    setHoldings(holdings.filter((_, i) => i !== index));
  };

  const handleAnalyze = () => {
    if (holdings.length > 0) {
      analyzeMutation.mutate(holdings);
    } else {
      toast({
        title: "No Holdings",
        description: "Please add at least one holding to analyze.",
        variant: "destructive",
      });
    }
  };

  const handleTaxCalculate = () => {
    if (taxCalc.purchasePrice && taxCalc.salePrice && taxCalc.quantity && taxCalc.purchaseDate && taxCalc.saleDate) {
      taxCalcMutation.mutate(taxCalc);
    } else {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to calculate tax.",
        variant: "destructive",
      });
    }
  };

  const COLORS = ["#6C63FF", "#00F5A0", "#FF6B9D", "#FFA500", "#00D4FF"];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "from-emerald-400 to-teal-400";
      case "high": return "from-rose-400 to-red-400";
      default: return "from-amber-400 to-yellow-400";
    }
  };

  const getRiskPercentage = (risk: string) => {
    switch (risk) {
      case "low": return 30;
      case "high": return 90;
      default: return 60;
    }
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
      <FloatingParticles />
      
      {/* Back Button */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/")}
          data-testid="button-back"
          className="glass px-6 hover-elevate"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 sm:space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 orbitron-font neon-text">Portfolio Analyzer</h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl sm:max-w-2xl mx-auto">
            Add your holdings and get AI-powered rebalancing suggestions with emotion-driven insights
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6">
            {/* Add Holdings Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Plus className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold orbitron-font">Add Holdings</h2>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setLocation("/my-holdings")}
                  className="text-xs"
                >
                  Try Enhanced Version
                </Button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <Input
                    placeholder="Company"
                    value={newHolding.company}
                    onChange={(e) => setNewHolding({ ...newHolding, company: e.target.value })}
                    data-testid="input-company"
                    className="glass text-sm sm:text-base"
                  />
                  <Input
                    type="number"
                    placeholder="Shares"
                    value={newHolding.shares}
                    onChange={(e) => setNewHolding({ ...newHolding, shares: e.target.value })}
                    data-testid="input-shares"
                    className="glass text-sm sm:text-base"
                  />
                  <Input
                    type="number"
                    placeholder="Value ($)"
                    value={newHolding.value}
                    onChange={(e) => setNewHolding({ ...newHolding, value: e.target.value })}
                    data-testid="input-value"
                    className="glass text-sm sm:text-base"
                  />
                </div>
                <Button 
                  onClick={handleAddHolding} 
                  className="w-full neon-glow"
                  data-testid="button-add-holding"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Holding
                </Button>
              </div>
            </motion.div>

            {/* Holdings List */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card rounded-3xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <PieChartIcon className="h-6 w-6 text-secondary" />
                <h2 className="text-2xl font-bold orbitron-font">Your Holdings</h2>
              </div>
              
              {holdings.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-7xl mb-6">💼</div>
                  <p className="text-muted-foreground text-lg mb-2">No holdings yet</p>
                  <p className="text-sm text-muted-foreground">
                    Add your investments above to get started
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {holdings.map((holding, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="glass rounded-2xl p-4 flex items-center justify-between hover-elevate transition-all"
                      data-testid={`holding-item-${index}`}
                    >
                      <div>
                        <p className="font-semibold text-lg">{holding.company}</p>
                        <p className="text-sm text-muted-foreground">
                          {holding.shares} shares @ ${holding.value.toFixed(2)}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveHolding(index)}
                        data-testid={`button-remove-${index}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  ))}
                  
                  <Button 
                    onClick={handleAnalyze} 
                    className="w-full mt-4 neon-glow"
                    disabled={analyzeMutation.isPending}
                    data-testid="button-analyze"
                  >
                    {analyzeMutation.isPending ? "Analyzing..." : "Get AI Suggestions"}
                  </Button>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column - Analysis */}
          <div className="space-y-6">
            {analysis && analysis.totalValue !== undefined ? (
              <>
                {/* Portfolio Summary */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-3xl opacity-20 blur-2xl group-hover:opacity-40 transition-all duration-500" />
                  <div className="relative glass-card rounded-3xl p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold orbitron-font">Portfolio Summary</h2>
                      <motion.div
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: "spring" }}
                        className="text-6xl"
                        data-testid="portfolio-emoji"
                      >
                        {(analysis.totalGainLossPercent ?? 0) >= 5 ? "😄" : (analysis.totalGainLossPercent ?? 0) >= 0 ? "😊" : (analysis.totalGainLossPercent ?? 0) >= -5 ? "😐" : "😕"}
                      </motion.div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Total Value</p>
                        <p className="text-5xl font-bold font-mono neon-text" data-testid="text-total-value">
                          ${analysis.totalValue.toFixed(2)}
                        </p>
                      </div>
                      <div className={`flex items-center gap-2 ${(analysis.totalGainLoss ?? 0) >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {(analysis.totalGainLoss ?? 0) >= 0 ? (
                          <TrendingUp className="h-6 w-6" />
                        ) : (
                          <TrendingDown className="h-6 w-6" />
                        )}
                        <span className="text-2xl font-semibold font-mono" data-testid="text-total-gain-loss">
                          {(analysis.totalGainLoss ?? 0) >= 0 ? "+" : ""}${(analysis.totalGainLoss ?? 0).toFixed(2)} ({(analysis.totalGainLossPercent ?? 0).toFixed(2)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Risk Meter */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="glass-card rounded-3xl p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Target className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold orbitron-font">Risk Analysis</h2>
                  </div>
                  
                  <div className="relative h-4 bg-white/5 rounded-full overflow-hidden mb-4">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${getRiskColor(analysis.aiSuggestion?.riskLevel ?? "medium")} neon-glow`}
                      initial={{ width: 0 }}
                      animate={{ width: `${getRiskPercentage(analysis.aiSuggestion?.riskLevel ?? "medium")}%` }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-emerald-400">Low Risk</span>
                    <span className={`font-bold text-lg bg-gradient-to-r ${getRiskColor(analysis.aiSuggestion?.riskLevel ?? "medium")} bg-clip-text text-transparent`}>
                      {(analysis.aiSuggestion?.riskLevel ?? "medium").toUpperCase()}
                    </span>
                    <span className="text-rose-400">High Risk</span>
                  </div>
                </motion.div>

                {/* Pie Charts Side by Side */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="glass-card rounded-3xl p-8"
                >
                  <h2 className="text-2xl font-bold orbitron-font mb-6 text-center">Allocation Comparison</h2>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-4 text-center text-muted-foreground">Current</h4>
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={analysis.currentAllocation ?? []}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="percentage"
                            label={(entry) => `${entry.percentage}%`}
                          >
                            {(analysis.currentAllocation ?? []).map((entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={COLORS[index % COLORS.length]}
                                style={{
                                  filter: `drop-shadow(0 0 8px ${COLORS[index % COLORS.length]}80)`,
                                }}
                              />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: "rgba(12, 14, 26, 0.95)",
                              border: "1px solid rgba(108, 99, 255, 0.3)",
                              borderRadius: "12px",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-4 text-center text-secondary">Suggested</h4>
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={analysis.suggestedAllocation ?? []}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="percentage"
                            label={(entry) => `${entry.percentage}%`}
                          >
                            {(analysis.suggestedAllocation ?? []).map((entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={COLORS[index % COLORS.length]}
                                style={{
                                  filter: `drop-shadow(0 0 8px ${COLORS[index % COLORS.length]}80)`,
                                }}
                              />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: "rgba(12, 14, 26, 0.95)",
                              border: "1px solid rgba(108, 99, 255, 0.3)",
                              borderRadius: "12px",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>

                {/* AI Agent Advice */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary rounded-3xl opacity-30 blur-2xl group-hover:opacity-50 transition-all duration-500 animate-pulse" />
                  <div className="relative glass-card rounded-3xl p-8 border-2 border-primary/20" data-testid="agent-portfolio-bubble">
                    <div className="flex items-start gap-6">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                        whileHover={{ rotate: 360 }}
                        className="relative flex-shrink-0"
                      >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-glow">
                          <Zap className="h-8 w-8 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse" />
                      </motion.div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-2xl font-bold orbitron-font">A.I.R. Portfolio Advisor</h3>
                          <motion.div
                            className="w-2 h-2 rounded-full bg-secondary"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        </div>
                        
                        <div className="space-y-4">
                          <div className="text-center glass rounded-2xl p-6">
                            <div className="text-6xl mb-4">{analysis.aiSuggestion?.emoji ?? "💡"}</div>
                            <Badge variant="secondary" className="mb-4 neon-glow">
                              {analysis.aiSuggestion?.sentiment ?? "Analyzing"}
                            </Badge>
                            <p className="text-lg mb-4" data-testid="text-ai-message">
                              {analysis.aiSuggestion?.message ?? "Analyzing your portfolio..."}
                            </p>
                            <div className="flex items-center justify-center gap-2 text-sm">
                              <span className="text-muted-foreground">Expected Gain:</span>
                              <span className="font-semibold text-emerald-400" data-testid="text-expected-gain">
                                {analysis.aiSuggestion?.expectedGain ?? "Calculating..."}
                              </span>
                            </div>
                          </div>
                          
                          <p className="leading-relaxed text-base" data-testid="agent-portfolio-advice">
                            {analysis.aiSuggestion?.message ?? "Your portfolio analysis is complete. Consider the suggested allocation for better diversification and risk management."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="glass-card rounded-3xl p-12 text-center"
              >
                <div className="text-8xl mb-6">📊</div>
                <h3 className="text-2xl font-bold mb-3 orbitron-font">Ready for Analysis</h3>
                <p className="text-muted-foreground text-lg">
                  Add your holdings and click "Get AI Suggestions" to see personalized recommendations
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* India Tax Calculator Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-3 orbitron-font neon-text">India Capital Gains Tax Calculator</h2>
            <p className="text-lg text-muted-foreground">Calculate STCG & LTCG tax liability for Indian markets</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left - Input Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card rounded-3xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold orbitron-font">Transaction Details</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Investment Type</label>
                  <Select
                    value={taxCalc.investmentType}
                    onValueChange={(value: "equity" | "mutualFund" | "bond") =>
                      setTaxCalc({ ...taxCalc, investmentType: value })
                    }
                  >
                    <SelectTrigger className="glass" data-testid="select-investment-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equity">Equity / Listed Shares</SelectItem>
                      <SelectItem value="mutualFund">Equity Mutual Funds</SelectItem>
                      <SelectItem value="bond">Bonds / Debt Funds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Purchase Price (₹)</p>
                    <Input
                      type="number"
                      placeholder="1000"
                      value={taxCalc.purchasePrice}
                      onChange={(e) => setTaxCalc({ ...taxCalc, purchasePrice: e.target.value })}
                      data-testid="input-purchase-price"
                      className="glass text-sm"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Sale Price (₹)</p>
                    <Input
                      type="number"
                      placeholder="1200"
                      value={taxCalc.salePrice}
                      onChange={(e) => setTaxCalc({ ...taxCalc, salePrice: e.target.value })}
                      data-testid="input-sale-price"
                      className="glass text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Quantity</label>
                  <Input
                    type="number"
                    placeholder="100"
                    value={taxCalc.quantity}
                    onChange={(e) => setTaxCalc({ ...taxCalc, quantity: e.target.value })}
                    data-testid="input-quantity"
                    className="glass"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Purchase Date</p>
                    <Input
                      type="date"
                      value={taxCalc.purchaseDate}
                      onChange={(e) => setTaxCalc({ ...taxCalc, purchaseDate: e.target.value })}
                      data-testid="input-purchase-date"
                      className="glass text-sm"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Sale Date</p>
                    <Input
                      type="date"
                      value={taxCalc.saleDate}
                      onChange={(e) => setTaxCalc({ ...taxCalc, saleDate: e.target.value })}
                      data-testid="input-sale-date"
                      className="glass text-sm"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleTaxCalculate}
                  className="w-full neon-glow mt-4"
                  disabled={taxCalcMutation.isPending}
                  data-testid="button-calculate-tax"
                >
                  {taxCalcMutation.isPending ? "Calculating..." : "Calculate Tax"}
                </Button>
              </div>
            </motion.div>

            {/* Right - Results */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              {taxResult ? (
                <>
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-3xl opacity-20 blur-2xl group-hover:opacity-40 transition-all duration-500" />
                    <div className="relative glass-card rounded-3xl p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <IndianRupee className="h-6 w-6 text-secondary" />
                        <h3 className="text-2xl font-bold orbitron-font">Tax Summary</h3>
                      </div>

                      <div className="space-y-6">
                        <div className="text-center p-6 glass rounded-2xl">
                          <Badge
                            variant={taxResult.capitalGainType === "LTCG" ? "default" : "secondary"}
                            className="mb-4 neon-glow text-lg px-4 py-2"
                            data-testid="badge-gain-type"
                          >
                            {taxResult.capitalGainType}
                          </Badge>
                          <p className="text-sm text-muted-foreground mb-2">Holding Period</p>
                          <p className="text-3xl font-bold mb-4">{taxResult.holdingPeriodDays} days</p>
                          <p className="text-sm leading-relaxed" data-testid="text-tax-message">
                            {taxResult.message}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="glass rounded-2xl p-4">
                            <p className="text-sm text-muted-foreground mb-2">Capital Gain</p>
                            <p className={`text-2xl font-bold font-mono ${taxResult.capitalGain >= 0 ? "text-emerald-400" : "text-rose-400"}`} data-testid="text-capital-gain">
                              ₹{formatINR(taxResult.capitalGain)}
                            </p>
                          </div>
                          <div className="glass rounded-2xl p-4">
                            <p className="text-sm text-muted-foreground mb-2">Tax Rate</p>
                            <p className="text-2xl font-bold font-mono neon-text" data-testid="text-tax-rate">
                              {taxResult.taxRate}%
                            </p>
                          </div>
                          <div className="glass rounded-2xl p-4">
                            <p className="text-sm text-muted-foreground mb-2">Tax Liability</p>
                            <p className="text-2xl font-bold font-mono text-amber-400" data-testid="text-tax-liability">
                              ₹{formatINR(taxResult.taxLiability)}
                            </p>
                          </div>
                          <div className="glass rounded-2xl p-4">
                            <p className="text-sm text-muted-foreground mb-2">Cess (4%)</p>
                            <p className="text-2xl font-bold font-mono text-amber-400" data-testid="text-cess">
                              ₹{formatINR(taxResult.cessAmount)}
                            </p>
                          </div>
                        </div>

                        <div className="glass rounded-2xl p-6 border-2 border-primary/30">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-lg font-semibold">Total Tax Payable</p>
                            <p className="text-3xl font-bold font-mono text-rose-400" data-testid="text-total-tax">
                              ₹{formatINR(taxResult.totalTaxPayable)}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <p className="text-muted-foreground">After-Tax Profit/Loss</p>
                            <p className={`text-xl font-semibold ${taxResult.netProceeds >= 0 ? "text-emerald-400" : "text-rose-400"}`} data-testid="text-net-proceeds">
                              {taxResult.netProceeds >= 0 ? "+" : ""}₹{formatINR(taxResult.netProceeds)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="glass-card rounded-3xl p-12 text-center">
                  <div className="text-8xl mb-6">🧮</div>
                  <h3 className="text-2xl font-bold mb-3 orbitron-font">Ready to Calculate</h3>
                  <p className="text-muted-foreground text-lg">
                    Enter transaction details to calculate your India capital gains tax liability
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
