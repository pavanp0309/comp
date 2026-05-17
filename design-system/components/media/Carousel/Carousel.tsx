import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Button, ListBox, ListBoxItem } from 'react-aria-components';

interface ImageItem {
  id: string | number;
  url: string;
  alt: string;
  title?: string;
  description?: string;
}

export interface CarouselProps {
  images: ImageItem[];
  autoPlay?: boolean;
  interval?: number;
  contentPosition?: 'left' | 'center';
  titleColor?: string;
  descriptionColor?: string;
  showShadow?: boolean;
}

export function Carousel({
  images,
  autoPlay = false,
  interval = 5000,
  contentPosition = 'left',
  titleColor = 'text-card',
  descriptionColor = 'text-input',
  showShadow = true,
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
  };

  const shadowClass = showShadow ? 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : '';

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!autoPlay || isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, interval, nextSlide]);

  return (
    <section
      aria-label="Image Gallery Carousel"
      aria-roledescription="carousel"
      className="relative group w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden rounded-xl shadow-lg bg-default-100">
        <ListBox
          aria-label="Image Gallery"
          orientation="horizontal"
          style={
            {
              transform: `translateX(-${currentIndex * 100}%)`,
              display: 'flex',
              transition: 'transform 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            } as React.CSSProperties
          }
          className="outline-none"
        >
          {images.map((img) => (
            <ListBoxItem
              key={img.id}
              textValue={img.alt}
              className="relative shrink-0 w-full outline-none select-none"
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full aspect-video object-cover pointer-events-none"
              />

              {(img.title || img.description) && (
                <div
                  className={`
                  absolute inset-x-0 bottom-0
                  p-6 pt-16 text-card flex flex-col justify-end
                  ${alignmentClasses[contentPosition]}
                `}
                >
                  {img.title && (
                    <h3
                      className={`
                      text-base md:text-lg font-semibold mb-1 
                      ${titleColor} ${shadowClass}
                    `}
                    >
                      {img.title}
                    </h3>
                  )}
                  {img.description && (
                    <p
                      className={`
                      text-xs md:text-sm max-w-[90%] md:max-w-[75%] leading-snug 
                      ${descriptionColor} ${shadowClass}
                    `}
                    >
                      {img.description}
                    </p>
                  )}
                </div>
              )}
            </ListBoxItem>
          ))}
        </ListBox>
      </div>

      <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
        <Button
          onPress={prevSlide}
          aria-label="Previous slide"
          className="pointer-events-auto p-1.5 bg-default hover:bg-accent text-card hover:text-default backdrop-blur-sm rounded-full transition-all outline-none"
        >
          <ChevronLeft size={20} />
        </Button>

        <Button
          onPress={nextSlide}
          aria-label="Next slide"
          className="pointer-events-auto p-1.5 bg-default hover:bg-accent text-card hover:text-default backdrop-blur-sm rounded-full transition-all outline-none"
        >
          <ChevronRight size={20} />
        </Button>
      </div>

      <div className="flex justify-center items-center gap-1.5 mt-3">
        {images.map((img, index) => (
          <button
            key={img.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goToSlide(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? 'w-6 bg-info-600'
                : 'w-1.5 bg-default-300 hover:bg-default-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
