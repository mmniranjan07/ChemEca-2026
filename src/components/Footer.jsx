import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { FiMail, FiPhone } from 'react-icons/fi';
import icon from '../assets/logo-256.png';

const contacts = [
  { name: 'Omkumar Anghan', phone: '9727150696' },
  { name: 'Jayant Deshmukh', phone: '9518340057' },
];

const quickLinks = [
  { to: '/Research', label: 'Research & Development' },
  { to: '/Process', label: 'Process Simulation' },
  { to: '/Controls', label: 'Design & Control' },
  { to: '/Business', label: 'Business & Media' },
  { to: '/Team', label: 'Our Team' },
  { to: '/Comp', label: 'Competitions & Achievements' },
];

const Footer = () => {
  return (
    <footer className='mt-8 border-t border-line bg-surface'>
      <div className='page-container grid gap-10 py-12 md:grid-cols-3'>
        {/* Brand */}
        <div className='flex flex-col items-start gap-4'>
          <Link to='/' className='flex items-center gap-3' aria-label='ChemEca home'>
            <img src={icon} alt='' className='h-12 w-12' loading='lazy' />
            <span className='font-display text-2xl font-semibold'>ChemEca</span>
          </Link>
          <p className='text-sm leading-relaxed text-muted max-w-xs'>
            IIT Bombay&apos;s student team for sustainable chemical engineering, from carbon capture to
            cleaner processes.
          </p>
          <div className='flex gap-3'>
            <a
              href='https://in.linkedin.com/company/team-chemeca'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Team ChemEca on LinkedIn'
              className='flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent'
            >
              <FaLinkedinIn className='h-4 w-4' />
            </a>
            <a
              href='https://www.instagram.com/chemeca.iitb/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Team ChemEca on Instagram'
              className='flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent'
            >
              <FaInstagram className='h-4 w-4' />
            </a>
          </div>
        </div>

        {/* Explore */}
        <nav aria-label='Footer'>
          <p className='eyebrow mb-4'>Explore</p>
          <ul className='grid grid-cols-1 gap-2 text-sm'>
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className='text-zinc-300 transition hover:text-accent'>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className='eyebrow mb-4'>Contact</p>
          <ul className='space-y-3 text-sm'>
            {contacts.map((c) => (
              <li key={c.phone} className='flex items-center gap-3 text-zinc-300'>
                <FiPhone className='h-4 w-4 shrink-0 text-accent' aria-hidden='true' />
                <span>
                  {c.name}:{' '}
                  <a href={`tel:+91${c.phone}`} className='transition hover:text-accent'>
                    {c.phone}
                  </a>
                </span>
              </li>
            ))}
            <li className='flex items-center gap-3 text-zinc-300'>
              <FiMail className='h-4 w-4 shrink-0 text-accent' aria-hidden='true' />
              <a href='mailto:chemeca.iitb@gmail.com' className='transition hover:text-accent'>
                chemeca.iitb@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className='border-t border-line'>
        <p className='page-container py-5 text-center text-xs text-muted'>
          &copy; {new Date().getFullYear()} Team ChemEca, IIT Bombay. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
