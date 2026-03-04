import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Loader from './components/layout/Loader';
import Home from './pages/Home';
import About from './pages/About';
import DestinationDetail from './pages/DestinationDetail';
import Destinations from './pages/Destinations';
import Services from './pages/Services';
import VisaAssistance from './pages/VisaAssistance';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:country" element={<DestinationDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/visa-assistance" element={<VisaAssistance />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faqs" element={<FAQ />} />
        </Routes>
      </div>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial load check
    const hasLoaded = sessionStorage.getItem('app_loaded');
    if (hasLoaded) {
      setIsLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    sessionStorage.setItem('app_loaded', 'true');
  };

  return (
    <Router>
      <AnimatePresence>
        {isLoading && <Loader onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      
      {!isLoading && (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <div className="flex-grow">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
      )}
    </Router>
  );
}
