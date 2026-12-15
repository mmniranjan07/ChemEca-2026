import React from 'react';
import PageHero from './PageHero';
import { Reveal } from './motion';

/*
  Shared layout for the four subsystem pages.
  sections: [{ title, text, image, alt, photo }]
    photo: true  -> photograph, fills its frame
    photo: false -> diagram, shown whole on a white panel
*/
const SubsystemPage = ({ heroImage, title, intro, action, sections }) => (
  <>
    <PageHero image={heroImage} eyebrow='Subsystem' title={title}>
      {intro && <p className='body-text mx-auto mt-6 max-w-2xl text-zinc-200'>{intro}</p>}
      {action && <div className='mt-8 flex justify-center'>{action}</div>}
    </PageHero>

    <div className='page-container section space-y-20 md:space-y-28'>
      {sections.map((s, i) => (
        <article
          key={s.title}
          className={`grid items-center gap-8 md:gap-12 md:grid-cols-2 ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
        >
          <Reveal>
            <p className='eyebrow mb-3'>{String(i + 1).padStart(2, '0')}</p>
            <h2 className='heading-md'>{s.title}</h2>
            <p className='body-text mt-5'>{s.text}</p>
          </Reveal>
          <Reveal delay={0.1} y={40}>
            <div
              className={`card overflow-hidden ${
                s.photo ? 'aspect-[4/3]' : 'flex aspect-[4/3] items-center justify-center bg-white p-4 sm:p-6'
              }`}
            >
              <img
                src={s.image}
                alt={s.alt || s.title}
                loading='lazy'
                decoding='async'
                className={s.photo ? 'h-full w-full object-cover' : 'max-h-full max-w-full object-contain'}
              />
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  </>
);

export default SubsystemPage;
