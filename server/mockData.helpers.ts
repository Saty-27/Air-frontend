// Mock Data Helper Utilities for Company Intelligence
// Generates realistic, sector-specific data with controlled variation

export function buildFinancialTrend(
  baseValue: number,
  years: number,
  growthRate: number,
  volatility: number = 0.1
): Array<{ year: string; value: number }> {
  const currentYear = new Date().getFullYear();
  const trend: Array<{ year: string; value: number }> = [];
  
  for (let i = years - 1; i >= 0; i--) {
    const year = (currentYear - i).toString();
    const randomFactor = 1 + (Math.random() - 0.5) * volatility;
    const value = baseValue * Math.pow(1 + growthRate, years - 1 - i) * randomFactor;
    trend.push({ year, value: Math.round(value * 100) / 100 });
  }
  
  return trend;
}

export function createQuarterlySeries(
  baseRevenue: number,
  quarters: number = 12,
  growthRate: number = 0.03
): Array<{
  quarter: string;
  revenue: number;
  profit: number;
  ebitda: number;
  expenses: number;
  eps: number;
  insight: string;
}> {
  const results: Array<any> = [];
  const currentYear = new Date().getFullYear();
  const currentQuarter = Math.floor((new Date().getMonth() + 3) / 3);
  
  const insights = [
    "Strong revenue growth driven by digital transformation deals",
    "Profit margins compressed due to wage inflation",
    "Exceptional performance in cloud services segment",
    "Seasonal dip in revenue, as expected in this quarter",
    "Record quarter with all-time high profit margins",
    "Expenses rose due to strategic hiring in AI/ML teams",
    "Steady growth maintaining guidance for the year",
    "Market headwinds impacted deal closures",
  ];
  
  for (let i = quarters - 1; i >= 0; i--) {
    let q = currentQuarter - i;
    let y = currentYear;
    while (q <= 0) {
      q += 4;
      y--;
    }
    
    const quarterStr = `Q${q} FY${y % 100}`;
    const revenue = baseRevenue * Math.pow(1 + growthRate, quarters - 1 - i) * (1 + (Math.random() - 0.5) * 0.1);
    const profitMargin = 0.15 + Math.random() * 0.1;
    const profit = revenue * profitMargin;
    const ebitdaMargin = 0.25 + Math.random() * 0.08;
    const ebitda = revenue * ebitdaMargin;
    const expenses = revenue - ebitda;
    const eps = profit / 100;
    
    results.push({
      quarter: quarterStr,
      revenue: Math.round(revenue),
      profit: Math.round(profit),
      ebitda: Math.round(ebitda),
      expenses: Math.round(expenses),
      eps: Math.round(eps * 100) / 100,
      insight: insights[i % insights.length],
    });
  }
  
  return results.reverse();
}

export function makeNewsHeatmap(sentiment: number): {
  overall: number;
  daily: Array<{
    date: string;
    positive: number;
    neutral: number;
    negative: number;
    topHeadlines: string[];
  }>;
} {
  const daily: Array<any> = [];
  const basePositive = sentiment > 0.5 ? 60 : sentiment > 0 ? 50 : 30;
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const positive = basePositive + (Math.random() - 0.5) * 20;
    const negative = 100 - positive - 30 - (Math.random() * 10);
    const neutral = 100 - positive - negative;
    
    daily.push({
      date: dateStr,
      positive: Math.round(positive),
      neutral: Math.round(neutral),
      negative: Math.round(negative),
      topHeadlines: [
        `Market analysis reveals ${sentiment > 0 ? "strong" : "cautious"} outlook`,
        `${sentiment > 0 ? "Positive" : "Mixed"} quarterly results announced`,
        `Industry experts ${sentiment > 0 ? "recommend" : "advise caution on"} stock`,
      ],
    });
  }
  
  return {
    overall: sentiment,
    daily,
  };
}

