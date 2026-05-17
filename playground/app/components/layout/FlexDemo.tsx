import { Flex } from '@d4ai/x1compoenents/layout';
import { Layout } from 'lucide-react';
import { Section } from '../shared';

const Box = ({
  children,
  className = 'bg-blue-500',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`${className} text-white px-4 py-2 rounded shadow-sm text-sm font-medium min-w-[60px] text-center`}
  >
    {children}
  </div>
);

export function FlexDemo() {
  return (
    <div className="space-y-10">
      <Section
        title="Wrapping & Independent Gaps"
        description="Control horizontal (colGap) and vertical (rowGap) spacing separately when items wrap."
      >
        <Flex wrap="wrap" colGap={8} rowGap={3}>
          {Array.from({ length: 10 }).map((_, i) => (
            <Box
              key={`grid-item-${i + 1}`}
              className={i % 2 === 0 ? 'bg-green-500' : 'bg-cyan-600'}
            >
              Tag {i + 1}
            </Box>
          ))}
        </Flex>
      </Section>
      <Section
        title="Basic Alignment & Gaps"
        description="Using 'justify' and 'align' to position items with consistent spacing."
      >
        <Flex
          justify="between"
          align="center"
          gap={4}
          className="bg-indigo-500/20 p-4 rounded-lg border-black shadow-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo flex items-center justify-center text-white">
              <Layout className="w-4 h-4" color="#000" />
            </div>
            <span className="font-bold text-slate-800">Flex Content</span>
          </div>

          <Flex gap={2}>
            <Box className="bg-cyan-600">Cancel</Box>
            <Box className="bg-green-500">Save Changes</Box>
          </Flex>
        </Flex>
      </Section>

      <Section
        title="Flex Fill (flex='1')"
        description="Make the flex container or its children grow to fill available space."
      >
        <div className="flex gap-4 p-4 rounded-xl h-24">
          <div className="w-16 bg-black/10 rounded flex items-center justify-center text-black text-xs">
            Fixed
          </div>
          <Flex
            flex="1"
            align="center"
            justify="center"
            className="bg-indigo-500/20 border border-indigo-500/30 rounded text-black italic text-sm"
          >
            flex="1" (Growing Container)
          </Flex>
        </div>
      </Section>
    </div>
  );
}
