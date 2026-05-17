import { Splide, SplideSlide, SplideTrack } from '@splidejs/react-splide';
import type { Splide as SplideInstance } from '@splidejs/splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button, GridList, GridListItem, Heading, type Selection } from 'react-aria-components';
import { injectStyle } from '../../../utils/dom';
import splideCSS from '../vendor-splide.css?inline';

export interface GalleryImage {
  id: string | number;
  url: string;
  alt?: string;
  title?: string;
}

export interface ImageGalleryProps {
  images: GalleryImage[];
  isLoading?: boolean;
  perPage?: number;
  gap?: string;
  title?: string;
  padding?: string | { left: string; right: string };
  className?: string;
  imageFit?: 'contain' | 'cover';
  showNumbers?: boolean;
  showProgress?: boolean;
  progressColor?: string;
  autoScroll?: boolean;
  scrollSpeed?: number;
}

const SplideComponent = Splide as React.ComponentType<Record<string, unknown>>;

export function ImageGallery({
  images,
  isLoading,
  perPage = 1,
  gap = '1rem',
  padding = '0',
  imageFit = 'contain',
  showNumbers = false,
  showProgress = false,
  progressColor,
  autoScroll = false,
  scrollSpeed = 1,
  title,
  className = '',
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const mainRef = useRef<{ go: (index: number | string) => void; splide: SplideInstance } | null>(
    null
  );

  useEffect(() => {
    injectStyle('__splidejs_css__', splideCSS);
  }, []);

  const shouldLoop = autoScroll || (padding && padding !== '0') || perPage > 1;
  const splideType = shouldLoop ? 'loop' : 'slide';
  const splideFocus = shouldLoop ? 'center' : 0;

  const updateProgress = (splide: SplideInstance) => {
    if (!splide?.Components) return;

    const totalSlides = images.length;
    const currentIndex = splide.Components.Controller.getIndex();
    const normalizedIndex = ((currentIndex % totalSlides) + totalSlides) % totalSlides;

    setActiveIndex(normalizedIndex);
    const scrollRate = normalizedIndex / (totalSlides - 1);
    setProgress(scrollRate * 100);
  };

  const splideEvents = {
    onMounted: (splide: SplideInstance) => updateProgress(splide),
    onScroll: (splide: SplideInstance) => updateProgress(splide),
    onMove: (splide: SplideInstance) => updateProgress(splide),
    onActive: (splide: SplideInstance) => updateProgress(splide),
  };

  const handleSelectionChange = (keys: Selection) => {
    const selection = keys as Set<string | number>;
    const selectedId = Array.from(selection)[0];
    if (selectedId !== undefined) {
      const index = images.findIndex((img) => img.id.toString() === selectedId.toString());
      if (index !== -1 && mainRef.current) mainRef.current.go(index);
    }
  };

  if (isLoading) return <div className="animate-pulse bg-border h-[400px] rounded-xl" />;
  if (!images || images.length === 0) return <div className="p-12 text-center">No images</div>;

  return (
    <div className={`space-y-4 w-full ${className}`}>
      {title && <Heading className="text-xl font-semibold text-default">{title}</Heading>}

      <div className="relative group">
        <SplideComponent
          ref={mainRef}
          hasTrack={false}
          extensions={{ AutoScroll }}
          options={{
            type: splideType,
            focus: splideFocus,
            perPage,
            gap,
            padding,
            drag: 'free',
            snap: true,
            pagination: false,
            arrows: false,
            autoScroll: autoScroll
              ? {
                  speed: scrollSpeed,
                  pauseOnHover: true,
                  pauseOnFocus: false,
                }
              : false,
            breakpoints: {
              767: { perPage: 1, padding: autoScroll ? '0' : '2rem' },
            },
          }}
          {...splideEvents}
        >
          <SplideTrack className="rounded-xl shadow-sm border border-muted overflow-hidden bg-card">
            {images.map((img) => (
              <SplideSlide key={img.id}>
                <div className="flex items-center justify-center w-full h-[300px] md:h-[450px] bg-card overflow-hidden">
                  <img
                    src={img.url}
                    alt={img.alt || img.title}
                    className={`w-full h-full ${
                      imageFit === 'cover' ? 'object-cover' : 'object-contain'
                    }`}
                  />
                </div>
              </SplideSlide>
            ))}
          </SplideTrack>

          {showProgress && (
            <div className="absolute bottom-0 left-0 w-full h-1 bg-accent overflow-hidden z-10">
              <div
                className="h-full transition-all duration-300 ease-out"
                style={{
                  width: `${progress}%`,
                  backgroundColor: progressColor || '#4ade80',
                }}
              />
            </div>
          )}

          <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none group-hover:opacity-100 transition-opacity">
            <Button
              onPress={() => mainRef.current?.go('<')}
              className="p-2.5 bg-card backdrop-blur rounded-full shadow-md pointer-events-auto hover:bg-card transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-soft" />
            </Button>
            <Button
              onPress={() => mainRef.current?.go('>')}
              className="p-2.5 bg-card backdrop-blur rounded-full shadow-md pointer-events-auto hover:bg-card transition-all"
            >
              <ChevronRight className="w-5 h-5 text-soft" />
            </Button>
          </div>
        </SplideComponent>
      </div>

      {showNumbers ? (
        <div className="flex flex-wrap justify-center gap-2 py-2">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.id}
              onClick={() => mainRef.current?.go(index)}
              className={`w-10 h-10 rounded-full text-xs font-bold transition-all ${
                activeIndex === index
                  ? 'bg-default text-card scale-110 shadow-sm'
                  : 'bg-muted text-subtle hover:bg-border'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      ) : (
        perPage === 1 && (
          <GridList
            aria-label="Gallery thumbnails"
            items={images}
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={
              images[activeIndex] ? new Set([images[activeIndex].id.toString()]) : new Set([])
            }
            onSelectionChange={handleSelectionChange}
            className="flex gap-3 overflow-x-auto py-2 no-scrollbar justify-center"
          >
            {(item) => (
              <GridListItem
                id={item.id.toString()}
                className="flex-shrink-0 w-20 aspect-video rounded-lg overflow-hidden cursor-pointer outline-none border-2 border-transparent data-[selected]:border-info-600 transition-all"
              >
                <img src={item.url} alt="" className="w-full h-full object-cover" />
              </GridListItem>
            )}
          </GridList>
        )
      )}
    </div>
  );
}
