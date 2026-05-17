import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import {
  UNSTABLE_ToastRegion as AraiaToastRegion,
  UNSTABLE_ToastContent as AriaToastContent,
  Button,
  Text,
  UNSTABLE_Toast as Toast,
  type ToastProps,
  UNSTABLE_ToastQueue as ToastQueue,
} from 'react-aria-components';
import { flushSync } from 'react-dom';

type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastContent {
  title: string;
  description?: string;
  showProgress?: boolean;
  type?: ToastType;
  showIcon?: boolean;
}

const icons = {
  success: <CheckCircle2 size={24} className="text-success-600" />,
  error: <AlertCircle size={24} className="text-error-600" />,
  info: <Info size={24} className="text-info-600" />,
  warning: <AlertTriangle size={24} className="text-warning-600" />,
};

export const queue = new ToastQueue<ToastContent>({
  maxVisibleToasts: 5,
  wrapUpdate(fn) {
    if ('startViewTransition' in document) {
      document.startViewTransition(() => flushSync(fn));
    } else {
      fn();
    }
  },
});

export function ToastRegion({
  position = 'top-right',
}: {
  position?: 'top-right' | 'bottom-right';
}) {
  const positionClasses = {
    'top-right': 'top-4 right-4 flex-col',
    'bottom-right': 'bottom-4 right-4 flex-col',
  };

  return (
    <>
      <style>{`
        @keyframes toast-timeout { from { width: 100%; } to { width: 0%; } }
        @keyframes toast-in-top { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-out { to { opacity: 0; transform: scale(0.95); } }
        ::view-transition-group(toast-*) { animation-duration: 0.4s; animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
        ::view-transition-new(toast-*) { animation-name: toast-in-top; mix-blend-mode: normal; }
        ::view-transition-old(toast-*) { animation-name: fade-out; }
      `}</style>

      <AraiaToastRegion
        queue={queue}
        className={`fixed z-50 flex gap-3 outline-none transition-all ${positionClasses[position]}`}
      >
        {({ toast }) => {
          const hasIcon = toast.content.showIcon && toast.content.type;

          return (
            <ToasterArea
              toast={toast}
              style={{ viewTransitionName: toast.key } as React.CSSProperties}
            >
              <div className="flex items-start">
                {hasIcon && (
                  <div className="shrink-0 mt-0.5 mr-3">{icons[toast.content.type ?? 'info']}</div>
                )}
                <AriaToastContent className={`flex flex-col gap-1 pr-6 ${hasIcon ? '' : 'pl-1'}`}>
                  <Text slot="title" className="text-sm font-semibold text-default">
                    {toast.content.title}
                  </Text>
                  {toast.content.description && (
                    <Text slot="description" className="text-xs text-subtle leading-relaxed">
                      {toast.content.description}
                    </Text>
                  )}
                </AriaToastContent>
              </div>

              <Button
                slot="close"
                onPress={() => queue.close(toast.key)}
                className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-md text-dim hover:bg-dim-100 transition-colors"
              >
                <X size={18} />
              </Button>

              {toast.content.showProgress && toast.timeout && (
                <div
                  className={`absolute bottom-0 left-0 h-1 transition-all ease-linear group-hover:[animation-play-state:paused]
                    ${toast.content.type === 'success' ? 'bg-success-500' : ''}
                    ${toast.content.type === 'error' ? 'bg-error-500' : ''}
                    ${toast.content.type === 'warning' ? 'bg-warning-500' : ''}
                    ${!toast.content.type || toast.content.type === 'info' ? 'bg-info-500' : ''}
                  `}
                  style={{ animation: `toast-timeout ${toast.timeout}ms forwards` }}
                />
              )}
            </ToasterArea>
          );
        }}
      </AraiaToastRegion>
    </>
  );
}

export function ToasterArea(props: ToastProps<ToastContent>) {
  const type = props.toast.content.type || 'info';

  const variants = {
    success: 'border-success-100 bg-[#f6f7fb]',
    error: 'border-error-100 bg-[#f6f7fb]',
    warning: 'border-warning-100 bg-[#f6f7fb]',
    info: 'border-info-100 bg-[#f6f7fb]',
  };

  return (
    <Toast
      {...props}
      className={`group relative flex w-85 flex-col overflow-hidden rounded-xl border p-4 shadow-lg outline-none transition-all ${variants[type]}`}
    />
  );
}
