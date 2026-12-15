import React, { useEffect, useState } from 'react';
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

// Thin teal bar at the top of the screen showing how far down the page you are.
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <m.div
      aria-hidden='true'
      className='fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-accent'
      style={{ scaleX }}
    />
  );
};

// Round button that appears after scrolling down and smoothly returns to the top.
export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type='button'
          aria-label='Back to top'
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className='fixed bottom-5 right-5 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/90 text-accent shadow-lg shadow-black/30 backdrop-blur hover:bg-raised'
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25 }}
        >
          <FiArrowUp className='h-5 w-5' />
        </m.button>
      )}
    </AnimatePresence>
  );
};
