import { Container } from '@d4ai/x1compoenents/layout';
import { Layout, Maximize } from 'lucide-react';
import { Section } from '../shared';

const sizes = ['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;

export function ContainerDemo() {
  return (
    <div className="space-y-8">
      <Section
        title="Responsive Sizes"
        description="Containers with fixed max-widths, ranging from small to extra-large."
      >
        <div className="space-y-4 bg-slate-50 p-4 rounded-lg border border-dashed border-slate-300">
          {sizes.map((size) => (
            <Container
              key={size}
              size={size}
              className="bg-white border border-blue-200 shadow-sm rounded overflow-hidden"
            >
              <div className="flex items-center gap-3 p-3 text-sm font-medium text-blue-700">
                <Layout className="w-4 h-4" />
                <span>size="{size}"</span>
              </div>
            </Container>
          ))}
        </div>
      </Section>

      <Section
        title="Fluid & Full Width"
        description="Fluid containers take up 100% of the available width regardless of the size prop."
      >
        <div className="space-y-4">
          <Container fluid px={6} py={4} className="bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center gap-3 text-green-800">
              <Maximize className="w-5 h-5" />
              <span className="font-semibold">Fluid Container</span>
              <span className="text-sm opacity-80">(100% width, ignores max-width tokens)</span>
            </div>
          </Container>
        </div>
      </Section>

      <Section
        title="Semantic Elements"
        description="Use the 'as' prop to change the underlying HTML element for SEO and accessibility."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Container
            as="main"
            size="md"
            px={4}
            py={4}
            className="bg-indigo-50 border border-indigo-100 rounded shadow-sm"
          >
            <p className="text-sm text-indigo-900">Main content area</p>
          </Container>
        </div>
      </Section>
    </div>
  );
}
