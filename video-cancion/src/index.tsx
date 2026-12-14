import React,{useEffect,useState} from 'react';
import {AbsoluteFill,Audio,Composition,Sequence,continueRender,delayRender,registerRoot,staticFile,useCurrentFrame} from 'remotion';
import {Scene,Shot} from './Scenes';
import {C,sans} from './Elements';
import edit from './edit.json';
import captions from './captions.json';
import config from './config.json';
function Fonts(){const [handle]=useState(()=>delayRender('Fuentes locales'));useEffect(()=>{Promise.all([new FontFace('DM',`url(${staticFile('dm-sans.ttf')})`).load(),new FontFace('Space',`url(${staticFile('space-grotesk.ttf')})`).load()]).then(fonts=>{fonts.forEach(x=>(document.fonts as FontFaceSet & {add:(font:FontFace)=>void}).add(x));continueRender(handle)}).catch(()=>continueRender(handle))},[handle]);return null}
export function Episode({includeAudio=true,includeCaptions=true}:{includeAudio?:boolean;includeCaptions?:boolean}){const f=useCurrentFrame(),cap=captions.find(c=>f>=Math.round(c.start*30)&&f<Math.round(c.end*30));return <AbsoluteFill style={{background:C.ink}}><Fonts/>{(edit as Shot[]).map(s=><Sequence key={s.id} from={s.from} durationInFrames={s.to-s.from}><Scene s={s}/></Sequence>)}{includeCaptions&&cap&&<div data-caption style={{position:'absolute',left:70,right:180,bottom:255,textAlign:'center',fontFamily:sans,fontWeight:750,fontSize:47,lineHeight:1.23,whiteSpace:'pre-line',color:'#fff',pointerEvents:'none'}}><span style={{background:'#141510f2',boxDecorationBreak:'clone',WebkitBoxDecorationBreak:'clone',padding:'9px 18px',boxShadow:'0 4px 0 #141510'}}>{cap.text}</span></div>}{includeAudio&&<Audio src={staticFile('master.wav')}/>}</AbsoluteFill>}
export function Cover(){return <><Fonts/><Scene s={{id:0,from:0,to:1,mode:'title',section:''}}/></>}
function Root(){return <><Composition id="CuantoDuraUnaCancion" component={Episode} width={1080} height={1920} fps={30} durationInFrames={config.durationInFrames} defaultProps={{includeAudio:true,includeCaptions:true}}/><Composition id="PortadaCancion" component={Cover} width={1080} height={1920} fps={30} durationInFrames={1}/></>}
registerRoot(Root);
