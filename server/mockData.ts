import type { 
  CompanySentiment, 
  MarketOverview, 
  ChatMessage, 
  EnhancedMarketOverview,
  CompanyIntelligence,
  CompanyHistoricalSeries,
  CompanyFinancialHealth,
  CompanyPeerComparison,
  CompanyShareholding,
  CompanyRiskProfile,
  CompanyInnovation,
  CompanyDividends,
  CompanyEvents,
  CompanyTechnical,
} from "@shared/schema";

export const companiesData: Record<string, CompanySentiment> = {
  // Indian Companies
  tcs: {
    name: "TCS",
    sentiment: "positive",
    sentimentScore: 0.72,
    emoji: "😊",
    summary: "TCS maintains strong performance with robust digital transformation deals and expanding cloud services. North American market shows solid revenue growth with stable margin profile.",
    currentPrice: 3842.50,
    priceChange: 45.30,
    priceChangePercent: 1.19,
    trend: [3750, 3780, 3800, 3820, 3835, 3842, 3850],
    news: [
      {
        title: "TCS Q2 Results Beat Estimates, Digital Revenue Grows 15%",
        source: "Economic Times",
        timestamp: "2 hours ago",
      },
      {
        title: "Major Banking Deal Won in Europe Worth $500M",
        source: "Business Standard",
        timestamp: "5 hours ago",
      },
      {
        title: "TCS Expands AI/ML Center in Bangalore",
        source: "Mint",
        timestamp: "1 day ago",
      },
    ],
  },
  reliance: {
    name: "Reliance Industries",
    sentiment: "positive",
    sentimentScore: 0.68,
    emoji: "😊",
    summary: "Reliance shows strength across retail, telecom, and energy segments. Jio continues subscriber growth while retail expansion accelerates in tier-2 cities.",
    currentPrice: 2845.75,
    priceChange: 32.50,
    priceChangePercent: 1.15,
    trend: [2780, 2795, 2810, 2825, 2835, 2842, 2846],
    news: [
      {
        title: "Jio Adds 5M Subscribers in Q2, ARPU Shows Growth",
        source: "Financial Express",
        timestamp: "3 hours ago",
      },
      {
        title: "Retail Division Opens 150 New Stores",
        source: "Livemint",
        timestamp: "6 hours ago",
      },
      {
        title: "Green Energy Projects On Track for 2025 Launch",
        source: "Bloomberg Quint",
        timestamp: "1 day ago",
      },
    ],
  },
  hdfc: {
    name: "HDFC Bank",
    sentiment: "positive",
    sentimentScore: 0.65,
    emoji: "😊",
    summary: "HDFC Bank maintains asset quality leadership with steady loan growth across retail and corporate segments. Digital banking initiatives drive customer acquisition.",
    currentPrice: 1685.40,
    priceChange: 18.75,
    priceChangePercent: 1.12,
    trend: [1650, 1660, 1668, 1675, 1680, 1684, 1685],
    news: [
      {
        title: "Q2 Net Profit Rises 18%, NPA Ratio Lowest in Industry",
        source: "Moneycontrol",
        timestamp: "2 hours ago",
      },
      {
        title: "Digital Banking Users Cross 50M Mark",
        source: "Hindu BusinessLine",
        timestamp: "4 hours ago",
      },
      {
        title: "Rural Lending Initiative Expands to 100 New Districts",
        source: "Economic Times",
        timestamp: "1 day ago",
      },
    ],
  },
  infosys: {
    name: "Infosys",
    sentiment: "neutral",
    sentimentScore: 0.35,
    emoji: "😐",
    summary: "Infosys faces margin pressure but maintains deal momentum. Large deal pipeline remains healthy though execution timelines extend in uncertain environment.",
    currentPrice: 1542.30,
    priceChange: -8.45,
    priceChangePercent: -0.55,
    trend: [1560, 1555, 1548, 1545, 1543, 1542, 1542],
    news: [
      {
        title: "Q2 Margins Under Pressure, Cuts FY Guidance",
        source: "Reuters India",
        timestamp: "1 hour ago",
      },
      {
        title: "Major Insurance Client Signs Multi-Year Deal",
        source: "ET Tech",
        timestamp: "5 hours ago",
      },
      {
        title: "Attrition Rate Decreases to 12% from 15%",
        source: "Moneycontrol",
        timestamp: "1 day ago",
      },
    ],
  },
  icici: {
    name: "ICICI Bank",
    sentiment: "positive",
    sentimentScore: 0.70,
    emoji: "😊",
    summary: "ICICI Bank reports strong performance with improved retail franchise and digital lending growth. Credit costs remain benign with stable asset quality.",
    currentPrice: 1145.60,
    priceChange: 12.30,
    priceChangePercent: 1.08,
    trend: [1115, 1120, 1128, 1135, 1140, 1144, 1146],
    news: [
      {
        title: "Q2 Profit Jumps 20%, Retail Loans Grow 16%",
        source: "Business Standard",
        timestamp: "2 hours ago",
      },
      {
        title: "iMobile App Crosses 20M Active Users",
        source: "Mint",
        timestamp: "4 hours ago",
      },
      {
        title: "CASA Ratio Improves to 45%, Best in Private Banks",
        source: "Financial Express",
        timestamp: "1 day ago",
      },
    ],
  },
  airtel: {
    name: "Bharti Airtel",
    sentiment: "positive",
    sentimentScore: 0.73,
    emoji: "😄",
    summary: "Bharti Airtel leads 5G rollout with aggressive subscriber additions. ARPU improvement trajectory continues while Africa operations stabilize.",
    currentPrice: 1542.80,
    priceChange: 28.40,
    priceChangePercent: 1.88,
    trend: [1480, 1495, 1510, 1525, 1535, 1540, 1543],
    news: [
      {
        title: "5G Network Now Live in 500+ Cities",
        source: "ET Telecom",
        timestamp: "1 hour ago",
      },
      {
        title: "ARPU Crosses ₹200, Highest in Industry",
        source: "Economic Times",
        timestamp: "3 hours ago",
      },
      {
        title: "Africa Operations Turn EBITDA Positive",
        source: "Business Standard",
        timestamp: "1 day ago",
      },
    ],
  },
  kotak: {
    name: "Kotak Mahindra Bank",
    sentiment: "positive",
    sentimentScore: 0.60,
    emoji: "😊",
    summary: "Kotak Bank shows balanced growth across retail and commercial banking. Strong liability franchise supports margin expansion.",
    currentPrice: 1842.25,
    priceChange: 15.80,
    priceChangePercent: 0.86,
    trend: [1810, 1820, 1828, 1835, 1838, 1840, 1842],
    news: [
      {
        title: "Q2 Results Meet Expectations, Loan Growth at 14%",
        source: "Moneycontrol",
        timestamp: "2 hours ago",
      },
      {
        title: "Credit Card Base Grows 18% YoY",
        source: "Mint",
        timestamp: "6 hours ago",
      },
      {
        title: "Wealth Management AUM Crosses ₹2 Lakh Crore",
        source: "Economic Times",
        timestamp: "1 day ago",
      },
    ],
  },
  lt: {
    name: "Larsen & Toubro",
    sentiment: "positive",
    sentimentScore: 0.68,
    emoji: "😊",
    summary: "L&T secures major infrastructure orders with strong order book visibility. Execution improving across core segments.",
    currentPrice: 3542.60,
    priceChange: 42.30,
    priceChangePercent: 1.21,
    trend: [3450, 3475, 3495, 3515, 3530, 3540, 3543],
    news: [
      {
        title: "Wins ₹15,000 Cr Infrastructure Order from Railways",
        source: "Business Standard",
        timestamp: "3 hours ago",
      },
      {
        title: "Q2 Order Inflow Highest in 3 Years",
        source: "Economic Times",
        timestamp: "5 hours ago",
      },
      {
        title: "Defense Segment Revenue Grows 25% YoY",
        source: "Hindu BusinessLine",
        timestamp: "1 day ago",
      },
    ],
  },
  titan: {
    name: "Titan Company",
    sentiment: "positive",
    sentimentScore: 0.75,
    emoji: "😄",
    summary: "Titan shows strong festive demand across jewelry and watches. Premium segment outperforms with expanding store network.",
    currentPrice: 3245.40,
    priceChange: 52.30,
    priceChangePercent: 1.64,
    trend: [3150, 3175, 3195, 3220, 3235, 3242, 3245],
    news: [
      {
        title: "Festive Sales Up 30%, Gold Jewelry Leads Growth",
        source: "Mint",
        timestamp: "2 hours ago",
      },
      {
        title: "Opens 50 New Tanishq Stores in Q2",
        source: "Economic Times",
        timestamp: "4 hours ago",
      },
      {
        title: "CaratLane Integration Drives Online Sales",
        source: "Business Standard",
        timestamp: "1 day ago",
      },
    ],
  },
  hul: {
    name: "Hindustan Unilever",
    sentiment: "neutral",
    sentimentScore: 0.25,
    emoji: "😐",
    summary: "HUL faces volume pressure in urban markets though rural shows early recovery signs. Premium portfolio expansion continues despite headwinds.",
    currentPrice: 2342.50,
    priceChange: -12.30,
    priceChangePercent: -0.52,
    trend: [2370, 2365, 2358, 2350, 2345, 2343, 2343],
    news: [
      {
        title: "Q2 Volume Growth Remains Weak at 1%",
        source: "Economic Times",
        timestamp: "1 hour ago",
      },
      {
        title: "Rural Markets Show Green Shoots of Recovery",
        source: "Financial Express",
        timestamp: "5 hours ago",
      },
      {
        title: "Launches Premium Range in Personal Care",
        source: "Mint",
        timestamp: "1 day ago",
      },
    ],
  },
  tesla: {
    name: "Tesla",
    sentiment: "positive",
    sentimentScore: 0.75,
    emoji: "😄",
    summary: "Tesla shows strong momentum in electric vehicle market with expanding production capacity. Recent innovations in battery technology and autonomous driving continue to drive investor optimism.",
    currentPrice: 242.84,
    priceChange: 12.45,
    priceChangePercent: 5.4,
    trend: [230, 232, 235, 238, 240, 242, 245],
    news: [
      {
        title: "Tesla Reports Record Deliveries in Q4",
        source: "Financial Times",
        timestamp: "2 hours ago",
      },
      {
        title: "New Gigafactory Construction Ahead of Schedule",
        source: "Reuters",
        timestamp: "5 hours ago",
      },
      {
        title: "Autonomous Driving Technology Breakthrough Announced",
        source: "Bloomberg",
        timestamp: "1 day ago",
      },
    ],
  },
  apple: {
    name: "Apple",
    sentiment: "positive",
    sentimentScore: 0.65,
    emoji: "😊",
    summary: "Apple maintains strong position with robust iPhone sales and growing services revenue. Vision Pro launch shows promising early adoption despite premium pricing.",
    currentPrice: 189.33,
    priceChange: 3.21,
    priceChangePercent: 1.7,
    trend: [185, 186, 187, 188, 187, 188, 189],
    news: [
      {
        title: "iPhone 15 Sales Exceed Expectations in Asian Markets",
        source: "Wall Street Journal",
        timestamp: "3 hours ago",
      },
      {
        title: "Services Revenue Hits All-Time High",
        source: "CNBC",
        timestamp: "6 hours ago",
      },
      {
        title: "Vision Pro Pre-orders Show Strong Demand",
        source: "TechCrunch",
        timestamp: "1 day ago",
      },
    ],
  },
  microsoft: {
    name: "Microsoft",
    sentiment: "positive",
    sentimentScore: 0.8,
    emoji: "🚀",
    summary: "Microsoft leads in cloud computing and AI integration. Azure growth accelerates while AI-powered services show strong enterprise adoption.",
    currentPrice: 378.91,
    priceChange: 8.67,
    priceChangePercent: 2.3,
    trend: [365, 368, 372, 375, 376, 377, 379],
    news: [
      {
        title: "Azure Cloud Revenue Grows 28% Year-over-Year",
        source: "Forbes",
        timestamp: "1 hour ago",
      },
      {
        title: "Microsoft AI Assistant Reaches 100M Users",
        source: "The Verge",
        timestamp: "4 hours ago",
      },
      {
        title: "Enterprise Clients Embrace Microsoft 365 Copilot",
        source: "ZDNet",
        timestamp: "8 hours ago",
      },
    ],
  },
  google: {
    name: "Google",
    sentiment: "neutral",
    sentimentScore: 0.2,
    emoji: "😐",
    summary: "Google faces regulatory challenges while maintaining advertising dominance. Gemini AI rollout shows potential but competition intensifies in cloud and AI sectors.",
    currentPrice: 141.80,
    priceChange: -1.23,
    priceChangePercent: -0.9,
    trend: [145, 144, 143, 142, 142, 141, 142],
    news: [
      {
        title: "Antitrust Concerns Continue to Mount",
        source: "Reuters",
        timestamp: "2 hours ago",
      },
      {
        title: "Gemini AI Shows Promise in Early Tests",
        source: "Wired",
        timestamp: "5 hours ago",
      },
      {
        title: "Search Ad Revenue Remains Strong Despite Competition",
        source: "AdAge",
        timestamp: "1 day ago",
      },
    ],
  },
  amazon: {
    name: "Amazon",
    sentiment: "positive",
    sentimentScore: 0.55,
    emoji: "😄",
    summary: "Amazon expands cloud and e-commerce leadership. AWS growth remains robust while retail operations show improved efficiency and profitability.",
    currentPrice: 151.94,
    priceChange: 4.32,
    priceChangePercent: 2.9,
    trend: [145, 146, 148, 149, 150, 151, 152],
    news: [
      {
        title: "AWS Captures Growing Enterprise Market Share",
        source: "Business Insider",
        timestamp: "3 hours ago",
      },
      {
        title: "Prime Membership Hits Record Numbers",
        source: "CNBC",
        timestamp: "7 hours ago",
      },
      {
        title: "Logistics Efficiency Drives Profit Margins Higher",
        source: "Bloomberg",
        timestamp: "1 day ago",
      },
    ],
  },
};

