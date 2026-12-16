import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiAward } from 'react-icons/fi';
import AchievementCard from '../components/AchievementCard';
import { oacrcCertificate, OACRC_SECTION_ID } from '../data/updates2026';
import CompCard from '../components/CompCard';
import { Reveal, RevealGroup, RevealItem } from '../components/motion';
import OCC from '../assets/Occ.webp';
import CC from '../assets/CC.webp';
import IC from '../assets/IC.webp';

const competitions = [
  {
    title: 'OpenAir Carbon Removal Challenge',
    image: OCC,
    about: 'Carbon removal is far from where it needs to be in the near future to avert the worst effects of climate change. The OpenAir Carbon Removal Challenge provides students from colleges and universities around the world an opportunity to work towards safeguarding their future. They will not only design and build solutions that remove excess carbon from the environment, which will help accelerate carbon tech innovation, but also build connections that will bring the next generation of talented engineers, thinkers, and designers into this important sector. The very best approaches will be selected as finalists for an in-person showcase in New York City in May 2025.',
  },
  {
    title: 'ChemE Cube',
    image: CC,
    about: "Launched in 2020 by the RAPID Manufacturing Institute®, ChemE Cube is an annual student competition where undergraduate university teams design, build, and demonstrate a 1 cubic foot plant to produce a chemistry defined in the annual problem statement. Teams compete on cube performance via a head-to-head duel and promote their technology through a 1-minute ad, poster, and 20-minute 'shark tank' style pitch to a panel of mock investors.",
  },
  {
    title: 'IChemE Young Engineers Awards',
    image: IC,
    about: 'Recognising new and emerging talent is hugely important. The IChemE Young Engineers Awards for Innovation and Sustainability (YEAIS) celebrates the ideas and innovation emerging in the chemical engineering profession, as well as those innovative ideas being shared by young people who could become our future chemical engineers, supporting IChemE’s vision of engineering a more sustainable world.',
  },
];

const oacrcAchievement = {
  id: OACRC_SECTION_ID,
  title: 'Honourable Mention — OpenAir Carbon Removal Challenge (OACRC) 2026',
  badge: 'Top 8 Teams Worldwide (Out of 33 Participating Teams)',
  image: oacrcCertificate,
  imageAlt: 'OACRC 2026 Honourable Mention announcement with the certificate awarded to Indian Institute of Technology Bombay for its HVAC Integrated Direct Air Carbon Capture Unit',
  paragraphs: [
    'Representing IIT Bombay on a global stage, Team ChemEca has been awarded an Honourable Mention at the OpenAir Carbon Removal Challenge (OACRC) 2026 for its work on HVAC-Integrated Direct Air Capture (DAC).',
    'The challenge brings together teams working on practical approaches to carbon removal, with a focus on developing technologies that can contribute to meaningful emissions reduction at scale. Team ChemEca’s work explores the integration of Direct Air Capture with HVAC systems, aiming to use existing air-conditioning infrastructure as a pathway for capturing CO₂ from indoor air.',
    'Among 33 participating teams from around the world, Team ChemEca was recognised among the Top 8 teams worldwide, receiving an Honourable Mention for its work on the HVAC-Integrated DAC system.',
    'The recognition reflects the team’s continued efforts across research, engineering and system integration, bringing together different disciplines to explore how carbon removal technologies can move beyond the laboratory and towards practical applications. For Team ChemEca, this milestone is another step in its journey to develop engineering solutions at the intersection of carbon removal, climate technology and sustainable infrastructure.',
  ],
};

// Scroll to a section named in the URL (?section=...), once the page transition has finished.
function useScrollToSection() {
  const [params] = useSearchParams();
  const target = params.get('section');
  useEffect(() => {
    if (!target) return undefined;
    const timer = setTimeout(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 650);
    return () => clearTimeout(timer);
  }, [target]);
}

const Comp = () => {
  useScrollToSection();
  return (
  <div className='page-container pb-16 pt-32 md:pt-40'>
    <Reveal className='mx-auto max-w-2xl text-center'>
      <p className='eyebrow mb-4'>Where we compete</p>
      <h1 className='heading-lg'>Competitions &amp; Achievements</h1>
    </Reveal>
    <RevealGroup className='mx-auto mt-12 max-w-5xl space-y-6' stagger={0.12}>
      {competitions.map((c) => (
        <RevealItem key={c.title}>
          {c.title === 'OpenAir Carbon Removal Challenge' ? (
            // The competition and our result in it, shown as one connected card
            <section
              aria-label='OpenAir Carbon Removal Challenge and our Honourable Mention'
              className='overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-b from-surface via-surface to-accent/10 shadow-[0_0_60px_-20px_rgba(94,234,212,0.35)]'
            >
              <CompCard title={c.title} about={c.about} image={c.image} bare />
              <div className='flex items-center gap-4 px-6 md:px-10' aria-hidden='true'>
                <span className='h-px flex-1 bg-gradient-to-r from-transparent to-accent/50' />
                <span className='flex items-center gap-2 rounded-full border border-accent/40 bg-canvas px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent'>
                  <FiAward /> Our result
                </span>
                <span className='h-px flex-1 bg-gradient-to-l from-transparent to-accent/50' />
              </div>
              <AchievementCard {...oacrcAchievement} eyebrow='OACRC 2026' embedded />
            </section>
          ) : (
            <CompCard title={c.title} about={c.about} image={c.image} />
          )}
        </RevealItem>
      ))}
    </RevealGroup>
  </div>
  );
};

export default Comp;
