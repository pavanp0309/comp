import{j as s}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-C8Le9Kzu.js";import{$ as Ie}from"./Form-BK7Q-Ldl.js";import{n as De}from"./normalizeValidationRules-aDCFdsPd.js";import{$ as H}from"./Button-C0IOv5rp.js";import{c as A}from"./cn-CEmwZijL.js";import{C as Le}from"./Checkbox-DykgqxHP.js";import{D as Oe}from"./DualList-wyqfewaH.js";import{M as Pe}from"./MultiSelect-DjKXnzLb.js";import{N as Me}from"./NumberInput-UOokn_wn.js";import{R as _e}from"./RadioGroup-B-oBKhzR.js";import{S as Be}from"./Select-ByOyMeY8.js";import{S as Ge}from"./Switch-CHTXCcsH.js";import{T as $e}from"./Textarea-B-mNZfRP.js";import{S as ze}from"./SearchInput-DvJiDe9x.js";import{I as We}from"./Input-CB1nvXMg.js";import{c as R,g as k}from"./classMaps-5LtDcwe_.js";import{L as X}from"./Label-DkcK5_hr.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-RYKozMHl.js";import"./clsx-B-dksMZM.js";import"./useFormValidation-CQ4EFbV7.js";import"./useFocus-BiT5Gox3.js";import"./useFocusRing-D5p0vdZR.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./usePress-DiUNUHDM.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./useFocusable-D5gnXe4-.js";import"./Checkbox-BFhpcG-f.js";import"./RSPContexts-z1I5Bp7u.js";import"./useToggleState-fLZyjf_2.js";import"./useFormReset-BNEqiOfL.js";import"./useControlledState-Dbpl-Qec.js";import"./VisuallyHidden-CcON31UI.js";import"./FieldError-D2t4E4F5.js";import"./Text-DbIon1dC.js";import"./check-CegvcdSf.js";import"./createLucideIcon-DAqQKCFp.js";import"./Input-CtE_b_FH.js";import"./ListBox-D1IIupcJ.js";import"./Collection-BmTjrHl3.js";import"./index-LHJ7jyqM.js";import"./DragAndDrop-QGm1HNdI.js";import"./useCollator-S1Td_-Dq.js";import"./scrollIntoView-v1koilcZ.js";import"./context-m5dWz-6A.js";import"./Separator-CIUBUYd7.js";import"./SelectionManager-Dp0k2QDO.js";import"./useEvent-CMMbQKZ3.js";import"./FocusScope-DdfXvHxi.js";import"./SelectionIndicator-CfWI0rf_.js";import"./inertValue-Cd5bIF6M.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./useListState-CQ5YYrNJ.js";import"./SearchField-gUR_kmIB.js";import"./Label-Cew2AAmf.js";import"./useLocalizedStringFormatter-D98AeMeK.js";import"./useTextField-BO_RI9l3.js";import"./useField-lsrg1V-K.js";import"./useDragAndDrop-ixo0gazZ.js";import"./ariaHideOutside-DbRBoZ9a.js";import"./useFilter-qmXfpnyZ.js";import"./arrow-up-DxoOTM2U.js";import"./search-BxeUNYb7.js";import"./x-XDQ8Xc9y.js";import"./Dialog-CVSvU4RY.js";import"./OverlayArrow-R_7qh4wL.js";import"./number-a7HNkVVw.js";import"./PortalProvider-CJut8jhi.js";import"./animation-i6jaHpuh.js";import"./loader-circle-r8PUFwiH.js";import"./chevron-down-D6ru2PI8.js";import"./minus-CPNj1cTm.js";import"./useNumberField-BkptzmvJ.js";import"./useSpinButton-DEHBoufz.js";import"./plus-D5VzJAM2.js";import"./RadioGroup-CE0XSRNm.js";import"./intlStrings-ZMTSFH_M.js";import"./TextField-D66NIuHV.js";const Je={base:0,sm:640,md:768,lg:1024,xl:1280,"2xl":1536};function Z(e,t,a){if(e===void 0)return a;if(typeof e!="object"||e===null)return e;const n=e,o=["2xl","xl","lg","md","sm","base"];for(const i of o)if(t>=Je[i]&&n[i]!==void 0)return n[i];return a}const pe="__default__";function Ue(e,t){const a=t??[],n=new Map;for(const r of a)n.set(r.id,{id:r.id,title:r.title,description:r.description,fields:[],config:r});const o=[],i=[];for(const r of e){if(r.type==="hidden"){i.push(r);continue}if(!r.section){o.push(r);continue}const c=n.get(r.section);if(!c){o.push(r);continue}c.fields.push(r)}const l=[];for(const r of a){const c=n.get(r.id);!c||c.fields.length===0||l.push(c)}return(o.length>0||l.length===0)&&l.unshift({id:pe,fields:o}),{hiddenFields:i,sections:l}}function j(e,t){if(!t)return!0;const a=e[t.field];return t.equals!==void 0?a===t.equals:t.notEquals!==void 0?a!==t.notEquals:t.in?t.in.includes(a):t.notIn?!t.notIn.includes(a):!0}const He="onSubmit";function he(e){return Object.values(e).some(t=>t.length>0)}function ee(e,t){const a={};for(const n of e.fields){if(n.defaultValue!==void 0){a[n.name]=n.defaultValue;continue}n.type==="checkbox"||n.type==="switch"?a[n.name]=!1:a[n.name]=""}return{...a,...t}}function Ye(e,t){return e.filter(a=>j(t,a.when))}const be=u.createContext(null);function U(){const e=u.useContext(be);if(!e)throw new Error("useFormStoreContext must be used inside FormRuntimeProvider");return e}const ge=u.createContext(null);function K(){const e=u.useContext(ge);if(!e)throw new Error("useFormMetaContext must be used inside FormRuntimeProvider");return e}const ye=u.createContext(null);function fe(){const e=u.useContext(ye);if(!e)throw new Error("useFormActionsContext must be used inside FormRuntimeProvider");return e}function ve({value:e,readOnly:t=!1,children:a}){const n=u.useMemo(()=>({schema:e.schema,readOnly:t}),[e.schema,t]),o=u.useMemo(()=>({setValue:e.setValue,setTouched:e.setTouched,validateField:e.validateField,validateForm:e.validateForm,registerField:e.registerField,handleSubmit:e.handleSubmit,reset:e.reset}),[e.setValue,e.setTouched,e.validateField,e.validateForm,e.registerField,e.handleSubmit,e.reset]);return s.jsx(be.Provider,{value:e.store,children:s.jsx(ge.Provider,{value:n,children:s.jsx(ye.Provider,{value:o,children:a})})})}ve.__docgenInfo={description:"",methods:[],displayName:"FormRuntimeProvider",props:{value:{required:!0,tsType:{name:"FormRuntimeState"},description:""},readOnly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};function Ke(e){return De(e.validation,e.label)}function Qe(e){if(typeof e!="object"||e===null)return"Invalid value";if("error"in e&&e.error){const t=e.error;if(typeof t=="object"&&t!==null&&"message"in t){const a=t.message;if(typeof a=="string"&&a.length>0)return a}}return"Invalid value"}function Se(e,t,a){const n=Ke(e);if(n.length===0)return[];const o=[];for(const i of n){if(typeof i=="function"){const r=i(t);r&&o.push(r);continue}const l=i.safeParse(t);l.success||o.push(Qe(l))}return o}function Xe(e,t){const a={};for(const n of e.fields){if(!j(t,n.when))continue;const o=Se(n,t[n.name]);o.length>0&&(a[n.name]=o)}return a}class Ze{state;listeners=new Set;constructor(t){this.state=t}getState=()=>this.state;setState=t=>{this.state={...this.state,...t};for(const a of this.listeners)a()};subscribe=t=>(this.listeners.add(t),()=>this.listeners.delete(t))}function te(e,t){if(!(e in t))return t;const{[e]:a,...n}=t;return n}function et(e,t,a){for(const n of e.fields)if(t[n.name]?.length){a.get(n.name)?.focus();return}}function tt({schema:e,initialValues:t,onSubmit:a,onValidationError:n}){const o=e.validationMode??He,i=u.useRef(new Map),l=u.useRef(null);l.current===null&&(l.current=new Ze({values:ee(e,t),errors:{},touched:{},isSubmitting:!1}));const r=l.current,c=u.useCallback(p=>e.fields.find(g=>g.name===p)?.validationMode??o,[e.fields,o]),d=u.useCallback(p=>{const{values:f,errors:g}=r.getState(),x=e.fields.find(C=>C.name===p);if(!x||!j(f,x.when)){const C=te(p,g);return C!==g&&r.setState({errors:C}),[]}const q=Se(x,f[p]),F=q.length===0?te(p,g):{...g,[p]:q};return F!==g&&r.setState({errors:F}),q},[e.fields,r]),b=u.useCallback(()=>{const{values:p}=r.getState(),f=e.fields.filter(x=>j(p,x.when)),g=Xe({...e,fields:f},p);return r.setState({errors:g}),g},[e,r]),m=u.useCallback((p,f)=>{const{values:g}=r.getState();r.setState({values:{...g,[p]:f}}),c(p)==="onChange"&&d(p)},[c,d,r]),h=u.useCallback((p,f=!0)=>{const{touched:g}=r.getState();r.setState({touched:{...g,[p]:f}}),c(p)==="onBlur"&&d(p)},[c,d,r]),v=u.useCallback((p,f)=>{i.current.set(p,f)},[]),y=u.useCallback(async p=>{p?.preventDefault?.(),r.setState({isSubmitting:!0});try{const f=b();if(he(f)){n?.(f),et(e,f,i.current);return}const{values:g}=r.getState(),x=e.fields.filter(F=>j(g,F.when)),q=Object.fromEntries(x.map(F=>[F.name,g[F.name]]));await a(q)}finally{r.setState({isSubmitting:!1})}},[a,n,e,b,r]),S=u.useCallback(()=>{r.setState({values:ee(e,t),errors:{},touched:{}})},[e,t,r]);return{schema:e,store:r,setValue:m,setTouched:h,validateField:d,validateForm:b,registerField:v,handleSubmit:y,reset:S}}function at(e){return e==="left"?"justify-start":e==="between"?"justify-between":"justify-end"}function xe({actions:e,onCancel:t,cancelLabel:a="Cancel",onReset:n,resetLabel:o="Reset"}){const{readOnly:i}=K(),l=U(),r=u.useSyncExternalStore(l.subscribe,()=>l.getState().isSubmitting,()=>!1);if(i)return null;const c=e?.align??"right",d=e?.sticky??!1,b=e?.submitLabel??"Submit",m=e?.submittingLabel??"Submitting…";return s.jsxs("div",{className:A("mt-6 flex items-center gap-2",at(c),d&&"sticky bottom-0 z-10 border-t border-border bg-background py-3 backdrop-blur-sm"),"data-form-actions":!0,"data-sticky":d||void 0,"data-align":c,children:[n&&s.jsx(H,{type:"button",className:"inline-flex cursor-pointer items-center rounded-md border border-border bg-muted px-4 py-2 text-sm font-medium text-default transition data-[hovered]:opacity-90 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",isDisabled:r,onPress:n,children:o}),t&&s.jsx(H,{type:"button",className:"inline-flex cursor-pointer items-center rounded-md border border-border bg-muted px-4 py-2 text-sm font-medium text-default transition data-[hovered]:opacity-90 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",isDisabled:r,onPress:t,children:a}),s.jsx(H,{type:"submit",className:"inline-flex cursor-pointer items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition data-[hovered]:opacity-90 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",isDisabled:r,children:r?m:b})]})}xe.__docgenInfo={description:"",methods:[],displayName:"FormActions",props:{actions:{required:!1,tsType:{name:"FormActionsConfig"},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},cancelLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Cancel'",computed:!1}},onReset:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},resetLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Reset'",computed:!1}}}};function Fe({formId:e,schema:t,hasSubmitted:a}){const n=U(),o=u.useSyncExternalStore(n.subscribe,()=>n.getState().errors,()=>({})),i=t.feedback?.errorSummary;if(!(i?.enabled??!1)||!a||!he(o))return null;const r=i?.title??"Please fix the following fields",c=new Map(t.fields.map(m=>[m.name,m.label])),d=Object.entries(o).filter(([,m])=>m.length>0).map(([m,h])=>({fieldName:m,label:c.get(m)??m,message:h[0]??"Invalid value"})),b=m=>{const h=document.getElementById(`${e}-${m}`);if(h){h.focus();return}const v=document.querySelector(`[name="${m}"]`);v&&v.focus()};return s.jsxs("div",{className:"mb-4 rounded-md border border-error bg-error-50 p-3",role:"alert",children:[s.jsx("p",{className:"text-sm font-semibold text-error",children:r}),s.jsx("ul",{className:"mt-2 list-disc space-y-1 pl-4",children:d.map(m=>s.jsx("li",{children:s.jsxs("button",{type:"button",className:"text-left text-sm text-error underline underline-offset-2",onClick:()=>b(m.fieldName),children:[m.label,": ",m.message]})},m.fieldName))})]})}Fe.__docgenInfo={description:"",methods:[],displayName:"FormErrorSummary",props:{formId:{required:!0,tsType:{name:"string"},description:""},schema:{required:!0,tsType:{name:"FormSchema"},description:""},hasSubmitted:{required:!0,tsType:{name:"boolean"},description:""}}};function nt(e,t){const a=`${e}-${t}`,n=`${a}-description`;return{inputId:a,descriptionId:n}}function rt(e){const{registerField:t}=fe();return u.useCallback(a=>{t(e,a)},[e,t])}const ae=[];function st(e){const t=U(),{setValue:a,setTouched:n}=fe(),o=u.useSyncExternalStore(t.subscribe,()=>t.getState().values[e],()=>{}),i=u.useSyncExternalStore(t.subscribe,()=>t.getState().errors[e]??ae,()=>ae),l=u.useSyncExternalStore(t.subscribe,()=>!!t.getState().touched[e],()=>!1);return u.useMemo(()=>({value:o,errors:i,touched:l,setValue:r=>a(e,r),setTouched:(r=!0)=>n(e,r)}),[o,i,l,e,a,n])}function we({field:e,label:t,inputId:a,describedBy:n,value:o,hasError:i,errorMessage:l,onValueChange:r,onBlur:c}){return s.jsx(Le,{id:a,name:e.name,label:t,checked:!!o,onCheckedChange:d=>r(d),onBlur:c,isDisabled:e.disabled||e.readOnly,isInvalid:i,errorMessage:l,"aria-describedby":n})}we.__docgenInfo={description:"",methods:[],displayName:"checkboxRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};function Ce({field:e,describedBy:t,value:a,hasError:n,errorMessage:o,onValueChange:i,onBlur:l}){const r=(e.options??[]).map(d=>({id:String(d.value),label:d.label})),c=Array.isArray(a)?a.map(String):[];return s.jsx(Oe,{"aria-label":e.label,"aria-describedby":t,"aria-invalid":n,items:r,value:c,disabled:e.disabled||e.readOnly,autoMove:e.ui?.autoMove,errorMessage:o,leftLabel:e.ui?.leftLabel,rightLabel:e.ui?.rightLabel,onBlur:l,onChange:d=>{const b=d.map(m=>{const h=e.options?.find(v=>String(v.value)===m);return h?h.value:m});i(b)}})}Ce.__docgenInfo={description:"",methods:[],displayName:"dualListRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};function qe({field:e,inputId:t,describedBy:a,value:n,hasError:o,errorMessage:i,onValueChange:l,onBlur:r}){const c=(e.options??[]).map(d=>({id:String(d.value),name:d.label,selected:Array.isArray(n)&&n.includes(d.value)}));return s.jsx(Pe,{id:t,items:c,placeholder:e.placeholder,disabled:e.disabled||e.readOnly,"aria-label":e.label,"aria-describedby":a,isInvalid:o,errorMessage:i,onBlur:r,onValueChange:d=>{const b=d.map(m=>{const h=e.options?.find(v=>String(v.value)===m.id);return h?h.value:m.id});l(b)}})}qe.__docgenInfo={description:"",methods:[],displayName:"multiSelectRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};function Te({field:e,inputId:t,describedBy:a,value:n,hasError:o,errorMessage:i,onValueChange:l,onBlur:r}){return s.jsx(Me,{id:t,name:e.name,"aria-label":e.label,value:typeof n=="number"?n:void 0,onChange:c=>l(c),onBlur:r,placeholder:e.placeholder,isDisabled:e.disabled,isReadOnly:e.readOnly,isInvalid:o,errorMessage:i,"aria-describedby":a})}Te.__docgenInfo={description:"",methods:[],displayName:"numberRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};function Ee({field:e,label:t,inputId:a,describedBy:n,value:o,hasError:i,errorMessage:l,onValueChange:r}){return s.jsx(_e,{id:a,name:e.name,"aria-label":e.label,"aria-describedby":n,label:t,options:e.options??[],value:typeof o=="string"?o:void 0,isDisabled:e.disabled||e.readOnly,isInvalid:i,errorMessage:l,onValueChange:c=>r(c)})}Ee.__docgenInfo={description:"",methods:[],displayName:"radioRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};function Ne({field:e,inputId:t,describedBy:a,value:n,hasError:o,errorMessage:i,onValueChange:l}){return s.jsx(Be,{id:t,name:e.name,"aria-label":e.label,value:typeof n=="string"?n:void 0,onValueChange:r=>l(r),options:e.options??[],placeholder:e.placeholder,isDisabled:e.disabled||e.readOnly,isInvalid:o,errorMessage:i,"aria-describedby":a})}Ne.__docgenInfo={description:"",methods:[],displayName:"selectRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};function Re({field:e,label:t,inputId:a,describedBy:n,value:o,onValueChange:i,onBlur:l}){return s.jsx(Ge,{id:a,name:e.name,checked:!!o,onCheckedChange:r=>i(r),onBlur:l,isDisabled:e.disabled||e.readOnly,"aria-describedby":n,label:t})}Re.__docgenInfo={description:"",methods:[],displayName:"switchRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const I=e=>String(e??"");function V({field:e,inputId:t,describedBy:a,value:n,hasError:o,errorMessage:i,onValueChange:l,onBlur:r}){return e.type==="hidden"?s.jsx("input",{id:t,type:"hidden",name:e.name,value:I(n),onChange:c=>l(c.target.value),onBlur:r,disabled:e.disabled,readOnly:e.readOnly}):e.type==="textarea"?s.jsx($e,{id:t,name:e.name,"aria-label":e.label,value:I(n),onChange:c=>l(c),onBlur:r,placeholder:e.placeholder,isDisabled:e.disabled,isReadOnly:e.readOnly,isInvalid:o,errorMessage:i,"aria-describedby":a}):e.type==="search"?s.jsx(ze,{id:t,name:e.name,"aria-label":e.label,value:I(n),onChange:c=>l(c),onBlur:r,placeholder:e.placeholder,isDisabled:e.disabled,isReadOnly:e.readOnly,isInvalid:o,errorMessage:i,"aria-describedby":a}):s.jsx(We,{id:t,name:e.name,"aria-label":e.label,value:I(n),onChange:c=>l(c),onBlur:r,placeholder:e.placeholder,isDisabled:e.disabled,isReadOnly:e.readOnly,isInvalid:o,errorMessage:i,"aria-describedby":a})}V.__docgenInfo={description:"",methods:[],displayName:"textRenderer",props:{field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},label:{required:!0,tsType:{name:"ReactNode"},description:""},inputId:{required:!0,tsType:{name:"string"},description:""},describedBy:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"unknown"},description:""},hasError:{required:!0,tsType:{name:"boolean"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const ot={number:Te,select:Ne,multiselect:qe,duallist:Ce,radio:Ee,checkbox:we,switch:Re,text:V,textarea:V,search:V};function it(e){return ot[e]??V}const lt={sm:"gap-y-3",md:"gap-y-4",lg:"gap-y-6"},ct={sm:"gap-x-3",md:"gap-x-4",lg:"gap-x-6"},mt={comfortable:"space-y-2",compact:"space-y-1"};function T(e,t=1){return!e||Number.isNaN(e)?t:Math.max(1,Math.min(12,Math.floor(e)))}function ke(e,t){if(typeof e=="number")return{base:T(e,t)};const a=e;return{base:T(a?.initial??a?.base,t),sm:a?.sm?T(a.sm,t):void 0,md:a?.md?T(a.md,t):void 0,lg:a?.lg?T(a.lg,t):void 0,xl:a?.xl?T(a.xl,t):void 0}}function je({columns:e,rowGap:t,colGap:a}){const n=ke(e,1);return["grid",k.base[n.base],n.sm?k.sm[n.sm]:null,n.md?k.md[n.md]:null,n.lg?k.lg[n.lg]:null,n.xl?k.xl[n.xl]:null,lt[t],ct[a]].filter(Boolean).join(" ")}function dt(e){const t=ke(e,1);return[R.base[t.base],t.sm?R.sm[t.sm]:null,t.md?R.md[t.md]:null,t.lg?R.lg[t.lg]:null,t.xl?R.xl[t.xl]:null].filter(Boolean).join(" ")}function ut(e){return mt[e]}function pt(e){return e==="content"?"w-fit":e==="auto"?"w-auto":"w-full"}const ht=new Set(["checkbox","switch","radio"]);function bt(e){return(Array.isArray(e.validation)?e.validation:[e.validation]).some(a=>typeof a=="object"&&a!==null&&"kind"in a&&a.kind==="required")}function Y({field:e}){return s.jsxs(s.Fragment,{children:[e.label,bt(e)?s.jsx("span",{"aria-hidden":"true",className:"text-error",children:"*"}):null]})}const E=u.memo(function({formId:t,field:a,density:n,formDirection:o}){const{readOnly:i}=K(),l=i?{...a,readOnly:!0}:a,{value:r,errors:c,setValue:d,setTouched:b}=st(a.name),{inputId:m,descriptionId:h}=nt(t,a.name),v=rt(a.name),y=c.length>0,S=y?c[0]:void 0,p=a.ui?.helperText?h:void 0,f={field:l,label:s.jsx(Y,{field:a}),inputId:m,describedBy:p,value:r,hasError:y,errorMessage:S,onValueChange:d,onBlur:()=>b(!0)},g=()=>it(a.type)(f);if(a.type==="hidden")return s.jsx("div",{className:"hidden",ref:v,children:g()});const x=dt(a.ui?.colSpan),q=pt(a.ui?.width),F=ht.has(a.type),C=a.ui?.helperText;return o==="horizontal"?s.jsx("div",{className:A("relative",x,q),"data-form-field":a.name,children:s.jsxs("div",{className:"flex items-start gap-x-4",children:[s.jsx("div",{className:"w-40 shrink-0 pt-2 text-right",children:!F&&s.jsx(X,{htmlFor:m,className:"leading-none",children:s.jsx(Y,{field:a})})}),s.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[s.jsx("div",{ref:v,children:g()}),C&&s.jsx("p",{id:h,className:"text-xs text-subtle",children:C})]})]})}):s.jsxs("div",{className:A("relative",x,ut(n),q),"data-form-field":a.name,children:[!F&&s.jsx(X,{htmlFor:m,children:s.jsx(Y,{field:a})}),s.jsx("div",{ref:v,children:g()}),C&&s.jsx("p",{id:h,className:"text-xs text-subtle",children:C})]})});E.__docgenInfo={description:"",methods:[],displayName:"FormField",props:{formId:{required:!0,tsType:{name:"string"},description:""},field:{required:!0,tsType:{name:"FormFieldSchema"},description:""},density:{required:!0,tsType:{name:"union",raw:"'comfortable' | 'compact'",elements:[{name:"literal",value:"'comfortable'"},{name:"literal",value:"'compact'"}]},description:""},formDirection:{required:!0,tsType:{name:"union",raw:"'vertical' | 'horizontal'",elements:[{name:"literal",value:"'vertical'"},{name:"literal",value:"'horizontal'"}]},description:""}}};function Ve({formId:e,section:t,formLayout:a,formDirection:n,defaultDensity:o,defaultRowGap:i,defaultColGap:l}){const r=t.config?.density??o,c=t.config?.rowGap??i,d=t.config?.colGap??l,b=t.config?.columns??a?.columns;return s.jsxs("section",{"data-form-section":t.id,className:"space-y-3",children:[t.title?s.jsx("h3",{className:"text-xl font-semibold text-default",children:t.title}):null,t.description?s.jsx("p",{className:"text-sm text-subtle",children:t.description}):null,s.jsx("div",{className:A(je({columns:b,rowGap:c,colGap:d})),children:t.fields.map(m=>s.jsx(E,{formId:e,field:m,density:r,formDirection:n},m.name))})]},t.id)}Ve.__docgenInfo={description:"",methods:[],displayName:"FormSection",props:{formId:{required:!0,tsType:{name:"string"},description:""},section:{required:!0,tsType:{name:"ResolvedFormSection"},description:""},formLayout:{required:!0,tsType:{name:"union",raw:"FormLayoutConfig | undefined",elements:[{name:"FormLayoutConfig"},{name:"undefined"}]},description:""},formDirection:{required:!0,tsType:{name:"union",raw:"'vertical' | 'horizontal'",elements:[{name:"literal",value:"'vertical'"},{name:"literal",value:"'horizontal'"}]},description:""},defaultDensity:{required:!0,tsType:{name:"FormDensity"},description:""},defaultRowGap:{required:!0,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:""},defaultColGap:{required:!0,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:""}}};const Ae=u.memo(function({formId:t}){const{schema:a}=K(),n=U(),o=u.useSyncExternalStore(n.subscribe,()=>n.getState().values,()=>({})),i=a.layout,l=i?.formDirection??"vertical",r=i?.rowGap??"md",c=i?.colGap??"md",d=i?.density??"comfortable",b=Ye(a.fields,o),{sections:m,hiddenFields:h}=Ue(b,a.sections);if(m.length===0&&h.length>0)return s.jsx(s.Fragment,{children:h.map(y=>s.jsx(E,{formId:t,field:y,density:d,formDirection:l},y.name))});if(m.length===1&&m[0]?.id===pe){const y=m[0];return s.jsxs(s.Fragment,{children:[h.map(S=>s.jsx(E,{formId:t,field:S,density:d,formDirection:l},S.name)),s.jsx("div",{className:A(je({columns:i?.columns,rowGap:r,colGap:c})),"data-form-direction":l,children:(y?.fields??[]).map(S=>s.jsx(E,{formId:t,field:S,density:d,formDirection:l},S.name))})]})}return s.jsxs("div",{className:"space-y-6","data-form-direction":l,children:[h.map(y=>s.jsx(E,{formId:t,field:y,density:d,formDirection:l},y.name)),m.map(y=>s.jsx(Ve,{formId:t,section:y,formLayout:i,formDirection:l,defaultDensity:d,defaultRowGap:r,defaultColGap:c},y.id))]})});Ae.__docgenInfo={description:"",methods:[],displayName:"FormRenderer",props:{formId:{required:!0,tsType:{name:"string"},description:""}}};function N({schema:e,initialValues:t,onSubmit:a,onValidationError:n,className:o,onCancel:i,cancelLabel:l,onReset:r,resetLabel:c,readOnly:d=!1,children:b}){const m=tt({schema:e,initialValues:t,onSubmit:a,onValidationError:n}),[h,v]=u.useState(!1),y=u.useMemo(()=>e.id||"form",[e.id]),S=async f=>{v(!0),await m.handleSubmit(f)},p=r==="auto"?m.reset:r;return s.jsx(ve,{value:m,readOnly:d,children:s.jsxs(Ie,{id:y,onSubmit:S,className:o,validationBehavior:"aria",children:[s.jsx(Fe,{formId:y,schema:e,hasSubmitted:h}),s.jsx(Ae,{formId:y}),b?s.jsx("div",{className:"mt-4",children:b}):null,s.jsx(xe,{actions:e.actions,onCancel:i,cancelLabel:l,onReset:p,resetLabel:c})]})})}N.__docgenInfo={description:"",methods:[],displayName:"Form",props:{schema:{required:!0,tsType:{name:"FormSchema"},description:""},initialValues:{required:!1,tsType:{name:"Partial",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"}],raw:"Partial<FormValues>"},description:""},onSubmit:{required:!0,tsType:{name:"signature",type:"function",raw:"(values: FormValues) => Promise<void> | void",signature:{arguments:[{type:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},name:"values"}],return:{name:"union",raw:"Promise<void> | void",elements:[{name:"Promise",elements:[{name:"void"}],raw:"Promise<void>"},{name:"void"}]}}},description:""},onValidationError:{required:!1,tsType:{name:"signature",type:"function",raw:"(errors: FormErrors) => void",signature:{arguments:[{type:{name:"Record",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}],raw:"Record<string, string[]>"},name:"errors"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},cancelLabel:{required:!1,tsType:{name:"string"},description:""},onReset:{required:!1,tsType:{name:"union",raw:"(() => void) | 'auto'",elements:[{name:"unknown"},{name:"literal",value:"'auto'"}]},description:""},resetLabel:{required:!1,tsType:{name:"string"},description:""},readOnly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}}};const gt={id:"form-demo",title:"Product form",validationMode:"onSubmit",layout:{formDirection:"vertical",columns:{base:1,md:2},density:"comfortable",rowGap:"md",colGap:"md"},fields:[{name:"name",label:"Product Name",type:"text",placeholder:"Enter product name",validation:[{kind:"required",message:"Product name is required"}],ui:{colSpan:{base:1,md:2}}},{name:"category",label:"Category",type:"select",options:[{label:"Electronics",value:"electronics"},{label:"Furniture",value:"furniture"}]},{name:"plan",label:"Plan",type:"radio",defaultValue:"starter",options:[{label:"Starter",value:"starter"},{label:"Pro",value:"pro"}]},{name:"isActive",label:"Active",type:"switch",defaultValue:!0}]},yt=`import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';

