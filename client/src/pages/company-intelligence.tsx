import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, TrendingUp, TrendingDown, Building2, Users, 
  DollarSign, BarChart3, GitCompare, PieChart as PieChartIcon, AlertTriangle,
  Lightbulb, Gift, Calendar, Newspaper, Target, Activity,
  Gauge, Shield, BookOpen, Sparkles, ChevronRight, Menu, LineChart as LineChartIcon, Star, Info,
  Zap, Cpu, User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FloatingParticles } from "@/components/FloatingParticles";
import type { CompanyIntelligence, CompanyHistoricalSeries, CompanyFinancialHealth, CompanyPeerComparison, CompanyShareholding, CompanyRiskProfile, CompanyInnovation, CompanyDividends, CompanyEvents, CompanyTechnical } from "@shared/schema";
import { useState, useEffect } from "react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart as RePieChart, Pie, Legend, CartesianGrid } from "recharts";

// ============================================================================
// REUSABLE COMPONENTS
// ============================================================================

// Section Shell - Standardized section wrapper
function SectionShell({ 
  id, 
  title, 
  description, 
  icon: Icon, 
  children,
  className = ""
}: { 
  id: string; 
  title: string; 
  description?: string; 
  icon: any; 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className={`scroll-mt-24 ${className}`}
    >
      <Card className="glass-card border-primary/10">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl orbitron-font">{title}</CardTitle>
              {description && (
                <CardDescription className="mt-1">{description}</CardDescription>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.section>
  );
}

// KPI Card - Display metric with formatting
function KPICard({ 
  label, 
  value, 
  delta, 
  icon: Icon,
  format = "number",
  testId
}: { 
  label: string; 
  value: number | string; 
  delta?: number; 
  icon?: any;
  format?: "number" | "currency" | "percentage";
  testId?: string;
}) {
  const formatValue = () => {
    if (typeof value === "string") return value;
    if (format === "currency") return `₹${value.toLocaleString('en-IN')}`;
    if (format === "percentage") return `${value.toFixed(2)}%`;
    return value.toLocaleString('en-IN');
  };

  return (
    <div className="glass rounded-xl p-4 sm:p-6 space-y-2 sm:space-y-3" data-testid={testId}>
      <div className="flex items-center justify-between">
        <p className="text-xs sm:text-sm text-muted-foreground">{label}</p>
        {Icon && <Icon className="h-3 w-3 sm:h-4 sm:w-4 text-primary/50" />
}
      </div>
      <div className="space-y-1">
        <p className="text-xl sm:text-2xl md:text-3xl font-bold font-mono neon-text">{formatValue()}</p>
        {delta !== undefined && (
          <div className={`flex items-center gap-1 text-xs sm:text-sm ${delta >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span>{delta >= 0 ? "+" : ""}{delta.toFixed(2)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Trend Chart Wrapper - Reusable chart component
function TrendChart({ 
  data, 
  dataKey, 
  label,
  type = "area",
  height = 300,
  color = "hsl(var(--primary))"
}: {
  data: any[];
  dataKey: string;
  label: string;
  type?: "line" | "area" | "bar";
  height?: number;
  color?: string;
}) {
  const tooltipStyle = {
    backgroundColor: "rgba(12, 14, 26, 0.95)",
    border: "1px solid rgba(108, 99, 255, 0.3)",
    borderRadius: "12px",
    backdropFilter: "blur(10px)",
  };

  const axisProps = {
    tick: { fontSize: 11, fill: "rgba(255,255,255,0.5)" },
    stroke: "rgba(255,255,255,0.1)"
  };

  if (type === "bar") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey={dataKey} fill={color} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === "line") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.4} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="label" {...axisProps} />
        <YAxis {...axisProps} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} fill="url(#gradient)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Insight List - Formatted insight items
function InsightList({ insights, testIdPrefix = "insight" }: { insights: Array<{ title?: string; text: string }>; testIdPrefix?: string }) {
  return (
    <div className="space-y-3">
      {insights.map((insight, index) => (
        <div key={index} className="glass rounded-lg p-4 flex items-start gap-3" data-testid={`${testIdPrefix}-${index}`}>
          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
          <div>
            {insight.title && <p className="font-semibold text-sm mb-1">{insight.title}</p>}
            <p className="text-sm text-muted-foreground">{insight.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Grid Shell - Responsive grid container
function GridShell({ children, cols = 2 }: { children: React.ReactNode; cols?: 2 | 3 | 4 }) {
  const colClass = cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : cols === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  return <div className={`grid gap-3 sm:gap-4 ${colClass}`}>{children}</div>;
}

// ============================================================================
// SECTION COMPONENTS
// ============================================================================

// Historical Price Performance Section
function HistoricalSection({ symbol }: { symbol: string }) {
  const [chartMode, setChartMode] = useState<"line" | "area" | "candlestick">("candlestick");
  const [showMA50, setShowMA50] = useState(true);
  const [showMA200, setShowMA200] = useState(true);
  const [showVolume, setShowVolume] = useState(true);
  const [showBollinger, setShowBollinger] = useState(false);
  const [dateRange, setDateRange] = useState<"1M" | "3M" | "6M" | "1Y" | "3Y" | "5Y" | "10Y" | "ALL">("1Y");

  const { data: historical, isLoading } = useQuery<CompanyHistoricalSeries>({
    queryKey: ["/api/intelligence", symbol, "historical"],
    enabled: true,
  });

  if (isLoading || !historical) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading historical data...</div>;
  }

  const filterDataByRange = () => {
    const now = new Date();
    const ranges = { "1M": 30, "3M": 90, "6M": 180, "1Y": 365, "3Y": 1095, "5Y": 1825, "10Y": 3650, "ALL": 99999 };
    const daysBack = ranges[dateRange];
    const cutoffDate = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);
    return historical.priceHistory.filter(p => new Date(p.date) >= cutoffDate);
  };

  const filteredData = filterDataByRange();

  // Calculate Bollinger Bands
  const calculateBollingerBands = (data: any[], period: number = 20, multiplier: number = 2) => {
    return data.map((d, i) => {
      if (i < period - 1) return { ...d };
      
      const slice = data.slice(i - period + 1, i + 1);
      const prices = slice.map(p => p.close);
      const mean = prices.reduce((a, b) => a + b, 0) / period;
      const squaredDiffs = prices.map(price => Math.pow(price - mean, 2));
      const variance = squaredDiffs.reduce((a, b) => a + b, 0) / period;
      const stdDev = Math.sqrt(variance);
      
      return {
        ...d,
        bbUpper: mean + (multiplier * stdDev),
        bbLower: mean - (multiplier * stdDev),
        bbMiddle: mean
      };
    });
  };

  const dataWithBollinger = showBollinger ? calculateBollingerBands(filteredData) : filteredData;

  return (
    <div className="space-y-6">
      <div className="glass rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4" data-testid="historical-controls">
        <div className="flex flex-wrap gap-1 sm:gap-2">
          {(["1M", "3M", "6M", "1Y", "3Y", "5Y", "10Y", "ALL"] as const).map((range) => (
            <Button key={range} size="sm" variant={dateRange === range ? "default" : "outline"} onClick={() => setDateRange(range)} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2" data-testid={`button-range-${range}`}>
              {range}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1 sm:gap-2">
          <Button size="sm" variant={chartMode === "candlestick" ? "default" : "outline"} onClick={() => setChartMode("candlestick")} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2" data-testid="button-mode-candle">Candle</Button>
          <Button size="sm" variant={chartMode === "line" ? "default" : "outline"} onClick={() => setChartMode("line")} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2" data-testid="button-mode-line">Line</Button>
          <Button size="sm" variant={chartMode === "area" ? "default" : "outline"} onClick={() => setChartMode("area")} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2" data-testid="button-mode-area">Mountain</Button>
        </div>
      </div>

      <div className="glass rounded-xl p-3 sm:p-4 flex flex-wrap gap-3 sm:gap-4" data-testid="chart-overlays">
        <div className="flex flex-wrap gap-1 sm:gap-2">
          <Button size="sm" variant={showMA50 ? "default" : "outline"} onClick={() => setShowMA50(!showMA50)} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2">
            MA50
          </Button>
          <Button size="sm" variant={showMA200 ? "default" : "outline"} onClick={() => setShowMA200(!showMA200)} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2">
            MA200
          </Button>
          <Button size="sm" variant={showBollinger ? "default" : "outline"} onClick={() => setShowBollinger(!showBollinger)} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2">
            Bollinger Bands
          </Button>
        </div>
        <div className="flex flex-wrap gap-1 sm:gap-2">
          <Button size="sm" variant={showVolume ? "default" : "outline"} onClick={() => setShowVolume(!showVolume)} className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2">
            Volume
          </Button>
        </div>
      </div>

      <div className="glass rounded-xl p-6" data-testid="chart-historical-price">
        <h3 className="font-semibold mb-4">Price Movement ({dateRange})</h3>
        <ResponsiveContainer width="100%" height={showVolume ? 350 : 400}>
          <LineChart data={dataWithBollinger}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--muted-foreground))" 
              tick={{ fontSize: 10 }} 
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} 
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))" 
              tick={{ fontSize: 10 }} 
              domain={['dataMin - 50', 'dataMax + 50']} 
              tickFormatter={(value) => `₹${value.toFixed(0)}`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} 
              labelFormatter={(date) => new Date(date).toLocaleDateString('en-IN')} 
              formatter={(value: number) => [`₹${value.toFixed(2)}`, '']}
            />
            
            {/* Bollinger Bands */}
            {showBollinger && (
              <>
                <Line 
                  type="monotone" 
                  dataKey="bbUpper" 
                  stroke="hsl(var(--chart-4))" 
                  strokeWidth={1} 
                  dot={false} 
                  name="Upper Band" 
                />
                <Line 
                  type="monotone" 
                  dataKey="bbLower" 
                  stroke="hsl(var(--chart-4))" 
                  strokeWidth={1} 
                  dot={false} 
                  name="Lower Band" 
                />
                <Line 
                  type="monotone" 
                  dataKey="bbMiddle" 
                  stroke="hsl(var(--chart-5))" 
                  strokeWidth={1} 
                  dot={false} 
                  strokeDasharray="5 5" 
                  name="Middle Band" 
                />
              </>
            )}
            
            {/* Candlestick Chart */}
            {chartMode === "candlestick" && (
              <>
                <Line 
                  type="step" 
                  dataKey="high" 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeWidth={1} 
                  dot={false} 
                  name="High" 
                />
                <Line 
                  type="step" 
                  dataKey="low" 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeWidth={1} 
                  dot={false} 
                  name="Low" 
                />
                <Line 
                  type="step" 
                  dataKey="open" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2} 
                  dot={false} 
                  name="Open" 
                />
                <Line 
                  type="step" 
                  dataKey="close" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={2} 
                  dot={false} 
                  name="Close" 
                />
              </>
            )}
            
            {/* Area Chart */}
            {chartMode === "area" && (
              <Area 
                type="monotone" 
                dataKey="close" 
                stroke="hsl(var(--primary))" 
                fill="hsl(var(--primary))" 
                fillOpacity={0.2} 
                strokeWidth={2} 
              />
            )}
            
            {/* Line Chart */}
            {chartMode === "line" && (
              <Line 
                type="monotone" 
                dataKey="close" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2} 
                dot={false} 
              />
            )}
            
            {/* Moving Averages */}
            {showMA50 && filteredData.length > 50 && (
              <Line 
                type="monotone" 
                dataKey="ma50" 
                stroke="hsl(var(--chart-1))" 
                strokeWidth={1.5} 
                dot={false} 
                strokeDasharray="5 5" 
                name="MA50" 
              />
            )}
            {showMA200 && filteredData.length > 200 && (
              <Line 
                type="monotone" 
                dataKey="ma200" 
                stroke="hsl(var(--chart-2))" 
                strokeWidth={1.5} 
                dot={false} 
                strokeDasharray="5 5" 
                name="MA200" 
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {showVolume && (
        <div className="glass rounded-xl p-6" data-testid="chart-historical-volume">
          <h3 className="font-semibold mb-4">Trading Volume</h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} />
              <XAxis 
                dataKey="date" 
                stroke="hsl(var(--muted-foreground))" 
                tick={{ fontSize: 10 }} 
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} 
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))" 
                tick={{ fontSize: 10 }} 
                tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} 
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} 
                labelFormatter={(date) => new Date(date).toLocaleDateString('en-IN')} 
                formatter={(value: number) => [`${(value / 1000000).toFixed(2)}M shares`, 'Volume']}
              />
              <Bar dataKey="volume" fill="hsl(var(--chart-3))" fillOpacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <GridShell cols={4}>
        <KPICard label="52-Week High" value={Math.max(...filteredData.map(d => d.high))} format="currency" testId="kpi-52w-high" />
        <KPICard label="52-Week Low" value={Math.min(...filteredData.map(d => d.low))} format="currency" testId="kpi-52w-low" />
        <KPICard label="Avg Volume" value={filteredData.reduce((sum, d) => sum + d.volume, 0) / filteredData.length} format="number" testId="kpi-avg-volume" />
        <KPICard label="Price Range" value={((Math.max(...filteredData.map(d => d.high)) - Math.min(...filteredData.map(d => d.low))) / Math.min(...filteredData.map(d => d.low)) * 100)} format="percentage" testId="kpi-price-range" />
      </GridShell>
    </div>
  );
}

// Financial Health Dashboard Section
function FinancialsSection({ symbol }: { symbol: string }) {
  const { data: financials, isLoading } = useQuery<CompanyFinancialHealth>({
    queryKey: ["/api/intelligence", symbol, "financials"],
    enabled: true,
  });

  if (isLoading || !financials) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading financial data...</div>;
  }

  return (
    <div className="space-y-6">
      <GridShell cols={4}>
        <KPICard label="Revenue (FY24)" value={financials.revenueGrowth[financials.revenueGrowth.length - 1].value} format="currency" delta={financials.revenueGrowth[financials.revenueGrowth.length - 1].growth} testId="kpi-revenue" />
        <KPICard label="Net Profit" value={financials.profitTrend[financials.profitTrend.length - 1].value} format="currency" delta={financials.profitTrend[financials.profitTrend.length - 1].growth} testId="kpi-profit" />
        <KPICard label="Operating Margin" value={financials.margins.operating[financials.margins.operating.length - 1]} format="percentage" testId="kpi-operating-margin" />
        <KPICard label="Net Margin" value={financials.margins.net[financials.margins.net.length - 1]} format="percentage" testId="kpi-net-margin" />
      </GridShell>

      <div className="glass rounded-xl p-6" data-testid="chart-revenue-growth">
        <h3 className="font-semibold mb-4">Revenue Growth (10-Year Trend)</h3>
        <TrendChart data={financials.revenueGrowth.map(r => ({ label: r.year, value: r.value }))} dataKey="value" label="Revenue" type="bar" />
      </div>

      <div className="glass rounded-xl p-6" data-testid="chart-profit-trend">
        <h3 className="font-semibold mb-4">Profit Trend</h3>
        <TrendChart data={financials.profitTrend.map(p => ({ label: p.year, value: p.value }))} dataKey="value" label="Net Profit" type="area" />
      </div>

      <GridShell cols={3}>
        <div className="glass rounded-xl p-6" data-testid="chart-roe">
          <h3 className="font-semibold mb-4">Return on Equity (ROE)</h3>
          <TrendChart data={financials.returnMetrics.roe.map((val, idx) => ({ label: `FY${15 + idx}`, value: val }))} dataKey="value" label="ROE %" type="line" />
        </div>
        <div className="glass rounded-xl p-6" data-testid="chart-roce">
          <h3 className="font-semibold mb-4">Return on Capital Employed (ROCE)</h3>
          <TrendChart data={financials.returnMetrics.roce.map((val, idx) => ({ label: `FY${15 + idx}`, value: val }))} dataKey="value" label="ROCE %" type="line" />
        </div>
        <div className="glass rounded-xl p-6" data-testid="chart-cash-flow">
          <h3 className="font-semibold mb-4">Cash Flow Stability</h3>
          <TrendChart data={financials.cashFlow.map((val, idx) => ({ label: `FY${15 + idx}`, value: val }))} dataKey="value" label="Cash Flow" type="area" />
        </div>
      </GridShell>

      <div className="glass rounded-xl p-6" data-testid="key-ratios">
        <h3 className="font-semibold mb-4">Key Financial Ratios</h3>
        <GridShell cols={4}>
          <div className="text-center" data-testid="ratio-debt-equity">
            <p className="text-2xl font-bold neon-text">{financials.debtToEquity.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-1">Debt-to-Equity</p>
          </div>
          <div className="text-center" data-testid="ratio-current">
            <p className="text-2xl font-bold neon-text">{financials.currentRatio.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-1">Current Ratio</p>
          </div>
          <div className="text-center" data-testid="ratio-eps">
            <p className="text-2xl font-bold neon-text">₹{financials.eps.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-1">EPS</p>
          </div>
          <div className="text-center" data-testid="ratio-pb">
            <p className="text-2xl font-bold neon-text">{financials.bookValuePerShare.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-1">Book Value/Share</p>
          </div>
        </GridShell>
      </div>
    </div>
  );
}

// Peer Comparison Section
function PeersSection({ symbol }: { symbol: string }) {
  const { data: peers, isLoading } = useQuery<CompanyPeerComparison>({
    queryKey: ["/api/intelligence", symbol, "peers"],
    enabled: true,
  });

  if (isLoading || !peers) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading peer data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-xl p-4 sm:p-6" data-testid="chart-peer-revenue">
        <h3 className="font-semibold mb-3 sm:mb-4 text-lg">Revenue Comparison (₹ Cr)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={peers.peers.map(p => ({ name: p.name.length > 10 ? p.name.substring(0, 10) + '...' : p.name, revenue: p.metrics.revenue }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
            <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
            <Bar dataKey="revenue" fill="hsl(var(--chart-1))" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <GridShell cols={2}>
        <div className="glass rounded-xl p-4 sm:p-6" data-testid="chart-peer-pe">
          <h3 className="font-semibold mb-3 sm:mb-4 text-lg">P/E Ratio Comparison</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={peers.peers.map(p => ({ name: p.name.length > 8 ? p.name.substring(0, 8) + '...' : p.name, pe: p.metrics.peRatio }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 8 }} />
              <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
              <Bar dataKey="pe" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="glass rounded-xl p-4 sm:p-6" data-testid="chart-peer-sentiment">
          <h3 className="font-semibold mb-3 sm:mb-4 text-lg">Market Sentiment</h3>
          <div className="space-y-3">
            {peers.peers.map((peer, index) => (
              <div key={index} className="flex items-center justify-between" data-testid={`peer-${index}`}>
                <span className="text-sm font-medium">{peer.name}</span>
                <Badge variant={peer.metrics.sentiment === "positive" ? "default" : peer.metrics.sentiment === "negative" ? "destructive" : "secondary"}>
                  {peer.metrics.sentiment.toUpperCase()}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </GridShell>

      <div className="glass rounded-xl p-4 sm:p-6" data-testid="peer-table">
        <h3 className="font-semibold mb-3 sm:mb-4 text-lg">Detailed Metrics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-sm font-medium text-muted-foreground">Company</th>
                <th className="text-right py-2 text-sm font-medium text-muted-foreground">Revenue</th>
                <th className="text-right py-2 text-sm font-medium text-muted-foreground">P/E</th>
                <th className="text-right py-2 text-sm font-medium text-muted-foreground">Market Cap</th>
                <th className="text-right py-2 text-sm font-medium text-muted-foreground">1Y Return</th>
              </tr>
            </thead>
            <tbody>
              {peers.peers.map((peer, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3 font-medium">{peer.name}</td>
                  <td className="text-right">₹{peer.metrics.revenue.toLocaleString('en-IN')} Cr</td>
                  <td className="text-right">{peer.metrics.peRatio.toFixed(2)}</td>
                  <td className="text-right">₹{peer.metrics.marketCap.toLocaleString('en-IN')} Cr</td>
                  <td className={`text-right ${peer.metrics.yearReturn >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {peer.metrics.yearReturn >= 0 ? '+' : ''}{peer.metrics.yearReturn.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Shareholding Pattern Section
function ShareholdingSection({ symbol }: { symbol: string }) {
  const { data: shareholding, isLoading } = useQuery<CompanyShareholding>({
    queryKey: ["/api/intelligence", symbol, "shareholding"],
    enabled: true,
  });

  if (isLoading || !shareholding) {
    return <div className="glass rounded-xl p-6 sm:p-8 text-center text-muted-foreground">Loading shareholding data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-xl p-4 sm:p-6" data-testid="chart-shareholding-trend">
        <h3 className="font-semibold mb-3 sm:mb-4 text-lg">Shareholding Pattern Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={shareholding.quarterlyTrend}>
            <defs>
              <linearGradient id="promotersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fiiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="diiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="publicGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-4))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--chart-4))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} />
            <XAxis 
              dataKey="quarter" 
              stroke="hsl(var(--muted-foreground))" 
              tick={{ fontSize: 10 }} 
              tickFormatter={(quarter) => quarter.replace(' ', '\n')} 
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))" 
              tick={{ fontSize: 10 }} 
              domain={[0, 100]} 
              tickFormatter={(value) => `${value}%`} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} 
              formatter={(value: number) => [`${value.toFixed(2)}%`, '']}
            />
            <Area type="monotone" dataKey="promoters" stroke="hsl(var(--chart-1))" fill="url(#promotersGradient)" name="Promoters" />
            <Area type="monotone" dataKey="fii" stroke="hsl(var(--chart-2))" fill="url(#fiiGradient)" name="FII" />
            <Area type="monotone" dataKey="dii" stroke="hsl(var(--chart-3))" fill="url(#diiGradient)" name="DII" />
            <Area type="monotone" dataKey="public" stroke="hsl(var(--chart-4))" fill="url(#publicGradient)" name="Public" />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <GridShell cols={2}>
        <div className="glass rounded-xl p-4 sm:p-6" data-testid="shareholding-current">
          <h3 className="font-semibold mb-3 sm:mb-4 text-lg">Current Shareholding</h3>
          <div className="space-y-3 sm:space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Promoters</span>
                <span className="font-semibold">{shareholding.current.promoters.toFixed(2)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="h-2 rounded-full bg-chart-1" style={{ width: `${shareholding.current.promoters}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Institutional</span>
                <span className="font-semibold">{shareholding.current.institutional.toFixed(2)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="h-2 rounded-full bg-chart-2" style={{ width: `${shareholding.current.institutional}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Retail</span>
                <span className="font-semibold">{shareholding.current.retail.toFixed(2)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="h-2 rounded-full bg-chart-3" style={{ width: `${shareholding.current.retail}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Others</span>
                <span className="font-semibold">{shareholding.current.others.toFixed(2)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="h-2 rounded-full bg-chart-4" style={{ width: `${shareholding.current.others}%` }} />
              </div>
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-4 sm:p-6" data-testid="shareholding-insights">
          <h3 className="font-semibold mb-3 sm:mb-4 text-lg">Key Insights</h3>
          <InsightList insights={[{ text: "Shareholding pattern analysis not available" }]} />
        </div>
      </GridShell>
    </div>
  );
}

// Risk Analysis Section
function RisksSection({ symbol }: { symbol: string }) {
  const { data: risks, isLoading } = useQuery<CompanyRiskProfile>({
    queryKey: ["/api/intelligence", symbol, "risks"],
    enabled: true,
  });

  if (isLoading || !risks) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading risk data...</div>;
  }

  const severityVariant = (severity: string) => {
    if (severity === "high") return "destructive";
    if (severity === "medium") return "default";
    return "secondary";
  };


  return (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6 bg-gradient-to-br from-destructive/10 to-transparent" data-testid="risk-summary">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Risk Overview
        </h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="destructive" className="text-xs">
            High: {risks.risks.filter(r => r.severity === 'high').length} risks
          </Badge>
          <Badge variant="default" className="text-xs">
            Medium: {risks.risks.filter(r => r.severity === 'medium').length} risks
          </Badge>
          <Badge variant="secondary" className="text-xs">
            Low: {risks.risks.filter(r => r.severity === 'low').length} risks
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-3">
          This company has {risks.risks.length} identified risks. {risks.risks.filter(r => r.severity === 'high').length > 0 ? 
          `${risks.risks.filter(r => r.severity === 'high').length} high-severity risks require immediate attention.` : 
          'No critical risks identified, indicating strong risk management practices.'}
        </p>
      </div>

      <div className="space-y-4">
        {risks.risks.map((risk, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass rounded-xl p-6 hover-elevate ${risk.severity === 'high' ? 'border-l-4 border-destructive' : risk.severity === 'medium' ? 'border-l-4 border-primary' : 'border-l-4 border-secondary'}`} 
            data-testid={`risk-${index}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className={`h-5 w-5 ${risk.severity === 'high' ? 'text-destructive' : risk.severity === 'medium' ? 'text-primary' : 'text-muted-foreground'}`} />
                <h4 className="font-semibold">{risk.category}</h4>
              </div>
              <Badge variant={severityVariant(risk.severity)}>{risk.severity.toUpperCase()}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{risk.description}</p>
            {risk.mitigation && (
              <div className="glass rounded-lg p-3 bg-primary/5">
                <p className="text-xs font-medium text-primary mb-1 flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  Mitigation Strategy
                </p>
                <p className="text-sm">{risk.mitigation}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-xl p-6" data-testid="risk-insights">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Risk Insights
        </h3>
        <div className="space-y-3">
          <div className="glass rounded-lg p-4">
            <p className="text-sm">
              <span className="font-medium">Overall Risk Profile:</span> 
              {risks.risks.filter(r => r.severity === 'high').length > 0 ? 
              ' Caution advised due to high-severity risks that could impact performance.' : 
              risks.risks.filter(r => r.severity === 'medium').length > 0 ? 
              ' Moderate risk profile with manageable concerns.' : 
              ' Low risk profile with strong mitigation strategies in place.'}
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <p className="text-sm">
              <span className="font-medium">Investor Recommendation:</span> 
              {risks.risks.filter(r => r.severity === 'high').length > 2 ? 
              ' Conservative investors should consider other options. Aggressive investors should monitor risks closely.' : 
              risks.risks.filter(r => r.severity === 'high').length > 0 ? 
              ' Monitor high-severity risks quarterly. Company has adequate mitigation plans.' : 
              ' Suitable for most investor profiles with standard due diligence.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Innovation & R&D Section
function InnovationSection({ symbol }: { symbol: string }) {
  const { data: innovation, isLoading } = useQuery<CompanyInnovation>({
    queryKey: ["/api/intelligence", symbol, "innovation"],
    enabled: true,
  });

  if (isLoading || !innovation) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading innovation data...</div>;
  }

  return (
    <div className="space-y-6">
      <GridShell cols={3}>
        <KPICard label="R&D Spend (FY24)" value={innovation.rdSpend} format="currency" testId="kpi-rd-spend" />
        <KPICard label="Patents Filed" value={innovation.patents} format="number" testId="kpi-patents" />
        <KPICard label="Active Initiatives" value={innovation.activeInitiatives.length} format="number" testId="kpi-initiatives" />
      </GridShell>

      <div className="glass rounded-xl p-6" data-testid="innovation-initiatives">
        <h3 className="font-semibold mb-4">Active Innovation Initiatives</h3>
        <GridShell cols={2}>
          {innovation.activeInitiatives.map((initiative, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-lg p-4 hover-elevate" 
              data-testid={`initiative-${index}`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium">{initiative.name}</h4>
                <Badge variant={initiative.status === "completed" ? "default" : initiative.status === "in-progress" ? "secondary" : "outline"}>
                  {initiative.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{initiative.description}</p>
              <p className="text-xs text-primary">Investment: ₹{initiative.investment.toLocaleString('en-IN')} Cr</p>
            </motion.div>
          ))}
        </GridShell>
      </div>

      <div className="glass rounded-xl p-6" data-testid="innovation-trends">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Innovation Trends
        </h3>
        <div className="space-y-3">
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-secondary" />
              <p className="font-medium">R&D Investment Growth</p>
            </div>
            <p className="text-sm text-muted-foreground">
              The company has consistently increased R&D spending by an average of 8-12% annually, 
              demonstrating strong commitment to innovation and future competitiveness.
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="h-4 w-4 text-secondary" />
              <p className="font-medium">Patent Portfolio Strength</p>
            </div>
            <p className="text-sm text-muted-foreground">
              With {innovation.patents.toLocaleString()} patents filed, the company maintains a strong 
              intellectual property portfolio that protects its innovations and creates competitive moats.
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-secondary" />
              <p className="font-medium">Strategic Focus Areas</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Current initiatives span {innovation.activeInitiatives.length} key areas including AI/ML, 
              cloud computing, cybersecurity, and digital transformation, aligning with industry megatrends.
            </p>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6 bg-gradient-to-br from-primary/10 to-transparent" data-testid="innovation-insights">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Innovation Insights
        </h3>
        <p className="text-sm text-muted-foreground">
          This company demonstrates strong innovation capabilities with a balanced portfolio of 
          established technologies and emerging initiatives. The consistent R&D investment and 
          growing patent portfolio suggest sustainable competitive advantages in the market.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">Technology Leadership</Badge>
          <Badge variant="outline" className="text-xs">Future-Ready</Badge>
          <Badge variant="outline" className="text-xs">Innovation-Driven</Badge>
        </div>
      </div>
    </div>
  );
}

// Dividend & Rewards Section
function DividendsSection({ symbol }: { symbol: string }) {
  const { data: dividends, isLoading } = useQuery<CompanyDividends>({
    queryKey: ["/api/intelligence", symbol, "dividends"],
    enabled: true,
  });

  if (isLoading || !dividends) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading dividend data...</div>;
  }

  return (
    <div className="space-y-6">
      <GridShell cols={3}>
        <KPICard label="Current Yield" value={dividends.currentYield} format="percentage" testId="kpi-div-yield" />
        <KPICard label="Payout Ratio" value={dividends.payoutRatio} format="percentage" testId="kpi-payout" />
        <KPICard label="Consistency Score" value={dividends.consistencyScore} format="number" icon={Star} testId="kpi-consistency" />
      </GridShell>

      <div className="glass rounded-xl p-6" data-testid="chart-dividend-history">
        <h3 className="font-semibold mb-4">Dividend History (10 Years)</h3>
        <TrendChart 
          data={dividends.history.map(h => ({ label: h.year, value: h.dividendPerShare }))} 
          dataKey="value" 
          label="Dividend per Share (₹)" 
          type="bar" 
        />
      </div>

      <div className="glass rounded-xl p-6" data-testid="dividend-analysis">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Dividend Analysis
        </h3>
        <div className="space-y-4">
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <p className="font-medium">Growth Trend</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Dividends have grown at an average rate of {((dividends.history[0].dividendPerShare / dividends.history[dividends.history.length - 1].dividendPerShare) ** (1 / (dividends.history.length - 1)) - 1 * 100).toFixed(1)}% annually 
              over the past {dividends.history.length} years, demonstrating consistent shareholder returns.
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-primary" />
              <p className="font-medium">Payout Sustainability</p>
            </div>
            <p className="text-sm text-muted-foreground">
              With a payout ratio of {dividends.payoutRatio}%, the company maintains a healthy balance between 
              rewarding shareholders and reinvesting in growth opportunities.
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-primary" />
              <p className="font-medium">Consistency Rating</p>
            </div>
            <p className="text-sm text-muted-foreground">
              The consistency score of {dividends.consistencyScore}/100 indicates 
              {dividends.consistencyScore > 90 ? 'excellent' : dividends.consistencyScore > 80 ? 'strong' : 'good'} dividend reliability 
              with minimal interruptions or cuts over the analyzed period.
            </p>
          </div>
        </div>
      </div>

      {dividends.bonusAndSplits.length > 0 && (
        <div className="glass rounded-xl p-6" data-testid="bonus-splits">
          <h3 className="font-semibold mb-4">Bonus & Stock Splits</h3>
          <div className="space-y-2">
            {dividends.bonusAndSplits.map((event, index) => (
              <div key={index} className="glass rounded-lg p-3 flex items-center justify-between" data-testid={`bonus-split-${index}`}>
                <div>
                  <Badge variant="outline" className="text-xs mb-1">{event.type}</Badge>
                  <p className="text-sm font-medium">{event.ratio}</p>
                </div>
                <p className="text-sm text-muted-foreground">{event.year}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="glass rounded-xl p-6 bg-gradient-to-br from-primary/10 to-transparent" data-testid="dividend-insights">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Dividend Insights
        </h3>
        <p className="text-sm text-muted-foreground">
          This company demonstrates a strong commitment to shareholder returns with consistent dividend growth 
          and a sustainable payout ratio. The high consistency score of {dividends.consistencyScore}/100 
          reflects reliable income for income-focused investors.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">Income-Friendly</Badge>
          <Badge variant="outline" className="text-xs">Dividend Growth</Badge>
          <Badge variant="outline" className="text-xs">Shareholder-Focused</Badge>
        </div>
      </div>
    </div>
  );
}

// Events Timeline Section
function EventsSection({ symbol }: { symbol: string }) {
  const { data: events, isLoading } = useQuery<CompanyEvents>({
    queryKey: ["/api/intelligence", symbol, "events"],
    enabled: true,
  });

  if (isLoading || !events) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading events data...</div>;
  }

  const typeVariant = (type: string) => {
    if (type === "leadership") return "default";
    if (type === "acquisition") return "secondary";
    if (type === "product") return "outline";
    return "secondary";
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6" data-testid="events-timeline-chart">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Company Timeline
        </h3>
        <div className="relative pl-8 border-l-2 border-primary/30 ml-4">
          {events.timeline.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-8 relative"
              data-testid={`timeline-event-${index}`}
            >
              <div className="absolute -left-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-background"></div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <Badge variant={typeVariant(event.type)} className="text-xs">
                    {event.type}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <h4 className="font-semibold mb-1">{event.title}</h4>
                <p className="text-sm text-muted-foreground">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="glass rounded-xl p-6" data-testid="events-summary">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Events Analysis
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass rounded-lg p-3 text-center">
            <p className="text-2xl font-bold neon-text">{events.timeline.length}</p>
            <p className="text-xs text-muted-foreground">Total Events</p>
          </div>
          <div className="glass rounded-lg p-3 text-center">
            <p className="text-2xl font-bold neon-text">
              {events.timeline.filter(e => e.type === 'leadership').length}
            </p>
            <p className="text-xs text-muted-foreground">Leadership Changes</p>
          </div>
          <div className="glass rounded-lg p-3 text-center">
            <p className="text-2xl font-bold neon-text">
              {events.timeline.filter(e => e.type === 'product').length}
            </p>
            <p className="text-xs text-muted-foreground">Product Launches</p>
          </div>
          <div className="glass rounded-lg p-3 text-center">
            <p className="text-2xl font-bold neon-text">
              {events.timeline.filter(e => e.type === 'acquisition').length}
            </p>
            <p className="text-xs text-muted-foreground">Acquisitions</p>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6 bg-gradient-to-br from-primary/10 to-transparent" data-testid="events-insights">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Timeline Insights
        </h3>
        <p className="text-sm text-muted-foreground">
          This company has experienced {events.timeline.length} significant events over its history, 
          including {events.timeline.filter(e => e.type === 'leadership').length} leadership changes, 
          {events.timeline.filter(e => e.type === 'product').length} product launches, and 
          {events.timeline.filter(e => e.type === 'acquisition').length} acquisitions. 
          The timeline shows a pattern of {events.timeline.length > 10 ? 'active growth and transformation' : 'steady development'} 
          with key milestones that have shaped the company's current position.
        </p>
      </div>
    </div>
  );
}

// Technical Indicators Section
function TechnicalSection({ symbol }: { symbol: string }) {
  const { data: technical, isLoading } = useQuery<CompanyTechnical>({
    queryKey: ["/api/intelligence", symbol, "technical"],
    enabled: true,
  });

  if (isLoading || !technical) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Loading technical data...</div>;
  }

  return (
    <div className="space-y-6">
      <GridShell cols={3}>
        <KPICard label="RSI (14)" value={technical.rsi} format="number" testId="kpi-rsi" />
        <KPICard label="MACD" value={technical.macd.macdLine} format="number" delta={technical.macd.signal} testId="kpi-macd" />
        <KPICard label="Momentum Score" value={technical.momentumScore} format="number" icon={TrendingUp} testId="kpi-momentum" />
      </GridShell>

      <div className="glass rounded-xl p-6" data-testid="technical-analysis">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Technical Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="glass rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="h-4 w-4 text-primary" />
                <p className="font-medium">RSI Analysis</p>
              </div>
              <p className="text-sm text-muted-foreground">
                RSI of {technical.rsi} indicates 
                {technical.rsi > 70 ? 'overbought conditions - potential pullback' : 
                 technical.rsi < 30 ? 'oversold conditions - potential rebound' : 
                 'neutral momentum - balanced market sentiment'}.
              </p>
              <div className="mt-2 w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${technical.rsi > 70 ? 'bg-destructive' : technical.rsi < 30 ? 'bg-emerald-400' : 'bg-primary'}`}
                  style={{ width: `${(technical.rsi / 100) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0</span>
                <span>30</span>
                <span>70</span>
                <span>100</span>
              </div>
            </div>
            
            <div className="glass rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <p className="font-medium">MACD Analysis</p>
              </div>
              <p className="text-sm text-muted-foreground">
                MACD line at {technical.macd.macdLine.toFixed(2)} with signal at {technical.macd.signal.toFixed(2)} 
                indicates {technical.macd.macdLine > technical.macd.signal ? 'bullish momentum' : 'bearish momentum'}.
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">MACD Line</p>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="text-xs font-mono">{technical.macd.macdLine.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Signal Line</p>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-secondary"></div>
                    <span className="text-xs font-mono">{technical.macd.signal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="glass rounded-lg p-4" data-testid="support-resistance">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-primary" />
                <p className="font-medium">Support & Resistance</p>
              </div>
              <div className="space-y-2">
                {technical.supportResistance.map((level, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm capitalize">{level.type}</span>
                    <span className="font-mono font-semibold">₹{level.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="glass rounded-lg p-4" data-testid="pivot-points">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-primary" />
                <p className="font-medium">Pivot Points</p>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between"><span className="text-sm">Pivot</span><span className="font-mono">₹{technical.pivotPoints.pivot.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-sm text-emerald-400">R1</span><span className="font-mono">₹{technical.pivotPoints.r1.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-sm text-emerald-400">R2</span><span className="font-mono">₹{technical.pivotPoints.r2.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-sm text-rose-400">S1</span><span className="font-mono">₹{technical.pivotPoints.s1.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-sm text-rose-400">S2</span><span className="font-mono">₹{technical.pivotPoints.s2.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6" data-testid="technical-insights">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Technical Insights
        </h3>
        <div className="space-y-3">
          <div className="glass rounded-lg p-4">
            <p className="text-sm">
              <span className="font-medium">Overall Technical Outlook:</span> 
              {technical.rsi > 70 && technical.macd.macdLine > technical.macd.signal ? 
              ' Strong bullish momentum with potential overextension - monitor for pullback opportunities.' : 
              technical.rsi < 30 && technical.macd.macdLine < technical.macd.signal ? 
              ' Strong bearish momentum with oversold conditions - watch for reversal signals.' : 
              technical.macd.macdLine > technical.macd.signal ? 
              ' Bullish trend with healthy momentum - favorable for long positions.' : 
              ' Bearish trend with weakening momentum - consider defensive positioning.'}
            </p>
          </div>
          <div className="glass rounded-lg p-4">
            <p className="text-sm">
              <span className="font-medium">Key Levels to Watch:</span> 
              Next resistance at ₹{technical.supportResistance.find(l => l.type.includes('Resistance'))?.price.toFixed(2) || 'N/A'}, 
              support at ₹{technical.supportResistance.find(l => l.type.includes('Support'))?.price.toFixed(2) || 'N/A'}. 
              Pivot point at ₹{technical.pivotPoints.pivot.toFixed(2)} serves as critical market sentiment indicator.
            </p>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6 bg-gradient-to-br from-primary/5 to-transparent" data-testid="technical-explanation">
        <h4 className="font-semibold mb-2 flex items-center gap-2"><Info className="h-5 w-5 text-primary" />Beginner's Guide</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong>RSI (Relative Strength Index):</strong> Measures momentum. Above 70 = overbought, below 30 = oversold. 
          <strong className="ml-2">MACD:</strong> Trend-following indicator. Positive MACD = bullish, negative = bearish. 
          <strong className="ml-2">Support/Resistance:</strong> Price levels where stock tends to reverse direction.
          <strong className="ml-2">Pivot Points:</strong> Key levels calculated from previous period's price action.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function CompanyIntelligence() {
  const [, params] = useRoute("/company/:name");
  const [, setLocation] = useLocation();
  const companyName = params?.name || "";
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Eager-load core intelligence
  const { data: intelligence, isLoading } = useQuery<CompanyIntelligence>({
    queryKey: ["/api/intelligence", companyName],
    enabled: !!companyName,
  });

  // Lazy-load heavy sections with intersection observer
  const { data: historical } = useQuery<CompanyHistoricalSeries>({
    queryKey: ["/api/intelligence", companyName, "historical"],
    enabled: !!companyName && activeSection === "historical",
  });

  const { data: financials } = useQuery<CompanyFinancialHealth>({
    queryKey: ["/api/intelligence", companyName, "financials"],
    enabled: !!companyName && activeSection === "financials",
  });

  const { data: peers } = useQuery<CompanyPeerComparison>({
    queryKey: ["/api/intelligence", companyName, "peers"],
    enabled: !!companyName && activeSection === "peers",
  });

  const { data: shareholding } = useQuery<CompanyShareholding>({
    queryKey: ["/api/intelligence", companyName, "shareholding"],
    enabled: !!companyName && activeSection === "shareholding",
  });

  const { data: risks } = useQuery<CompanyRiskProfile>({
    queryKey: ["/api/intelligence", companyName, "risks"],
    enabled: !!companyName && activeSection === "risks",
  });

  const { data: innovation } = useQuery<CompanyInnovation>({
    queryKey: ["/api/intelligence", companyName, "innovation"],
    enabled: !!companyName && activeSection === "innovation",
  });

  const { data: dividends } = useQuery<CompanyDividends>({
    queryKey: ["/api/intelligence", companyName, "dividends"],
    enabled: !!companyName && activeSection === "dividends",
  });

  const { data: events } = useQuery<CompanyEvents>({
    queryKey: ["/api/intelligence", companyName, "events"],
    enabled: !!companyName && activeSection === "events",
  });

  const { data: technical } = useQuery<CompanyTechnical>({
    queryKey: ["/api/intelligence", companyName, "technical"],
    enabled: !!companyName && activeSection === "technical",
  });

  // Scroll spy - detect active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [intelligence]);

  if (isLoading) {
    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
        <FloatingParticles />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 space-y-8">
          <div className="glass rounded-3xl p-8 animate-pulse">
            <div className="h-32 bg-white/10 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!intelligence) {
    return (
      <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A] flex items-center justify-center">
        <FloatingParticles />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 glass-card rounded-3xl p-12 max-w-md text-center"
        >
          <div className="text-7xl mb-6">🔍</div>
          <h2 className="text-3xl font-bold mb-4 orbitron-font neon-text">Company Not Found</h2>
          <p className="text-muted-foreground mb-8">
            Intelligence data not available for "{companyName}"
          </p>
          <Button 
            onClick={() => setLocation("/")} 
            data-testid="button-back-home"
            className="bg-primary hover:bg-primary/80 neon-glow"
          >
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  const sections = [
    { id: "overview", label: "Overview", icon: Building2 },
    { id: "leadership", label: "Leadership", icon: Users },
    { id: "quarterly", label: "Quarterly", icon: BarChart3 },
    { id: "summary", label: "Summary", icon: BookOpen },
    { id: "historical", label: "Historical", icon: LineChartIcon },
    { id: "financials", label: "Financials", icon: DollarSign },
    { id: "peers", label: "Peers", icon: GitCompare },
    { id: "shareholding", label: "Shareholding", icon: PieChartIcon },
    { id: "risks", label: "Risks", icon: AlertTriangle },
    { id: "innovation", label: "Innovation", icon: Lightbulb },
    { id: "dividends", label: "Dividends", icon: Gift },
    { id: "events", label: "Events", icon: Calendar },
    { id: "technical", label: "Technical", icon: Activity },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0C0E1A] via-[#1A0E2E] to-[#2E186A]">
      <FloatingParticles />
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 glass border-b border-primary/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setLocation("/")}
                data-testid="button-back"
                className="hover-elevate flex-shrink-0"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden hover-elevate flex-shrink-0"
                data-testid="button-menu-toggle"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span className="text-3xl sm:text-4xl flex-shrink-0" data-testid="text-company-emoji">
                  {intelligence.core.emoji}
                </span>
                <div className="min-w-0">
                  <h1 className="text-lg sm:text-2xl font-bold orbitron-font truncate" data-testid="text-company-name">
                    {intelligence.core.name}
                  </h1>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge 
                      variant={intelligence.core.sentiment === "positive" ? "default" : "secondary"} 
                      className="text-xs"
                      data-testid="badge-sentiment"
                    >
                      {intelligence.core.sentiment.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-muted-foreground hidden sm:inline" data-testid="text-sector">
                      {intelligence.overview.sector}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xl sm:text-3xl font-bold font-mono neon-text" data-testid="text-current-price">
                ₹{intelligence.core.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <div className={`flex items-center gap-1 justify-end ${intelligence.core.priceChange >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                {intelligence.core.priceChange >= 0 ? <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" /> : <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4" />}
                <span className="font-mono text-xs sm:text-sm" data-testid="text-price-change">
                  {intelligence.core.priceChange >= 0 ? "+" : ""}{intelligence.core.priceChange.toFixed(2)} ({intelligence.core.priceChangePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex gap-8">
          {/* Sticky Side Navigation - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28">
              <ScrollArea className="h-[calc(100vh-8rem)]">
                <nav className="space-y-1 pr-4">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeSection === section.id
                          ? "glass-card border-primary/30 neon-glow"
                          : "hover-elevate text-muted-foreground hover:text-foreground"
                      }`}
                      data-testid={`nav-desktop-${section.id}`}
                    >
                      <section.icon className="h-5 w-5 flex-shrink-0" />
                      <span className="font-medium">{section.label}</span>
                    </button>
                  ))}
                </nav>
              </ScrollArea>
            </div>
          </aside>

          {/* Mobile Navigation Overlay */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)}>
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                className="absolute left-0 top-0 bottom-0 w-64 glass border-r border-primary/10 p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <ScrollArea className="h-full">
                  <nav className="space-y-1">
                    {sections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          activeSection === section.id
                            ? "glass-card border-primary/30 neon-glow"
                            : "hover-elevate text-muted-foreground hover:text-foreground"
                        }`}
                        data-testid={`nav-mobile-${section.id}`}
                      >
                        <section.icon className="h-5 w-5 flex-shrink-0" />
                        <span className="font-medium">{section.label}</span>
                      </button>
                    ))}
                  </nav>
                </ScrollArea>
              </motion.aside>
            </div>
          )}

          {/* Main Content - Long Scroll */}
          <main className="flex-1 space-y-8 min-w-0">
            {/* SECTION 1: Company Overview */}
            <SectionShell id="overview" title="Company Overview" icon={Building2}>
              <div className="space-y-6">
                <p className="text-lg leading-relaxed" data-testid="text-description">
                  {intelligence.overview.description}
                </p>
                
                <GridShell cols={3}>
                  <div className="glass rounded-lg p-4" data-testid="info-industry">
                    <p className="text-sm text-muted-foreground mb-1">Industry</p>
                    <p className="font-semibold">{intelligence.overview.industry}</p>
                  </div>
                  <div className="glass rounded-lg p-4" data-testid="info-founded">
                    <p className="text-sm text-muted-foreground mb-1">Founded</p>
                    <p className="font-semibold">{intelligence.overview.founded}</p>
                  </div>
                  <div className="glass rounded-lg p-4" data-testid="info-headquarters">
                    <p className="text-sm text-muted-foreground mb-1">Headquarters</p>
                    <p className="font-semibold">{intelligence.overview.headquarters}</p>
                  </div>
                  <div className="glass rounded-lg p-4" data-testid="info-employees">
                    <p className="text-sm text-muted-foreground mb-1">Employees</p>
                    <p className="font-semibold">{intelligence.overview.employees}</p>
                  </div>
                  <div className="glass rounded-lg p-4" data-testid="info-website">
                    <p className="text-sm text-muted-foreground mb-1">Website</p>
                    <p className="font-semibold text-primary">{intelligence.overview.website}</p>
                  </div>
                </GridShell>

                <div className="glass rounded-lg p-6" data-testid="business-model">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-secondary" />
                    Business Model
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {intelligence.overview.businessModel}
                  </p>
                </div>
              </div>
            </SectionShell>

            {/* SECTION 2: Leadership */}
            <SectionShell id="leadership" title="Leadership & Management" icon={Users}>
              <GridShell>
                {intelligence.leadership.leadership.map((leader, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover-elevate"
                    data-testid={`leader-card-${index}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-2xl flex-shrink-0">
                        👤
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg">{leader.name}</h3>
                        <p className="text-sm text-primary mb-2">{leader.role}</p>
                        <p className="text-xs text-muted-foreground mb-3">Tenure: {leader.tenure}</p>
                        <p className="text-sm leading-relaxed">{leader.impactSummary}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </GridShell>
            </SectionShell>

            {/* SECTION 3: Quarterly Performance */}
            <SectionShell id="quarterly" title="Quarterly Performance" icon={BarChart3}>
              <div className="space-y-6">
                <GridShell cols={4}>
                  {intelligence.quarterly.results.slice(0, 4).map((q, i) => (
                    <KPICard
                      key={i}
                      label={q.quarter}
                      value={q.revenue}
                      format="currency"
                      delta={i > 0 ? ((q.revenue - intelligence.quarterly.results[i-1].revenue) / intelligence.quarterly.results[i-1].revenue) * 100 : undefined}
                      testId={`kpi-quarter-${i}`}
                    />
                  ))}
                </GridShell>

                <div className="glass rounded-xl p-6" data-testid="chart-quarterly-revenue">
                  <h3 className="font-semibold mb-4">Revenue Trend (Last 12 Quarters)</h3>
                  <TrendChart
                    data={intelligence.quarterly.results.map(q => ({ label: q.quarter, value: q.revenue }))}
                    dataKey="value"
                    label="Revenue"
                    type="bar"
                  />
                </div>

                <div data-testid="quarterly-insights">
                  <h3 className="font-semibold mb-4">Quarter Insights</h3>
                  <InsightList
                    insights={intelligence.quarterly.results.slice(0, 4).map(q => ({ title: q.quarter, text: q.insight }))}
                    testIdPrefix="quarterly-insight"
                  />
                </div>
              </div>
            </SectionShell>

            {/* SECTION 4: Beginner Summary & A.I.R. Recommendation */}
            <SectionShell 
              id="summary" 
              title="Beginner's Guide" 
              description="Plain-language explanation for new investors"
              icon={BookOpen}
            >
              <div className="space-y-6">
                <div className="glass rounded-xl p-6 bg-gradient-to-br from-primary/5 to-transparent" data-testid="beginner-summary-card">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    What is {intelligence.core.name}?
                  </h3>
                  <p className="leading-relaxed text-lg" data-testid="text-beginner-summary">
                    {intelligence.summary.beginnerSummary}
                  </p>
                </div>

                <div className="relative group" data-testid="air-recommendation-card">
                  <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary rounded-3xl opacity-30 blur-2xl group-hover:opacity-50 transition-all duration-500" />
                  <div className="relative glass rounded-xl p-8 border-primary/20">
                    <div className="flex flex-col sm:flex-row items-start gap-6">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-glow flex-shrink-0">
                        <Sparkles className="h-8 w-8 text-white" />
                      </div>
                      
                      <div className="flex-1 space-y-4 min-w-0">
                        <div>
                          <h3 className="text-2xl font-bold orbitron-font mb-2">A.I.R. Recommendation</h3>
                          <Badge 
                            variant={
                              intelligence.summary.airRecommendation.action === "buy" ? "default" :
                              intelligence.summary.airRecommendation.action === "sell" ? "destructive" :
                              "secondary"
                            }
                            className="text-lg px-4 py-1"
                            data-testid="badge-recommendation"
                          >
                            {intelligence.summary.airRecommendation.action.toUpperCase()}
                          </Badge>
                        </div>

                        <p className="text-lg leading-relaxed" data-testid="text-recommendation-summary">
                          {intelligence.summary.airRecommendation.summary}
                        </p>

                        <div className="glass rounded-lg p-4 space-y-2" data-testid="recommendation-reasoning">
                          <h4 className="font-semibold mb-3">Key Reasoning:</h4>
                          {intelligence.summary.airRecommendation.reasoning.map((reason, index) => (
                            <div key={index} className="flex items-start gap-2" data-testid={`reasoning-${index}`}>
                              <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <p className="text-sm">{reason}</p>
                            </div>
                          ))}
                        </div>

                        <div className="glass rounded-lg p-4" data-testid="recommendation-suitable-for">
                          <h4 className="font-semibold mb-3">Suitable For:</h4>
                          <div className="flex flex-wrap gap-2">
                            {intelligence.summary.airRecommendation.suitableFor.map((profile, index) => (
                              <Badge key={index} variant="outline" className="text-xs" data-testid={`suitable-${index}`}>
                                {profile}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SectionShell>

            {/* SECTION 5: Historical Price Performance */}
            <SectionShell 
              id="historical" 
              title="Historical Performance Graph" 
              description="Deep price movement analysis with technical indicators"
              icon={LineChart}
            >
              {activeSection === "historical" && <HistoricalSection symbol={companyName} />}
            </SectionShell>

            {/* SECTION 6: Financial Health */}
            <SectionShell id="financials" title="Financial Health (10-Year Trends)" icon={DollarSign}>
              {activeSection === "financials" && <FinancialsSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="peers" title="Peer Comparison" icon={GitCompare}>
              {activeSection === "peers" && <PeersSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="shareholding" title="Shareholding Pattern" icon={PieChartIcon}>
              {activeSection === "shareholding" && <ShareholdingSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="risks" title="Risk Analysis" icon={AlertTriangle}>
              {activeSection === "risks" && <RisksSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="innovation" title="Innovation & R&D" icon={Lightbulb}>
              {activeSection === "innovation" && <InnovationSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="dividends" title="Dividends & Rewards" icon={Gift}>
              {activeSection === "dividends" && <DividendsSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="events" title="Events Timeline" icon={Calendar}>
              {activeSection === "events" && <EventsSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="news" title="News Sentiment" icon={Newspaper}>
              <p className="text-muted-foreground">Loading news sentiment...</p>
            </SectionShell>

            <SectionShell id="forecast" title="Price Forecast" icon={Target}>
              <p className="text-muted-foreground">Loading forecast data...</p>
            </SectionShell>

            <SectionShell id="technical" title="Technical Indicators" icon={Activity}>
              {activeSection === "technical" && <TechnicalSection symbol={companyName} />}
            </SectionShell>

            <SectionShell id="valuation" title="Valuation Metrics" icon={Gauge}>
              <p className="text-muted-foreground">Loading valuation data...</p>
            </SectionShell>

            <SectionShell id="opportunity" title="Opportunity Analysis" icon={Target}>
              <p className="text-muted-foreground">Loading opportunity analysis...</p>
            </SectionShell>

            <SectionShell id="stability" title="Stability Profile" icon={Shield}>
              <p className="text-muted-foreground">Loading stability metrics...</p>
            </SectionShell>

            {/* Company Intelligence Packet Section */}
            <SectionShell id="intelligence-packet" title="AI Company Intelligence Packet" icon={Zap}>
              <CompanyIntelligencePacketSection symbol={companyName} />
            </SectionShell>
          </main>
        </div>
      </div>
    </div>
  );
}

// New component for Company Intelligence Packet
function CompanyIntelligencePacketSection({ symbol }: { symbol: string }) {
  const [intelligencePacket, setIntelligencePacket] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIntelligencePacket = async () => {
      try {
        setLoading(true);
        // In a real implementation, this would fetch actual company data
        // For now, we'll use mock data based on the symbol
        const mockData = createMockCompanyData(symbol);
        
        const response = await fetch('/api/intelligence/packet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(mockData),
        });
        
        if (!response.ok) {
          throw new Error('Failed to generate intelligence packet');
        }
        
        const data = await response.json();
        setIntelligencePacket(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchIntelligencePacket();
  }, [symbol]);

  if (loading) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">Generating AI intelligence packet...</div>;
  }

  if (error) {
    return <div className="glass rounded-xl p-8 text-center text-red-400">Error: {error}</div>;
  }

  if (!intelligencePacket) {
    return <div className="glass rounded-xl p-8 text-center text-muted-foreground">No intelligence packet available</div>;
  }

  return (
    <div className="space-y-6">
      {/* AI Summary */}
      <div className="glass rounded-xl p-6 bg-gradient-to-br from-primary/5 to-transparent">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          1-Minute AI Summary
        </h3>
        <p className="leading-relaxed text-lg">{intelligencePacket.ai_summary_1_minute}</p>
      </div>

      {/* Action Call */}
      <div className="glass rounded-xl p-6 border-2 border-cyan-500/30">
        <h3 className="font-semibold mb-3">Final Recommendation</h3>
        <p className="text-lg font-bold text-cyan-400">{intelligencePacket.final_action_call}</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Strength Score</p>
          <p className="text-2xl font-bold text-green-400">{intelligencePacket.strength_score}/100</p>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Weakness Score</p>
          <p className="text-2xl font-bold text-red-400">{intelligencePacket.weakness_score}/100</p>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Opportunity Score</p>
          <p className="text-2xl font-bold text-yellow-400">{intelligencePacket.opportunity_score}/100</p>
        </div>
      </div>

      {/* Stability Rating */}
      <div className="glass rounded-xl p-4">
        <p className="text-sm text-muted-foreground mb-1">Stability Rating</p>
        <p className="text-xl font-bold">
          {intelligencePacket.stability_rating === "Very Stable" && <span className="text-green-400">Very Stable</span>}
          {intelligencePacket.stability_rating === "Stable" && <span className="text-green-300">Stable</span>}
          {intelligencePacket.stability_rating === "Moderate" && <span className="text-yellow-400">Moderate</span>}
          {intelligencePacket.stability_rating === "Volatile" && <span className="text-orange-400">Volatile</span>}
          {intelligencePacket.stability_rating === "Highly Volatile" && <span className="text-red-400">Highly Volatile</span>}
        </p>
      </div>

      {/* AI Deep Dive */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-3">AI Deep Dive Analysis</h3>
        <p className="leading-relaxed">{intelligencePacket.ai_deep_dive}</p>
      </div>

      {/* Risk Assessment */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-4">Risk Assessment</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-red-400 mb-2">High Risk Factors</p>
            <ul className="space-y-1">
              {intelligencePacket.risk_assessment.high_risk.map((risk: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-yellow-400 mb-2">Medium Risk Factors</p>
            <ul className="space-y-1">
              {intelligencePacket.risk_assessment.medium_risk.map((risk: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-green-400 mb-2">Low Risk Factors</p>
            <ul className="space-y-1">
              {intelligencePacket.risk_assessment.low_risk.map((risk: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Opportunities */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-4">Key Opportunities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {intelligencePacket.opportunities.map((opportunity: string, index: number) => (
            <div key={index} className="glass rounded-lg p-3 flex items-start gap-2">
              <Target className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
              <span className="text-sm">{opportunity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Outlook */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-3">Technical Outlook</h3>
        <p className="leading-relaxed">{intelligencePacket.technical_outlook}</p>
      </div>

      {/* Market Emotion */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-3">Market Emotion Analysis</h3>
        <p className="leading-relaxed">{intelligencePacket.market_emotion_analysis}</p>
      </div>

      {/* Future Prediction */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-4">Future Prediction</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Short Term</p>
            <p className="font-medium">{intelligencePacket.future_prediction.short_term}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Confidence: {intelligencePacket.future_prediction.short_term_confidence}%
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Long Term</p>
            <p className="font-medium">{intelligencePacket.future_prediction.long_term}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Confidence: {intelligencePacket.future_prediction.long_term_confidence}%
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Beginner Recommendation
          </h3>
          <p className="leading-relaxed">{intelligencePacket.beginner_recommendation}</p>
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Cpu className="h-5 w-5 text-primary" />
            Expert Recommendation
          </h3>
          <p className="leading-relaxed">{intelligencePacket.expert_recommendation}</p>
        </div>
      </div>

      {/* Personality Match */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold mb-3">Investor Personality Match</h3>
        <p className="leading-relaxed">{intelligencePacket.personality_match_explanation}</p>
      </div>
    </div>
  );
}

// Helper function to create mock company data
function createMockCompanyData(symbol: string) {
  // This would be replaced with actual data fetching in a real implementation
  return {
    company_name: symbol,
    symbol: symbol,
    sector: symbol === "TCS" ? "Information Technology" : "Conglomerate",
    industry: symbol === "TCS" ? "IT Services" : "Diversified",
    current_price: symbol === "TCS" ? "3842.50" : "2845.75",
    price_change: symbol === "TCS" ? "45.30" : "32.50",
    market_cap: symbol === "TCS" ? "₹12.5 trillion" : "₹18.2 trillion",
    overview: `Leading ${symbol === "TCS" ? "IT services" : "conglomerate"} company with strong market presence`,
    financials: {
      revenue: [1000, 1100, 1200],
      profit: [150, 165, 180],
      margins: [15, 15.5, 16],
      cashflow: [200, 220, 240],
      roe: "18.5",
      roce: "22.3",
      de_ratio: "0.45"
    },
    quarterly_results: [],
    technicals: {
      rsi: "62",
      macd: "Bullish",
      support: "3750",
      resistance: "3900",
      trend: "Uptrend"
    },
    peer_comparison: [],
    shareholding_pattern: {
      promoter: "72",
      fis: "18",
      dis: "5",
      retail: "5"
    },
    risk_factors: ["Market volatility", "Currency fluctuations", "Sector competition"],
    innovation: {
      rnd_spend: "₹5000 crore",
      patents: "1200",
      initiatives: "AI and cloud transformation"
    },
    dividend_history: [],
    events_timeline: [],
    news_sentiment: {
      positive: ["Strong Q2 results", "New client wins"],
      neutral: ["Market consolidation", "Sector outlook"],
      negative: ["Global economic concerns"]
    },
    prediction_data: {
      short_term_factors: ["Positive earnings", "Strong order book"],
      long_term_factors: ["Digital transformation", "Global expansion"]
    }
  };
}
