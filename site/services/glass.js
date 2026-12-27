// Agenty glass. One renderer shared by all visible, active voice marks.
window.AgentyGlass=(()=>{
const themes={
 signal:['001962','0875dc','a8edff','299de5',.25],
 prism:['030941','1645ff','ffbd68','5bbaff',.08],
 amber:['271333','f78b06','fff0a5','c27628',-.94],
 coral:['391134','fa4629','ffbca1','f55b54',.60],
 rose:['390d45','ed3172','ffd0cf','c44987',-.36],
 sand:['291c32','bb865d','ffebc8','af927d',-.09]
}
const palettes=Object.fromEntries(Object.entries(themes).map(([key,values])=>[key,values.slice(0,4)]))
const background=tone=>'assets/signal'+(tone==='signal'?'':'-'+tone)+'.jpg'
const fragment=`
precision highp float;
uniform float size,t,power,angle,splitLight;
uniform vec3 base,tint,light,prism;
float sat(float a){return clamp(a,0.,1.);}
float bell(float x){return exp(-x*x);}
float glint(vec2 p,vec2 scale){p/=scale;return exp(-dot(p,p));}
void main(){
 vec2 p=(gl_FragCoord.xy*2.-size)/size;
 float r=length(p);
 if(r>1.){gl_FragColor=vec4(0.);return;}
 float z=sqrt(max(0.,1.-r*r));
 vec3 normal=vec3(p,z);
 vec3 ray=refract(vec3(0.,0.,-1.),normal,.72);
 vec3 env=reflect(vec3(0.,0.,-1.),normal);
 // Rotate a single ribbon independently of the studio lighting.
 float phase=t*.58;
 float a=angle+.058*sin(phase*.74);
 mat2 turn=mat2(cos(a),-sin(a),sin(a),cos(a));
 vec2 uv=turn*(p+ray.xy*z*.68);
 float x=uv.x;
 float soft=1.-smoothstep(60.,200.,size);
 float shift=.39*sin(phase);
 float bend=.18*sin(3.55*x+shift)+.095*cos(3.*x-.45*shift);
 float d=uv.y-bend*(.87+power*.38)+.06;
 float width=(.226+.055*power+.018*cos(phase))*sin(3.1*x+.6+shift);
 float edge=d-width,back=d+width;
 vec3 glow=mix(tint,prism,smoothstep(-.4,.65,x));
 vec3 c=vec3(.038,.054,.14)+base*.34;
 c+=tint*.24*glint(p-vec2(-.52,.46),vec2(.58,.52));
 c+=prism*.31*glint(p-vec2(.42,-.52),vec2(.64,.44));
 // Diffusion through the glass, with a single soft luminous crest.
 float inside=1.-smoothstep(-.09,.09,abs(d)-abs(width));
 c+=glow*(.31+.10*power)*bell(d/.45);
 c+=glow*inside*.36;
 c+=mix(light,prism,.68)*.46*bell(back/.12);
 c+=mix(light,prism,.42)*.30*bell(back/(.036+.03*soft));
 c+=light*(.38+.12*power)*bell(edge/.19);
 c+=mix(light,vec3(1.),.53)*.52*bell(edge/(.048+.028*soft));
 c+=light*(.21+.16*power)*glint(vec2(x+.16+.20*sin(phase),d),vec2(.24,.2));
 // Prism carries the warm transition of the background along the same crest.
 float warmth=splitLight*bell((x+.23)/.45);
 c=mix(c,vec3(1.,.39,.13),warmth*.63*bell((edge-.045)/.12));
 c+=vec3(.53,.32,.04)*warmth*bell(edge/.049);
 // Stationary, broad reflections on a translucent shell.
 vec2 q=mat2(.84,-.542,.542,.84)*p;
 c=min(c,vec3(.80))+.2*(1.-exp(-max(vec3(0.),c-.80)*5.));
 c=mix(c,vec3(.95,.98,1.),.08+.09*z);
 c=mix(c,base,.18*bell((r-.87)/.095));
 c+=mix(prism,light,.5+.48*p.y)*.27*bell((r-.936)/.077);
 c=mix(c,vec3(.93,.98,1.),.56*bell((r-.982)/.027));
 c=mix(c,vec3(.98,.99,1.),.59*glint(vec2(q.x,q.y+.58*q.x*q.x-.835),vec2(.43,.063)));
 c+=vec3(.86,.93,1.)*.14*glint(q-vec2(0.,.67),vec2(.55,.26));
 c+=light*.31*glint(vec2(q.x-.08,q.y-.57*q.x*q.x+.86),vec2(.42,.054));
 c+=.08*glint(env.xy-vec2(-.56,.72),vec2(.2,.16))*smoothstep(.1,.5,env.z);
 gl_FragColor=vec4(c,(.82+.12*r)*(1.-smoothstep(1.-max(.019,2./size),1.,r)));
}`
let canvas,gl,prog
function init(){
 canvas=document.createElement('canvas')
 gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true})
 if(!gl)return
 prog=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,'attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}'],[gl.FRAGMENT_SHADER,fragment]]){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(prog,s)
 }
 gl.bindAttribLocation(prog,0,'p');gl.linkProgram(prog);gl.useProgram(prog)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
}
function render(name,size,time=0,level=0){
 if(!canvas)init()
 if(!gl||gl.isContextLost())return null
 if(canvas.width!==size||canvas.height!==size)canvas.width=canvas.height=size
 gl.viewport(0,0,size,size)
 const u=k=>gl.getUniformLocation(prog,k)
 gl.uniform1f(u('size'),size);gl.uniform1f(u('t'),time);gl.uniform1f(u('power'),level)
 gl.uniform1f(u('splitLight'),name==='prism'?1:0)
 gl.uniform1f(u('angle'),(themes[name]||themes.signal)[4])
 const palette=palettes[name]||palettes.signal
 ;['base','tint','light','prism'].forEach((k,i)=>gl.uniform3fv(u(k),palette[i].match(/../g).map(x=>parseInt(x,16)/255)))
 gl.drawArrays(gl.TRIANGLES,0,3)
 return canvas
}
return {render,palettes,background}
})()