export function generateHistoricalPrices(
  ipoDate: string,
  ipoPrice: number,
  currentPrice: number,
  monthlyPoints: number = 240
): Array<{
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  ma50?: number;
  ma200?: number;
}> {
  const prices: Array<any> = [];
  const startDate = new Date(ipoDate);
  const endDate = new Date();
  
  // Calculate total timeline in days
  const totalDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const totalMonths = monthlyPoints;
  
  // Calculate growth factor to reach current price from IPO price
  const growthFactor = Math.pow(currentPrice / ipoPrice, 1 / totalMonths);
  
  // Generate monthly data points (except last 90 days which will be daily)
  const monthlyEndDate = new Date();
  monthlyEndDate.setDate(monthlyEndDate.getDate() - 90);
  
  for (let i = 0; i < totalMonths; i++) {
    const date = new Date(startDate);
    date.setMonth(date.getMonth() + i);
    
    // Stop monthly generation 90 days before current date
    if (date > monthlyEndDate) break;
    
    const basePrice = ipoPrice * Math.pow(growthFactor, i);
    const volatility = basePrice * 0.05;
    
    const open = basePrice + (Math.random() - 0.5) * volatility;
    const close = basePrice + (Math.random() - 0.5) * volatility;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    const volume = Math.floor((10000000 + Math.random() * 50000000));
    
    prices.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume,
    });
  }
  
  // Add recent daily data (last 90 days) - ensures chronological order
  for (let i = 90; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const basePrice = currentPrice * (1 + (Math.random() - 0.5) * 0.02);
    const volatility = basePrice * 0.02;
    
    const open = basePrice + (Math.random() - 0.5) * volatility;
    const close = basePrice + (Math.random() - 0.5) * volatility;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    const volume = Math.floor((15000000 + Math.random() * 35000000));
    
    prices.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume,
    });
  }
  
  // Sort all prices chronologically (ensures proper order)
  prices.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Calculate moving averages for prices with sufficient history
  prices.forEach((point, idx) => {
    // MA50: need at least 50 previous points (idx >= 49 means we have points 0-49 available)
    if (idx >= 49) {
      const ma50Sum = prices.slice(idx - 49, idx + 1).reduce((sum, p) => sum + p.close, 0);
      point.ma50 = Math.round((ma50Sum / 50) * 100) / 100;
    }
    // MA200: need at least 200 previous points (idx >= 199 means we have points 0-199 available)
    if (idx >= 199) {
      const ma200Sum = prices.slice(idx - 199, idx + 1).reduce((sum, p) => sum + p.close, 0);
      point.ma200 = Math.round((ma200Sum / 200) * 100) / 100;
    }
  });
  
  return prices;
}

export function buildFinancialTrendWithGrowth(
  baseValue: number,
  years: number,
  growthRate: number,
  volatility: number = 0.1
): Array<{ year: string; value: number; growth: number }> {
  const currentYear = new Date().getFullYear();
  const trend: Array<{ year: string; value: number; growth: number }> = [];
  
  let previousValue = baseValue;
  for (let i = years - 1; i >= 0; i--) {
    const year = (currentYear - i).toString();
    const randomFactor = 1 + (Math.random() - 0.5) * volatility;
    const value = baseValue * Math.pow(1 + growthRate, years - 1 - i) * randomFactor;
    const growth = i === years - 1 ? 0 : ((value - previousValue) / previousValue) * 100;
    trend.push({ year, value: Math.round(value * 100) / 100, growth: Math.round(growth * 100) / 100 });
    previousValue = value;
  }
  
  return trend;
}

export function createPeerComparison(
  sector: string,
  companyName: string,
  companyMetrics: { revenue: number; pe: number; volatility: number; sentiment: number; performance: number }
): {
  sector: string;
  peers: Array<{
    name: string;
    revenue: number;
    pe: number;
    volatility: number;
    sentimentScore: number;
    pricePerformance: number;
  }>;
} {
  const peerGroups: Record<string, string[]> = {
    "IT Services": ["Infosys", "Wipro", "HCL Tech", "Tech Mahindra"],
    "Banking": ["ICICI Bank", "Axis Bank", "Kotak Mahindra", "SBI"],
    "Conglomerate": ["Adani Enterprises", "ITC", "Mahindra Group", "Aditya Birla"],
  };
  
  const peers = (peerGroups[sector] || []).slice(0, 4).map(peerName => ({
    name: peerName,
    revenue: companyMetrics.revenue * (0.5 + Math.random() * 1.5),
    pe: companyMetrics.pe * (0.8 + Math.random() * 0.4),
    volatility: companyMetrics.volatility * (0.7 + Math.random() * 0.6),
    sentimentScore: companyMetrics.sentiment + (Math.random() - 0.5) * 0.4,
    pricePerformance: companyMetrics.performance + (Math.random() - 0.5) * 20,
  }));
  
  return {
    sector,
    peers,
  };
}
