import { Navigate, Routes, Route } from "react-router-dom";
import Navigation from "@/components/Navigation";

import Home from "@/pages/Home";
import Research from "@/pages/Research";
import EnterpriseSolutions from "@/pages/EnterpriseSolutions";
import Contact from "@/pages/Contact";
import Simulation from "@/pages/Simulation";
import MarketingPortal from "@/pages/MarketingPortal";
import NotFound from "@/pages/NotFound";
import { Toaster } from "@/components/ui/toaster";

export default function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<Research />} />
        <Route path="/enterprise-solutions" element={<EnterpriseSolutions />} />
        <Route path="/ai-solutions" element={<Navigate to="/enterprise-solutions" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/marketing-portal" element={<MarketingPortal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Toaster />
    </>
  );
}
