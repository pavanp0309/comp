import { ColorPicker } from '@d4ai/x1compoenents/sliders-pickers';
import { Palette, Zap } from 'lucide-react';
import { useState } from 'react';
import { parseColor } from 'react-aria-components';
import { Section } from '../shared';

export function ColorPickerDemo() {
  const [brandColor, setBrandColor] = useState(parseColor('#6366f1'));
  const [glassColor, setGlassColor] = useState(parseColor('rgba(99, 102, 241, 0.5)'));

  // 1. brand-color-config.json
  const BRAND_PICKER_CONFIG = {
    label: 'Default Config',
    layout: 'default' as const,
    value: brandColor,
    onChange: setBrandColor,
  };

  // 2. glass-color-config.json
  const GLASS_PICKER_CONFIG = {
    label: 'Channel Config',
    layout: 'channels' as const,
    value: glassColor,
    onChange: setGlassColor,
    swatches: ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#000000'],
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-16">
      <Section title="Color Selection" description="Selectors driven by isolated color state.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Palette className="w-4 h-4 text-indigo-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Solid Hex
              </span>
            </div>
            <ColorPicker {...BRAND_PICKER_CONFIG} />
            <div className="mt-4 flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div
                className="w-10 h-10 rounded-lg shadow-inner border border-white"
                style={{ backgroundColor: brandColor.toString('css') }}
              />
              <code className="text-sm text-slate-900 font-bold uppercase">
                {brandColor.toString('hex')}
              </code>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                RGB + Alpha
              </span>
            </div>
            <ColorPicker {...GLASS_PICKER_CONFIG} />
            <div className="text-[10px] text-slate-400 font-mono mt-2">
              Current: {glassColor.toString('rgba')}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
