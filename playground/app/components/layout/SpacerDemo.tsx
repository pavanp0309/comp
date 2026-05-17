import { HStack, Spacer, VStack } from '@d4ai/x1compoenents/layout';
import { Layout } from 'lucide-react';
import type React from 'react';
import { Section } from '../shared';

const Box = ({
  children,
  className = 'bg-blue-600',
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

export function SpacerDemo() {
  const sizes = [1, 2, 4, 8, 12, 16] as const;

  return (
    <div className="space-y-12">
      <Section
        title="Flexible Spacing (The 'Spring' Pattern)"
        description="When no 'size' is provided, Spacer acts as flex-1. It grows to fill all available space, pushing siblings to the edges."
      >
        <div className="space-y-4">
          <div className="text-xs font-mono text-slate-500 flex items-center gap-2">
            <Layout className="w-3 h-3" /> Navigation Layout Example
          </div>
          <HStack
            align="center"
            className="p-4 bg-slate-900 rounded-xl border border-slate-800 shadow-lg"
          >
            <div className="text-white font-bold tracking-tighter text-xl mr-4">Demo Brand</div>
            <HStack gap={4} className="text-slate-400 text-sm">
              <span>Products</span>
              <span>Solutions</span>
            </HStack>

            {/* This pushes everything after it to the far right */}
            <Spacer />

            <HStack gap={3}>
              <button type="button" className="text-white text-sm font-medium px-4 py-2">
                Log in
              </button>
              <Box className="bg-white !text-black hover:bg-slate-200 cursor-pointer">Sign up</Box>
            </HStack>
          </HStack>
        </div>
      </Section>

      <Section
        title="Fixed Horizontal Gaps"
        description="Use 'size' and 'axis' to create precise horizontal whitespace without relying on parent 'gap' props."
      >
        <div className="p-6 border rounded-xl bg-slate-50">
          <HStack align="center">
            <Box>Start</Box>
            <Spacer size={4} axis="horizontal" />
            <div className="h-8 w-px bg-slate-300" />
            <Spacer size={12} axis="horizontal" />
            <Box className="bg-purple-600">Gap of 12</Box>
            <Spacer size={4} axis="horizontal" />
            <Box className="bg-pink-600">Gap of 4</Box>
          </HStack>
        </div>
      </Section>

      <Section
        title="Fixed Vertical Gaps"
        description="Ideal for separating sections or blocks within a VStack when 'gap' is inconsistent."
      >
        <VStack className="p-6 border rounded-xl bg-white max-w-sm">
          <div className="font-bold text-lg">Account Settings</div>
          <p className="text-sm text-slate-500">Manage your profile and preferences.</p>

          <Spacer size={8} axis="vertical" />

          <Box className="bg-slate-100 !text-slate-900 border shadow-none">Profile Details</Box>
          <Spacer size={2} axis="vertical" />
          <Box className="bg-slate-100 !text-slate-900 border shadow-none">Security</Box>

          <Spacer size={12} axis="vertical" />

          <Box className="bg-red-50 !text-red-600 border-red-100 shadow-none">Delete Account</Box>
        </VStack>
      </Section>

      <Section
        title="Size Scale Reference"
        description="A visual look at how different size tokens affect the layout."
      >
        <VStack gap={4} className="p-6 bg-slate-50 border rounded-xl">
          {sizes.map((size) => (
            <HStack key={`spacer-ref-${size}`} align="center">
              <div className="w-16 text-xs font-mono text-slate-400">size={size}</div>
              <div className="flex items-center">
                <div className="w-3 h-8 bg-blue-400 rounded-l-sm" />
                <div className="bg-blue-100/50 border-y border-blue-200">
                  <Spacer size={size} axis="horizontal" />
                </div>
                <div className="w-3 h-8 bg-blue-400 rounded-r-sm" />
              </div>
            </HStack>
          ))}
        </VStack>
      </Section>
    </div>
  );
}
