import React, { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import BondBackdrop from './components/BondBackdrop';
import { PageTransition } from './components/motion';
import { BackToTop, ScrollProgress } from './components/ScrollUI';

// Each page is its own chunk, so the first visit only downloads the page being opened.
const pages = {
  Home: () => import('./pages/Home'),
  Comp: () => import('./pages/Comp'),
  Team: () => import('./pages/Team'),
  Contact: () => import('./pages/Contact'),
  Process: () => import('./pages/Process'),
  Research: () => import('./pages/Research'),
  Business: () => import('./pages/Business'),
  Controls: () => import('./pages/Controls'),
};
const Home = lazy(pages.Home);
const Comp = lazy(pages.Comp);
const Team = lazy(pages.Team);
const Contact = lazy(pages.Contact);
const Process = lazy(pages.Process);
const Research = lazy(pages.Research);
const Business = lazy(pages.Business);
const Controls = lazy(pages.Controls);

// Keeps the space while a page's code loads (normally a few milliseconds).
const PageFallback = () => <div className='min-h-screen' aria-busy='true' />;

const App = () => {
  const location = useLocation();

  // Once the first page has loaded, fetch the other pages in the background
  // so switching pages later is instant.
  useEffect(() => {
    const preload = () => Object.values(pages).forEach((load) => load());
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(preload, 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <ScrollProgress />
      <Header />
      <AnimatePresence mode='wait' onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <PageTransition key={location.pathname}>
          <div className='relative'>
            {/* Faint molecules behind every page; they show through the blank areas */}
            <BondBackdrop />
            <main id='main' className='relative'>
              <Suspense fallback={<PageFallback />}>
                <Routes location={location}>
                  <Route path='/' element={<Home />} />
                  <Route path='/Home' element={<Home />} />
                  <Route path='/Comp' element={<Comp />} />
                  <Route path='/Team' element={<Team />} />
                  <Route path='/Contact' element={<Contact />} />
                  <Route path='/Process' element={<Process />} />
                  <Route path='/Research' element={<Research />} />
                  <Route path='/Business' element={<Business />} />
                  <Route path='/Controls' element={<Controls />} />
                  <Route path='*' element={<Navigate to='/' replace />} />
                </Routes>
              </Suspense>
            </main>
          </div>
          <Footer />
        </PageTransition>
      </AnimatePresence>
      <BackToTop />
    </>
  );
};

export default App;
