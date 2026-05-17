import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as i,R as x}from"./iframe-C8Le9Kzu.js";import{a as Re,$ as Ne}from"./Button-C0IOv5rp.js";import{$ as Ae,a as U}from"./Text-DbIon1dC.js";import{$ as R,a as je,n as De,b as N,l as Ve,f as O,g as A,c as He,e as _e,h as z}from"./utils-RYKozMHl.js";import{r as W}from"./index-p1uNkf2V.js";import{i as j,a as F,y as T}from"./useFocus-BiT5Gox3.js";import{$ as Ue}from"./PortalProvider-CJut8jhi.js";import{s as q}from"./index-LHJ7jyqM.js";import{d as D,b as ze,c as K}from"./useFocusRing-D5p0vdZR.js";import{$ as Y}from"./useLocalizedStringFormatter-D98AeMeK.js";import{$ as Me}from"./context-m5dWz-6A.js";import{X as Oe}from"./x-XDQ8Xc9y.js";import{T as We,C as qe,a as Ke}from"./triangle-alert-Dv4B-MQw.js";import{I as Ye}from"./info-DglwgDyM.js";import"./preload-helper-PPVm8Dsz.js";import"./LiveAnnouncer-Cy654hVN.js";import"./Hidden-CH1P8Vzi.js";import"./usePress-DiUNUHDM.js";import"./useFocusable-D5gnXe4-.js";import"./clsx-B-dksMZM.js";import"./index-ChX4Befs.js";import"./createLucideIcon-DAqQKCFp.js";const J=1,S=Symbol.for("react-aria-landmark-manager");function Je(t){return document.addEventListener("react-aria-landmark-manager-change",t),()=>document.removeEventListener("react-aria-landmark-manager-change",t)}function M(){if(typeof document>"u")return null;let t=document[S];return t&&t.version>=J?t:(document[S]=new Ge,document.dispatchEvent(new CustomEvent("react-aria-landmark-manager-change")),document[S])}function Ze(){return q.useSyncExternalStore(Je,M,M)}class Ge{setupIfNeeded(){this.isListening||(document.addEventListener("keydown",this.f6Handler,{capture:!0}),document.addEventListener("focusin",this.focusinHandler,{capture:!0}),document.addEventListener("focusout",this.focusoutHandler,{capture:!0}),this.isListening=!0)}teardownIfNeeded(){!this.isListening||this.landmarks.length>0||this.refCount>0||(document.removeEventListener("keydown",this.f6Handler,{capture:!0}),document.removeEventListener("focusin",this.focusinHandler,{capture:!0}),document.removeEventListener("focusout",this.focusoutHandler,{capture:!0}),this.isListening=!1)}focusLandmark(e,o){var n,s;(s=this.landmarks.find(r=>r.ref.current===e))===null||s===void 0||(n=s.focus)===null||n===void 0||n.call(s,o)}getLandmarksByRole(e){return new Set(this.landmarks.filter(o=>o.role===e))}getLandmarkByRole(e){return this.landmarks.find(o=>o.role===e)}addLandmark(e){if(this.setupIfNeeded(),this.landmarks.find(s=>s.ref===e.ref)||!e.ref.current)return;if(this.landmarks.filter(s=>s.role==="main").length>1,this.landmarks.length===0){this.landmarks=[e],this.checkLabels(e.role);return}let o=0,n=this.landmarks.length-1;for(;o<=n;){let s=Math.floor((o+n)/2),r=e.ref.current.compareDocumentPosition(this.landmarks[s].ref.current);!!(r&Node.DOCUMENT_POSITION_PRECEDING||r&Node.DOCUMENT_POSITION_CONTAINS)?o=s+1:n=s-1}this.landmarks.splice(o,0,e),this.checkLabels(e.role)}updateLandmark(e){let o=this.landmarks.findIndex(n=>n.ref===e.ref);o>=0&&(this.landmarks[o]={...this.landmarks[o],...e},this.checkLabels(this.landmarks[o].role))}removeLandmark(e){this.landmarks=this.landmarks.filter(o=>o.ref!==e),this.teardownIfNeeded()}checkLabels(e){let o=this.getLandmarksByRole(e);o.size>1&&[...o].filter(n=>!n.label)}closestLandmark(e){let o=new Map(this.landmarks.map(s=>[s.ref.current,s])),n=e;for(;n&&!o.has(n)&&n!==document.body&&n.parentElement;)n=n.parentElement;return o.get(n)}getNextLandmark(e,{backward:o}){var n;let s=this.closestLandmark(e),r=o?this.landmarks.length-1:0;s&&(r=this.landmarks.indexOf(s)+(o?-1:1));let c=()=>{if(r<0){if(!e.dispatchEvent(new CustomEvent("react-aria-landmark-navigation",{detail:{direction:"backward"},bubbles:!0,cancelable:!0})))return!0;r=this.landmarks.length-1}else if(r>=this.landmarks.length){if(!e.dispatchEvent(new CustomEvent("react-aria-landmark-navigation",{detail:{direction:"forward"},bubbles:!0,cancelable:!0})))return!0;r=0}return r<0||r>=this.landmarks.length};if(c())return;let l=r;for(;!((n=this.landmarks[r].ref.current)===null||n===void 0)&&n.closest("[aria-hidden=true]");){if(r+=o?-1:1,c())return;if(r===l)break}return this.landmarks[r]}f6Handler(e){e.key==="F6"&&(e.altKey?this.focusMain():this.navigate(e.target,e.shiftKey))&&(e.preventDefault(),e.stopPropagation())}focusMain(){let e=this.getLandmarkByRole("main");return e&&e.ref.current&&document.contains(e.ref.current)?(this.focusLandmark(e.ref.current,"forward"),!0):!1}navigate(e,o){let n=this.getNextLandmark(e,{backward:o});if(!n)return!1;if(n.lastFocused){let s=n.lastFocused;if(document.body.contains(s))return s.focus(),!0}return n.ref.current&&document.contains(n.ref.current)?(this.focusLandmark(n.ref.current,o?"backward":"forward"),!0):!1}focusinHandler(e){let o=this.closestLandmark(e.target);o&&o.ref.current!==e.target&&this.updateLandmark({ref:o.ref,lastFocused:e.target});let n=e.relatedTarget;if(n){let s=this.closestLandmark(n);s&&s.ref.current===n&&s.blur()}}focusoutHandler(e){let o=e.target,n=e.relatedTarget;if(!n||n===document){let s=this.closestLandmark(o);s&&s.ref.current===o&&s.blur()}}createLandmarkController(){let e=this;return e.refCount++,e.setupIfNeeded(),{navigate(o,n){let s=n?.from||document.activeElement;return e.navigate(s,o==="backward")},focusNext(o){let n=o?.from||document.activeElement;return e.navigate(n,!1)},focusPrevious(o){let n=o?.from||document.activeElement;return e.navigate(n,!0)},focusMain(){return e.focusMain()},dispose(){e&&(e.refCount--,e.teardownIfNeeded(),e=null)}}}registerLandmark(e){return this.landmarks.find(o=>o.ref===e.ref)?this.updateLandmark(e):this.addLandmark(e),()=>this.removeLandmark(e.ref)}constructor(){this.landmarks=[],this.isListening=!1,this.refCount=0,this.version=J,this.f6Handler=this.f6Handler.bind(this),this.focusinHandler=this.focusinHandler.bind(this),this.focusoutHandler=this.focusoutHandler.bind(this)}}function Xe(t,e){const{role:o,"aria-label":n,"aria-labelledby":s,focus:r}=t;let c=Ze(),l=n||s,[b,d]=i.useState(!1),p=i.useCallback(()=>{d(!0)},[d]),h=i.useCallback(()=>{d(!1)},[d]);return R(()=>{if(c)return c.registerLandmark({ref:e,label:l,role:o,focus:r||p,blur:h})},[c,l,e,o,r,p,h]),i.useEffect(()=>{var f;b&&((f=e.current)===null||f===void 0||f.focus())},[b,e]),{landmarkProps:{role:o,tabIndex:b?-1:void 0,"aria-label":n,"aria-labelledby":s}}}var Z={};Z={close:"إغلاق",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} إشعار`,other:()=>`${e.number(t.count)} إشعارات`})}.`};var G={};G={close:"Затвори",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} известие`,other:()=>`${e.number(t.count)} известия`})}.`};var X={};X={close:"Zavřít",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} oznámení`,other:()=>`${e.number(t.count)} oznámení`})}.`};var Q={};Q={close:"Luk",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} besked`,other:()=>`${e.number(t.count)} beskeder`})}.`};var ee={};ee={close:"Schließen",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} Benachrichtigung`,other:()=>`${e.number(t.count)} Benachrichtigungen`})}.`};var te={};te={close:"Κλείσιμο",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} ειδοποίηση`,other:()=>`${e.number(t.count)} ειδοποιήσεις`})}.`};var oe={};oe={close:"Close",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notification`,other:()=>`${e.number(t.count)} notifications`})}.`};var ne={};ne={close:"Cerrar",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notificación`,other:()=>`${e.number(t.count)} notificaciones`})}.`};var se={};se={close:"Sule",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} teatis`,other:()=>`${e.number(t.count)} teatist`})}.`};var re={};re={close:"Sulje",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} ilmoitus`,other:()=>`${e.number(t.count)} ilmoitusta`})}.`};var ie={};ie={close:"Fermer",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notification`,other:()=>`${e.number(t.count)} notifications`})}.`};var ae={};ae={close:"סגור",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} התראה`,other:()=>`${e.number(t.count)} התראות`})}.`};var ue={};ue={close:"Zatvori",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} obavijest`,other:()=>`${e.number(t.count)} obavijesti`})}.`};var ce={};ce={close:"Bezárás",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} értesítés`,other:()=>`${e.number(t.count)} értesítés`})}.`};var le={};le={close:"Chiudi",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notifica`,other:()=>`${e.number(t.count)} notifiche`})}.`};var de={};de={close:"閉じる",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} 個の通知`,other:()=>`${e.number(t.count)} 個の通知`})}。`};var fe={};fe={close:"닫기",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)}개 알림`,other:()=>`${e.number(t.count)}개 알림`})}.`};var me={};me={close:"Uždaryti",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} pranešimas`,other:()=>`${e.number(t.count)} pranešimai`})}.`};var be={};be={close:"Aizvērt",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} paziņojums`,other:()=>`${e.number(t.count)} paziņojumi`})}.`};var pe={};pe={close:"Lukk",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} varsling`,other:()=>`${e.number(t.count)} varsler`})}.`};var he={};he={close:"Sluiten",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} melding`,other:()=>`${e.number(t.count)} meldingen`})}.`};var $e={};$e={close:"Zamknij",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} powiadomienie`,few:()=>`${e.number(t.count)} powiadomienia`,many:()=>`${e.number(t.count)} powiadomień`,other:()=>`${e.number(t.count)} powiadomienia`})}.`};var ve={};ve={close:"Fechar",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notificação`,other:()=>`${e.number(t.count)} notificações`})}.`};var xe={};xe={close:"Fechar",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notificação`,other:()=>`${e.number(t.count)} notificações`})}.`};var ge={};ge={close:"Închideţi",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} notificare`,other:()=>`${e.number(t.count)} notificări`})}.`};var ye={};ye={close:"Закрыть",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} уведомление`,other:()=>`${e.number(t.count)} уведомления`})}.`};var ke={};ke={close:"Zatvoriť",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} oznámenie`,few:()=>`${e.number(t.count)} oznámenia`,other:()=>`${e.number(t.count)} oznámení`})}.`};var Te={};Te={close:"Zapri",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} obvestilo`,two:()=>`${e.number(t.count)} obvestili`,few:()=>`${e.number(t.count)} obvestila`,other:()=>`${e.number(t.count)} obvestil`})}.`};var we={};we={close:"Zatvori",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} obaveštenje`,other:()=>`${e.number(t.count)} obaveštenja`})}.`};var Ee={};Ee={close:"Stäng",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} meddelande`,other:()=>`${e.number(t.count)} meddelanden`})}.`};var Ce={};Ce={close:"Kapat",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} bildirim`,other:()=>`${e.number(t.count)} bildirim`})}.`};var Pe={};Pe={close:"Закрити",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} сповіщення`,other:()=>`${e.number(t.count)} сповіщення`})}.`};var Ie={};Ie={close:"关闭",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} 个通知`,other:()=>`${e.number(t.count)} 个通知`})}。`};var Le={};Le={close:"關閉",notifications:(t,e)=>`${e.plural(t.count,{one:()=>`${e.number(t.count)} 個通知`,other:()=>`${e.number(t.count)} 個通知`})}。`};var V={};V={"ar-AE":Z,"bg-BG":G,"cs-CZ":X,"da-DK":Q,"de-DE":ee,"el-GR":te,"en-US":oe,"es-ES":ne,"et-EE":se,"fi-FI":re,"fr-FR":ie,"he-IL":ae,"hr-HR":ue,"hu-HU":ce,"it-IT":le,"ja-JP":de,"ko-KR":fe,"lt-LT":me,"lv-LV":be,"nb-NO":pe,"nl-NL":he,"pl-PL":$e,"pt-BR":ve,"pt-PT":xe,"ro-RO":ge,"ru-RU":ye,"sk-SK":ke,"sl-SI":Te,"sr-SP":we,"sv-SE":Ee,"tr-TR":Ce,"uk-UA":Pe,"zh-CN":Ie,"zh-TW":Le};function Qe(t){return t&&t.__esModule?t.default:t}function et(t,e,o){let{key:n,timer:s,timeout:r}=t.toast;i.useEffect(()=>{if(!(s==null||r==null))return s.reset(r),()=>{s.pause()}},[s,r]);let c=je(),l=De(),b=Y(Qe(V),"@react-aria/toast"),[d,p]=i.useState(!1);return R(()=>{p(!0)},[]),{toastProps:{...j(t,{labelable:!0}),role:"alertdialog","aria-modal":"false","aria-labelledby":t["aria-labelledby"]||c,"aria-describedby":t["aria-describedby"]||l,tabIndex:0},contentProps:{role:"alert","aria-atomic":"true","aria-hidden":d?void 0:"true"},titleProps:{id:c},descriptionProps:{id:l},closeButtonProps:{"aria-label":b.format("close"),onPress:()=>e.close(n)}}}function tt(t){return t&&t.__esModule?t.default:t}function ot(t,e,o){let n=Y(tt(V),"@react-aria/toast"),{landmarkProps:s}=Xe({role:"region","aria-label":t["aria-label"]||n.format("notifications",{count:e.visibleToasts.length})},o),r=i.useRef(!1),c=i.useRef(!1),l=i.useCallback(()=>{r.current||c.current?e.pauseAll():e.resumeAll()},[e]),{hoverProps:b}=D({onHoverStart:()=>{r.current=!0,l()},onHoverEnd:()=>{r.current=!1,l()}}),d=i.useRef([]),p=i.useRef(e.visibleToasts),h=i.useRef(null);R(()=>{if(h.current===-1||e.visibleToasts.length===0||!o.current){d.current=[],p.current=e.visibleToasts;return}if(d.current=[...o.current.querySelectorAll('[role="alertdialog"]')],p.current.length===e.visibleToasts.length&&e.visibleToasts.every((m,$)=>m.key===p.current[$].key)){p.current=e.visibleToasts;return}let u=p.current.map((m,$)=>({...m,i:$,isRemoved:!e.visibleToasts.some(v=>m.key===v.key)})),g=u.findIndex(m=>m.i===h.current&&m.isRemoved);if(g>-1){var y;if(F()==="pointer"&&(!((y=f.current)===null||y===void 0)&&y.isConnected))T(f.current);else{let m=0,$,v;for(;m<=g;)u[m].isRemoved||(v=Math.max(0,m-1)),m++;for(;m<u.length;){if(!u[m].isRemoved){$=m-1;break}m++}v===void 0&&$===void 0&&(v=0),v>=0&&v<d.current.length?T(d.current[v]):$>=0&&$<d.current.length&&T(d.current[$])}}p.current=e.visibleToasts},[e.visibleToasts,o]);let f=i.useRef(null),{focusWithinProps:k}=ze({onFocusWithin:u=>{c.current=!0,f.current=u.relatedTarget,l()},onBlurWithin:()=>{c.current=!1,f.current=null,l()}});return i.useEffect(()=>{var u;e.visibleToasts.length===0&&(!((u=f.current)===null||u===void 0)&&u.isConnected)&&(F()==="pointer"?T(f.current):f.current.focus(),f.current=null)},[o,e.visibleToasts.length]),i.useEffect(()=>()=>{var u;!((u=f.current)===null||u===void 0)&&u.isConnected&&(F()==="pointer"?T(f.current):f.current.focus(),f.current=null)},[o]),{regionProps:N(s,b,k,{tabIndex:-1,"data-react-aria-top-layer":!0,onFocus:u=>{let g=u.target.closest('[role="alertdialog"]');h.current=d.current.findIndex(y=>y===g)},onBlur:()=>{h.current=-1}})}}function nt(t){let e=i.useCallback(s=>t.subscribe(s),[t]),o=i.useCallback(()=>t.visibleToasts,[t]);return{visibleToasts:q.useSyncExternalStore(e,o,o),add:(s,r)=>t.add(s,r),close:s=>t.close(s),pauseAll:()=>t.pauseAll(),resumeAll:()=>t.resumeAll()}}class st{runWithWrapUpdate(e,o){this.wrapUpdate?this.wrapUpdate(e,o):e()}subscribe(e){return this.subscriptions.add(e),()=>this.subscriptions.delete(e)}add(e,o={}){let n="_"+Math.random().toString(36).slice(2),s={...o,content:e,key:n,timer:o.timeout?new rt(()=>this.close(n),o.timeout):void 0};return this.queue.unshift(s),this.updateVisibleToasts("add"),n}close(e){let o=this.queue.findIndex(r=>r.key===e);if(o>=0){var n,s;(n=(s=this.queue[o]).onClose)===null||n===void 0||n.call(s),this.queue.splice(o,1)}this.updateVisibleToasts("remove")}updateVisibleToasts(e){this.visibleToasts=this.queue.slice(0,this.maxVisibleToasts),this.runWithWrapUpdate(()=>{for(let o of this.subscriptions)o()},e)}pauseAll(){for(let e of this.visibleToasts)e.timer&&e.timer.pause()}resumeAll(){for(let e of this.visibleToasts)e.timer&&e.timer.resume()}clear(){this.queue=[],this.updateVisibleToasts("clear")}constructor(e){this.queue=[],this.subscriptions=new Set,this.visibleToasts=[];var o;this.maxVisibleToasts=(o=e?.maxVisibleToasts)!==null&&o!==void 0?o:1/0,this.wrapUpdate=e?.wrapUpdate}}class rt{reset(e){this.remaining=e,this.resume()}pause(){this.timerId!=null&&(clearTimeout(this.timerId),this.timerId=null,this.remaining-=Date.now()-this.startTime)}resume(){this.remaining<=0||(this.startTime=Date.now(),this.timerId=setTimeout(()=>{this.timerId=null,this.remaining=0,this.callback()},this.remaining))}constructor(e,o){this.startTime=null,this.remaining=o,this.callback=e}}const H=i.createContext(null),it=i.forwardRef(function(e,o){let n=Ve(),s=nt(e.queue),r=O(o),{regionProps:c}=ot(e,s,r),{focusProps:l,isFocused:b,isFocusVisible:d}=K(),{hoverProps:p,isHovered:h}=D({}),f=A({...e,children:void 0,defaultClassName:"react-aria-ToastRegion",values:{visibleToasts:s.visibleToasts,isHovered:h,isFocused:b,isFocusVisible:d}}),{direction:k}=Me(),u,{getContainer:g}=Ue();n||(u=document.body,g&&(u=g()));let y=j(e,{global:!0}),m=x.createElement(H.Provider,{value:s},x.createElement("div",{...N(y,f,c,l,p),dir:k,ref:r,"data-hovered":h||void 0,"data-focused":b||void 0,"data-focus-visible":d||void 0},typeof e.children=="function"?x.createElement(at,{...e,className:void 0,style:{display:"contents"}},e.children):e.children));return s.visibleToasts.length>0&&u?W.createPortal(m,u):null}),at=i.forwardRef(function(e,o){let n=i.useContext(H),{hoverProps:s,isHovered:r}=D({}),c=A({...e,children:void 0,defaultClassName:"react-aria-ToastList",values:{visibleToasts:n.visibleToasts,isFocused:!1,isFocusVisible:!1,isHovered:r}});return x.createElement("ol",{...s,...c,ref:o},n.visibleToasts.map(l=>x.createElement("li",{key:l.key,style:{display:"contents"}},e.children({toast:l}))))}),ut=i.forwardRef(function(e,o){let n=i.useContext(H),s=O(o),{toastProps:r,contentProps:c,titleProps:l,descriptionProps:b,closeButtonProps:d}=et(e,n,s),{focusProps:p,isFocused:h,isFocusVisible:f}=K(),k=A({...e,defaultClassName:"react-aria-Toast",values:{toast:e.toast,isFocused:h,isFocusVisible:f}}),u=j(e,{global:!0});return x.createElement("div",{...N(u,k,r,p),ref:s,"data-focused":h||void 0,"data-focus-visible":f||void 0},x.createElement(_e,{values:[[Be,c],[Ae,{slots:{[z]:{},title:l,description:b}}],[Re,{slots:{[z]:{},close:d}}]]},k.children))}),Be=i.createContext({}),ct=i.forwardRef(function(e,o){return[e,o]=He(e,o,Be),x.createElement("div",{className:"react-aria-ToastContent",...e,ref:o},e.children)}),lt={success:a.jsx(Ke,{size:24,className:"text-success-600"}),error:a.jsx(qe,{size:24,className:"text-error-600"}),info:a.jsx(Ye,{size:24,className:"text-info-600"}),warning:a.jsx(We,{size:24,className:"text-warning-600"})},w=new st({maxVisibleToasts:5,wrapUpdate(t){"startViewTransition"in document?document.startViewTransition(()=>W.flushSync(t)):t()}});function Fe({position:t="top-right"}){const e={"top-right":"top-4 right-4 flex-col","bottom-right":"bottom-4 right-4 flex-col"};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        @keyframes toast-timeout { from { width: 100%; } to { width: 0%; } }
        @keyframes toast-in-top { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-out { to { opacity: 0; transform: scale(0.95); } }
        ::view-transition-group(toast-*) { animation-duration: 0.4s; animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
        ::view-transition-new(toast-*) { animation-name: toast-in-top; mix-blend-mode: normal; }
        ::view-transition-old(toast-*) { animation-name: fade-out; }
      `}),a.jsx(it,{queue:w,className:`fixed z-50 flex gap-3 outline-none transition-all ${e[t]}`,children:({toast:o})=>{const n=o.content.showIcon&&o.content.type;return a.jsxs(Se,{toast:o,style:{viewTransitionName:o.key},children:[a.jsxs("div",{className:"flex items-start",children:[n&&a.jsx("div",{className:"shrink-0 mt-0.5 mr-3",children:lt[o.content.type??"info"]}),a.jsxs(ct,{className:`flex flex-col gap-1 pr-6 ${n?"":"pl-1"}`,children:[a.jsx(U,{slot:"title",className:"text-sm font-semibold text-default",children:o.content.title}),o.content.description&&a.jsx(U,{slot:"description",className:"text-xs text-subtle leading-relaxed",children:o.content.description})]})]}),a.jsx(Ne,{slot:"close",onPress:()=>w.close(o.key),className:"absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-md text-dim hover:bg-dim-100 transition-colors",children:a.jsx(Oe,{size:18})}),o.content.showProgress&&o.timeout&&a.jsx("div",{className:`absolute bottom-0 left-0 h-1 transition-all ease-linear group-hover:[animation-play-state:paused]
                    ${o.content.type==="success"?"bg-success-500":""}
                    ${o.content.type==="error"?"bg-error-500":""}
                    ${o.content.type==="warning"?"bg-warning-500":""}
                    ${!o.content.type||o.content.type==="info"?"bg-info-500":""}
                  `,style:{animation:`toast-timeout ${o.timeout}ms forwards`}})]})}})]})}function Se(t){const e=t.toast.content.type||"info",o={success:"border-success-100 bg-[#f6f7fb]",error:"border-error-100 bg-[#f6f7fb]",warning:"border-warning-100 bg-[#f6f7fb]",info:"border-info-100 bg-[#f6f7fb]"};return a.jsx(ut,{...t,className:`group relative flex w-85 flex-col overflow-hidden rounded-xl border p-4 shadow-lg outline-none transition-all ${o[e]}`})}Fe.__docgenInfo={description:"",methods:[],displayName:"ToastRegion",props:{position:{required:!1,tsType:{name:"union",raw:"'top-right' | 'bottom-right'",elements:[{name:"literal",value:"'top-right'"},{name:"literal",value:"'bottom-right'"}]},description:"",defaultValue:{value:"'top-right'",computed:!1}}}};Se.__docgenInfo={description:"",methods:[],displayName:"ToasterArea"};const Nt={title:"Feedback & Status/Toaster",render:t=>a.jsx(_,{...t}),argTypes:{type:{control:"select",options:["success","error","info","warning"]},position:{control:"radio",options:["top-right","bottom-right"]}}},_=({title:t,description:e,type:o="info",showProgress:n,timeout:s,showIcon:r,position:c})=>{i.useEffect(()=>()=>{w.clear()},[]);const l=()=>{w.add({title:t,description:e,type:o,showProgress:n,showIcon:r},{timeout:s})},b={success:"bg-success-600 hover:bg-success-700",error:"bg-error-600 hover:bg-error-700",warning:"bg-warning-500 hover:bg-warning-600",info:"bg-info-600 hover:bg-info-700"},d=b[o]||b.info;return a.jsxs("div",{className:"flex gap-4 p-10",children:[a.jsx("button",{type:"button",onClick:l,className:`px-6 py-2 text-white rounded-lg font-semibold transition-colors shadow-md active:scale-95 ${d}`,children:"Show Toast"}),a.jsx("button",{type:"button",onClick:()=>w.clear(),className:"px-6 py-2 text-xs text-dim-400 hover:text-error-500 transition-colors bg-light rounded-lg border border-dim-100",children:"Clear All"}),a.jsx(Fe,{position:c})]})},E={args:{type:"success",title:"Deployment Complete",description:"Your latest build is now live on production.",showProgress:!0,timeout:5e3,showIcon:!0},parameters:{docs:{source:{code:`import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'success',
  title: 'Deployment Complete',
  description: 'Your latest build is now live on production.',
  showProgress: true,
  showIcon: true,
};

export function ToasterExample() {
  const notify = () => {
    queue.add(content, { timeout: 5000 });
  };

  return (
    <div>
      <button type="button" onClick={notify}>Show Toast</button>
      <ToastRegion position="top-right" />
    </div>
  );
}`}}}},C={args:{type:"error",title:"Authentication Failed",description:"Invalid credentials provided. Please try again.",showProgress:!0,timeout:8e3,showIcon:!0}},P={args:{type:"warning",title:"Low Disk Space",description:"You have reached 90% of your current plan limits.",showProgress:!1,timeout:6e3,showIcon:!0}},I={args:{type:"info",title:"Persistent Update",description:"This notification will stay here until you dismiss it manually.",showProgress:!1,timeout:void 0,position:"top-right",showIcon:!0}},L={render:t=>a.jsx(_,{...t}),args:{type:"info",title:"System Update",description:"Version 2.4.0 is now available.",showProgress:!0,timeout:5e3,position:"bottom-right",showIcon:!0},parameters:{docs:{source:{code:`import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'info',
  title: 'System Update',
  description: 'Version 2.4.0 is now available.',
  showProgress: true,
  showIcon: true,
};

export function BottomToastExample() {
  return (
    <>
      <button type="button" onClick={() => queue.add(content, { timeout: 5000 })}>
        Show Toast
      </button>
      <ToastRegion position="bottom-right" />
    </>
  );
}`}}}},B={render:t=>a.jsx(_,{...t}),args:{type:"success",title:"Profile updated successfully.",showProgress:!0,showIcon:!1},parameters:{docs:{source:{code:`import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'success',
  title: 'Profile updated successfully.',
  showProgress: true,
  showIcon: false,
};