const productFormSchema = defineFormSchema({
  id: 'product-form',
  title: 'Product form',
  validationMode: 'onSubmit',
  layout: {
    formDirection: 'vertical',
    columns: { base: 1, md: 2 },
    density: 'comfortable',
    rowGap: 'md',
    colGap: 'md',
  },
  fields: [
    {
      name: 'name',
      label: 'Product Name',
      type: 'text',
      placeholder: 'Enter product name',
      validation: [{ kind: 'required', message: 'Product name is required' }],
      ui: { colSpan: { base: 1, md: 2 } },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      options: [
        { label: 'Electronics', value: 'electronics' },
        { label: 'Furniture', value: 'furniture' },
      ],
    },
    {
      name: 'isActive',
      label: 'Active',
      type: 'switch',
      defaultValue: true,
    },
  ],
});

export function ProductFormExample() {
  const handleSubmit = (values: FormValues) => {
    console.log(values);
  };

  return <Form schema={productFormSchema} onSubmit={handleSubmit} />;
}`;function ft(e){return JSON.stringify(e,null,2).replace(/^(\s*)"([^"]+)":/gm,"$1$2:")}function w({schema:e,schemaName:t,componentName:a,formProps:n="",extraSetup:o=""}){const i=o?`${o}

`:"",l=n?` ${n}`:"";return`import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';