export const marketOverviewData: MarketOverview = {
  overallSentiment: "positive",
  sentimentScore: 65,
  emoji: "😊",
  sentimentLabel: "Optimistic",
  timestamp: new Date().toLocaleString(),
  indices: [
    {
      name: "S&P 500",
      value: 4783.45,
      change: 23.67,
      changePercent: 0.5,
      trend: [4720, 4735, 4750, 4760, 4770, 4780, 4783],
    },
    {
      name: "NASDAQ",
      value: 15043.97,
      change: 95.34,
      changePercent: 0.6,
      trend: [14850, 14900, 14950, 15000, 15020, 15035, 15044],
    },
    {
      name: "NIFTY 50",
      value: 21854.05,
      change: 112.30,
      changePercent: 0.5,
      trend: [21600, 21650, 21700, 21750, 21800, 21835, 21854],
    },
    {
      name: "SENSEX",
      value: 72240.26,
      change: 245.32,
      changePercent: 0.3,
      trend: [71800, 71900, 72000, 72100, 72150, 72200, 72240],
    },
  ],
  sentimentTimeline: [
    { date: "Mon", emoji: "😊", sentiment: "Positive" },
    { date: "Tue", emoji: "😄", sentiment: "Very Positive" },
    { date: "Wed", emoji: "😐", sentiment: "Neutral" },
    { date: "Thu", emoji: "😊", sentiment: "Positive" },
    { date: "Fri", emoji: "😄", sentiment: "Very Positive" },
    { date: "Sat", emoji: "😊", sentiment: "Positive" },
    { date: "Sun", emoji: "😊", sentiment: "Positive" },
  ],
  sectors: [
    {
      name: "Technology",
      emoji: "💻",
      sentiment: "Very Positive",
      sentimentScore: 0.8,
      performance: 2.4,
    },
    {
      name: "Finance",
      emoji: "🏦",
      sentiment: "Positive",
      sentimentScore: 0.5,
      performance: 1.2,
    },
    {
      name: "Energy",
      emoji: "⚡",
      sentiment: "Neutral",
      sentimentScore: 0.1,
      performance: 0.3,
    },
    {
      name: "Healthcare",
      emoji: "🏥",
      sentiment: "Positive",
      sentimentScore: 0.6,
      performance: 1.8,
    },
    {
      name: "Consumer",
      emoji: "🛒",
      sentiment: "Positive",
      sentimentScore: 0.4,
      performance: 1.1,
    },
    {
      name: "Industrial",
      emoji: "🏭",
      sentiment: "Neutral",
      sentimentScore: 0.2,
      performance: 0.7,
    },
  ],
};

