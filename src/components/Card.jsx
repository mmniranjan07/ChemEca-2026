import React from 'react';
import { FiMail } from 'react-icons/fi';

const initialsOf = (name) =>
  name
    .replace(/^Prof\.\s*/, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

// Team member card. The email button is always visible, so it works on touch screens.
function Card({ name, image, position, email }) {
  return (
    <div className='card card-hover group flex h-full flex-col items-center px-3 py-6 text-center sm:px-5 sm:py-8'>
      <div className='rounded-full p-[3px] bg-gradient-to-br from-accent/70 via-white/10 to-transparent transition duration-300 group-hover:from-accent'>
        {image ? (
          <img
            src={image}
            alt={name}
            loading='lazy'
            decoding='async'
            width={144}
            height={144}
            className='h-24 w-24 rounded-full bg-raised object-cover object-top sm:h-32 sm:w-32 md:h-36 md:w-36'
          />
        ) : (
          <div
            role='img'
            aria-label={name}
            className='flex h-24 w-24 items-center justify-center rounded-full bg-raised font-display text-3xl font-semibold sm:h-32 sm:w-32 md:h-36 md:w-36'
          >
            {initialsOf(name)}
          </div>
        )}
      </div>
      <h3 className='mt-4 font-display text-base font-semibold leading-snug text-ink sm:text-lg'>{name}</h3>
      <p className='mt-1 text-xs leading-snug text-muted sm:text-sm'>{position}</p>
      {email && (
        <a
          href={`mailto:${email}`}
          aria-label={`Email ${name}`}
          className='mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent'
        >
          <FiMail className='h-4 w-4' />
        </a>
      )}
    </div>
  );
}

export default Card;
