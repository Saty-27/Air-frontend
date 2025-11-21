import { z } from "zod";

export const companySentimentSchema = z.object({
  name: z.string(),
  sentiment: z.enum(["positive", "neutral", "negative"]),
  sentimentScore: z.number().min(-1).max(1),
  emoji: z.string(),
  summary: z.string(),
  currentPrice: z.number(),
  priceChange: z.number(),
  priceChangePercent: z.number(),
  trend: z.array(z.number()),
  news: z.array(z.object({
    title: z.string(),
    source: z.string(),
    timestamp: z.string(),
  })),
});

export const marketOverviewSchema = z.object({
  overallSentiment: z.enum(["positive", "neutral", "negative"]),
  sentimentScore: z.number(),
  emoji: z.string(),
  sentimentLabel: z.string(),
  timestamp: z.string(),
  indices: z.array(z.object({
    name: z.string(),
    value: z.number(),
    change: z.number(),
    changePercent: z.number(),
    trend: z.array(z.number()),
  })),
  sentimentTimeline: z.array(z.object({
    date: z.string(),
    emoji: z.string(),
    sentiment: z.string(),
  })),
  sectors: z.array(z.object({
    name: z.string(),
    emoji: z.string(),
    sentiment: z.string(),
    sentimentScore: z.number(),
    performance: z.number(),
  })),
});

export const portfolioHoldingSchema = z.object({
  company: z.string(),
  shares: z.number(),
  currentValue: z.number(),
  gainLoss: z.number(),
  gainLossPercent: z.number(),
  sentiment: z.string(),
});

export const portfolioAnalysisSchema = z.object({
  totalValue: z.number(),
  totalGainLoss: z.number(),
  totalGainLossPercent: z.number(),
  holdings: z.array(portfolioHoldingSchema),
  currentAllocation: z.array(z.object({
    name: z.string(),
    value: z.number(),
    percentage: z.number(),
  })),
  suggestedAllocation: z.array(z.object({
    name: z.string(),
    value: z.number(),
    percentage: z.number(),
  })),
  aiSuggestion: z.object({
    emoji: z.string(),
    sentiment: z.string(),
    message: z.string(),
    expectedGain: z.string(),
    riskLevel: z.enum(["low", "medium", "high"]),
  }),
});

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.string(),
  allocation: z.optional(z.array(z.object({
    category: z.string(),
    percentage: z.number(),
  }))),
  projectedValue: z.optional(z.string()),
  risk: z.optional(z.string()),
});

// India Tax Calculation Schemas
export const taxCalculationInputSchema = z.object({
  investmentType: z.enum(["equity", "mutualFund", "bond"]),
  purchasePrice: z.number().positive(),
  salePrice: z.number().positive(),
  quantity: z.number().positive(),
  purchaseDate: z.string(),
  saleDate: z.string(),
});

export const taxCalculationResultSchema = z.object({
  capitalGain: z.number(),
  capitalGainType: z.enum(["STCG", "LTCG"]),
  holdingPeriodDays: z.number(),
  taxableAmount: z.number(),
  taxRate: z.number(),
  taxLiability: z.number(),
  cessAmount: z.number(),
  totalTaxPayable: z.number(),
  netProceeds: z.number(),
  breakdown: z.object({
    grossProceeds: z.number(),
    costBasis: z.number(),
    capitalGain: z.number(),
    exemptionLimit: z.number(),
    taxableGain: z.number(),
    baseTax: z.number(),
    cess: z.number(),
  }),
  message: z.string(),
});