// Enhanced Market Overview Data with India-focused features
export const enhancedMarketData: EnhancedMarketOverview = {
  timestamp: new Date().toLocaleString(),
  overallSentiment: "positive",
  sentimentScore: 0.68,
  
  // India Market Heat Indicators
  indiaHeat: {
    nifty50: {
      value: 25879.35,
      change: 142.80,
      changePercent: 0.55,
      emotion: "😊",
      trend: [25600, 25680, 25720, 25780, 25820, 25865, 25879],
    },
    sensex: {
      value: 84235.60,
      change: 312.45,
      changePercent: 0.37,
      emotion: "😊",
      trend: [83700, 83850, 83950, 84050, 84150, 84220, 84236],
    },
    bankNifty: {
      value: 56242.85,
      change: 384.50,
      changePercent: 0.69,
      emotion: "😊",
      trend: [55600, 55750, 55890, 55980, 56050, 56180, 56243],
    },
    niftyMidcap: {
      value: 14685.40,
      change: 95.20,
      changePercent: 0.65,
      emotion: "😊",
      trend: [14450, 14520, 14580, 14630, 14660, 14675, 14685],
    },
    indiaVix: {
      value: 14.25,
      status: "low",
      color: "green",
      description: "Low volatility indicates stable market conditions",
    },
  },
  
  // Market Breadth
  marketBreadth: {
    advancers: 1842,
    decliners: 1156,
    unchanged: 112,
    new52WeekHighs: 45,
    new52WeekLows: 12,
    topGainers: [
      { name: "Titan Company", price: 3245.40, change: 52.30, changePercent: 1.64 },
      { name: "Bharti Airtel", price: 1542.80, change: 28.40, changePercent: 1.88 },
      { name: "L&T", price: 3542.60, change: 42.30, changePercent: 1.21 },
      { name: "TCS", price: 3842.50, change: 45.30, changePercent: 1.19 },
      { name: "Reliance", price: 2845.75, change: 32.50, changePercent: 1.15 },
    ],
    topLosers: [
      { name: "HUL", price: 2342.50, change: -12.30, changePercent: -0.52 },
      { name: "Infosys", price: 1542.30, change: -8.45, changePercent: -0.55 },
      { name: "Asian Paints", price: 2845.20, change: -18.60, changePercent: -0.65 },
      { name: "Nestle India", price: 24520.40, change: -185.30, changePercent: -0.75 },
      { name: "Britannia", price: 4842.80, change: -42.20, changePercent: -0.86 },
    ],
    mostActiveByVolume: [
      { name: "TCS", volume: "2.4M", price: 3842.50, changePercent: 1.19 },
      { name: "Reliance", volume: "2.1M", price: 2845.75, changePercent: 1.15 },
      { name: "ICICI Bank", volume: "1.8M", price: 1145.60, changePercent: 1.08 },
      { name: "HDFC Bank", volume: "1.6M", price: 1685.40, changePercent: 1.12 },
      { name: "Bharti Airtel", volume: "1.4M", price: 1542.80, changePercent: 1.88 },
    ],
  },
  
  // Global Markets Influence
  globalMarkets: [
    { name: "Dow Jones", value: 43825.45, change: 245.30, changePercent: 0.56, sparkline: [43500, 43580, 43650, 43720, 43780, 43810, 43825] },
    { name: "NASDAQ", value: 19486.78, change: 124.50, changePercent: 0.64, sparkline: [19250, 19310, 19370, 19420, 19460, 19480, 19487] },
    { name: "Nikkei 225", value: 38456.30, change: -156.40, changePercent: -0.41, sparkline: [38700, 38650, 38580, 38520, 38480, 38470, 38456] },
    { name: "Hang Seng", value: 20245.60, change: 85.20, changePercent: 0.42, sparkline: [20050, 20100, 20150, 20180, 20210, 20235, 20246] },
  ],
  
  // Enhanced Sector Heatmap with India-specific sectors
  sectorHeatmap: [
    { name: "IT Services", emoji: "💻", performance: 1.82, volatility: "Low", sentiment: "Positive", sentimentScore: 0.75, description: "Strong digital transformation demand" },
    { name: "Pharma", emoji: "💊", performance: 2.24, volatility: "Moderate", sentiment: "Very Positive", sentimentScore: 0.85, description: "US generics pricing stable, exports strong" },
    { name: "Banking", emoji: "🏦", performance: 1.15, volatility: "Low", sentiment: "Positive", sentimentScore: 0.68, description: "Credit growth robust, NPAs declining" },
    { name: "Auto", emoji: "🚗", performance: 0.92, volatility: "Moderate", sentiment: "Positive", sentimentScore: 0.60, description: "Festive demand pickup, EV adoption accelerating" },
    { name: "FMCG", emoji: "🛒", performance: 0.12, volatility: "Low", sentiment: "Neutral", sentimentScore: 0.20, description: "Urban slowdown offset by rural recovery" },
    { name: "Metals", emoji: "⚙️", performance: -0.35, volatility: "High", sentiment: "Negative", sentimentScore: -0.25, description: "China demand concerns, commodity prices weak" },
    { name: "Real Estate", emoji: "🏗️", performance: 1.48, volatility: "Moderate", sentiment: "Positive", sentimentScore: 0.70, description: "Premium segment strong, inventory clearing" },
    { name: "Telecom", emoji: "📱", performance: 1.95, volatility: "Low", sentiment: "Very Positive", sentimentScore: 0.82, description: "5G rollout driving ARPU improvement" },
    { name: "Energy", emoji: "⚡", performance: -0.18, volatility: "Moderate", sentiment: "Neutral", sentimentScore: 0.05, description: "Crude oil volatility impacting margins" },
  ],
  
  // Top Indian Companies Carousel
  topCompanies: [
    { id: "tcs", name: "TCS", price: 3842.50, change: 45.30, changePercent: 1.19, sparkline: [3750, 3780, 3800, 3820, 3835, 3842, 3850], sentiment: "positive", emoji: "😊", marketCap: "₹15.1L Cr" },
    { id: "reliance", name: "Reliance", price: 2845.75, change: 32.50, changePercent: 1.15, sparkline: [2780, 2795, 2810, 2825, 2835, 2842, 2846], sentiment: "positive", emoji: "😊", marketCap: "₹19.2L Cr" },
    { id: "hdfc", name: "HDFC Bank", price: 1685.40, change: 18.75, changePercent: 1.12, sparkline: [1650, 1660, 1668, 1675, 1680, 1684, 1685], sentiment: "positive", emoji: "😊", marketCap: "₹12.8L Cr" },
    { id: "icici", name: "ICICI Bank", price: 1145.60, change: 12.30, changePercent: 1.08, sparkline: [1115, 1120, 1128, 1135, 1140, 1144, 1146], sentiment: "positive", emoji: "😊", marketCap: "₹8.1L Cr" },
    { id: "airtel", name: "Bharti Airtel", price: 1542.80, change: 28.40, changePercent: 1.88, sparkline: [1480, 1495, 1510, 1525, 1535, 1540, 1543], sentiment: "positive", emoji: "😄", marketCap: "₹9.2L Cr" },
    { id: "infosys", name: "Infosys", price: 1542.30, change: -8.45, changePercent: -0.55, sparkline: [1560, 1555, 1548, 1545, 1543, 1542, 1542], sentiment: "neutral", emoji: "😐", marketCap: "₹6.4L Cr" },
    { id: "kotak", name: "Kotak Bank", price: 1842.25, change: 15.80, changePercent: 0.86, sparkline: [1810, 1820, 1828, 1835, 1838, 1840, 1842], sentiment: "positive", emoji: "😊", marketCap: "₹3.7L Cr" },
    { id: "lt", name: "L&T", price: 3542.60, change: 42.30, changePercent: 1.21, sparkline: [3450, 3475, 3495, 3515, 3530, 3540, 3543], sentiment: "positive", emoji: "😊", marketCap: "₹4.9L Cr" },
    { id: "titan", name: "Titan", price: 3245.40, change: 52.30, changePercent: 1.64, sparkline: [3150, 3175, 3195, 3220, 3235, 3242, 3245], sentiment: "positive", emoji: "😄", marketCap: "₹2.9L Cr" },
    { id: "hul", name: "HUL", price: 2342.50, change: -12.30, changePercent: -0.52, sparkline: [2370, 2365, 2358, 2350, 2345, 2343, 2343], sentiment: "neutral", emoji: "😐", marketCap: "₹5.5L Cr" },
  ],
  
  // Macroeconomic Indicators
  macroIndicators: {
    rbiRepoRate: {
      value: 6.50,
      lastChange: "No change (Oct 2024)",
      trend: "stable",
    },
    crudeOil: {
      value: 82.45,
      change: -1.24,
      unit: "USD/barrel",
    },
    gold: {
      value: 63240,
      change: 185,
      unit: "₹/10g",
    },
    usdInr: {
      value: 83.42,
      change: 0.08,
    },
    fiiDii: {
      fii: {
        value: 2450,
        type: "outflow",
      },
      dii: {
        value: 3820,
        type: "inflow",
      },
    },
  },
  
  // AI-Generated Trending Keywords
  trendingKeywords: [
    { keyword: "IT sector bullish on rate cuts", sentiment: "positive", emoji: "📈" },
    { keyword: "Pharma exports strong", sentiment: "positive", emoji: "💊" },
    { keyword: "Banking credit growth robust", sentiment: "positive", emoji: "🏦" },
    { keyword: "FMCG urban demand weak", sentiment: "negative", emoji: "📉" },
    { keyword: "5G driving telecom ARPU", sentiment: "positive", emoji: "📱" },
    { keyword: "FII selling pressure continues", sentiment: "neutral", emoji: "💹" },
    { keyword: "DII buying supports market", sentiment: "positive", emoji: "💪" },
    { keyword: "PSU banks outperforming", sentiment: "positive", emoji: "🏛️" },
  ],
  
  // Market Historical Data for Panoramic Graph (NIFTY 50)
  marketHistory: {
    "1D": [
      { timestamp: "9:15", price: 25736, volume: 1250000, average: 25750 },
      { timestamp: "10:00", price: 25758, volume: 1420000, average: 25755 },
      { timestamp: "11:00", price: 25782, volume: 1680000, average: 25765 },
      { timestamp: "12:00", price: 25795, volume: 1580000, average: 25775 },
      { timestamp: "13:00", price: 25812, volume: 1720000, average: 25785 },
      { timestamp: "14:00", price: 25845, volume: 1850000, average: 25800 },
      { timestamp: "15:00", price: 25865, volume: 1920000, average: 25815 },
      { timestamp: "15:30", price: 25879, volume: 2050000, average: 25830 },
    ],
    "1W": [
      { timestamp: "Mon", price: 25542, volume: 15200000, average: 25550 },
      { timestamp: "Tue", price: 25598, volume: 16500000, average: 25570 },
      { timestamp: "Wed", price: 25645, volume: 17800000, average: 25595 },
      { timestamp: "Thu", price: 25712, volume: 18200000, average: 25625 },
      { timestamp: "Fri", price: 25879, volume: 19500000, average: 25675 },
    ],
    "1M": [
      { timestamp: "Oct 14", price: 24850, volume: 120000000, average: 24900 },
      { timestamp: "Oct 21", price: 25120, volume: 125000000, average: 24985 },
      { timestamp: "Oct 28", price: 25380, volume: 132000000, average: 25117 },
      { timestamp: "Nov 4", price: 25542, volume: 128000000, average: 25223 },
      { timestamp: "Nov 11", price: 25879, volume: 135000000, average: 25354 },
    ],
    "3M": [
      { timestamp: "Aug", price: 24200, volume: 1500000000, average: 24300 },
      { timestamp: "Sep", price: 24680, volume: 1580000000, average: 24440 },
      { timestamp: "Oct", price: 25380, volume: 1620000000, average: 24753 },
      { timestamp: "Nov", price: 25879, volume: 1680000000, average: 25035 },
    ],
    "6M": [
      { timestamp: "May", price: 22450, volume: 8500000000, average: 22500 },
      { timestamp: "Jun", price: 23100, volume: 8800000000, average: 22775 },
      { timestamp: "Jul", price: 23850, volume: 9200000000, average: 23133 },
      { timestamp: "Aug", price: 24200, volume: 9500000000, average: 23400 },
      { timestamp: "Sep", price: 24680, volume: 9800000000, average: 23656 },
      { timestamp: "Oct", price: 25380, volume: 10200000000, average: 23943 },
      { timestamp: "Nov", price: 25879, volume: 10500000000, average: 24220 },
    ],
    "1Y": [
      { timestamp: "Nov '23", price: 19850, volume: 95000000000, average: 19900 },
      { timestamp: "Dec '23", price: 20420, volume: 98000000000, average: 20135 },
      { timestamp: "Jan '24", price: 21100, volume: 102000000000, average: 20457 },
      { timestamp: "Feb '24", price: 21680, volume: 105000000000, average: 20763 },
      { timestamp: "Mar '24", price: 22350, volume: 108000000000, average: 21080 },
      { timestamp: "Apr '24", price: 22100, volume: 106000000000, average: 21250 },
      { timestamp: "May '24", price: 22450, volume: 107500000000, average: 21421 },
      { timestamp: "Jun '24", price: 23100, volume: 110000000000, average: 21628 },
      { timestamp: "Jul '24", price: 23850, volume: 112000000000, average: 21872 },
      { timestamp: "Aug '24", price: 24200, volume: 114000000000, average: 22100 },
      { timestamp: "Sep '24", price: 24680, volume: 116000000000, average: 22357 },
      { timestamp: "Oct '24", price: 25380, volume: 118000000000, average: 22651 },
      { timestamp: "Nov '24", price: 25879, volume: 120000000000, average: 22954 },
    ],
    "5Y": [
      { timestamp: "2019", price: 11623, volume: 450000000000, average: 11700 },
      { timestamp: "2020", price: 13982, volume: 480000000000, average: 12803 },
      { timestamp: "2021", price: 17354, volume: 520000000000, average: 14320 },
      { timestamp: "2022", price: 18105, volume: 550000000000, average: 15266 },
      { timestamp: "2023", price: 21731, volume: 580000000000, average: 16559 },
      { timestamp: "2024", price: 25879, volume: 610000000000, average: 17946 },
    ],
  },
};

