import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Results from "./pages/Results";
import DoseTracking from "./pages/DoseTracking";
import FamilyMode from "./pages/FamilyMode";
import PharmacyConnect from "./pages/PharmacyConnect";
import PillIdentifier from "./pages/PillIdentifier";
import AlternateBrands from "./pages/AlternateBrands";
import SafetyWarnings from "./pages/SafetyWarnings";
import DietSuggestions from "./pages/DietSuggestions";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Layout Components
import Navigation from "./components/Navigation";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
          <Navigation />
          <main className="container mx-auto px-4 py-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/results" element={<Results />} />
              <Route path="/dose-tracking" element={<DoseTracking />} />
              <Route path="/family-mode" element={<FamilyMode />} />
              <Route path="/pharmacy-connect" element={<PharmacyConnect />} />
              <Route path="/pill-identifier" element={<PillIdentifier />} />
              <Route path="/alternate-brands" element={<AlternateBrands />} />
              <Route path="/safety-warnings" element={<SafetyWarnings />} />
              <Route path="/diet-suggestions" element={<DietSuggestions />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
