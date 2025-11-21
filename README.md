# A.I.R. - Autonomous Investment Reagent

An emotion-driven financial intelligence platform powered by AI insights.

## 🚀 Quick Start (Local Setup)

### Prerequisites
- Node.js 18+ installed on your computer

### Installation & Run

1. **Download/Clone this project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:5000
   ```

That's it! The app will run completely locally with no external dependencies.

## 📦 What's Inside

- ✅ **No Database** - All data stored in memory (mock data)
- ✅ **No External APIs** - Everything runs locally
- ✅ **No Billing** - Completely free to run
- ✅ **Self-Contained** - Just Node.js required

## 🎨 Features

- **Company Sentiment Analysis** - Search any company and get emotion-powered insights
- **Market Overview** - Global market mood with sector sentiment tracking
- **Portfolio Analyzer** - AI-powered portfolio analysis with recommendations
- **Investment Planner** - Conversational AI for financial planning

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion for animations
- Recharts for visualizations

**Backend:**
- Express.js
- Mock data system (no database)
- In-memory storage

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run check` - Type checking

## 🎯 How It Works

All financial data, company information, and AI responses are generated from mock data in `server/mockData.ts`. This means:

- **Fast** - No network calls or database queries
- **Offline** - Works without internet
- **Private** - Your data never leaves your computer
- **Simple** - Easy to customize mock responses

## 📁 Project Structure

```
├── client/              # React frontend
│   ├── src/
│   │   ├── pages/      # Main app pages
│   │   └── components/ # Reusable UI components
├── server/              # Express backend
│   ├── mockData.ts     # Mock financial data
│   └── routes.ts       # API endpoints
└── shared/              # Shared types between frontend/backend
```

## 🎨 Design System

- **Orange Theme** - Premium financial aesthetic with vibrant orange accents
- **Responsive** - Works on all screen sizes
- **Smooth Animations** - Polished UI with Framer Motion
- **Dark Mode Ready** - Theme switching support

## 📄 License

MIT