export function getEnhancedMarketData(): EnhancedMarketOverview {
  return enhancedMarketData;
}

export const chatResponses: Record<string, ChatMessage> = {
  "₹10000_5years": {
    role: "assistant",
    content: "Great choice for a medium-term investment! For ₹10,000 over 5 years, I recommend a balanced diversified approach to maximize growth while managing risk.",
    timestamp: new Date().toLocaleTimeString(),
    allocation: [
      { category: "Equity Funds", percentage: 40 },
      { category: "Gold ETF", percentage: 30 },
      { category: "Bonds", percentage: 30 },
    ],
    projectedValue: "₹18,200",
    risk: "Moderate",
  },
  retirement: {
    role: "assistant",
    content: "Retirement planning is crucial! Let's build a long-term strategy. Based on typical retirement goals, I suggest a growth-focused portfolio that becomes more conservative as you approach retirement age.",
    timestamp: new Date().toLocaleTimeString(),
    allocation: [
      { category: "Index Funds", percentage: 50 },
      { category: "Bonds", percentage: 25 },
      { category: "Real Estate", percentage: 15 },
      { category: "Emergency Cash", percentage: 10 },
    ],
    projectedValue: "Varies by time horizon",
    risk: "Moderate to Low",
  },
  emergency: {
    role: "assistant",
    content: "An emergency fund is essential! Financial experts recommend 3-6 months of living expenses. Keep this money liquid and easily accessible in low-risk, high-liquidity options.",
    timestamp: new Date().toLocaleTimeString(),
    allocation: [
      { category: "High-Yield Savings", percentage: 60 },
      { category: "Liquid Funds", percentage: 30 },
      { category: "Short-term FD", percentage: 10 },
    ],
    projectedValue: "Stable growth ~4-5% annually",
    risk: "Very Low",
  },
  beginner: {
    role: "assistant",
    content: "Welcome to investing! Starting is the most important step. For beginners, I recommend starting with index funds or ETFs - they're diversified, low-cost, and perfect for learning the market.",
    timestamp: new Date().toLocaleTimeString(),
    allocation: [
      { category: "S&P 500 Index Fund", percentage: 50 },
      { category: "Bond ETF", percentage: 30 },
      { category: "Learning Portfolio", percentage: 20 },
    ],
    projectedValue: "Steady growth potential",
    risk: "Low to Moderate",
  },
  default: {
    role: "assistant",
    content: "I understand you're looking for investment guidance. Could you provide more details about your investment amount, time horizon, and risk tolerance? This will help me give you personalized recommendations. For example: 'I want to invest $5000 for 3 years' or 'I'm planning for retirement in 20 years'.",
    timestamp: new Date().toLocaleTimeString(),
  },
};

