import React from 'react';
import './Carousel.css';

// Continuous scrolling photo strip. The images are rendered twice so the
// strip can loop seamlessly; the duplicate set is hidden from screen readers.
const Carousel = ({ images, reverse = false, className = '', label = 'Team ChemEca gallery' }) => {
  return (
    <div className={`slider ${className}`} aria-label={label} role='region'>
      <div className={`track ${reverse ? 'reverse' : ''}`}>
        {[0, 1].map((copy) =>
          images.map((image, index) => {
            const { src, alt, wide } = typeof image === 'string' ? { src: image } : image;
            return (
            <div className={`item ${wide ? 'wide' : ''}`} key={`${copy}-${index}`} aria-hidden={copy === 1 ? 'true' : undefined}>
              <img
                src={src}
                alt={copy === 0 ? alt || `${label} photo ${index + 1}` : ''}
                loading='lazy'
                decoding='async'
              />
            </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Carousel;
