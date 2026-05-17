import { Carousel } from '@d4ai/x1compoenents/media';
import { Section } from '../shared';

export function CarouselDemo() {
  // landscape-collection.json
  const ADVENTURE_CAROUSEL_CONFIG = {
    images: [
      {
        id: 'slide-1',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200',
        title: 'Alpine Expeditions',
        description: 'Discover the hidden peaks of the northern mountain ranges.',
      },
      {
        id: 'slide-2',
        url: 'https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?auto=format&fit=crop&q=80&w=1200',
        title: 'Coastal Serenity',
        description: 'Find peace in the rhythm of the ocean waves.',
      },
    ],
    autoPlay: true,
    interval: 4000,
    contentPosition: 'center' as const,
  };

  return (
    <Section
      title="Carousel"
      description="Interactive slider with settings spread from an isolated config object."
    >
      <div className="rounded-2xl overflow-hidden border shadow-2xl">
        <Carousel {...ADVENTURE_CAROUSEL_CONFIG} />
      </div>
    </Section>
  );
}