export function getCompanyData(name: string): CompanySentiment | undefined {
  const normalizedName = name.toLowerCase().trim();
  return companiesData[normalizedName];
}

export function getMarketData(): MarketOverview {
  return marketOverviewData;
}

export function getChatResponse(message: string): ChatMessage {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("10") && lowerMessage.includes("5")) {
    return chatResponses["₹10000_5years"];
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

// ======================================================================
// COMPANY INTELLIGENCE DATA - Comprehensive, Modular Mock Data
// ======================================================================

import {
  buildFinancialTrend,
  createQuarterlySeries,
  makeNewsHeatmap,
  generateHistoricalPrices,
  createPeerComparison,
  buildFinancialTrendWithGrowth,
} from "./mockData.helpers";

// TCS - Comprehensive Intelligence Data (Primary Showcase)
export const tcsIntelligence: CompanyIntelligence = {
  core: {
    name: "TCS",
    symbol: "TCS",
    sentiment: "positive",
    sentimentScore: 0.72,
    emoji: "😊",
    currentPrice: 3842.50,
    priceChange: 45.30,
    priceChangePercent: 1.19,
  },
  overview: {
    description: "Tata Consultancy Services is India's largest IT services company and a global leader in digital transformation. TCS helps organizations leverage technology to drive innovation, improve efficiency, and create exceptional customer experiences across industries.",
    industry: "Information Technology",
    sector: "IT Services",
    founded: "1968",
    headquarters: "Mumbai, Maharashtra, India",
    employees: "616,000+ (FY24)",
    website: "www.tcs.com",
    businessModel: "TCS operates a global delivery model, providing consulting, software development, infrastructure management, and business process services. Revenue streams include fixed-price projects (45%), time-and-materials engagements (35%), and managed services (20%). Key industries served: BFSI (40%), retail (15%), manufacturing (12%), healthcare (10%), and telecom (8%).",
  },
  leadership: {
    leadership: [
      {
        name: "K Krithivasan",
        role: "CEO & Managing Director",
        tenure: "June 2023 - Present",
        impactSummary: "Leading TCS's AI-first transformation strategy, focusing on generative AI solutions and cloud-native technologies. Under his leadership, TCS has accelerated enterprise AI adoption across Fortune 500 clients.",
      },
      {
        name: "N Ganapathy Subramaniam",
        role: "COO & Executive Director",
        tenure: "2013 - Present",
        impactSummary: "Architect of TCS's industry-leading operational excellence and delivery model. Pioneered the company's Location Independent Agile™ framework, enabling distributed teams to deliver seamlessly.",
      },
      {
        name: "Samir Seksaria",
        role: "CFO",
        tenure: "2022 - Present",
        impactSummary: "Strengthened financial discipline while maintaining industry-leading margins. Champion of shareholder value creation through consistent dividend policy and strategic capital allocation.",
      },
      {
        name: "Natarajan Chandrasekaran",
        role: "Chairman",
        tenure: "2017 - Present",
        impactSummary: "Former TCS CEO who led the company's digital revolution. Now guides strategic direction as Tata Sons Chairman while ensuring TCS remains at forefront of technology innovation.",
      },
    ],
  },
  quarterly: {
    results: createQuarterlySeries(62000, 12, 0.025),
  },
  newsSentiment: makeNewsHeatmap(0.72),
  forecast: {
    shortTerm: {
      horizon: "3 months",
      prediction: "Moderate upside expected",
      confidence: 72,
      targetLow: 3750,
      targetHigh: 3950,
    },
    longTerm: {
      horizon: "12 months",
      prediction: "Strong growth potential with AI tailwinds",
      confidence: 68,
      targetLow: 3900,
      targetHigh: 4300,
    },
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
      median: 26.2,
    },
  },
  opportunity: {
    score: 72,
    recommendation: "buy",
    factors: [
      {
        name: "AI & GenAI Leadership",
        impact: 0.25,
        description: "TCS is at the forefront of generative AI adoption, with 300+ GenAI engagements and proprietary platforms like Jile™ and ignio™.",
      },
      {
        name: "Strong Deal Pipeline",
        impact: 0.20,
        description: "$11.2B total contract value in recent quarter demonstrates robust demand for digital transformation services.",
      },
      {
        name: "Market-Leading Margins",
        impact: 0.18,
        description: "Operating margin of 24-25% significantly outpaces industry average, showcasing operational excellence.",
      },
      {
        name: "Geographic Diversification",
        impact: 0.15,
        description: "Well-balanced revenue across North America (50%), Europe (30%), and emerging markets (20%) reduces concentration risk.",
      },
      {
        name: "Talent & Retention",
        impact: 0.12,
        description: "Industry-low attrition rate of 12-13% ensures delivery stability and client confidence.",
      },
      {
        name: "Digital Revenue Mix",
        impact: 0.10,
        description: "Digital services now account for 65% of revenue, up from 35% five years ago, positioning for future growth.",
      },
    ],
  },
  stability: {
    beta: 0.85,
    volatilityVsNifty: -12,
    volatilityVsSector: -8,
    stabilityScore: 82,
    riskCategory: "safe",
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
        "Valuation at 28.5x PE is premium but justified by superior quality; any dip toward 26x creates compelling entry point",
      ],
      suitableFor: [
        "Long-term investors seeking 12-15% annual returns with dividend income",
        "Conservative investors prioritizing capital preservation with growth",
        "Portfolio builders wanting blue-chip IT exposure without excessive volatility",
        "Dividend seekers - TCS has 20+ year track record of consistent payouts",
        "Retirement accounts and SIP investments due to proven stability",
      ],
    },
  },
};

