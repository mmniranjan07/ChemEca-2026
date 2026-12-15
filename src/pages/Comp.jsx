import React from 'react';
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

const Comp = () => (
  <div className='page-container pb-16 pt-32 md:pt-40'>
    <Reveal className='mx-auto max-w-2xl text-center'>
      <p className='eyebrow mb-4'>Where we compete</p>
      <h1 className='heading-lg'>Competitions</h1>
    </Reveal>
    <RevealGroup className='mx-auto mt-12 max-w-5xl space-y-6' stagger={0.12}>
      {competitions.map((c) => (
        <RevealItem key={c.title}>
          <CompCard title={c.title} about={c.about} image={c.image} />
        </RevealItem>
      ))}
    </RevealGroup>
  </div>
);

export default Comp;
