import type { Express } from "express";
import { createServer, type Server } from "http";
import { 
  getCompanyData, 
  getMarketData, 
  getEnhancedMarketData, 
  getChatResponse,
  getCompanyIntelligence,
  getCompanyHistoricalData,
  getCompanyFinancialHealth,
  getCompanyPeerComparison,
  getCompanyShareholding,
  getCompanyRisks,
  getCompanyInnovation,
  getCompanyDividends,
  getCompanyEvents,
  getCompanyTechnical,
  generateCompanyIntelligencePacket
} from "./mockData";
import type { PortfolioAnalysis, TaxCalculationResult } from "@shared/schema";
import { taxCalculationInputSchema } from "@shared/schema";

// Add the AI query response type
interface AIQueryResponse {
  jsonResponse: {
    summary: string;
    context: {
      fundamentals: Record<string, number>;
      technical: Record<string, any>;
      sentiment: Record<string, number>;
    };
    scores: Record<string, number>;
    charts: {
      priceSeries?: Array<{ts: number; close: number}>;
      allocationSeries?: Array<{label: string; value: number}>;
      projectionSeries?: Array<{period: string; best: number; likely: number; worst: number}>;
    };
    moves: Array<{
      id: string;
      action: string;
      target: string;
      amountPercent: number;
      rationale: string;
      impact: string;
    }>;
    execution?: {
      planId: string;
      steps: Array<{broker: string; symbol: string; action: string; qty: number; type: string}>;
      preflight: Record<string, any>;
    };
    warnings: string[];
    actions: Array<{label: string; token: string}>;
  };
  humanText: string;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Legacy sentiment endpoint (kept for backward compatibility)
  app.get("/api/company/:name", (req, res) => {
    const companyName = req.params.name;
    const companyData = getCompanyData(companyName);
    
    if (!companyData) {
      return res.status(404).json({ error: "Company not found" });
    }
    
    res.json(companyData);
  });

  // Company Intelligence - Core (Eager-load)
  app.get("/api/intelligence/:symbol", (req, res) => {
    const symbol = req.params.symbol;
    const intelligence = getCompanyIntelligence(symbol);
    
    if (!intelligence) {
      return res.status(404).json({ error: "Company intelligence not found" });
    }
    
    res.json(intelligence);
  });

  // Company Intelligence - Historical Data (Lazy-load)
  app.get("/api/intelligence/:symbol/historical", (req, res) => {
    const symbol = req.params.symbol;
    const historical = getCompanyHistoricalData(symbol);
    
    if (!historical) {
      return res.status(404).json({ error: "Historical data not found" });
    }
    
    res.json(historical);
  });

  // Company Intelligence - Financial Health (Lazy-load)
  app.get("/api/intelligence/:symbol/financials", (req, res) => {
    const symbol = req.params.symbol;
    const financials = getCompanyFinancialHealth(symbol);
    
    if (!financials) {
      return res.status(404).json({ error: "Financial data not found" });
    }
    
    res.json(financials);
  });

  // Company Intelligence - Peer Comparison (Lazy-load)
  app.get("/api/intelligence/:symbol/peers", (req, res) => {
    const symbol = req.params.symbol;
    const peers = getCompanyPeerComparison(symbol);
    
    if (!peers) {
      return res.status(404).json({ error: "Peer comparison data not found" });
    }
    
    res.json(peers);
  });

  // Company Intelligence - Shareholding Pattern (Lazy-load)
  app.get("/api/intelligence/:symbol/shareholding", (req, res) => {
    const symbol = req.params.symbol;
    const shareholding = getCompanyShareholding(symbol);
    
    if (!shareholding) {
      return res.status(404).json({ error: "Shareholding data not found" });
    }
    
    res.json(shareholding);
  });

  // Company Intelligence - Risk Profile (Lazy-load)
  app.get("/api/intelligence/:symbol/risks", (req, res) => {
    const symbol = req.params.symbol;
    const risks = getCompanyRisks(symbol);
    
    if (!risks) {
      return res.status(404).json({ error: "Risk data not found" });
    }
    
    res.json(risks);
  });

