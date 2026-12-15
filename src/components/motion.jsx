import React from 'react';
import { m, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// Fades and lifts its children into view the first time they scroll on screen.
// With the system "reduce motion" setting on, content is shown straight away, unanimated.
export const Reveal = ({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) => {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

// A group whose RevealItem children animate in one after another.
export const RevealGroup = ({ children, className = '', stagger = 0.1, as = 'div', amount = 0.15 }) => {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  );
};

export const RevealItem = ({ children, className = '', as = 'div', y = 24 }) => {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  const Tag = m[as];
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
      }}
    >
      {children}
    </Tag>
  );
};

// Wraps each route: the old page fades out, the new one fades and slides in.
export const PageTransition = ({ children }) => {
  const reduce = useReducedMotion();
  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.5, ease } }}
      exit={reduce ? { opacity: 1 } : { opacity: 0, y: -12, transition: { duration: 0.25, ease: 'easeIn' } }}
    >
      {children}
    </m.div>
  );
};
