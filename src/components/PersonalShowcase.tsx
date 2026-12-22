import { useEffect, useState } from 'react';
import type { MotoPhoto } from '../data/personal';

interface MotoGalleryProps {
  photos: readonly MotoPhoto[];
  videoId: string;
  videoThumb: string;
}

export function MotoGallery({ photos, videoId, videoThumb }: MotoGalleryProps) {
  // 0..photos.length-1 = photo slides; 'video' = inline YouTube player
  const [selected, setSelected] = useState<number | 'video'>(0);
  const [prevPhoto, setPrevPhoto] = useState<number>(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (selected === 'video' || paused || photos.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setSelected((curr) => {
        if (typeof curr !== 'number') return curr;
        setPrevPhoto(curr);
        return (curr + 1) % photos.length;
      });
    }, 5000);

    return () => window.clearInterval(timer);
  }, [selected, paused, photos.length]);

  const selectPhoto = (i: number) => {
    if (typeof selected === 'number' && selected !== i) {
      setPrevPhoto(selected);
    }
    setSelected(i);
  };

  const activePhotoIdx = typeof selected === 'number' ? selected : 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const order: (number | 'video')[] = [...photos.map((_, i) => i), 'video'];
    const idx = order.indexOf(selected);
    const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + order.length) % order.length;
    const next = order[nextIdx];
    if (typeof next === 'number') {
      selectPhoto(next);
    } else {
      setSelected('video');
    }
  };

  return (
    <div
      className="moto-gallery"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="moto-stage">
        {selected === 'video' ? (
          <iframe
            className="moto-iframe"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title="Motorcycle ride footage on YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="moto-stage-trigger"
            onClick={() => selectPhoto((activePhotoIdx + 1) % photos.length)}
            aria-label={`Next motorcycle photo (${activePhotoIdx + 1} of ${photos.length})`}
          >
            {photos.map((photo, i) => {
              const isActive = i === activePhotoIdx;
              const isPrev = i === prevPhoto && prevPhoto !== activePhotoIdx;
              return (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className={`moto-slide ${isActive ? 'is-active' : ''} ${isPrev ? 'is-prev' : ''}`}
                  style={{ objectPosition: photo.objectPosition }}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  decoding="async"
                />
              );
            })}
          </button>
        )}
      </div>

      <div className="moto-strip" role="group" aria-label="Choose motorcycle photo or ride video">
        {photos.map((photo, i) => {
          const active = selected === i;
          return (
            <button
              key={photo.src}
              type="button"
              className={`moto-thumb ${active ? 'is-active' : ''}`}
              onClick={() => selectPhoto(i)}
              aria-label={`View motorcycle photo ${i + 1}`}
              aria-pressed={active}
            >
              <img
                src={photo.src}
                alt=""
                aria-hidden="true"
                className="moto-thumb-img"
                style={{ objectPosition: photo.objectPosition }}
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}

        <button
          type="button"
          className={`moto-thumb moto-thumb-video ${selected === 'video' ? 'is-active' : ''}`}
          onClick={() => setSelected('video')}
          aria-label="Play ride footage video"
          aria-pressed={selected === 'video'}
        >
          <img
            src={videoThumb}
            alt=""
            aria-hidden="true"
            className="moto-thumb-img"
            loading="lazy"
            decoding="async"
          />
          <span className="moto-play-badge" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M5.5 3.6L12.5 8L5.5 12.4V3.6Z" fill="currentColor" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
