import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Company from "@/pages/company";
import CompanyIntelligence from "@/pages/company-intelligence";
import Market from "@/pages/market";
import Portfolio from "@/pages/portfolio";
import Planner from "@/pages/planner";
import MyHoldings from "@/pages/my-holdings";
import Game from "@/pages/game";
import Agent from "@/pages/agent";
import AIRAgent from "@/pages/air-agent";
import AIRUnifiedBrain from "@/pages/air-unified-brain";
import AIRUnifiedBrainEnhanced from "@/pages/air-unified-brain-enhanced";
import AIRChatbotBrain from "@/pages/air-chatbot-brain";
import AIRLanding from "@/pages/air-landing";
import AIRLandingSimple from "@/pages/air-landing-simple";
import AIRLandingNo3D from "@/pages/air-landing-no-3d";
import BrainTest from "@/pages/brain-test";
import VideoTestPage from "@/pages/video-test";
import VideoDebugPage from "@/pages/video-debug";
import SimpleLandingPage from "@/pages/simple-landing";
import VideoComponentTest from "@/pages/video-component-test";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/landing" component={AIRLanding} />
      <Route path="/landing-simple" component={AIRLandingSimple} />
      <Route path="/landing-no-3d" component={AIRLandingNo3D} />
      <Route path="/brain-test" component={BrainTest} />
      <Route path="/video-test" component={VideoTestPage} />
      <Route path="/video-debug" component={VideoDebugPage} />
      <Route path="/simple-landing" component={SimpleLandingPage} />
      <Route path="/video-component-test" component={VideoComponentTest} />
      <Route path="/company/:name" component={CompanyIntelligence} />
      <Route path="/market" component={Market} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/planner" component={Planner} />
      <Route path="/my-holdings" component={MyHoldings} />
      <Route path="/game" component={Game} />
      <Route path="/agent" component={Agent} />
      <Route path="/air-agent" component={AIRAgent} />
      <Route path="/air-unified-brain" component={AIRUnifiedBrain} />
      <Route path="/air-unified-brain-enhanced" component={AIRUnifiedBrainEnhanced} />
      <Route path="/air-chatbot-brain" component={AIRChatbotBrain} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;