;(()=>{
 // 25 Hz RMS envelopes of the bundled recordings. Playback time also tracks seeking and speed changes.
 const levels={
  'arwa.mp3':atob('AAAAAAAAAAAAAAAActjCsY+4v6qnmnnluhYAAAAAAAAAAAAAjv///9jFstOZAMv/bW/F2rn8//DVzebFj1KT05Ja1fnccQAXlIVJAAAAAAAAAAAAI939uADM/6KwHdTNsfq/ALTwaEBs2JWfuH3jr4inu5pisv/lsRDH2oRMtqzlk2bjy+DLIAAAAAAAAAAAAA7k7//19cH/4O/c///v3/vOwrK7vAAA1apptWAAAAAAAAAAAA=='),
  'arwa1.mp3':atob('AAAAAAAAAAAAAAAAAAAAAADR47qf1+zUxK9wALHXmv9/GMHf3MzOxNHfta2+n/RxAM2lp6XDt4YjHOyZ0b5xALK2VLXGyoQzNTC2vK4/AE3Y////owAAveHv/////9GjM8y7fouQw77A4LBOAAAAAAA='),
  'arwa2.mp3':atob('AAAAAABGUmP4gwBMx//WvrJ7aEcAAAAAAAAAAAAAAAAAACLY59jUZdb3te/2pwC79aJLsf//ib7aQwDh3dNaALWNAEm9siQAAAAAAAAAdP/w5OX0//39qACr/+P/2W40P7HPlIN////24c/i1ajGyYD23b8eBsS3gneG96eifj4AAAAAAA=='),
  'jake.mp3':atob('BVP6/+WmchoJBa7wLWC7fhsVpv//piUYiLnKvtV5jtWlJXyeg1IAAAAAAAAAABCxmlKwu/bZVxm7joLySrKPRvL3+///87dhEAAdnf9pAJr/+t7R/8UcNDIYfaePnIxaMwAAAAA='),
  'jake1.mp3':atob('JVWJ8eFPAE//////q625r7W6yOX39//v0NOoRys8zeLjx7K3s6+0YRA/gaq+ybyilH5/nYUqAABwi4pDTy0dAAAAAAAA'),
  'jake2.mp3':atob('AAAAAAAAAAS448ZKCVpjPgcAAAAAAAAAAAAAAIyOPCePaYuTADPY//9/fa6laCoAAAAAAAg+sO7/////mQBN9d2Rf4JyYFheRSsumnQ9AAAAAAAAAAAAAAA='),
  'majed.mp3':atob('F5rA3bZuPHuYhauFFg5inINjORAAAAAAAGig0P/r8LwgZb/l//DRdbf/kW3D1cuXeXhRgZp7LwAyLgoAAAAAAAB/zpBaicavIB/wl5B6pf+3q/H///CgmcB+VYqujJOKzKyTYoAhAH2jbZRvn5BQh6hxLQAAAAAAGpD3////////1fLXysnBq0UWIjM+FwAAAAAAAAA='),
  'majed1.mp3':atob('HcHIzf//96mUWk6N69rv/vmNH3ag9FddtSgSr//pxbC0u700dt+1sSwdV9hmQCYBAAAAF2K+ufbbVM7VsTDi/+Lb9mFLzP/i3+aEUQAAAAAA'),
  'majed2.mp3':atob('Op/BxV0+AHr/6sx2DQAAAC6m4sWr+lJL/7ZH/8SLw9pvmLRoGRUOAAAAAAAjjLjdjT+47pzi//yUtvH/ztL/+r+GtYUWAJamX1FDSCEAAAAAAAAAAA=='),
  'salim.mp3':atob('AAA7yvPXm7v43P//RynA68yBISwRACyEol6zoR4aDg3W9ciGq3F5gIeemlt9czFomYZYAAAqUCQAAAAAAAAAAAAAzd9y9G8o0Ek+a7rqXbH+//+RkP+Hef/GuHr/l2nGJAnIkkzNfdPLV31xLADj+OHY3f/V9f/f3Z0mGQAAKgAAAAAAAAAAAAAAAAAA'),
  'salim1.mp3':atob('AAAAnOqaVB0AAAAAAAAAAAAAAArI/0NP//i+OyC9/6OUxvRwRci0Zx0gYv9gKSIkHTM5uaMzGRP0k9RTFoyUMU//r7OyOyT//9j/8jYeAAAAAAAAAAAAAAA='),
  'salim2.mp3':atob('AAAAAExHMrGjg9GTHSJ8dFxixv/uXOf9Ryf/2kpp/9vXof+tZv/4OSUiAAAAl/NJUrTLd//Tccf20eXnloWDGwBejlhcaTYEAAAAAAAAAAAAAAAAAA==')
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const visible=new Set()
 let frame=0,last=0
 function start(){
  if(!frame&&!document.hidden&&!reduced.matches&&visible.size)frame=requestAnimationFrame(draw)
 }
 function draw(now){
  frame=0
  if(document.hidden||reduced.matches)return
  if(now-last>40){
   last=now
   for(const mark of visible){
    const size=Math.min(480,Math.ceil(mark.clientWidth*Math.min(devicePixelRatio+1,3)))
    if(!size)continue
    const a=mark.media
    const env=a&&!a.paused&&levels[a.currentSrc.split('/').pop()]
    const sample=env?env.charCodeAt(Math.floor(a.currentTime*25))/255:0
    mark.intensity+=((sample||0)-mark.intensity)*.36
    const src=AgentyGlass.render(mark.tone,size,now*.001,mark.intensity)
    if(!src){mark.layer.hidden=true;continue}
    const dest=mark.layer
    if(dest.width!==size)dest.width=dest.height=size
    dest.getContext('2d').clearRect(0,0,size,size)
    dest.getContext('2d').drawImage(src,0,0)
    dest.hidden=false
   }
  }
  start()
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  target.inView=isIntersecting
  target.refresh()
 }))
 document.addEventListener('visibilitychange',start)
 reduced.addEventListener('change',()=>{for(const mark of visible)mark.layer.hidden=true;start()})
 customElements.define('ag-orb',class extends HTMLElement{
  static get observedAttributes(){return ['tone','active']}
  constructor(){
   super()
   this.intensity=0
   this.attachShadow({mode:'open'}).innerHTML='<style>:host{display:inline-block;width:var(--size,44px);aspect-ratio:1;flex:none;vertical-align:middle;position:relative;border-radius:50%;filter:drop-shadow(0 0 var(--halo,3px) var(--aura))}img,canvas{width:100%;height:100%;position:absolute;inset:0}canvas:not([hidden])+img{visibility:hidden}</style><canvas hidden></canvas><img alt="">'
   this.layer=this.shadowRoot.querySelector('canvas')
  }
  get tone(){const value=this.getAttribute('tone');const name=value==='jade'?'sand':value==='iris'?'prism':value;return Object.hasOwn(AgentyGlass.palettes,name)?name:'signal'}
  connectedCallback(){this.refresh();observer.observe(this)}
  disconnectedCallback(){observer.unobserve(this);visible.delete(this);this.inView=false}
  attributeChangedCallback(){this.refresh()}
  refresh(){
   this.style.setProperty('--aura','#'+AgentyGlass.palettes[this.tone][1]+'42')
   const img=this.shadowRoot.querySelector('img'),url='assets/orbs/'+this.tone+'.png?v=5'
   if(img.getAttribute('src')!==url)img.src=url
   if(this.isConnected&&this.inView&&this.hasAttribute('active')){visible.add(this);start()}
   else{visible.delete(this);this.layer.hidden=true}
  }
 })
})()
