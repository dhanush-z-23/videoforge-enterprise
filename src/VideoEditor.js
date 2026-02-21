import React, { useState, useRef, useEffect } from "react";
import { ChevronRight, ChevronLeft, Check, Play, Pause, Upload, RefreshCw, Edit3, Copy, Mic, Film, Video, Image, Wand2, Settings, Download, Sparkles, X, ChevronDown, Monitor, Clapperboard, User, FileText, Layout, Camera, CheckCircle2, Zap, Type, Plus, Minus, Music, Send, Replace, Link, ImagePlus, ArrowUpRight, Shield, BarChart3, ThumbsUp, ChevronUp, Square, CheckSquare, XCircle, Loader, Clock, Maximize2, RotateCcw, Volume2, VolumeX, SkipBack, SkipForward, ZoomIn, ZoomOut, Layers, Save, ArrowLeft, ArrowRight } from "lucide-react";

/* ───── DATA ───── */
var CONCEPTS=[{id:"ugc",label:"UGC Style",desc:"Authentic, creator-driven content",icon:User,color:"#D97706",tags:["Testimonial","Unboxing","Tutorial","Day-in-life"]},{id:"cinematic",label:"Cinematic",desc:"High-production dramatic visuals",icon:Camera,color:"#9333EA",tags:["Brand Film","Story-driven","Aerial","Slow-motion"]},{id:"product",label:"Product Showcase",desc:"Product demos & feature highlights",icon:Monitor,color:"#0891B2",tags:["Demo","Features","Comparison","360° View"]}];
var ASPECTS=[{id:"16:9",label:"16:9",desc:"Landscape · YouTube",w:80,h:45,pw:320,ph:180},{id:"9:16",label:"9:16",desc:"Portrait · Reels",w:45,h:80,pw:135,ph:240},{id:"1:1",label:"1:1",desc:"Square · Instagram",w:60,h:60,pw:220,ph:220},{id:"4:5",label:"4:5",desc:"Vertical · Feed",w:52,h:65,pw:192,ph:240}];
var MODELS=[{id:"kling26",name:"Kling 2.6",speed:"Fast",quality:"High",defaultDur:5,durations:[5,10]},{id:"sora2pro",name:"Sora 2 Pro",speed:"Med",quality:"Ultra",defaultDur:10,durations:[5,10,15,20]},{id:"seedance",name:"Seedance 2.0",speed:"Fast",quality:"High",defaultDur:4,durations:[4,6,8]},{id:"runway",name:"Runway Gen-3",speed:"Fast",quality:"High",defaultDur:4,durations:[4,10]},{id:"pika",name:"Pika 2.0",speed:"Fast",quality:"Med",defaultDur:3,durations:[3,5]},{id:"minimax",name:"MiniMax Hailuo",speed:"Med",quality:"High",defaultDur:6,durations:[4,6]}];
var IMAGE_MODELS=[{id:"nano-banana",name:"Nano Banana Pro",speed:"Fast",quality:"High"},{id:"seedance5",name:"Seedance 5",speed:"Med",quality:"Ultra"},{id:"gpt15",name:"GPT 1.5",speed:"Fast",quality:"High"}];
var CAMERAS={opening:["Wide Establishing","Aerial Push-In","Dolly Forward","Crane Reveal"],product:["Macro Close-Up","Orbit 360°","Rack Focus","Overhead","Slider L-R"],person:["Medium Close-Up","Over-Shoulder","Eye-Level","Handheld Follow"],action:["Tracking Shot","Whip Pan","Slow-Mo Wide","Parallax"],text:["Static Lock-Off","Gentle Zoom","Ken Burns","Centered Frame"],closing:["Slow Zoom Out","Fade to Black","Logo Lock-Off","Aerial Pull-Away"]};
var getType=function(i,n){if(i===0)return"opening";if(i===n-1)return"closing";return["product","person","action","text"][i%4]};
var MOODS=["Energetic","Calm","Dramatic","Playful","Professional","Warm","Mysterious","Inspiring"];
var VOICES=[{id:"v1",name:"Sarah",gender:"Female",accent:"American",tone:"Warm & Professional",bf:["product","ugc"]},{id:"v2",name:"James",gender:"Male",accent:"British",tone:"Authoritative",bf:["cinematic","product"]},{id:"v3",name:"Priya",gender:"Female",accent:"Indian",tone:"Friendly & Energetic",bf:["ugc","product"]},{id:"v4",name:"Carlos",gender:"Male",accent:"Spanish",tone:"Calm & Engaging",bf:["cinematic"]},{id:"v5",name:"Yuki",gender:"Female",accent:"Japanese",tone:"Soft & Clear",bf:["product"]},{id:"v6",name:"Alex",gender:"Non-binary",accent:"Australian",tone:"Casual & Upbeat",bf:["ugc"]},{id:"v7",name:"David",gender:"Male",accent:"American",tone:"Deep & Cinematic",bf:["cinematic"]},{id:"v8",name:"Elena",gender:"Female",accent:"French",tone:"Elegant & Smooth",bf:["cinematic","product"]}];
var TRANS=[{id:"cut",label:"Hard Cut",icon:"✂️"},{id:"fade",label:"Fade",icon:"🌫️"},{id:"dissolve",label:"Dissolve",icon:"💧"},{id:"wipe",label:"Wipe",icon:"➡️"},{id:"zoom",label:"Zoom",icon:"🔍"},{id:"slide",label:"Slide",icon:"📱"},{id:"morph",label:"Morph",icon:"🔄"},{id:"glitch",label:"Glitch",icon:"⚡"}];
var SUBS=[{id:"none",label:"No Subtitles",preview:"No subtitle overlay",noVis:true},{id:"minimal",label:"Minimal",preview:"White text with shadow",bg:"none",color:"#FFF",shadow:true},{id:"box",label:"Boxed",preview:"Dark box behind text",bg:"rgba(0,0,0,.7)",color:"#FFF"},{id:"highlight",label:"Highlight",preview:"Yellow highlight bar",bg:"#FACC15",color:"#000"},{id:"karaoke",label:"Karaoke",preview:"Word-by-word animation",bg:"none",color:"#FFF",shadow:true},{id:"gradient",label:"Gradient Pop",preview:"Gradient background bar",bg:"linear-gradient(90deg,#6366f1,#ec4899)",color:"#FFF"}];
var SCRIPTS=[{id:1,title:"Variation A — Emotional Hook",dur:"45s",body:"Every great story starts with a single frame. Your brand deserves more than just visibility — it deserves to be felt. In a world of endless scrolling, we create moments that make people stop and remember.",why:"Emotional hooks drive 2.3x higher retention in the first 3s.",perf:92,comp:95,best:"Brand awareness, top-of-funnel",str:["Strong hook","Emotional","Brand positioning"]},{id:2,title:"Variation B — Data-Driven",dur:"38s",body:"93% of brands say video is top-performing content. But only 12% feel confident in strategy. The gap? Execution. We bridge that with AI tools that turn ideas into content in minutes.",why:"Statistics build instant credibility for decision-makers.",perf:87,comp:98,best:"B2B, decision-makers, LinkedIn",str:["High credibility","Clear value","Urgency driver"]},{id:3,title:"Variation C — Conversational",dur:"42s",body:"Let's be real — making videos used to be painful. Expensive studios, endless revisions, weeks of waiting. What if you could go from concept to final cut in one afternoon?",why:"Conversational tone builds trust through authenticity.",perf:89,comp:88,best:"Social, UGC, younger audiences",str:["Relatable","Authentic tone","Problem-solution"]}];
var DESCS=["Opening — wide aerial cityscape at golden hour, slow push forward, warm amber tones","Product close-up with rack focus, soft studio lighting, shallow depth-of-field","Subject speaking directly to camera, warm side lighting, natural expression","Dynamic tracking shot through modern environment, smooth gimbal movement","Kinetic text overlay with motion graphics, bold typography, brand colors","Flat lay with stop-motion product reveal, clean white background","Split screen comparison with animated data visualization","Macro detail shot with cinematic bokeh, product texture visible","Wide shot establishing brand mood, lifestyle context, aspirational","Subject interaction with product, handheld feel, authentic moment","Text overlay with key statistics, clean minimal design","B-roll montage in real-world context, quick cuts, energetic pacing","Slow-motion hero shot, dramatic backlighting, lens flare","User testimonial clip, natural UGC style, genuine reaction","Closing — logo reveal with tagline, particle effects, brand colors"];

var SCENE_SCRIPTS=["Every great story starts with a single frame.","Look closer — the details matter more than you think.","This is where authenticity meets intention.","Movement tells a story words never could.","Bold ideas deserve bold presentation.","Sometimes simplicity is the ultimate sophistication.","Side by side, the difference speaks for itself.","In the details, you find the truth.","Set the mood. Set the stage. Set the standard.","Real moments create real connections.","The numbers don't lie — and neither do we.","Energy. Rhythm. Flow. That's the formula.","Slow it down. Let it breathe. Let it land.","Straight from the people who matter most.","This is just the beginning of something bigger."];

function makeScenes(n,mid){var m=MODELS.find(function(x){return x.id===mid})||MODELS[0];return Array.from({length:n},function(_,i){var tp=getType(i,n);var cams=CAMERAS[tp]||CAMERAS.action;var dur=m.durations[Math.floor(Math.random()*m.durations.length)];return{id:i+1,title:"Scene "+(i+1),type:tp,description:DESCS[i%DESCS.length],prompt:DESCS[i%DESCS.length],voScript:SCENE_SCRIPTS[i%SCENE_SCRIPTS.length],duration:dur,model:mid||"kling26",camera:cams[0],mood:MOODS[i%MOODS.length],transition:"fade",generated:false,refImg:null,genCount:0,imageModel:null}})}

/* ───── THEME ───── */
var T={bg:"#FAF9F7",sf:"#FFFFFF",al:"#F5F3EF",bd:"#E8E2D9",tx:"#1A1613",t2:"#6B6560",t3:"#9B9490",p:"#C96442",pL:"#C9644210",pM:"#C9644225",ac:"#D97706",gn:"#16A34A",pu:"#7C3AED",cy:"#0891B2"};
var sG=function(i,n){return"linear-gradient(135deg,hsl("+((i*360/n)%360)+",35%,88%),hsl("+(((i*360/n)+50)%360)+",30%,82%))"};
var sD=function(i,n){return"linear-gradient(135deg,hsl("+((i*360/n)%360)+",30%,72%),hsl("+(((i*360/n)+50)%360)+",25%,64%))"};