export function ToastWithoutIconExample() {
  return (
    <>
      <button type="button" onClick={() => queue.add(content)}>
        Show Toast
      </button>
      <ToastRegion position="top-right" />
    </>
  );
}`}}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'success',
    title: 'Deployment Complete',
    description: 'Your latest build is now live on production.',
    showProgress: true,
    timeout: 5000,
    showIcon: true
  },
  parameters: {
    docs: {
      source: {
        code: \`import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'success',
  title: 'Deployment Complete',
  description: 'Your latest build is now live on production.',
  showProgress: true,
  showIcon: true,
};

export function ToasterExample() {
  const notify = () => {
    queue.add(content, { timeout: 5000 });
  };

  return (
    <div>
      <button type="button" onClick={notify}>Show Toast</button>
      <ToastRegion position="top-right" />
    </div>
  );
}\`
      }
    }
  }
}`,...E.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'error',
    title: 'Authentication Failed',
    description: 'Invalid credentials provided. Please try again.',
    showProgress: true,
    timeout: 8000,
    showIcon: true
  }
}`,...C.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'warning',
    title: 'Low Disk Space',
    description: 'You have reached 90% of your current plan limits.',
    showProgress: false,
    timeout: 6000,
    showIcon: true
  }
}`,...P.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'info',
    title: 'Persistent Update',
    description: 'This notification will stay here until you dismiss it manually.',
    showProgress: false,
    timeout: undefined,
    position: 'top-right',
    showIcon: true
  }
}`,...I.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => <ToasterTemplate {...args} />,
  args: {
    type: 'info',
    title: 'System Update',
    description: 'Version 2.4.0 is now available.',
    showProgress: true,
    timeout: 5000,
    position: 'bottom-right',
    showIcon: true
  },
  parameters: {
    docs: {
      source: {
        code: \`import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'info',
  title: 'System Update',
  description: 'Version 2.4.0 is now available.',
  showProgress: true,
  showIcon: true,
};

export function BottomToastExample() {
  return (
    <>
      <button type="button" onClick={() => queue.add(content, { timeout: 5000 })}>
        Show Toast
      </button>
      <ToastRegion position="bottom-right" />
    </>
  );
}\`
      }
    }
  }
}`,...L.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => <ToasterTemplate {...args} />,
  args: {
    type: 'success',
    title: 'Profile updated successfully.',
    showProgress: true,
    showIcon: false
  },
  parameters: {
    docs: {
      source: {
        code: \`import { queue, ToastRegion, type ToastContent } from '@d4ai/x1compoenents/feedback-status';

const content: ToastContent = {
  type: 'success',
  title: 'Profile updated successfully.',
  showProgress: true,
  showIcon: false,
};

export function ToastWithoutIconExample() {
  return (
    <>
      <button type="button" onClick={() => queue.add(content)}>
        Show Toast
      </button>
      <ToastRegion position="top-right" />
    </>
  );
}\`
      }
    }
  }
}`,...B.parameters?.docs?.source}}};const At=["Overview","ErrorToaster","Warning","Sticky","BottomPosition","WithOutIcon"];export{L as BottomPosition,C as ErrorToaster,E as Overview,I as Sticky,P as Warning,B as WithOutIcon,At as __namedExportsOrder,Nt as default};