const ${t} = defineFormSchema(${ft(e)});

export function ${a}() {
  ${i}const handleSubmit = (values: FormValues) => {
    console.log(values);
  };

  return <Form schema={${t}} onSubmit={handleSubmit}${l} />;
}`}const ne={id:"event-registration-responsive-columns",title:"Event registration",layout:{formDirection:"vertical",columns:{base:1,md:2,lg:3},density:"comfortable",rowGap:"md",colGap:"md"},fields:[{name:"attendeeName",label:"Attendee name",type:"text",placeholder:"Taylor Morgan",validation:[{kind:"required",message:"Attendee name is required"}],ui:{colSpan:{base:1,md:2,lg:3}}},{name:"ticketType",label:"Ticket type",type:"select",defaultValue:"general",options:[{label:"General",value:"general"},{label:"Workshop",value:"workshop"},{label:"VIP",value:"vip"}]},{name:"seatCount",label:"Seats",type:"number",placeholder:"2"},{name:"mealPreference",label:"Meal preference",type:"radio",defaultValue:"standard",options:[{label:"Standard",value:"standard"},{label:"Vegetarian",value:"vegetarian"}]},{name:"accessibilityNotes",label:"Accessibility notes",type:"textarea",placeholder:"Share any access needs...",ui:{colSpan:{base:1,md:2,lg:3}}},{name:"newsletter",label:"Send event updates",type:"checkbox",defaultValue:!0}]},re={id:"support-ticket-horizontal",title:"Support ticket",layout:{formDirection:"horizontal",columns:{base:1,md:2,lg:3},density:"compact",rowGap:"sm",colGap:"md"},fields:[{name:"subject",label:"Subject",type:"text",placeholder:"Login issue",validation:[{kind:"required",message:"Subject is required"}],ui:{colSpan:{base:1,md:2,lg:3}}},{name:"priority",label:"Priority",type:"select",defaultValue:"normal",options:[{label:"Low",value:"low"},{label:"Normal",value:"normal"},{label:"Urgent",value:"urgent"}]},{name:"channel",label:"Preferred channel",type:"radio",defaultValue:"email",options:[{label:"Email",value:"email"},{label:"Phone",value:"phone"}]},{name:"notifyRequester",label:"Notify requester",type:"switch",defaultValue:!0}]},se={id:"profile-layout-col-spans",title:"Profile layout",layout:{formDirection:"vertical",columns:{base:1,md:2,lg:3},density:"comfortable",rowGap:"md",colGap:"md"},fields:[{name:"displayName",label:"Display name",type:"text",placeholder:"Maya Chen",ui:{colSpan:{base:1,md:2,lg:3}}},{name:"jobTitle",label:"Job title",type:"text",placeholder:"Design lead"},{name:"timezone",label:"Timezone",type:"select",defaultValue:"pst",options:[{label:"Pacific",value:"pst"},{label:"Eastern",value:"est"},{label:"UTC",value:"utc"}]},{name:"visibility",label:"Visibility",type:"radio",defaultValue:"team",options:[{label:"Team",value:"team"},{label:"Company",value:"company"}],ui:{colSpan:{base:1,md:2,lg:1}}},{name:"bio",label:"Bio",type:"textarea",placeholder:"Short internal profile summary...",ui:{colSpan:{base:1,md:2,lg:3}}}]},oe={id:"billing-contact-single-column",title:"Billing contact",layout:{formDirection:"vertical",columns:1,density:"comfortable",rowGap:"md",colGap:"md"},fields:[{name:"contactName",label:"Contact name",type:"text",placeholder:"Ada Lovelace",validation:[{kind:"required",message:"Contact name is required"}]},{name:"billingEmail",label:"Billing email",type:"text",placeholder:"billing@example.com",validation:[{kind:"email",message:"Enter a valid email address"}]},{name:"notes",label:"Invoice notes",type:"textarea",placeholder:"Add billing instructions..."}]},ie={id:"team-invite-compact",title:"Team invite",layout:{formDirection:"horizontal",columns:{base:1,md:2},density:"compact",rowGap:"sm",colGap:"lg"},fields:[{name:"email",label:"Email",type:"text",placeholder:"teammate@example.com",validation:[{kind:"email",message:"Enter a valid email address"}]},{name:"role",label:"Role",type:"select",defaultValue:"editor",options:[{label:"Admin",value:"admin"},{label:"Editor",value:"editor"},{label:"Viewer",value:"viewer"}]},{name:"sendInvite",label:"Send invite email",type:"checkbox",defaultValue:!0}]},le={id:"campaign-launch-sectioned",title:"Campaign launch",sections:[{id:"campaign",title:"Campaign",description:"Core campaign details and launch metadata.",columns:{base:1,md:2}},{id:"audience",title:"Audience",description:"Targeting and rollout related settings.",columns:{base:1,md:3},density:"compact"}],fields:[{name:"campaignName",label:"Campaign name",type:"text",section:"campaign",placeholder:"Spring launch",validation:[{kind:"required",message:"Campaign name is required"}]},{name:"landingPage",label:"Landing page",type:"text",section:"campaign",placeholder:"https://example.com/spring",validation:[{kind:"url",message:"Enter a valid URL"}]},{name:"audience",label:"Audience",type:"select",section:"audience",defaultValue:"customers",options:[{label:"Customers",value:"customers"},{label:"Prospects",value:"prospects"}]},{name:"channels",label:"Channels",type:"multiselect",section:"audience",defaultValue:["email"],options:[{label:"Email",value:"email"},{label:"Paid social",value:"paid-social"},{label:"Partner",value:"partner"}]}]},ce={id:"access-request-conditional",title:"Access request",layout:{formDirection:"vertical",columns:{base:1,md:2},density:"comfortable",rowGap:"md",colGap:"md"},actions:{align:"right",submitLabel:"Submit request"},fields:[{name:"accessType",label:"Access type",type:"select",defaultValue:"elevated",options:[{label:"Standard",value:"standard"},{label:"Elevated",value:"elevated"}]},{name:"accessScope",label:"Access scope",type:"select",defaultValue:"project",options:[{label:"Project",value:"project"},{label:"Workspace",value:"workspace"}]},{name:"needsExpiration",label:"Temporary access",type:"checkbox",defaultValue:!0,ui:{colSpan:{base:1,md:2}}},{name:"businessJustification",label:"Business justification",type:"textarea",placeholder:"Explain why elevated access is needed",when:{field:"accessType",equals:"elevated"},ui:{colSpan:{base:1,md:2}}},{name:"expiresAt",label:"Expiration date",type:"text",placeholder:"2026-06-30",when:{field:"needsExpiration",equals:!0}}]},me={id:"vendor-onboarding-sticky-actions",title:"Vendor onboarding",actions:{align:"right",sticky:!0,submitLabel:"Save vendor",submittingLabel:"Saving..."},fields:[{name:"vendorName",label:"Vendor name",type:"text",placeholder:"Northwind Supplies",validation:[{kind:"required",message:"Vendor name is required"}]},{name:"taxId",label:"Tax ID",type:"text",placeholder:"TAX-12345"},{name:"description",label:"Vendor notes",type:"textarea",placeholder:"Long form content to demonstrate sticky actions...",ui:{colSpan:{base:1,md:2}}}]},Q={id:"approval-actions-base",title:"Approval request",fields:[{name:"requestName",label:"Request name",type:"text",placeholder:"Q3 budget approval"},{name:"requiresFinance",label:"Requires finance review",type:"switch",defaultValue:!0}]},vt={...Q,id:"approval-actions-left",actions:{align:"left"}},St={...Q,id:"approval-actions-between",actions:{align:"between"}},xt={...Q,id:"approval-actions-right",actions:{align:"right"}},Ft=`import { defineFormSchema, Form, type FormValues } from '@d4ai/x1compoenents/form';

