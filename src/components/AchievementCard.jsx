import React from 'react';
import { FiAward, FiGlobe, FiUsers } from 'react-icons/fi';

const stats = [
  { icon: FiAward, value: 'Top 8', label: 'teams worldwide' },
  { icon: FiUsers, value: '33', label: 'participating teams' },
  { icon: FiGlobe, value: '2026', label: 'OpenAir Carbon Removal Challenge' },
];

// Highlighted write-up for an award, shown open (no accordion).
const AchievementCard = ({ id, image, imageAlt, badge, title, paragraphs, eyebrow = 'Achievement', embedded = false }) => (
  <article
    id={id}
    aria-labelledby={`${id}-title`}
    className={
      embedded
        ? 'relative scroll-mt-28 p-6 md:p-10'
        : 'relative scroll-mt-28 overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-surface via-surface to-accent/10 p-6 shadow-[0_0_60px_-20px_rgba(94,234,212,0.35)] md:p-10'
    }
  >
    <p className='eyebrow mb-4 flex items-center gap-2'>
      <FiAward aria-hidden='true' className='text-base' /> {eyebrow}
    </p>
    <h2 id={`${id}-title`} className='font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl'>
      {title}
    </h2>
    <p className='mt-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent'>
      <FiAward aria-hidden='true' /> {badge}
    </p>

    <div className='mx-auto mt-8 max-w-[911px] overflow-hidden rounded-2xl ring-1 ring-white/10'>
      <img src={image} alt={imageAlt} loading='lazy' decoding='async' className='w-full' />
    </div>

    <dl className='mt-8 grid gap-3 sm:grid-cols-3'>
      {stats.map(({ icon: Icon, value, label }) => (
        <div key={label} className='flex items-center gap-4 rounded-2xl border border-line bg-raised/60 px-5 py-4'>
          <Icon aria-hidden='true' className='shrink-0 text-xl text-accent' />
          <div>
            <dt className='sr-only'>{label}</dt>
            <dd className='font-display text-xl font-bold text-ink'>{value}</dd>
            <dd className='text-sm text-muted'>{label}</dd>
          </div>
        </div>
      ))}
    </dl>

    <div className='mt-8 max-w-3xl space-y-4'>
      {paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? 'text-base leading-relaxed text-ink' : 'body-text text-base'}>
          {p}
        </p>
      ))}
    </div>
  </article>
);

export default AchievementCard;
