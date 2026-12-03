import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ShanHaiEntity } from '../types/atlas';
import {
  getMediaSlides,
  resolveSwipeDelta,
  stepSlideIndex,
} from '../utils/mediaCarousel';
import { EntityModelViewer } from './EntityModelViewer';

interface EntityMediaCarouselProps {
  entity: ShanHaiEntity;
}

/**
 * Detail card media showcase featuring the interactive rotatable/zoomable 3D sculpture.
 * When the entity also has an existing classical silk painting, users can swipe or slide
 * smoothly between the interactive 3D Model and the Illustration plate.
 */
export function EntityMediaCarousel({ entity }: EntityMediaCarouselProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setImgFailed(false);
    setActiveSlide(0);
  }, [entity.id]);

  const slides = getMediaSlides(entity, imgFailed);
  const hasMultipleSlides = slides.length > 1;
  const safeSlide = Math.min(activeSlide, slides.length - 1);
  const currentSlide = slides[safeSlide];

  const handleStep = (delta: number) => {
    setActiveSlide((prev) => stepSlideIndex(prev, delta, slides.length, true));
  };

  const handleSwipeStart = (ev: React.PointerEvent) => {
    if (!hasMultipleSlides) return;
    swipeStartRef.current = { x: ev.clientX, y: ev.clientY };
  };

  const handleSwipeEnd = (ev: React.PointerEvent) => {
    if (!hasMultipleSlides || !swipeStartRef.current) return;
    const dx = ev.clientX - swipeStartRef.current.x;
    const dy = ev.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    const delta = resolveSwipeDelta(dx, dy, 36);
    if (delta !== 0) {
      handleStep(delta);
    }
  };

  return (
    <figure data-testid="entity-media-carousel" data-active-slide={currentSlide.kind}>
      {/* Framed 4:3 sliding viewport */}
      <div className="relative overflow-hidden border border-[#D8CEBC] bg-[#EAE2D0]">
        <div
          className="flex w-full transition-transform duration-300 ease-out will-change-transform"
          style={{ transform: `translate3d(-${safeSlide * 100}%, 0, 0)` }}
        >
          {/* Slide 0: Interactive 3D Model Viewer (drag rotates 3D model, scroll/buttons zoom) */}
          <div className="w-full shrink-0">
            <EntityModelViewer entity={entity} isActive={safeSlide === 0} />
          </div>

          {/* Slide 1 (when entity has an existing illustration): Swipeable silk painting */}
          {hasMultipleSlides && entity.illustrationPath && (
            <div
              className="w-full shrink-0 cursor-grab active:cursor-grabbing select-none"
              style={{ touchAction: 'pan-y' }}
              onPointerDown={handleSwipeStart}
              onPointerUp={handleSwipeEnd}
              onPointerCancel={() => {
                swipeStartRef.current = null;
              }}
              data-testid="media-illustration-slide"
            >
              <img
                src={entity.illustrationPath}
                alt={`${entity.nameEn} (${entity.nameZh}) classical silk painting`}
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => {
                  setImgFailed(true);
                  setActiveSlide(0);
                }}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Left / Right slide arrows when both 3D Model and Illustration exist */}
        {hasMultipleSlides && (
          <>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous slide"
              data-testid="media-prev-slide"
              className="absolute top-1/2 left-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded border border-[#D4C9B4] bg-[#F7F3EA]/95 text-[#3A342C] shadow-sm transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next slide"
              data-testid="media-next-slide"
              className="absolute top-1/2 right-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded border border-[#D4C9B4] bg-[#F7F3EA]/95 text-[#3A342C] shadow-sm transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Caption & slide switcher bar (also supports horizontal swipe to toggle slides) */}
      <div
        className="mt-2.5 flex flex-wrap items-center justify-between gap-2"
        onPointerDown={handleSwipeStart}
        onPointerUp={handleSwipeEnd}
        onPointerCancel={() => {
          swipeStartRef.current = null;
        }}
      >
        <figcaption className="min-w-0 flex-1 font-display text-xs italic text-[#6A6154]">
          {currentSlide.caption}
        </figcaption>

        {hasMultipleSlides && (
          <div
            className="flex shrink-0 items-center gap-0.5 rounded-md bg-[#EAE2D0] p-0.5"
            role="tablist"
            aria-label="Detail card media views"
          >
            {slides.map((slide, idx) => {
              const selected = idx === safeSlide;
              return (
                <button
                  key={slide.kind}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`media-tab-${slide.kind}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A62B22] ${
                    selected
                      ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                      : 'text-[#5A5247] hover:text-[#1A1815]'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </figure>
  );
}