// TCS - Lazy-Loaded Sections (separate endpoints for performance)
export const tcsHistoricalData: CompanyHistoricalSeries = {
  ipoDate: "2004-08-25",
  ipoPrice: 850,
  allTimeHigh: {
    price: 4043.2,
    date: "2024-01-15",
  },
  allTimeLow: {
    price: 127.5,
    date: "2004-10-08",
  },
  priceHistory: generateHistoricalPrices("2004-08-25", 850, 3842.50, 240),
  movingAverages: {
    ma50: [],
    ma200: [],
  },
  historicalEvents: [
    {
      date: "2023-06-15",
      title: "New CEO Appointment",
      impact: "positive",
    },
    {
      date: "2022-09-21",
      title: "TCS AI.Cloud™ Launch",
      impact: "positive",
    },
  ],
};

export const tcsFinancialHealth: CompanyFinancialHealth = {
  revenueGrowth: buildFinancialTrendWithGrowth(110000, 10, 0.12),
  profitTrend: buildFinancialTrendWithGrowth(28000, 10, 0.13),
  margins: {
    operating: [28.5, 29.2, 29.8, 30.1, 30.5, 31.2, 31.8, 32.1, 32.5, 32.8],
    net: [22.1, 22.8, 23.2, 23.5, 23.8, 24.2, 24.5, 24.8, 25.1, 25.5],
  },
  debtToEquity: 0.02,
  currentRatio: 2.8,
  eps: 88.5,
  bookValuePerShare: 185.2,
  returnMetrics: {
    roe: [42.5, 43.2, 44.1, 44.8, 45.2, 45.8, 46.2, 46.5, 46.8, 47.1],
    roce: [48.2, 49.1, 49.8, 50.2, 50.8, 51.2, 51.8, 52.1, 52.5, 52.8],
  },
  cashFlow: [28000, 29500, 31200, 32800, 34500, 36200, 38100, 40200, 42500, 45000],
};

export const tcsPeerComparison: CompanyPeerComparison = {
  sector: "IT Services",
  peers: [
    {
      name: "Infosys",
      metrics: {
        revenue: 150000,
        peRatio: 25.2,
        volatility: 22,
        sentiment: "positive",
        marketCap: 750000,
        yearReturn: 12.5,
      },
    },
    {
      name: "Wipro",
      metrics: {
        revenue: 110000,
        peRatio: 22.8,
        volatility: 25,
        sentiment: "neutral",
        marketCap: 420000,
        yearReturn: 8.3,
      },
    },
    {
      name: "HCL Tech",
      metrics: {
        revenue: 95000,
        peRatio: 27.5,
        volatility: 28,
        sentiment: "positive",
        marketCap: 510000,
        yearReturn: 15.2,
      },
    },
  ],
};

export const tcsShareholding: CompanyShareholding = {
  current: {
    promoters: 72.05,
    institutional: 24.80,
    retail: 3.12,
    others: 0.03,
  },
  quarterlyTrend: [
    { quarter: "Q1 FY24", promoters: 72.05, institutional: 24.73, retail: 3.20, others: 0.02 },
    { quarter: "Q2 FY24", promoters: 72.05, institutional: 24.81, retail: 3.14, others: 0.02 },
    { quarter: "Q3 FY24", promoters: 72.05, institutional: 24.82, retail: 3.13, others: 0.02 },
    { quarter: "Q4 FY24", promoters: 72.05, institutional: 24.80, retail: 3.12, others: 0.03 },
    { quarter: "Q1 FY23", promoters: 72.19, institutional: 24.72, retail: 3.09, others: 0.03 },
    { quarter: "Q2 FY23", promoters: 72.15, institutional: 24.75, retail: 3.10, others: 0.03 },
    { quarter: "Q3 FY23", promoters: 72.10, institutional: 24.78, retail: 3.12, others: 0.03 },
    { quarter: "Q4 FY23", promoters: 72.05, institutional: 24.81, retail: 3.16, others: 0.03 },
  ],
  topInvestors: [
    { name: "Life Insurance Corporation", type: "Insurance", holding: 3.85, shares: 21500000 },
    { name: "HDFC Mutual Fund", type: "Mutual Fund", holding: 2.12, shares: 11800000 },
    { name: "ICICI Prudential MF", type: "Mutual Fund", holding: 1.95, shares: 10850000 },
    { name: "SBI Mutual Fund", type: "Mutual Fund", holding: 1.68, shares: 9350000 },
    { name: "Government Pension Fund (Norway)", type: "Sovereign Fund", holding: 1.42, shares: 7900000 },
  ],
};

export const tcsRiskProfile: CompanyRiskProfile = {
  risks: [
    {
      category: "Geographic Concentration",
      severity: "medium",
      description: "50% of revenue comes from North America, creating exposure to regional economic cycles and currency fluctuations.",
      mitigation: "Actively expanding in Europe and Asia-Pacific markets. Implementing natural hedging strategies through local hiring and delivery centers.",
    },
    {
      category: "Client Concentration",
      severity: "low",
      description: "Top 10 clients account for ~30% of revenue, though no single client exceeds 5%.",
      mitigation: "Diversified client base of 1900+ customers across 46 countries. Active cross-selling and up-selling programs to reduce dependency.",
    },
    {
      category: "Talent Attrition",
      severity: "medium",
      description: "IT services industry faces ongoing talent retention challenges, especially for specialized AI/ML and cloud skills.",
      mitigation: "Industry-low attrition of 12-13%. Robust training programs, career development paths, and competitive compensation packages in place.",
    },
    {
      category: "Technology Disruption",
      severity: "low",
      description: "Rapid emergence of no-code/low-code platforms and GenAI could reduce demand for traditional development services.",
      mitigation: "Leading investment in GenAI capabilities with 300+ active engagements. Shifting service mix toward higher-value consulting and transformation work.",
    },
    {
      category: "Regulatory & Compliance",
      severity: "low",
      description: "Operations in 50+ countries require navigation of complex data privacy laws, labor regulations, and tax policies.",
      mitigation: "Dedicated compliance teams in each major geography. Proactive engagement with regulators and industry bodies to shape favorable policy outcomes.",
    },
  ],
};

export const tcsInnovation: CompanyInnovation = {
  rdSpend: 2850,
  patents: 6247,
  activeInitiatives: [
    {
      name: "TCS AI.Cloud™ Platform",
      description: "Enterprise-grade AI platform combining foundational models, responsible AI frameworks, and industry-specific solutions. Accelerates GenAI adoption for Fortune 500 clients.",
      status: "In Production - 150+ clients",
      investment: 1200,
    },
    {
      name: "Cognitive Automation - ignio™",
      description: "AI-powered IT operations platform that autonomously manages complex enterprise infrastructure. Reduces operational costs by 40% and improves uptime to 99.99%.",
      status: "Market Leader - 200+ deployments",
      investment: 850,
    },
    {
      name: "Quantum Computing Research",
      description: "Partnership with leading quantum hardware providers to develop practical business applications in optimization, cryptography, and drug discovery.",
      status: "Research Phase - 3 pilot projects",
      investment: 300,
    },
    {
      name: "Green IT & Sustainability Solutions",
      description: "Suite of tools helping clients measure and reduce carbon footprint of IT operations. Targeting net-zero operations by 2030.",
      status: "Active - 80+ client engagements",
      investment: 450,
    },
    {
      name: "Blockchain for Supply Chain",
      description: "Enterprise blockchain solutions for supply chain transparency, provenance tracking, and smart contract automation in manufacturing and retail.",
      status: "Production - 25+ implementations",
      investment: 200,
    },
  ],
};

export const tcsDividends: CompanyDividends = {
  currentYield: 3.0,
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
    { year: "FY15", dividendPerShare: 40 },
  ],
  bonusAndSplits: [
    { year: "2018", type: "Bonus", ratio: "1:1" },
    { year: "2009", type: "Bonus", ratio: "1:1" },
    { year: "2022", type: "Split", ratio: "1:1" },
  ],
};

