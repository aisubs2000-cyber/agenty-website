// Agenty's DOM adapter for Liquid Glass UI. The engine owns one shared context.
import {getGlassEngine, type GlassView} from './components/liquid-glass/engine'
const calm=matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (forced-colors: active)')
// Only sample our own wave artwork. Never capture page text, media or inputs.
const artwork=new Map<string,HTMLImageElement>()
function scene(host:HTMLElement){
 const panel=host.closest('.stage,.sample')
 if(!panel)return
 const src=getComputedStyle(panel).backgroundImage.match(/url\("([^"]+)"\)/)?.[1]
 if(!src || (!src.startsWith('blob:') && new URL(src).origin!==location.origin))return
 if(!artwork.has(src)){
  const image=new Image()
  image.onload=()=>{
   for(const v of views.values()){v.dirty=true;v.repaint=true}
   getGlassEngine()?.wake()
  }
  image.src=src
  artwork.set(src,image)
 }
 const image=artwork.get(src)!
 if(!image.naturalWidth)return
 return {front:false as const,refract:32,magnify:1,dispersion:.09,blurCenter:.4,blurEdge:1,
  bezel:{depth:10,bend:22,shine:.92,split:.08},frost:.55,
  paint(back:CanvasRenderingContext2D){
   const bg=panel.getBoundingClientRect(),card=host.getBoundingClientRect()
   const scale=Math.max(bg.width/image.naturalWidth,bg.height/image.naturalHeight)
   const iw=scale*image.naturalWidth,ih=scale*image.naturalHeight
   back.drawImage(image,bg.left-card.left+(bg.width-iw)/2,bg.top-card.top+(bg.height-ih)/2,iw,ih)
  }}
}
const views=new Map<HTMLElement,GlassView>()
const resize=new ResizeObserver(entries=>{
 for(const entry of entries){
  const view=views.get(entry.target as HTMLElement)
  if(view) view.dirty=true
 }
 if(views.size) getGlassEngine()?.wake()
})
function remove(host:HTMLElement){
 const view=views.get(host)
 if(!view)return
 resize.unobserve(host)
 getGlassEngine()?.remove(view)
 view.canvas.remove()
 views.delete(host)
}
function add(host:HTMLElement){
 if(calm.matches || views.has(host) || !host.isConnected)return
 const engine=getGlassEngine()
 if(!engine)return
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 canvas.setAttribute('aria-hidden','true')
 canvas.className='ag-lens'
 host.append(canvas)
 const view:GlassView={
  canvas,ctx,visible:true,dirty:true,step:()=>false,
  lost:()=>{canvas.hidden=true},
  drawn:()=>{canvas.hidden=false},
  lens:()=>{
   const w=host.clientWidth,h=host.clientHeight
   if(!w||!h)return null
   const style=getComputedStyle(host)
   const radius=Math.min(w/2,h/2,parseFloat(style.borderRadius)||0)
   const unit=Math.min(0.8,w/120,h/120)
   return {left:0,top:0,width:w,height:h,unit,cx:w/2,cy:h/2,hx:w/2,hy:h/2,
    radius,bodyX:0,bevel:Math.min(22,radius/unit),shadow:0,shadowSoftness:12,shadowOffset:0,
    refraction:scene(host),strength:1,color:[0.9,0.96,1],surface:[0.76,0.88,1],edgeClear:0.2,cursorLight:true,pointerLight:true}
  }
 }
 views.set(host,view)
 resize.observe(host)
 engine.add(view)
}
const stage=document.querySelector('.stage')
if(stage)new MutationObserver(()=>{
 for(const [host,v] of views)if(stage.contains(host)){v.dirty=true;v.repaint=true}
 if(views.size)getGlassEngine()?.wake()
}).observe(stage,{attributes:true,attributeFilter:['style']})
const visible=new Set<HTMLElement>()
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const host=entry.target as HTMLElement
  if(entry.isIntersecting && host.isConnected){visible.add(host);add(host)}
  else{visible.delete(host);remove(host)}
 }
})
calm.addEventListener('change',()=>visible.forEach(host=>calm.matches?remove(host):add(host)))
Object.assign(window,{AgentyLiquid:(root:HTMLElement)=>{
 const hosts=Array.from(root.querySelectorAll<HTMLElement>('.card:not(.deck),.deck article,.foot-shell,.glass-preview'))
 hosts.forEach(el=>observer.observe(el))
 return ()=>hosts.forEach(el=>{observer.unobserve(el);visible.delete(el);remove(el)})
}})
