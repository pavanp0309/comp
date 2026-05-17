import { Copy, HelpCircle, Save, Settings, Share2, Trash2 } from 'lucide-react';
import { Button } from '@/components/core';
import { Tooltip } from '@/components/overlays';
import { Section } from '../shared';

export function TooltipDemo() {
  const copyToClipboard = () => {
    navigator.clipboard.writeText('TRX-99021');
  };

  // --- Individual Tooltip Configurations ---

  // settings-tooltip.json
  const SETTINGS_TOOLTIP_CONFIG = {
    content: 'Edit Project',
    placement: 'top' as const,
    element: (
      <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
        <Settings className="w-4 h-4 text-slate-600" />
      </Button>
    ),
  };

  // delete-tooltip.json
  const DELETE_TOOLTIP_CONFIG = {
    content: 'Delete permanently',
    placement: 'top' as const,
    tooltipClassName: 'bg-red-600 text-white',
    element: (
      <Button variant="ghost" size="sm" className="h-9 w-9 p-0 hover:bg-red-50 hover:text-red-600">
        <Trash2 className="w-4 h-4" />
      </Button>
    ),
  };

  // copy-logic-tooltip.json
  const COPY_TOOLTIP_CONFIG = {
    content: 'Copied!',
    shouldCloseOnPress: false,
    trigger: 'hover' as const,
    element: (
      <Button variant="secondary" size="md" onPress={copyToClipboard}>
        <Copy className="w-4 h-4 mr-2" /> Copy ID: TRX-99
      </Button>
    ),
  };

  // storage-help-tooltip.json
  const STORAGE_INFO_CONFIG = {
    placement: 'right' as const,
    tooltipClassName: 'p-3 max-w-[200px]',
    content: (
      <div className="space-y-1 text-left">
        <p className="font-bold text-white">Storage Usage</p>
        <p className="text-xs opacity-90">You have used 85% of your 10GB allocated cloud space.</p>
      </div>
    ),
    element: <HelpCircle className="w-4 h-4 text-slate-400" />,
  };

  // delay-config.json
  const DELAYED_TOOLTIP_CONFIG = {
    content: 'Reveals after 1 second',
    delay: 1000,
    element: (
      <div className="px-4 py-2 bg-slate-100 rounded text-xs text-slate-500 cursor-default">
        Intentional Delay
      </div>
    ),
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-16">
      <Section title="Icon Actions" description="Context for icon-only buttons via config spread.">
        <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-100 rounded-xl w-fit">
          <Tooltip {...SETTINGS_TOOLTIP_CONFIG} />

          <Tooltip
            content="Share URL"
            placement="top"
            element={
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <Share2 className="w-4 h-4 text-slate-600" />
              </Button>
            }
          />

          <div className="w-px h-4 bg-slate-200 mx-1" />
          <Tooltip {...DELETE_TOOLTIP_CONFIG} />
        </div>
      </Section>

      <Section title="Directional Placements" description="Testing primary axis anchors.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-4">
          {(['top', 'bottom', 'left', 'right'] as const).map((pos) => (
            <Tooltip
              key={pos}
              content={`Anchored to ${pos}`}
              placement={pos}
              element={
                <Button variant="outline" className="w-full capitalize">
                  {pos}
                </Button>
              }
            />
          ))}
        </div>
      </Section>

      <Section title="Interaction Logic" description="Comparing behavior settings.">
        <div className="flex flex-wrap gap-10 items-center">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
              Stays on Press
            </p>
            <Tooltip {...COPY_TOOLTIP_CONFIG} />
          </div>

          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
              Closes on Press
            </p>
            <Tooltip
              content="Save changes to cloud"
              shouldCloseOnPress={true}
              element={
                <Button variant="primary" size="md">
                  <Save className="w-4 h-4 mr-2" /> Save Progress
                </Button>
              }
            />
          </div>
        </div>
      </Section>

      <Section title="Inline Assistance" description="Rich content and text hints.">
        <div className="space-y-6 max-w-md">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-normal">
            Storage Limit
            <Tooltip {...STORAGE_INFO_CONFIG} />
          </div>

          <div className="p-4 border border-indigo-100 bg-indigo-50/30 rounded-lg">
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Our system uses
              <Tooltip
                content="Advanced Encryption Standard 256-bit"
                element={
                  <span className="mx-1 border-b border-dotted border-indigo-500 text-indigo-600">
                    AES-256
                  </span>
                }
              />
              security.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Accessibility & Timing" description="Timing and focus configurations.">
        <div className="flex items-center gap-6">
          <Tooltip {...DELAYED_TOOLTIP_CONFIG} />

          <Tooltip
            content="Visible on Tab Focus"
            trigger="focus"
            element={
              <button
                type="button"
                className="text-xs text-indigo-600 hover:underline outline-none focus:ring-2 focus:ring-indigo-500 rounded px-1"
              >
                Focus me with Tab
              </button>
            }
          />
        </div>
      </Section>
    </div>
  );
}