export const tcsEvents: CompanyEvents = {
  timeline: [
    {
      date: "2023-06-15",
      type: "leadership",
      title: "K Krithivasan appointed CEO & MD",
      description: "Veteran TCS executive takes helm, succeeding Rajesh Gopinathan. Focus on AI-first transformation and cloud-native solutions.",
    },
    {
      date: "2023-01-10",
      type: "acquisition",
      title: "Acquired W12 Studios (UK creative agency)",
      description: "Strategic acquisition to strengthen digital marketing and customer experience capabilities in Europe.",
    },
    {
      date: "2022-09-21",
      type: "product",
      title: "Launch of TCS AI.Cloud™",
      description: "Comprehensive AI platform combining foundation models, responsible AI, and industry solutions for enterprise clients.",
    },
    {
      date: "2021-11-08",
      type: "partnership",
      title: "Microsoft Strategic Alliance Expansion",
      description: "Deepened partnership to co-create cloud and AI solutions, particularly in Azure and Microsoft 365 ecosystem.",
    },
    {
      date: "2020-03-18",
      type: "market",
      title: "COVID-19 Operational Resilience",
      description: "Successfully transitioned 450,000+ employees to work-from-home within 2 weeks. Demonstrated business continuity excellence.",
    },
    {
      date: "2018-06-15",
      type: "product",
      title: "ignio™ Cognitive Automation Launch",
      description: "Revolutionary AI-powered IT operations platform achieving autonomous infrastructure management.",
    },
    {
      date: "2017-02-21",
      type: "leadership",
      title: "Rajesh Gopinathan becomes CEO",
      description: "Internal succession maintaining continuity. Drove digital transformation focus and margin expansion.",
    },
    {
      date: "2015-07-14",
      type: "regulatory",
      title: "US H-1B Visa Challenges",
      description: "Increased scrutiny and costs for work visa programs impacted hiring flexibility in North America.",
    },
    {
      date: "2013-10-05",
      type: "acquisition",
      title: "Acquired France-based Alti SA",
      description: "Strengthened Oracle consulting practice and European delivery capabilities.",
    },
    {
      date: "2004-08-25",
      type: "market",
      title: "TCS IPO - India's Largest at the Time",
      description: "Public listing raised ₹5,500 crore, validating India's IT services export model globally.",
    },
  ],
};

export const tcsTechnical: CompanyTechnical = {
  rsi: 58.5,
  macd: {
    macdLine: 12.5,
    signal: 10.2,
    histogram: 2.3,
  },
  momentumScore: 65,
  supportResistance: [
    { type: "Support 1", price: 3750 },
    { type: "Support 2", price: 3680 },
    { type: "Resistance 1", price: 3950 },
    { type: "Resistance 2", price: 4050 },
  ],
  pivotPoints: {
    pivot: 3825,
    r1: 3890,
    r2: 3950,
    s1: 3760,
    s2: 3695,
  },
};

export function getCompanyIntelligence(symbol: string): CompanyIntelligence | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsIntelligence;
  }
  
  return undefined;
}

export function getCompanyHistoricalData(symbol: string): CompanyHistoricalSeries | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsHistoricalData;
  }
  
  return undefined;
}

export function getCompanyFinancialHealth(symbol: string): CompanyFinancialHealth | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsFinancialHealth;
  }
  
  return undefined;
}

export function getCompanyPeerComparison(symbol: string): CompanyPeerComparison | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsPeerComparison;
  }
  
  return undefined;
}

export function getCompanyShareholding(symbol: string): CompanyShareholding | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsShareholding;
  }
  
  return undefined;
}

export function getCompanyRisks(symbol: string): CompanyRiskProfile | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsRiskProfile;
  }
  
  return undefined;
}

export function getCompanyInnovation(symbol: string): CompanyInnovation | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsInnovation;
  }
  
  return undefined;
}

export function getCompanyDividends(symbol: string): CompanyDividends | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsDividends;
  }
  
  return undefined;
}

export function getCompanyEvents(symbol: string): CompanyEvents | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsEvents;
  }
  
  return undefined;
}

export function getCompanyTechnical(symbol: string): CompanyTechnical | undefined {
  const normalized = symbol.toUpperCase();
  
  if (normalized === "TCS") {
    return tcsTechnical;
  }
  
  return undefined;
}

