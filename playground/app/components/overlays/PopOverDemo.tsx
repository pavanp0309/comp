import { Button } from '@d4ai/x1compoenents/core';
import { Popover } from '@d4ai/x1compoenents/overlays';
import { Bell, Mail } from 'lucide-react';
import { useRef, useState } from 'react';
import { Section } from '../shared';

export function PopoverDemo() {
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const TOP_POPOVER_CONFIG = {
    showArrow: true,
    placement: 'top' as const,
    trigger: <Button variant="outline">Top Placement</Button>,
    children: (
      <div className="p-4 text-sm text-slate-600 max-w-[200px]">
        This popover anchors to the top and includes a decorative arrow.
      </div>
    ),
  };

  const BOTTOM_START_CONFIG = {
    showArrow: true,
    placement: 'bottom start' as const,
    trigger: <Button variant="outline">Bottom Start</Button>,
    children: (
      <div className="p-4 text-sm text-slate-600">Aligned to the start of the trigger.</div>
    ),
  };

  const RIGHT_CLEAN_CONFIG = {
    placement: 'right' as const,
    trigger: <Button variant="outline">Right (No Arrow)</Button>,
    children: <div className="p-4 text-sm text-slate-600">Clean right-side placement.</div>,
  };

  const NOTIFICATIONS_POPOVER_CONFIG = {
    isOpen: isNotificationsOpen,
    onOpenChange: setNotificationsOpen,
    triggerRef: triggerRef,
    placement: 'bottom end' as const,
    className: 'w-80',
    // Trigger is empty as we use the external button via triggerRef
    trigger: <div />,
    children: (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-900">Updates</h4>
          <button type="button" className="text-[10px] text-indigo-600 font-medium hover:underline">
            Mark all read
          </button>
        </div>

        {[1, 2].map((i) => (
          <div key={i} className="flex gap-3 items-start group">
            <div className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="space-y-1">
              <p className="text-xs text-slate-700 font-normal leading-tight">
                <span className="font-medium text-slate-900">System</span> deployed new version
                2.4.0 successfully.
              </p>
              <p className="text-[10px] text-slate-400">2 mins ago</p>
            </div>
          </div>
        ))}

        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs"
          onPress={() => setNotificationsOpen(false)}
        >
          Close Panel
        </Button>
      </div>
    ),
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-16">
      <Section
        title="Placement & Arrows"
        description="Spreading directional configurations from isolated objects."
      >
        <div className="flex flex-wrap gap-4 items-center">
          <Popover {...TOP_POPOVER_CONFIG} />
          <Popover {...BOTTOM_START_CONFIG} />
          <Popover {...RIGHT_CLEAN_CONFIG} />
        </div>
      </Section>

      <Section
        title="Controlled State"
        description="Managing visibility manually using ref-anchored configurations."
      >
        <div className="flex items-center gap-4">
          <Button
            ref={triggerRef}
            variant={isNotificationsOpen ? 'primary' : 'outline'}
            onPress={() => setNotificationsOpen(!isNotificationsOpen)}
          >
            <Bell className="w-4 h-4 mr-2" />
            Notifications
            <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
              3
            </span>
          </Button>

          <Popover {...NOTIFICATIONS_POPOVER_CONFIG} />
        </div>
      </Section>
    </div>
  );
}
