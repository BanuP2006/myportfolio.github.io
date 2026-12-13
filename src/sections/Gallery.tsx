import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon, X, ZoomIn } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { SectionHeading } from '../components/SectionHeading';
import { getGalleryPhotos, type GalleryItem } from '../utils/photos';

export function Gallery() {
  const photos = getGalleryPhotos();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto: GalleryItem | null =
    activeIndex !== null ? photos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  return (
    <section
      id="gallery"
      className="relative bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px]">
        <FadeIn>
          <SectionHeading>Gallery</SectionHeading>
        </FadeIn>

        {photos.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo, index) => (
              <FadeIn key={photo.id} delay={Math.min((index % 4) * 0.05, 0.2)}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
                  aria-label={`Enlarge ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35"
                  >
                    <ZoomIn className="h-7 w-7 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </span>
                </button>
              </FadeIn>
            ))}
          </div>
        ) : (
          <FadeIn className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((slot) => (
              <div
                key={slot}
                role="img"
                aria-label={`Gallery photo placeholder ${slot}`}
                className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-5 text-center text-[#D7E2EA]/70"
              >
                <ImageIcon
                  className="h-6 w-6 text-[#BBCCD7]/50"
                  aria-hidden="true"
                />
                <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#BBCCD7]">
                  gallery {slot}
                </span>
                <span className="text-xs font-light opacity-80">
                  Add photos to src/assets/gallery/
                </span>
              </div>
            ))}
          </FadeIn>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close enlarged photo"
            className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/60 p-2.5 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + photos.length) % photos.length
                  );
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2.5 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) =>
                    prev === null ? null : (prev + 1) % photos.length
                  );
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2.5 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-[92vw] flex-col items-center gap-3"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="text-center text-sm font-light text-[#D7E2EA]/85">
              {activePhoto.alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
