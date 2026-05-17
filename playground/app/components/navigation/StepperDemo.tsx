import { type StepConfig, Stepper, useStepperContext } from '@d4ai/x1compoenents/navigation';
import { AlertCircle, CheckCircle2, CreditCard, PauseCircle, User } from 'lucide-react';
import { Section } from '../shared';

// --- Types ---
interface StepperFormData {
  username?: string;
  plan?: 'free' | 'pro';
  cardNumber?: string;
}

// --- Isolated Step Components ---

function AccountStep() {
  const { data, setStepData, statusMap } = useStepperContext<StepperFormData>();
  const hasError = statusMap.account === 'error';

  return (
    <div className="max-w-md space-y-4 font-normal">
      <div className="flex items-center gap-2 text-indigo-600 mb-4 text-sm">
        <User className="w-4 h-4" /> Account Details
      </div>
      <input
        className={`w-full p-4 border rounded-2xl outline-none transition-all ${
          hasError ? 'border-red-400 bg-red-50' : 'border-slate-200 focus:border-indigo-500'
        }`}
        placeholder="Enter Username"
        value={data.username || ''}
        onChange={(e) => setStepData('username', e.target.value)}
      />
      {hasError && (
        <div className="flex items-center gap-2 text-red-600 text-xs px-2">
          <AlertCircle className="w-3 h-3" /> Username is required.
        </div>
      )}
    </div>
  );
}

function PlanSelector() {
  const { data, setStepData } = useStepperContext<StepperFormData>();
  const currentPlan = data.plan || 'free';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-normal">
      {(['free', 'pro'] as const).map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => setStepData('plan', p)}
          className={`p-6 border rounded-2xl text-left transition-all flex justify-between items-center ${
            currentPlan === p ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100'
          }`}
        >
          <div>
            <div className="text-lg uppercase tracking-tight text-slate-700">{p} Plan</div>
            <div className="text-sm text-slate-500">
              {p === 'free' ? 'Standard Access' : 'Full Capabilities'}
            </div>
          </div>
          {currentPlan === p && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
        </button>
      ))}
    </div>
  );
}

function BillingStep() {
  const { setStepData, data, statusMap } = useStepperContext<StepperFormData>();
  const hasError = statusMap.billing === 'error';

  return (
    <div className="max-w-md space-y-4 font-normal">
      <div className="flex items-center gap-2 text-indigo-600 mb-4 text-sm">
        <CreditCard className="w-4 h-4" /> Payment Info
      </div>
      <input
        className={`w-full p-4 border rounded-2xl outline-none transition-all ${
          hasError ? 'border-red-400 bg-red-50' : 'border-slate-200 focus:border-indigo-500'
        }`}
        placeholder="Card Number"
        maxLength={16}
        value={data.cardNumber || ''}
        onChange={(e) => setStepData('cardNumber', e.target.value.replace(/\D/g, ''))}
      />
    </div>
  );
}

// --- Main Demo ---

export function StepperDemo() {
  // 1. steps-config.json
  const STEPS_DEFINITION: StepConfig<StepperFormData>[] = [
    {
      id: 'account',
      label: 'Account',
      component: <AccountStep />,
      validate: (ctx) => !!ctx.data.username,
    },
    {
      id: 'plan',
      label: 'Plan Selection',
      component: <PlanSelector />,
    },
    {
      id: 'billing',
      label: 'Billing Details',
      isHidden: (ctx) => ctx.data.plan !== 'pro',
      component: <BillingStep />,
      validate: (ctx) => (ctx.data.cardNumber || '').length === 16,
      onPause: async () => await new Promise((r) => setTimeout(r, 1000)),
    },
    {
      id: 'review',
      label: 'Review',
      renderContent: (ctx) => (
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm">
            <p>
              User: <span className="font-medium">{ctx.data.username}</span>
            </p>
            <p>
              Plan: <span className="font-medium uppercase">{ctx.data.plan}</span>
            </p>
          </div>
          {ctx.isPaused && (
            <div className="flex items-center gap-3 p-4 bg-amber-50 text-amber-700 rounded-xl">
              <PauseCircle className="w-5 h-5" /> Verifying...
            </div>
          )}
        </div>
      ),
    },
  ];

  // 2. side-label-stepper.json
  const SIDE_LABEL_STEPPER_PROPS = {
    steps: STEPS_DEFINITION,
    labelPosition: 'beside' as const,
    initialData: { plan: 'free' as const },
    headerClassName: 'p-8 bg-slate-50/50 border-b border-slate-100',
    contentClassName: 'p-12 min-h-[400px]',
    onSubmit: async (data: StepperFormData) => {
      await new Promise((r) => setTimeout(r, 2000));
      console.log('Final Data:', data);
    },
    successComponent: (data: StepperFormData) => (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
        <h2 className="text-3xl font-light">Success!</h2>
        <p className="text-slate-500 mt-2 font-normal">Welcome, {data.username}.</p>
      </div>
    ),
  };

  // 3. bottom-label-stepper.json
  const BOTTOM_LABEL_STEPPER_PROPS = {
    steps: STEPS_DEFINITION,
    labelPosition: 'below' as const,
    headerClassName: 'p-10 border-b border-slate-100 bg-white',
    contentClassName: 'p-10 min-h-[300px]',
    nextText: 'Next Step',
    backText: 'Previous',
  };

  return (
    <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col gap-12">
      <Section title="Side Label Variant" description="Logic and props fully spread from config.">
        <div className="max-w-5xl mx-auto border border-slate-100 rounded-[2rem] overflow-hidden bg-card">
          <Stepper {...SIDE_LABEL_STEPPER_PROPS} />
        </div>
      </Section>

      <hr className="border-slate-100" />

      <Section title="Bottom Label Variant" description="Symmetrical layout configuration.">
        <div className="max-w-4xl mx-auto border border-slate-100 rounded-[2rem] overflow-hidden bg-card">
          <Stepper {...BOTTOM_LABEL_STEPPER_PROPS} />
        </div>
      </Section>
    </div>
  );
}