// New function to generate Company Intelligence Packet
export function generateCompanyIntelligencePacket(data: any) {
  try {
    // AI Summary (1-minute beginner version)
    const aiSummary1Minute = `${data.company_name || 'This company'} behaves like a ${data.sector && data.sector.includes('Technology') ? 'calm elephant' : 'steady ship'} — ${data.price_change ? (parseFloat(data.price_change) > 0 ? 'slow but extremely stable' : 'cautious but reliable') : 'stable and reliable'}.`;

    // AI Deep Dive (Expert mode)
    const aiDeepDive = `${data.company_name || 'The company'} (${data.symbol || 'N/A'}) operates in the ${data.sector || 'various'} sector as part of the ${data.industry || 'relevant'} industry. With a market cap of ${data.market_cap || 'substantial size'}, the company shows ${data.financials && data.financials.revenue ? 'consistent revenue growth' : 'established market presence'}. Technical indicators suggest a ${data.technicals && data.technicals.trend ? data.technicals.trend.toLowerCase() : 'mixed'} trend, with ${data.technicals && data.technicals.rsi ? (parseFloat(data.technicals.rsi) > 70 ? 'overbought' : parseFloat(data.technicals.rsi) < 30 ? 'oversold' : 'balanced') : 'neutral'} conditions. The leadership team has demonstrated ${data.events_timeline && data.events_timeline.length > 5 ? 'strong strategic vision' : 'steady management'}, while sector competition remains ${data.peer_comparison && data.peer_comparison.length > 3 ? 'intense' : 'moderate'}. Innovation efforts, including ${data.innovation && data.innovation.initiatives ? 'active R&D programs' : 'ongoing development'}, position the company for ${data.prediction_data && data.prediction_data.long_term_factors && data.prediction_data.long_term_factors.length > 0 ? 'future growth' : 'sustained performance'}.`;

    // Strength Score (0-100)
    const strengthScore = Math.min(100, 50 + 
      (data.financials && data.financials.profit ? 20 : 0) + 
      (data.innovation && data.innovation.patents ? 15 : 0) + 
      (data.shareholding_pattern && data.shareholding_pattern.promoter && parseFloat(data.shareholding_pattern.promoter) > 70 ? 15 : 0));

    // Weakness Score (0-100)
    const weaknessScore = Math.min(100, 30 + 
      (data.financials && data.financials.de_ratio ? Math.min(50, parseFloat(data.financials.de_ratio) * 10) : 0) + 
      (data.news_sentiment && data.news_sentiment.negative && data.news_sentiment.negative.length > 3 ? 20 : 0));

    // Opportunity Score (0-100)
    const opportunityScore = Math.min(100, 40 + 
      (data.prediction_data && data.prediction_data.short_term_factors ? data.prediction_data.short_term_factors.length * 5 : 0) + 
      (data.innovation && data.innovation.initiatives ? 15 : 0));

    // Stability Rating
    const stabilityRating = data.price_change ? (Math.abs(parseFloat(data.price_change)) < 2 ? "Stable" : 
                           Math.abs(parseFloat(data.price_change)) < 5 ? "Moderate" : "Volatile") : "Stable";

    // Risk Assessment
    const riskAssessment = {
      high_risk: data.risk_factors && Array.isArray(data.risk_factors) && data.risk_factors.filter((r: string) => r.toLowerCase().includes('high')).length > 0 ? 
                 data.risk_factors.filter((r: string) => r.toLowerCase().includes('high')).slice(0, 2) : 
                 ["Sector volatility", "Market uncertainty"],
      medium_risk: data.risk_factors && Array.isArray(data.risk_factors) && data.risk_factors.filter((r: string) => r.toLowerCase().includes('medium')).length > 0 ? 
                   data.risk_factors.filter((r: string) => r.toLowerCase().includes('medium')).slice(0, 2) : 
                   ["Interest rate sensitivity", "Currency fluctuations"],
      low_risk: data.risk_factors && Array.isArray(data.risk_factors) && data.risk_factors.filter((r: string) => r.toLowerCase().includes('low')).length > 0 ? 
                data.risk_factors.filter((r: string) => r.toLowerCase().includes('low')).slice(0, 2) : 
                ["Established market position", "Strong balance sheet"]
    };

    // Opportunities Section
    const opportunities = [
      ...(data.innovation && data.innovation.initiatives ? ["New innovation pipeline"] : []),
      ...(data.prediction_data && data.prediction_data.short_term_factors && data.prediction_data.short_term_factors.length > 0 ? ["Favorable short-term outlook"] : []),
      ...(data.peer_comparison && data.peer_comparison.length > 0 ? ["Competitive advantages"] : []),
      "Market expansion potential",
      "Strong financial fundamentals"
    ].slice(0, 5);

    // Technical Outlook
    const technicalOutlook = data.technicals ? 
      `RSI at ${data.technicals.rsi || 'neutral'} indicates ${data.technicals.rsi ? (parseFloat(data.technicals.rsi) > 70 ? 'overbought' : parseFloat(data.technicals.rsi) < 30 ? 'oversold' : 'balanced') : 'neutral'} conditions. MACD signal is ${data.technicals.macd || 'mixed'}. Trend direction is ${data.technicals.trend || 'unclear'} with key support at ${data.technicals.support || 'undefined'} and resistance at ${data.technicals.resistance || 'undefined'}.` : 
      "Technical data not available for analysis.";

    // Valuation Insights
    const valuationInsights = "Valuation assessment based on sector comparisons suggests the company is " + 
      (data.peer_comparison && data.peer_comparison.length > 0 ? "competitively positioned" : "fairly valued") + 
      " relative to industry peers. " + 
      (data.financials && data.financials.roe ? `Return on equity of ${data.financials.roe}% indicates ${parseFloat(data.financials.roe) > 15 ? 'strong' : 'moderate'} profitability.` : "");

    // Market Emotion Analysis
    const marketEmotionAnalysis = data.news_sentiment ? 
      `Market sentiment shows ${(data.news_sentiment.positive || []).length} positive, ${(data.news_sentiment.neutral || []).length} neutral, and ${(data.news_sentiment.negative || []).length} negative indicators. Investor psychology reflects ${(data.news_sentiment.positive || []).length > (data.news_sentiment.negative || []).length ? 'optimism' : (data.news_sentiment.negative || []).length > (data.news_sentiment.positive || []).length ? 'caution' : 'balanced'} with ${(data.news_sentiment.positive || []).length > 0 ? 'rising' : 'stable'} confidence levels.` : 
      "Sentiment analysis indicates mixed market emotions with moderate confidence levels.";

    // Future Prediction
    const futurePrediction = {
      short_term: data.prediction_data && data.prediction_data.short_term_factors ? 
                  `Expect ${data.prediction_data.short_term_factors.length > 2 ? 'moderate' : 'limited'} movement based on ${data.prediction_data.short_term_factors.length} key factors.` : 
                  "Short-term outlook is cautiously optimistic with limited volatility expected.",
      short_term_confidence: data.prediction_data && data.prediction_data.short_term_factors ? 
                             Math.min(100, data.prediction_data.short_term_factors.length * 15).toString() : 
                             "60",
      long_term: data.prediction_data && data.prediction_data.long_term_factors ? 
                 `Long-term trajectory appears ${data.prediction_data.long_term_factors.length > 3 ? 'positive' : 'stable'} based on ${data.prediction_data.long_term_factors.length} fundamental drivers.` : 
                 "Long-term outlook is stable with potential for gradual appreciation.",
      long_term_confidence: data.prediction_data && data.prediction_data.long_term_factors ? 
                            Math.min(100, data.prediction_data.long_term_factors.length * 20).toString() : 
                            "70"
    };

    // Beginner Recommendation
    const beginnerRecommendation = `For new investors, ${data.company_name || 'this company'} offers a ${stabilityRating.toLowerCase()} investment profile. ${parseFloat(futurePrediction.short_term_confidence) > 60 ? 'Consider' : 'Approach'} this opportunity with a long-term perspective and only invest what you can afford to hold through market cycles.`;

    // Expert Recommendation
    const expertRecommendation = `Advanced investors may find tactical entry points during ${data.technicals && data.technicals.rsi ? (parseFloat(data.technicals.rsi) > 70 ? 'overbought corrections' : parseFloat(data.technicals.rsi) < 30 ? 'oversold bounces' : 'consolidation phases') : 'favorable market conditions'}. Consider sector positioning with ${data.peer_comparison && data.peer_comparison.length > 0 ? 'relative outperformance' : 'defensive characteristics'} and implement hedging strategies if holding through volatile periods.`;

    // Final Action Call
    const finalActionCall = parseFloat(futurePrediction.long_term_confidence) > 70 ? "BUY" : 
                            parseFloat(futurePrediction.short_term_confidence) > 60 ? "HOLD" : 
                            "WAIT";
    const actionReason = finalActionCall === "BUY" ? "Strong fundamentals and positive long-term outlook" : 
                         finalActionCall === "HOLD" ? "Favorable short-term indicators with cautious long-term view" : 
                         "Await clearer directional signals before entering position";

    // Personality Match Explanation
    const personalityMatchExplanation = `${data.company_name || 'This company'} suits ${finalActionCall === "BUY" ? "aggressive growth investors and long-term investors" : finalActionCall === "HOLD" ? "balanced investors and conservative investors" : "short-term traders and cautious investors"} based on its ${stabilityRating.toLowerCase()} profile and ${parseFloat(futurePrediction.long_term_confidence) > 70 ? "high" : parseFloat(futurePrediction.long_term_confidence) > 50 ? "moderate" : "low"} confidence future outlook.`;

    return {
      ai_summary_1_minute: aiSummary1Minute,
      ai_deep_dive: aiDeepDive,
      strength_score: strengthScore.toString(),
      weakness_score: weaknessScore.toString(),
      opportunity_score: opportunityScore.toString(),
      stability_rating: stabilityRating,
      risk_assessment: riskAssessment,
      opportunities: opportunities,
      technical_outlook: technicalOutlook,
      valuation_insights: valuationInsights,
      market_emotion_analysis: marketEmotionAnalysis,
      future_prediction: futurePrediction,
      beginner_recommendation: beginnerRecommendation,
      expert_recommendation: expertRecommendation,
      final_action_call: `${finalActionCall} - ${actionReason}`,
      personality_match_explanation: personalityMatchExplanation
    };
  } catch (error) {
    console.error("Error generating intelligence packet:", error);
    // Return a default packet in case of error
    return {
      ai_summary_1_minute: "Company analysis unavailable at the moment.",
      ai_deep_dive: "Detailed analysis is temporarily unavailable.",
      strength_score: "50",
      weakness_score: "50",
      opportunity_score: "50",
      stability_rating: "Stable",
      risk_assessment: {
        high_risk: ["Data unavailable"],
        medium_risk: ["Data unavailable"],
        low_risk: ["Data unavailable"]
      },
      opportunities: ["Data currently unavailable"],
      technical_outlook: "Technical analysis unavailable.",
      valuation_insights: "Valuation data unavailable.",
      market_emotion_analysis: "Market sentiment data unavailable.",
      future_prediction: {
        short_term: "Prediction temporarily unavailable.",
        short_term_confidence: "0",
        long_term: "Long-term outlook unavailable.",
        long_term_confidence: "0"
      },
      beginner_recommendation: "Please check back later for analysis.",
      expert_recommendation: "Expert analysis currently unavailable.",
      final_action_call: "WAIT - Data unavailable",
      personality_match_explanation: "Personality match analysis unavailable."
    };
  }
}