  // Company Intelligence - Innovation & R&D (Lazy-load)
  app.get("/api/intelligence/:symbol/innovation", (req, res) => {
    const symbol = req.params.symbol;
    const innovation = getCompanyInnovation(symbol);
    
    if (!innovation) {
      return res.status(404).json({ error: "Innovation data not found" });
    }
    
    res.json(innovation);
  });

  // Company Intelligence - Dividends (Lazy-load)
  app.get("/api/intelligence/:symbol/dividends", (req, res) => {
    const symbol = req.params.symbol;
    const dividends = getCompanyDividends(symbol);
    
    if (!dividends) {
      return res.status(404).json({ error: "Dividend data not found" });
    }
    
    res.json(dividends);
  });

  // Company Intelligence - Events Timeline (Lazy-load)
  app.get("/api/intelligence/:symbol/events", (req, res) => {
    const symbol = req.params.symbol;
    const events = getCompanyEvents(symbol);
    
    if (!events) {
      return res.status(404).json({ error: "Events data not found" });
    }
    
    res.json(events);
  });

  // Company Intelligence - Technical Indicators (Lazy-load)
  app.get("/api/intelligence/:symbol/technical", (req, res) => {
    const symbol = req.params.symbol;
    const technical = getCompanyTechnical(symbol);
    
    if (!technical) {
      return res.status(404).json({ error: "Technical data not found" });
    }
    
    res.json(technical);
  });

  // Company Intelligence Packet - New endpoint for AI analysis
  app.post("/api/intelligence/packet", (req, res) => {
    try {
      const companyData = req.body;
      
      // Validate required fields
      if (!companyData.company_name || !companyData.symbol) {
        return res.status(400).json({ error: "Company name and symbol are required" });
      }
      
      // Generate Company Intelligence Packet
      const intelligencePacket = generateCompanyIntelligencePacket(companyData);
      res.json(intelligencePacket);
    } catch (error) {
      console.error("Error generating intelligence packet:", error);
      res.status(500).json({ error: "Failed to generate intelligence packet" });
    }
  });

  app.get("/api/market", (req, res) => {
    const marketData = getMarketData();
    res.json(marketData);
  });

  app.get("/api/market/enhanced", (req, res) => {
    const enhancedMarketData = getEnhancedMarketData();
    res.json(enhancedMarketData);
  });

  app.post("/api/portfolio", (req, res) => {
    const { holdings } = req.body;
    
    if (!holdings || !Array.isArray(holdings) || holdings.length === 0) {
      return res.status(400).json({ error: "Holdings are required" });
    }

    const totalValue = holdings.reduce((sum, h) => sum + (h.shares * h.value), 0);
    
    const portfolioAnalysis: PortfolioAnalysis = {
      totalValue: totalValue,
      totalGainLoss: totalValue * 0.08,
      totalGainLossPercent: 8.0,
      holdings: holdings.map((h) => ({
        company: h.company,
        shares: h.shares,
        currentValue: h.shares * h.value,
        gainLoss: (h.shares * h.value) * 0.12,
        gainLossPercent: 12.0,
        sentiment: "positive",
      })),
      currentAllocation: [
        { name: "Technology", value: totalValue * 0.45, percentage: 45 },
        { name: "Finance", value: totalValue * 0.30, percentage: 30 },
        { name: "Energy", value: totalValue * 0.25, percentage: 25 },
      ],
      suggestedAllocation: [
        { name: "Technology", value: totalValue * 0.40, percentage: 40 },
        { name: "Finance", value: totalValue * 0.25, percentage: 25 },
        { name: "FMCG", value: totalValue * 0.25, percentage: 25 },
        { name: "Healthcare", value: totalValue * 0.10, percentage: 10 },
      ],
      aiSuggestion: {
        emoji: "💡",
        sentiment: "Optimistic",
        message: "Your portfolio shows strong tech exposure. Consider diversifying into FMCG and Healthcare sectors for better stability and consistent growth.",
        expectedGain: "12% higher stability with 8-10% annual returns",
        riskLevel: "medium",
      },
    };

    res.json(portfolioAnalysis);
  });

