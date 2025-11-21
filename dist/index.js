// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/mockData.helpers.ts
function createQuarterlySeries(baseRevenue, quarters = 12, growthRate = 0.03) {
  const results = [];
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const currentQuarter = Math.floor(((/* @__PURE__ */ new Date()).getMonth() + 3) / 3);
  const insights = [
    "Strong revenue growth driven by digital transformation deals",
    "Profit margins compressed due to wage inflation",
    "Exceptional performance in cloud services segment",
    "Seasonal dip in revenue, as expected in this quarter",
    "Record quarter with all-time high profit margins",
    "Expenses rose due to strategic hiring in AI/ML teams",
    "Steady growth maintaining guidance for the year",
    "Market headwinds impacted deal closures"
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
      insight: insights[i % insights.length]
    });
  }
  return results.reverse();
}
function makeNewsHeatmap(sentiment) {
  const daily = [];
  const basePositive = sentiment > 0.5 ? 60 : sentiment > 0 ? 50 : 30;
  for (let i = 6; i >= 0; i--) {
    const date = /* @__PURE__ */ new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const positive = basePositive + (Math.random() - 0.5) * 20;
    const negative = 100 - positive - 30 - Math.random() * 10;
    const neutral = 100 - positive - negative;
    daily.push({
      date: dateStr,
      positive: Math.round(positive),
      neutral: Math.round(neutral),
      negative: Math.round(negative),
      topHeadlines: [
        `Market analysis reveals ${sentiment > 0 ? "strong" : "cautious"} outlook`,
        `${sentiment > 0 ? "Positive" : "Mixed"} quarterly results announced`,
        `Industry experts ${sentiment > 0 ? "recommend" : "advise caution on"} stock`
      ]
    });
  }
  return {
    overall: sentiment,
    daily
  };
}
function generateHistoricalPrices(ipoDate, ipoPrice, currentPrice, monthlyPoints = 240) {
  const prices = [];
  const startDate = new Date(ipoDate);
  const endDate = /* @__PURE__ */ new Date();
  const totalDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1e3 * 60 * 60 * 24));
  const totalMonths = monthlyPoints;
  const growthFactor = Math.pow(currentPrice / ipoPrice, 1 / totalMonths);
  const monthlyEndDate = /* @__PURE__ */ new Date();
  monthlyEndDate.setDate(monthlyEndDate.getDate() - 90);
  for (let i = 0; i < totalMonths; i++) {
    const date = new Date(startDate);
    date.setMonth(date.getMonth() + i);
    if (date > monthlyEndDate) break;
    const basePrice = ipoPrice * Math.pow(growthFactor, i);
    const volatility = basePrice * 0.05;
    const open = basePrice + (Math.random() - 0.5) * volatility;
    const close = basePrice + (Math.random() - 0.5) * volatility;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    const volume = Math.floor(1e7 + Math.random() * 5e7);
    prices.push({
      date: date.toISOString().split("T")[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume
    });
  }
  for (let i = 90; i >= 0; i--) {
    const date = /* @__PURE__ */ new Date();
    date.setDate(date.getDate() - i);
    const basePrice = currentPrice * (1 + (Math.random() - 0.5) * 0.02);
    const volatility = basePrice * 0.02;
    const open = basePrice + (Math.random() - 0.5) * volatility;
    const close = basePrice + (Math.random() - 0.5) * volatility;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    const volume = Math.floor(15e6 + Math.random() * 35e6);
    prices.push({
      date: date.toISOString().split("T")[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume
    });
  }
  prices.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  prices.forEach((point, idx) => {
    if (idx >= 49) {
      const ma50Sum = prices.slice(idx - 49, idx + 1).reduce((sum, p) => sum + p.close, 0);
      point.ma50 = Math.round(ma50Sum / 50 * 100) / 100;
    }
    if (idx >= 199) {
      const ma200Sum = prices.slice(idx - 199, idx + 1).reduce((sum, p) => sum + p.close, 0);
      point.ma200 = Math.round(ma200Sum / 200 * 100) / 100;
    }
  });
  return prices;
}
function buildFinancialTrendWithGrowth(baseValue, years, growthRate, volatility = 0.1) {
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const trend = [];
  let previousValue = baseValue;
  for (let i = years - 1; i >= 0; i--) {
    const year = (currentYear - i).toString();
    const randomFactor = 1 + (Math.random() - 0.5) * volatility;
    const value = baseValue * Math.pow(1 + growthRate, years - 1 - i) * randomFactor;
    const growth = i === years - 1 ? 0 : (value - previousValue) / previousValue * 100;
    trend.push({ year, value: Math.round(value * 100) / 100, growth: Math.round(growth * 100) / 100 });
    previousValue = value;
  }
  return trend;
}

// server/mockData.ts
var companiesData = {
  // Indian Companies
  tcs: {
    name: "TCS",
    sentiment: "positive",
    sentimentScore: 0.72,
    emoji: "\u{1F60A}",
    summary: "TCS maintains strong performance with robust digital transformation deals and expanding cloud services. North American market shows solid revenue growth with stable margin profile.",
    currentPrice: 3842.5,
    priceChange: 45.3,
    priceChangePercent: 1.19,
    trend: [3750, 3780, 3800, 3820, 3835, 3842, 3850],
    news: [
      {
        title: "TCS Q2 Results Beat Estimates, Digital Revenue Grows 15%",
        source: "Economic Times",
        timestamp: "2 hours ago"
      },
      {
        title: "Major Banking Deal Won in Europe Worth $500M",
        source: "Business Standard",
        timestamp: "5 hours ago"
      },
      {
        title: "TCS Expands AI/ML Center in Bangalore",
        source: "Mint",
        timestamp: "1 day ago"
      }
    ]
  },
  reliance: {
    name: "Reliance Industries",
    sentiment: "positive",
    sentimentScore: 0.68,
    emoji: "\u{1F60A}",
    summary: "Reliance shows strength across retail, telecom, and energy segments. Jio continues subscriber growth while retail expansion accelerates in tier-2 cities.",
    currentPrice: 2845.75,
    priceChange: 32.5,
    priceChangePercent: 1.15,
    trend: [2780, 2795, 2810, 2825, 2835, 2842, 2846],
    news: [
      {
        title: "Jio Adds 5M Subscribers in Q2, ARPU Shows Growth",
        source: "Financial Express",
        timestamp: "3 hours ago"
      },
      {
        title: "Retail Division Opens 150 New Stores",
        source: "Livemint",
        timestamp: "6 hours ago"
      },
      {
        title: "Green Energy Projects On Track for 2025 Launch",
        source: "Bloomberg Quint",
        timestamp: "1 day ago"
      }
    ]
  },
  hdfc: {
    name: "HDFC Bank",
    sentiment: "positive",
    sentimentScore: 0.65,
    emoji: "\u{1F60A}",
    summary: "HDFC Bank maintains asset quality leadership with steady loan growth across retail and corporate segments. Digital banking initiatives drive customer acquisition.",
    currentPrice: 1685.4,
    priceChange: 18.75,
    priceChangePercent: 1.12,
    trend: [1650, 1660, 1668, 1675, 1680, 1684, 1685],
    news: [
      {
        title: "Q2 Net Profit Rises 18%, NPA Ratio Lowest in Industry",
        source: "Moneycontrol",
        timestamp: "2 hours ago"
      },
      {
        title: "Digital Banking Users Cross 50M Mark",
        source: "Hindu BusinessLine",
        timestamp: "4 hours ago"
      },
      {
        title: "Rural Lending Initiative Expands to 100 New Districts",
        source: "Economic Times",
        timestamp: "1 day ago"
      }
    ]
  },
  infosys: {
    name: "Infosys",
    sentiment: "neutral",
    sentimentScore: 0.35,
    emoji: "\u{1F610}",
    summary: "Infosys faces margin pressure but maintains deal momentum. Large deal pipeline remains healthy though execution timelines extend in uncertain environment.",
    currentPrice: 1542.3,
    priceChange: -8.45,
    priceChangePercent: -0.55,
    trend: [1560, 1555, 1548, 1545, 1543, 1542, 1542],
    news: [
      {
        title: "Q2 Margins Under Pressure, Cuts FY Guidance",
        source: "Reuters India",
        timestamp: "1 hour ago"
      },
      {
        title: "Major Insurance Client Signs Multi-Year Deal",
        source: "ET Tech",
        timestamp: "5 hours ago"
      },
      {
        title: "Attrition Rate Decreases to 12% from 15%",
        source: "Moneycontrol",
        timestamp: "1 day ago"
      }
    ]
  },
  icici: {
    name: "ICICI Bank",
    sentiment: "positive",
    sentimentScore: 0.7,
    emoji: "\u{1F60A}",
    summary: "ICICI Bank reports strong performance with improved retail franchise and digital lending growth. Credit costs remain benign with stable asset quality.",
    currentPrice: 1145.6,
    priceChange: 12.3,
    priceChangePercent: 1.08,
    trend: [1115, 1120, 1128, 1135, 1140, 1144, 1146],
    news: [
      {
        title: "Q2 Profit Jumps 20%, Retail Loans Grow 16%",
        source: "Business Standard",
        timestamp: "2 hours ago"
      },
      {
        title: "iMobile App Crosses 20M Active Users",
        source: "Mint",
        timestamp: "4 hours ago"
      },
      {
        title: "CASA Ratio Improves to 45%, Best in Private Banks",
        source: "Financial Express",
        timestamp: "1 day ago"
      }
    ]
  },
  airtel: {
    name: "Bharti Airtel",
    sentiment: "positive",
    sentimentScore: 0.73,
    emoji: "\u{1F604}",
    summary: "Bharti Airtel leads 5G rollout with aggressive subscriber additions. ARPU improvement trajectory continues while Africa operations stabilize.",
    currentPrice: 1542.8,
    priceChange: 28.4,
    priceChangePercent: 1.88,
    trend: [1480, 1495, 1510, 1525, 1535, 1540, 1543],
    news: [
      {
        title: "5G Network Now Live in 500+ Cities",
        source: "ET Telecom",
        timestamp: "1 hour ago"
      },
      {
        title: "ARPU Crosses \u20B9200, Highest in Industry",
        source: "Economic Times",
        timestamp: "3 hours ago"
      },
      {
        title: "Africa Operations Turn EBITDA Positive",
        source: "Business Standard",
        timestamp: "1 day ago"
      }
    ]
  },
  kotak: {
    name: "Kotak Mahindra Bank",
    sentiment: "positive",
    sentimentScore: 0.6,
    emoji: "\u{1F60A}",
    summary: "Kotak Bank shows balanced growth across retail and commercial banking. Strong liability franchise supports margin expansion.",
    currentPrice: 1842.25,
    priceChange: 15.8,
    priceChangePercent: 0.86,
    trend: [1810, 1820, 1828, 1835, 1838, 1840, 1842],
    news: [
      {
        title: "Q2 Results Meet Expectations, Loan Growth at 14%",
        source: "Moneycontrol",
        timestamp: "2 hours ago"
      },
      {
        title: "Credit Card Base Grows 18% YoY",
        source: "Mint",
        timestamp: "6 hours ago"
      },
      {
        title: "Wealth Management AUM Crosses \u20B92 Lakh Crore",
        source: "Economic Times",
        timestamp: "1 day ago"
      }
    ]
  },
  lt: {
    name: "Larsen & Toubro",
    sentiment: "positive",
    sentimentScore: 0.68,
    emoji: "\u{1F60A}",
    summary: "L&T secures major infrastructure orders with strong order book visibility. Execution improving across core segments.",
    currentPrice: 3542.6,
    priceChange: 42.3,
    priceChangePercent: 1.21,
    trend: [3450, 3475, 3495, 3515, 3530, 3540, 3543],
    news: [
      {
        title: "Wins \u20B915,000 Cr Infrastructure Order from Railways",
        source: "Business Standard",
        timestamp: "3 hours ago"
      },
      {
        title: "Q2 Order Inflow Highest in 3 Years",
        source: "Economic Times",
        timestamp: "5 hours ago"
      },
      {
        title: "Defense Segment Revenue Grows 25% YoY",
        source: "Hindu BusinessLine",
        timestamp: "1 day ago"
      }
    ]
  },
  titan: {
    name: "Titan Company",
    sentiment: "positive",
    sentimentScore: 0.75,
    emoji: "\u{1F604}",
    summary: "Titan shows strong festive demand across jewelry and watches. Premium segment outperforms with expanding store network.",
    currentPrice: 3245.4,
    priceChange: 52.3,
    priceChangePercent: 1.64,
    trend: [3150, 3175, 3195, 3220, 3235, 3242, 3245],
    news: [
      {
        title: "Festive Sales Up 30%, Gold Jewelry Leads Growth",
        source: "Mint",
        timestamp: "2 hours ago"
      },
      {
        title: "Opens 50 New Tanishq Stores in Q2",
        source: "Economic Times",
        timestamp: "4 hours ago"
      },
      {
        title: "CaratLane Integration Drives Online Sales",
        source: "Business Standard",
        timestamp: "1 day ago"
      }
    ]
  },
  hul: {
    name: "Hindustan Unilever",
    sentiment: "neutral",
    sentimentScore: 0.25,
    emoji: "\u{1F610}",
    summary: "HUL faces volume pressure in urban markets though rural shows early recovery signs. Premium portfolio expansion continues despite headwinds.",
    currentPrice: 2342.5,
    priceChange: -12.3,
    priceChangePercent: -0.52,
    trend: [2370, 2365, 2358, 2350, 2345, 2343, 2343],
    news: [
      {
        title: "Q2 Volume Growth Remains Weak at 1%",
        source: "Economic Times",
        timestamp: "1 hour ago"
      },
      {
        title: "Rural Markets Show Green Shoots of Recovery",
        source: "Financial Express",
        timestamp: "5 hours ago"
      },
      {
        title: "Launches Premium Range in Personal Care",
        source: "Mint",
        timestamp: "1 day ago"
      }
    ]
  },
  tesla: {
    name: "Tesla",
    sentiment: "positive",
    sentimentScore: 0.75,
    emoji: "\u{1F604}",
    summary: "Tesla shows strong momentum in electric vehicle market with expanding production capacity. Recent innovations in battery technology and autonomous driving continue to drive investor optimism.",
    currentPrice: 242.84,
    priceChange: 12.45,
    priceChangePercent: 5.4,
    trend: [230, 232, 235, 238, 240, 242, 245],
    news: [
      {
        title: "Tesla Reports Record Deliveries in Q4",
        source: "Financial Times",
        timestamp: "2 hours ago"
      },
      {
        title: "New Gigafactory Construction Ahead of Schedule",
        source: "Reuters",
        timestamp: "5 hours ago"
      },
      {
        title: "Autonomous Driving Technology Breakthrough Announced",
        source: "Bloomberg",
        timestamp: "1 day ago"
      }
    ]
  },
  apple: {
    name: "Apple",
    sentiment: "positive",
    sentimentScore: 0.65,
    emoji: "\u{1F60A}",
    summary: "Apple maintains strong position with robust iPhone sales and growing services revenue. Vision Pro launch shows promising early adoption despite premium pricing.",
    currentPrice: 189.33,
    priceChange: 3.21,
    priceChangePercent: 1.7,
    trend: [185, 186, 187, 188, 187, 188, 189],
    news: [
      {
        title: "iPhone 15 Sales Exceed Expectations in Asian Markets",
        source: "Wall Street Journal",
        timestamp: "3 hours ago"
      },
      {
        title: "Services Revenue Hits All-Time High",
        source: "CNBC",
        timestamp: "6 hours ago"
      },
      {
        title: "Vision Pro Pre-orders Show Strong Demand",
        source: "TechCrunch",
        timestamp: "1 day ago"
      }
    ]
  },
  microsoft: {
    name: "Microsoft",
    sentiment: "positive",
    sentimentScore: 0.8,
    emoji: "\u{1F680}",
    summary: "Microsoft leads in cloud computing and AI integration. Azure growth accelerates while AI-powered services show strong enterprise adoption.",
    currentPrice: 378.91,
    priceChange: 8.67,
    priceChangePercent: 2.3,
    trend: [365, 368, 372, 375, 376, 377, 379],
    news: [
      {
        title: "Azure Cloud Revenue Grows 28% Year-over-Year",
        source: "Forbes",
        timestamp: "1 hour ago"
      },
      {
        title: "Microsoft AI Assistant Reaches 100M Users",
        source: "The Verge",
        timestamp: "4 hours ago"
      },
      {
        title: "Enterprise Clients Embrace Microsoft 365 Copilot",
        source: "ZDNet",
        timestamp: "8 hours ago"
      }
    ]
  },
  google: {
    name: "Google",
    sentiment: "neutral",
    sentimentScore: 0.2,
    emoji: "\u{1F610}",
    summary: "Google faces regulatory challenges while maintaining advertising dominance. Gemini AI rollout shows potential but competition intensifies in cloud and AI sectors.",
    currentPrice: 141.8,
    priceChange: -1.23,
    priceChangePercent: -0.9,
    trend: [145, 144, 143, 142, 142, 141, 142],
    news: [
      {
        title: "Antitrust Concerns Continue to Mount",
        source: "Reuters",
        timestamp: "2 hours ago"
      },
      {
        title: "Gemini AI Shows Promise in Early Tests",
        source: "Wired",
        timestamp: "5 hours ago"
      },
      {
        title: "Search Ad Revenue Remains Strong Despite Competition",
        source: "AdAge",
        timestamp: "1 day ago"
      }
    ]
  },
  amazon: {
    name: "Amazon",
    sentiment: "positive",
    sentimentScore: 0.55,
    emoji: "\u{1F604}",
    summary: "Amazon expands cloud and e-commerce leadership. AWS growth remains robust while retail operations show improved efficiency and profitability.",
    currentPrice: 151.94,
    priceChange: 4.32,
    priceChangePercent: 2.9,
    trend: [145, 146, 148, 149, 150, 151, 152],
    news: [
      {
        title: "AWS Captures Growing Enterprise Market Share",
        source: "Business Insider",
        timestamp: "3 hours ago"
      },
      {
        title: "Prime Membership Hits Record Numbers",
        source: "CNBC",
        timestamp: "7 hours ago"
      },
      {
        title: "Logistics Efficiency Drives Profit Margins Higher",
        source: "Bloomberg",
        timestamp: "1 day ago"
      }
    ]
  }
};
var marketOverviewData = {
  overallSentiment: "positive",
  sentimentScore: 65,
  emoji: "\u{1F60A}",
  sentimentLabel: "Optimistic",
  timestamp: (/* @__PURE__ */ new Date()).toLocaleString(),
  indices: [
    {
      name: "S&P 500",
      value: 4783.45,
      change: 23.67,
      changePercent: 0.5,
      trend: [4720, 4735, 4750, 4760, 4770, 4780, 4783]
    },
    {
      name: "NASDAQ",
      value: 15043.97,
      change: 95.34,
      changePercent: 0.6,
      trend: [14850, 14900, 14950, 15e3, 15020, 15035, 15044]
    },
    {
      name: "NIFTY 50",
      value: 21854.05,
      change: 112.3,
      changePercent: 0.5,
      trend: [21600, 21650, 21700, 21750, 21800, 21835, 21854]
    },
    {
      name: "SENSEX",
      value: 72240.26,
      change: 245.32,
      changePercent: 0.3,
      trend: [71800, 71900, 72e3, 72100, 72150, 72200, 72240]
    }
  ],
  sentimentTimeline: [
    { date: "Mon", emoji: "\u{1F60A}", sentiment: "Positive" },
    { date: "Tue", emoji: "\u{1F604}", sentiment: "Very Positive" },
    { date: "Wed", emoji: "\u{1F610}", sentiment: "Neutral" },
    { date: "Thu", emoji: "\u{1F60A}", sentiment: "Positive" },
    { date: "Fri", emoji: "\u{1F604}", sentiment: "Very Positive" },
    { date: "Sat", emoji: "\u{1F60A}", sentiment: "Positive" },
    { date: "Sun", emoji: "\u{1F60A}", sentiment: "Positive" }
  ],
  sectors: [
    {
      name: "Technology",
      emoji: "\u{1F4BB}",
      sentiment: "Very Positive",
      sentimentScore: 0.8,
      performance: 2.4
    },
    {
      name: "Finance",
      emoji: "\u{1F3E6}",
      sentiment: "Positive",
      sentimentScore: 0.5,
      performance: 1.2
    },
    {
      name: "Energy",
      emoji: "\u26A1",
      sentiment: "Neutral",
      sentimentScore: 0.1,
      performance: 0.3
    },
    {
      name: "Healthcare",
      emoji: "\u{1F3E5}",
      sentiment: "Positive",
      sentimentScore: 0.6,
      performance: 1.8
    },
    {
      name: "Consumer",
      emoji: "\u{1F6D2}",
      sentiment: "Positive",
      sentimentScore: 0.4,
      performance: 1.1
    },
    {
      name: "Industrial",
      emoji: "\u{1F3ED}",
      sentiment: "Neutral",
      sentimentScore: 0.2,
      performance: 0.7
    }
  ]
};
var enhancedMarketData = {
  timestamp: (/* @__PURE__ */ new Date()).toLocaleString(),
  overallSentiment: "positive",
  sentimentScore: 0.68,
  // India Market Heat Indicators
  indiaHeat: {
    nifty50: {
      value: 25879.35,
      change: 142.8,
      changePercent: 0.55,
      emotion: "\u{1F60A}",
      trend: [25600, 25680, 25720, 25780, 25820, 25865, 25879]
    },
    sensex: {
      value: 84235.6,
      change: 312.45,
      changePercent: 0.37,
      emotion: "\u{1F60A}",
      trend: [83700, 83850, 83950, 84050, 84150, 84220, 84236]
    },
    bankNifty: {
      value: 56242.85,
      change: 384.5,
      changePercent: 0.69,
      emotion: "\u{1F60A}",
      trend: [55600, 55750, 55890, 55980, 56050, 56180, 56243]
    },
    niftyMidcap: {
      value: 14685.4,
      change: 95.2,
      changePercent: 0.65,
      emotion: "\u{1F60A}",
      trend: [14450, 14520, 14580, 14630, 14660, 14675, 14685]
    },
    indiaVix: {
      value: 14.25,
      status: "low",
      color: "green",
      description: "Low volatility indicates stable market conditions"
    }
  },
  // Market Breadth
  marketBreadth: {
    advancers: 1842,
    decliners: 1156,
    unchanged: 112,
    new52WeekHighs: 45,
    new52WeekLows: 12,
    topGainers: [
      { name: "Titan Company", price: 3245.4, change: 52.3, changePercent: 1.64 },
      { name: "Bharti Airtel", price: 1542.8, change: 28.4, changePercent: 1.88 },
      { name: "L&T", price: 3542.6, change: 42.3, changePercent: 1.21 },
      { name: "TCS", price: 3842.5, change: 45.3, changePercent: 1.19 },
      { name: "Reliance", price: 2845.75, change: 32.5, changePercent: 1.15 }
    ],
    topLosers: [
      { name: "HUL", price: 2342.5, change: -12.3, changePercent: -0.52 },
      { name: "Infosys", price: 1542.3, change: -8.45, changePercent: -0.55 },
      { name: "Asian Paints", price: 2845.2, change: -18.6, changePercent: -0.65 },
      { name: "Nestle India", price: 24520.4, change: -185.3, changePercent: -0.75 },
      { name: "Britannia", price: 4842.8, change: -42.2, changePercent: -0.86 }
    ],
    mostActiveByVolume: [
      { name: "TCS", volume: "2.4M", price: 3842.5, changePercent: 1.19 },
      { name: "Reliance", volume: "2.1M", price: 2845.75, changePercent: 1.15 },
      { name: "ICICI Bank", volume: "1.8M", price: 1145.6, changePercent: 1.08 },
      { name: "HDFC Bank", volume: "1.6M", price: 1685.4, changePercent: 1.12 },
      { name: "Bharti Airtel", volume: "1.4M", price: 1542.8, changePercent: 1.88 }
    ]
  },
  // Global Markets Influence
  globalMarkets: [
    { name: "Dow Jones", value: 43825.45, change: 245.3, changePercent: 0.56, sparkline: [43500, 43580, 43650, 43720, 43780, 43810, 43825] },
    { name: "NASDAQ", value: 19486.78, change: 124.5, changePercent: 0.64, sparkline: [19250, 19310, 19370, 19420, 19460, 19480, 19487] },
    { name: "Nikkei 225", value: 38456.3, change: -156.4, changePercent: -0.41, sparkline: [38700, 38650, 38580, 38520, 38480, 38470, 38456] },
    { name: "Hang Seng", value: 20245.6, change: 85.2, changePercent: 0.42, sparkline: [20050, 20100, 20150, 20180, 20210, 20235, 20246] }
  ],
  // Enhanced Sector Heatmap with India-specific sectors
  sectorHeatmap: [
    { name: "IT Services", emoji: "\u{1F4BB}", performance: 1.82, volatility: "Low", sentiment: "Positive", sentimentScore: 0.75, description: "Strong digital transformation demand" },
    { name: "Pharma", emoji: "\u{1F48A}", performance: 2.24, volatility: "Moderate", sentiment: "Very Positive", sentimentScore: 0.85, description: "US generics pricing stable, exports strong" },
    { name: "Banking", emoji: "\u{1F3E6}", performance: 1.15, volatility: "Low", sentiment: "Positive", sentimentScore: 0.68, description: "Credit growth robust, NPAs declining" },
    { name: "Auto", emoji: "\u{1F697}", performance: 0.92, volatility: "Moderate", sentiment: "Positive", sentimentScore: 0.6, description: "Festive demand pickup, EV adoption accelerating" },
    { name: "FMCG", emoji: "\u{1F6D2}", performance: 0.12, volatility: "Low", sentiment: "Neutral", sentimentScore: 0.2, description: "Urban slowdown offset by rural recovery" },
    { name: "Metals", emoji: "\u2699\uFE0F", performance: -0.35, volatility: "High", sentiment: "Negative", sentimentScore: -0.25, description: "China demand concerns, commodity prices weak" },
    { name: "Real Estate", emoji: "\u{1F3D7}\uFE0F", performance: 1.48, volatility: "Moderate", sentiment: "Positive", sentimentScore: 0.7, description: "Premium segment strong, inventory clearing" },
    { name: "Telecom", emoji: "\u{1F4F1}", performance: 1.95, volatility: "Low", sentiment: "Very Positive", sentimentScore: 0.82, description: "5G rollout driving ARPU improvement" },
    { name: "Energy", emoji: "\u26A1", performance: -0.18, volatility: "Moderate", sentiment: "Neutral", sentimentScore: 0.05, description: "Crude oil volatility impacting margins" }
  ],
  // Top Indian Companies Carousel
  topCompanies: [
    { id: "tcs", name: "TCS", price: 3842.5, change: 45.3, changePercent: 1.19, sparkline: [3750, 3780, 3800, 3820, 3835, 3842, 3850], sentiment: "positive", emoji: "\u{1F60A}", marketCap: "\u20B915.1L Cr" },
    { id: "reliance", name: "Reliance", price: 2845.75, change: 32.5, changePercent: 1.15, sparkline: [2780, 2795, 2810, 2825, 2835, 2842, 2846], sentiment: "positive", emoji: "\u{1F60A}", marketCap: "\u20B919.2L Cr" },
    { id: "hdfc", name: "HDFC Bank", price: 1685.4, change: 18.75, changePercent: 1.12, sparkline: [1650, 1660, 1668, 1675, 1680, 1684, 1685], sentiment: "positive", emoji: "\u{1F60A}", marketCap: "\u20B912.8L Cr" },
    { id: "icici", name: "ICICI Bank", price: 1145.6, change: 12.3, changePercent: 1.08, sparkline: [1115, 1120, 1128, 1135, 1140, 1144, 1146], sentiment: "positive", emoji: "\u{1F60A}", marketCap: "\u20B98.1L Cr" },
    { id: "airtel", name: "Bharti Airtel", price: 1542.8, change: 28.4, changePercent: 1.88, sparkline: [1480, 1495, 1510, 1525, 1535, 1540, 1543], sentiment: "positive", emoji: "\u{1F604}", marketCap: "\u20B99.2L Cr" },
    { id: "infosys", name: "Infosys", price: 1542.3, change: -8.45, changePercent: -0.55, sparkline: [1560, 1555, 1548, 1545, 1543, 1542, 1542], sentiment: "neutral", emoji: "\u{1F610}", marketCap: "\u20B96.4L Cr" },
    { id: "kotak", name: "Kotak Bank", price: 1842.25, change: 15.8, changePercent: 0.86, sparkline: [1810, 1820, 1828, 1835, 1838, 1840, 1842], sentiment: "positive", emoji: "\u{1F60A}", marketCap: "\u20B93.7L Cr" },
    { id: "lt", name: "L&T", price: 3542.6, change: 42.3, changePercent: 1.21, sparkline: [3450, 3475, 3495, 3515, 3530, 3540, 3543], sentiment: "positive", emoji: "\u{1F60A}", marketCap: "\u20B94.9L Cr" },
    { id: "titan", name: "Titan", price: 3245.4, change: 52.3, changePercent: 1.64, sparkline: [3150, 3175, 3195, 3220, 3235, 3242, 3245], sentiment: "positive", emoji: "\u{1F604}", marketCap: "\u20B92.9L Cr" },
    { id: "hul", name: "HUL", price: 2342.5, change: -12.3, changePercent: -0.52, sparkline: [2370, 2365, 2358, 2350, 2345, 2343, 2343], sentiment: "neutral", emoji: "\u{1F610}", marketCap: "\u20B95.5L Cr" }
  ],
  // Macroeconomic Indicators
  macroIndicators: {
    rbiRepoRate: {
      value: 6.5,
      lastChange: "No change (Oct 2024)",
      trend: "stable"
    },
    crudeOil: {
      value: 82.45,
      change: -1.24,
      unit: "USD/barrel"
    },
    gold: {
      value: 63240,
      change: 185,
      unit: "\u20B9/10g"
    },
    usdInr: {
      value: 83.42,
      change: 0.08
    },
    fiiDii: {
      fii: {
        value: 2450,
        type: "outflow"
      },
      dii: {
        value: 3820,
        type: "inflow"
      }
    }
  },
  // AI-Generated Trending Keywords
  trendingKeywords: [
    { keyword: "IT sector bullish on rate cuts", sentiment: "positive", emoji: "\u{1F4C8}" },
    { keyword: "Pharma exports strong", sentiment: "positive", emoji: "\u{1F48A}" },
    { keyword: "Banking credit growth robust", sentiment: "positive", emoji: "\u{1F3E6}" },
    { keyword: "FMCG urban demand weak", sentiment: "negative", emoji: "\u{1F4C9}" },
    { keyword: "5G driving telecom ARPU", sentiment: "positive", emoji: "\u{1F4F1}" },
    { keyword: "FII selling pressure continues", sentiment: "neutral", emoji: "\u{1F4B9}" },
    { keyword: "DII buying supports market", sentiment: "positive", emoji: "\u{1F4AA}" },
    { keyword: "PSU banks outperforming", sentiment: "positive", emoji: "\u{1F3DB}\uFE0F" }
  ],
  // Market Historical Data for Panoramic Graph (NIFTY 50)
  marketHistory: {
    "1D": [
      { timestamp: "9:15", price: 25736, volume: 125e4, average: 25750 },
      { timestamp: "10:00", price: 25758, volume: 142e4, average: 25755 },
      { timestamp: "11:00", price: 25782, volume: 168e4, average: 25765 },
      { timestamp: "12:00", price: 25795, volume: 158e4, average: 25775 },
      { timestamp: "13:00", price: 25812, volume: 172e4, average: 25785 },
      { timestamp: "14:00", price: 25845, volume: 185e4, average: 25800 },
      { timestamp: "15:00", price: 25865, volume: 192e4, average: 25815 },
      { timestamp: "15:30", price: 25879, volume: 205e4, average: 25830 }
    ],
    "1W": [
      { timestamp: "Mon", price: 25542, volume: 152e5, average: 25550 },
      { timestamp: "Tue", price: 25598, volume: 165e5, average: 25570 },
      { timestamp: "Wed", price: 25645, volume: 178e5, average: 25595 },
      { timestamp: "Thu", price: 25712, volume: 182e5, average: 25625 },
      { timestamp: "Fri", price: 25879, volume: 195e5, average: 25675 }
    ],
    "1M": [
      { timestamp: "Oct 14", price: 24850, volume: 12e7, average: 24900 },
      { timestamp: "Oct 21", price: 25120, volume: 125e6, average: 24985 },
      { timestamp: "Oct 28", price: 25380, volume: 132e6, average: 25117 },
      { timestamp: "Nov 4", price: 25542, volume: 128e6, average: 25223 },
      { timestamp: "Nov 11", price: 25879, volume: 135e6, average: 25354 }
    ],
    "3M": [
      { timestamp: "Aug", price: 24200, volume: 15e8, average: 24300 },
      { timestamp: "Sep", price: 24680, volume: 158e7, average: 24440 },
      { timestamp: "Oct", price: 25380, volume: 162e7, average: 24753 },
      { timestamp: "Nov", price: 25879, volume: 168e7, average: 25035 }
    ],
    "6M": [
      { timestamp: "May", price: 22450, volume: 85e8, average: 22500 },
      { timestamp: "Jun", price: 23100, volume: 88e8, average: 22775 },
      { timestamp: "Jul", price: 23850, volume: 92e8, average: 23133 },
      { timestamp: "Aug", price: 24200, volume: 95e8, average: 23400 },
      { timestamp: "Sep", price: 24680, volume: 98e8, average: 23656 },
      { timestamp: "Oct", price: 25380, volume: 102e8, average: 23943 },
      { timestamp: "Nov", price: 25879, volume: 105e8, average: 24220 }
    ],
    "1Y": [
      { timestamp: "Nov '23", price: 19850, volume: 95e9, average: 19900 },
      { timestamp: "Dec '23", price: 20420, volume: 98e9, average: 20135 },
      { timestamp: "Jan '24", price: 21100, volume: 102e9, average: 20457 },
      { timestamp: "Feb '24", price: 21680, volume: 105e9, average: 20763 },
      { timestamp: "Mar '24", price: 22350, volume: 108e9, average: 21080 },
      { timestamp: "Apr '24", price: 22100, volume: 106e9, average: 21250 },
      { timestamp: "May '24", price: 22450, volume: 1075e8, average: 21421 },
      { timestamp: "Jun '24", price: 23100, volume: 11e10, average: 21628 },
      { timestamp: "Jul '24", price: 23850, volume: 112e9, average: 21872 },
      { timestamp: "Aug '24", price: 24200, volume: 114e9, average: 22100 },
      { timestamp: "Sep '24", price: 24680, volume: 116e9, average: 22357 },
      { timestamp: "Oct '24", price: 25380, volume: 118e9, average: 22651 },
      { timestamp: "Nov '24", price: 25879, volume: 12e10, average: 22954 }
    ],
    "5Y": [
      { timestamp: "2019", price: 11623, volume: 45e10, average: 11700 },
      { timestamp: "2020", price: 13982, volume: 48e10, average: 12803 },
      { timestamp: "2021", price: 17354, volume: 52e10, average: 14320 },
      { timestamp: "2022", price: 18105, volume: 55e10, average: 15266 },
      { timestamp: "2023", price: 21731, volume: 58e10, average: 16559 },
      { timestamp: "2024", price: 25879, volume: 61e10, average: 17946 }
    ]
  }
};
function getEnhancedMarketData() {
  return enhancedMarketData;
}
var chatResponses = {
  "\u20B910000_5years": {
    role: "assistant",
    content: "Great choice for a medium-term investment! For \u20B910,000 over 5 years, I recommend a balanced diversified approach to maximize growth while managing risk.",
    timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
    allocation: [
      { category: "Equity Funds", percentage: 40 },
      { category: "Gold ETF", percentage: 30 },
      { category: "Bonds", percentage: 30 }
    ],
    projectedValue: "\u20B918,200",
    risk: "Moderate"
  },
  retirement: {
    role: "assistant",
    content: "Retirement planning is crucial! Let's build a long-term strategy. Based on typical retirement goals, I suggest a growth-focused portfolio that becomes more conservative as you approach retirement age.",
    timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
    allocation: [
      { category: "Index Funds", percentage: 50 },
      { category: "Bonds", percentage: 25 },
      { category: "Real Estate", percentage: 15 },
      { category: "Emergency Cash", percentage: 10 }
    ],
    projectedValue: "Varies by time horizon",
    risk: "Moderate to Low"
  },
  emergency: {
    role: "assistant",
    content: "An emergency fund is essential! Financial experts recommend 3-6 months of living expenses. Keep this money liquid and easily accessible in low-risk, high-liquidity options.",
    timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
    allocation: [
      { category: "High-Yield Savings", percentage: 60 },
      { category: "Liquid Funds", percentage: 30 },
      { category: "Short-term FD", percentage: 10 }
    ],
    projectedValue: "Stable growth ~4-5% annually",
    risk: "Very Low"
  },
  beginner: {
    role: "assistant",
    content: "Welcome to investing! Starting is the most important step. For beginners, I recommend starting with index funds or ETFs - they're diversified, low-cost, and perfect for learning the market.",
    timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
    allocation: [
      { category: "S&P 500 Index Fund", percentage: 50 },
      { category: "Bond ETF", percentage: 30 },
      { category: "Learning Portfolio", percentage: 20 }
    ],
    projectedValue: "Steady growth potential",
    risk: "Low to Moderate"
  },
  default: {
    role: "assistant",
    content: "I understand you're looking for investment guidance. Could you provide more details about your investment amount, time horizon, and risk tolerance? This will help me give you personalized recommendations. For example: 'I want to invest $5000 for 3 years' or 'I'm planning for retirement in 20 years'.",
    timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
  }
};
function getCompanyData(name) {
  const normalizedName = name.toLowerCase().trim();
  return companiesData[normalizedName];
}
function getMarketData() {
  return marketOverviewData;
}
function getChatResponse(message) {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes("10") && lowerMessage.includes("5")) {
    return chatResponses["\u20B910000_5years"];
  }
  if (lowerMessage.includes("retirement") || lowerMessage.includes("retire")) {
    return chatResponses.retirement;
  }
  if (lowerMessage.includes("emergency") || lowerMessage.includes("save")) {
    return chatResponses.emergency;
  }
  if (lowerMessage.includes("new") || lowerMessage.includes("start") || lowerMessage.includes("beginner") || lowerMessage.includes("first")) {
    return chatResponses.beginner;
  }
  return chatResponses.default;
}
var tcsIntelligence = {
  core: {
    name: "TCS",
    symbol: "TCS",
    sentiment: "positive",
    sentimentScore: 0.72,
    emoji: "\u{1F60A}",
    currentPrice: 3842.5,
    priceChange: 45.3,
    priceChangePercent: 1.19
  },
  overview: {
    description: "Tata Consultancy Services is India's largest IT services company and a global leader in digital transformation. TCS helps organizations leverage technology to drive innovation, improve efficiency, and create exceptional customer experiences across industries.",
    industry: "Information Technology",
    sector: "IT Services",
    founded: "1968",
    headquarters: "Mumbai, Maharashtra, India",
    employees: "616,000+ (FY24)",
    website: "www.tcs.com",
    businessModel: "TCS operates a global delivery model, providing consulting, software development, infrastructure management, and business process services. Revenue streams include fixed-price projects (45%), time-and-materials engagements (35%), and managed services (20%). Key industries served: BFSI (40%), retail (15%), manufacturing (12%), healthcare (10%), and telecom (8%)."
  },
  leadership: {
    leadership: [
      {
        name: "K Krithivasan",
        role: "CEO & Managing Director",
        tenure: "June 2023 - Present",
        impactSummary: "Leading TCS's AI-first transformation strategy, focusing on generative AI solutions and cloud-native technologies. Under his leadership, TCS has accelerated enterprise AI adoption across Fortune 500 clients."
      },
      {
        name: "N Ganapathy Subramaniam",
        role: "COO & Executive Director",
        tenure: "2013 - Present",
        impactSummary: "Architect of TCS's industry-leading operational excellence and delivery model. Pioneered the company's Location Independent Agile\u2122 framework, enabling distributed teams to deliver seamlessly."
      },
      {
        name: "Samir Seksaria",
        role: "CFO",
        tenure: "2022 - Present",
        impactSummary: "Strengthened financial discipline while maintaining industry-leading margins. Champion of shareholder value creation through consistent dividend policy and strategic capital allocation."
      },
      {
        name: "Natarajan Chandrasekaran",
        role: "Chairman",
        tenure: "2017 - Present",
        impactSummary: "Former TCS CEO who led the company's digital revolution. Now guides strategic direction as Tata Sons Chairman while ensuring TCS remains at forefront of technology innovation."
      }
    ]
  },
  quarterly: {
    results: createQuarterlySeries(62e3, 12, 0.025)
  },
  newsSentiment: makeNewsHeatmap(0.72),
  forecast: {
    shortTerm: {
      horizon: "3 months",
      prediction: "Moderate upside expected",
      confidence: 72,
      targetLow: 3750,
      targetHigh: 3950
    },
    longTerm: {
      horizon: "12 months",
      prediction: "Strong growth potential with AI tailwinds",
      confidence: 68,
      targetLow: 3900,
      targetHigh: 4300
    }
  },
  valuation: {
    pe: 28.5,
    sectorPE: 25.8,
    peg: 2.1,
    priceToBook: 12.4,
    priceToSales: 6.8,
    fairValue: 3925,
    intrinsicValue: 4100,
    valuationBand: "fairly valued",
    historicalPERange: {
      low: 18.5,
      high: 32.4,
      median: 26.2
    }
  },
  opportunity: {
    score: 72,
    recommendation: "buy",
    factors: [
      {
        name: "AI & GenAI Leadership",
        impact: 0.25,
        description: "TCS is at the forefront of generative AI adoption, with 300+ GenAI engagements and proprietary platforms like Jile\u2122 and ignio\u2122."
      },
      {
        name: "Strong Deal Pipeline",
        impact: 0.2,
        description: "$11.2B total contract value in recent quarter demonstrates robust demand for digital transformation services."
      },
      {
        name: "Market-Leading Margins",
        impact: 0.18,
        description: "Operating margin of 24-25% significantly outpaces industry average, showcasing operational excellence."
      },
      {
        name: "Geographic Diversification",
        impact: 0.15,
        description: "Well-balanced revenue across North America (50%), Europe (30%), and emerging markets (20%) reduces concentration risk."
      },
      {
        name: "Talent & Retention",
        impact: 0.12,
        description: "Industry-low attrition rate of 12-13% ensures delivery stability and client confidence."
      },
      {
        name: "Digital Revenue Mix",
        impact: 0.1,
        description: "Digital services now account for 65% of revenue, up from 35% five years ago, positioning for future growth."
      }
    ]
  },
  stability: {
    beta: 0.85,
    volatilityVsNifty: -12,
    volatilityVsSector: -8,
    stabilityScore: 82,
    riskCategory: "safe"
  },
  summary: {
    beginnerSummary: "TCS is India's most reliable IT services company - think of it as the 'Blue Chip' of Indian tech stocks. The company has been growing steadily for over 50 years, pays regular dividends, and works with the world's biggest companies. It's considered a safe, long-term investment perfect for beginners who want stability with growth potential. The stock rarely crashes dramatically and tends to recover well from market downturns. If you're new to investing and want exposure to India's IT sector without taking big risks, TCS is often recommended as a core holding. However, it's not a 'get-rich-quick' stock - expect steady, reliable returns rather than explosive growth.",
    airRecommendation: {
      summary: "BUY for long-term portfolio foundation with strong conviction. TCS represents the gold standard in Indian IT - combining quality, stability, and growth. The company's leadership in AI/ML, cloud migration, and digital transformation positions it excellently for the next decade of enterprise technology spending.",
      action: "buy",
      reasoning: [
        "Market-leading position in India IT with unmatched brand credibility and Fortune 500 client relationships",
        "Best-in-class margins (24-25%) demonstrate pricing power and operational excellence that competitors struggle to match",
        "Strong cash generation ($5-6B annual free cash flow) funds consistent dividend growth and strategic M&A without diluting equity",
        "Early mover advantage in GenAI with 300+ active engagements creates competitive moat in fastest-growing segment",
        "Defensive characteristics (low beta 0.85, stable revenue streams) make it ideal anchor for volatile market environments",
        "Valuation at 28.5x PE is premium but justified by superior quality; any dip toward 26x creates compelling entry point"
      ],
      suitableFor: [
        "Long-term investors seeking 12-15% annual returns with dividend income",
        "Conservative investors prioritizing capital preservation with growth",
        "Portfolio builders wanting blue-chip IT exposure without excessive volatility",
        "Dividend seekers - TCS has 20+ year track record of consistent payouts",
        "Retirement accounts and SIP investments due to proven stability"
      ]
    }
  }
};
var tcsHistoricalData = {
  ipoDate: "2004-08-25",
  ipoPrice: 850,
  allTimeHigh: {
    price: 4043.2,
    date: "2024-01-15"
  },
  allTimeLow: {
    price: 127.5,
    date: "2004-10-08"
  },
  priceHistory: generateHistoricalPrices("2004-08-25", 850, 3842.5, 240),
  movingAverages: {
    ma50: [],
    ma200: []
  },
  historicalEvents: [
    {
      date: "2023-06-15",
      title: "New CEO Appointment",
      impact: "positive"
    },
    {
      date: "2022-09-21",
      title: "TCS AI.Cloud\u2122 Launch",
      impact: "positive"
    }
  ]
};
var tcsFinancialHealth = {
  revenueGrowth: buildFinancialTrendWithGrowth(11e4, 10, 0.12),
  profitTrend: buildFinancialTrendWithGrowth(28e3, 10, 0.13),
  margins: {
    operating: [28.5, 29.2, 29.8, 30.1, 30.5, 31.2, 31.8, 32.1, 32.5, 32.8],
    net: [22.1, 22.8, 23.2, 23.5, 23.8, 24.2, 24.5, 24.8, 25.1, 25.5]
  },
  debtToEquity: 0.02,
  currentRatio: 2.8,
  eps: 88.5,
  bookValuePerShare: 185.2,
  returnMetrics: {
    roe: [42.5, 43.2, 44.1, 44.8, 45.2, 45.8, 46.2, 46.5, 46.8, 47.1],
    roce: [48.2, 49.1, 49.8, 50.2, 50.8, 51.2, 51.8, 52.1, 52.5, 52.8]
  },
  cashFlow: [28e3, 29500, 31200, 32800, 34500, 36200, 38100, 40200, 42500, 45e3]
};
var tcsPeerComparison = {
  sector: "IT Services",
  peers: [
    {
      name: "Infosys",
      metrics: {
        revenue: 15e4,
        peRatio: 25.2,
        volatility: 22,
        sentiment: "positive",
        marketCap: 75e4,
        yearReturn: 12.5
      }
    },
    {
      name: "Wipro",
      metrics: {
        revenue: 11e4,
        peRatio: 22.8,
        volatility: 25,
        sentiment: "neutral",
        marketCap: 42e4,
        yearReturn: 8.3
      }
    },
    {
      name: "HCL Tech",
      metrics: {
        revenue: 95e3,
        peRatio: 27.5,
        volatility: 28,
        sentiment: "positive",
        marketCap: 51e4,
        yearReturn: 15.2
      }
    }
  ]
};
var tcsShareholding = {
  current: {
    promoters: 72.05,
    institutional: 24.8,
    retail: 3.12,
    others: 0.03
  },
  quarterlyTrend: [
    { quarter: "Q1 FY24", promoters: 72.05, institutional: 24.73, retail: 3.2, others: 0.02 },
    { quarter: "Q2 FY24", promoters: 72.05, institutional: 24.81, retail: 3.14, others: 0.02 },
    { quarter: "Q3 FY24", promoters: 72.05, institutional: 24.82, retail: 3.13, others: 0.02 },
    { quarter: "Q4 FY24", promoters: 72.05, institutional: 24.8, retail: 3.12, others: 0.03 },
    { quarter: "Q1 FY23", promoters: 72.19, institutional: 24.72, retail: 3.09, others: 0.03 },
    { quarter: "Q2 FY23", promoters: 72.15, institutional: 24.75, retail: 3.1, others: 0.03 },
    { quarter: "Q3 FY23", promoters: 72.1, institutional: 24.78, retail: 3.12, others: 0.03 },
    { quarter: "Q4 FY23", promoters: 72.05, institutional: 24.81, retail: 3.16, others: 0.03 }
  ],
  topInvestors: [
    { name: "Life Insurance Corporation", type: "Insurance", holding: 3.85, shares: 215e5 },
    { name: "HDFC Mutual Fund", type: "Mutual Fund", holding: 2.12, shares: 118e5 },
    { name: "ICICI Prudential MF", type: "Mutual Fund", holding: 1.95, shares: 1085e4 },
    { name: "SBI Mutual Fund", type: "Mutual Fund", holding: 1.68, shares: 935e4 },
    { name: "Government Pension Fund (Norway)", type: "Sovereign Fund", holding: 1.42, shares: 79e5 }
  ]
};
var tcsRiskProfile = {
  risks: [
    {
      category: "Geographic Concentration",
      severity: "medium",
      description: "50% of revenue comes from North America, creating exposure to regional economic cycles and currency fluctuations.",
      mitigation: "Actively expanding in Europe and Asia-Pacific markets. Implementing natural hedging strategies through local hiring and delivery centers."
    },
    {
      category: "Client Concentration",
      severity: "low",
      description: "Top 10 clients account for ~30% of revenue, though no single client exceeds 5%.",
      mitigation: "Diversified client base of 1900+ customers across 46 countries. Active cross-selling and up-selling programs to reduce dependency."
    },
    {
      category: "Talent Attrition",
      severity: "medium",
      description: "IT services industry faces ongoing talent retention challenges, especially for specialized AI/ML and cloud skills.",
      mitigation: "Industry-low attrition of 12-13%. Robust training programs, career development paths, and competitive compensation packages in place."
    },
    {
      category: "Technology Disruption",
      severity: "low",
      description: "Rapid emergence of no-code/low-code platforms and GenAI could reduce demand for traditional development services.",
      mitigation: "Leading investment in GenAI capabilities with 300+ active engagements. Shifting service mix toward higher-value consulting and transformation work."
    },
    {
      category: "Regulatory & Compliance",
      severity: "low",
      description: "Operations in 50+ countries require navigation of complex data privacy laws, labor regulations, and tax policies.",
      mitigation: "Dedicated compliance teams in each major geography. Proactive engagement with regulators and industry bodies to shape favorable policy outcomes."
    }
  ]
};
var tcsInnovation = {
  rdSpend: 2850,
  patents: 6247,
  activeInitiatives: [
    {
      name: "TCS AI.Cloud\u2122 Platform",
      description: "Enterprise-grade AI platform combining foundational models, responsible AI frameworks, and industry-specific solutions. Accelerates GenAI adoption for Fortune 500 clients.",
      status: "In Production - 150+ clients",
      investment: 1200
    },
    {
      name: "Cognitive Automation - ignio\u2122",
      description: "AI-powered IT operations platform that autonomously manages complex enterprise infrastructure. Reduces operational costs by 40% and improves uptime to 99.99%.",
      status: "Market Leader - 200+ deployments",
      investment: 850
    },
    {
      name: "Quantum Computing Research",
      description: "Partnership with leading quantum hardware providers to develop practical business applications in optimization, cryptography, and drug discovery.",
      status: "Research Phase - 3 pilot projects",
      investment: 300
    },
    {
      name: "Green IT & Sustainability Solutions",
      description: "Suite of tools helping clients measure and reduce carbon footprint of IT operations. Targeting net-zero operations by 2030.",
      status: "Active - 80+ client engagements",
      investment: 450
    },
    {
      name: "Blockchain for Supply Chain",
      description: "Enterprise blockchain solutions for supply chain transparency, provenance tracking, and smart contract automation in manufacturing and retail.",
      status: "Production - 25+ implementations",
      investment: 200
    }
  ]
};
var tcsDividends = {
  currentYield: 3,
  payoutRatio: 65,
  consistencyScore: 98,
  history: [
    { year: "FY24", dividendPerShare: 115 },
    { year: "FY23", dividendPerShare: 109 },
    { year: "FY22", dividendPerShare: 103 },
    { year: "FY21", dividendPerShare: 63 },
    { year: "FY20", dividendPerShare: 60 },
    { year: "FY19", dividendPerShare: 59 },
    { year: "FY18", dividendPerShare: 55 },
    { year: "FY17", dividendPerShare: 50 },
    { year: "FY16", dividendPerShare: 44 },
    { year: "FY15", dividendPerShare: 40 }
  ],
  bonusAndSplits: [
    { year: "2018", type: "Bonus", ratio: "1:1" },
    { year: "2009", type: "Bonus", ratio: "1:1" },
    { year: "2022", type: "Split", ratio: "1:1" }
  ]
};
var tcsEvents = {
  timeline: [
    {
      date: "2023-06-15",
      type: "leadership",
      title: "K Krithivasan appointed CEO & MD",
      description: "Veteran TCS executive takes helm, succeeding Rajesh Gopinathan. Focus on AI-first transformation and cloud-native solutions."
    },
    {
      date: "2023-01-10",
      type: "acquisition",
      title: "Acquired W12 Studios (UK creative agency)",
      description: "Strategic acquisition to strengthen digital marketing and customer experience capabilities in Europe."
    },
    {
      date: "2022-09-21",
      type: "product",
      title: "Launch of TCS AI.Cloud\u2122",
      description: "Comprehensive AI platform combining foundation models, responsible AI, and industry solutions for enterprise clients."
    },
    {
      date: "2021-11-08",
      type: "partnership",
      title: "Microsoft Strategic Alliance Expansion",
      description: "Deepened partnership to co-create cloud and AI solutions, particularly in Azure and Microsoft 365 ecosystem."
    },
    {
      date: "2020-03-18",
      type: "market",
      title: "COVID-19 Operational Resilience",
      description: "Successfully transitioned 450,000+ employees to work-from-home within 2 weeks. Demonstrated business continuity excellence."
    },
    {
      date: "2018-06-15",
      type: "product",
      title: "ignio\u2122 Cognitive Automation Launch",
      description: "Revolutionary AI-powered IT operations platform achieving autonomous infrastructure management."
    },
    {
      date: "2017-02-21",
      type: "leadership",
      title: "Rajesh Gopinathan becomes CEO",
      description: "Internal succession maintaining continuity. Drove digital transformation focus and margin expansion."
    },
    {
      date: "2015-07-14",
      type: "regulatory",
      title: "US H-1B Visa Challenges",
      description: "Increased scrutiny and costs for work visa programs impacted hiring flexibility in North America."
    },
    {
      date: "2013-10-05",
      type: "acquisition",
      title: "Acquired France-based Alti SA",
      description: "Strengthened Oracle consulting practice and European delivery capabilities."
    },
    {
      date: "2004-08-25",
      type: "market",
      title: "TCS IPO - India's Largest at the Time",
      description: "Public listing raised \u20B95,500 crore, validating India's IT services export model globally."
    }
  ]
};
var tcsTechnical = {
  rsi: 58.5,
  macd: {
    macdLine: 12.5,
    signal: 10.2,
    histogram: 2.3
  },
  momentumScore: 65,
  supportResistance: [
    { type: "Support 1", price: 3750 },
    { type: "Support 2", price: 3680 },
    { type: "Resistance 1", price: 3950 },
    { type: "Resistance 2", price: 4050 }
  ],
  pivotPoints: {
    pivot: 3825,
    r1: 3890,
    r2: 3950,
    s1: 3760,
    s2: 3695
  }
};
function getCompanyIntelligence(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsIntelligence;
  }
  return void 0;
}
function getCompanyHistoricalData(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsHistoricalData;
  }
  return void 0;
}
function getCompanyFinancialHealth(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsFinancialHealth;
  }
  return void 0;
}
function getCompanyPeerComparison(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsPeerComparison;
  }
  return void 0;
}
function getCompanyShareholding(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsShareholding;
  }
  return void 0;
}
function getCompanyRisks(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsRiskProfile;
  }
  return void 0;
}
function getCompanyInnovation(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsInnovation;
  }
  return void 0;
}
function getCompanyDividends(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsDividends;
  }
  return void 0;
}
function getCompanyEvents(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsEvents;
  }
  return void 0;
}
function getCompanyTechnical(symbol) {
  const normalized = symbol.toUpperCase();
  if (normalized === "TCS") {
    return tcsTechnical;
  }
  return void 0;
}