const baseSchema = defineFormSchema({
  id: 'approval-actions-base',
  title: 'Approval request',
  fields: [
    { name: 'requestName', label: 'Request name', type: 'text' },
    { name: 'requiresFinance', label: 'Requires finance review', type: 'switch' },
  ],
});

const leftActionsSchema = defineFormSchema({
  ...baseSchema,
  id: 'approval-actions-left',
  actions: { align: 'left' },
});

const betweenActionsSchema = defineFormSchema({
  ...baseSchema,
  id: 'approval-actions-between',
  actions: { align: 'between' },
});

const rightActionsSchema = defineFormSchema({
  ...baseSchema,
  id: 'approval-actions-right',
  actions: { align: 'right' },
});

export function FormActionsAlignmentExample() {
  const handleSubmit = (values: FormValues) => {
    console.log(values);
  };

  return (
    <div className="space-y-6">
      <Form schema={leftActionsSchema} onSubmit={handleSubmit} onCancel={() => {}} />
      <Form schema={betweenActionsSchema} onSubmit={handleSubmit} onCancel={() => {}} />
      <Form schema={rightActionsSchema} onSubmit={handleSubmit} onCancel={() => {}} />
    </div>
  );
}`,de={id:"payment-error-summary",title:"Payment method",validationMode:"onSubmit",feedback:{errorSummary:{enabled:!0,title:"Please correct these required fields"}},actions:{align:"right",submitLabel:"Save payment method"},fields:[{name:"cardholderName",label:"Cardholder name",type:"text",placeholder:"Jordan Lee",validation:[{kind:"required",message:"Cardholder name is required"}]},{name:"billingEmail",label:"Billing email",type:"text",placeholder:"billing@example.com",validation:[{kind:"required",message:"Billing email is required"},{kind:"email",message:"Enter a valid email address"}]},{name:"billingCountry",label:"Billing country",type:"select",options:[{label:"United States",value:"us"},{label:"Canada",value:"ca"}],validation:[{kind:"required",message:"Billing country is required"}]}]},ue={id:"readonly-account-details",title:"Account details",layout:{formDirection:"vertical",columns:{base:1,md:2}},fields:[{name:"accountName",label:"Account name",type:"text"},{name:"tier",label:"Tier",type:"select",options:[{label:"Starter",value:"starter"},{label:"Enterprise",value:"enterprise"}]},{name:"ownerEmail",label:"Owner email",type:"text"},{name:"activeContract",label:"Active contract",type:"switch"}]},Xa={title:"Form/Form",component:N,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Form renders schema-driven fields, validation, sections, layout, and actions from a typed form schema. Define schemas with defineFormSchema before passing them to Form."}}},args:{schema:gt,onSubmit:()=>{}},argTypes:{schema:{control:!1,description:"Typed form schema created with defineFormSchema."},initialValues:{control:!1,description:"Optional values used to initialize the form state."},readOnly:{control:"boolean",description:"Makes the full form read-only."},onSubmit:{control:!1,description:"Callback fired with form values after successful submit."},onCancel:{control:!1,description:"Optional cancel callback rendered in the actions area."},onReset:{control:!1,description:'Reset behavior. Use "auto" for built-in reset handling.'}}},D={parameters:{docs:{source:{code:yt}}}};function wt({schema:e,onSubmit:t}){const a=u.useRef(null),[n,o]=u.useState(760);u.useEffect(()=>{const c=a.current;if(!c)return;const d=new ResizeObserver(b=>{const m=b[0];m&&o(Math.round(m.contentRect.width))});return d.observe(c),()=>d.disconnect()},[]);const i=u.useMemo(()=>Z(e.layout?.columns,n,n<768?1:n<1024?2:3),[e.layout?.columns,n]),l=u.useMemo(()=>e.fields.map(c=>c.ui?.colSpan?{...c,ui:{...c.ui,colSpan:Z(c.ui.colSpan,n,1)}}:c),[e.fields,n]),r=u.useMemo(()=>({...e,layout:{...e.layout??{},columns:i},fields:l}),[e,i,l]);return s.jsxs("div",{className:"space-y-3",children:[s.jsxs("p",{className:"text-xs text-subtle",children:["Drag right edge to resize. Container width: ",n,"px, active columns: ",i]}),s.jsx("div",{ref:a,className:"resize-x overflow-auto rounded-lg border border-border bg-card p-4",style:{minWidth:320,maxWidth:1200,width:760},children:s.jsx(N,{schema:r,onSubmit:t})})]})}const L={render:e=>s.jsx(wt,{schema:e.schema,onSubmit:e.onSubmit}),args:{schema:ne},parameters:{docs:{source:{code:w({schema:ne,schemaName:"eventRegistrationSchema",componentName:"EventRegistrationFormExample"})}}}},O={args:{schema:re},parameters:{docs:{source:{code:w({schema:re,schemaName:"supportTicketSchema",componentName:"SupportTicketFormExample"})}}}},P={args:{schema:se},parameters:{docs:{source:{code:w({schema:se,schemaName:"profileLayoutSchema",componentName:"ProfileLayoutFormExample"})}}}},M={args:{schema:oe},parameters:{docs:{source:{code:w({schema:oe,schemaName:"billingContactSchema",componentName:"BillingContactFormExample"})}}}},_={args:{schema:ie},parameters:{docs:{source:{code:w({schema:ie,schemaName:"teamInviteSchema",componentName:"TeamInviteFormExample"})}}}},B={args:{schema:le},parameters:{docs:{source:{code:w({schema:le,schemaName:"campaignLaunchSchema",componentName:"CampaignLaunchFormExample"})}}}},G={args:{schema:ce},decorators:[e=>s.jsx("div",{className:"max-w-3xl",children:s.jsx(e,{})})],parameters:{docs:{source:{code:w({schema:ce,schemaName:"accessRequestSchema",componentName:"AccessRequestFormExample"})}}}},$={args:{schema:me,onCancel:()=>{},cancelLabel:"Discard"},parameters:{docs:{source:{code:w({schema:me,schemaName:"vendorOnboardingSchema",componentName:"VendorOnboardingFormExample",formProps:'onCancel={() => {}} cancelLabel="Discard"'})}}}},z={render:()=>{const e=()=>{};return s.jsxs("div",{className:"space-y-6",children:[s.jsx(N,{schema:vt,onSubmit:e,onCancel:()=>{}}),s.jsx(N,{schema:St,onSubmit:e,onCancel:()=>{}}),s.jsx(N,{schema:xt,onSubmit:e,onCancel:()=>{}})]})},parameters:{docs:{source:{code:Ft}}}},W={args:{schema:de},parameters:{docs:{source:{code:w({schema:de,schemaName:"paymentMethodSchema",componentName:"PaymentMethodFormExample"})}}}},J={args:{schema:ue,readOnly:!0,initialValues:{accountName:"Acme Enterprise",tier:"enterprise",ownerEmail:"owner@acme.test",activeContract:!0}},parameters:{docs:{source:{code:w({schema:ue,schemaName:"accountDetailsSchema",componentName:"ReadOnlyAccountDetailsExample",extraSetup:`const initialValues = {
    accountName: 'Acme Enterprise',
    tier: 'enterprise',
    ownerEmail: 'owner@acme.test',
    activeContract: true,
  } satisfies FormValues;`,formProps:"readOnly initialValues={initialValues}"})}}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: overviewCode
      }
    }
  }
}`,...D.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => <ResponsiveColumnsPreview schema={args.schema} onSubmit={args.onSubmit} />,
  args: {
    schema: responsiveColumnsSchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: responsiveColumnsSchema,
          schemaName: 'eventRegistrationSchema',
          componentName: 'EventRegistrationFormExample'
        })
      }
    }
  }
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    schema: horizontalSchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: horizontalSchema,
          schemaName: 'supportTicketSchema',
          componentName: 'SupportTicketFormExample'
        })
      }
    }
  }
}`,...O.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    schema: fieldColSpanSchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: fieldColSpanSchema,
          schemaName: 'profileLayoutSchema',
          componentName: 'ProfileLayoutFormExample'
        })
      }
    }
  }
}`,...P.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    schema: verticalSingleColumnSchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: verticalSingleColumnSchema,
          schemaName: 'billingContactSchema',
          componentName: 'BillingContactFormExample'
        })
      }
    }
  }
}`,...M.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    schema: compactDensitySchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: compactDensitySchema,
          schemaName: 'teamInviteSchema',
          componentName: 'TeamInviteFormExample'
        })
      }
    }
  }
}`,..._.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    schema: sectionedSchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: sectionedSchema,
          schemaName: 'campaignLaunchSchema',
          componentName: 'CampaignLaunchFormExample'
        })
      }
    }
  }
}`,...B.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    schema: conditionalReflowSchema
  },
  decorators: [Story => <div className="max-w-3xl">\r
        <Story />\r
      </div>],
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: conditionalReflowSchema,
          schemaName: 'accessRequestSchema',
          componentName: 'AccessRequestFormExample'
        })
      }
    }
  }
}`,...G.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    schema: stickyActionsSchema,
    onCancel: () => {},
    cancelLabel: 'Discard'
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: stickyActionsSchema,
          schemaName: 'vendorOnboardingSchema',
          componentName: 'VendorOnboardingFormExample',
          formProps: 'onCancel={() => {}} cancelLabel="Discard"'
        })
      }
    }
  }
}`,...$.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const handleSubmit = () => {};
    return <div className="space-y-6">\r
        <Form schema={actionsLeftSchema} onSubmit={handleSubmit} onCancel={() => {}} />\r
        <Form schema={actionsBetweenSchema} onSubmit={handleSubmit} onCancel={() => {}} />\r
        <Form schema={actionsRightSchema} onSubmit={handleSubmit} onCancel={() => {}} />\r
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: actionsAlignCode
      }
    }
  }
}`,...z.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    schema: errorSummarySchema
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: errorSummarySchema,
          schemaName: 'paymentMethodSchema',
          componentName: 'PaymentMethodFormExample'
        })
      }
    }
  }
}`,...W.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    schema: readOnlySchema,
    readOnly: true,
    initialValues: {
      accountName: 'Acme Enterprise',
      tier: 'enterprise',
      ownerEmail: 'owner@acme.test',
      activeContract: true
    }
  },
  parameters: {
    docs: {
      source: {
        code: createFormExampleCode({
          schema: readOnlySchema,
          schemaName: 'accountDetailsSchema',
          componentName: 'ReadOnlyAccountDetailsExample',
          extraSetup: \`const initialValues = {
    accountName: 'Acme Enterprise',
    tier: 'enterprise',
    ownerEmail: 'owner@acme.test',
    activeContract: true,
  } satisfies FormValues;\`,
          formProps: 'readOnly initialValues={initialValues}'
        })
      }
    }
  }
}`,...J.parameters?.docs?.source}}};const Za=["Overview","ResponsiveColumns","HorizontalFlow","FieldColSpanPatterns","VerticalSingleColumn","CompactDensityWithCustomGaps","SectionedLayout","ConditionalFieldReflow","StickyActions","ActionsAlignVariants","ErrorSummaryFlow","ReadOnly"];export{z as ActionsAlignVariants,_ as CompactDensityWithCustomGaps,G as ConditionalFieldReflow,W as ErrorSummaryFlow,P as FieldColSpanPatterns,O as HorizontalFlow,D as Overview,J as ReadOnly,L as ResponsiveColumns,B as SectionedLayout,$ as StickyActions,M as VerticalSingleColumn,Za as __namedExportsOrder,Xa as default};
