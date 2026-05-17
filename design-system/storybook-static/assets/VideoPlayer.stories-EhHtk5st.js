import{j as f}from"./jsx-runtime-u17CrQMm.js";import{r as p}from"./iframe-C8Le9Kzu.js";import{B as j,v as P}from"./vendor-vlite-D0fSi-Jg.js";import{i as w}from"./injectStyle-B_yJaYqk.js";import"./preload-helper-PPVm8Dsz.js";const z=(t,s)=>{if(s==="youtube")return t.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=))([\w-]{11})/)?.[1]??t;if(s==="vimeo"){const r=t?.match(/vimeo\.com\/(\d+)\/([\w]+)/);return r?`${r[1]}?h=${r[2]}`:t?.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/)?.[1]??t}return t},b=({src:t,poster:s,provider:r="html5",options:y={},tracks:h=[],onReady:g})=>{const c=p.useRef(null),n=p.useRef(null);return p.useEffect(()=>{w("__vlitejs_css__",P)},[]),p.useEffect(()=>{if(!c.current)return;if(n.current&&typeof n.current.player?.destroy=="function"){try{n.current.player.destroy()}catch(e){console.warn("vLite cleanup prevented crash:",e)}n.current=null}c.current.replaceChildren();let o;if(r==="html5"){const e=document.createElement("video");e.className="vlite-js",e.setAttribute("src",t),e.setAttribute("playsinline","true"),e.setAttribute("crossorigin","anonymous"),s&&e.setAttribute("poster",s),Array.isArray(h)&&h.forEach(i=>{const a=document.createElement("track");a.kind="captions",a.label=i.label,a.srclang=i.srclang,a.src=i.src,i.default&&a.setAttribute("default","true"),e.appendChild(a)}),o=e}else{o=document.createElement("div");const e=z(t,r||"html5");o.setAttribute(`data-${r}-id`,e),o.id=`vlite-${r}-${Math.random().toString(36).substring(2,11)}`}c.current.appendChild(o);try{n.current=new j(o,{provider:r,options:{controls:!0,poster:s,...y},onReady:e=>g?.(e)})}catch(e){console.error(`vLitejs [${r}] failed:`,e)}return()=>{if(n.current&&typeof n.current.player?.destroy=="function")try{n.current.player.destroy()}catch{}}},[t,r,s,y,g,h]),f.jsx("div",{ref:c,className:"vlite-container",style:{width:"100%",aspectRatio:"16/9",background:"#000",borderRadius:"8px",overflow:"hidden",position:"relative"}})};b.__docgenInfo={description:"",methods:[],displayName:"VideoPlayer",props:{src:{required:!0,tsType:{name:"string"},description:""},poster:{required:!1,tsType:{name:"string"},description:""},provider:{required:!1,tsType:{name:"union",raw:"'html5' | 'youtube' | 'vimeo'",elements:[{name:"literal",value:"'html5'"},{name:"literal",value:"'youtube'"},{name:"literal",value:"'vimeo'"}]},description:"",defaultValue:{value:"'html5'",computed:!1}},options:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},description:"",defaultValue:{value:"{}",computed:!1}},tracks:{required:!1,tsType:{name:"Array",elements:[{name:"TrackProps"}],raw:"TrackProps[]"},description:"",defaultValue:{value:"[]",computed:!1}},onReady:{required:!1,tsType:{name:"signature",type:"function",raw:"(player: Vlitejs) => void",signature:{arguments:[{type:{name:"Vlitejs"},name:"player"}],return:{name:"void"}}},description:""}}};const k={title:"Media/Video Player",component:b,tags:["autodocs"],argTypes:{provider:{control:"select",options:["html5","youtube","vimeo"]}},decorators:[t=>f.jsx("div",{className:"grid lg:grid-cols-2 justify-center",children:f.jsx(t,{})})]},l={args:{provider:"html5",src:"https://vjs.zencdn.net/v/oceans.mp4",poster:"https://vjs.zencdn.net/v/oceans.png",options:{controls:!0,autoplay:!1}},parameters:{docs:{source:{code:`import { VideoPlayer, type VideoPlayerProps, type TrackProps } from '@d4ai/x1compoenents/media';

const captions: TrackProps[] = [
  { src: 'https://vjs.zencdn.net/v/oceans.vtt', label: 'English', srclang: 'en', default: true },
];

const props: VideoPlayerProps = {
  provider: 'html5',
  src: 'https://vjs.zencdn.net/v/oceans.mp4',
  poster: 'https://vjs.zencdn.net/v/oceans.png',
  tracks: captions,
  options: { controls: true, autoplay: false },
};

export function VideoPlayerExample() {
  return <VideoPlayer {...props} />;
}`}}}},u={args:{provider:"html5",src:"https://vjs.zencdn.net/v/oceans.mp4",tracks:[{src:"https://vjs.zencdn.net/v/oceans.vtt",label:"English",srclang:"en",default:!0}]}},d={args:{provider:"youtube",src:"https://www.youtube.com/watch?v=aqz-KE-bpKQ",poster:"https://img.youtube.com/vi/aqz-KE-bpKQ/maxresdefault.jpg"}},m={args:{provider:"vimeo",src:"https://vimeo.com/1084537",options:{controls:!0}}},v={args:{provider:"html5",src:"https://vjs.zencdn.net/v/oceans.mp4",options:{autoplay:!0,muted:!0,loop:!0}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    provider: 'html5',
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    poster: 'https://vjs.zencdn.net/v/oceans.png',
    options: {
      controls: true,
      autoplay: false
    }
  },
  parameters: {
    docs: {
      source: {
        code: \`import { VideoPlayer, type VideoPlayerProps, type TrackProps } from '@d4ai/x1compoenents/media';

const captions: TrackProps[] = [
  { src: 'https://vjs.zencdn.net/v/oceans.vtt', label: 'English', srclang: 'en', default: true },
];

const props: VideoPlayerProps = {
  provider: 'html5',
  src: 'https://vjs.zencdn.net/v/oceans.mp4',
  poster: 'https://vjs.zencdn.net/v/oceans.png',
  tracks: captions,
  options: { controls: true, autoplay: false },
};

export function VideoPlayerExample() {
  return <VideoPlayer {...props} />;
}\`
      }
    }
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    provider: 'html5',
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    tracks: [{
      src: 'https://vjs.zencdn.net/v/oceans.vtt',
      label: 'English',
      srclang: 'en',
      default: true
    }]
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    provider: 'youtube',
    src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    poster: 'https://img.youtube.com/vi/aqz-KE-bpKQ/maxresdefault.jpg'
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    provider: 'vimeo',
    src: 'https://vimeo.com/1084537',
    options: {
      controls: true
    }
  }
}`,...m.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    provider: 'html5',
    src: 'https://vjs.zencdn.net/v/oceans.mp4',
    options: {
      autoplay: true,
      muted: true,
      loop: true
    }
  }
}`,...v.parameters?.docs?.source}}};const A=["HTML5","HTML5WithCaptions","YouTube","Vimeo","AutoplayMuted"];export{v as AutoplayMuted,l as HTML5,u as HTML5WithCaptions,m as Vimeo,d as YouTube,A as __namedExportsOrder,k as default};
