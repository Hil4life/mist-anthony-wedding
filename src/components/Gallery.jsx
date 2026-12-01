
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery({ images }) {
  const [active, setActive] = useState(null);

  function move(direction) {
    setActive(
      (current) => (current + direction + images.length) % images.length
    );
  }

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            className={`gallery-item gallery-item-${index + 1}`}
            key={image.src}
            onClick={() => setActive(index)}
            aria-label={`View pre-wedding photograph ${index + 1}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />

            <span className="gallery-overlay">
              View photograph ↗
            </span>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Pre-wedding photo gallery"
          onClick={() => setActive(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setActive(null)}
            aria-label="Close gallery"
          >
            <X />
          </button>

          <button
            className="lightbox-arrow prev"
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft />
          </button>

          <img
            src={images[active].src}
            alt={images[active].alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="lightbox-arrow next"
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
            aria-label="Next photo"
          >
            <ChevronRight />
          </button>

          <span className="lightbox-count">
            {active + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}
