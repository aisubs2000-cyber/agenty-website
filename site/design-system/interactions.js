// Shared disclosure motion. Keep native <details> semantics and keyboard behavior.
// During a reversal, start from the actual on-screen height rather than an endpoint.
;(()=>{
 const running=new WeakMap()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function animate(panel,open){
  const summary=panel.querySelector('summary')
  const previous=running.get(panel)
  const start=panel.getBoundingClientRect().height
  const name=previous?.name||panel.name
  const body=Array.from(panel.children).filter(el=>el!==summary)
  const opacity=body.length&&panel.open?getComputedStyle(body[0]).opacity:'0'
  previous?.motion.cancel()
  previous?.fades.forEach(f=>f.cancel())
  // Avoid a native instant close when another item in this exclusive group opens.
  if(name){
   if(open)panel.name=name
   else panel.removeAttribute('name')
  }
  if(open)panel.open=true
  panel.toggleAttribute('data-collapsing',!open)
  const style=getComputedStyle(panel)
  const collapsed=summary.getBoundingClientRect().height+['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((total,k)=>total+parseFloat(style[k]),0)
  const end=open?panel.getBoundingClientRect().height:collapsed
  const duration=parseFloat(style.getPropertyValue(open?'--ag-component-accordion-open':'--ag-component-accordion-close'))
  const timing={duration,easing:style.getPropertyValue('--ag-component-accordion-easing').trim(),fill:'both'}
  const motion=panel.animate([{height:start+'px'},{height:end+'px'}],timing)
  const fades=body.map(el=>el.animate([{opacity},{opacity:open?1:0}],timing))
  running.set(panel,{name,motion,fades})
  panel.toggleAttribute('data-resizing',true)
  motion.onfinish=()=>{
   if(running.get(panel)?.motion!==motion)return
   if(!open)panel.open=false
   if(name)panel.name=name
   motion.cancel()
   fades.forEach(f=>f.cancel())
   panel.removeAttribute('data-collapsing')
   panel.removeAttribute('data-resizing')
   running.delete(panel)
  }
 }
 document.addEventListener('click',event=>{
  const summary=event.target.closest('summary')
  if(!summary||event.defaultPrevented||reduced.matches||summary.closest('[data-motion=reduce]')||!summary.animate||event.target.closest('a,button,input,select'))return
  const panel=summary.parentElement
  if(!panel.matches('details')||!getComputedStyle(panel).getPropertyValue('--ag-component-accordion-open'))return
  event.preventDefault()
  const opening=!panel.open||panel.hasAttribute('data-collapsing')
  const group=running.get(panel)?.name||panel.name
  if(opening&&group)for(const item of document.querySelectorAll('details[open][name]')){
   if(item!==panel&&item.name===group)animate(item,false)
  }
  animate(panel,opening)
 })
})()


// Bind one set of controls to one native audio element. The waveform is a
// static energy envelope, so scrubbing never needs to fetch or decode audio.
window.AgentyVoice=(()=>{
 let sequence=0,active=null
 function mount(root,player,{onPlaying=()=>{},useIds=false}={}){
  const id=++sequence
  root.innerHTML=`<div class="transport" role="group" aria-label="Voice player" dir="ltr">
   <button class="voice-toggle play" type="button" aria-label="Play voice">
     <svg class="lucide lucide-play" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>
     <svg class="lucide lucide-pause" aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="3" width="5" height="18" rx="1.5"/><rect x="14" y="3" width="5" height="18" rx="1.5"/></svg>
   </button>
   <div class="timeline">
     <div class="wave-track" aria-hidden="true">
       <svg focusable="false"><path class="wave-base"/><path class="wave-progress"/></svg>
       <span class="playhead"></span><span class="seek-tip"></span>
     </div>
     <input type="range" class="seek" aria-label="Voice sample position" min="0" max="1" step="0.001" value="0">
   </div>
   <div class="readout"><span class="elapsed">0:00</span><span aria-hidden="true">/</span><span class="total">0:06</span></div>
   <div class="speed-options" role="radiogroup" aria-label="Playback speed">
     <label><input type="radio" name="voice-speed-${id}" value="0.8" aria-label="0.8 times speed"><span>0.8×</span></label>
     <label><input type="radio" name="voice-speed-${id}" value="1" aria-label="Normal speed" checked><span>1×</span></label>
     <label><input type="radio" name="voice-speed-${id}" value="1.2" aria-label="1.2 times speed"><span>1.2×</span></label>
   </div>
 </div>
 <div class="sample-error" role="status"></div>`
  const $=selector=>root.querySelector(selector)
  const toggle=$('.voice-toggle'),seek=$('.seek'),speed=$('.speed-options')
  const timeline=$('.timeline'),track=$('.wave-track'),tip=$('.seek-tip')
  const clock=$('.elapsed'),durationLabel=$('.total'),sampleError=$('.sample-error')
  if(useIds){
   toggle.id='audio-toggle';seek.id='seek';speed.id='rate';clock.id='clock';durationLabel.id='duration'
  }
  let sample,frame=0,drag=null,bufferedSeek=null,pending=0,objectURL=null
  const lengthSeconds=()=>Number.isFinite(player.duration)&&player.duration>0?player.duration:sample.duration
  const clamp=(n,max)=>Math.min(max,Math.max(0,n))
  const formatTime=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')

  // Re-bin only when the available width or recording changes. Both layers
  // share the same geometry so the played portion can move between bars.
  function drawWave(){
   const width=track.clientWidth,center=track.clientHeight/2
   const style=getComputedStyle(track)
   const min=parseFloat(style.getPropertyValue('--ag-component-voice-player-wave-min'))
   const range=parseFloat(style.getPropertyValue('--ag-component-voice-player-wave-range'))
   const gap=parseFloat(style.getPropertyValue('--ag-component-voice-player-wave-gap'))
   const line=parseFloat(style.getPropertyValue('--ag-component-voice-player-stroke'))
   if(!width||!sample)return
   const peaks=sample.peaks,count=Math.min(peaks.length,Math.max(1,Math.floor(width/(line+gap))))
   let path=''
   for(let i=0;i<count;i++){
    const start=Math.floor(i*peaks.length/count),end=Math.floor((i+1)*peaks.length/count)
    let total=0
    for(let j=start;j<end;j++)total+=parseInt(peaks[j],36)
    const radius=Math.max(.5,(min-line+range*total/((end-start)*35))/2)
    const x=((i+.5)*width/count).toFixed(1)
    path+='M'+x+' '+(center-radius).toFixed(1)+'v'+(2*radius).toFixed(1)
   }
   track.querySelectorAll('path').forEach(p=>p.setAttribute('d',path))
  }
  const observer=new ResizeObserver(drawWave)
  observer.observe(track)

  function paint(time){
   const duration=lengthSeconds(),t=clamp(time,duration)
   timeline.style.setProperty('--position',100*t/duration+'%')
   seek.value=String(t)
   const elapsed=formatTime(t>=duration?Math.round(duration):t)
   if(clock.textContent!==elapsed)clock.textContent=elapsed
   const spoken=t.toFixed(1)+' of '+duration.toFixed(1)+' seconds'
   if(seek.getAttribute('aria-valuetext')!==spoken)seek.setAttribute('aria-valuetext',spoken)
  }
  function metadata(){
   if(!sample)return
   const duration=lengthSeconds()
   seek.max=duration
   durationLabel.textContent=formatTime(Math.round(duration))
   if(bufferedSeek!==null&&player.readyState>=1){
    player.currentTime=clamp(bufferedSeek,duration)
    bufferedSeek=null
   }
   if(!drag)paint(bufferedSeek??player.currentTime)
  }
  function tick(){
   frame=0
   if(drag||!root.isConnected)return
   paint(bufferedSeek??player.currentTime)
   if(!player.paused&&!player.ended)frame=requestAnimationFrame(tick)
  }
  function syncPlayer(){
   cancelAnimationFrame(frame)
   const playing=pending!==0||(drag?drag.resume:!player.paused&&!player.ended)
   toggle.toggleAttribute('data-playing',playing)
   toggle.toggleAttribute('data-pending',pending!==0)
   const name=pending?'Cancel voice preview':playing?'Pause voice':player.ended?'Replay voice':'Play voice'
   toggle.setAttribute('aria-label',name)
   toggle.title=name
   onPlaying(playing&&!pending&&!drag)
   tick()
  }
  function showFailure(){
   cancel()
   sampleError.textContent='Couldn’t play this voice. Press play to retry.'
   syncPlayer()
  }
  function playSample(){
   const request=sample
   if(active!==player)active?.pause()
   active=player
   sampleError.textContent=''
   if(player.error)player.load()
   if(player.ended)player.currentTime=0
   player.play().catch(error=>{if(error.name!=='AbortError'&&request===sample)showFailure()})
  }
  function toggleSample(){
   if(drag)return
   if(pending)return cancel()
   if(player.paused||player.ended)playSample()
   else player.pause()
  }
  function cancel(){
   clearTimeout(pending)
   pending=0
   if(drag)drag.resume=false
   player.pause()
   syncPlayer()
  }
  function cue(delay){
   cancel()
   pending=setTimeout(()=>{pending=0;playSample()},delay)
   syncPlayer()
  }
  function jump(seconds){
   const t=clamp(seconds,lengthSeconds())
   if(player.readyState>=1&&(!player.seekable.length||player.seekable.end(0)>0))player.currentTime=t
   else bufferedSeek=t
   paint(t)
  }
  // Some static hosts serve the entire sample but can't handle Range requests.
  // Only in that case, use the downloaded file as a seekable local audio source.
  player.oncanplaythrough=async()=>{
   const src=player.currentSrc
   if(!/^https?:/.test(src)||!player.duration||player.seekable.length&&player.seekable.end(0)>0)return
   try{
    const response=await fetch(src,{cache:'force-cache'})
    if(!response.ok)return
    const blob=await response.blob()
    if(player.src!==src||!root.isConnected)return
    const resume=!player.paused
    bufferedSeek=bufferedSeek??player.currentTime
    objectURL=URL.createObjectURL(blob)
    player.src=objectURL
    applyRate()
    if(resume)playSample()
   }catch{ /* Keep native playback available if the browser can't cache the file. */ }
  }
  function preview(seconds){
   const t=clamp(seconds,lengthSeconds())
   timeline.style.setProperty('--preview',100*t/lengthSeconds()+'%')
   tip.textContent=formatTime(Math.round(t*10)/10)+'.'+Math.round(t*10)%10
   timeline.toggleAttribute('data-preview',true)
  }
  function timeAt(event){
   const bounds=track.getBoundingClientRect()
   return clamp((event.clientX-bounds.left)/bounds.width,1)*lengthSeconds()
  }
  // Suspend sound during a drag. Commit one seek on release instead of
  // restarting the decoder for every pixel of movement.
  seek.onpointerdown=event=>{
   if(event.button!==0||!event.isPrimary||drag)return
   event.preventDefault()
   seek.focus({preventScroll:true})
   seek.setPointerCapture(event.pointerId)
   drag={id:event.pointerId,resume:!!pending||(!player.paused&&!player.ended)}
   clearTimeout(pending)
   pending=0
   player.pause()
   timeline.toggleAttribute('data-dragging',true)
   const t=timeAt(event)
   paint(t)
   preview(t)
  }
  seek.onpointermove=event=>{
   if(drag&&drag.id!==event.pointerId)return
   if(!drag&&event.pointerType!=='mouse')return
   const t=timeAt(event)
   if(drag)paint(t)
   preview(t)
  }
  seek.onpointerleave=()=>{if(!drag)timeline.removeAttribute('data-preview')}
  function finishSeek(event){
   if(!drag||event.pointerId!==drag.id)return
   const {resume}=drag
   drag=null
   timeline.removeAttribute('data-preview')
   timeline.removeAttribute('data-dragging')
   if(event.type==='pointerup')jump(timeAt(event))
   if(resume&&player.currentTime<lengthSeconds())playSample()
   syncPlayer()
  }
  seek.onpointerup=seek.onpointercancel=seek.onlostpointercapture=finishSeek
  seek.oninput=()=>{if(!drag)jump(seek.valueAsNumber)}
  seek.onkeydown=event=>{
   if(drag)return
   const now=seek.valueAsNumber
   const destinations={ArrowLeft:now-.25,ArrowRight:now+.25,ArrowDown:now-.25,ArrowUp:now+.25,PageDown:now-1,PageUp:now+1,Home:0,End:lengthSeconds()}
   if(event.key===' '){event.preventDefault();if(!event.repeat)toggleSample();return}
   if(Object.hasOwn(destinations,event.key)){event.preventDefault();jump(destinations[event.key])}
  }
  function applyRate(){
   const rate=Number(speed.querySelector(':checked').value)
   player.defaultPlaybackRate=rate
   player.playbackRate=rate
  }
  speed.onchange=applyRate
  toggle.onclick=toggleSample
  player.onloadedmetadata=player.ondurationchange=metadata
  player.onplay=player.onplaying=player.onpause=player.onended=syncPlayer
  player.onseeked=()=>{if(!drag&&player.paused)paint(player.currentTime)}
  player.onerror=()=>{if(player.error)showFailure()}


  function load(recording,src){
   if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null}
   clearTimeout(pending)
   pending=0
   player.pause()
   sample=recording
   bufferedSeek=null
   sampleError.textContent=''
   if(src)player.src=src
   applyRate()
   metadata()
   drawWave()
   syncPlayer()
  }
  function dispose(){
   if(objectURL)URL.revokeObjectURL(objectURL)
   clearTimeout(pending)
   observer.disconnect()
   cancelAnimationFrame(frame)
   player.pause()
   if(active===player)active=null
  }
  return {load,play:playSample,toggle:toggleSample,cue,cancel,seek:jump,dispose}
 }
 return {mount}
})()