// shared/schema.ts
import { z } from "zod";
var companySentimentSchema = z.object({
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
    timestamp: z.string()
  }))
});
var marketOverviewSchema = z.object({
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
    trend: z.array(z.number())
  })),
  sentimentTimeline: z.array(z.object({
    date: z.string(),
    emoji: z.string(),
    sentiment: z.string()
  })),
  sectors: z.array(z.object({
    name: z.string(),
    emoji: z.string(),
    sentiment: z.string(),
    sentimentScore: z.number(),
    performance: z.number()
  }))
});
var portfolioHoldingSchema = z.object({
  company: z.string(),
  shares: z.number(),
  currentValue: z.number(),
  gainLoss: z.number(),
  gainLossPercent: z.number(),
  sentiment: z.string()
});
var portfolioAnalysisSchema = z.object({
  totalValue: z.number(),
  totalGainLoss: z.number(),
  totalGainLossPercent: z.number(),
  holdings: z.array(portfolioHoldingSchema),
  currentAllocation: z.array(z.object({
    name: z.string(),
    value: z.number(),
    percentage: z.number()
  })),
  suggestedAllocation: z.array(z.object({
    name: z.string(),
    value: z.number(),
    percentage: z.number()
  })),
  aiSuggestion: z.object({
    emoji: z.string(),
    sentiment: z.string(),
    message: z.string(),
    expectedGain: z.string(),
    riskLevel: z.enum(["low", "medium", "high"])
  })
});
var chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.string(),
  allocation: z.optional(z.array(z.object({
    category: z.string(),
    percentage: z.number()
  }))),
  projectedValue: z.optional(z.string()),
  risk: z.optional(z.string())
});
var taxCalculationInputSchema = z.object({
  investmentType: z.enum(["equity", "mutualFund", "bond"]),
  purchasePrice: z.number().positive(),
  salePrice: z.number().positive(),
  quantity: z.number().positive(),
  purchaseDate: z.string(),
  saleDate: z.string()
});
var taxCalculationResultSchema = z.object({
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
    cess: z.number()
  }),
  message: z.string()
});
var enhancedMarketOverviewSchema = z.object({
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
      trend: z.array(z.number())
    }),
    sensex: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number())
    }),
    bankNifty: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number())
    }),
    niftyMidcap: z.object({
      value: z.number(),
      change: z.number(),
      changePercent: z.number(),
      emotion: z.string(),
      trend: z.array(z.number())
    }),
    indiaVix: z.object({
      value: z.number(),
      status: z.enum(["low", "moderate", "elevated", "high"]),
      color: z.string(),
      description: z.string()
    })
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
      changePercent: z.number()
    })),
    topLosers: z.array(z.object({
      name: z.string(),
      price: z.number(),
      change: z.number(),
      changePercent: z.number()
    })),
    mostActiveByVolume: z.array(z.object({
      name: z.string(),
      volume: z.string(),
      price: z.number(),
      changePercent: z.number()
    }))
  }),
  // Global Markets Influence
  globalMarkets: z.array(z.object({
    name: z.string(),
    value: z.number(),
    change: z.number(),
    changePercent: z.number(),
    sparkline: z.array(z.number())
  })),
  // Enhanced Sector Heatmap
  sectorHeatmap: z.array(z.object({
    name: z.string(),
    emoji: z.string(),
    performance: z.number(),
    volatility: z.string(),
    sentiment: z.string(),
    sentimentScore: z.number(),
    description: z.string()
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
    marketCap: z.string()
  })),
  // Macroeconomic Indicators
  macroIndicators: z.object({
    rbiRepoRate: z.object({
      value: z.number(),
      lastChange: z.string(),
      trend: z.string()
    }),
    crudeOil: z.object({
      value: z.number(),
      change: z.number(),
      unit: z.string()
    }),
    gold: z.object({
      value: z.number(),
      change: z.number(),
      unit: z.string()
    }),
    usdInr: z.object({
      value: z.number(),
      change: z.number()
    }),
    fiiDii: z.object({
      fii: z.object({
        value: z.number(),
        type: z.enum(["inflow", "outflow"])
      }),
      dii: z.object({
        value: z.number(),
        type: z.enum(["inflow", "outflow"])
      })
    })
  }),
  // AI-Generated Trending Keywords
  trendingKeywords: z.array(z.object({
    keyword: z.string(),
    sentiment: z.enum(["positive", "neutral", "negative"]),
    emoji: z.string()
  })),
  // Market Historical Data for Panoramic Graph
  marketHistory: z.object({
    "1D": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    })),
    "1W": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    })),
    "1M": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    })),
    "3M": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    })),
    "6M": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    })),
    "1Y": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    })),
    "5Y": z.array(z.object({
      timestamp: z.string(),
      price: z.number(),
      volume: z.number(),
      average: z.number()
    }))
  })
});
var companyCoreSchema = z.object({
  name: z.string(),
  symbol: z.string(),
  sentiment: z.enum(["positive", "neutral", "negative"]),
  sentimentScore: z.number().min(-1).max(1),
  emoji: z.string(),
  currentPrice: z.number(),
  priceChange: z.number(),
  priceChangePercent: z.number()
});
var companyOverviewSchema = z.object({
  description: z.string(),
  industry: z.string(),
  sector: z.string(),
  founded: z.string(),
  headquarters: z.string(),
  employees: z.string(),
  website: z.string(),
  businessModel: z.string()
});
var companyLeadershipSchema = z.object({
  leadership: z.array(z.object({
    name: z.string(),
    role: z.string(),
    photoUrl: z.string().optional(),
    tenure: z.string(),
    impactSummary: z.string()
  }))
});
var companyHistoricalSeriesSchema = z.object({
  ipoDate: z.string(),
  ipoPrice: z.number(),
  allTimeHigh: z.object({
    price: z.number(),
    date: z.string()
  }),
  allTimeLow: z.object({
    price: z.number(),
    date: z.string()
  }),
  priceHistory: z.array(z.object({
    date: z.string(),
    open: z.number(),
    high: z.number(),
    low: z.number(),
    close: z.number(),
    volume: z.number(),
    ma50: z.number().optional(),
    ma200: z.number().optional()
  })),
  movingAverages: z.object({
    ma50: z.array(z.number()),
    ma200: z.array(z.number())
  }),
  historicalEvents: z.array(z.object({
    date: z.string(),
    title: z.string(),
    impact: z.enum(["positive", "negative", "neutral"])
  }))
});
var companyFinancialHealthSchema = z.object({
  revenueGrowth: z.array(z.object({ year: z.string(), value: z.number(), growth: z.number() })),
  profitTrend: z.array(z.object({ year: z.string(), value: z.number(), growth: z.number() })),
  margins: z.object({
    operating: z.array(z.number()),
    net: z.array(z.number())
  }),
  debtToEquity: z.number(),
  currentRatio: z.number(),
  eps: z.number(),
  bookValuePerShare: z.number(),
  returnMetrics: z.object({
    roe: z.array(z.number()),
    roce: z.array(z.number())
  }),
  cashFlow: z.array(z.number())
});
var companyQuarterlySchema = z.object({
  results: z.array(z.object({
    quarter: z.string(),
    revenue: z.number(),
    profit: z.number(),
    ebitda: z.number(),
    expenses: z.number(),
    eps: z.number(),
    insight: z.string()
  }))
});
var companyPeerComparisonSchema = z.object({
  sector: z.string(),
  peers: z.array(z.object({
    name: z.string(),
    metrics: z.object({
      revenue: z.number(),
      peRatio: z.number(),
      volatility: z.number(),
      sentiment: z.string(),
      marketCap: z.number(),
      yearReturn: z.number()
    })
  }))
});
var companyShareholdingSchema = z.object({
  current: z.object({
    promoters: z.number(),
    institutional: z.number(),
    retail: z.number(),
    others: z.number()
  }),
  quarterlyTrend: z.array(z.object({
    quarter: z.string(),
    promoters: z.number(),
    institutional: z.number(),
    retail: z.number(),
    others: z.number()
  })),
  topInvestors: z.array(z.object({
    name: z.string(),
    type: z.string(),
    holding: z.number(),
    shares: z.number()
  }))
});
var companyRiskProfileSchema = z.object({
  risks: z.array(z.object({
    category: z.string(),
    severity: z.enum(["low", "medium", "high"]),
    description: z.string(),
    mitigation: z.string()
  }))
});
var companyInnovationSchema = z.object({
  rdSpend: z.number(),
  patents: z.number(),
  activeInitiatives: z.array(z.object({
    name: z.string(),
    description: z.string(),
    status: z.string(),
    investment: z.number()
  }))
});
var companyDividendsSchema = z.object({
  currentYield: z.number(),
  payoutRatio: z.number(),
  consistencyScore: z.number(),
  history: z.array(z.object({
    year: z.string(),
    dividendPerShare: z.number()
  })),
  bonusAndSplits: z.array(z.object({
    year: z.string(),
    type: z.string(),
    ratio: z.string()
  }))
});
var companyEventsSchema = z.object({
  timeline: z.array(z.object({
    date: z.string(),
    type: z.string(),
    title: z.string(),
    description: z.string()
  }))
});
var companyNewsSentimentSchema = z.object({
  overall: z.number(),
  daily: z.array(z.object({
    date: z.string(),
    positive: z.number(),
    neutral: z.number(),
    negative: z.number(),
    topHeadlines: z.array(z.string())
  }))
});
var companyForecastSchema = z.object({
  shortTerm: z.object({
    horizon: z.string(),
    prediction: z.string(),
    confidence: z.number(),
    targetLow: z.number(),
    targetHigh: z.number()
  }),
  longTerm: z.object({
    horizon: z.string(),
    prediction: z.string(),
    confidence: z.number(),
    targetLow: z.number(),
    targetHigh: z.number()
  })
});
var companyTechnicalSchema = z.object({
  rsi: z.number(),
  macd: z.object({
    macdLine: z.number(),
    signal: z.number(),
    histogram: z.number()
  }),
  momentumScore: z.number(),
  supportResistance: z.array(z.object({
    type: z.string(),
    price: z.number()
  })),
  pivotPoints: z.object({
    pivot: z.number(),
    r1: z.number(),
    r2: z.number(),
    s1: z.number(),
    s2: z.number()
  })
});
var companyValuationSchema = z.object({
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
    median: z.number()
  })
});
var companyOpportunitySchema = z.object({
  score: z.number(),
  recommendation: z.enum(["buy", "hold", "wait"]),
  factors: z.array(z.object({
    name: z.string(),
    impact: z.number(),
    description: z.string()
  }))
});
var companyStabilitySchema = z.object({
  beta: z.number(),
  volatilityVsNifty: z.number(),
  volatilityVsSector: z.number(),
  stabilityScore: z.number(),
  riskCategory: z.enum(["safe", "moderate", "volatile"])
});
var companySummarySchema = z.object({
  beginnerSummary: z.string(),
  airRecommendation: z.object({
    summary: z.string(),
    action: z.enum(["buy", "hold", "wait", "sell"]),
    reasoning: z.array(z.string()),
    suitableFor: z.array(z.string())
  })
});
var companyIntelligenceSchema = z.object({
  core: companyCoreSchema,
  overview: companyOverviewSchema,
  leadership: companyLeadershipSchema,
  quarterly: companyQuarterlySchema,
  newsSentiment: companyNewsSentimentSchema,
  forecast: companyForecastSchema,
  valuation: companyValuationSchema,
  opportunity: companyOpportunitySchema,
  stability: companyStabilitySchema,
  summary: companySummarySchema
});

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/company/:name", (req, res) => {
    const companyName = req.params.name;
    const companyData = getCompanyData(companyName);
    if (!companyData) {
      return res.status(404).json({ error: "Company not found" });
    }
    res.json(companyData);
  });
  app2.get("/api/intelligence/:symbol", (req, res) => {
    const symbol = req.params.symbol;
    const intelligence = getCompanyIntelligence(symbol);
    if (!intelligence) {
      return res.status(404).json({ error: "Company intelligence not found" });
    }
    res.json(intelligence);
  });
  app2.get("/api/intelligence/:symbol/historical", (req, res) => {
    const symbol = req.params.symbol;
    const historical = getCompanyHistoricalData(symbol);
    if (!historical) {
      return res.status(404).json({ error: "Historical data not found" });
    }
    res.json(historical);
  });
  app2.get("/api/intelligence/:symbol/financials", (req, res) => {
    const symbol = req.params.symbol;
    const financials = getCompanyFinancialHealth(symbol);
    if (!financials) {
      return res.status(404).json({ error: "Financial data not found" });
    }
    res.json(financials);
  });
  app2.get("/api/intelligence/:symbol/peers", (req, res) => {
    const symbol = req.params.symbol;
    const peers = getCompanyPeerComparison(symbol);
    if (!peers) {
      return res.status(404).json({ error: "Peer comparison data not found" });
    }
    res.json(peers);
  });
  app2.get("/api/intelligence/:symbol/shareholding", (req, res) => {
    const symbol = req.params.symbol;
    const shareholding = getCompanyShareholding(symbol);
    if (!shareholding) {
      return res.status(404).json({ error: "Shareholding data not found" });
    }
    res.json(shareholding);
  });
  app2.get("/api/intelligence/:symbol/risks", (req, res) => {
    const symbol = req.params.symbol;
    const risks = getCompanyRisks(symbol);
    if (!risks) {
      return res.status(404).json({ error: "Risk data not found" });
    }
    res.json(risks);
  });
  app2.get("/api/intelligence/:symbol/innovation", (req, res) => {
    const symbol = req.params.symbol;
    const innovation = getCompanyInnovation(symbol);
    if (!innovation) {
      return res.status(404).json({ error: "Innovation data not found" });
    }
    res.json(innovation);
  });
  app2.get("/api/intelligence/:symbol/dividends", (req, res) => {
    const symbol = req.params.symbol;
    const dividends = getCompanyDividends(symbol);
    if (!dividends) {
      return res.status(404).json({ error: "Dividend data not found" });
    }
    res.json(dividends);
  });
  app2.get("/api/intelligence/:symbol/events", (req, res) => {
    const symbol = req.params.symbol;
    const events = getCompanyEvents(symbol);
    if (!events) {
      return res.status(404).json({ error: "Events data not found" });
    }
    res.json(events);
  });
  app2.get("/api/intelligence/:symbol/technical", (req, res) => {
    const symbol = req.params.symbol;
    const technical = getCompanyTechnical(symbol);
    if (!technical) {
      return res.status(404).json({ error: "Technical data not found" });
    }
    res.json(technical);
  });
  app2.get("/api/market", (req, res) => {
    const marketData = getMarketData();
    res.json(marketData);
  });
  app2.get("/api/market/enhanced", (req, res) => {
    const enhancedMarketData2 = getEnhancedMarketData();
    res.json(enhancedMarketData2);
  });
  app2.post("/api/portfolio", (req, res) => {
    const { holdings } = req.body;
    if (!holdings || !Array.isArray(holdings) || holdings.length === 0) {
      return res.status(400).json({ error: "Holdings are required" });
    }
    const totalValue = holdings.reduce((sum, h) => sum + h.shares * h.value, 0);
    const portfolioAnalysis = {
      totalValue,
      totalGainLoss: totalValue * 0.08,
      totalGainLossPercent: 8,
      holdings: holdings.map((h) => ({
        company: h.company,
        shares: h.shares,
        currentValue: h.shares * h.value,
        gainLoss: h.shares * h.value * 0.12,
        gainLossPercent: 12,
        sentiment: "positive"
      })),
      currentAllocation: [
        { name: "Technology", value: totalValue * 0.45, percentage: 45 },
        { name: "Finance", value: totalValue * 0.3, percentage: 30 },
        { name: "Energy", value: totalValue * 0.25, percentage: 25 }
      ],
      suggestedAllocation: [
        { name: "Technology", value: totalValue * 0.4, percentage: 40 },
        { name: "Finance", value: totalValue * 0.25, percentage: 25 },
        { name: "FMCG", value: totalValue * 0.25, percentage: 25 },
        { name: "Healthcare", value: totalValue * 0.1, percentage: 10 }
      ],
      aiSuggestion: {
        emoji: "\u{1F4A1}",
        sentiment: "Optimistic",
        message: "Your portfolio shows strong tech exposure. Consider diversifying into FMCG and Healthcare sectors for better stability and consistent growth.",
        expectedGain: "12% higher stability with 8-10% annual returns",
        riskLevel: "medium"
      }
    };
    res.json(portfolioAnalysis);
  });
  app2.post("/api/planner", (req, res) => {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    const response = getChatResponse(message);
    res.json(response);
  });
  app2.post("/api/tax-calculator", (req, res) => {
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
    const holdingPeriodDays = Math.floor((sale.getTime() - purchase.getTime()) / (1e3 * 60 * 60 * 24));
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
        exemptionLimit = 125e3;
      } else {
        taxRate = 20;
      }
    } else if (investmentType === "mutualFund") {
      isLongTerm = holdingPeriodDays >= 365;
      if (isLongTerm) {
        taxRate = 12.5;
        exemptionLimit = 125e3;
      } else {
        taxRate = 20;
      }
    } else if (investmentType === "bond") {
      isLongTerm = holdingPeriodDays >= 1095;
      taxRate = isLongTerm ? 12.5 : 20;
    }
    const taxableGain = isLongTerm ? Math.max(0, capitalGain - exemptionLimit) : Math.max(0, capitalGain);
    const baseTax = taxableGain * taxRate / 100;
    const cess = baseTax * 0.04;
    const totalTax = baseTax + cess;
    const netProceeds = grossProceeds - costBasis - totalTax;
    const round = (num) => Math.round(num * 100) / 100;
    const result = {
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
        cess: round(cess)
      },
      message: isLongTerm ? `Long Term Capital Gain (LTCG): Held for ${holdingPeriodDays} days. Tax rate: ${taxRate}% on gains above \u20B9${exemptionLimit.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : `Short Term Capital Gain (STCG): Held for ${holdingPeriodDays} days. Tax rate: ${taxRate}% on total gains`
    };
    res.json(result);
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "3002", 10);
  server.listen(port, () => {
    log(`serving on port ${port}`);
  });
})();