  app.post("/api/planner", (req, res) => {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = getChatResponse(message);
    res.json(response);
  });

  app.post("/api/tax-calculator", (req, res) => {
    const validation = taxCalculationInputSchema.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({ error: "Invalid input", details: validation.error });
    }

    const { investmentType, purchasePrice, salePrice, quantity, purchaseDate, saleDate } = validation.data;
    
    const purchase = new Date(purchaseDate);
    const sale = new Date(saleDate);
    
    if (isNaN(purchase.getTime()) || isNaN(sale.getTime())) {
      return res.status(400).json({ error: "Invalid date format. Please use YYYY-MM-DD format." });
    }
    
    if (sale <= purchase) {
      return res.status(400).json({ error: "Sale date must be after purchase date." });
    }
    
    const holdingPeriodDays = Math.floor((sale.getTime() - purchase.getTime()) / (1000 * 60 * 60 * 24));
    
    const grossProceeds = salePrice * quantity;
    const costBasis = purchasePrice * quantity;
    const capitalGain = grossProceeds - costBasis;
    
    let isLongTerm = false;
    let taxRate = 0;
    let exemptionLimit = 0;
    
    if (investmentType === "equity") {
      isLongTerm = holdingPeriodDays >= 365;
      if (isLongTerm) {
        taxRate = 12.5;
        exemptionLimit = 125000;
      } else {
        taxRate = 20;
      }
    } else if (investmentType === "mutualFund") {
      isLongTerm = holdingPeriodDays >= 365;
      if (isLongTerm) {
        taxRate = 12.5;
        exemptionLimit = 125000;
      } else {
        taxRate = 20;
      }
    } else if (investmentType === "bond") {
      isLongTerm = holdingPeriodDays >= 1095;
      taxRate = isLongTerm ? 12.5 : 20;
    }
    
    const taxableGain = isLongTerm 
      ? Math.max(0, capitalGain - exemptionLimit) 
      : Math.max(0, capitalGain);
    const baseTax = (taxableGain * taxRate) / 100;
    const cess = baseTax * 0.04;
    const totalTax = baseTax + cess;
    const netProceeds = grossProceeds - costBasis - totalTax;
    
    const round = (num: number) => Math.round(num * 100) / 100;
    
    const result: TaxCalculationResult = {
      capitalGain: round(capitalGain),
      capitalGainType: isLongTerm ? "LTCG" : "STCG",
      holdingPeriodDays,
      taxableAmount: round(taxableGain),
      taxRate,
      taxLiability: round(baseTax),
      cessAmount: round(cess),
      totalTaxPayable: round(totalTax),
      netProceeds: round(netProceeds),
      breakdown: {
        grossProceeds: round(grossProceeds),
        costBasis: round(costBasis),
        capitalGain: round(capitalGain),
        exemptionLimit: round(exemptionLimit),
        taxableGain: round(taxableGain),
        baseTax: round(baseTax),
        cess: round(cess),
      },
      message: isLongTerm 
        ? `Long Term Capital Gain (LTCG): Held for ${holdingPeriodDays} days. Tax rate: ${taxRate}% on gains above ₹${exemptionLimit.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : `Short Term Capital Gain (STCG): Held for ${holdingPeriodDays} days. Tax rate: ${taxRate}% on total gains`,
    };

    res.json(result);
  });

  // Add the new AI query endpoint
  app.post("/api/ai/query", (req, res) => {
    try {
      const { userId, sessionId, text, context } = req.body;
      
      // Mock AI response based on the specification
      const mockAIResponse: AIQueryResponse = {
        jsonResponse: {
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
        },
        humanText: "Summary: Buy 3% allocation into TCS as a core long-term position. Fundamentals are strong; technical momentum is mild. Risk: moderate. Confidence: 72/100. Would you like me to execute this plan? [Execute m1] [Show more]"
      };

      res.json(mockAIResponse);
    } catch (error) {
      console.error("Error processing AI query:", error);
      res.status(500).json({ error: "Failed to process AI query" });
    }
  });

  // Add portfolio scan endpoint
  app.get("/api/portfolio/scan", (req, res) => {
    try {
      const { userId } = req.query;
      
      // Mock portfolio scan data
      const portfolioData = {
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
        holdings: [
          { symbol: "TCS", name: "Tata Consultancy Services", value: 500000, shares: 120, price: 4166.67 },
          { symbol: "INFY", name: "Infosys", value: 300000, shares: 200, price: 1500 },
          { symbol: "HDFC", name: "HDFC Bank", value: 250000, shares: 150, price: 1666.67 },
          { symbol: "RELIANCE", name: "Reliance Industries", value: 200000, shares: 70, price: 2857.14 }
        ],
        allocations: {
          "Information Technology": 42,
          "Financial Services": 25,
          "Energy": 15,
          "Consumer Goods": 10,
          "Others": 8
        }
      };

      res.json(portfolioData);
    } catch (error) {
      console.error("Error scanning portfolio:", error);
      res.status(500).json({ error: "Failed to scan portfolio" });
    }
  });

  // Add execute endpoint
  app.post("/api/execute", (req, res) => {
    try {
      const { userId, planId, steps, dryRun } = req.body;
      
      // Mock execution response
      const brokersImpacted = steps.map((step: any) => step.broker)
        .filter((value: string, index: number, self: string[]) => self.indexOf(value) === index);
      
      const executionResponse = {
        status: "success",
        preflight: {
          cashRequired: steps.reduce((sum: number, step: any) => sum + (step.qty * 3654), 0),
          slippageEstimate: 0.002,
          brokersImpacted: brokersImpacted
        },
        executionId: `exec-${Date.now()}`,
        message: dryRun 
          ? "Dry run completed successfully. No actual trades were executed." 
          : "Execution completed successfully."
      };

      res.json(executionResponse);
    } catch (error) {
      console.error("Error executing plan:", error);
      res.status(500).json({ status: "failed", error: "Failed to execute plan" });
    }
  });

  // Add broker OAuth endpoint
  app.get("/api/broker/oauth", (req, res) => {
    try {
      const { provider, userId } = req.query;
      
      // Mock OAuth URL
      const oauthUrl = `https://oauth.example.com/auth?provider=${provider}&userId=${userId}&redirect_uri=http://localhost:3002/callback`;
      
      res.json({ oauthUrl });
    } catch (error) {
      console.error("Error generating OAuth URL:", error);
      res.status(500).json({ error: "Failed to generate OAuth URL" });
    }
  });

  // Add market series endpoint
  app.get("/api/market/series", (req, res) => {
    try {
      const { symbol, period } = req.query;
      
      // Generate mock price series data
      const priceSeries = [];
      const now = Math.floor(Date.now() / 1000);
      let points = 0;
      
      switch (period) {
        case '1m': points = 30; break;
        case '3m': points = 90; break;
        case '1y': points = 365; break;
        default: points = 30;
      }
      
      let basePrice = 3654;
      for (let i = points; i >= 0; i--) {
        const ts = now - (i * 86400); // 86400 seconds in a day
        const volatility = basePrice * 0.02;
        const close = basePrice + (Math.random() - 0.5) * volatility;
        basePrice = close;
        
        priceSeries.push({
          ts,
          open: close * (0.995 + Math.random() * 0.01),
          high: close * (1 + Math.random() * 0.02),
          low: close * (0.98 + Math.random() * 0.02),
          close,
          volume: Math.floor(1000000 + Math.random() * 5000000)
        });
      }

      res.json({ priceSeries });
    } catch (error) {
      console.error("Error fetching market series:", error);
      res.status(500).json({ error: "Failed to fetch market series" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
