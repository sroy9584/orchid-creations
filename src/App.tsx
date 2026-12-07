import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Portfolio } from './pages/Portfolio';
import { Services } from './pages/Services';
import { Pricing } from './pages/Pricing';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Scroll restoration component to automatically scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative flex flex-col min-h-screen bg-[#07070C] text-[#F5F7FA] selection:bg-[#D946EF]/35 selection:text-white">
        {/* Subtle atmospheric ambient backdrop across all pages */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(217,70,239,0.13),transparent_70%),radial-gradient(ellipse_60%_45%_at_90%_85%,rgba(20,184,166,0.11),transparent_70%),radial-gradient(ellipse_50%_40%_at_10%_50%,rgba(124,58,237,0.09),transparent_70%)]"
        />

        {/* Sticky Glass Navbar */}
        <Navbar />

        {/* Main Content View */}
        <main className="relative z-10 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Studio Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;

