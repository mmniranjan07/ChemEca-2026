import React from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiAward } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/motion';
import Carousel from '../components/Carousel';
import HoverCard from '../components/HoverCard';
import heroDesktop from '../assets/BG.jpg';
import heroMobile from '../assets/BGphone.jpg';
import missionBg from '../assets/BG4.jpg';
import { galleryPhotos, oacrcCertificate, OACRC_SECTION_ID } from '../data/updates2026';
import I1 from '../assets/sub/Research.jpg';
import I2 from '../assets/sub/Process.jpg';
import I3 from '../assets/sub/Controls.jpg';
import I4 from '../assets/sub/Business.jpg';

const ease = [0.22, 1, 0.36, 1];
const gallery = galleryPhotos;

const subsystems = [
  { title: 'Research & Development', path: 'Research', image: I1, points: ['Adsorbent Modification', 'Utilization', 'Data Analysis'] },
  { title: 'Process Simulation', path: 'Process', image: I2, points: ['Modeling', 'Fabrication', 'Safety'] },
  { title: 'Design & Control', path: 'Controls', image: I3, points: ['CO₂ Monitoring Device', 'Control System Loops', 'Internet of Things (IoT)'] },
  { title: 'Business & Media', path: 'Business', image: I4, points: ['Tech to Business', 'Techno-Commercial Analysis', 'Industrial Collaboration'] },
];

const missionLines = [
  'IIT Bombay’s pioneering student-led team in',
  'sustainable engineering,',
  'aims to tackle challenges from carbon capture to fuel cells',
  'driving innovation for a greener future',
];

const heroWords = ['Catalysing', 'Reactions into', 'Reality'];

const Home = () => {
  const scrollToSubsystems = () =>
    document.getElementById('subsystems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      {/* Hero */}
      <section className='relative flex min-h-[100svh] items-center justify-center overflow-hidden'>
        <picture>
          <source media='(max-width: 768px)' srcSet={heroMobile} />
          <m.img
            src={heroDesktop}
            alt=''
            aria-hidden='true'
            fetchpriority='high'
            className='absolute inset-0 h-full w-full object-cover'
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease }}
          />
        </picture>
        <div className='absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-canvas' aria-hidden='true' />

        <div className='page-container relative z-10 text-center'>
          <m.p
            className='eyebrow mb-5'
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
          >
            Team ChemEca · IIT Bombay
          </m.p>
          <h1 className='heading-xl text-5xl sm:text-7xl lg:text-8xl'>
            {heroWords.map((w, i) => (
              <span key={w} className='block overflow-hidden pb-1'>
                <m.span
                  className='block'
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.35 + i * 0.15 }}
                >
                  {w}
                </m.span>
              </span>
            ))}
          </h1>
          <m.div
            className='mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row'
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 1 }}
          >
            <button type='button' onClick={scrollToSubsystems} className='btn-primary'>
              Explore our work <FiArrowDown aria-hidden='true' />
            </button>
            <Link
              to='/Team'
              className='inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink transition hover:border-accent hover:text-accent'
            >
              Meet the team <FiArrowRight aria-hidden='true' />
            </Link>
          </m.div>
        </div>
      </section>

      {/* Mission */}
      <section className='relative overflow-hidden'>
        <img
          src={missionBg}
          alt=''
          aria-hidden='true'
          loading='lazy'
          className='absolute inset-0 h-full w-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-canvas via-black/55 to-canvas' aria-hidden='true' />
        <RevealGroup
          className='page-container relative z-10 flex min-h-[70svh] flex-col items-center justify-center gap-3 py-24 text-center'
          stagger={0.15}
          amount={0.4}
        >
          {missionLines.map((line) => (
            <RevealItem
              key={line}
              as='p'
              className='font-display text-lg sm:text-2xl md:text-3xl font-medium tracking-tight text-ink text-balance'
            >
              {line}
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* About */}
      <section className='section page-container'>
        <Reveal className='mx-auto max-w-3xl text-center'>
          <p className='eyebrow mb-4'>Who we are</p>
          <h2 className='heading-lg'>About Us</h2>
          <p className='body-text mt-8'>
            We are currently working on the integration of carbon capture technology with HVAC systems to
            enable simultaneous air conditioning and CO₂ removal. This approach aims to enhance indoor air
            quality while contributing to decarbonization efforts in built environments. By leveraging
            existing ventilation infrastructure, we seek to create an energy-efficient and scalable solution
            for climate-conscious buildings.
          </p>
        </Reveal>
      </section>

      {/* Achievement spotlight */}
      <section className='page-container pb-4' aria-labelledby='spotlight-heading'>
        <Reveal>
          <article className='relative overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-surface via-surface to-accent/10 shadow-[0_0_60px_-20px_rgba(94,234,212,0.35)]'>
            <div className='grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:p-10'>
              <div className='overflow-hidden rounded-2xl ring-1 ring-white/10'>
                <img
                  src={oacrcCertificate}
                  alt='Team ChemEca receives an Honourable Mention at the OpenAir Carbon Removal Challenge 2026, with the certificate awarded to IIT Bombay'
                  loading='lazy'
                  decoding='async'
                  className='aspect-[911/465] w-full object-cover'
                />
              </div>
              <div>
                <p className='eyebrow mb-4 flex items-center gap-2'>
                  <FiAward aria-hidden='true' className='text-base' /> Achievement spotlight
                </p>
                <h2 id='spotlight-heading' className='font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl'>
                  Honourable Mention — OpenAir Carbon Removal Challenge (OACRC) 2026{' '}
                  <span className='text-muted' aria-hidden='true'>|</span>{' '}
                  <span className='text-accent'>Top 8 Teams Worldwide</span>
                </h2>
                <p className='body-text mt-4'>
                  Team ChemEca represented IIT Bombay and was recognised among the top 8 of 33 teams worldwide for
                  its HVAC-Integrated Direct Air Capture (DAC) system, which captures CO₂ using existing air-conditioning infrastructure.
                </p>
                <Link to={`/Comp?section=${OACRC_SECTION_ID}`} className='btn-primary mt-8'>
                  Read More <FiArrowRight aria-hidden='true' />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* Subsystems */}
      <section id='subsystems' className='section page-container scroll-mt-20'>
        <Reveal className='text-center'>
          <p className='eyebrow mb-4'>What we do</p>
          <h2 className='heading-lg'>Subsystems</h2>
        </Reveal>
        <RevealGroup className='mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4' stagger={0.08}>
          {subsystems.map((s) => (
            <RevealItem key={s.path}>
              <HoverCard imageSrc={s.image} title={s.title} points={s.points} path={s.path} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Gallery */}
      <section className='section'>
        <Reveal className='page-container text-center'>
          <p className='eyebrow mb-4'>Gallery</p>
          <h2 className='heading-lg'>Life at ChemEca</h2>
        </Reveal>
        <div className='mt-12 space-y-4'>
          <Carousel images={gallery} />
          <Carousel images={gallery} reverse label='Team ChemEca gallery, second row' />
        </div>
      </section>
    </>
  );
};

export default Home;
