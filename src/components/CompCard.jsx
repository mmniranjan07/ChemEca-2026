import React from 'react';

const CompCard = ({ title, about, image, bare = false }) => (
  <article className={`${bare ? '' : 'card card-hover'} grid gap-6 p-6 md:grid-cols-[1fr_15rem] md:items-center md:gap-10 md:p-8`}>
    <div>
      <h2 className='heading-md'>{title}</h2>
      <p className='body-text mt-4 text-base'>{about}</p>
    </div>
    <div className='flex min-h-[8rem] items-center justify-center rounded-xl bg-white p-5 md:order-none order-first'>
      <img src={image} alt={`${title} logo`} loading='lazy' decoding='async' className='max-h-24 w-auto max-w-full object-contain' />
    </div>
  </article>
);

export default CompCard;