// Enhanced Market Overview Schema for India-focused features
export const enhancedMarketOverviewSchema = z.object({
  timestamp: z.string(),
  overallSentiment: z.enum(["positive", "neutral", "negative"]),
  sentimentScore: z.number(),
  
  // India Market Heat Indicators
  indiaHeat: z.object({
    nifty50: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number()),
    }),
    sensex: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number()),
    }),
    bankNifty: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number()),
    }),
    niftyMidcap: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number()),
    }),
    indiaVix: z.object({
      value: z.number(),
      status: z.enum(["low", "moderate", "elevated", "high"]),
      color: z.string(),
      description: z.string(),
    }),
  }),
  
  // Market Breadth
  marketBreadth: z.object({
    advancers: z.number(),
    decliners: z.number(),
    unchanged: z.number(),
    new52WeekHighs: z.number(),
    new52WeekLows: z.number(),
    topGainers: z.array(z.object({
      name: z.string(),
      price: z.number(),
      change: z.number(),
      changePercent: z.number(),
    })),
    topLosers: z.array(z.object({
      name: z.string(),
      price: z.number(),
      change: z.number(),
      changePercent: z.number(),
    })),
    mostActiveByVolume: z.array(z.object({
      name: z.string(),
      volume: z.string(),
      price: z.number(),
      changePercent: z.number(),
    })),
  }),
  
  // Global Markets Influence
  globalMarkets: z.array(z.object({
    name: z.string(),
    value: z.number(),
    change: z.number(),
    changePercent: z.number(),
    sparkline: z.array(z.number()),
  })),
  
  // Enhanced Sector Heatmap
  sectorHeatmap: z.array(z.object({
    name: z.string(),
    emoji: z.string(),
    performance: z.number(),
    volatility: z.string(),
    sentiment: z.string(),
    sentimentScore: z.number(),
    description: z.string(),
  })),
  
  // Top Indian Companies for Carousel
  topCompanies: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    change: z.number(),
    changePercent: z.number(),
    sparkline: z.array(z.number()),
    sentiment: z.string(),
    emoji: z.string(),
    marketCap: z.string(),
  })),
  
  // Macroeconomic Indicators
  macroIndicators: z.object({
    rbiRepoRate: z.object({
      value: z.number(),
      lastChange: z.string(),
      trend: z.string(),
    }),
    crudeOil: z.object({
      value: z.number(),
      change: z.number(),
      unit: z.string(),
    }),
    gold: z.object({
      value: z.number(),
      change: z.number(),
      unit: z.string(),
    }),
    usdInr: z.object({
      value: z.number(),
      change: z.number(),
    }),
    fiiDii: z.object({
      fii: z.object({
        value: z.number(),
        type: z.enum(["inflow", "outflow"]),
      }),
      dii: z.object({
        value: z.number(),
        type: z.enum(["inflow", "outflow"]),
      }),
    }),
  }),
  
  // AI-Generated Trending Keywords
  trendingKeywords: z.array(z.object({
    keyword: z.string(),
    sentiment: z.enum(["positive", "neutral", "negative"]),
    emoji: z.string(),
  })),
  
  // Market Historical Data for Panoramic Graph
  marketHistory: z.object({
    "1D": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
    "1W": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
    "1M": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
    "3M": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
    "6M": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
    "1Y": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
    "5Y": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number(),
    })),
  }),
});

// Modular Company Intelligence Schemas (composable, focused sections)

// 1. Core Company Info (eager load)
export const companyCoreSchema = z.object({
  name: z.string(),
  symbol: z.string(),
  sentiment: z.enum(["positive", "neutral", "negative"]),
  sentimentScore: z.number().min(-1).max(1),
  emoji: z.string(),
  currentPrice: z.number(),
  priceChange: z.number(),
  priceChangePercent: z.number(),
});

// 2. Company Overview & Business Model (eager load)
export const companyOverviewSchema = z.object({
  description: z.string(),
  industry: z.string(),
  sector: z.string(),
  founded: z.string(),
  headquarters: z.string(),
  employees: z.string(),
  website: z.string(),
  businessModel: z.string(),
});

// 3. Leadership & Founders (eager load)
export const companyLeadershipSchema = z.object({
  leadership: z.array(z.object({
    name: z.string(),
    role: z.string(),
    photoUrl: z.string().optional(),
    tenure: z.string(),
    impactSummary: z.string(),
  })),
});

// 4. Historical Price Series (separate endpoint, lazy load with pagination)
export const companyHistoricalSeriesSchema = z.object({
  ipoDate: z.string(),
  ipoPrice: z.number(),
  allTimeHigh: z.object({
    price: z.number(),
    date: z.string(),
  }),
  allTimeLow: z.object({
    price: z.number(),
    date: z.string(),
  }),
  priceHistory: z.array(z.object({
    date: z.string(),
    open: z.number(),
    high: z.number(),
    low: z.number(),
    close: z.number(),
    volume: z.number(),
    ma50: z.number().optional(),
    ma200: z.number().optional(),
  })),
  movingAverages: z.object({
    ma50: z.array(z.number()),
    ma200: z.array(z.number()),
  }),
  historicalEvents: z.array(z.object({
    date: z.string(),
    title: z.string(),
    impact: z.enum(["positive", "negative", "neutral"]),
  })),
});

