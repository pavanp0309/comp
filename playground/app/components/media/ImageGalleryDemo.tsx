import { HStack } from '@d4ai/x1compoenents/layout';
import { ImageGallery } from '@d4ai/x1compoenents/media';
import { Images } from 'lucide-react';
import { Section } from '../shared';

export function ImageGalleryDemo() {
  // photography-gallery.json
  const PHOTO_GALLERY_CONFIG = {
    images: [
      { id: 'img-1', url: 'https://picsum.photos/id/1018/800/600', title: 'Nature 1' },
      { id: 'img-2', url: 'https://picsum.photos/id/1015/800/600', title: 'Nature 2' },
      { id: 'img-3', url: 'https://picsum.photos/id/1019/800/600', title: 'Nature 3' },
    ],
    perPage: 1,
    showProgress: true,
    showNumbers: true,
    imageFit: 'cover' as const,
    progressColor: '#6366f1',
  };

  return (
    <Section
      title="Image Gallery"
      description="Pagination and progress logic controlled by data-driven props."
    >
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between mb-4 px-2">
          <HStack gap={2} align="center">
            <Images className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-semibold">Latest Photography</span>
          </HStack>
          <span className="text-xs text-slate-400">{PHOTO_GALLERY_CONFIG.images.length} Items</span>
        </div>

        <ImageGallery {...PHOTO_GALLERY_CONFIG} />
      </div>
    </Section>
  );
}
