import { queue, ToastRegion } from '@d4ai/x1compoenents/feedback-status';
import { AlertCircle, AlertTriangle, CheckCircle, Info, Send, Trash2 } from 'lucide-react';
import { useEffect } from 'react';
import { Button } from 'react-aria-components';
import { Section } from '../shared';

export function ToasterDemo() {
  useEffect(() => {
    return () => queue.clear();
  }, []);

  // --- Individual Button & Toast Configurations ---

  const SUCCESS_TOAST_CONFIG = {
    label: 'Success',
    icon: <CheckCircle size={18} />,
    className:
      'flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-success-600 text-white font-medium hover:bg-success-700 transition-all active:scale-95 shadow-sm',
    onPress: () =>
      queue.add(
        {
          type: 'success',
          title: 'Action Successful',
          description: 'Your changes have been saved to the cloud.',
          showProgress: true,
          showIcon: true,
        },
        { timeout: 5000 }
      ),
  };

  const ERROR_TOAST_CONFIG = {
    label: 'Error',
    icon: <AlertCircle size={18} />,
    className:
      'flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-error-600 text-white font-medium hover:bg-error-700 transition-all active:scale-95 shadow-sm',
    onPress: () =>
      queue.add(
        {
          type: 'error',
          title: 'System Error',
          description: 'Unable to connect to the server. Please try again.',
          showProgress: true,
          showIcon: true,
        },
        { timeout: 5000 }
      ),
  };

  const WARNING_TOAST_CONFIG = {
    label: 'Warning',
    icon: <AlertTriangle size={18} />,
    className:
      'flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-warning-500 text-white font-medium hover:bg-warning-600 transition-all active:scale-95 shadow-sm',
    onPress: () =>
      queue.add(
        {
          type: 'warning',
          title: 'Storage Warning',
          description: 'You are using 90% of your available capacity.',
          showProgress: false,
          showIcon: true,
        },
        { timeout: 5000 }
      ),
  };

  const INFO_TOAST_CONFIG = {
    label: 'Info',
    icon: <Info size={18} />,
    className:
      'flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-info-600 text-white font-medium hover:bg-info-700 transition-all active:scale-95 shadow-sm',
    onPress: () =>
      queue.add(
        {
          type: 'info',
          title: 'New Update',
          description: 'Version 2.4.0 is now available for download.',
          showProgress: true,
          showIcon: true,
        },
        { timeout: 5000 }
      ),
  };

  const PERSISTENT_TOAST_CONFIG = {
    label: 'Persistent Toast',
    icon: <Send size={14} />,
    className:
      'flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all active:scale-95 shadow-sm',
    onPress: () =>
      queue.add(
        {
          type: 'info',
          title: 'Sticky Notification',
          description: 'This will stay until you manually close it.',
          showIcon: true,
        },
        { timeout: undefined }
      ),
  };

  const CLEAR_ALL_CONFIG = {
    label: 'Clear All',
    icon: <Trash2 size={14} />,
    className:
      'flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-600 text-white font-medium transition-all active:scale-95 shadow-sm',
    onPress: () => queue.clear(),
  };

  return (
    <Section
      title="Toast Variants"
      description="Click the buttons below to trigger different types of non-modal feedback."
    >
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* We spread everything: label, icon, className, and onPress handler */}

        <Button {...SUCCESS_TOAST_CONFIG}>
          {SUCCESS_TOAST_CONFIG.icon} {SUCCESS_TOAST_CONFIG.label}
        </Button>

        <Button {...ERROR_TOAST_CONFIG}>
          {ERROR_TOAST_CONFIG.icon} {ERROR_TOAST_CONFIG.label}
        </Button>

        <Button {...WARNING_TOAST_CONFIG}>
          {WARNING_TOAST_CONFIG.icon} {WARNING_TOAST_CONFIG.label}
        </Button>

        <Button {...INFO_TOAST_CONFIG}>
          {INFO_TOAST_CONFIG.icon} {INFO_TOAST_CONFIG.label}
        </Button>

        <Button {...PERSISTENT_TOAST_CONFIG}>
          {PERSISTENT_TOAST_CONFIG.icon} {PERSISTENT_TOAST_CONFIG.label}
        </Button>

        <Button {...CLEAR_ALL_CONFIG}>
          {CLEAR_ALL_CONFIG.icon} {CLEAR_ALL_CONFIG.label}
        </Button>
      </div>

      <ToastRegion position="top-right" />
    </Section>
  );
}
