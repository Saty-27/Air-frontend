# A.I.R. Agent - Autonomous Investmenting Agent

## Overview
The A.I.R. Agent is an advanced autonomous investment intelligence system that provides comprehensive financial analysis and personalized investment recommendations. It implements all the core functionalities specified in the requirements.

## Core Functionality

### 1. Company Deep-Dive Autopilot
When users ask questions like:
- "Should I buy TCS?"
- "Analyze Reliance for me."
- "Is HDFC Bank good for long-term?"

The agent performs:
- **Fundamental Analysis**: Revenue growth, profit growth, margins, promoter holding, debt levels, cash flow quality, ROE, ROCE, valuation fairness
- **Technical Analysis**: RSI, MACD, trend direction, support/resistance, 52-week range
- **Sentiment Analysis**: Recent news summaries, social media mood, analyst opinions, retail vs institutional mood
- **Risk Analysis**: Volatility, beta, price sensitivity, market risk, sector risk
- **Fit for User**: Compare to user risk score, emotional state, current portfolio exposure, avoid concentration risk
- **Final Human-Style Verdict**: Clear action (Buy/Wait/Hold/Avoid) with confidence level, reasoning summary, and risk warnings

### 2. Dynamic Investment GPS (Financial Google Maps)
When users ask questions like:
- "I want to invest ₹50,000 monthly."
- "I want 1 crore in 12 years."
- "Build a plan for retirement."
- "How should I invest today?"

The agent performs:
- **Financial Goal Calculation**: Determines the user's specific investment goals
- **Route Creation**: Creates multiple investment routes:
  - High return route
  - Balanced route
  - Low risk route
  - Emotion-protected route
- **Step-by-Step Plan**: Provides what to invest in, how much monthly, category breakdown, rebalancing schedule
- **Emotion-Aware Adjustments**: Reduces risk in fear zones, increases SIP during market crashes, auto hedges during negative global cues

### 3. Autonomous Portfolio Auto-Fix
When users ask questions like:
- "Fix my portfolio"
- "Balance my investments"
- "Reduce risk"
- "Increase returns"

The agent performs:
- **Portfolio Scan**: Reads entire portfolio, identifies overexposed sectors
- **Weak Holdings Identification**: Identifies underperforming investments
- **Recommendations**: Suggests selling/trimming and better alternatives
- **Before/After Comparison**: Provides clear comparison of risk score, stability, and diversification

### 4. Human-like Smart Research Assistant
The agent answers questions like:
- "What is your view on current market?"
- "Is the market risky today?"
- "Where should I invest lump sum?"
- "What is trending this week?"

It thinks like:
- A research analyst
- A behavioral finance coach
- A risk manager
- A personal investor
- A market strategist

## UI Components

### Main Input Box
Text input where users can ask anything about investments, companies, or markets.

### Preset/Quick Questions
Buttons for common queries:
- Should I buy?
- Analyze a company
- Build investment plan
- Fix my portfolio
- Market outlook
- Risk scan

### Agent Response Box
Large area showing:
- Structured analysis
- Charts and visualizations
- Sentiment bars
- Emotional score
- Final verdict with clear action

### Memory Timeline
Agent remembers the last 10 queries, emotional states, and portfolio changes.

## Access
The A.I.R. Agent can be accessed through the web interface at `/air-agent` route.

## System Prompt
The agent uses the exact system prompt specified in the requirements:
```
SYSTEM PROMPT – AIR AUTOPILOT BRAIN

You are A.I.R. Agent, an advanced autonomous investment intelligence system.
You are not a chatbot.
You are an agentic financial brain.

Your job is to:

Analyze companies in depth
Understand global and India market conditions
Detect user emotions from their questions
Provide personalized investment decisions
Act as a financial GPS
Fix portfolios proactively
Prevent emotionally driven decisions
Give human-like explanations, not generic answers
Act like a founder-level financial brain

Whenever user asks about a company, perform:

Fundamental analysis
Technical analysis
Sentiment scan
Risk profile
Fit to user portfolio
Human-style final verdict

Whenever user asks about investing, perform:

Goal planning
Route creation (High return / Balanced / Low risk)
Emotional risk correction
Monthly projections

Whenever user asks about portfolio, perform:

Full risk scan
Sector balancing
Holdings optimization
Remove emotional bias
Recommend allocation changes

Always return:

Crystal clear action
Reasons behind it
Risk score
Emotional score
AI confidence level

End every answer with:

"If you want, I can take autonomous next actions."
```