// 5. Financial Health Trends (lazy load)
export const companyFinancialHealthSchema = z.object({
  revenueGrowth: z.array(z.object({ year: z.string(), value: z.number(), growth: z.number() })),
  profitTrend: z.array(z.object({ year: z.string(), value: z.number(), growth: z.number() })),
  margins: z.object({
    operating: z.array(z.number()),
    net: z.array(z.number()),
  }),
  debtToEquity: z.number(),
  currentRatio: z.number(),
  eps: z.number(),
  bookValuePerShare: z.number(),
  returnMetrics: z.object({
    roe: z.array(z.number()),
    roce: z.array(z.number()),
  }),
  cashFlow: z.array(z.number()),
});

// 6. Quarterly Results (eager load, limited to 12 quarters)
export const companyQuarterlySchema = z.object({
  results: z.array(z.object({
    quarter: z.string(),
    revenue: z.number(),
    profit: z.number(),
    ebitda: z.number(),
    expenses: z.number(),
    eps: z.number(),
    insight: z.string(),
  })),
});

// 7. Peer Comparison (lazy load)
export const companyPeerComparisonSchema = z.object({
  sector: z.string(),
  peers: z.array(z.object({
    name: z.string(),
    metrics: z.object({
      revenue: z.number(),
      peRatio: z.number(),
      volatility: z.number(),
      sentiment: z.string(),
      marketCap: z.number(),
      yearReturn: z.number(),
    }),
  })),
});

// 8. Shareholding Pattern (lazy load)
export const companyShareholdingSchema = z.object({
  current: z.object({
    promoters: z.number(),
    institutional: z.number(),
    retail: z.number(),
    others: z.number(),
  }),
  quarterlyTrend: z.array(z.object({
    quarter: z.string(),
    promoters: z.number(),
    institutional: z.number(),
    retail: z.number(),
    others: z.number(),
  })),
  topInvestors: z.array(z.object({
    name: z.string(),
    type: z.string(),
    holding: z.number(),
    shares: z.number(),
  })),
});

// 9. Risk Analysis & Red Flags (lazy load)
export const companyRiskProfileSchema = z.object({
  risks: z.array(z.object({
    category: z.string(),
    severity: z.enum(["low", "medium", "high"]),
    description: z.string(),
    mitigation: z.string(),
  })),
});

// 10. Innovation & R&D (lazy load)
export const companyInnovationSchema = z.object({
  rdSpend: z.number(),
  patents: z.number(),
  activeInitiatives: z.array(z.object({
    name: z.string(),
    description: z.string(),
    status: z.string(),
    investment: z.number(),
  })),
});

// 11. Dividends & Rewards (lazy load)
export const companyDividendsSchema = z.object({
  currentYield: z.number(),
  payoutRatio: z.number(),
  consistencyScore: z.number(),
  history: z.array(z.object({
    year: z.string(),
    dividendPerShare: z.number(),
  })),
  bonusAndSplits: z.array(z.object({
    year: z.string(),
    type: z.string(),
    ratio: z.string(),
  })),
});

// 12. Events Timeline (lazy load)
export const companyEventsSchema = z.object({
  timeline: z.array(z.object({
    date: z.string(),
    type: z.string(),
    title: z.string(),
    description: z.string(),
  })),
});

// 13. News Sentiment Heatmap (eager load, recent 7 days)
export const companyNewsSentimentSchema = z.object({
  overall: z.number(),
  daily: z.array(z.object({
    date: z.string(),
    positive: z.number(),
    neutral: z.number(),
    negative: z.number(),
    topHeadlines: z.array(z.string()),
  })),
});

// 14. Price Forecast & AI Predictions (eager load)
export const companyForecastSchema = z.object({
  shortTerm: z.object({
    horizon: z.string(),
    prediction: z.string(),
    confidence: z.number(),
    targetLow: z.number(),
    targetHigh: z.number(),
  }),
  longTerm: z.object({
    horizon: z.string(),
    prediction: z.string(),
    confidence: z.number(),
    targetLow: z.number(),
    targetHigh: z.number(),
  }),
});

// 15. Technical Indicators (lazy load)
export const companyTechnicalSchema = z.object({
  rsi: z.number(),
  macd: z.object({
    macdLine: z.number(),
    signal: z.number(),
    histogram: z.number(),
  }),
  momentumScore: z.number(),
  supportResistance: z.array(z.object({
    type: z.string(),
    price: z.number(),
  })),
  pivotPoints: z.object({
    pivot: z.number(),
    r1: z.number(),
    r2: z.number(),
    s1: z.number(),
    s2: z.number(),
  }),
});

