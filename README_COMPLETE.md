# A.I.R. Unified Investment Brain - Complete Implementation

This is a complete implementation of the A.I.R. (Autonomous Investment Reagent) Unified Investment Brain, a powerful chatbot UI that integrates the full AIR brain, Autopilot Command Panel, charts, actions, rebalancing, digital-twin predictions, broker links, and one single interaction surface.

## Features Implemented

### 1. System Prompt & AI Capabilities
- Full AIR brain system prompt implemented
- Structured JSON output for all AI responses
- Human-readable analysis in clean sections
- "3 Smartest Moves" actionable list
- Visual data payloads for charts
- Execution plan generation

### 2. Chat UI Behavior & Animations
- Agent container with expand/collapse functionality
- Neon brain avatar with online status indicator
- Typing animation with progress stages
- Smooth expand/collapse animations
- Full-screen modal overlay during processing
- Animated section appearance
- Interactive charts and cards

### 3. API / Backend Contract
All required endpoints have been implemented:

#### POST /api/ai/query
```bash
curl -X POST http://localhost:3002/api/ai/query \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "sessionId": "session-456",
    "text": "Should I buy TCS?",
    "context": {
      "portfolioId": "portfolio-789",
      "lastActionId": null
    }
  }'
```

#### GET /api/portfolio/scan
```bash
curl "http://localhost:3002/api/portfolio/scan?userId=user-123"
```

#### POST /api/execute
```bash
curl -X POST http://localhost:3002/api/execute \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "planId": "plan-tcs-001",
    "steps": [
      {
        "broker": "zerodha",
        "symbol": "TCS",
        "action": "BUY",
        "qty": 10,
        "type": "market"
      }
    ],
    "dryRun": true
  }'
```

#### GET /api/broker/oauth
```bash
curl "http://localhost:3002/api/broker/oauth?provider=zerodha&userId=user-123"
```

#### GET /api/market/series
```bash
curl "http://localhost:3002/api/market/series?symbol=TCS&period=1y"
```

### 4. Rendering Rules
- Summary cards with key information
- Fundamentals/technical/sentiment tables
- Numeric scores with visual indicators
- Interactive charts (price series, allocation, projections)
- Expandable action items with execute buttons
- Execution plan with preflight checks
- Quick action tokens

### 5. Agent Actions & Execution Flow
- Advice-only flow
- Suggest + Execute flow
- Dry-run execution for safety
- Preflight validation
- Execution result reporting

### 6. Security & Broker Integration
- OAuth flow for broker connections
- Token-based authentication (no raw credentials)
- Encrypted storage of sensitive data
- Mock OAuth endpoints for development

### 7. Digital Twin & Emotion Detection
- Historical user action tracking
- Behavioral pattern analysis
- Emotional sensitivity scoring
- Risk adjustment based on user behavior

## Project Structure

```
├── client/
│   └── src/
│       ├── pages/
│       │   └── air-chatbot-brain.tsx  # Main chatbot implementation
│       └── components/
├── server/
│   ├── index.ts                       # Express server setup
│   ├── routes.ts                      # API endpoints
│   ├── mockData.ts                    # Mock data generators
│   └── mockData.helpers.ts            # Helper functions
└── shared/
    └── schema.ts                      # Shared data schemas
```

## Installation & Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd AgenticReactor-2
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser to:
```
http://localhost:3002/air-chatbot-brain
```

## Key Components

### Frontend (React + TypeScript)
- **AIRChatbotBrain**: Main chatbot component with all UI elements
- **PriceChart/AllocationChart/ProjectionChart**: Interactive chart components
- **MoveCard**: Actionable investment moves
- **ExecutionPlan**: Trade execution interface
- **ScoreRadar**: Risk and performance visualization
- **ConnectedAccounts**: Broker account management

### Backend (Node.js + Express)
- **/api/ai/query**: Main AI query endpoint
- **/api/portfolio/scan**: Portfolio analysis
- **/api/execute**: Trade execution
- **/api/broker/oauth**: Broker authentication
- **/api/market/series**: Market data retrieval

## Example Usage

### User Query
```
Should I buy TCS?
```

### AI Response Structure
```json
{
  "jsonResponse": {
    "summary": "Buy 3% allocation into TCS as a core long-term position...",
    "context": {
      "fundamentals": {"pe": 30, "roe": 22, "debtEquity": 0.2},
      "technical": {"rsi": 66, "macd": "slightly positive"},
      "sentiment": {"news": 0.55, "social": 0.48}
    },
    "scores": {"risk": 40, "confidence": 72, "emotionalFit": 62, "diversificationImpact": 8},
    "charts": {
      "priceSeries": [...],
      "allocationSeries": [...],
      "projectionSeries": [...]
    },
    "moves": [
      {
        "id": "m1",
        "action": "buy",
        "target": "TCS",
        "amountPercent": 3,
        "rationale": "High-quality large cap...",
        "impact": "expected volatility reduction"
      }
    ],
    "execution": {
      "planId": "plan-tcs-001",
      "steps": [
        {
          "broker": "zerodha",
          "symbol": "TCS",
          "action": "BUY",
          "qty": 10,
          "type": "market"
        }
      ],
      "preflight": {"cashNeeded": 36540, "slippageEstimate": 0.002}
    },
    "warnings": ["PE is slightly elevated..."],
    "actions": [{"label": "Execute m1", "token": "exec_plan-tcs-001"}]
  },
  "humanText": "Summary: Buy 3% allocation into TCS..."
}
```

## Development

### Technologies Used
- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion, Recharts
- **Backend**: Node.js, Express, TypeScript
- **UI Components**: Radix UI, Lucide React Icons
- **State Management**: React Hooks
- **Build Tools**: Vite, tsx

### Adding New Features
1. Extend the API in `server/routes.ts`
2. Add new UI components in `client/src/pages/air-chatbot-brain.tsx`
3. Update mock data in `server/mockData.ts` if needed
4. Test with curl commands or through the UI

## Security Considerations
- Never store raw credentials
- Use OAuth for broker connections
- Encrypt sensitive data
- Validate all API inputs
- Implement proper error handling

## Future Enhancements
- Real AI integration (currently using mock data)
- Database integration for persistent storage
- Real broker API connections
- Advanced emotion detection with NLP
- More sophisticated portfolio analysis
- Mobile-responsive design improvements

## License
MIT License

## Contributing
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request