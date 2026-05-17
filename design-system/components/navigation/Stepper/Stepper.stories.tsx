import type { Meta, StoryObj } from '@storybook/react-vite';
import type React from 'react';
import type { StepConfig, StepperContext } from './index';
import { Stepper, useStepperContext } from './index';

const meta: Meta<typeof Stepper> = {
  title: 'Navigation/Stepper',
  component: Stepper,
  args: {
    steps: [
      {
        id: '1',
        label: 'Step One',
        component: <div className="p-10 border rounded bg-default-50">Content 1</div>,
      },
      {
        id: '2',
        label: 'Step Two',
        component: <div className="p-10 border rounded bg-default-50">Content 2</div>,
      },
      {
        id: '3',
        label: 'Step Three',
        component: <div className="p-10 border rounded bg-default-50">Content 3</div>,
      },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

const StepperErrorDisplay = ({ err }: { err: string }) => {
  const { goTo } = useStepperContext<StepperContext>();
  const isProfileError = err.includes('PROFILE_ISSUE');

  return (
    <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 flex items-center justify-between gap-4">
      <p className="text-sm font-medium">{err}</p>
      {isProfileError && (
        <button
          type="button"
          onClick={() => goTo(1)}
          className="px-4 py-2 bg-red-600 text-card text-xs font-bold rounded-lg hover:bg-red-700 transition-all"
        >
          Fix Profile
        </button>
      )}
    </div>
  );
};

export const Overview: Story = {
  args: {},
  parameters: {
    docs: {
      source: {
        code: `import { Stepper, type StepConfig } from '@d4ai/x1compoenents/navigation';

const steps: StepConfig[] = [
  {
    id: 'details',
    label: 'Details',
    component: <div className="p-10 border rounded">Step 1 Content</div>,
  },
  {
    id: 'review',
    label: 'Review',
    component: <div className="p-10 border rounded">Step 2 Content</div>,
  },
  {
    id: 'confirm',
    label: 'Confirm',
    component: <div className="p-10 border rounded">Step 3 Content</div>,
  },
];

export function StepperExample() {
  return (
    <Stepper
      steps={steps}
      onSubmit={async (data) => {
        console.log('Submitted:', data);
      }}
    />
  );
}`,
      },
    },
  },
};

export const LabelBeside: Story = {
  args: {
    labelPosition: 'beside',
  },
};

export const ButtonAlignment: Story = {
  render: (args) => (
    <div className="space-y-10">
      <div>
        <h3 className="mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider">
          buttonLayout: "start"
        </h3>
        <Stepper {...args} buttonLayout="start" className="border rounded-xl shadow-sm" />
      </div>
      <div>
        <h3 className="mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider">
          buttonLayout: "between"
        </h3>
        <Stepper {...args} buttonLayout="between" className="border rounded-xl shadow-sm" />
      </div>
      <div>
        <h3 className="mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider">
          buttonLayout: "end"
        </h3>
        <Stepper {...args} buttonLayout="end" className="border rounded-xl shadow-sm" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Stepper, type StepConfig } from '@d4ai/x1compoenents/navigation';

const steps: StepConfig[] = [
  { id: 'details', label: 'Details', component: <div>Details</div> },
  { id: 'review', label: 'Review', component: <div>Review</div> },
  { id: 'confirm', label: 'Confirm', component: <div>Confirm</div> },
];

export function StepperButtonAlignmentExample() {
  return <Stepper steps={steps} buttonLayout="between" />;
}`,
      },
    },
  },
};

export const CustomButtonText: Story = {
  args: {
    nextText: 'Proceed',
    backText: 'Go Previous',
    finishText: 'Complete Setup',
  },
};

export const StartingStep: Story = {
  args: {
    startingStepIndex: 1,
  },
};

export const Styled: Story = {
  args: {
    className: 'border-2 border-info-500 rounded-2xl overflow-hidden',
    headerClassName: 'bg-info-50 p-6',
    contentClassName: 'p-20 bg-card italic',
    actionsClassName: 'bg-info-50 p-6',
  },
};

interface AccountType {
  username?: string;
  password?: string;
}

function AccountForm() {
  const { data, setStepData, statusMap } = useStepperContext<StepperContext>();
  const accountData: AccountType = data.account || { username: '', password: '' };

  const hasError = statusMap.account === 'error' && !accountData.username;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStepData('account', { ...accountData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="block text-sm font-bold text-default-700">
          Username
          <input
            name="username"
            placeholder="Username"
            className={`w-full mt-1 p-4 border rounded-xl outline-none transition-all ${
              hasError
                ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-100'
                : 'border-default-200 focus:border-info-500'
            }`}
            value={accountData.username}
            onChange={handleChange}
          />
        </p>
        {hasError && (
          <p className="text-xs text-red-600 font-medium animate-in fade-in slide-in-from-top-1">
            Username is required to continue.
          </p>
        )}
      </div>

      <div className="space-y-1">
        <p className="block text-sm font-bold text-default-700">
          Password
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full mt-1 p-4 border border-default-200 rounded-xl focus:border-info-500 outline-none"
            value={accountData.password}
            onChange={handleChange}
          />
        </p>
      </div>
    </div>
  );
}

interface ProfileType {
  fullName?: string;
  bio?: string;
}

function ProfileForm() {
  const { data, setStepData, statusMap } = useStepperContext<StepperContext>();
  const profileData: ProfileType = data.profile || { fullName: '', bio: '' };

  const hasError = statusMap.profile === 'error' && !profileData.fullName;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStepData('profile', { ...profileData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="block text-sm font-bold text-default-700">
          Full Name
          <input
            name="fullName"
            placeholder="Enter 'visitor' to get error"
            className={`w-full mt-1 p-4 border rounded-xl outline-none transition-all ${
              hasError
                ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-100'
                : 'border-default-200 focus:border-info-500'
            }`}
            value={profileData.fullName}
            onChange={handleChange}
          />
        </p>
        {hasError && (
          <p className="text-xs text-red-600 font-medium">Please enter your full name.</p>
        )}
      </div>

      <div className="space-y-1">
        <p className="block text-sm font-bold text-default-700">
          Bio
          <textarea
            name="bio"
            placeholder="Short Bio"
            rows={3}
            className="w-full mt-1 p-4 border border-default-200 rounded-xl focus:border-info-500 outline-none"
            value={profileData.bio}
            onChange={handleChange}
          />
        </p>
      </div>
    </div>
  );
}

interface ReviewType {
  username?: string;
  fullName?: string;
}

function ReviewStep() {
  const { data } = useStepperContext<StepperContext<ReviewType>>();
  return (
    <div className="bg-info-50 p-6 rounded-2xl border border-info-100 space-y-4">
      <h3 className="font-black text-info-900">Review Details</h3>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-info-600 font-bold uppercase text-[10px]">Username</p>
          <p className="font-medium text-default-900">{data.account?.username}</p>
        </div>
        <div>
          <p className="text-info-600 font-bold uppercase text-[10px]">Full Name</p>
          <p className="font-medium text-default-900">{data.profile?.fullName}</p>
        </div>
      </div>
    </div>
  );
}

interface MyStepperData {
  account?: { username?: string; password?: string };
  profile?: { fullName?: string; bio?: string; accountType?: string };
  'plan-selection'?: { plan?: string };
}

interface PauseType {
  account?: { username?: string; password?: string };
}

interface ProfileTypeStep {
  profile?: {
    fullName: string;
  };
}

export const MultiStepForm: Story = {
  name: 'MultiStepForm',
  render: () => {
    const handleSubmit = async (allData: MyStepperData, ctx: StepperContext<MyStepperData>) => {
      console.log('Submitting:', allData);
      await new Promise((res) => setTimeout(res, 1500));

      if (allData.profile?.fullName?.toLowerCase() === 'visitor') {
        ctx.setStatus('profile', 'error');
        throw new Error('PROFILE_ISSUE: Visitors cannot register.');
      }
    };

    const advancedSteps: StepConfig<MyStepperData>[] = [
      {
        id: 'account',
        label: 'Account Details',
        component: <AccountForm />,
        // Validation returns false -> sets statusMap['account'] to 'error'
        validate: (ctx) => !!(ctx.data as PauseType)?.account?.username,
      },
      {
        id: 'profile',
        label: 'Personal Info',
        component: <ProfileForm />,
        validate: (ctx) => !!(ctx.data as ProfileTypeStep)?.profile?.fullName,
      },
      {
        id: 'review',
        label: 'Review',
        component: <ReviewStep />,
      },
    ];

    return (
      <div className="max-w-4xl mx-auto shadow-2xl rounded-[2rem] overflow-hidden border border-default-100">
        <Stepper<MyStepperData>
          steps={advancedSteps}
          onSubmit={handleSubmit}
          labelPosition="below"
          backText="Go Back"
          nextText="Next Step"
          finishText="Confirm & Sign Up"
          headerClassName="p-8 bg-default-50/50 border-b"
          contentClassName="p-10 min-h-[400px]"
          successComponent={(_finalData) => (
            <div className="text-center space-y-4 py-10">
              <div className="text-6xl mb-4">🚀</div>
              <h2 className="text-3xl font-black text-default-900">Registration Complete!</h2>
              <p className="text-default-500 max-w-sm mx-auto font-medium">
                Thank you for signing up. Your dashboard is now ready.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="bg-info-600 hover:bg-info-700 text-card px-10 py-3 rounded-xl font-bold transition-all shadow-lg"
              >
                Launch Dashboard
              </button>
            </div>
          )}
          errorComponent={(err) => (
            <StepperErrorDisplay err={err instanceof Error ? err.message : String(err)} />
          )}
        />
      </div>
    );
  },
};

export const AdvancedPauseResume: Story = {
  name: 'Pause & Resume',
  render: () => {
    const pauseSteps: StepConfig[] = [
      {
        id: 'account',
        label: 'Account Details',
        component: <AccountForm />,
      },
      {
        id: 'profile',
        label: 'Personal Info',
        renderContent: (ctx) => {
          if (ctx.isPaused) {
            return (
              <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-warning-200 bg-warning-50 rounded-3xl animate-in fade-in zoom-in duration-300">
                <div className="text-4xl mb-4">⏸️</div>
                <h3 className="text-xl font-black text-warning-900">Verification Paused</h3>
                <p className="text-warning-700 text-sm mt-2 text-center max-w-xs">
                  Your progress is saved. Please verify your details before continuing to the final
                  step.
                </p>
              </div>
            );
          }
          return <ProfileForm />;
        },
        onPause: async () => {
          await new Promise((res) => setTimeout(res, 800));
        },
        onResume: async () => {
          await new Promise((res) => setTimeout(res, 800));
        },
      },
      { id: 'review', label: 'Review', component: <ReviewStep /> },
    ];

    return (
      <div className="max-w-4xl mx-auto shadow-2xl rounded-[2rem] overflow-hidden border border-default-100">
        <Stepper
          steps={pauseSteps}
          // Prefilled username/password for Step 1
          initialData={{
            account: { username: 'johndoe_dev', password: 'securePassword123' },
          }}
          startingStepIndex={1}
          labelPosition="below"
          headerClassName="p-8 bg-default-50/50 border-b"
          contentClassName="p-10 min-h-[400px]"
          // Success Component for the final transition
          successComponent={(finalData: PauseType) => (
            <div className="text-center py-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="w-20 h-20 bg-success-100 text-success-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-black text-default-900">All Set!</h2>
              <p className="text-default-500 mt-2">
                Account for <b>{finalData.account?.username}</b> is now active.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-8 px-8 py-3 bg-info-600 text-card font-bold rounded-xl hover:bg-info-700 transition-all shadow-lg active:scale-95"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        />
      </div>
    );
  },
};

interface PlanType {
  planselect?: { plan?: 'pro' | 'free' };
}

function PlanSelector() {
  const { data, setStepData } = useStepperContext();
  const selectedPlan = (data as PlanType)?.planselect?.plan || 'free';

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold">Choose your path</h2>
        <p className="text-default-500">Free plans skip the payment step entirely.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setStepData('planselect', { plan: 'free' })}
          className={`p-6 border-2 rounded-2xl transition-all text-left ${
            selectedPlan === 'free' ? 'border-info-600 bg-info-50' : 'border-default-200'
          }`}
        >
          <span className="text-2xl">🌱</span>
          <div className="font-black mt-2">Free Plan</div>
          <div className="text-sm text-default-500">$0 / month</div>
        </button>

        <button
          type="button"
          onClick={() => setStepData('planselect', { plan: 'pro' })}
          className={`p-6 border-2 rounded-2xl transition-all text-left ${
            selectedPlan === 'pro' ? 'border-info-600 bg-info-50' : 'border-default-200'
          }`}
        >
          <span className="text-2xl">🚀</span>
          <div className="font-black mt-2">Pro Plan</div>
          <div className="text-sm text-default-500">$19 / month</div>
        </button>
      </div>
    </div>
  );
}

export const ConditionalStep: StoryObj<typeof Stepper> = {
  name: 'Hidden Step',
  render: () => {
    const steps: StepConfig[] = [
      {
        id: 'planselect',
        label: 'Select Plan',
        component: <PlanSelector />,
      },
      {
        id: 'payment',
        label: 'Payment Details',
        /**
         * IS_HIDDEN LOGIC:
         * Accesses the context data. If plan is 'free', this step
         * returns true for isHidden, causing the Stepper to
         * remove it from the header and skip it during navigation.
         */
        isHidden: (ctx) => (ctx.data as PlanType)?.planselect?.plan !== 'pro',
        component: (
          <div className="p-8 border-2 border-dashed border-default-200 rounded-2xl bg-default-50">
            <h3 className="font-bold mb-4 text-info-800">Secure Payment</h3>
            <div className="space-y-3">
              <div className="h-10 bg-default-200 rounded-lg w-full animate-pulse" />
              <div className="h-10 bg-default-200 rounded-lg w-1/2 animate-pulse" />
            </div>
          </div>
        ),
        validate: (_ctx) => {
          // Only validate if we aren't hidden (redundancy check)
          return true;
        },
      },
      {
        id: 'confirm',
        label: 'Final Review',
        component: (
          <div className="bg-success-50 p-6 rounded-2xl border border-success-100">
            <h3 className="font-bold text-success-800">Ready to Launch!</h3>
            <p className="text-sm text-success-700 mt-2">
              You've selected the <b>PRO</b> plan. Click finish to start your subscription.
            </p>
          </div>
        ),
        // We can also use isHidden to change the content of the LAST step
        renderContent: (ctx) => {
          const isPro = (ctx.data as PlanType)?.planselect?.plan === 'pro';
          return (
            <div
              className={`p-8 rounded-2xl border ${isPro ? 'bg-info-50 border-info-100' : 'bg-success-50 border-success-100'}`}
            >
              <h3 className="font-bold">Summary</h3>
              <p>
                You are signing up for the{' '}
                <b className="uppercase">{(ctx.data as PlanType).planselect?.plan || 'free'}</b>{' '}
                plan.
              </p>
            </div>
          );
        },
      },
    ];

    return (
      <div className="max-w-3xl mx-auto my-10 shadow-2xl rounded-[2.5rem] overflow-hidden border border-default-100 bg-card">
        <Stepper
          steps={steps}
          initialData={{ planselect: { plan: 'free' } }}
          headerClassName="p-8 bg-card border-b"
          contentClassName="p-10 min-h-[350px]"
          onSubmit={async (data) => {
            console.log('Final Submission Data:', data);
            await new Promise((r) => setTimeout(r, 1000));
          }}
          successComponent={
            <div className="text-center py-10">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="text-2xl font-black">Welcome Aboard!</h2>
              <p className="text-default-500">Your account is being prepared.</p>
            </div>
          }
        />
      </div>
    );
  },
};

/* Render Prop patter below */

const WelcomeView = () => (
  <div className="space-y-4 p-6 bg-info-50/50 rounded-xl border border-info-100">
    <p className="text-info-800">Welcome! This wizard will guide you through your profile setup.</p>
    <ul className="list-disc ml-5 text-sm text-info-700 space-y-1">
      <li>Setup your username</li>
      <li>Choose account type</li>
      <li>Review and Finish</li>
    </ul>
  </div>
);

interface TProfileStep {
  username: string;
  accountType: 'standard' | 'pro';
}

const Profile = () => {
  const { getStepData, setStepData } = useStepperContext<StepperContext>();
  const data = (getStepData('profile') || {
    username: '',
    accountType: 'standard',
  }) as TProfileStep;

  return (
    <div className="space-y-6">
      <div className="group">
        <p className="block text-sm font-bold text-default-700 mb-2">Username *</p>
        <input
          className="w-full border-2 border-default-200 rounded-xl p-3 focus:border-info-500 focus:ring-4 focus:ring-info-50 transition-all outline-none"
          placeholder="e.g. johndoe123"
          value={data.username || ''}
          onChange={(e) => setStepData('profile', { ...data, username: e.target.value })}
        />
      </div>
      <div>
        <p className="block text-sm font-bold text-default-700 mb-2">Account Type</p>
        <select
          className="w-full border-2 border-default-200 rounded-xl p-3 outline-none"
          value={data.accountType}
          onChange={(e) => setStepData('profile', { ...data, accountType: e.target.value })}
        >
          <option value="standard">Standard (Free)</option>
          <option value="pro">Pro (Premium Features)</option>
        </select>
      </div>
    </div>
  );
};

const steps: StepConfig[] = [
  {
    id: 'welcome',
    label: 'Welcome',
    component: <WelcomeView />,
  },
  {
    id: 'profile',
    label: 'Profile',
    component: <Profile />,
    validate: (ctx) => {
      const data = ctx.getStepData('profile');
      return !!(data as TProfileStep)?.username;
    },
  },
  {
    id: 'pro-features',
    label: 'Pro Config',
    component: (
      <div className="p-8 bg-purple-50 rounded-2xl border-2 border-purple-200 text-center">
        <span className="text-4xl mb-4 block">🚀</span>
        <h3 className="text-purple-900 font-bold text-lg">Pro Features Unlocked</h3>
        <p className="text-purple-700 text-sm mt-2">You selected the Pro account type.</p>
      </div>
    ),
    isHidden: (ctx) => {
      const profile = ctx.getStepData('profile') as TProfileStep | undefined;
      return profile?.accountType !== 'pro';
    },
  },
  {
    id: 'security',
    label: 'Security',
    component: (
      <div className="p-4 bg-default-50 rounded-lg">
        Standard security protocols will be applied to your account.
      </div>
    ),
  },
  {
    id: 'summary',
    label: 'Finish',
    component: (
      <div className="text-default-600">
        Please review all information. Click Finish to complete your registration.
      </div>
    ),
  },
];

export const RenderPropPatternLayout: StoryObj<typeof Stepper> = {
  render: () => (
    <div className="min-h-screen bg-default-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-2xl shadow-default-200/50 overflow-hidden">
        <Stepper
          steps={steps}
          onSubmit={async (data) => {
            console.log('Submitting to API...', data);
            await new Promise((resolve) => setTimeout(resolve, 1500));
          }}
        >
          <div className="p-8 border-b bg-default-50/50">
            <Stepper.Header />
          </div>

          <div className="p-8 md:p-12 min-h-[450px]">
            <Stepper.Content>
              {(ctx) => {
                if (ctx.isSubmitted) {
                  return (
                    <div className="flex flex-col items-center justify-center text-center py-10 animate-in zoom-in duration-500">
                      <div className="w-24 h-24 bg-success-100 text-success-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <svg
                          className="w-12 h-12"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth="3"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h2 className="text-4xl font-black text-default-900 mb-2">Success!</h2>
                      <p className="text-default-500 text-lg max-w-sm">
                        Your account has been created. Redirecting you to your dashboard...
                      </p>
                      <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-10 px-8 py-3 bg-default-900 text-card rounded-xl font-bold hover:bg-black transition-colors"
                      >
                        Back to Start
                      </button>
                    </div>
                  );
                }

                const hasError = ctx.statusMap[ctx.currentStep.id] === 'error';
                return (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="flex items-center gap-4 mb-8">
                      <h2 className="text-3xl font-black text-default-900">
                        {ctx.currentStep.label}
                      </h2>

                      {hasError && (
                        <span
                          key={`error-${ctx.currentStepIndex}`}
                          className="px-3 py-1 bg-red-50 text-red-600 text-xs font-black rounded-full border border-red-200 uppercase tracking-tight animate-error-pop"
                        >
                          ● Required
                        </span>
                      )}
                    </div>
                    <div className="transition-all duration-300">{ctx.currentStep.component}</div>
                  </div>
                );
              }}
            </Stepper.Content>
          </div>

          <Stepper.Actions>
            {(ctx) => {
              if (ctx.isSubmitted) return null;

              return (
                <div className="flex justify-between items-center p-8 bg-default-50 border-t">
                  <button
                    type="button"
                    onClick={ctx.back}
                    disabled={ctx.currentStepIndex === 0 || ctx.isLoading}
                    className="px-8 py-3 text-sm font-bold text-default-500 hover:text-default-900 disabled:opacity-30 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={ctx.next}
                    disabled={ctx.isLoading}
                    className="px-10 py-3 bg-info-600 text-card rounded-2xl font-black shadow-lg shadow-info-200 hover:bg-info-700 active:scale-95 transition-all disabled:bg-default-300"
                  >
                    {ctx.isLoading ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4 text-card"
                          fill="none"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing
                      </span>
                    ) : ctx.currentStepIndex === ctx.steps.length - 1 ? (
                      'Finish'
                    ) : (
                      'Continue'
                    )}
                  </button>
                </div>
              );
            }}
          </Stepper.Actions>
        </Stepper>
      </div>
    </div>
  ),
};

const pauseSteps: StepConfig[] = [
  {
    id: 'welcome',
    label: 'Start',
    component: (
      <div className="p-10 bg-info-50 rounded-2xl text-info-700 font-medium text-center">
        Ready to begin? Click Next.
      </div>
    ),
  },
  {
    id: 'editor',
    label: 'Document Editor',
    component: (
      <textarea
        className="w-full h-32 border-2 border-default-100 rounded-xl p-4 focus:border-info-500 outline-none transition-all"
        placeholder="Start typing..."
      />
    ),
    onCancel: async (_ctx) => {
      console.log('Cleaning up draft...');
    },
    onPause: async (_ctx) => {
      console.log('Saving progress to cloud...');
    },
    onResume: () => {
      console.log('Resumed. Welcome back!');
    },
  },
  {
    id: 'final',
    label: 'Finish',
    component: (
      <div className="p-10 bg-default-50 rounded-2xl text-default-500 text-center">
        Review your info and click Finish.
      </div>
    ),
  },
];

export const RenderPropPauseLayout: StoryObj<typeof Stepper> = {
  render: () => (
    <div className="min-h-screen bg-default-100 p-4 md:p-12">
      <div className="max-w-6xl mx-auto bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-card">
        <Stepper
          steps={pauseSteps}
          onSubmit={async (d) => {
            await new Promise((r) => setTimeout(r, 1000));
            console.log(d);
          }}
        >
          {/* THE MAIN FLEX CONTAINER */}
          <div className="flex flex-col md:flex-row min-h-[600px]">
            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col bg-card">
              {/* Header (Optional top progress bar) */}
              <div className="p-8 border-b border-default-50 flex justify-between items-center">
                <Stepper.Header />
              </div>

              {/* Body */}
              <div className="p-8 md:p-12 relative flex-1">
                <Stepper.Content>
                  {(ctx) => {
                    if (ctx.isSubmitted)
                      return (
                        <div className="flex flex-col items-center justify-center h-full text-center animate-in zoom-in duration-500 py-10">
                          <div className="w-20 h-20 bg-success-500 text-card rounded-full flex items-center justify-center mb-6 shadow-lg shadow-success-200">
                            ✓
                          </div>
                          <h2 className="text-3xl font-black text-default-900">All Finished!</h2>
                          <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="mt-8 px-8 py-3 bg-default-900 text-card rounded-2xl font-bold"
                          >
                            Restart
                          </button>
                        </div>
                      );

                    const hasError = ctx.statusMap[ctx.currentStep.id] === 'error';

                    return (
                      <div className="relative h-full">
                        {/* Pause Overlay */}
                        {ctx.isPaused && (
                          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-card/60 backdrop-blur-md rounded-2xl animate-in fade-in duration-300">
                            <div className="bg-warning-100 text-warning-600 p-4 rounded-full mb-4">
                              <span className="text-2xl font-bold">‖</span>
                            </div>
                            <h3 className="text-2xl font-black text-warning-700 tracking-tight">
                              Session Paused
                            </h3>
                            <p className="text-warning-600/80 font-medium">
                              Click resume to continue
                            </p>
                          </div>
                        )}

                        <div
                          className={`transition-all duration-500 h-full ${ctx.isPaused ? 'opacity-20 grayscale pointer-events-none' : 'opacity-100'}`}
                        >
                          <div className="flex items-center gap-4 mb-10">
                            <h2 className="text-4xl font-black tracking-tight text-default-900">
                              {ctx.currentStep.label}
                            </h2>
                            {hasError && (
                              <span
                                key={ctx.currentStepIndex}
                                className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-black rounded-full animate-shake uppercase"
                              >
                                Required
                              </span>
                            )}
                          </div>

                          <div className="h-full">{ctx.currentStep.component}</div>
                        </div>
                      </div>
                    );
                  }}
                </Stepper.Content>
              </div>

              {/* Actions */}
              <Stepper.Actions>
                {(ctx) => {
                  if (ctx.isSubmitted) return null;
                  const isLast = ctx.currentStepIndex === ctx.steps.length - 1;

                  return (
                    <div className="p-8 bg-default-50/50 border-t border-default-100">
                      <div className="flex flex-row items-center justify-between gap-4 max-w-full">
                        <div className="flex-1">
                          {!isLast && (
                            <button
                              type="button"
                              onClick={() => confirm('Reset progress?') && ctx.reset()}
                              disabled={ctx.isLoading}
                              className="px-4 py-2 text-sm font-black text-red-400 hover:text-red-600 transition-colors disabled:opacity-50"
                            >
                              {ctx.isLoading ? 'Processing...' : 'Cancel'}
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={ctx.togglePause}
                            disabled={ctx.isLoading}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border-2 transition-all whitespace-nowrap ${
                              ctx.isPaused
                                ? 'bg-warning-500 border-warning-500 text-card shadow-lg shadow-warning-100'
                                : 'bg-card border-default-200 text-default-500 hover:border-default-300'
                            }`}
                          >
                            {ctx.isPaused ? '▶ Resume' : 'Pause'}
                          </button>

                          <button
                            type="button"
                            onClick={ctx.next}
                            disabled={ctx.isLoading || ctx.isPaused}
                            className="px-10 py-2.5 bg-info-600 text-card rounded-xl font-black shadow-xl shadow-info-100 hover:bg-info-700 active:scale-95 transition-all disabled:bg-default-200 min-w-[140px]"
                          >
                            {ctx.isLoading ? 'Processing...' : isLast ? 'Finish' : 'Next Step'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }}
              </Stepper.Actions>
            </div>
          </div>
        </Stepper>
      </div>
    </div>
  ),
};
