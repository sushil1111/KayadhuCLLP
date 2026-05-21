import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import MouseFollower from './components/MouseFollower';
import { Toaster } from 'react-hot-toast';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';

const Footer = lazy(() => import('./components/Footer'));
const WhatsAppButton = lazy(() => import('./components/WhatsAppButton'));

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans selection:bg-brand-teal/30">
      <ScrollProgress />
      <MouseFollower />
      <Toaster position="bottom-left" />
      <Navbar />
      
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
          </Routes>
        </AnimatePresence>
      </main>
      
      <Suspense fallback={null}>
        <Footer />
        <WhatsAppButton />
      </Suspense>
    </div>
  );
}

export default App;