import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r}from"./iframe-C8Le9Kzu.js";import{B as O,v as G}from"./vendor-vlite-D0fSi-Jg.js";import{i as B}from"./injectStyle-B_yJaYqk.js";import{P as F,a as H,R as $,b as J,V as U}from"./volume-x-DEVP021G.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-DAqQKCFp.js";const V=({source:d,title:x,poster:b,config:a})=>{const o=r.useRef(null),f=r.useRef(null),[v,w]=r.useState(!1),[g,W]=r.useState(!1),[i,_]=r.useState(!1),[S,q]=r.useState(1),[j,k]=r.useState(0),[P,D]=r.useState(0),[T,n]=r.useState(!1);r.useEffect(()=>{B("__vlitejs_css__",G)},[]),r.useEffect(()=>(o.current&&!f.current&&(f.current=new O(o.current,{options:{controls:!1,autoplay:!1,loop:a.autoLoop}})),()=>f.current?.player.destroy()),[a.autoLoop]),r.useEffect(()=>{o.current&&o.current.load()},[]),r.useEffect(()=>{const t=o.current;if(!t)return;const s=()=>{v||k(t.currentTime),D(t.duration||0),W(!t.paused),_(t.muted),q(t.volume)},c=()=>n(!0),N=()=>n(!1),A=()=>n(!0),E=()=>n(!1),L=["timeupdate","loadedmetadata","durationchange","play","pause","volumechange","seeked"];return L.forEach(h=>{t.addEventListener(h,s)}),t.addEventListener("waiting",A),t.addEventListener("playing",E),t.addEventListener("loadstart",c),t.addEventListener("canplay",N),()=>{L.forEach(h=>{t.removeEventListener(h,s)}),t.removeEventListener("waiting",A),t.removeEventListener("playing",E),t.removeEventListener("loadstart",c),t.removeEventListener("canplay",N)}},[v]);const R=()=>{o.current&&(g?o.current.pause():o.current.play())},I=t=>{const s=parseFloat(t.target.value);k(s),o.current&&(o.current.currentTime=s)},z=()=>{o.current&&(n(!0),o.current.currentTime=0,o.current.play())},C=t=>{if(!t||Number.isNaN(t))return"0:00";const s=Math.floor(t/60),c=Math.floor(t%60);return`${s}:${c.toString().padStart(2,"0")}`};return e.jsxs("div",{className:`w-full max-w-md overflow-hidden rounded-3xl border shadow-xl transition-all ${a.theme==="dark"?"bg-inverse text-card border-soft":"bg-card text-inverse border-dim"}`,children:[b&&e.jsxs("div",{className:"relative w-full h-48 overflow-hidden",children:[e.jsx("img",{src:b,alt:x,className:"w-full h-full object-cover transition-transform duration-700 hover:scale-110"}),e.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-default to-transparent"})]}),e.jsxs("audio",{ref:o,className:"vlite-js",crossOrigin:"anonymous",preload:"metadata",children:[e.jsx("source",{src:d.url,type:d.type}),e.jsx("track",{kind:"captions"})]}),e.jsxs("div",{className:"p-6 flex flex-col gap-6",children:[e.jsxs("div",{className:"flex justify-between items-start",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-xl truncate leading-tight",children:x}),e.jsxs("p",{className:"text-xs opacity-50 font-medium mt-1",children:["Format: ",e.jsx("span",{className:"uppercase text-info-500",children:d.type.split("/")[1]})]})]}),e.jsxs("p",{className:"text-xs font-mono opacity-50 tabular-nums",children:[C(j)," / ",C(P)]})]}),e.jsx("input",{type:"range",min:"0",max:P||100,step:"0.1",value:j,onChange:I,onMouseDown:()=>w(!0),onMouseUp:()=>w(!1),className:"w-full h-2 rounded-lg appearance-none bg-dim dark:bg-soft cursor-pointer",style:{accentColor:a.accentColor}}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("button",{type:"button",onClick:R,disabled:T,"aria-label":g?"Pause":"Play",className:"w-14 h-14 flex items-center justify-center rounded-full shadow-lg transition-all active:scale-95 disabled:opacity-80",style:{backgroundColor:a.accentColor,color:"#fff"},children:T?e.jsx("div",{className:"w-6 h-6 border-2 border-dim border-t-card rounded-full animate-spin"}):g?e.jsx(F,{size:28,fill:"white"}):e.jsx(H,{size:28,fill:"white",className:"ml-1"})}),e.jsx("button",{type:"button",onClick:z,"aria-label":"Replay",className:"p-2 opacity-50 hover:opacity-100",children:e.jsx($,{size:22})})]}),a.showVolume&&e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{type:"button",onClick:()=>{o.current&&(o.current.muted=!i)},"aria-label":i?"Unmute":"Mute",children:i||S===0?e.jsx(J,{size:20,className:"text-error-500"}):e.jsx(U,{size:20})}),e.jsx("input",{type:"range",min:"0",max:"1",step:"0.01",value:i?0:S,onChange:t=>{o.current&&(o.current.volume=parseFloat(t.target.value))},className:"w-24 h-1 accent-zinc-500 cursor-pointer"})]})]})]})]})};V.__docgenInfo={description:"",methods:[],displayName:"AudioPlayer",props:{source:{required:!0,tsType:{name:"AudioSource"},description:""},title:{required:!0,tsType:{name:"string"},description:""},poster:{required:!1,tsType:{name:"string"},description:""},config:{required:!0,tsType:{name:"PlayerConfig"},description:""}}};const M={url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",type:"audio/mpeg"},X={url:"https://upload.wikimedia.org/wikipedia/commons/1/13/1951-test.wav",type:"audio/wav"},K={url:"https://upload.wikimedia.org/wikipedia/commons/c/c8/Example.ogg",type:"audio/ogg"},y={theme:"light",showVolume:!0,showTimestamp:!0,autoLoop:!1,accentColor:"#ef4444"},se={title:"Media/Audio Player",component:V,tags:["autodocs"],argTypes:{title:{description:"Title of the audio track",control:"text"},poster:{description:"Image poster / thumbnail for the track",control:"text"},config:{description:"Player configuration options",control:"object"}}},u={args:{source:M,title:"Default MP3 Track",poster:"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format",config:y},parameters:{docs:{source:{code:`import { AudioPlayer, type AudioSource, type PlayerConfig } from '@d4ai/x1compoenents/media';

const source: AudioSource = {
  url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  type: 'audio/mpeg',
};

const config: PlayerConfig = {
  theme: 'light',
  showVolume: true,
  showTimestamp: true,
  autoLoop: false,
  accentColor: '#ef4444',
};

export function AudioPlayerExample() {
  return (
    <AudioPlayer
      source={source}
      title="My Audio Track"
      poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format"
      config={config}
    />
  );
}`}}}},l={args:{source:X,title:"Sample WAV Track",poster:"https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80",config:y}},p={args:{source:K,title:"Dark Looping Track",poster:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",config:{theme:"dark",showVolume:!0,showTimestamp:!0,autoLoop:!0,accentColor:"#22c55e"}}},m={args:{source:M,title:"Without Poster",config:y}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    source: mp3Source,
    title: 'Default MP3 Track',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format',
    config: defaultConfig
  },
  parameters: {
    docs: {
      source: {
        code: \`import { AudioPlayer, type AudioSource, type PlayerConfig } from '@d4ai/x1compoenents/media';

const source: AudioSource = {
  url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  type: 'audio/mpeg',
};

const config: PlayerConfig = {
  theme: 'light',
  showVolume: true,
  showTimestamp: true,
  autoLoop: false,
  accentColor: '#ef4444',
};

export function AudioPlayerExample() {
  return (
    <AudioPlayer
      source={source}
      title="My Audio Track"
      poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format"
      config={config}
    />
  );
}\`
      }
    }
  }
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    source: wavSource,
    title: 'Sample WAV Track',
    poster: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80',
    config: defaultConfig
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    source: oggSource,
    title: 'Dark Looping Track',
    poster: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
    config: {
      theme: 'dark',
      showVolume: true,
      showTimestamp: true,
      autoLoop: true,
      accentColor: '#22c55e'
    }
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    source: mp3Source,
    title: 'Without Poster',
    config: defaultConfig
  }
}`,...m.parameters?.docs?.source}}};const ae=["Default","WAVTrack","OGGTrackWithAutoLoop","WithOutPoster"];export{u as Default,p as OGGTrackWithAutoLoop,l as WAVTrack,m as WithOutPoster,ae as __namedExportsOrder,se as default};