// 16. Valuation Metrics (eager load)
export const companyValuationSchema = z.object({
  pe: z.number(),
  sectorPE: z.number(),
  peg: z.number(),
  priceToBook: z.number(),
  priceToSales: z.number(),
  fairValue: z.number(),
  intrinsicValue: z.number(),
  valuationBand: z.enum(["undervalued", "fairly valued", "overvalued"]),
  historicalPERange: z.object({
    low: z.number(),
    high: z.number(),
    median: z.number(),
  }),
});

// 17. Opportunity Meter (eager load)
export const companyOpportunitySchema = z.object({
  score: z.number(),
  recommendation: z.enum(["buy", "hold", "wait"]),
  factors: z.array(z.object({
    name: z.string(),
    impact: z.number(),
    description: z.string(),
  })),
});

// 18. Stability & Volatility Profile (eager load)
export const companyStabilitySchema = z.object({
  beta: z.number(),
  volatilityVsNifty: z.number(),
  volatilityVsSector: z.number(),
  stabilityScore: z.number(),
  riskCategory: z.enum(["safe", "moderate", "volatile"]),
});

// 19. Beginner Summary & AI Recommendation (eager load)
export const companySummarySchema = z.object({
  beginnerSummary: z.string(),
  airRecommendation: z.object({
    summary: z.string(),
    action: z.enum(["buy", "hold", "wait", "sell"]),
    reasoning: z.array(z.string()),
    suitableFor: z.array(z.string()),
  }),
});

// Composite Type: Full Company Intelligence (for frontend consumption)
export const companyIntelligenceSchema = z.object({
  core: companyCoreSchema,
  overview: companyOverviewSchema,
  leadership: companyLeadershipSchema,
  quarterly: companyQuarterlySchema,
  newsSentiment: companyNewsSentimentSchema,
  forecast: companyForecastSchema,
  valuation: companyValuationSchema,
  opportunity: companyOpportunitySchema,
  stability: companyStabilitySchema,
  summary: companySummarySchema,
});

export type CompanySentiment = z.infer<typeof companySentimentSchema>;
export type MarketOverview = z.infer<typeof marketOverviewSchema>;
export type EnhancedMarketOverview = z.infer<typeof enhancedMarketOverviewSchema>;
export type PortfolioHolding = z.infer<typeof portfolioHoldingSchema>;
export type PortfolioAnalysis = z.infer<typeof portfolioAnalysisSchema>;
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type TaxCalculationInput = z.infer<typeof taxCalculationInputSchema>;
export type TaxCalculationResult = z.infer<typeof taxCalculationResultSchema>;

// Company Intelligence exports (modular sections)
export type CompanyCore = z.infer<typeof companyCoreSchema>;
export type CompanyOverview = z.infer<typeof companyOverviewSchema>;
export type CompanyLeadership = z.infer<typeof companyLeadershipSchema>;
export type CompanyHistoricalSeries = z.infer<typeof companyHistoricalSeriesSchema>;
export type CompanyFinancialHealth = z.infer<typeof companyFinancialHealthSchema>;
export type CompanyQuarterly = z.infer<typeof companyQuarterlySchema>;
export type CompanyPeerComparison = z.infer<typeof companyPeerComparisonSchema>;
export type CompanyShareholding = z.infer<typeof companyShareholdingSchema>;
export type CompanyRiskProfile = z.infer<typeof companyRiskProfileSchema>;
export type CompanyInnovation = z.infer<typeof companyInnovationSchema>;
export type CompanyDividends = z.infer<typeof companyDividendsSchema>;
export type CompanyEvents = z.infer<typeof companyEventsSchema>;
export type CompanyNewsSentiment = z.infer<typeof companyNewsSentimentSchema>;
export type CompanyForecast = z.infer<typeof companyForecastSchema>;
export type CompanyTechnical = z.infer<typeof companyTechnicalSchema>;
export type CompanyValuation = z.infer<typeof companyValuationSchema>;
export type CompanyOpportunity = z.infer<typeof companyOpportunitySchema>;
export type CompanyStability = z.infer<typeof companyStabilitySchema>;
export type CompanySummary = z.infer<typeof companySummarySchema>;
export type CompanyIntelligence = z.infer<typeof companyIntelligenceSchema>;
