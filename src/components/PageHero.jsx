import React from 'react';
import { m } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// Full-width banner used at the top of every inner page.
const PageHero = ({ image, eyebrow, title, children, tall = false }) => (
  <section
    className={`relative flex w-full items-center justify-center overflow-hidden ${
      tall ? 'min-h-[100svh]' : 'min-h-[62svh] md:min-h-[70svh]'
    }`}
  >
    {image && (
      <m.img
        src={image}
        alt=''
        aria-hidden='true'
        fetchpriority='high'
        className='absolute inset-0 h-full w-full object-cover'
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease }}
      />
    )}
    <div className='absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-canvas' aria-hidden='true' />

    <div className='page-container relative z-10 pt-24 pb-16 text-center'>
      {eyebrow && (
        <m.p
          className='eyebrow mb-4'
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
        >
          {eyebrow}
        </m.p>
      )}
      <m.h1
        className='heading-xl'
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
      >
        {title}
      </m.h1>
      {children && (
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.45 }}
        >
          {children}
        </m.div>
      )}
    </div>
  </section>
);

export default PageHero;
