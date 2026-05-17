import { Button } from '@d4ai/x1compoenents/core';
import { Dialog, DialogContent, DialogFooter, DialogSkeleton } from '@d4ai/x1compoenents/overlays';
import { CheckCircle2, Globe, Info, Shield, Sparkles, Trash2, UserPlus } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Section } from '../shared';

const StaticPanel = ({ close, title }: { close: () => void; title: string }) => (
  <>
    <DialogContent className="space-y-4">
      <div className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl">
        <Info className="w-5 h-5 text-indigo-500 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-900">{title} Information</p>
          <p className="text-sm text-slate-500 font-normal leading-relaxed">
            Standard typography and spacing. All labels are non-bold.
          </p>
        </div>
      </div>
    </DialogContent>
    <DialogFooter>
      <Button variant="ghost" onPress={close}>
        Cancel
      </Button>
      <Button onPress={close}>Save Changes</Button>
    </DialogFooter>
  </>
);

const LoadingState = () => (
  <DialogContent className="py-16 flex flex-col items-center justify-center space-y-4">
    <div className="relative flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-indigo-500/20 rounded-full" />
      <div className="absolute w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
    <p className="text-sm text-slate-500 animate-pulse font-normal">Processing request...</p>
  </DialogContent>
);

const SuccessState = ({ close }: { close: () => void }) => (
  <DialogContent className="py-10 text-center space-y-4">
    <div className="mx-auto w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
      <CheckCircle2 className="w-6 h-6" />
    </div>
    <div className="space-y-1">
      <p className="text-lg font-medium text-slate-900">Action Complete</p>
      <p className="text-sm text-slate-500 font-normal">Changes synced successfully.</p>
    </div>
    <Button className="w-full mt-4" onPress={close}>
      Dismiss
    </Button>
  </DialogContent>
);

// --- Component ---

export function DialogDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // 1. network-config.json
  const NETWORK_CONFIG = {
    size: 'md' as const,
    title: 'Global Settings',
    trigger: <Button variant="outline">Global Settings</Button>,
    children: ({ close }: { close: () => void }) => (
      <>
        <DialogContent className="text-sm text-slate-500 font-normal">
          Configure delivery edge nodes and CDN latency settings.
        </DialogContent>
        <DialogFooter>
          <Button variant="ghost" onPress={close}>
            Cancel
          </Button>
          <Button onPress={close}>Confirm</Button>
        </DialogFooter>
      </>
    ),
  };

  // 2. security-config.json
  const SECURITY_CONFIG = {
    size: 'sm' as const,
    title: 'Security Protocol',
    trigger: <Button variant="outline">Security Protocol</Button>,
    children: ({ close }: { close: () => void }) => (
      <>
        <DialogContent className="text-sm text-slate-500 font-normal">
          Enable two-factor authentication and IP whitelisting.
        </DialogContent>
        <DialogFooter>
          <Button variant="ghost" onPress={close}>
            Cancel
          </Button>
          <Button onPress={close}>Confirm</Button>
        </DialogFooter>
      </>
    ),
  };

  // 3. controlled-async-config.json
  const CONTROLLED_DIALOG_CONFIG = {
    isOpen: isOpen,
    onOpenChange: setIsOpen,
    title: isSyncing ? 'Syncing...' : 'Success',
    size: 'sm' as const,
    children: ({ close }: { close: () => void }) =>
      isSyncing ? <LoadingState /> : <SuccessState close={close} />,
  };

  // 4. destructive-config.json
  const DESTRUCTIVE_CONFIG = {
    title: 'Delete Project',
    trigger: (
      <Button variant="danger">
        <Trash2 className="w-4 h-4 mr-2" /> Destructive
      </Button>
    ),
    children: ({ close }: { close: () => void }) => (
      <>
        <DialogContent className="text-sm text-slate-600 font-normal">
          This action is irreversible.
        </DialogContent>
        <DialogFooter className="bg-red-50/30">
          <Button variant="ghost" onPress={close}>
            Cancel
          </Button>
          <Button variant="danger" onPress={close}>
            Delete
          </Button>
        </DialogFooter>
      </>
    ),
  };

  const handleAsyncTrigger = () => {
    setIsOpen(true);
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-16">
      <Section
        title="Object-Driven Rendering"
        description="Spreading entire component logic from configs."
      >
        <div className="flex flex-wrap gap-4">
          <Dialog {...NETWORK_CONFIG} />
          <Dialog {...SECURITY_CONFIG} />
        </div>
      </Section>

      <Section title="Trigger Patterns" description="Controlled logic via state spread.">
        <div className="flex flex-wrap gap-4">
          {/* Uncontrolled implementation */}
          <Dialog
            title="Account Settings"
            trigger={
              <Button variant="outline">
                <UserPlus className="w-4 h-4 mr-2" /> Uncontrolled
              </Button>
            }
          >
            {({ close }) => <StaticPanel close={close} title="Account" />}
          </Dialog>

          {/* Controlled implementation */}
          <Button variant="outline" onPress={handleAsyncTrigger}>
            <Sparkles className="w-4 h-4 mr-2" /> Controlled (Async)
          </Button>
          <Dialog {...CONTROLLED_DIALOG_CONFIG} />
        </div>
      </Section>

      <Section title="Variants & Destructive" description="Size and intent variants.">
        <div className="flex flex-wrap gap-4 items-center">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Dialog
              key={size}
              size={size}
              title={`${size.toUpperCase()} Modal`}
              trigger={
                <Button variant="destructive" className="capitalize">
                  {size}
                </Button>
              }
            >
              {({ close }) => <StaticPanel close={close} title={size} />}
            </Dialog>
          ))}
          <div className="h-6 w-px bg-slate-100 mx-2" />
          <Dialog {...DESTRUCTIVE_CONFIG} />
        </div>
      </Section>

      <Section title="Loading Skeletons" description="Placeholder configuration.">
        <div className="relative h-48 w-full border border-slate-100 rounded-2xl bg-slate-50/50 flex items-center justify-center overflow-hidden">
          <div className="w-full max-w-md scale-90 opacity-80 pointer-events-none">
            <DialogSkeleton size="md" showHeader showFooter contentLines={2} />
          </div>
        </div>
      </Section>
    </div>
  );
}
