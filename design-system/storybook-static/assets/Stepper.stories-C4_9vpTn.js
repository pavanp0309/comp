import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as d,R as xe}from"./iframe-C8Le9Kzu.js";import"./preload-helper-PPVm8Dsz.js";const le=d.createContext(null);function v(){const t=d.useContext(le);if(!t)throw new Error("Stepper components must be used inside <Stepper>");return t}function Q({children:t,className:a="",layout:s="end",gap:n="gap-5"}){const o=v(),{isSubmitted:i}=o;if(i)return null;if(typeof t=="function")return e.jsx("div",{className:a,children:t(o)});const c={start:"justify-start",end:"justify-end",between:"justify-between"};return e.jsx("div",{className:`p-8 ${a}`,children:e.jsx("div",{className:`flex items-center w-full ${c[s]} ${n}`,children:t})})}function ie(){const{isPaused:t,togglePause:a,isLoading:s,currentStep:n}=v();return!(n?.onPause||n?.onResume)?null:e.jsxs("button",{type:"button",onClick:a,disabled:s,className:`px-6 py-3 rounded-2xl font-black transition-all flex items-center gap-2 shadow-md ${t?"bg-warning-500 text-card hover:bg-warning-600":"bg-info-50 text-info-600 hover:bg-info-100"}`,children:[s&&e.jsx("div",{className:"w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"}),t?n.resumeLabel||"Resume":"Pause to Verify"]})}function de({nextText:t="Continue",finishText:a="Finish"}){const{next:s,isLoading:n,steps:o,currentStepIndex:i,isPaused:c}=v(),x=i===o.length-1;return e.jsx("button",{type:"button",onClick:s,disabled:n||c,className:"px-10 py-3 rounded-2xl font-black bg-info-600 text-card hover:bg-info-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center min-w-[140px]",children:n?e.jsxs("span",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 border-2 border-card border-t-transparent rounded-full animate-spin"}),"Processing..."]}):x?a:t})}function ce({label:t="Back"}){const{back:a,currentStepIndex:s,isPaused:n}=v(),o=s===0;return e.jsx("button",{type:"button",onClick:a,disabled:n||o,className:`px-6 py-3 font-bold transition-colors ${o?"invisible":"text-dim hover:text-default"}`,children:t})}Q.__docgenInfo={description:"",methods:[],displayName:"StepperActions",props:{children:{required:!1,tsType:{name:"union",raw:"ReactNode | ((ctx: StepperContext<TData>) => ReactNode)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:""},className:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},layout:{required:!1,tsType:{name:"union",raw:"'start' | 'end' | 'between'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'between'"}]},description:"",defaultValue:{value:"'end'",computed:!1}},gap:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'gap-5'",computed:!1}}}};ie.__docgenInfo={description:"",methods:[],displayName:"PauseResumeButton"};de.__docgenInfo={description:"",methods:[],displayName:"NextButton",props:{nextText:{defaultValue:{value:"'Continue'",computed:!1},required:!1},finishText:{defaultValue:{value:"'Finish'",computed:!1},required:!1}}};ce.__docgenInfo={description:"",methods:[],displayName:"BackButton",props:{label:{defaultValue:{value:"'Back'",computed:!1},required:!1}}};function Z({children:t}){const a=v(),{error:s,isSubmitted:n,errorComponent:o,successComponent:i,data:c,currentStep:x}=a;return typeof t=="function"?e.jsx(e.Fragment,{children:t(a)}):s?typeof o=="function"?o(s):o:n?typeof i=="function"?i(c):i:x?e.jsx("div",{className:"stepper-step-container",children:x.renderContent?x.renderContent(a):x.component}):null}Z.__docgenInfo={description:"",methods:[],displayName:"StepperContent",props:{children:{required:!1,tsType:{name:"union",raw:"ReactNode | ((ctx: StepperContext<TData>) => ReactNode)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:""}}};function ee(){const{steps:t,currentStepIndex:a,statusMap:s,goTo:n,labelPosition:o,isSubmitted:i}=v(),c=t.length,x=t[a],R=(a+1)/c*100,y=17,h=2*Math.PI*y,S=h-R/100*h;return e.jsxs("nav",{"aria-label":"Progress",className:"w-full",children:[e.jsxs("div",{className:"flex md:hidden items-center justify-between p-4 bg-card rounded-2xl shadow-sm border borderdim",children:[e.jsxs("div",{className:"flex flex-col gap-1",children:[e.jsxs("span",{className:"text-[10px] font-bold uppercase tracking-widest text-info-600",children:["Step ",a+1," of ",c]}),e.jsx("h2",{className:"text-lg font-extrabold text-default leading-tight",children:x?.label})]}),e.jsxs("div",{className:"relative flex items-center justify-center",children:[e.jsxs("svg",{className:"w-14 h-14 transform -rotate-90","aria-hidden":"true",children:[e.jsx("circle",{cx:"28",cy:"28",r:y,stroke:"currentColor",strokeWidth:"6",fill:"transparent",className:"textdim"}),e.jsx("circle",{cx:"28",cy:"28",r:y,stroke:"currentColor",strokeWidth:"6",fill:"transparent",strokeDasharray:h,style:{strokeDashoffset:S,transition:"0.5s"},strokeLinecap:"round",className:"text-success-500"})]}),e.jsxs("span",{className:"absolute text-[11px] font-bold text-soft",children:[a+1,"/",c]})]})]}),e.jsx("div",{className:"hidden md:block w-full px-4",children:e.jsx("ol",{className:`flex items-center w-full pt-2 pb-4 ${o==="beside"?"justify-between":"justify-center"}`,children:t.map((j,u)=>{const C=u===a&&!i,L=u===t.length-1,f=u<a&&!i,D=s[j.id]==="completed"||i&&u===t.length-1,w=o==="beside"?L?"flex-shrink-0":"flex-1 flex-row":"flex-1 flex-col";return e.jsx(xe.Fragment,{children:e.jsxs("li",{className:`relative flex items-center ${w}`,children:[e.jsx("button",{type:"button",onClick:()=>f&&n(u),disabled:!f,className:`
                      z-20 w-10 h-10 shrink-0 rounded-full border-[3px] flex items-center justify-center font-black text-sm 
                      transition-all duration-300 outline-none
                      ${D?"border-success-500 bg-success-500 text-card shadow-md":C?"border-info-600 bg-info-600 text-card shadow-lg scale-110":"border-dim bg-card text-dim cursor-not-allowed"}
                    `,children:D?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round",className:"w-5 h-5","aria-hidden":"true",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})}):u+1}),e.jsx("div",{className:`${o==="beside"?"ml-3 shrink-0":"mt-3 text-center w-full px-1"}`,children:e.jsx("span",{className:`text-xs font-black block whitespace-nowrap transition-colors duration-300 ${C?"text-info-600":D?"text-success-600":"text-subtle"}`,children:j.label})}),!L&&e.jsx("div",{className:`bg-dim h-1 self-center transition-all duration-300 ${o==="below"?"absolute top-5 left-[calc(50%+1.25rem)] w-[calc(100%-2.5rem)]":"flex-grow mx-4"}`,style:{zIndex:10},children:e.jsx("div",{className:"h-full bg-success-500 transition-all duration-500 ease-in-out",style:{width:u<a||i?"100%":"0%"}})})]})},j.id)})})})]})}ee.__docgenInfo={description:"",methods:[],displayName:"StepperHeader"};function fe(t){const{steps:a,initialStep:s,initialData:n={},currentStep:o,onStepChange:i,onSubmit:c,labelPosition:x,successComponent:R,errorComponent:y,startingStepIndex:h=0}=t,S=o!==void 0,[j,u]=d.useState(s??h),[C,L]=d.useState(()=>{const r={},N=s??h;return a.forEach((m,E)=>{E<N?r[m.id]="completed":E===N?r[m.id]="active":r[m.id]="idle"}),r}),[f,D]=d.useState(n),[w,B]=d.useState(!1),[k,te]=d.useState(!1),[ae,q]=d.useState(null),[b,K]=d.useState(!1),I=d.useCallback(r=>f[r],[f]),M=d.useCallback((r,N)=>{D(m=>({...m,[r]:N})),L(m=>{if(m[r]==="error"){const E={...m};return delete E[r],E}return m})},[]),P=d.useCallback((r,N)=>{L(m=>({...m,[r]:N}))},[]),A=d.useCallback(r=>{S||u(r),i?.(r)},[S,i]),p=S?o:j,T=d.useMemo(()=>a.filter(r=>typeof r.isHidden=="function"?!r.isHidden({data:f,getStepData:I}):!r.isHidden),[a,f,I]),g=T[p],V=d.useCallback(async r=>{r>p||w||b||(q(null),A(r))},[p,A,w,b]),F=d.useCallback(()=>({data:f,steps:T,currentStepIndex:p,setStepData:M,setStatus:P,getStepData:I,goTo:V,isPaused:b,isLoading:w}),[f,T,p,M,P,I,V,b,w]),se=d.useCallback(async()=>{if(g)try{B(!0),b?(await g.onResume?.(F()),K(!1)):(await g.onPause?.(F()),K(!0))}catch(r){console.error("Pause/Resume Error:",r)}finally{B(!1)}},[g,b,F]),re=d.useCallback(async()=>{if(!(!g||k||b||w))try{B(!0),q(null);const r=F();if(g.validate&&!await g.validate(r)){P(g.id,"error"),B(!1);return}p===T.length-1?(await c?.(f,r),te(!0)):(P(g.id,"completed"),A(p+1))}catch(r){q(r instanceof Error?r.message:"An error occurred")}finally{B(!1)}},[g,k,b,w,F,p,T.length,c,f,P,A]),ne=d.useCallback(async()=>{p<=0||k||b||A(p-1)},[p,k,b,A]),oe=d.useCallback(()=>{D({}),u(h),te(!1),K(!1),q(null);const r={};a.forEach((N,m)=>{m<h?r[N.id]="completed":m===h?r[N.id]="active":r[N.id]="idle"}),L(r)},[a,h]);return d.useMemo(()=>({steps:T,currentStepIndex:p,currentStep:g,statusMap:C,data:f,isLoading:w,isSubmitted:k,isPaused:b,canBack:p>0&&!k&&!b,labelPosition:x,goTo:V,next:re,back:ne,reset:oe,togglePause:se,setStepData:M,setStatus:P,getStepData:I,error:ae,successComponent:R,errorComponent:y}),[T,p,g,C,f,w,k,b,x,V,re,ne,oe,se,M,P,I,ae,R,y])}function l({children:t,className:a="",nextText:s="Continue",finishText:n="Finish",labelPosition:o="below",backText:i="Back",buttonLayout:c="end",buttonGap:x="gap-5",startingStepIndex:R=0,headerClassName:y="p-6",contentClassName:h="p-8 flex-grow",actionsClassName:S="",...j}){const u=fe({...j,labelPosition:o,startingStepIndex:R}),C=!!(u.currentStep?.onPause||u.currentStep?.onResume);return e.jsx(le.Provider,{value:u,children:t||e.jsxs("div",{className:`flex flex-col ${a}`,children:[e.jsx("div",{className:y,children:e.jsx(ee,{})}),e.jsx("div",{className:h,children:e.jsx(Z,{})}),e.jsxs(Q,{layout:c,gap:x,className:S,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(l.BackBtn,{label:i}),C&&e.jsx(l.PauseBtn,{})]}),e.jsx("div",{className:"flex items-center",children:e.jsx(l.NextBtn,{nextText:s,finishText:n})})]})]})})}l.Header=ee;l.Content=Z;l.Actions=Q;l.NextBtn=de;l.BackBtn=ce;l.PauseBtn=ie;l.__docgenInfo={description:"",methods:[{name:"Header",docblock:null,modifiers:["static"],params:[],returns:null},{name:"Content",docblock:null,modifiers:["static"],params:[{name:"{ children }: StepperContentProps",optional:!1,type:{name:"StepperContentProps",alias:"StepperContentProps"}}],returns:null},{name:"Actions",docblock:null,modifiers:["static"],params:[{name:`{
  children,
  className = '',
  layout = 'end',
  gap = 'gap-5',
}: StepperActionsProps & {
  className?: string;
  layout?: 'start' | 'end' | 'between';
  gap?: string;
}`,optional:!1,type:{name:"intersection",raw:`StepperActionsProps & {
  className?: string;
  layout?: 'start' | 'end' | 'between';
  gap?: string;
}`,elements:[{name:"StepperActionsProps"},{name:"signature",type:"object",raw:`{
  className?: string;
  layout?: 'start' | 'end' | 'between';
  gap?: string;
}`,signature:{properties:[{key:"className",value:{name:"string",required:!1}},{key:"layout",value:{name:"union",raw:"'start' | 'end' | 'between'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'between'"}],required:!1}},{key:"gap",value:{name:"string",required:!1}}]}}]}}],returns:null},{name:"NextBtn",docblock:null,modifiers:["static"],params:[{name:"{ nextText = 'Continue', finishText = 'Finish' }",optional:!1,type:null}],returns:null},{name:"BackBtn",docblock:null,modifiers:["static"],params:[{name:"{ label = 'Back' }",optional:!1,type:null}],returns:null},{name:"PauseBtn",docblock:null,modifiers:["static"],params:[],returns:null}],displayName:"Stepper",props:{steps:{required:!0,tsType:{name:"Array",elements:[{name:"StepConfig",elements:[{name:"TData"}],raw:"StepConfig<TData>"}],raw:"StepConfig<TData>[]"},description:""},initialStep:{required:!1,tsType:{name:"number"},description:""},initialData:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"TData"}],raw:"Record<StepId, TData>"},description:""},currentStep:{required:!1,tsType:{name:"number"},description:""},onStepChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(index: number) => void",signature:{arguments:[{type:{name:"number"},name:"index"}],return:{name:"void"}}},description:""},startingStepIndex:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},onSubmit:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: Record<StepId, TData>, ctx: StepperContext<TData>) => Promise<void>",signature:{arguments:[{type:{name:"Record",elements:[{name:"string"},{name:"TData"}],raw:"Record<StepId, TData>"},name:"data"},{type:{name:"StepperContext",elements:[{name:"TData"}],raw:"StepperContext<TData>"},name:"ctx"}],return:{name:"Promise",elements:[{name:"void"}],raw:"Promise<void>"}}},description:""},successComponent:{required:!1,tsType:{name:"union",raw:"ReactNode | ((data: Record<StepId, TData>) => ReactNode)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:""},errorComponent:{required:!1,tsType:{name:"union",raw:"ReactNode | ((error: Error) => ReactNode)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},nextText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Continue'",computed:!1}},finishText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Finish'",computed:!1}},backText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Back'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},labelPosition:{required:!1,tsType:{name:"union",raw:"'below' | 'beside'",elements:[{name:"literal",value:"'below'"},{name:"literal",value:"'beside'"}]},description:"",defaultValue:{value:"'below'",computed:!1}},buttonLayout:{required:!1,tsType:{name:"union",raw:"'start' | 'end' | 'between'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'end'"},{name:"literal",value:"'between'"}]},description:"",defaultValue:{value:"'end'",computed:!1}},buttonGap:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'gap-5'",computed:!1}},headerClassName:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'p-6'",computed:!1}},contentClassName:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'p-8 flex-grow'",computed:!1}},actionsClassName:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}}}};const Ce={title:"Navigation/Stepper",component:l,args:{steps:[{id:"1",label:"Step One",component:e.jsx("div",{className:"p-10 border rounded bg-default-50",children:"Content 1"})},{id:"2",label:"Step Two",component:e.jsx("div",{className:"p-10 border rounded bg-default-50",children:"Content 2"})},{id:"3",label:"Step Three",component:e.jsx("div",{className:"p-10 border rounded bg-default-50",children:"Content 3"})}]}},be=({err:t})=>{const{goTo:a}=v(),s=t.includes("PROFILE_ISSUE");return e.jsxs("div",{className:"p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 flex items-center justify-between gap-4",children:[e.jsx("p",{className:"text-sm font-medium",children:t}),s&&e.jsx("button",{type:"button",onClick:()=>a(1),className:"px-4 py-2 bg-red-600 text-card text-xs font-bold rounded-lg hover:bg-red-700 transition-all",children:"Fix Profile"})]})},_={args:{},parameters:{docs:{source:{code:`import { Stepper, type StepConfig } from '@d4ai/x1compoenents/navigation';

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
}`}}}},$={args:{labelPosition:"beside"}},H={render:t=>e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider",children:'buttonLayout: "start"'}),e.jsx(l,{...t,buttonLayout:"start",className:"border rounded-xl shadow-sm"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider",children:'buttonLayout: "between"'}),e.jsx(l,{...t,buttonLayout:"between",className:"border rounded-xl shadow-sm"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider",children:'buttonLayout: "end"'}),e.jsx(l,{...t,buttonLayout:"end",className:"border rounded-xl shadow-sm"})]})]}),parameters:{docs:{source:{code:`import { Stepper, type StepConfig } from '@d4ai/x1compoenents/navigation';

const steps: StepConfig[] = [
  { id: 'details', label: 'Details', component: <div>Details</div> },
  { id: 'review', label: 'Review', component: <div>Review</div> },
  { id: 'confirm', label: 'Confirm', component: <div>Confirm</div> },
];

export function StepperButtonAlignmentExample() {
  return <Stepper steps={steps} buttonLayout="between" />;
}`}}}},W={args:{nextText:"Proceed",backText:"Go Previous",finishText:"Complete Setup"}},z={args:{startingStepIndex:1}},O={args:{className:"border-2 border-info-500 rounded-2xl overflow-hidden",headerClassName:"bg-info-50 p-6",contentClassName:"p-20 bg-card italic",actionsClassName:"bg-info-50 p-6"}};function ue(){const{data:t,setStepData:a,statusMap:s}=v(),n=t.account||{username:"",password:""},o=s.account==="error"&&!n.username,i=c=>{a("account",{...n,[c.target.name]:c.target.value})};return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("p",{className:"block text-sm font-bold text-default-700",children:["Username",e.jsx("input",{name:"username",placeholder:"Username",className:`w-full mt-1 p-4 border rounded-xl outline-none transition-all ${o?"border-red-500 bg-red-50 focus:ring-2 focus:ring-red-100":"border-default-200 focus:border-info-500"}`,value:n.username,onChange:i})]}),o&&e.jsx("p",{className:"text-xs text-red-600 font-medium animate-in fade-in slide-in-from-top-1",children:"Username is required to continue."})]}),e.jsx("div",{className:"space-y-1",children:e.jsxs("p",{className:"block text-sm font-bold text-default-700",children:["Password",e.jsx("input",{name:"password",type:"password",placeholder:"Password",className:"w-full mt-1 p-4 border border-default-200 rounded-xl focus:border-info-500 outline-none",value:n.password,onChange:i})]})})]})}function pe(){const{data:t,setStepData:a,statusMap:s}=v(),n=t.profile||{fullName:"",bio:""},o=s.profile==="error"&&!n.fullName,i=c=>{a("profile",{...n,[c.target.name]:c.target.value})};return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("p",{className:"block text-sm font-bold text-default-700",children:["Full Name",e.jsx("input",{name:"fullName",placeholder:"Enter 'visitor' to get error",className:`w-full mt-1 p-4 border rounded-xl outline-none transition-all ${o?"border-red-500 bg-red-50 focus:ring-2 focus:ring-red-100":"border-default-200 focus:border-info-500"}`,value:n.fullName,onChange:i})]}),o&&e.jsx("p",{className:"text-xs text-red-600 font-medium",children:"Please enter your full name."})]}),e.jsx("div",{className:"space-y-1",children:e.jsxs("p",{className:"block text-sm font-bold text-default-700",children:["Bio",e.jsx("textarea",{name:"bio",placeholder:"Short Bio",rows:3,className:"w-full mt-1 p-4 border border-default-200 rounded-xl focus:border-info-500 outline-none",value:n.bio,onChange:i})]})})]})}function me(){const{data:t}=v();return e.jsxs("div",{className:"bg-info-50 p-6 rounded-2xl border border-info-100 space-y-4",children:[e.jsx("h3",{className:"font-black text-info-900",children:"Review Details"}),e.jsxs("div",{className:"grid grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-info-600 font-bold uppercase text-[10px]",children:"Username"}),e.jsx("p",{className:"font-medium text-default-900",children:t.account?.username})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-info-600 font-bold uppercase text-[10px]",children:"Full Name"}),e.jsx("p",{className:"font-medium text-default-900",children:t.profile?.fullName})]})]})]})}const Y={name:"MultiStepForm",render:()=>{const t=async(s,n)=>{if(console.log("Submitting:",s),await new Promise(o=>setTimeout(o,1500)),s.profile?.fullName?.toLowerCase()==="visitor")throw n.setStatus("profile","error"),new Error("PROFILE_ISSUE: Visitors cannot register.")},a=[{id:"account",label:"Account Details",component:e.jsx(ue,{}),validate:s=>!!s.data?.account?.username},{id:"profile",label:"Personal Info",component:e.jsx(pe,{}),validate:s=>!!s.data?.profile?.fullName},{id:"review",label:"Review",component:e.jsx(me,{})}];return e.jsx("div",{className:"max-w-4xl mx-auto shadow-2xl rounded-[2rem] overflow-hidden border border-default-100",children:e.jsx(l,{steps:a,onSubmit:t,labelPosition:"below",backText:"Go Back",nextText:"Next Step",finishText:"Confirm & Sign Up",headerClassName:"p-8 bg-default-50/50 border-b",contentClassName:"p-10 min-h-[400px]",successComponent:s=>e.jsxs("div",{className:"text-center space-y-4 py-10",children:[e.jsx("div",{className:"text-6xl mb-4",children:"🚀"}),e.jsx("h2",{className:"text-3xl font-black text-default-900",children:"Registration Complete!"}),e.jsx("p",{className:"text-default-500 max-w-sm mx-auto font-medium",children:"Thank you for signing up. Your dashboard is now ready."}),e.jsx("button",{type:"button",onClick:()=>window.location.reload(),className:"bg-info-600 hover:bg-info-700 text-card px-10 py-3 rounded-xl font-bold transition-all shadow-lg",children:"Launch Dashboard"})]}),errorComponent:s=>e.jsx(be,{err:s instanceof Error?s.message:String(s)})})})}},U={name:"Pause & Resume",render:()=>{const t=[{id:"account",label:"Account Details",component:e.jsx(ue,{})},{id:"profile",label:"Personal Info",renderContent:a=>a.isPaused?e.jsxs("div",{className:"flex flex-col items-center justify-center p-20 border-2 border-dashed border-warning-200 bg-warning-50 rounded-3xl animate-in fade-in zoom-in duration-300",children:[e.jsx("div",{className:"text-4xl mb-4",children:"⏸️"}),e.jsx("h3",{className:"text-xl font-black text-warning-900",children:"Verification Paused"}),e.jsx("p",{className:"text-warning-700 text-sm mt-2 text-center max-w-xs",children:"Your progress is saved. Please verify your details before continuing to the final step."})]}):e.jsx(pe,{}),onPause:async()=>{await new Promise(a=>setTimeout(a,800))},onResume:async()=>{await new Promise(a=>setTimeout(a,800))}},{id:"review",label:"Review",component:e.jsx(me,{})}];return e.jsx("div",{className:"max-w-4xl mx-auto shadow-2xl rounded-[2rem] overflow-hidden border border-default-100",children:e.jsx(l,{steps:t,initialData:{account:{username:"johndoe_dev",password:"securePassword123"}},startingStepIndex:1,labelPosition:"below",headerClassName:"p-8 bg-default-50/50 border-b",contentClassName:"p-10 min-h-[400px]",successComponent:a=>e.jsxs("div",{className:"text-center py-16 animate-in fade-in slide-in-from-bottom-4 duration-700",children:[e.jsx("div",{className:"w-20 h-20 bg-success-100 text-success-600 rounded-full flex items-center justify-center mx-auto mb-6",children:e.jsx("svg",{className:"w-10 h-10",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"3",d:"M5 13l4 4L19 7"})})}),e.jsx("h2",{className:"text-3xl font-black text-default-900",children:"All Set!"}),e.jsxs("p",{className:"text-default-500 mt-2",children:["Account for ",e.jsx("b",{children:a.account?.username})," is now active."]}),e.jsx("button",{type:"button",onClick:()=>window.location.reload(),className:"mt-8 px-8 py-3 bg-info-600 text-card font-bold rounded-xl hover:bg-info-700 transition-all shadow-lg active:scale-95",children:"Go to Dashboard"})]})})})}};function he(){const{data:t,setStepData:a}=v(),s=t?.planselect?.plan||"free";return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("h2",{className:"text-xl font-bold",children:"Choose your path"}),e.jsx("p",{className:"text-default-500",children:"Free plans skip the payment step entirely."})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("button",{type:"button",onClick:()=>a("planselect",{plan:"free"}),className:`p-6 border-2 rounded-2xl transition-all text-left ${s==="free"?"border-info-600 bg-info-50":"border-default-200"}`,children:[e.jsx("span",{className:"text-2xl",children:"🌱"}),e.jsx("div",{className:"font-black mt-2",children:"Free Plan"}),e.jsx("div",{className:"text-sm text-default-500",children:"$0 / month"})]}),e.jsxs("button",{type:"button",onClick:()=>a("planselect",{plan:"pro"}),className:`p-6 border-2 rounded-2xl transition-all text-left ${s==="pro"?"border-info-600 bg-info-50":"border-default-200"}`,children:[e.jsx("span",{className:"text-2xl",children:"🚀"}),e.jsx("div",{className:"font-black mt-2",children:"Pro Plan"}),e.jsx("div",{className:"text-sm text-default-500",children:"$19 / month"})]})]})]})}const G={name:"Hidden Step",render:()=>{const t=[{id:"planselect",label:"Select Plan",component:e.jsx(he,{})},{id:"payment",label:"Payment Details",isHidden:a=>a.data?.planselect?.plan!=="pro",component:e.jsxs("div",{className:"p-8 border-2 border-dashed border-default-200 rounded-2xl bg-default-50",children:[e.jsx("h3",{className:"font-bold mb-4 text-info-800",children:"Secure Payment"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"h-10 bg-default-200 rounded-lg w-full animate-pulse"}),e.jsx("div",{className:"h-10 bg-default-200 rounded-lg w-1/2 animate-pulse"})]})]}),validate:a=>!0},{id:"confirm",label:"Final Review",component:e.jsxs("div",{className:"bg-success-50 p-6 rounded-2xl border border-success-100",children:[e.jsx("h3",{className:"font-bold text-success-800",children:"Ready to Launch!"}),e.jsxs("p",{className:"text-sm text-success-700 mt-2",children:["You've selected the ",e.jsx("b",{children:"PRO"})," plan. Click finish to start your subscription."]})]}),renderContent:a=>{const s=a.data?.planselect?.plan==="pro";return e.jsxs("div",{className:`p-8 rounded-2xl border ${s?"bg-info-50 border-info-100":"bg-success-50 border-success-100"}`,children:[e.jsx("h3",{className:"font-bold",children:"Summary"}),e.jsxs("p",{children:["You are signing up for the"," ",e.jsx("b",{className:"uppercase",children:a.data.planselect?.plan||"free"})," ","plan."]})]})}}];return e.jsx("div",{className:"max-w-3xl mx-auto my-10 shadow-2xl rounded-[2.5rem] overflow-hidden border border-default-100 bg-card",children:e.jsx(l,{steps:t,initialData:{planselect:{plan:"free"}},headerClassName:"p-8 bg-card border-b",contentClassName:"p-10 min-h-[350px]",onSubmit:async a=>{console.log("Final Submission Data:",a),await new Promise(s=>setTimeout(s,1e3))},successComponent:e.jsxs("div",{className:"text-center py-10",children:[e.jsx("div",{className:"text-5xl mb-4",children:"🎉"}),e.jsx("h2",{className:"text-2xl font-black",children:"Welcome Aboard!"}),e.jsx("p",{className:"text-default-500",children:"Your account is being prepared."})]})})})}},ge=()=>e.jsxs("div",{className:"space-y-4 p-6 bg-info-50/50 rounded-xl border border-info-100",children:[e.jsx("p",{className:"text-info-800",children:"Welcome! This wizard will guide you through your profile setup."}),e.jsxs("ul",{className:"list-disc ml-5 text-sm text-info-700 space-y-1",children:[e.jsx("li",{children:"Setup your username"}),e.jsx("li",{children:"Choose account type"}),e.jsx("li",{children:"Review and Finish"})]})]}),ve=()=>{const{getStepData:t,setStepData:a}=v(),s=t("profile")||{username:"",accountType:"standard"};return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"group",children:[e.jsx("p",{className:"block text-sm font-bold text-default-700 mb-2",children:"Username *"}),e.jsx("input",{className:"w-full border-2 border-default-200 rounded-xl p-3 focus:border-info-500 focus:ring-4 focus:ring-info-50 transition-all outline-none",placeholder:"e.g. johndoe123",value:s.username||"",onChange:n=>a("profile",{...s,username:n.target.value})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"block text-sm font-bold text-default-700 mb-2",children:"Account Type"}),e.jsxs("select",{className:"w-full border-2 border-default-200 rounded-xl p-3 outline-none",value:s.accountType,onChange:n=>a("profile",{...s,accountType:n.target.value}),children:[e.jsx("option",{value:"standard",children:"Standard (Free)"}),e.jsx("option",{value:"pro",children:"Pro (Premium Features)"})]})]})]})},Ne=[{id:"welcome",label:"Welcome",component:e.jsx(ge,{})},{id:"profile",label:"Profile",component:e.jsx(ve,{}),validate:t=>!!t.getStepData("profile")?.username},{id:"pro-features",label:"Pro Config",component:e.jsxs("div",{className:"p-8 bg-purple-50 rounded-2xl border-2 border-purple-200 text-center",children:[e.jsx("span",{className:"text-4xl mb-4 block",children:"🚀"}),e.jsx("h3",{className:"text-purple-900 font-bold text-lg",children:"Pro Features Unlocked"}),e.jsx("p",{className:"text-purple-700 text-sm mt-2",children:"You selected the Pro account type."})]}),isHidden:t=>t.getStepData("profile")?.accountType!=="pro"},{id:"security",label:"Security",component:e.jsx("div",{className:"p-4 bg-default-50 rounded-lg",children:"Standard security protocols will be applied to your account."})},{id:"summary",label:"Finish",component:e.jsx("div",{className:"text-default-600",children:"Please review all information. Click Finish to complete your registration."})}],J={render:()=>e.jsx("div",{className:"min-h-screen bg-default-100 py-12 px-4",children:e.jsx("div",{className:"max-w-4xl mx-auto bg-card rounded-3xl shadow-2xl shadow-default-200/50 overflow-hidden",children:e.jsxs(l,{steps:Ne,onSubmit:async t=>{console.log("Submitting to API...",t),await new Promise(a=>setTimeout(a,1500))},children:[e.jsx("div",{className:"p-8 border-b bg-default-50/50",children:e.jsx(l.Header,{})}),e.jsx("div",{className:"p-8 md:p-12 min-h-[450px]",children:e.jsx(l.Content,{children:t=>{if(t.isSubmitted)return e.jsxs("div",{className:"flex flex-col items-center justify-center text-center py-10 animate-in zoom-in duration-500",children:[e.jsx("div",{className:"w-24 h-24 bg-success-100 text-success-600 rounded-full flex items-center justify-center mb-6 shadow-inner",children:e.jsx("svg",{className:"w-12 h-12",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",strokeWidth:"3","aria-hidden":"true",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M5 13l4 4L19 7"})})}),e.jsx("h2",{className:"text-4xl font-black text-default-900 mb-2",children:"Success!"}),e.jsx("p",{className:"text-default-500 text-lg max-w-sm",children:"Your account has been created. Redirecting you to your dashboard..."}),e.jsx("button",{type:"button",onClick:()=>window.location.reload(),className:"mt-10 px-8 py-3 bg-default-900 text-card rounded-xl font-bold hover:bg-black transition-colors",children:"Back to Start"})]});const a=t.statusMap[t.currentStep.id]==="error";return e.jsxs("div",{className:"animate-in fade-in slide-in-from-bottom-4 duration-700",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-8",children:[e.jsx("h2",{className:"text-3xl font-black text-default-900",children:t.currentStep.label}),a&&e.jsx("span",{className:"px-3 py-1 bg-red-50 text-red-600 text-xs font-black rounded-full border border-red-200 uppercase tracking-tight animate-error-pop",children:"● Required"},`error-${t.currentStepIndex}`)]}),e.jsx("div",{className:"transition-all duration-300",children:t.currentStep.component})]})}})}),e.jsx(l.Actions,{children:t=>t.isSubmitted?null:e.jsxs("div",{className:"flex justify-between items-center p-8 bg-default-50 border-t",children:[e.jsx("button",{type:"button",onClick:t.back,disabled:t.currentStepIndex===0||t.isLoading,className:"px-8 py-3 text-sm font-bold text-default-500 hover:text-default-900 disabled:opacity-30 transition-colors",children:"Back"}),e.jsx("button",{type:"button",onClick:t.next,disabled:t.isLoading,className:"px-10 py-3 bg-info-600 text-card rounded-2xl font-black shadow-lg shadow-info-200 hover:bg-info-700 active:scale-95 transition-all disabled:bg-default-300",children:t.isLoading?e.jsxs("span",{className:"flex items-center gap-2",children:[e.jsxs("svg",{className:"animate-spin h-4 w-4 text-card",fill:"none",viewBox:"0 0 24 24","aria-hidden":"true",children:[e.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),e.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}),"Processing"]}):t.currentStepIndex===t.steps.length-1?"Finish":"Continue"})]})})]})})})},we=[{id:"welcome",label:"Start",component:e.jsx("div",{className:"p-10 bg-info-50 rounded-2xl text-info-700 font-medium text-center",children:"Ready to begin? Click Next."})},{id:"editor",label:"Document Editor",component:e.jsx("textarea",{className:"w-full h-32 border-2 border-default-100 rounded-xl p-4 focus:border-info-500 outline-none transition-all",placeholder:"Start typing..."}),onCancel:async t=>{console.log("Cleaning up draft...")},onPause:async t=>{console.log("Saving progress to cloud...")},onResume:()=>{console.log("Resumed. Welcome back!")}},{id:"final",label:"Finish",component:e.jsx("div",{className:"p-10 bg-default-50 rounded-2xl text-default-500 text-center",children:"Review your info and click Finish."})}],X={render:()=>e.jsx("div",{className:"min-h-screen bg-default-100 p-4 md:p-12",children:e.jsx("div",{className:"max-w-6xl mx-auto bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-card",children:e.jsx(l,{steps:we,onSubmit:async t=>{await new Promise(a=>setTimeout(a,1e3)),console.log(t)},children:e.jsx("div",{className:"flex flex-col md:flex-row min-h-[600px]",children:e.jsxs("div",{className:"flex-1 flex flex-col bg-card",children:[e.jsx("div",{className:"p-8 border-b border-default-50 flex justify-between items-center",children:e.jsx(l.Header,{})}),e.jsx("div",{className:"p-8 md:p-12 relative flex-1",children:e.jsx(l.Content,{children:t=>{if(t.isSubmitted)return e.jsxs("div",{className:"flex flex-col items-center justify-center h-full text-center animate-in zoom-in duration-500 py-10",children:[e.jsx("div",{className:"w-20 h-20 bg-success-500 text-card rounded-full flex items-center justify-center mb-6 shadow-lg shadow-success-200",children:"✓"}),e.jsx("h2",{className:"text-3xl font-black text-default-900",children:"All Finished!"}),e.jsx("button",{type:"button",onClick:()=>window.location.reload(),className:"mt-8 px-8 py-3 bg-default-900 text-card rounded-2xl font-bold",children:"Restart"})]});const a=t.statusMap[t.currentStep.id]==="error";return e.jsxs("div",{className:"relative h-full",children:[t.isPaused&&e.jsxs("div",{className:"absolute inset-0 z-50 flex flex-col items-center justify-center bg-card/60 backdrop-blur-md rounded-2xl animate-in fade-in duration-300",children:[e.jsx("div",{className:"bg-warning-100 text-warning-600 p-4 rounded-full mb-4",children:e.jsx("span",{className:"text-2xl font-bold",children:"‖"})}),e.jsx("h3",{className:"text-2xl font-black text-warning-700 tracking-tight",children:"Session Paused"}),e.jsx("p",{className:"text-warning-600/80 font-medium",children:"Click resume to continue"})]}),e.jsxs("div",{className:`transition-all duration-500 h-full ${t.isPaused?"opacity-20 grayscale pointer-events-none":"opacity-100"}`,children:[e.jsxs("div",{className:"flex items-center gap-4 mb-10",children:[e.jsx("h2",{className:"text-4xl font-black tracking-tight text-default-900",children:t.currentStep.label}),a&&e.jsx("span",{className:"px-3 py-1 bg-red-100 text-red-600 text-[10px] font-black rounded-full animate-shake uppercase",children:"Required"},t.currentStepIndex)]}),e.jsx("div",{className:"h-full",children:t.currentStep.component})]})]})}})}),e.jsx(l.Actions,{children:t=>{if(t.isSubmitted)return null;const a=t.currentStepIndex===t.steps.length-1;return e.jsx("div",{className:"p-8 bg-default-50/50 border-t border-default-100",children:e.jsxs("div",{className:"flex flex-row items-center justify-between gap-4 max-w-full",children:[e.jsx("div",{className:"flex-1",children:!a&&e.jsx("button",{type:"button",onClick:()=>confirm("Reset progress?")&&t.reset(),disabled:t.isLoading,className:"px-4 py-2 text-sm font-black text-red-400 hover:text-red-600 transition-colors disabled:opacity-50",children:t.isLoading?"Processing...":"Cancel"})}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{type:"button",onClick:t.togglePause,disabled:t.isLoading,className:`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border-2 transition-all whitespace-nowrap ${t.isPaused?"bg-warning-500 border-warning-500 text-card shadow-lg shadow-warning-100":"bg-card border-default-200 text-default-500 hover:border-default-300"}`,children:t.isPaused?"▶ Resume":"Pause"}),e.jsx("button",{type:"button",onClick:t.next,disabled:t.isLoading||t.isPaused,className:"px-10 py-2.5 bg-info-600 text-card rounded-xl font-black shadow-xl shadow-info-100 hover:bg-info-700 active:scale-95 transition-all disabled:bg-default-200 min-w-[140px]",children:t.isLoading?"Processing...":a?"Finish":"Next Step"})]})]})})}})]})})})})})};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {},
  parameters: {
    docs: {
      source: {
        code: \`import { Stepper, type StepConfig } from '@d4ai/x1compoenents/navigation';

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
}\`
      }
    }
  }
}`,..._.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    labelPosition: 'beside'
  }
}`,...$.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <div className="space-y-10">\r
      <div>\r
        <h3 className="mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider">\r
          buttonLayout: "start"\r
        </h3>\r
        <Stepper {...args} buttonLayout="start" className="border rounded-xl shadow-sm" />\r
      </div>\r
      <div>\r
        <h3 className="mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider">\r
          buttonLayout: "between"\r
        </h3>\r
        <Stepper {...args} buttonLayout="between" className="border rounded-xl shadow-sm" />\r
      </div>\r
      <div>\r
        <h3 className="mb-5 font-bold text-slate-400 text-sm uppercase tracking-wider">\r
          buttonLayout: "end"\r
        </h3>\r
        <Stepper {...args} buttonLayout="end" className="border rounded-xl shadow-sm" />\r
      </div>\r
    </div>,
  parameters: {
    docs: {
      source: {
        code: \`import { Stepper, type StepConfig } from '@d4ai/x1compoenents/navigation';

const steps: StepConfig[] = [
  { id: 'details', label: 'Details', component: <div>Details</div> },
  { id: 'review', label: 'Review', component: <div>Review</div> },
  { id: 'confirm', label: 'Confirm', component: <div>Confirm</div> },
];

export function StepperButtonAlignmentExample() {
  return <Stepper steps={steps} buttonLayout="between" />;
}\`
      }
    }
  }
}`,...H.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    nextText: 'Proceed',
    backText: 'Go Previous',
    finishText: 'Complete Setup'
  }
}`,...W.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    startingStepIndex: 1
  }
}`,...z.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    className: 'border-2 border-info-500 rounded-2xl overflow-hidden',
    headerClassName: 'bg-info-50 p-6',
    contentClassName: 'p-20 bg-card italic',
    actionsClassName: 'bg-info-50 p-6'
  }
}`,...O.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'MultiStepForm',
  render: () => {
    const handleSubmit = async (allData: MyStepperData, ctx: StepperContext<MyStepperData>) => {
      console.log('Submitting:', allData);
      await new Promise(res => setTimeout(res, 1500));
      if (allData.profile?.fullName?.toLowerCase() === 'visitor') {
        ctx.setStatus('profile', 'error');
        throw new Error('PROFILE_ISSUE: Visitors cannot register.');
      }
    };
    const advancedSteps: StepConfig<MyStepperData>[] = [{
      id: 'account',
      label: 'Account Details',
      component: <AccountForm />,
      // Validation returns false -> sets statusMap['account'] to 'error'
      validate: ctx => !!(ctx.data as PauseType)?.account?.username
    }, {
      id: 'profile',
      label: 'Personal Info',
      component: <ProfileForm />,
      validate: ctx => !!(ctx.data as ProfileTypeStep)?.profile?.fullName
    }, {
      id: 'review',
      label: 'Review',
      component: <ReviewStep />
    }];
    return <div className="max-w-4xl mx-auto shadow-2xl rounded-[2rem] overflow-hidden border border-default-100">\r
        <Stepper<MyStepperData> steps={advancedSteps} onSubmit={handleSubmit} labelPosition="below" backText="Go Back" nextText="Next Step" finishText="Confirm & Sign Up" headerClassName="p-8 bg-default-50/50 border-b" contentClassName="p-10 min-h-[400px]" successComponent={_finalData => <div className="text-center space-y-4 py-10">\r
              <div className="text-6xl mb-4">🚀</div>\r
              <h2 className="text-3xl font-black text-default-900">Registration Complete!</h2>\r
              <p className="text-default-500 max-w-sm mx-auto font-medium">\r
                Thank you for signing up. Your dashboard is now ready.\r
              </p>\r
              <button type="button" onClick={() => window.location.reload()} className="bg-info-600 hover:bg-info-700 text-card px-10 py-3 rounded-xl font-bold transition-all shadow-lg">\r
                Launch Dashboard\r
              </button>\r
            </div>} errorComponent={err => <StepperErrorDisplay err={err instanceof Error ? err.message : String(err)} />} />\r
      </div>;
  }
}`,...Y.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Pause & Resume',
  render: () => {
    const pauseSteps: StepConfig[] = [{
      id: 'account',
      label: 'Account Details',
      component: <AccountForm />
    }, {
      id: 'profile',
      label: 'Personal Info',
      renderContent: ctx => {
        if (ctx.isPaused) {
          return <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-warning-200 bg-warning-50 rounded-3xl animate-in fade-in zoom-in duration-300">\r
                <div className="text-4xl mb-4">⏸️</div>\r
                <h3 className="text-xl font-black text-warning-900">Verification Paused</h3>\r
                <p className="text-warning-700 text-sm mt-2 text-center max-w-xs">\r
                  Your progress is saved. Please verify your details before continuing to the final\r
                  step.\r
                </p>\r
              </div>;
        }
        return <ProfileForm />;
      },
      onPause: async () => {
        await new Promise(res => setTimeout(res, 800));
      },
      onResume: async () => {
        await new Promise(res => setTimeout(res, 800));
      }
    }, {
      id: 'review',
      label: 'Review',
      component: <ReviewStep />
    }];
    return <div className="max-w-4xl mx-auto shadow-2xl rounded-[2rem] overflow-hidden border border-default-100">\r
        <Stepper steps={pauseSteps}
      // Prefilled username/password for Step 1
      initialData={{
        account: {
          username: 'johndoe_dev',
          password: 'securePassword123'
        }
      }} startingStepIndex={1} labelPosition="below" headerClassName="p-8 bg-default-50/50 border-b" contentClassName="p-10 min-h-[400px]"
      // Success Component for the final transition
      successComponent={(finalData: PauseType) => <div className="text-center py-16 animate-in fade-in slide-in-from-bottom-4 duration-700">\r
              <div className="w-20 h-20 bg-success-100 text-success-600 rounded-full flex items-center justify-center mx-auto mb-6">\r
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">\r
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />\r
                </svg>\r
              </div>\r
              <h2 className="text-3xl font-black text-default-900">All Set!</h2>\r
              <p className="text-default-500 mt-2">\r
                Account for <b>{finalData.account?.username}</b> is now active.\r
              </p>\r
              <button type="button" onClick={() => window.location.reload()} className="mt-8 px-8 py-3 bg-info-600 text-card font-bold rounded-xl hover:bg-info-700 transition-all shadow-lg active:scale-95">\r
                Go to Dashboard\r
              </button>\r
            </div>} />\r
      </div>;
  }
}`,...U.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Hidden Step',
  render: () => {
    const steps: StepConfig[] = [{
      id: 'planselect',
      label: 'Select Plan',
      component: <PlanSelector />
    }, {
      id: 'payment',
      label: 'Payment Details',
      /**\r
       * IS_HIDDEN LOGIC:\r
       * Accesses the context data. If plan is 'free', this step\r
       * returns true for isHidden, causing the Stepper to\r
       * remove it from the header and skip it during navigation.\r
       */
      isHidden: ctx => (ctx.data as PlanType)?.planselect?.plan !== 'pro',
      component: <div className="p-8 border-2 border-dashed border-default-200 rounded-2xl bg-default-50">\r
            <h3 className="font-bold mb-4 text-info-800">Secure Payment</h3>\r
            <div className="space-y-3">\r
              <div className="h-10 bg-default-200 rounded-lg w-full animate-pulse" />\r
              <div className="h-10 bg-default-200 rounded-lg w-1/2 animate-pulse" />\r
            </div>\r
          </div>,
      validate: _ctx => {
        // Only validate if we aren't hidden (redundancy check)
        return true;
      }
    }, {
      id: 'confirm',
      label: 'Final Review',
      component: <div className="bg-success-50 p-6 rounded-2xl border border-success-100">\r
            <h3 className="font-bold text-success-800">Ready to Launch!</h3>\r
            <p className="text-sm text-success-700 mt-2">\r
              You've selected the <b>PRO</b> plan. Click finish to start your subscription.\r
            </p>\r
          </div>,
      // We can also use isHidden to change the content of the LAST step
      renderContent: ctx => {
        const isPro = (ctx.data as PlanType)?.planselect?.plan === 'pro';
        return <div className={\`p-8 rounded-2xl border \${isPro ? 'bg-info-50 border-info-100' : 'bg-success-50 border-success-100'}\`}>\r
              <h3 className="font-bold">Summary</h3>\r
              <p>\r
                You are signing up for the{' '}\r
                <b className="uppercase">{(ctx.data as PlanType).planselect?.plan || 'free'}</b>{' '}\r
                plan.\r
              </p>\r
            </div>;
      }
    }];
    return <div className="max-w-3xl mx-auto my-10 shadow-2xl rounded-[2.5rem] overflow-hidden border border-default-100 bg-card">\r
        <Stepper steps={steps} initialData={{
        planselect: {
          plan: 'free'
        }
      }} headerClassName="p-8 bg-card border-b" contentClassName="p-10 min-h-[350px]" onSubmit={async data => {
        console.log('Final Submission Data:', data);
        await new Promise(r => setTimeout(r, 1000));
      }} successComponent={<div className="text-center py-10">\r
              <div className="text-5xl mb-4">🎉</div>\r
              <h2 className="text-2xl font-black">Welcome Aboard!</h2>\r
              <p className="text-default-500">Your account is being prepared.</p>\r
            </div>} />\r
      </div>;
  }
}`,...G.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <div className="min-h-screen bg-default-100 py-12 px-4">\r
      <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-2xl shadow-default-200/50 overflow-hidden">\r
        <Stepper steps={steps} onSubmit={async data => {
        console.log('Submitting to API...', data);
        await new Promise(resolve => setTimeout(resolve, 1500));
      }}>\r
          <div className="p-8 border-b bg-default-50/50">\r
            <Stepper.Header />\r
          </div>\r
\r
          <div className="p-8 md:p-12 min-h-[450px]">\r
            <Stepper.Content>\r
              {ctx => {
              if (ctx.isSubmitted) {
                return <div className="flex flex-col items-center justify-center text-center py-10 animate-in zoom-in duration-500">\r
                      <div className="w-24 h-24 bg-success-100 text-success-600 rounded-full flex items-center justify-center mb-6 shadow-inner">\r
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3" aria-hidden="true">\r
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />\r
                        </svg>\r
                      </div>\r
                      <h2 className="text-4xl font-black text-default-900 mb-2">Success!</h2>\r
                      <p className="text-default-500 text-lg max-w-sm">\r
                        Your account has been created. Redirecting you to your dashboard...\r
                      </p>\r
                      <button type="button" onClick={() => window.location.reload()} className="mt-10 px-8 py-3 bg-default-900 text-card rounded-xl font-bold hover:bg-black transition-colors">\r
                        Back to Start\r
                      </button>\r
                    </div>;
              }
              const hasError = ctx.statusMap[ctx.currentStep.id] === 'error';
              return <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">\r
                    <div className="flex items-center gap-4 mb-8">\r
                      <h2 className="text-3xl font-black text-default-900">\r
                        {ctx.currentStep.label}\r
                      </h2>\r
\r
                      {hasError && <span key={\`error-\${ctx.currentStepIndex}\`} className="px-3 py-1 bg-red-50 text-red-600 text-xs font-black rounded-full border border-red-200 uppercase tracking-tight animate-error-pop">\r
                          ● Required\r
                        </span>}\r
                    </div>\r
                    <div className="transition-all duration-300">{ctx.currentStep.component}</div>\r
                  </div>;
            }}\r
            </Stepper.Content>\r
          </div>\r
\r
          <Stepper.Actions>\r
            {ctx => {
            if (ctx.isSubmitted) return null;
            return <div className="flex justify-between items-center p-8 bg-default-50 border-t">\r
                  <button type="button" onClick={ctx.back} disabled={ctx.currentStepIndex === 0 || ctx.isLoading} className="px-8 py-3 text-sm font-bold text-default-500 hover:text-default-900 disabled:opacity-30 transition-colors">\r
                    Back\r
                  </button>\r
                  <button type="button" onClick={ctx.next} disabled={ctx.isLoading} className="px-10 py-3 bg-info-600 text-card rounded-2xl font-black shadow-lg shadow-info-200 hover:bg-info-700 active:scale-95 transition-all disabled:bg-default-300">\r
                    {ctx.isLoading ? <span className="flex items-center gap-2">\r
                        <svg className="animate-spin h-4 w-4 text-card" fill="none" viewBox="0 0 24 24" aria-hidden="true">\r
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>\r
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>\r
                        </svg>\r
                        Processing\r
                      </span> : ctx.currentStepIndex === ctx.steps.length - 1 ? 'Finish' : 'Continue'}\r
                  </button>\r
                </div>;
          }}\r
          </Stepper.Actions>\r
        </Stepper>\r
      </div>\r
    </div>
}`,...J.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <div className="min-h-screen bg-default-100 p-4 md:p-12">\r
      <div className="max-w-6xl mx-auto bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-card">\r
        <Stepper steps={pauseSteps} onSubmit={async d => {
        await new Promise(r => setTimeout(r, 1000));
        console.log(d);
      }}>\r
          {/* THE MAIN FLEX CONTAINER */}\r
          <div className="flex flex-col md:flex-row min-h-[600px]">\r
            {/* MAIN CONTENT AREA */}\r
            <div className="flex-1 flex flex-col bg-card">\r
              {/* Header (Optional top progress bar) */}\r
              <div className="p-8 border-b border-default-50 flex justify-between items-center">\r
                <Stepper.Header />\r
              </div>\r
\r
              {/* Body */}\r
              <div className="p-8 md:p-12 relative flex-1">\r
                <Stepper.Content>\r
                  {ctx => {
                  if (ctx.isSubmitted) return <div className="flex flex-col items-center justify-center h-full text-center animate-in zoom-in duration-500 py-10">\r
                          <div className="w-20 h-20 bg-success-500 text-card rounded-full flex items-center justify-center mb-6 shadow-lg shadow-success-200">\r
                            ✓\r
                          </div>\r
                          <h2 className="text-3xl font-black text-default-900">All Finished!</h2>\r
                          <button type="button" onClick={() => window.location.reload()} className="mt-8 px-8 py-3 bg-default-900 text-card rounded-2xl font-bold">\r
                            Restart\r
                          </button>\r
                        </div>;
                  const hasError = ctx.statusMap[ctx.currentStep.id] === 'error';
                  return <div className="relative h-full">\r
                        {/* Pause Overlay */}\r
                        {ctx.isPaused && <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-card/60 backdrop-blur-md rounded-2xl animate-in fade-in duration-300">\r
                            <div className="bg-warning-100 text-warning-600 p-4 rounded-full mb-4">\r
                              <span className="text-2xl font-bold">‖</span>\r
                            </div>\r
                            <h3 className="text-2xl font-black text-warning-700 tracking-tight">\r
                              Session Paused\r
                            </h3>\r
                            <p className="text-warning-600/80 font-medium">\r
                              Click resume to continue\r
                            </p>\r
                          </div>}\r
\r
                        <div className={\`transition-all duration-500 h-full \${ctx.isPaused ? 'opacity-20 grayscale pointer-events-none' : 'opacity-100'}\`}>\r
                          <div className="flex items-center gap-4 mb-10">\r
                            <h2 className="text-4xl font-black tracking-tight text-default-900">\r
                              {ctx.currentStep.label}\r
                            </h2>\r
                            {hasError && <span key={ctx.currentStepIndex} className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-black rounded-full animate-shake uppercase">\r
                                Required\r
                              </span>}\r
                          </div>\r
\r
                          <div className="h-full">{ctx.currentStep.component}</div>\r
                        </div>\r
                      </div>;
                }}\r
                </Stepper.Content>\r
              </div>\r
\r
              {/* Actions */}\r
              <Stepper.Actions>\r
                {ctx => {
                if (ctx.isSubmitted) return null;
                const isLast = ctx.currentStepIndex === ctx.steps.length - 1;
                return <div className="p-8 bg-default-50/50 border-t border-default-100">\r
                      <div className="flex flex-row items-center justify-between gap-4 max-w-full">\r
                        <div className="flex-1">\r
                          {!isLast && <button type="button" onClick={() => confirm('Reset progress?') && ctx.reset()} disabled={ctx.isLoading} className="px-4 py-2 text-sm font-black text-red-400 hover:text-red-600 transition-colors disabled:opacity-50">\r
                              {ctx.isLoading ? 'Processing...' : 'Cancel'}\r
                            </button>}\r
                        </div>\r
\r
                        <div className="flex items-center gap-3">\r
                          <button type="button" onClick={ctx.togglePause} disabled={ctx.isLoading} className={\`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border-2 transition-all whitespace-nowrap \${ctx.isPaused ? 'bg-warning-500 border-warning-500 text-card shadow-lg shadow-warning-100' : 'bg-card border-default-200 text-default-500 hover:border-default-300'}\`}>\r
                            {ctx.isPaused ? '▶ Resume' : 'Pause'}\r
                          </button>\r
\r
                          <button type="button" onClick={ctx.next} disabled={ctx.isLoading || ctx.isPaused} className="px-10 py-2.5 bg-info-600 text-card rounded-xl font-black shadow-xl shadow-info-100 hover:bg-info-700 active:scale-95 transition-all disabled:bg-default-200 min-w-[140px]">\r
                            {ctx.isLoading ? 'Processing...' : isLast ? 'Finish' : 'Next Step'}\r
                          </button>\r
                        </div>\r
                      </div>\r
                    </div>;
              }}\r
              </Stepper.Actions>\r
            </div>\r
          </div>\r
        </Stepper>\r
      </div>\r
    </div>
}`,...X.parameters?.docs?.source}}};const ke=["Overview","LabelBeside","ButtonAlignment","CustomButtonText","StartingStep","Styled","MultiStepForm","AdvancedPauseResume","ConditionalStep","RenderPropPatternLayout","RenderPropPauseLayout"];export{U as AdvancedPauseResume,H as ButtonAlignment,G as ConditionalStep,W as CustomButtonText,$ as LabelBeside,Y as MultiStepForm,_ as Overview,J as RenderPropPatternLayout,X as RenderPropPauseLayout,z as StartingStep,O as Styled,ke as __namedExportsOrder,Ce as default};
