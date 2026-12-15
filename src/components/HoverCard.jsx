import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

// Subsystem card on the home page. The title is always visible (works on touch);
// the topic list slides in on hover or keyboard focus.
const HoverCard = ({ imageSrc, title, points = [], path }) => (
  <Link
    to={`/${path}`}
    className='group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-surface shadow-lg shadow-black/20'
    aria-label={`${title} subsystem`}
  >
    <img
      src={imageSrc}
      alt=''
      loading='lazy'
      decoding='async'
      className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105'
    />
    <div
      className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/95 group-hover:via-black/60'
      aria-hidden='true'
    />

    <div className='absolute inset-x-0 bottom-0 p-4 sm:p-6'>
      <div className='flex items-end justify-between gap-2'>
        <h3 className='font-display text-base sm:text-xl font-semibold leading-tight text-ink'>{title}</h3>
        <FiArrowUpRight
          aria-hidden='true'
          className='h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
        />
      </div>
      {points.length > 0 && (
        <div
          className='hidden sm:grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100'
          aria-hidden='true'
        >
          <div className='overflow-hidden'>
            <ul className='mt-3 space-y-1.5 border-t border-white/15 pt-3 text-sm text-zinc-300'>
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  </Link>
);

export default HoverCard;
