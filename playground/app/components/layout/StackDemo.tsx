import { HStack, Stack, VStack } from '@d4ai/x1compoenents/layout';
import { Monitor, Smartphone } from 'lucide-react';
import type React from 'react';
import { Section } from '../shared';

const Box = ({
  children,
  className = 'bg-blue-500',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`${className} text-white px-4 py-2 rounded shadow-sm text-sm font-medium min-w-[80px] text-center`}
  >
    {children}
  </div>
);

export function StackDemo() {
  return (
    <div className="space-y-12">
      <Section
        title="Vertical Stacking (VStack)"
        description="Always stacks items vertically with consistent spacing. Ideal for forms or content blocks."
      >
        <VStack gap={3} className="p-4 rounded-xl bg-slate-50">
          <Box className="bg-indigo-500">Item 1</Box>
          <Box className="bg-purple-500">Item 2</Box>
          <Box className="bg-pink-500">Item 3</Box>
        </VStack>
      </Section>

      <Section
        title="Horizontal Stacking (HStack)"
        description="Always stacks items horizontally. Use 'align' and 'justify' for positioning."
      >
        <HStack gap={4} align="center" justify="between" className="p-4  rounded-xl shadow-md">
          <HStack gap={3} align="center">
            <Box className="bg-indigo-500">Item 1</Box>
            <Box className="bg-purple-500">Item 2</Box>
            <Box className="bg-pink-500">Item 3</Box>
          </HStack>

          <HStack gap={2}>
            <Box className="bg-slate-700 hover:bg-slate-600 transition-colors cursor-pointer">
              View
            </Box>
            <Box className="bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer">
              Edit
            </Box>
          </HStack>
        </HStack>
      </Section>

      <Section
        title="Responsive Direction"
        description="Resizes from Vertical (mobile) to Horizontal (desktop)."
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <Smartphone className="w-3 h-3" /> base: 'vertical' | <Monitor className="w-3 h-3" />{' '}
            md: 'horizontal'
          </div>
          <Stack
            direction={{ base: 'vertical', md: 'horizontal' }}
            gap={4}
            className="p-4 border-2 border-dashed border-slate-200 rounded-xl"
          >
            <Box className="flex-1 bg-cyan-600">Adaptive A</Box>
            <Box className="flex-1 bg-emerald-600">Adaptive B</Box>
            <Box className="flex-1 bg-amber-600">Adaptive C</Box>
          </Stack>
        </div>
      </Section>

      <Section
        title="Wrapping Tags"
        description="Using 'wrap' on an HStack to handle overflow gracefully in badge or tag clouds."
      >
        <HStack wrap gap={2} className="p-4 rounded-xl">
          {[
            'React',
            'TypeScript',
            'Tailwind',
            'Storybook',
            'Vite',
            'Lucide',
            'Radix',
            'Zustand',
            'Next.js',
            'Biome',
          ].map((tag, i) => (
            <Box
              key={tag}
              className={
                i % 2 === 0 ? 'bg-success shadow-none' : 'bg-error text-slate-700 shadow-none'
              }
            >
              {tag}
            </Box>
          ))}
        </HStack>
      </Section>
    </div>
  );
}