/* ───── PRIMITIVES ───── */
function PBar(props){return <div style={{width:"100%",height:props.h||5,background:T.al,borderRadius:99,overflow:"hidden"}}><div style={{width:props.p+"%",height:"100%",background:"linear-gradient(90deg,"+T.p+","+T.ac+")",borderRadius:99,transition:"width .4s"}}/></div>}
function Badge({children,c}){var co=c||T.p;return <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 9px",borderRadius:99,fontSize:10,fontWeight:600,background:co+"14",color:co,whiteSpace:"nowrap"}}>{children}</span>}
function Btn({children,primary,sm,ghost,dis,onClick,sx}){return <button disabled={dis} onClick={onClick} style={{display:"inline-flex",alignItems:"center",gap:6,padding:sm?"6px 12px":"10px 20px",borderRadius:10,border:ghost?"1.5px solid "+T.bd:"none",cursor:dis?"not-allowed":"pointer",fontSize:sm?11:13,fontWeight:600,background:primary?T.p:ghost?T.sf:T.al,color:primary?"#FFF":dis?T.t3:T.t2,opacity:dis?.5:1,boxShadow:primary?"0 1px 3px rgba(201,100,66,.25)":"none",transition:"all .15s",...(sx||{})}}>{children}</button>}
function Chip({children,active,onClick,sm}){return <button onClick={onClick} style={{padding:sm?"3px 10px":"5px 14px",borderRadius:99,border:active?"1.5px solid "+T.p:"1px solid "+T.bd,background:active?T.pL:T.sf,color:active?T.p:T.t2,fontSize:sm?10:12,fontWeight:500,cursor:"pointer",transition:"all .1s"}}>{children}</button>}
function Card({children,active,onClick,sx}){return <div onClick={onClick} style={{background:T.sf,border:active?"2px solid "+T.p:"1.5px solid "+T.bd,borderRadius:14,padding:20,cursor:onClick?"pointer":"default",boxShadow:active?"0 0 0 3px "+T.pL:"0 1px 3px rgba(0,0,0,.04)",transition:"all .15s",...(sx||{})}}>{children}</div>}
function Txa({value,onChange,rows,placeholder}){return <textarea value={value} onChange={function(e){onChange(e.target.value)}} rows={rows||4} placeholder={placeholder} style={{width:"100%",background:T.al,border:"1.5px solid "+T.bd,borderRadius:10,padding:12,color:T.tx,fontSize:13,resize:"vertical",fontFamily:"inherit",lineHeight:1.6,outline:"none",boxSizing:"border-box"}}/>}
function Sel({value,onChange,options,sm}){return <div style={{position:"relative"}}><select value={value} onChange={function(e){onChange(e.target.value)}} style={{width:"100%",background:T.al,border:"1.5px solid "+T.bd,borderRadius:sm?8:10,padding:sm?"6px 28px 6px 10px":"9px 32px 9px 12px",color:T.tx,fontSize:sm?11:13,fontFamily:"inherit",outline:"none",appearance:"none",cursor:"pointer"}}>{options.map(function(o){return <option key={o.v} value={o.v}>{o.l}</option>})}</select><ChevronDown size={12} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",color:T.t3,pointerEvents:"none"}}/></div>}
function TabBr({tabs,active,onChange}){return <div style={{display:"flex",gap:2,background:T.al,borderRadius:10,padding:3,border:"1px solid "+T.bd}}>{tabs.map(function(t){return <button key={t.id} onClick={function(){onChange(t.id)}} style={{flex:1,padding:"7px 14px",borderRadius:8,border:"none",cursor:"pointer",background:active===t.id?T.sf:"transparent",color:active===t.id?T.tx:T.t3,fontSize:12,fontWeight:600,boxShadow:active===t.id?"0 1px 3px rgba(0,0,0,.06)":"none",transition:"all .15s"}}>{t.l}</button>})}</div>}
function Modal({open,onClose,title,children,wide}){if(!open)return null;return <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.35)",backdropFilter:"blur(4px)"}}><div onClick={function(e){e.stopPropagation()}} style={{background:T.sf,border:"1px solid "+T.bd,borderRadius:18,width:"92%",maxWidth:wide?900:600,maxHeight:"88vh",overflow:"auto",padding:28,boxShadow:"0 24px 80px rgba(0,0,0,.15)"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><span style={{color:T.tx,fontWeight:700,fontSize:17}}>{title}</span><button onClick={onClose} style={{background:T.al,border:"none",color:T.t3,cursor:"pointer",width:32,height:32,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}><X size={16}/></button></div>{children}</div></div>}
function ScoreB({score,color}){return <div style={{display:"flex",alignItems:"center",gap:8,flex:1}}><div style={{flex:1,height:6,background:T.al,borderRadius:99,overflow:"hidden"}}><div style={{width:score+"%",height:"100%",background:color,borderRadius:99}}/></div><span style={{fontSize:11,fontWeight:700,color:color,minWidth:28}}>{score}%</span></div>}
function IFlex({children}){return <span style={{display:"inline-flex",alignItems:"center",gap:6}}>{children}</span>}

var STEP_DEF=[{id:0,label:"Start",Icon:Sparkles},{id:1,label:"Concept",Icon:Clapperboard},{id:2,label:"Script",Icon:FileText},{id:3,label:"Scenes",Icon:Layout},{id:4,label:"Storyboard",Icon:Image},{id:5,label:"Voiceover",Icon:Mic},{id:6,label:"Subtitles",Icon:Type},{id:7,label:"Video Gen",Icon:Video},{id:8,label:"Timeline",Icon:Film}];

/* ═══════════════════════════════════════════ */
export default function VideoEditor(){
  var[step,setStep]=useState(0);
  var[brandUrl,setBrandUrl]=useState("");
  var[brandImg,setBrandImg]=useState(null);
  var[brandLoading,setBrandLoading]=useState(false);
  var[brandDone,setBrandDone]=useState(false);
  var[concept,setConcept]=useState(null);
  var[cTags,setCTags]=useState([]);
  var[aspect,setAspect]=useState("16:9");
  var[sTab,setSTab]=useState("ai");
  var[selScript,setSelScript]=useState(null);
  var[customScript,setCustomScript]=useState("");
  var[editScript,setEditScript]=useState(null);
  var[editBody,setEditBody]=useState("");
  var[scriptExp,setScriptExp]=useState(null);
  var[sceneCount,setSceneCount]=useState(null);
  var[customSceneCount,setCustomSceneCount]=useState("");
  var[defModel,setDefModel]=useState("kling26");
  var[scenes,setScenes]=useState([]);
  var[editIdx,setEditIdx]=useState(null);
  var[editDesc,setEditDesc]=useState("");
  var[sbDone,setSbDone]=useState(false);
  var[sbProg,setSbProg]=useState(0);
  var[voice,setVoice]=useState(null);
  var[vFilter,setVFilter]=useState("all");
  var[sugVoices,setSugVoices]=useState([]);
  var[subStyle,setSubStyle]=useState("minimal");
  var[subPos,setSubPos]=useState("bottom");
  var[subSz,setSubSz]=useState("medium");
  var[ssel,setSsel]=useState({});
  var[vidProg,setVidProg]=useState(0);
  var[vidDone,setVidDone]=useState(false);
  var[gen,setGen]=useState(false);
  var[transMd,setTransMd]=useState(null);
  var[play,setPlay]=useState(false);
  var[playTime,setPlayTime]=useState(0);
  var[aiOpen,setAiOpen]=useState(true);
  var[aiPr,setAiPr]=useState("");
  var[aiMd,setAiMd]=useState("kling26");
  var[aiDur,setAiDur]=useState(5);
  var[aiTgt,setAiTgt]=useState(null);
  var[aiMsgs,setAiMsgs]=useState([]);
  var[bgM,setBgM]=useState("ambient");
  var[tlZ,setTlZ]=useState(1);
  var[outro,setOutro]=useState(false);
  var[outroDur]=useState(3);
  var[merging,setMerging]=useState(false);
  var[mergeProg,setMergeProg]=useState(0);
  var[merged,setMerged]=useState(false);
  var[focusScene,setFocusScene]=useState(null);
  var[regenScene,setRegenScene]=useState(null);
  var[charRef,setCharRef]=useState(null);
  var[sbModel,setSbModel]=useState("nano-banana");
  var[muted,setMuted]=useState(false);
  var[sbView,setSbView]=useState("grid");
  var[sceneVersions,setSceneVersions]=useState({});
  var[sceneVerIdx,setSceneVerIdx]=useState({});
  var[playingVoice,setPlayingVoice]=useState(null);
  var[outroImg,setOutroImg]=useState(null);
  var fRef=useRef(null);
  var cRef=useRef(null);
  var playRef=useRef(null);
  var outroRef=useRef(null);
  var voiceTimerRef=useRef(null);

  useEffect(function(){if(brandDone&&step===0){var t=setTimeout(function(){setStep(1)},1200);return function(){clearTimeout(t)}}},[brandDone,step]);
  useEffect(function(){if(step===5&&concept){var s=VOICES.filter(function(v){return v.bf.includes(concept)}).slice(0,3);setSugVoices(s.map(function(v){return v.id}));if(!voice&&s.length)setVoice(s[0].id)}},[step,concept,voice]);

  var totD=scenes.reduce(function(a,s){return a+s.duration},0)+(outro?outroDur:0);

  useEffect(function(){
    if(play&&step===8){
      playRef.current=setInterval(function(){
        setPlayTime(function(p){if(p>=totD){setPlay(false);return 0}return p+0.1});
      },100);
      return function(){clearInterval(playRef.current)};
    }else{if(playRef.current)clearInterval(playRef.current)}
  },[play,step,totD]);

  useEffect(function(){if(aiTgt!==null&&scenes[aiTgt]){setAiPr(scenes[aiTgt].prompt)}},[aiTgt,scenes]);
  useEffect(function(){if(playingVoice){if(voiceTimerRef.current)clearTimeout(voiceTimerRef.current);voiceTimerRef.current=setTimeout(function(){setPlayingVoice(null)},4000);return function(){clearTimeout(voiceTimerRef.current)}}},[playingVoice]);

  function toggleVoicePreview(vid){if(playingVoice===vid){setPlayingVoice(null)}else{setPlayingVoice(vid)}}

  function getCurrentScene(){var acc=0;for(var i=0;i<scenes.length;i++){acc+=scenes[i].duration;if(playTime<acc)return i}return Math.max(0,scenes.length-1)}
  function runProg(setter,done,spd,inc){setGen(true);setter(0);var p=0;var iv=setInterval(function(){p+=Math.random()*(inc||12);if(p>=100){p=100;clearInterval(iv);done();setGen(false)}setter(Math.min(p,100))},spd||200)}
  function canNext(){if(step===0)return brandDone;if(step===1)return!!concept;if(step===2)return sTab==="manual"?customScript.trim().length>20:!!selScript;if(step===3)return true;if(step===4)return sbDone;if(step===5)return!!voice;if(step===6)return!!subStyle;if(step===7)return vidDone;return true}
  function goNext(){if(step===3){if(!scenes.length){var sc=sceneCount||8;setSceneCount(sc);setScenes(makeScenes(sc,defModel))}setStep(4)}else if(step<8)setStep(step+1)}
  function usc(i,u){setScenes(function(p){return p.map(function(s,j){return j===i?Object.assign({},s,u):s})})}
  function handleBrand(){if((!brandUrl.trim()&&!brandImg)||brandLoading)return;setBrandLoading(true);setTimeout(function(){setBrandLoading(false);setBrandDone(true)},2400)}
  function handleGenSB(){runProg(setSbProg,function(){setSbDone(true);setScenes(function(prev){return prev.map(function(s){return Object.assign({},s,{imageModel:IMAGE_MODELS[Math.floor(Math.random()*IMAGE_MODELS.length)].id})})})},140,15)}
  function handleGenVid(){var sel=Object.entries(ssel).filter(function(e){return e[1]}).map(function(e){return+e[0]});var targets=sel.length?sel:scenes.map(function(_,i){return i});runProg(setVidProg,function(){setVidDone(true);setScenes(function(p){return p.map(function(s,i){return targets.includes(i)?Object.assign({},s,{generated:true,genCount:s.genCount+1}):s})});setSceneVersions(function(prev){var o=Object.assign({},prev);targets.forEach(function(i){if(!o[i]||o[i].length===0){o[i]=[{ver:1,prompt:scenes[i]?scenes[i].prompt:"",savedAt:Date.now()}];setSceneVerIdx(function(p2){var o2=Object.assign({},p2);o2[i]=0;return o2})}});return o})},170,9)}
  function handleMerge(){setMerging(true);setMergeProg(0);var p=0;var iv=setInterval(function(){p+=Math.random()*7;if(p>=100){p=100;clearInterval(iv);setMerged(true);setMerging(false)}setMergeProg(Math.min(p,100))},250)}
  function regenSingle(i){usc(i,{generated:false});setRegenScene(i);var gc=scenes[i].genCount;var curPrompt=scenes[i].prompt;var p=0;var iv=setInterval(function(){p+=Math.random()*18;if(p>=100){p=100;clearInterval(iv);var newGc=gc+1;setScenes(function(prev){return prev.map(function(s,j){return j===i?Object.assign({},s,{generated:true,genCount:newGc}):s})});setSceneVersions(function(prev){var arr=(prev[i]||[]).concat([{ver:newGc,prompt:curPrompt,savedAt:Date.now()}]);var o=Object.assign({},prev);o[i]=arr;return o});setSceneVerIdx(function(prev){var o=Object.assign({},prev);o[i]=(prev[i]||0)+1;return o});setRegenScene(null)}},150)}
  var allSel=scenes.length>0&&scenes.every(function(_,i){return ssel[i]});
  var someSel=Object.values(ssel).some(function(v){return v});
  function toggleAll(){if(allSel){setSsel({})}else{var o={};scenes.forEach(function(_,i){o[i]=true});setSsel(o)}}
  function toggleS(i){setSsel(function(p){var n=Object.assign({},p);n[i]=!n[i];return n})}
  function sendAi(){if(!aiPr.trim())return;setAiMsgs(function(p){return p.concat([{r:"u",t:aiPr}])});var txt=aiPr;setAiPr("");setTimeout(function(){var mdl=MODELS.find(function(m){return m.id===aiMd});setAiMsgs(function(p){return p.concat([{r:"ai",t:"Scene: \""+txt+"\"\nDuration: "+aiDur+"s · Model: "+(mdl?mdl.name:"")+"\nReady to apply."}])})},700)}
  function quickSug(idx){if(idx===null)return["Product hero shot with dramatic lighting","Testimonial close-up, natural expression","Kinetic text reveal with brand colors","Cinematic B-roll montage, quick cuts"];var sc=scenes[idx];if(!sc)return[];return[sc.camera+" with "+sc.mood.toLowerCase()+" tone","Slow zoom into product detail","Subject walking through environment","Text overlay with key statistics"]}
  function getSceneAISugg(sc){if(!sc)return[];return["Slower, more dramatic camera movement","Add warm golden hour lighting","Switch to handheld for authenticity","Add lens flare and bokeh","Center subject in frame"]}

  /* ═══════ STEP 0 ═══════ */
  function renderStart(){
    return(
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"calc(100vh - 80px)"}}>
        <div style={{width:"100%",maxWidth:680,textAlign:"center"}}>
          <div style={{width:64,height:64,borderRadius:18,background:"linear-gradient(135deg,"+T.p+","+T.ac+")",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}><Film size={30} color="white"/></div>
          <h1 style={{fontSize:28,fontWeight:800,color:T.tx,marginBottom:6}}>What are we creating today?</h1>
          <p style={{color:T.t2,fontSize:14,marginBottom:32,lineHeight:1.5}}>Enter your brand or product URL and optionally upload a product image.<br/>We'll analyze your brand and generate the perfect video.</p>
          <div style={{background:T.sf,borderRadius:16,border:"1.5px solid "+T.bd,padding:24,boxShadow:"0 4px 24px rgba(0,0,0,.06)",textAlign:"left"}}>
            <div style={{display:"flex",gap:10,marginBottom:14}}>
              <div style={{flex:1,position:"relative"}}>
                <Link size={16} style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:T.t3}}/>
                <input value={brandUrl} onChange={function(e){setBrandUrl(e.target.value)}} onKeyDown={function(e){if(e.key==="Enter")handleBrand()}} placeholder="Paste brand or product URL..." style={{width:"100%",padding:"14px 14px 14px 42px",borderRadius:12,border:"1.5px solid "+T.bd,background:T.al,color:T.tx,fontSize:14,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>
              </div>
            </div>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <button onClick={function(){fRef.current&&fRef.current.click()}} style={{display:"flex",alignItems:"center",gap:8,padding:"12px 18px",borderRadius:12,border:"1.5px dashed "+T.bd,background:brandImg?T.pL:T.al,color:brandImg?T.p:T.t2,cursor:"pointer",fontSize:13,fontWeight:500}}><ImagePlus size={16}/>{brandImg?"Image attached":"Upload product image"}</button>
              <input ref={fRef} type="file" accept="image/*" style={{display:"none"}} onChange={function(e){if(e.target.files&&e.target.files[0])setBrandImg(e.target.files[0].name)}}/>
              <div style={{flex:1}}/>
              <button onClick={handleBrand} disabled={(!brandUrl.trim()&&!brandImg)||brandLoading} style={{display:"flex",alignItems:"center",gap:8,padding:"12px 28px",borderRadius:12,border:"none",background:T.p,color:"#FFF",fontSize:14,fontWeight:700,cursor:(!brandUrl.trim()&&!brandImg)||brandLoading?"not-allowed":"pointer",opacity:(!brandUrl.trim()&&!brandImg)?.45:1}}>
                {brandLoading?<IFlex><Loader size={16} className="spin"/> Analyzing...</IFlex>:<IFlex><Sparkles size={16}/> Analyze and Start</IFlex>}
              </button>
            </div>
            {brandDone&&(
              <div style={{marginTop:16,padding:14,borderRadius:12,background:"#f0fdf4",border:"1px solid #bbf7d0"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><CheckCircle2 size={18} color={T.gn}/><span style={{fontWeight:700,fontSize:13,color:"#166534"}}>Brand Analysis Complete</span></div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}><Badge c={T.gn}>Tone: Professional</Badge><Badge c={T.gn}>Product: SaaS Platform</Badge><Badge c={T.gn}>Logo extracted</Badge></div>
                <div style={{marginTop:10}}><PBar p={100}/></div>
              </div>
            )}
          </div>
          {!brandDone&&(
            <div style={{marginTop:24,display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
              {["https://apple.com/iphone","https://notion.so","https://stripe.com"].map(function(u){return <button key={u} onClick={function(){setBrandUrl(u)}} style={{padding:"8px 16px",borderRadius:10,border:"1px solid "+T.bd,background:T.sf,color:T.t2,fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}><ArrowUpRight size={12}/>{u.replace("https://","")}</button>})}
            </div>
          )}
        </div>
        <style>{".spin{animation:spin 1s linear infinite}@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"}</style>
      </div>
    );
  }

  /* ═══════ STEP 1 ═══════ */
  function renderConcept(){
    return(
      <div>
        <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Choose Video Concept</h2>
        <p style={{color:T.t2,fontSize:13,marginBottom:20}}>Select creative direction and format for your video.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:28}}>
          {CONCEPTS.map(function(c){var Ic=c.icon;return(
            <Card key={c.id} active={concept===c.id} onClick={function(){setConcept(c.id);setCTags([])}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <div style={{width:38,height:38,borderRadius:10,background:c.color+"14",display:"flex",alignItems:"center",justifyContent:"center"}}><Ic size={18} color={c.color}/></div>
                <div style={{flex:1}}><div style={{color:T.tx,fontWeight:700,fontSize:14}}>{c.label}</div><div style={{color:T.t2,fontSize:11}}>{c.desc}</div></div>
                {concept===c.id&&<CheckCircle2 size={16} color={T.p}/>}
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{c.tags.map(function(t){return <Chip key={t} sm active={concept===c.id&&cTags.includes(t)} onClick={function(e){e.stopPropagation();setConcept(c.id);setCTags(function(p){return p.includes(t)?p.filter(function(x){return x!==t}):p.concat([t])})}}>{t}</Chip>})}</div>
            </Card>
          )})}
        </div>
        <div style={{color:T.tx,fontWeight:600,fontSize:14,marginBottom:10}}>Aspect Ratio</div>
        <p style={{color:T.t3,fontSize:11,marginBottom:12}}>This will be used throughout the entire project.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
          {ASPECTS.map(function(a){return(
            <Card key={a.id} active={aspect===a.id} onClick={function(){setAspect(a.id)}} sx={{padding:14,textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><div style={{width:a.w*.55,height:a.h*.55,border:"2px solid "+(aspect===a.id?T.p:T.bd),borderRadius:3,background:aspect===a.id?T.pL:T.al}}/></div>
              <div style={{fontWeight:700,fontSize:14,color:aspect===a.id?T.p:T.tx}}>{a.label}</div>
              <div style={{fontSize:10,color:T.t3,marginTop:1}}>{a.desc}</div>
            </Card>
          )})}
        </div>
      </div>
    );
  }

  /* ═══════ STEP 2 ═══════ */
  function renderScript(){
    return(
      <div>
        <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Script Generation</h2>
        <p style={{color:T.t2,fontSize:13,marginBottom:14}}>AI-generated scripts or write your own.</p>
        <TabBr tabs={[{id:"ai",l:"AI Generated"},{id:"manual",l:"Write Manually"}]} active={sTab} onChange={setSTab}/>
        <div style={{marginTop:16}}>
          {sTab==="ai"?(
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {SCRIPTS.map(function(s){
                var exp=scriptExp===s.id;
                return(
                  <Card key={s.id} active={selScript===s.id} onClick={function(){setSelScript(s.id)}} sx={{padding:0,overflow:"hidden"}}>
                    <div style={{padding:16}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          {selScript===s.id?<CheckCircle2 size={16} color={T.p}/>:<div style={{width:16,height:16,borderRadius:99,border:"2px solid "+T.bd}}/>}
                          <span style={{color:T.tx,fontWeight:700,fontSize:13}}>{s.title}</span>
                          <Badge c={T.cy}><Clock size={9}/> {s.dur}</Badge>
                        </div>
                        <div style={{display:"flex",gap:3}}>
                          <button onClick={function(e){e.stopPropagation();setEditScript(s.id);setEditBody(s.body)}} style={{background:"none",border:"none",color:T.t3,cursor:"pointer",padding:4}}><Edit3 size={13}/></button>
                          <button onClick={function(e){e.stopPropagation()}} style={{background:"none",border:"none",color:T.t3,cursor:"pointer",padding:4}}><Copy size={13}/></button>
                        </div>
                      </div>
                      {editScript===s.id?(
                        <div onClick={function(e){e.stopPropagation()}}><Txa value={editBody} onChange={setEditBody} rows={3}/><div style={{display:"flex",gap:6,marginTop:6}}><Btn sm primary onClick={function(){setEditScript(null)}}>Save</Btn><Btn sm ghost onClick={function(){setEditScript(null)}}>Cancel</Btn></div></div>
                      ):<p style={{color:T.t2,fontSize:12,lineHeight:1.65,margin:"0 0 10px",paddingLeft:24}}>{s.body}</p>}
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,paddingLeft:24}}>
                        <div><div style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}><BarChart3 size={11} color={T.gn}/><span style={{fontSize:10,fontWeight:600,color:T.t2}}>Performance</span></div><ScoreB score={s.perf} color={T.gn}/></div>
                        <div><div style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}><Shield size={11} color={T.pu}/><span style={{fontSize:10,fontWeight:600,color:T.t2}}>Compliance</span></div><ScoreB score={s.comp} color={T.pu}/></div>
                      </div>
                      <button onClick={function(e){e.stopPropagation();setScriptExp(exp?null:s.id)}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:3,color:T.p,fontSize:11,fontWeight:600,paddingLeft:24,marginTop:8}}>{exp?<ChevronUp size={11}/>:<ChevronDown size={11}/>}{exp?"Less":"Why this script?"}</button>
                    </div>
                    {exp&&(
                      <div style={{background:T.al,borderTop:"1px solid "+T.bd,padding:16}} onClick={function(e){e.stopPropagation()}}>
                        <div style={{marginBottom:10}}><div style={{fontWeight:600,fontSize:11,color:T.tx,marginBottom:3}}>Why This Works</div><p style={{color:T.t2,fontSize:12,lineHeight:1.55,margin:0}}>{s.why}</p></div>
                        <div style={{marginBottom:10}}><div style={{fontWeight:600,fontSize:11,color:T.tx,marginBottom:3}}>Best For</div><p style={{color:T.t2,fontSize:12,margin:0}}>{s.best}</p></div>
                        <div><div style={{fontWeight:600,fontSize:11,color:T.tx,marginBottom:4}}>Strengths</div><div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{s.str.map(function(st){return <Badge key={st} c={T.gn}><ThumbsUp size={8}/> {st}</Badge>})}</div></div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          ):(
            <div><Txa value={customScript} onChange={setCustomScript} rows={8} placeholder="Write your script here..."/><div style={{display:"flex",justifyContent:"space-between",marginTop:8}}><span style={{color:T.t3,fontSize:11}}>{customScript.length} chars</span><Btn sm ghost><Wand2 size={13}/> AI Polish</Btn></div></div>
          )}
        </div>
      </div>
    );
  }

  /* ═══════ STEP 3 ═══════ */
  function renderSceneConfig(){
    var selectedAspect=ASPECTS.find(function(a){return a.id===aspect});
    return(
      <div>
        <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Scene Configuration</h2>
        <p style={{color:T.t2,fontSize:13,marginBottom:24}}>Choose your AI video model and configure the number of scenes.</p>
        <div style={{display:"flex",gap:10,marginBottom:24,flexWrap:"wrap"}}>
          <div style={{padding:"8px 14px",borderRadius:10,background:T.pL,border:"1px solid "+T.p+"22",display:"flex",alignItems:"center",gap:6}}><Monitor size={13} color={T.p}/><span style={{fontSize:12,fontWeight:600,color:T.p}}>{selectedAspect?selectedAspect.label+" · "+selectedAspect.desc:aspect}</span></div>
          {concept&&<div style={{padding:"8px 14px",borderRadius:10,background:T.al,border:"1px solid "+T.bd,display:"flex",alignItems:"center",gap:6}}><Clapperboard size={13} color={T.t2}/><span style={{fontSize:12,fontWeight:600,color:T.tx}}>{(CONCEPTS.find(function(c){return c.id===concept})||{}).label}</span></div>}
        </div>
        <div style={{color:T.tx,fontWeight:600,fontSize:14,marginBottom:10}}>AI Video Model</div>
        <p style={{color:T.t3,fontSize:11,marginBottom:12}}>Select the model that will generate your video scenes.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:28}}>
          {MODELS.map(function(m){return(
            <Card key={m.id} active={defModel===m.id} onClick={function(){setDefModel(m.id);if(sceneCount)setScenes(makeScenes(sceneCount,m.id))}} sx={{padding:16}}>
              <div style={{fontWeight:700,fontSize:14,color:defModel===m.id?T.p:T.tx,marginBottom:6}}>{m.name}</div>
              <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:6}}><Badge c={T.cy}><Zap size={8}/> {m.quality}</Badge><Badge c={T.ac}><Clock size={8}/> {m.speed}</Badge></div>
              <div style={{fontSize:11,color:T.t3}}>Durations: {m.durations.join(", ")}s</div>
            </Card>
          )})}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><span style={{color:T.tx,fontWeight:600,fontSize:14}}>Number of Scenes</span><span style={{fontSize:10,color:T.t3,background:T.al,padding:"2px 8px",borderRadius:6,fontWeight:500}}>Optional</span></div>
        <p style={{color:T.t3,fontSize:11,marginBottom:12}}>Choose a preset or custom count. Skip to auto-configure with 8 scenes.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:14}}>
          {[4,6,8,10,12,15].map(function(n){var md=MODELS.find(function(m){return m.id===defModel});return(
            <Card key={n} active={sceneCount===n} onClick={function(){setSceneCount(n);setCustomSceneCount("");setScenes(makeScenes(n,defModel));setSbDone(false);setVidDone(false);setSsel({})}}>
              <div style={{textAlign:"center",padding:"4px 0"}}><div style={{fontSize:26,fontWeight:800,color:sceneCount===n?T.p:T.t3,lineHeight:1}}>{n}</div><div style={{color:T.t2,fontSize:10,marginTop:4}}>~{Math.round(n*(md?md.defaultDur:4))}s</div></div>
            </Card>
          )})}
        </div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:6,background:T.al,borderRadius:10,border:"1.5px solid "+T.bd,padding:"6px 4px"}}>
            <button onClick={function(){var v=sceneCount||8;if(v>2){var nv=v-1;setSceneCount(nv);setCustomSceneCount(String(nv));setScenes(makeScenes(nv,defModel));setSbDone(false);setVidDone(false);setSsel({})}}} style={{width:32,height:32,borderRadius:8,border:"none",background:T.sf,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Minus size={14} color={T.t2}/></button>
            <input value={customSceneCount} onChange={function(e){var v=e.target.value.replace(/\D/g,"");setCustomSceneCount(v);var n=parseInt(v);if(n>=2&&n<=30){setSceneCount(n);setScenes(makeScenes(n,defModel));setSbDone(false);setVidDone(false);setSsel({})}}} placeholder={String(sceneCount||"—")} style={{width:48,textAlign:"center",border:"none",background:"transparent",fontSize:18,fontWeight:700,color:T.tx,outline:"none",fontFamily:"inherit"}}/>
            <button onClick={function(){var v=sceneCount||8;if(v<30){var nv=v+1;setSceneCount(nv);setCustomSceneCount(String(nv));setScenes(makeScenes(nv,defModel));setSbDone(false);setVidDone(false);setSsel({})}}} style={{width:32,height:32,borderRadius:8,border:"none",background:T.sf,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Plus size={14} color={T.t2}/></button>
          </div>
          <span style={{fontSize:12,color:T.t3}}>scenes (2–30)</span>
          {sceneCount&&<div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:12,color:T.t2}}>Estimated:</span><Badge c={T.cy}><Clock size={9}/> ~{Math.round(sceneCount*((MODELS.find(function(m){return m.id===defModel})||{}).defaultDur||4))}s</Badge></div>}
        </div>
      </div>
    );
  }

  /* ═══════ STEP 4: STORYBOARD — Improved ═══════ */
  function renderStoryboard(){
    var selectedAspect=ASPECTS.find(function(a){return a.id===aspect});
    return(
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div>
            <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Visual Storyboard</h2>
            <div style={{display:"flex",gap:8,alignItems:"center"}}><p style={{color:T.t2,fontSize:12,margin:0}}>Configure and preview your scene storyboard.</p><Badge c={T.cy}>{selectedAspect?selectedAspect.label:aspect}</Badge><Badge c={T.pu}>{scenes.length} scenes</Badge></div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {sbDone&&<div style={{display:"flex",gap:2,background:T.al,borderRadius:8,padding:2,border:"1px solid "+T.bd}}><button onClick={function(){setSbView("grid")}} style={{padding:"5px 10px",borderRadius:6,border:"none",cursor:"pointer",background:sbView==="grid"?T.sf:"transparent",color:sbView==="grid"?T.tx:T.t3,fontSize:11,fontWeight:600}}><Layers size={11}/></button><button onClick={function(){setSbView("list")}} style={{padding:"5px 10px",borderRadius:6,border:"none",cursor:"pointer",background:sbView==="list"?T.sf:"transparent",color:sbView==="list"?T.tx:T.t3,fontSize:11,fontWeight:600}}><Layout size={11}/></button></div>}
            {sbDone&&<Btn sm ghost onClick={function(){setSbDone(false);handleGenSB()}}><RefreshCw size={12}/> Regenerate</Btn>}
          </div>
        </div>

        {concept==="ugc"&&(
          <Card sx={{padding:14,marginBottom:16,background:T.al,border:"1.5px dashed "+T.bd}}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:52,height:52,borderRadius:12,background:charRef?T.pM:T.sf,border:"1.5px dashed "+(charRef?T.p:T.bd),display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} onClick={function(){cRef.current&&cRef.current.click()}}>{charRef?<CheckCircle2 size={20} color={T.p}/>:<User size={20} color={T.t3}/>}</div>
              <input ref={cRef} type="file" accept="image/*" style={{display:"none"}} onChange={function(e){if(e.target.files&&e.target.files[0])setCharRef(e.target.files[0].name)}}/>
              <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:T.tx}}>UGC Character Reference</div><div style={{fontSize:11,color:T.t2}}>Upload face/character reference for consistent appearance</div>{charRef&&<Badge c={T.gn}><Check size={9}/> {charRef}</Badge>}</div>
              <Btn sm ghost onClick={function(){cRef.current&&cRef.current.click()}}><Upload size={12}/> {charRef?"Replace":"Upload"}</Btn>
            </div>
          </Card>
        )}

        {!sbDone&&(
          <Card sx={{padding:20,marginBottom:16,background:T.sf}}>
            <div style={{fontSize:14,fontWeight:700,color:T.tx,marginBottom:12}}>Image Generation Model</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:18}}>
              {IMAGE_MODELS.map(function(m){return(
                <Card key={m.id} active={sbModel===m.id} onClick={function(){setSbModel(m.id)}} sx={{padding:14,textAlign:"center"}}>
                  <div style={{fontWeight:700,fontSize:13,color:sbModel===m.id?T.p:T.tx,marginBottom:4}}>{m.name}</div>
                  <div style={{display:"flex",gap:4,justifyContent:"center"}}><Badge c={T.cy}>{m.quality}</Badge><Badge c={T.ac}>{m.speed}</Badge></div>
                </Card>
              )})}
            </div>
            <div style={{borderTop:"1px solid "+T.bd,paddingTop:16,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{fontSize:12,color:T.t3}}>{scenes.length} scenes will be generated using <strong style={{color:T.tx}}>{(IMAGE_MODELS.find(function(m){return m.id===sbModel})||{}).name}</strong></div>
              <Btn primary onClick={handleGenSB} dis={gen}><Sparkles size={14}/> Generate Storyboard</Btn>
            </div>
          </Card>
        )}

        {gen&&!sbDone?(
          <div style={{textAlign:"center",padding:60}}>
            <div style={{width:56,height:56,borderRadius:14,background:T.pL,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Loader size={24} color={T.p} className="spin"/></div>
            <div style={{color:T.tx,fontWeight:700,fontSize:15,marginBottom:6}}>Generating Storyboard</div>
            <div style={{color:T.t3,fontSize:12,marginBottom:16}}>Creating visual frames for {scenes.length} scenes...</div>
            <div style={{maxWidth:280,margin:"0 auto"}}><PBar p={sbProg}/></div>
            <div style={{color:T.p,fontSize:12,fontWeight:600,marginTop:6}}>{Math.round(sbProg)}%</div>
          </div>
        ):sbDone?(
          <div>
            {/* Enlarged scene modal */}
            {focusScene!==null&&scenes[focusScene]&&(
              <Card active sx={{padding:0,overflow:"hidden",marginBottom:16,border:"2px solid "+T.p}}>
                <div style={{display:"flex",minHeight:260}}>
                  <div style={{width:340,background:sD(focusScene,scenes.length),display:"flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0}}>
                    <Image size={36} color="#00000018"/>
                    <div style={{position:"absolute",top:10,left:10,display:"flex",gap:4}}><Badge c={T.tx}>#{scenes[focusScene].id}</Badge><Badge c={T.cy}>{scenes[focusScene].duration}s</Badge></div>
                    {scenes[focusScene].imageModel&&<div style={{position:"absolute",bottom:10,left:10}}><Badge c={T.pu}>{(IMAGE_MODELS.find(function(m){return m.id===scenes[focusScene].imageModel})||{}).name}</Badge></div>}
                    {regenScene===focusScene&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center"}}><Loader size={28} color="white" className="spin"/></div>}
                  </div>
                  <div style={{flex:1,padding:20,display:"flex",flexDirection:"column",gap:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <span style={{fontWeight:700,fontSize:17,color:T.tx}}>{scenes[focusScene].title}</span>
                      <button onClick={function(){setFocusScene(null)}} style={{background:T.al,border:"none",borderRadius:8,width:32,height:32,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><X size={14} color={T.t3}/></button>
                    </div>
                    <p style={{color:T.t2,fontSize:13,lineHeight:1.6,margin:0}}>{scenes[focusScene].description}</p>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                      <div><div style={{fontSize:10,fontWeight:600,color:T.t3,marginBottom:4}}>CAMERA</div><Sel sm value={scenes[focusScene].camera} onChange={function(v){usc(focusScene,{camera:v})}} options={(CAMERAS[scenes[focusScene].type]||CAMERAS.action).map(function(c){return{v:c,l:c}})}/></div>
                      <div><div style={{fontSize:10,fontWeight:600,color:T.t3,marginBottom:4}}>MOOD</div><Sel sm value={scenes[focusScene].mood} onChange={function(v){usc(focusScene,{mood:v})}} options={MOODS.map(function(m){return{v:m,l:m}})}/></div>
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <Btn sm primary onClick={function(){regenSingle(focusScene)}} dis={regenScene!==null}><RefreshCw size={11}/> Regenerate</Btn>
                      <Btn sm ghost onClick={function(){setEditIdx(focusScene);setEditDesc(scenes[focusScene].description)}}><Edit3 size={11}/> Edit</Btn>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Grid / List view */}
            <div style={{display:"grid",gridTemplateColumns:sbView==="grid"?"repeat(auto-fill,minmax(260px,1fr))":"1fr",gap:12}}>
              {scenes.map(function(sc,i){
                if(focusScene===i)return null;
                var mdl=MODELS.find(function(m){return m.id===sc.model})||MODELS[0];
                var cams=CAMERAS[sc.type]||CAMERAS.action;
                var imgMdl=IMAGE_MODELS.find(function(m){return m.id===sc.imageModel});

                if(sbView==="list"){
                  return(
                    <Card key={sc.id} sx={{padding:0,overflow:"hidden"}}>
                      <div style={{display:"flex",alignItems:"stretch"}}>
                        <div style={{width:180,background:sG(i,scenes.length),display:"flex",alignItems:"center",justifyContent:"center",position:"relative",cursor:"pointer",flexShrink:0}} onClick={function(){setFocusScene(i)}}>
                          <Image size={18} color="#00000012"/>
                          <div style={{position:"absolute",top:6,left:6}}><Badge c={T.tx}>#{sc.id}</Badge></div>
                          <div style={{position:"absolute",bottom:6,right:6,display:"flex",gap:3}}>
                            <button onClick={function(e){e.stopPropagation();setFocusScene(i)}} style={{width:22,height:22,borderRadius:5,background:"rgba(255,255,255,.8)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Maximize2 size={10}/></button>
                            <button onClick={function(e){e.stopPropagation();regenSingle(i)}} disabled={regenScene!==null} style={{width:22,height:22,borderRadius:5,background:"rgba(255,255,255,.8)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><RotateCcw size={10}/></button>
                          </div>
                          {regenScene===i&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center"}}><Loader size={18} color="white" className="spin"/></div>}
                        </div>
                        <div style={{flex:1,padding:14,display:"flex",flexDirection:"column",gap:6}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontWeight:700,fontSize:13,color:T.tx}}>{sc.title}</span><div style={{display:"flex",gap:4}}>{imgMdl&&<Badge c={T.pu}>{imgMdl.name}</Badge>}<Badge c={T.cy}>{sc.duration}s</Badge></div></div>
                          <p style={{color:T.t2,fontSize:11,lineHeight:1.5,margin:0}}>{sc.description}</p>
                          <div style={{display:"flex",gap:6}}>
                            <div style={{width:140}}><Sel sm value={sc.camera} onChange={function(v){usc(i,{camera:v})}} options={cams.map(function(c){return{v:c,l:c}})}/></div>
                            <div style={{width:100}}><Sel sm value={sc.mood} onChange={function(v){usc(i,{mood:v})}} options={MOODS.map(function(m){return{v:m,l:m}})}/></div>
                            <div style={{width:120}}><Sel sm value={sc.model} onChange={function(v){var nm=MODELS.find(function(m){return m.id===v});usc(i,{model:v,duration:nm?nm.defaultDur:4})}} options={MODELS.map(function(m){return{v:m.id,l:m.name}})}/></div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                }

                return(
                  <Card key={sc.id} sx={{padding:0,overflow:"hidden"}}>
                    <div style={{height:130,background:sG(i,scenes.length),display:"flex",alignItems:"center",justifyContent:"center",position:"relative",cursor:"pointer"}} onClick={function(){setFocusScene(i)}}>
                      <Image size={22} color="#00000012"/>
                      <div style={{position:"absolute",top:6,left:6,display:"flex",gap:3}}><Badge c={T.tx}>#{sc.id}</Badge><Badge c={T.cy}>{sc.duration}s</Badge></div>
                      <div style={{position:"absolute",top:6,right:6,display:"flex",gap:3}}>
                        <button onClick={function(e){e.stopPropagation();setFocusScene(i)}} style={{width:24,height:24,borderRadius:6,background:"rgba(255,255,255,.85)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}} title="Enlarge"><Maximize2 size={11}/></button>
                        <button onClick={function(e){e.stopPropagation();regenSingle(i)}} disabled={regenScene!==null} style={{width:24,height:24,borderRadius:6,background:"rgba(255,255,255,.85)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}} title="Regenerate"><RotateCcw size={11}/></button>
                      </div>
                      {imgMdl&&<div style={{position:"absolute",bottom:6,left:6}}><Badge c={T.pu}>{imgMdl.name}</Badge></div>}
                      {regenScene===i&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center"}}><Loader size={20} color="white" className="spin"/></div>}
                    </div>
                    <div style={{padding:12}}>
                      <div style={{color:T.tx,fontWeight:600,fontSize:12,marginBottom:4}}>{sc.title}</div>
                      {editIdx===i?(
                        <div><Txa value={editDesc} onChange={setEditDesc} rows={2}/><div style={{display:"flex",gap:5,marginTop:5}}><Btn sm primary onClick={function(){usc(i,{description:editDesc,prompt:editDesc});setEditIdx(null)}}>Save</Btn><Btn sm ghost onClick={function(){setEditIdx(null)}}>Cancel</Btn></div></div>
                      ):<p style={{color:T.t2,fontSize:11,lineHeight:1.5,margin:"0 0 8px"}}>{sc.description}</p>}
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,marginBottom:4}}>
                        <Sel sm value={sc.model} onChange={function(v){var nm=MODELS.find(function(m){return m.id===v});usc(i,{model:v,duration:nm?nm.defaultDur:4})}} options={MODELS.map(function(m){return{v:m.id,l:m.name}})}/>
                        <Sel sm value={sc.duration} onChange={function(v){usc(i,{duration:+v})}} options={mdl.durations.map(function(d){return{v:d,l:d+"s"}})}/>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                        <Sel sm value={sc.camera} onChange={function(v){usc(i,{camera:v})}} options={cams.map(function(c){return{v:c,l:c}})}/>
                        <Sel sm value={sc.mood} onChange={function(v){usc(i,{mood:v})}} options={MOODS.map(function(m){return{v:m,l:m}})}/>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ):(
          <Card sx={{textAlign:"center",padding:60,background:T.al}}><Layout size={32} color={T.t3} style={{marginBottom:10}}/><div style={{fontSize:15,fontWeight:600,color:T.t2}}>Select a model and generate your storyboard</div><div style={{fontSize:12,color:T.t3,marginTop:4}}>{scenes.length} scenes configured</div></Card>
        )}
        <style>{".spin{animation:spin 1s linear infinite}@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"}</style>
      </div>
    );
  }

  /* ═══════ STEP 5 ═══════ */
  function renderVoice(){
    var flt=vFilter==="all"?VOICES:VOICES.filter(function(v){return v.gender.toLowerCase()===vFilter});
    return(
      <div>
        <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Voiceover Selection</h2>
        <p style={{color:T.t2,fontSize:13,marginBottom:14}}>AI recommended voices for your video.</p>
        {sugVoices.length>0&&(
          <div style={{marginBottom:16,padding:16,borderRadius:14,background:T.pL,border:"1px solid "+T.p+"22"}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}><Sparkles size={13} color={T.p}/><span style={{fontSize:12,fontWeight:700,color:T.p}}>AI Recommended</span></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              {sugVoices.map(function(vid){var v=VOICES.find(function(x){return x.id===vid});if(!v)return null;return(
                <Card key={v.id} active={voice===v.id} onClick={function(){setVoice(v.id)}} sx={{padding:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <button onClick={function(e){e.stopPropagation();toggleVoicePreview(v.id)}} style={{width:32,height:32,borderRadius:99,background:playingVoice===v.id?"linear-gradient(135deg,"+T.p+","+T.ac+")":T.al,border:playingVoice===v.id?"none":"1.5px solid "+T.bd,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}}>{playingVoice===v.id?<Pause size={12} color="white"/>:<Play size={12} color={T.t2}/>}</button>
                    <div style={{flex:1}}><div style={{fontWeight:600,fontSize:12,color:T.tx}}>{v.name}</div><div style={{fontSize:10,color:T.t3}}>{v.accent}</div></div>
                    {playingVoice===v.id&&<div style={{display:"flex",gap:1,alignItems:"center",height:16}}>{[12,18,8,16,10,14,7].map(function(h,hi){return <div key={hi} style={{width:2,height:h,background:T.p,borderRadius:1,animation:"wave .6s ease-in-out "+hi*0.08+"s infinite alternate"}}/>})}</div>}
                    {voice===v.id&&<CheckCircle2 size={14} color={T.p}/>}
                  </div>
                </Card>
              )})}
            </div>
          </div>
        )}
        <div style={{display:"flex",gap:6,marginBottom:14}}>{["all","female","male","non-binary"].map(function(f){return <Chip key={f} active={vFilter===f} onClick={function(){setVFilter(f)}}>{f.charAt(0).toUpperCase()+f.slice(1)}</Chip>})}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>
          {flt.map(function(v){return(
            <Card key={v.id} active={voice===v.id} onClick={function(){setVoice(v.id)}} sx={{padding:14}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <button onClick={function(e){e.stopPropagation();toggleVoicePreview(v.id)}} style={{width:36,height:36,borderRadius:99,background:playingVoice===v.id?"linear-gradient(135deg,"+T.p+","+T.ac+")":T.al,border:playingVoice===v.id?"none":"1.5px solid "+T.bd,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}}>{playingVoice===v.id?<Pause size={13} color="white"/>:<Play size={13} color={T.t2}/>}</button>
                <div style={{flex:1}}>
                  <div style={{color:T.tx,fontWeight:600,fontSize:13}}>{v.name}</div>
                  <div style={{color:T.t3,fontSize:10}}>{v.tone}</div>
                </div>
                {playingVoice===v.id&&<div style={{display:"flex",gap:1,alignItems:"center",height:18}}>{[14,20,10,18,12,16,8].map(function(h,hi){return <div key={hi} style={{width:2,height:h,background:T.p,borderRadius:1,animation:"wave .6s ease-in-out "+hi*0.08+"s infinite alternate"}}/>})}</div>}
                {voice===v.id&&<CheckCircle2 size={14} color={T.p}/>}
              </div>
              <div style={{display:"flex",gap:4}}><Badge c={T.pu}>{v.gender}</Badge><Badge c={T.ac}>{v.accent}</Badge></div>
            </Card>
          )})}
        </div>
        <style>{"@keyframes wave{0%{transform:scaleY(.4)}100%{transform:scaleY(1)}}"}</style>
      </div>
    );
  }

  /* ═══════ STEP 6: SUBTITLES — Bigger Preview, Side-by-Side ═══════ */
  function renderSubs(){
    var asp=ASPECTS.find(function(a){return a.id===aspect})||ASPECTS[0];
    /* Make the preview much bigger */
    var previewScale=1.8;
    var prevW=Math.min(asp.pw*previewScale,420);
    var prevH=prevW*(asp.ph/asp.pw);
    var subObj=SUBS.find(function(s){return s.id===subStyle});
    var posMap={top:"14%",center:"47%",bottom:"80%"};
    var szMap={small:12,medium:16,large:20};

    return(
      <div>
        <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Subtitle Style</h2>
        <p style={{color:T.t2,fontSize:13,marginBottom:24}}>Choose how subtitles appear in your video.</p>

        <div style={{display:"grid",gridTemplateColumns:"5fr 6fr",gap:32,alignItems:"start"}}>
          {/* LEFT: Controls */}
          <div>
            <div style={{fontSize:14,fontWeight:700,color:T.tx,marginBottom:14}}>Choose Style</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:24}}>
              {SUBS.map(function(s){return(
                <Card key={s.id} active={subStyle===s.id} onClick={function(){setSubStyle(s.id)}} sx={{padding:0,overflow:"hidden"}}>
                  {s.noVis?(
                    <div style={{height:64,background:T.al,display:"flex",alignItems:"center",justifyContent:"center"}}><XCircle size={22} color={T.t3}/></div>
                  ):(
                    <div style={{height:64,background:"#1a1613",display:"flex",alignItems:"flex-end",justifyContent:"center",padding:8,position:"relative"}}>
                      <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.6),transparent)"}}/>
                      <span style={{position:"relative",fontSize:11,fontWeight:700,color:s.color||"#FFF",background:(s.bg&&s.bg!=="none")?s.bg:"transparent",padding:(s.bg&&s.bg!=="none")?"3px 8px":"0",borderRadius:4,textShadow:s.shadow?"0 1px 4px rgba(0,0,0,.9)":"none"}}>{s.label}</span>
                    </div>
                  )}
                  <div style={{padding:10,textAlign:"center"}}>
                    <div style={{fontWeight:600,fontSize:12,color:subStyle===s.id?T.p:T.tx}}>{s.label}</div>
                    <div style={{fontSize:10,color:T.t3,marginTop:2}}>{s.preview}</div>
                  </div>
                </Card>
              )})}
            </div>

            {subStyle!=="none"&&(
              <div style={{display:"flex",flexDirection:"column",gap:20}}>
                <div>
                  <div style={{fontSize:14,fontWeight:700,color:T.tx,marginBottom:10}}>Position</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                    {["top","center","bottom"].map(function(p){return <button key={p} onClick={function(){setSubPos(p)}} style={{padding:"12px",borderRadius:10,border:subPos===p?"2px solid "+T.p:"1.5px solid "+T.bd,background:subPos===p?T.pL:T.sf,color:subPos===p?T.p:T.t2,fontSize:12,fontWeight:600,cursor:"pointer",textTransform:"capitalize",transition:"all .15s"}}>{p}</button>})}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:14,fontWeight:700,color:T.tx,marginBottom:10}}>Text Size</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                    {["small","medium","large"].map(function(s){return <button key={s} onClick={function(){setSubSz(s)}} style={{padding:"12px",borderRadius:10,border:subSz===s?"2px solid "+T.p:"1.5px solid "+T.bd,background:subSz===s?T.pL:T.sf,color:subSz===s?T.p:T.t2,fontSize:12,fontWeight:600,cursor:"pointer",textTransform:"capitalize",transition:"all .15s"}}>{s}</button>})}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Big Preview */}
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontSize:14,fontWeight:700,color:T.tx}}>Live Preview</div>
              <Badge c={T.cy}>{aspect}</Badge>
            </div>
            <div style={{display:"flex",justifyContent:"center",background:"#0f0d0b",borderRadius:16,padding:24,border:"1px solid "+T.bd}}>
              <div style={{width:prevW,height:prevH,background:"linear-gradient(135deg,#1a1613,#2d2520)",borderRadius:12,position:"relative",overflow:"hidden",boxShadow:"0 12px 40px rgba(0,0,0,.4)"}}>
                {/* Simulated video content */}
                <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,hsl(200,30%,25%),hsl(260,20%,20%))"}}/>
                <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.5),transparent 50%)"}}/>

                {/* Play icon watermark */}
                <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",opacity:.08}}><Play size={48} color="white"/></div>

                {/* Scene indicator */}
                <div style={{position:"absolute",top:10,left:10,display:"flex",gap:4}}>
                  <Badge c="#FFF">Scene 3</Badge>
                </div>

                {/* Subtitle */}
                {subStyle!=="none"&&subObj&&!subObj.noVis&&(
                  <div style={{position:"absolute",left:"50%",transform:"translateX(-50%)",top:posMap[subPos],display:"flex",justifyContent:"center",width:"85%"}}>
                    <span style={{fontSize:szMap[subSz],fontWeight:700,color:subObj.color||"#FFF",background:(subObj.bg&&subObj.bg!=="none")?subObj.bg:"transparent",padding:(subObj.bg&&subObj.bg!=="none")?"5px 14px":"0",borderRadius:5,textShadow:subObj.shadow?"0 2px 8px rgba(0,0,0,.9)":"none",textAlign:"center",lineHeight:1.4,letterSpacing:".01em"}}>Your brand deserves<br/>to be felt.</span>
                  </div>
                )}

                {/* Bottom info */}
                <div style={{position:"absolute",bottom:10,left:10,right:10,display:"flex",justifyContent:"space-between"}}>
                  <Badge c="#FFF">{aspect}</Badge>
                  <Badge c="#FFF">{subObj?subObj.label:"None"} · {subPos} · {subSz}</Badge>
                </div>

                {/* Fake progress bar */}
                <div style={{position:"absolute",bottom:0,left:0,right:0,height:3,background:"rgba(255,255,255,.08)"}}><div style={{width:"40%",height:"100%",background:T.p}}/></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ═══════ STEP 7: VIDEO GEN — Improved ═══════ */
  function renderVideoGen(){
    var selC=Object.values(ssel).filter(function(v){return v}).length;
    var genCount=scenes.filter(function(s){return s.generated}).length;
    return(
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:20}}>
          <div>
            <h2 style={{color:T.tx,fontSize:22,fontWeight:700,marginBottom:4}}>Video Generation</h2>
            <p style={{color:T.t2,fontSize:12}}>Generate video clips from your storyboard. Edit prompts, select scenes, and generate.</p>
          </div>
        </div>

        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}>
          {[{icon:Film,color:T.p,val:scenes.length,label:"Total Scenes"},{icon:CheckCircle2,color:T.gn,val:genCount,label:"Generated"},{icon:Clock,color:T.ac,val:totD+"s",label:"Duration"},{icon:Zap,color:T.pu,val:(MODELS.find(function(m){return m.id===defModel})||{}).name,label:"Model"}].map(function(s,idx){return(
            <Card key={idx} sx={{padding:14}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:36,height:36,borderRadius:9,background:s.color+"14",display:"flex",alignItems:"center",justifyContent:"center"}}><s.icon size={16} color={s.color}/></div>
                <div><div style={{fontSize:18,fontWeight:800,color:T.tx,lineHeight:1}}>{s.val}</div><div style={{fontSize:10,color:T.t3,marginTop:2}}>{s.label}</div></div>
              </div>
            </Card>
          )})}
        </div>

        {/* Action bar */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,padding:"10px 16px",background:T.al,borderRadius:12,border:"1px solid "+T.bd}}>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <Btn sm ghost onClick={toggleAll}>{allSel?<IFlex><CheckSquare size={12}/> Deselect All</IFlex>:<IFlex><Square size={12}/> Select All</IFlex>}</Btn>
            {selC>0&&<span style={{fontSize:11,color:T.p,fontWeight:600}}>{selC} selected</span>}
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {/* Outro toggle */}
            <button onClick={function(){setOutro(!outro)}} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,border:"1px solid "+T.bd,background:outro?T.pL:T.sf,color:outro?T.p:T.t2,fontSize:11,fontWeight:600,cursor:"pointer"}}>{outro?<CheckCircle2 size={11}/>:<ImagePlus size={11}/>} Outro {outro?"ON":"OFF"}</button>
            {outro&&<button onClick={function(){outroRef.current&&outroRef.current.click()}} style={{display:"flex",alignItems:"center",gap:4,padding:"6px 12px",borderRadius:8,border:"1px solid "+T.bd,background:outroImg?T.pL:T.sf,color:outroImg?T.p:T.t2,fontSize:11,fontWeight:600,cursor:"pointer"}}><Upload size={10}/>{outroImg||"Upload Image"}</button>}
            <input ref={outroRef} type="file" accept="image/*" style={{display:"none"}} onChange={function(e){if(e.target.files&&e.target.files[0])setOutroImg(e.target.files[0].name)}}/>
            {!gen&&!vidDone&&<Btn primary onClick={function(){if(!someSel)toggleAll();handleGenVid()}}><Zap size={13}/> Generate {selC>0?selC+" Scenes":"All"}</Btn>}
            {vidDone&&!gen&&<Btn primary onClick={goNext}>Continue to Timeline <ChevronRight size={14}/></Btn>}
          </div>
        </div>

        {gen&&!vidDone?(
          <div style={{textAlign:"center",padding:60}}>
            <div style={{width:64,height:64,borderRadius:16,background:T.pL,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Loader size={28} color={T.p} className="spin"/></div>
            <div style={{color:T.tx,fontWeight:700,fontSize:16,marginBottom:6}}>Generating Video Scenes</div>
            <div style={{color:T.t3,fontSize:12,marginBottom:16}}>Processing with AI models — this may take a moment</div>
            <div style={{maxWidth:360,margin:"0 auto"}}><PBar p={vidProg} h={6}/></div>
            <div style={{color:T.p,fontSize:14,fontWeight:700,marginTop:8}}>{Math.round(vidProg)}%</div>
          </div>
        ):(
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {/* Focused scene */}
            {focusScene!==null&&scenes[focusScene]&&(function(){var vers=sceneVersions[focusScene]||[];var curVerI=sceneVerIdx[focusScene]||0;var hasVer=vers.length>1;return(
              <Card active sx={{padding:0,overflow:"hidden",border:"2px solid "+T.p}}>
                <div style={{display:"flex",minHeight:260}}>
                  <div style={{width:320,background:scenes[focusScene].generated?sD(focusScene,scenes.length):sG(focusScene,scenes.length),display:"flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,flexDirection:"column"}}>
                    {scenes[focusScene].generated?<div style={{width:56,height:56,borderRadius:99,background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Play size={24} color="white"/></div>:<Image size={28} color="#00000018"/>}
                    <div style={{position:"absolute",top:8,left:8}}><Badge c={scenes[focusScene].generated?T.gn:T.ac}>{scenes[focusScene].generated?"Generated x"+scenes[focusScene].genCount:"Pending"}</Badge></div>
                    {/* Version navigation */}
                    {hasVer&&<div style={{position:"absolute",bottom:8,left:8,right:8,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                      <button onClick={function(){setSceneVerIdx(function(p){var o=Object.assign({},p);o[focusScene]=Math.max(0,(p[focusScene]||0)-1);return o})}} disabled={curVerI<=0} style={{width:24,height:24,borderRadius:6,background:"rgba(255,255,255,.8)",border:"none",cursor:curVerI>0?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center",opacity:curVerI>0?1:.4}}><ArrowLeft size={11}/></button>
                      <span style={{fontSize:11,fontWeight:700,color:"white",background:"rgba(0,0,0,.4)",padding:"2px 10px",borderRadius:6}}>V{vers[curVerI]?vers[curVerI].ver:1} of {vers.length}</span>
                      <button onClick={function(){setSceneVerIdx(function(p){var o=Object.assign({},p);o[focusScene]=Math.min(vers.length-1,(p[focusScene]||0)+1);return o})}} disabled={curVerI>=vers.length-1} style={{width:24,height:24,borderRadius:6,background:"rgba(255,255,255,.8)",border:"none",cursor:curVerI<vers.length-1?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center",opacity:curVerI<vers.length-1?1:.4}}><ArrowRight size={11}/></button>
                    </div>}
                    {regenScene===focusScene&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center"}}><Loader size={28} color="white" className="spin"/></div>}
                  </div>
                  <div style={{flex:1,padding:18,display:"flex",flexDirection:"column",gap:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontWeight:700,fontSize:16,color:T.tx}}>{scenes[focusScene].title}</span><button onClick={function(){setFocusScene(null)}} style={{background:T.al,border:"none",borderRadius:6,width:28,height:28,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><X size={14} color={T.t3}/></button></div>
                    {/* Voiceover script */}
                    {scenes[focusScene].voScript&&<div style={{padding:"8px 12px",borderRadius:8,background:T.pu+"0D",border:"1px solid "+T.pu+"20"}}><div style={{fontSize:9,fontWeight:700,color:T.pu,letterSpacing:.5,marginBottom:3}}>VOICEOVER SCRIPT</div><div style={{fontSize:12,color:T.tx,fontStyle:"italic",lineHeight:1.5}}>"{scenes[focusScene].voScript}"</div></div>}
                    <div><div style={{fontSize:10,fontWeight:600,color:T.t3,marginBottom:4}}>PROMPT</div><textarea value={scenes[focusScene].prompt} onChange={function(e){usc(focusScene,{prompt:e.target.value})}} rows={3} style={{width:"100%",background:T.al,border:"1.5px solid "+T.bd,borderRadius:8,padding:10,color:T.tx,fontSize:12,fontFamily:"inherit",resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.5}}/></div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
                      <div style={{width:130}}><Sel sm value={scenes[focusScene].model} onChange={function(v){var nm=MODELS.find(function(m){return m.id===v});usc(focusScene,{model:v,duration:nm?nm.defaultDur:4})}} options={MODELS.map(function(m){return{v:m.id,l:m.name}})}/></div>
                      <div style={{width:70}}><Sel sm value={scenes[focusScene].duration} onChange={function(v){usc(focusScene,{duration:+v})}} options={(MODELS.find(function(m){return m.id===scenes[focusScene].model})||{durations:[4]}).durations.map(function(d){return{v:d,l:d+"s"}})}/></div>
                      <Btn sm primary onClick={function(){regenSingle(focusScene)}} dis={regenScene!==null}><RefreshCw size={11}/> Regenerate</Btn>
                      {scenes[focusScene].generated&&<Btn sm ghost onClick={function(){setSceneVersions(function(prev){var o=Object.assign({},prev);var arr=o[focusScene]||[];if(arr.length>0){arr=arr.map(function(v,vi){return vi===curVerI?Object.assign({},v,{savedAt:Date.now()}):v})}o[focusScene]=arr;return o})}}><Save size={11}/> Save</Btn>}
                    </div>
                    <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{getSceneAISugg(scenes[focusScene]).map(function(s,idx){return <button key={idx} onClick={function(){usc(focusScene,{prompt:scenes[focusScene].prompt+". "+s})}} style={{padding:"3px 8px",borderRadius:6,border:"1px solid "+T.bd,background:T.al,color:T.t2,fontSize:10,cursor:"pointer"}}><Wand2 size={8} style={{display:"inline",marginRight:3}}/>{s}</button>})}</div>
                  </div>
                </div>
              </Card>
            )})()}

            {/* Scene grid */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12}}>
              {scenes.map(function(sc,i){
                if(focusScene===i)return null;
                return(
                  <Card key={sc.id} sx={{padding:0,overflow:"hidden",opacity:sc.generated?1:.85}}>
                    <div style={{height:110,background:sc.generated?sD(i,scenes.length):sG(i,scenes.length),display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
                      {sc.generated&&<div style={{width:36,height:36,borderRadius:99,background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Play size={16} color="white"/></div>}
                      <div style={{position:"absolute",top:6,left:6}}>{sc.generated?<Badge c={T.gn}>Ready{sc.genCount>1?" x"+sc.genCount:""}</Badge>:<Badge c={T.t2}>Pending</Badge>}</div>
                      <div style={{position:"absolute",top:6,right:6}}><button onClick={function(e){e.stopPropagation();toggleS(i)}} style={{width:22,height:22,borderRadius:6,border:"2px solid "+(ssel[i]?T.p:"rgba(255,255,255,.6)"),background:ssel[i]?T.p:"rgba(255,255,255,.25)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>{ssel[i]&&<Check size={10} color="white"/>}</button></div>
                      <div style={{position:"absolute",bottom:6,left:6}}><Badge c="#FFF">{sc.duration}s</Badge></div>
                      <div style={{position:"absolute",bottom:6,right:6,display:"flex",gap:3}}>
                        {sc.generated&&<button onClick={function(){setFocusScene(i)}} style={{width:22,height:22,borderRadius:5,background:"rgba(255,255,255,.7)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Maximize2 size={10}/></button>}
                        {sc.generated&&<button onClick={function(){regenSingle(i)}} disabled={regenScene!==null} style={{width:22,height:22,borderRadius:5,background:"rgba(255,255,255,.7)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><RotateCcw size={10}/></button>}
                      </div>
                      {regenScene===i&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center"}}><Loader size={20} color="white" className="spin"/></div>}
                    </div>
                    <div style={{padding:10}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}><span style={{color:T.tx,fontWeight:600,fontSize:12}}>{sc.title}</span><span style={{fontSize:10,color:T.t3}}>{sc.duration}s</span></div>
                      {sc.voScript&&<div style={{fontSize:10,color:T.pu,fontStyle:"italic",marginBottom:4,lineHeight:1.3,padding:"3px 6px",background:T.pu+"08",borderRadius:4}}>"{sc.voScript}"</div>}
                      <textarea value={sc.prompt} onChange={function(e){usc(i,{prompt:e.target.value})}} rows={2} style={{width:"100%",background:T.al,border:"1px solid "+T.bd,borderRadius:6,padding:6,color:T.tx,fontSize:10,fontFamily:"inherit",resize:"none",outline:"none",boxSizing:"border-box",lineHeight:1.4}} placeholder="Edit scene prompt..."/>
                      <div style={{display:"flex",gap:3,marginTop:4}}><Badge c={T.cy}>{(MODELS.find(function(m){return m.id===sc.model})||{}).name}</Badge><Badge c={T.pu}>{sc.camera}</Badge></div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
        <style>{".spin{animation:spin 1s linear infinite}@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"}</style>
      </div>
    );
  }

  /* ═══════ STEP 8: TIMELINE ═══════ */
  function renderTimeline(){
    var pxS=Math.max(32,52*tlZ);
    var tlW=totD*pxS+80;
    var tH=58;
    var curScene=getCurrentScene();
    var playPx=playTime*pxS;
    var previewAsp=ASPECTS.find(function(a){return a.id===aspect})||ASPECTS[0];

    return(
      <div style={{display:"flex",height:"calc(100vh - 52px)",margin:"-24px -24px 0",overflow:"hidden"}}>
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
          {/* Preview */}
          <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",background:"#0f0d0b",position:"relative",overflow:"hidden",minHeight:300}}>
            <div style={{position:"relative",width:Math.min(previewAsp.pw*1.6,640),height:Math.min(previewAsp.ph*1.6,480),maxWidth:"80%",maxHeight:"85%",borderRadius:12,overflow:"hidden",boxShadow:"0 20px 60px rgba(0,0,0,.5)"}}>
              <div style={{position:"absolute",inset:0,background:scenes[curScene]?sD(curScene,scenes.length):"#1a1613",transition:"background .3s"}}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.3),transparent)"}}/>
              <div style={{position:"relative",zIndex:2,display:"flex",alignItems:"center",justifyContent:"center",width:"100%",height:"100%"}}>
                {play?(
                  <div style={{textAlign:"center"}}><div style={{fontSize:12,fontWeight:700,color:"rgba(255,255,255,.5)",marginBottom:6,letterSpacing:2}}>NOW PLAYING</div><div style={{fontSize:48,fontWeight:800,color:"white"}}>S{curScene+1}</div><div style={{fontSize:14,color:"rgba(255,255,255,.6)",marginTop:6}}>{scenes[curScene]?scenes[curScene].title:""}</div></div>
                ):(
                  <div style={{textAlign:"center"}}><button onClick={function(){setPlay(true);if(playTime>=totD)setPlayTime(0)}} style={{width:72,height:72,borderRadius:99,background:"rgba(201,100,66,.3)",border:"2px solid "+T.p,color:"white",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}}><Play size={28}/></button><div style={{fontSize:12,color:"rgba(255,255,255,.5)",marginTop:12}}>Click to preview</div></div>
                )}
              </div>
              {subStyle!=="none"&&<div style={{position:"absolute",bottom:24,left:"50%",transform:"translateX(-50%)",zIndex:5}}><span style={{fontSize:14,fontWeight:700,color:(SUBS.find(function(s){return s.id===subStyle})||{}).color||"#FFF",background:((SUBS.find(function(s){return s.id===subStyle})||{}).bg||"none")!=="none"?(SUBS.find(function(s){return s.id===subStyle})||{}).bg:"transparent",padding:"4px 12px",borderRadius:5,textShadow:(SUBS.find(function(s){return s.id===subStyle})||{}).shadow?"0 2px 6px rgba(0,0,0,.9)":"none"}}>Your brand deserves to be felt</span></div>}
              <div style={{position:"absolute",bottom:0,left:0,right:0,height:3,background:"rgba(255,255,255,.1)",zIndex:5}}><div style={{width:(playTime/Math.max(totD,1))*100+"%",height:"100%",background:T.p,transition:play?"none":"width .15s"}}/></div>
            </div>
            {/* Playback controls */}
            <div style={{position:"absolute",bottom:16,left:"50%",transform:"translateX(-50%)",display:"flex",alignItems:"center",gap:8,background:"rgba(0,0,0,.6)",backdropFilter:"blur(10px)",borderRadius:12,padding:"6px 14px",zIndex:10}}>
              <button onClick={function(){setPlayTime(0)}} style={{background:"none",border:"none",color:"rgba(255,255,255,.7)",cursor:"pointer",padding:4}}><SkipBack size={14}/></button>
              <button onClick={function(){if(play){setPlay(false)}else{setPlay(true);if(playTime>=totD)setPlayTime(0)}}} style={{width:36,height:36,borderRadius:99,background:T.p,border:"none",color:"white",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{play?<Pause size={14}/>:<Play size={14}/>}</button>
              <button onClick={function(){setPlayTime(Math.min(playTime+5,totD))}} style={{background:"none",border:"none",color:"rgba(255,255,255,.7)",cursor:"pointer",padding:4}}><SkipForward size={14}/></button>
              <div style={{width:1,height:20,background:"rgba(255,255,255,.2)",margin:"0 4px"}}/>
              <span style={{fontSize:12,fontWeight:700,color:"white",fontVariantNumeric:"tabular-nums"}}>{Math.floor(playTime/60).toString().padStart(2,"0")}:{(playTime%60).toFixed(1).padStart(4,"0")}</span>
              <span style={{fontSize:11,color:"rgba(255,255,255,.4)"}}>/ {Math.floor(totD/60)}:{(totD%60).toString().padStart(2,"0")}</span>
              <div style={{width:1,height:20,background:"rgba(255,255,255,.2)",margin:"0 4px"}}/>
              <button onClick={function(){setMuted(!muted)}} style={{background:"none",border:"none",color:"rgba(255,255,255,.7)",cursor:"pointer",padding:4}}>{muted?<VolumeX size={14}/>:<Volume2 size={14}/>}</button>
            </div>
            {/* Top overlays */}
            <div style={{position:"absolute",top:12,left:16,display:"flex",gap:6,zIndex:10}}>{[{l:"Format",v:aspect},{l:"Scenes",v:String(scenes.length)},{l:"Voice",v:(VOICES.find(function(v){return v.id===voice})||{}).name||"—"}].map(function(it){return <div key={it.l} style={{background:"rgba(0,0,0,.5)",backdropFilter:"blur(8px)",borderRadius:8,padding:"4px 10px",border:"1px solid rgba(255,255,255,.1)"}}><span style={{fontSize:9,color:"rgba(255,255,255,.4)",fontWeight:600}}>{it.l}</span><span style={{fontSize:11,color:"white",fontWeight:600,marginLeft:6}}>{it.v}</span></div>})}</div>
            <div style={{position:"absolute",top:12,right:16,display:"flex",gap:6,zIndex:10}}>
              {!merged&&!merging&&<Btn primary sm onClick={handleMerge}><Film size={12}/> Merge and Export</Btn>}
              {merging&&<Btn primary sm dis><IFlex><Loader size={12} className="spin"/> Merging {Math.round(mergeProg)}%</IFlex></Btn>}
              {merged&&<Btn primary sm><Download size={12}/> Download Final</Btn>}
            </div>
          </div>

          {merging&&<div style={{background:T.al,padding:"6px 16px",display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:11,fontWeight:600,color:T.p}}>{mergeProg<30?"Stitching clips...":mergeProg<60?"Syncing voiceover...":mergeProg<85?"Transitions...":"Encoding..."}</span><div style={{flex:1}}><PBar p={mergeProg}/></div><span style={{fontSize:11,fontWeight:600,color:T.p}}>{Math.round(mergeProg)}%</span></div>}

          {/* Timeline */}
          <div style={{height:tH*5+60,flexShrink:0,background:T.sf,borderTop:"1.5px solid "+T.bd,display:"flex",flexDirection:"column"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 12px",borderBottom:"1px solid "+T.bd,background:T.al,flexShrink:0}}>
              <div style={{display:"flex",gap:6}}><Btn sm ghost onClick={function(){setStep(4)}}><Image size={11}/> Storyboard</Btn><Btn sm ghost onClick={function(){setStep(5)}}><Mic size={11}/> Voice</Btn><Btn sm ghost onClick={function(){setStep(6)}}><Type size={11}/> Subtitles</Btn></div>
              <div style={{display:"flex",gap:4,alignItems:"center"}}>
                <button onClick={function(){setTlZ(function(z){return Math.max(.3,z-.15)})}} style={{width:26,height:26,borderRadius:6,border:"1px solid "+T.bd,background:T.sf,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><ZoomOut size={11} color={T.t2}/></button>
                <span style={{fontSize:10,color:T.t3,minWidth:36,textAlign:"center"}}>{Math.round(tlZ*100)}%</span>
                <button onClick={function(){setTlZ(function(z){return Math.min(3,z+.15)})}} style={{width:26,height:26,borderRadius:6,border:"1px solid "+T.bd,background:T.sf,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><ZoomIn size={11} color={T.t2}/></button>
                <div style={{width:1,height:18,background:T.bd,margin:"0 6px"}}/>
                <Btn sm ghost onClick={function(){setAiOpen(!aiOpen)}}><Sparkles size={11}/> AI</Btn>
              </div>
            </div>
            <div style={{flex:1,overflow:"auto",display:"flex"}}>
              <div style={{width:110,flexShrink:0,borderRight:"1px solid "+T.bd,background:T.sf,position:"sticky",left:0,zIndex:6}}>
                <div style={{height:26,borderBottom:"1px solid "+T.bd}}/>
                {[{icon:"🎬",l:"Scenes"},{icon:"🔀",l:"Transitions"},{icon:"🎙️",l:"Voiceover"},{icon:"🎵",l:"Music"},{icon:"📝",l:"Subtitles"}].map(function(item,idx){return <div key={idx} style={{height:tH,display:"flex",alignItems:"center",padding:"0 10px",borderBottom:"1px solid "+T.bd,fontSize:11,fontWeight:600,color:T.t2,gap:4}}><span>{item.icon}</span>{item.l}</div>})}
              </div>
              <div style={{flex:1,overflowX:"auto",overflowY:"hidden",position:"relative"}}>
                <div style={{minWidth:tlW,position:"relative"}}>
                  <div style={{position:"absolute",left:playPx,top:0,bottom:0,width:2,background:T.p,zIndex:10,pointerEvents:"none",transition:play?"none":"left .15s"}}><div style={{width:10,height:10,borderRadius:99,background:T.p,position:"absolute",top:20,left:-4,border:"2px solid white",boxShadow:"0 1px 4px rgba(0,0,0,.2)"}}/></div>
                  <div style={{height:26,position:"sticky",top:0,zIndex:5,background:T.sf,borderBottom:"1px solid "+T.bd}}>{Array.from({length:Math.ceil(totD)+1},function(_,i){return <span key={i} style={{position:"absolute",left:i*pxS+4,fontSize:8,color:T.t3,fontWeight:600,top:8}}>{i}s</span>})}</div>
                  <div style={{height:tH,borderBottom:"1px solid "+T.bd,position:"relative"}}>{scenes.map(function(sc,i){var left=scenes.slice(0,i).reduce(function(a,s){return a+s.duration},0)*pxS;var isA=curScene===i&&play;return <div key={sc.id} onClick={function(){setAiTgt(i);setAiOpen(true)}} style={{position:"absolute",left:left+1,width:sc.duration*pxS-2,height:tH-12,top:6,borderRadius:8,background:sD(i,scenes.length),cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",border:isA?"2px solid white":"1px solid rgba(255,255,255,.15)",boxShadow:isA?"0 0 12px rgba(255,255,255,.3)":"0 1px 3px rgba(0,0,0,.1)",transition:"box-shadow .2s"}}><div style={{textAlign:"center"}}><div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.9)"}}>S{sc.id}</div><div style={{fontSize:8,color:"rgba(255,255,255,.55)"}}>{sc.duration}s</div></div></div>})}{outro&&<div style={{position:"absolute",left:scenes.reduce(function(a,s){return a+s.duration},0)*pxS+1,width:outroDur*pxS-2,height:tH-12,top:6,borderRadius:8,background:T.ac+"25",border:"1.5px dashed "+T.ac,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:9,fontWeight:600,color:T.ac}}>Outro</span></div>}</div>
                  <div style={{height:tH,borderBottom:"1px solid "+T.bd,position:"relative"}}>{scenes.slice(0,-1).map(function(sc,i){var left=scenes.slice(0,i+1).reduce(function(a,s){return a+s.duration},0)*pxS-14;return <div key={i} onClick={function(){setTransMd(i)}} style={{position:"absolute",left:left,width:28,height:28,top:(tH-28)/2,borderRadius:8,background:T.sf,border:"1.5px solid "+T.bd,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,boxShadow:"0 1px 3px rgba(0,0,0,.06)"}}>{(TRANS.find(function(t){return t.id===sc.transition})||TRANS[0]).icon}</div>})}</div>
                  <div style={{height:tH,borderBottom:"1px solid "+T.bd,position:"relative"}}><div style={{position:"absolute",left:3,width:totD*pxS-6,height:tH-16,top:8,borderRadius:8,background:T.pu+"0D",border:"1.5px solid "+T.pu+"25",display:"flex",alignItems:"center",paddingLeft:10,gap:6}}><Mic size={12} color={T.pu}/><span style={{fontSize:10,fontWeight:600,color:T.pu}}>{(VOICES.find(function(v){return v.id===voice})||{}).name||"None"}</span></div></div>
                  <div style={{height:tH,borderBottom:"1px solid "+T.bd,position:"relative"}}><div style={{position:"absolute",left:3,width:totD*pxS-6,height:tH-16,top:8,borderRadius:8,background:T.ac+"0D",border:"1.5px solid "+T.ac+"25",display:"flex",alignItems:"center",paddingLeft:10,gap:6}}><Music size={12} color={T.ac}/><span style={{fontSize:10,fontWeight:600,color:T.ac,marginRight:6}}>Music</span><div style={{display:"flex",gap:3}}>{["ambient","upbeat","cinematic","electronic","none"].map(function(m){return <Chip key={m} sm active={bgM===m} onClick={function(){setBgM(m)}}>{m}</Chip>})}</div></div></div>
                  <div style={{height:tH,position:"relative"}}><div style={{position:"absolute",left:3,width:totD*pxS-6,height:tH-16,top:8,borderRadius:8,background:subStyle!=="none"?T.gn+"0D":T.al,border:"1.5px solid "+(subStyle!=="none"?T.gn+"25":T.bd),display:"flex",alignItems:"center",paddingLeft:10,gap:6}}><Type size={12} color={subStyle!=="none"?T.gn:T.t3}/><span style={{fontSize:10,fontWeight:600,color:subStyle!=="none"?T.gn:T.t3}}>{(SUBS.find(function(s){return s.id===subStyle})||{}).label||"None"}</span></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI PANEL — Simplified, single purpose */}
        {aiOpen&&(
          <div style={{width:340,borderLeft:"1.5px solid "+T.bd,background:T.sf,display:"flex",flexDirection:"column",flexShrink:0}}>
            <div style={{padding:"12px 14px",borderBottom:"1px solid "+T.bd,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}><Sparkles size={14} color={T.p}/><span style={{fontWeight:700,fontSize:13,color:T.tx}}>AI Assistant</span></div>
              <button onClick={function(){setAiOpen(false)}} style={{background:T.al,border:"none",color:T.t3,cursor:"pointer",width:28,height:28,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center"}}><X size={14}/></button>
            </div>

            {/* Target scene */}
            <div style={{padding:12,borderBottom:"1px solid "+T.bd}}>
              <div style={{fontSize:10,fontWeight:700,color:T.t3,marginBottom:6,letterSpacing:.5}}>TARGET SCENE</div>
              <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>
                <Chip sm active={aiTgt===null} onClick={function(){setAiTgt(null)}}>+ New</Chip>
                {scenes.map(function(sc,i){return <Chip key={sc.id} sm active={aiTgt===i} onClick={function(){setAiTgt(i)}}>S{sc.id}</Chip>})}
              </div>
              {aiTgt!==null&&scenes[aiTgt]&&(
                <div style={{marginTop:8,padding:10,borderRadius:8,background:T.pL,border:"1px solid "+T.p+"22"}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.p,marginBottom:4}}>Scene {aiTgt+1} Context</div>
                  <div style={{fontSize:10,color:T.tx,lineHeight:1.4,marginBottom:4}}>{scenes[aiTgt].prompt.length>80?scenes[aiTgt].prompt.slice(0,80)+"...":scenes[aiTgt].prompt}</div>
                  <div style={{display:"flex",gap:3}}><Badge c={T.cy}>{scenes[aiTgt].duration}s</Badge><Badge c={T.pu}>{scenes[aiTgt].camera}</Badge><Badge c={T.ac}>{scenes[aiTgt].mood}</Badge></div>
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div style={{padding:12,borderBottom:"1px solid "+T.bd}}>
              <div style={{fontSize:10,fontWeight:700,color:T.t3,marginBottom:6,letterSpacing:.5}}>QUICK PROMPTS</div>
              <div style={{display:"flex",flexDirection:"column",gap:4}}>
                {quickSug(aiTgt).map(function(s,i){return <button key={i} onClick={function(){setAiPr(s)}} style={{textAlign:"left",padding:"8px 10px",borderRadius:8,border:"1px solid "+T.bd,background:T.al,color:T.t2,fontSize:11,cursor:"pointer",transition:"all .1s"}}><Wand2 size={9} style={{display:"inline",marginRight:5}}/>{s}</button>})}
              </div>
            </div>

            {/* Model & Duration */}
            <div style={{padding:12,borderBottom:"1px solid "+T.bd,display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              <div><div style={{fontSize:10,fontWeight:700,color:T.t3,marginBottom:4,letterSpacing:.5}}>MODEL</div><Sel sm value={aiMd} onChange={function(v){setAiMd(v);var m=MODELS.find(function(x){return x.id===v});if(m)setAiDur(m.defaultDur)}} options={MODELS.map(function(m){return{v:m.id,l:m.name}})}/></div>
              <div><div style={{fontSize:10,fontWeight:700,color:T.t3,marginBottom:4,letterSpacing:.5}}>DURATION</div><Sel sm value={aiDur} onChange={function(v){setAiDur(+v)}} options={((MODELS.find(function(m){return m.id===aiMd})||{durations:[4]}).durations).map(function(d){return{v:d,l:d+"s"}})}/></div>
            </div>

            {/* Chat */}
            <div style={{flex:1,overflow:"auto",padding:12,display:"flex",flexDirection:"column",gap:6}}>
              {aiMsgs.length===0&&<div style={{textAlign:"center",padding:24,color:T.t3,fontSize:11}}>Describe a scene or pick a quick prompt above.</div>}
              {aiMsgs.map(function(m,i){return(
                <div key={i} style={{padding:10,borderRadius:10,background:m.r==="u"?T.pL:T.al,border:"1px solid "+(m.r==="u"?T.p+"22":T.bd),fontSize:11,lineHeight:1.5,color:T.tx}}>
                  <div style={{fontSize:9,fontWeight:700,color:m.r==="u"?T.p:T.pu,marginBottom:3,letterSpacing:.5}}>{m.r==="u"?"YOU":"AI"}</div>
                  <span style={{whiteSpace:"pre-wrap"}}>{m.t}</span>
                  {m.r==="ai"&&(
                    <div style={{display:"flex",gap:5,marginTop:8}}>
                      <Btn sm primary onClick={function(){if(aiTgt!==null)usc(aiTgt,{description:m.t,prompt:m.t})}}>{aiTgt!==null?<IFlex><Replace size={9}/> Apply to S{aiTgt+1}</IFlex>:<IFlex><Plus size={9}/> Add Scene</IFlex>}</Btn>
                      <Btn sm ghost><RefreshCw size={9}/> Retry</Btn>
                    </div>
                  )}
                </div>
              )})}
            </div>
            <div style={{padding:10,borderTop:"1px solid "+T.bd,display:"flex",gap:6}}>
              <input value={aiPr} onChange={function(e){setAiPr(e.target.value)}} onKeyDown={function(e){if(e.key==="Enter")sendAi()}} placeholder="Describe a scene..." style={{flex:1,padding:"10px 12px",borderRadius:10,border:"1.5px solid "+T.bd,background:T.al,color:T.tx,fontSize:12,outline:"none",fontFamily:"inherit"}}/>
              <button onClick={sendAi} style={{width:38,height:38,borderRadius:10,background:T.p,border:"none",color:"#FFF",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Send size={14}/></button>
            </div>
          </div>
        )}

        <Modal open={transMd!==null} onClose={function(){setTransMd(null)}} title={"Transition: S"+(transMd!==null?transMd+1:"")+" → S"+(transMd!==null?transMd+2:"")}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>{TRANS.map(function(tr){return <Card key={tr.id} active={transMd!==null&&scenes[transMd]&&scenes[transMd].transition===tr.id} onClick={function(){if(transMd!==null){usc(transMd,{transition:tr.id});setTransMd(null)}}} sx={{padding:12,textAlign:"center"}}><div style={{fontSize:22,marginBottom:4}}>{tr.icon}</div><div style={{fontSize:11,fontWeight:600,color:T.tx}}>{tr.label}</div></Card>})}</div>
        </Modal>
        <style>{".spin{animation:spin 1s linear infinite}@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"}</style>
      </div>
    );
  }

  var renderers=[renderStart,renderConcept,renderScript,renderSceneConfig,renderStoryboard,renderVoice,renderSubs,renderVideoGen,renderTimeline];

  function bottomAction(){
    if(step===0||step===8)return null;
    if(step===4&&!sbDone)return <Btn primary dis={gen} onClick={handleGenSB}>{gen?"Generating...":"Generate Storyboard"}</Btn>;
    if(step===7)return null;
    return <Btn primary dis={!canNext()} onClick={goNext}>Continue <ChevronRight size={15}/></Btn>;
  }

  return(
    <div style={{minHeight:"100vh",background:T.bg,color:T.tx,fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"}}>
      <div style={{background:T.sf,borderBottom:"1px solid "+T.bd,padding:"7px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,"+T.p+","+T.ac+")",display:"flex",alignItems:"center",justifyContent:"center"}}><Film size={15} color="white"/></div>
          <span style={{fontWeight:700,fontSize:14,color:T.tx}}>VideoForge</span>
          <span style={{color:T.t3,fontSize:9,background:T.al,padding:"2px 7px",borderRadius:5,fontWeight:600}}>Enterprise v2</span>
        </div>
        <Btn sm ghost><Settings size={12}/></Btn>
      </div>
      {step>0&&step<8&&(
        <div style={{background:T.sf,borderBottom:"1px solid "+T.bd,padding:"8px 20px"}}>
          <div style={{display:"flex",alignItems:"center",gap:1,maxWidth:1020,margin:"0 auto"}}>
            {STEP_DEF.filter(function(s){return s.id>0}).map(function(s,i,arr){var SIcon=s.Icon;return(
              <div key={s.id} style={{display:"flex",alignItems:"center",flex:i<arr.length-1?1:"none"}}>
                <button onClick={function(){if(s.id<step)setStep(s.id)}} style={{display:"flex",alignItems:"center",gap:5,padding:"4px 8px",borderRadius:8,border:"none",cursor:s.id<=step?"pointer":"default",background:step===s.id?T.pL:"transparent"}}>
                  <div style={{width:24,height:24,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",background:s.id<step?T.p:step===s.id?T.pM:T.al,border:step===s.id?"1.5px solid "+T.p:"1.5px solid "+(s.id<step?T.p:T.bd)}}>{s.id<step?<Check size={12} color="white"/>:<SIcon size={11} color={step===s.id?T.p:T.t3}/>}</div>
                  <span style={{fontSize:10,fontWeight:600,color:step===s.id?T.p:s.id<step?T.tx:T.t3,whiteSpace:"nowrap"}}>{s.label}</span>
                </button>
                {i<arr.length-1&&<div style={{flex:1,height:1.5,background:s.id<step?T.p:T.bd,margin:"0 1px",minWidth:4}}/>}
              </div>
            )})}
          </div>
        </div>
      )}
      {step===8?renderTimeline():(
        <div style={{maxWidth:1100,margin:"0 auto",padding:step===0?"24px 24px 40px":"20px 24px 100px"}}>{renderers[step]()}</div>
      )}
      {step>0&&step<8&&(
        <div style={{position:"fixed",bottom:0,left:0,right:0,background:T.sf,borderTop:"1px solid "+T.bd,padding:"8px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:100}}>
          <Btn ghost onClick={function(){setStep(Math.max(step===1?0:1,step-1))}}><ChevronLeft size={15}/> Back</Btn>
          <span style={{color:T.t3,fontSize:10}}>Step {step} of 8</span>
          {bottomAction()}
        </div>
      )}
    </div>
  );
}
