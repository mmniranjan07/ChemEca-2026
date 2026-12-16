import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import icon from '../assets/logo-256.png';

const subsystems = [
  { to: '/Research', label: 'Research & Development' },
  { to: '/Process', label: 'Process Simulation' },
  { to: '/Controls', label: 'Design & Control' },
  { to: '/Business', label: 'Business & Media' },
];

const links = [
  { to: '/Team', label: 'Our Team' },
  { to: '/Comp', label: 'Competitions & Achievements' },
  { to: '/Contact', label: 'Contact' },
];

const navClass = ({ isActive }) =>
  `relative py-1 transition-colors duration-200 hover:text-accent ${isActive ? 'text-accent' : 'text-ink'}`;

const Header = () => {
  const { pathname } = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const lastY = useRef(0);

  const onSubsystemPage = subsystems.some((s) => s.to === pathname);
  const onHome = pathname === '/' || pathname === '/Home';

  // Close menus whenever the page changes
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setHidden(false);
  }, [pathname]);

  // Hide the header while scrolling down, bring it back when scrolling up
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - lastY.current) > 6) {
          setHidden(y > lastY.current && y > 160);
          lastY.current = y;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the Subsystems menu on outside click or Escape
  useEffect(() => {
    if (!dropdownOpen) return undefined;
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-[80] transition-all duration-300 ${
        hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
      } ${solid ? 'bg-canvas/85 shadow-lg shadow-black/20 backdrop-blur-md border-b border-line' : 'bg-gradient-to-b from-black/50 to-transparent'}`}
    >
      <div className='page-container flex h-16 md:h-20 items-center justify-between'>
        {/* Logo */}
        <Link to='/' className='flex items-center gap-3' aria-label='ChemEca home'>
          <img src={icon} alt='' className='h-10 w-10 md:h-12 md:w-12' />
          <span className='font-display text-xl md:text-2xl font-semibold tracking-tight'>ChemEca</span>
        </Link>

        {/* Desktop menu */}
        <nav className='hidden md:flex items-center gap-8 text-[15px] font-medium' aria-label='Main'>
          <NavLink to='/' className={() => navClass({ isActive: onHome })}>
            Home
          </NavLink>

          <div className='relative' ref={dropdownRef}>
            <button
              type='button'
              className={`flex items-center gap-1 py-1 transition-colors duration-200 hover:text-accent ${
                onSubsystemPage ? 'text-accent' : 'text-ink'
              }`}
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
              aria-controls='subsystems-menu'
            >
              Subsystems
              <FiChevronDown
                aria-hidden='true'
                className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <m.div
                  id='subsystems-menu'
                  className='card absolute left-1/2 top-10 w-60 -translate-x-1/2 overflow-hidden p-2'
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  {subsystems.map((s) => (
                    <NavLink
                      key={s.to}
                      to={s.to}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-raised hover:text-accent ${
                          isActive ? 'text-accent' : 'text-ink'
                        }`
                      }
                    >
                      {s.label}
                    </NavLink>
                  ))}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type='button'
          onClick={() => setMobileOpen((o) => !o)}
          className='md:hidden -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-white/10'
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls='mobile-menu'
        >
          {mobileOpen ? <FiX className='h-6 w-6' /> : <FiMenu className='h-6 w-6' />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            id='mobile-menu'
            aria-label='Main'
            className='md:hidden overflow-hidden border-t border-line'
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className='page-container flex flex-col py-3 text-base font-medium'>
              <NavLink to='/' className={() => `py-2.5 ${onHome ? 'text-accent' : 'text-ink'}`}>
                Home
              </NavLink>
              <p className='eyebrow mt-3 mb-1 text-muted'>Subsystems</p>
              {subsystems.map((s) => (
                <NavLink
                  key={s.to}
                  to={s.to}
                  className={({ isActive }) => `py-2.5 pl-3 ${isActive ? 'text-accent' : 'text-ink'}`}
                >
                  {s.label}
                </NavLink>
              ))}
              <div className='my-2 h-px bg-line' />
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) => `py-2.5 ${isActive ? 'text-accent' : 'text-ink'}`}
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
