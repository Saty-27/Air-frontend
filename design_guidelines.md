# A.I.R. Design Guidelines
**Autonomous Investment Reagent - Emotion-Driven Financial Intelligence**

## Design Approach

**Reference Pattern: Modern Fintech with Emotional Intelligence**
Draw inspiration from Robinhood's approachability + Linear's clean data presentation + Notion's conversational UI, but inject warmth through emoji-driven emotional indicators. Balance professional financial credibility with human-centered emotional insights.

**Core Design Principle:** "Clarity with Personality"
Make complex financial data digestible through visual hierarchy, while emoji sentiment indicators add human intuition to cold numbers.

---

## Typography

**Font System:**
- **Primary:** Inter (Google Fonts) - headings, UI elements, data labels
- **Secondary:** JetBrains Mono - numerical data, portfolio values, percentages

**Hierarchy:**
- Hero Headlines: text-5xl to text-6xl, font-bold
- Section Titles: text-3xl to text-4xl, font-semibold  
- Card Headers: text-xl, font-semibold
- Body Text: text-base, font-normal
- Data Labels: text-sm, font-medium
- Financial Numbers: text-2xl to text-4xl, font-bold (JetBrains Mono)
- Micro Copy: text-xs, font-normal

---

## Layout System

**Spacing Primitives:** Tailwind units of **4, 6, 8, 12, 16**
- Component padding: p-6 or p-8
- Section spacing: py-12 to py-16 (mobile), py-20 to py-24 (desktop)
- Card gaps: gap-6 or gap-8
- Element margins: mb-4, mt-6, mx-8

**Grid Strategy:**
- Desktop: max-w-7xl container with 12-column grid
- Dashboard cards: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Portfolio view: 2-column split (holdings left, AI suggestions right)

---

## Component Library

### Landing Page Structure
**Hero Section (70vh):**
- Large hero headline with gradient text treatment
- Emoji animation (😄📈💡) floating subtly
- Search bar component (60% width, centered) with autocomplete dropdown
- Hero background: Abstract financial chart pattern (subtle, low opacity)
- CTA: "Analyze Any Company" primary button

**Features Grid (3 columns):**
1. Company Sentiment - "🔍 Emotion-Powered Analysis"
2. Market Overview - "🌍 Global Market Mood"
3. Portfolio AI - "💼 Intelligent Rebalancing"

Each card: icon/emoji (text-4xl), title, 2-line description, subtle hover lift effect

**How It Works (Horizontal Flow):**
4-step process cards with connecting arrows showing: Search → AI Analysis → Emotional Insights → Smart Decisions

**Footer:**
Minimal with tagline: "Emotion + Intelligence = Smarter Investments"

---

### Market Dashboard
**Layout:** Single column with stacked sections

**Market Sentiment Header:**
- Large emoji indicator (text-8xl) showing current market mood
- Sentiment label: "Market Feeling: Optimistic 😊" (text-2xl)
- Date/time stamp (text-sm)

**Metric Cards Row (4 columns):**
Each displays: Market index name, current value, percentage change with color coding (green/red), mini trend sparkline

**Emotion Timeline:**
Horizontal timeline showing market sentiment over 7 days with emoji markers above dates

**Sector Analysis Grid (3 columns):**
Cards for Tech, Finance, Energy sectors - each with emoji, sector name, sentiment score, mini bar chart

---

### Portfolio Page
**Two-Column Layout:**

**Left Column (Current Holdings):**
- Header: "Your Portfolio" with total value prominently displayed
- Table/List view: Company name, shares, current value, gain/loss percentage
- Visual: Donut chart (Recharts) showing allocation breakdown
- Emoji sentiment for each holding beside company name

**Right Column (AI Suggestions):**
- Header: "AI Recommendations 🤖" 
- Current vs Suggested comparison: Side-by-side pie charts
- Suggestion card with emoji, insight text, projected impact
- Action buttons: "Apply Suggestion" and "Learn More"
- Risk meter visualization (horizontal bar with segments)

---

### Investment Planner (Chat Interface)
**Chat Layout:**
- Left sidebar (30%): Quick scenarios (buttons for "₹10K for 5 years", "Retirement Plan", etc.)
- Main chat area (70%): Message bubbles with AI responses
- Input box at bottom with send button

**Message Bubbles:**
- User messages: Right-aligned, rounded-xl
- AI responses: Left-aligned, rounded-xl, includes emoji, allocation breakdown cards inline
- Financial projections displayed as embedded mini-charts within messages

---

## Data Visualization Standards

**Chart Components (Recharts):**
- Pie Charts: 8-color palette for sector allocation
- Line Charts: Smooth curves for trends, grid lines subtle
- Bar Charts: Rounded corners (radius: 8), gap between bars
- Consistent axis labels: text-xs, 45-degree rotation for dates

**Chart Colors:** 
Use distinct, accessible colors for different data series. Avoid pure reds/greens for accessibility.

---

## Animations

**Minimal & Purposeful:**
- Card hover: Subtle lift (translate-y: -4px), no color change
- Emoji indicators: Gentle pulse animation on page load only
- Chart loading: Smooth fade-in, no skeleton loaders
- Page transitions: None - instant navigation
- Search dropdown: Simple slide-down (150ms)

**Explicitly Avoid:** Scroll-triggered animations, parallax, continuous looping effects

---

## Images

**Hero Section:**
Use abstract financial visualization - network of connected nodes or geometric shapes suggesting data flow, subtle gradient overlay, low saturation. Serves as background texture, not dominant visual.

**Feature Cards:**
No images - rely on large emoji icons (text-5xl) as visual anchors

**Chat Interface:**
Small circular AI avatar (48px) with gradient fill representing the AI agent

---

## Emoji Integration Strategy

**Usage Map:**
- Company Sentiment: 😄 (positive), 😐 (neutral), 😟 (negative)
- Market Trends: 📈 (up), 📉 (down), ↔️ (stable)  
- Risk Levels: 🟢 (low), 🟡 (medium), 🔴 (high)
- Portfolio Actions: 💡 (suggestion), ⚠️ (warning), ✅ (approved)

Emoji size: text-4xl to text-6xl for primary indicators, text-xl for inline usage

---

## Accessibility & Interaction

- All emoji have text alternatives via aria-labels
- Chart data tables available via expandable sections
- Focus states: 2px outline with offset
- Color contrast ratio: Minimum 4.5:1 for text
- Interactive elements: Minimum 44px touch target
- Keyboard navigation: Full support with visible focus indicators