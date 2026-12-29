// Agenty glass. One renderer shared by all visible, active voice marks.
window.AgentyGlass=(()=>{
// Begin generated orb tokens
const themes={"signal":["001962","0875dc","a8edff","299de5",0.25],"prism":["030941","1645ff","ffbd68","5bbaff",0.08],"amber":["271333","f78b06","fff0a5","c27628",-0.94],"coral":["391134","fa4629","ffbca1","f55b54",0.6],"rose":["390d45","ed3172","ffd0cf","c44987",-0.36],"sand":["291c32","bb865d","ffebc8","af927d",-0.09]}
const scenes={"signal":"assets/signal.jpg","prism":"assets/signal-prism.jpg","amber":"assets/signal-amber.jpg","coral":"assets/signal-coral.jpg","rose":"assets/signal-rose.jpg","sand":"assets/signal-sand.jpg"}
// End generated orb tokens
const palettes=Object.fromEntries(Object.entries(themes).map(([key,values])=>[key,values.slice(0,4)]))
const background=tone=>scenes[tone]||scenes.signal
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
  'voice.wav':atob('hebt6d+ULtH0/3hD+ebj4NnJYGf09IUvqsahgzcAAAAAAAAOteLfsxqF8eXs5NzYyofR7d7LOADi/3Yus7dP0OXY1LafcjEAAAAAAADQ46EfmO3q+XnH6YsqxLhQ2P//7t3Lq6VqCgAAAAAAPnrw25sYevvn3d+4KwaJ/+/wxmH41LqnewEAAAAAALTq2pIjfvn/+eHIMwAWMv//y+TgYigAM+zq9vnq7+346eHk9eHZvzAhvv/////1/+uV6u3fuIDUv6FSAA==')
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const visible=new Set()
 let frame=0,last=0
 function start(){
  if(!frame&&!document.hidden&&document.body?.dataset.motion!=="reduce"&&!reduced.matches&&visible.size)frame=requestAnimationFrame(draw)
 }
 function draw(now){
  frame=0
  if(document.hidden||document.body?.dataset.motion==="reduce"||reduced.matches)return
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
 document.addEventListener('agenty-motion',()=>{for(const mark of visible)mark.layer.hidden=true;start()})
 reduced.addEventListener('change',()=>{for(const mark of visible)mark.layer.hidden=true;start()})
 customElements.define('ag-orb',class extends HTMLElement{
  static get observedAttributes(){return ['tone','active']}
  constructor(){
   super()
   this.intensity=0
   this.attachShadow({mode:'open'}).innerHTML='<style>:host{display:inline-block;width:var(--size,var(--ag-component-glass-orb-default-size,44px));aspect-ratio:1;flex:none;vertical-align:middle;position:relative;border-radius:50%;filter:drop-shadow(0 0 var(--halo,var(--ag-component-glass-orb-default-halo,3px)) var(--aura))}img,canvas{width:100%;height:100%;position:absolute;inset:0}canvas:not([hidden])+img{visibility:hidden}</style><canvas hidden></canvas><img alt="">'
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
;
// Liquid Glass UI bundle (MIT, see components/liquid-glass/LICENSE)
(()=>{function Lt(b,a,{omega:v,zeta:F},W){let C=b.x-a;if(F>.9995){let j=b.v+v*C,_=Math.exp(-v*W);b.x=a+(C+j*W)*_,b.v=(b.v-v*j*W)*_}else{let j=v*Math.sqrt(1-F*F),_=(b.v+F*v*C)/j,et=Math.exp(-F*v*W),He=Math.cos(j*W),Ct=Math.sin(j*W),ct=(C*He+_*Ct)*et;b.x=a+ct,b.v=et*j*(_*He-C*Ct)-F*v*ct}let N=Math.max(1,Math.abs(a)),me=Math.abs(b.x-a)<5e-4*N&&Math.abs(b.v)<.005*N;return me&&(b.x=a,b.v=0),!me}var kt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},R={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Ia={...kt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},hn={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ur={...kt,stack:3.5,hold:.5},Mn={...Ia,stack:ur.stack,hold:ur.hold},Q={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var O={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Fe={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function mn(b){return Fe.on?Math.min(Math.max(Fe.reach*b,Fe.reachMin),Math.max(Fe.reachMin,Fe.reachMax)):0}var _a=new WeakSet;function cr(b,a,v=.55){return a>0?Math.sign(b)*a*(1-1/(Math.abs(b)*v/a+1)):0}var fr=(b,a,v)=>b+(a-b)*v,E=(b,a=0,v=1)=>Math.max(a,Math.min(v,b)),oa=(b,a,v)=>{let F=E((v-b)/(a-b));return F*F*(3-2*F)};var bn=120,dr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],pn=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,xn=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,gn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function wn(){let b=document.createElement("canvas"),a=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;let v=(e,t)=>{let r=a.createShader(e);return r?(a.shaderSource(r,t),a.compileShader(r),r):null},F=a.getExtension("KHR_parallel_shader_compile"),W=v(a.VERTEX_SHADER,pn);if(!W)return null;let C=0;a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(C),a.vertexAttribPointer(C,2,a.FLOAT,!1,0,0);let N=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},me=e=>{a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,e?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)},j=e=>{let t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),me(e),e&&a.generateMipmap(a.TEXTURE_2D),t},_={clear:N(),face:N()},et=(e,t,r,n)=>e.tex&&e.w===t&&e.h===r?(a.bindTexture(a.TEXTURE_2D,e.tex),!1):(e.tex&&a.deleteTexture(e.tex),e.tex=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e.tex),me(n),a.texStorage2D(a.TEXTURE_2D,n?Math.floor(Math.log2(Math.max(t,r)))+1:1,a.RGBA8,t,r),e.w=t,e.h=r,!0),He=(e,t,r,n,s=r,i=_.clear)=>{let o=t.width,c=t.height;if(et(e,o,c,r)&&(n=null),n&&i.ctx){let u=Math.min(o,Math.max(i.canvas.width,n.w)),m=Math.min(c,Math.max(i.canvas.height,n.h));(i.canvas.width!==u||i.canvas.height!==m)&&(i.canvas.width=u,i.canvas.height=m),n={x:Math.min(n.x,o-u),y:Math.min(n.y,c-m),w:u,h:m};let x=i.ctx;x.globalCompositeOperation="copy",x.imageSmoothingEnabled=!1,x.drawImage(t,n.x,n.y,n.w,n.h,0,0,n.w,n.h),a.texSubImage2D(a.TEXTURE_2D,0,n.x,c-n.y-n.h,a.RGBA,a.UNSIGNED_BYTE,i.canvas)}else n=null,a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,t);return s&&a.generateMipmap(a.TEXTURE_2D),n??null},Ct=N(),ct=N();if(!Ct.ctx||!ct.ctx)return null;let xr=12,Me=new Map,gr=0,Ya=(e,t)=>{let r=N();return r.canvas.width=e,r.canvas.height=t,r},wr=(e,t,r,n,s)=>{let i=`${e}x${t}|${r}x${n}`,o=Me.get(i);if(!o){if(Me.size>=xr){let c="",u=1/0;for(let[x,w]of Me)w.used<u&&([c,u]=[x,w.used]);let m=Me.get(c);for(let x of m?[m.back,m.front]:[])x&&(x.canvas.width=x.canvas.height=0);Me.delete(c)}Me.set(i,o={back:Ya(e,t),front:null,used:0,of:s})}return r&&!o.front&&(o.front=Ya(r,n)),o.used=++gr,o},vr={most:2},yr=(e,t)=>{let r=e.refraction;if(!r||e.blob?.material||E(r.blurMix??1)<1)return 0;let n=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return n>0?E(Math.floor(Math.log2(n*.8)-.5),0,vr.most):0},Mr=(e,t,r)=>{let n=e.refraction;return n.tab?!0:r||e.face||e.frame||(n.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(n.radial??0)>0||(n.bezel?.depth??0)>0?!1:Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(e.unit*t/2.27,.001))<-.01},tt=new Map,le=N();if(!le.ctx)return null;let sa=[],ue=new Map,be=.5,At=new Set,$a=.25,Er=2,ce=document.createElement("canvas"),at=ce.getContext("2d",{willReadFrequently:!0}),Tr=e=>{if(!at)return null;let t=Math.max(1,Math.round(e.width*$a)),r=Math.max(1,Math.round(e.height*$a));return(ce.width<t||ce.height<r)&&(ce.width=Math.max(ce.width,t),ce.height=Math.max(ce.height,r)),at.globalCompositeOperation="copy",at.imageSmoothingQuality="high",at.drawImage(e,0,0,e.width,e.height,0,0,t,r),at.getImageData(0,0,t,r).data},Rr=(e,t)=>{if(e.length!==t.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-t[r])>Er)return!0;return!1},Le,Bt=()=>{if(Le!==void 0)return Le;Le=null;let e=v(a.FRAGMENT_SHADER,xn),t=a.createProgram(),r=a.createFramebuffer();return!e||!t||!r?null:(a.attachShader(t,W),a.attachShader(t,e),a.bindAttribLocation(t,C,"a"),a.linkProgram(t),Le={program:t,at:null,fbo:r,sure:!1})},Ka=()=>{let e=Bt();if(!e||e.sure)return!!e;if(a.getProgramParameter(e.program,a.LINK_STATUS)){a.useProgram(e.program),a.uniform1i(a.getUniformLocation(e.program,"uWas"),4),a.uniform1i(a.getUniformLocation(e.program,"uNext"),5),e.at=a.getUniformLocation(e.program,"uMix");let t={tex:null,w:0,h:0};a.activeTexture(a.TEXTURE5),et(t,1,1,!1),a.bindFramebuffer(a.FRAMEBUFFER,e.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t.tex,0),e.sure=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE;for(let r of[a.TEXTURE4,a.TEXTURE5])a.activeTexture(r),a.bindTexture(a.TEXTURE_2D,Ne.front);e.sure&&(a.viewport(0,0,1,1),a.drawArrays(a.TRIANGLES,0,3)),a.deleteTexture(t.tex),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(ht?.program??null)}return e.sure||(Le=null),e.sure},ia=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},Sr=(e,t)=>{if(!Ka())return ia(e);let r=Le;a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,e.was.tex),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,e.next.tex),a.activeTexture(a.TEXTURE2),et(e.pic,e.w,e.h,!0),a.bindFramebuffer(a.FRAMEBUFFER,r.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e.pic.tex,0),a.viewport(0,0,e.w,e.h),a.useProgram(r.program),a.uniform4f(r.at,e.dx,e.dy,t,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(ht?.program??null),a.generateMipmap(a.TEXTURE_2D)},la=400,Fr=2e3,ft=!1,ja=!1,Ne={back:j(!0),front:j(!1)};for(let e of[a.TEXTURE1,a.TEXTURE2,a.TEXTURE3])a.activeTexture(e),a.bindTexture(a.TEXTURE_2D,Ne.front);let ua=a.createTexture();a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,ua),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,1,1,3),a.activeTexture(a.TEXTURE0);let Lr=120,ca={reach:48,after:600};a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let Pt={area:15e4,sigma:5,texel:2.5,most:3},L={tex:null,fbo:null,w:0,h:0,broken:!1},kr=(e,t)=>{if(L.broken)return!1;if(L.tex&&L.w>=e&&L.h>=t)return!0;let r=Math.max(L.w,e),n=Math.max(L.h,t);L.tex&&a.deleteTexture(L.tex),L.tex=a.createTexture(),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,L.tex),me(!1),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,r,n);let s=!L.fbo;return L.fbo??(L.fbo=a.createFramebuffer()),a.bindFramebuffer(a.FRAMEBUFFER,L.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,L.tex,0),s&&(L.broken=a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE),a.bindFramebuffer(a.FRAMEBUFFER,null),L.w=r,L.h=n,!L.broken},G={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},Cr=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Gt=511,ot=G.face|G.tab|G.frame,fa=e=>F?e|(e&ot?G.face:G.lit)|(e&G.frame?G.lit:0)|(e&G.bend?G.pass:0):e&ot?Gt:Gt&~ot,Ja=G.drops|G.blob|G.near,We=new Map,dt=new Map,ht=null,Za=e=>{let t=0;for(;e;e&=e-1)t++;return t},rt=e=>{let t=We.get(e);if(t)return t;let r=v(a.FRAGMENT_SHADER,gn.replace(`
`,`
${Cr.map((i,o)=>e&1<<o?`#define ${i}
`:"").join("")}`)),n=a.createProgram();if(!r||!n)return;a.attachShader(n,W),a.attachShader(n,r),a.bindAttribLocation(n,C,"a"),a.linkProgram(n);let s={parts:e,started:n,shader:r};return We.set(e,s),s},da=e=>!F||!!a.getProgramParameter(e,F.COMPLETION_STATUS_KHR),mt=e=>e.ready!==void 0||da(e.started),Qa=e=>{if(e.ready!==void 0)return e.ready;if(!a.getProgramParameter(e.started,a.LINK_STATUS))return a.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[W,e.shader].map(r=>a.getShaderInfoLog(r)).join(" ")),e.ready=null;dt.clear();let t=e.started;return a.useProgram(t),a.uniform1i(a.getUniformLocation(t,"uBack"),0),a.uniform1i(a.getUniformLocation(t,"uFront"),1),a.uniform1i(a.getUniformLocation(t,"uAround"),2),a.uniform1i(a.getUniformLocation(t,"uFrostPic"),3),a.uniform1i(a.getUniformLocation(t,"uKeptPic"),6),ht=e.ready={program:t,at:new Map,held:new Map,frostPassAt:a.getUniformLocation(t,"uFrostPass"),frostPassHeld:0,keptAt:a.getUniformLocation(t,"uKept"),reads:!1,origin:a.getUniformLocation(t,"uAt"),warm:!1}},De=(e,t)=>{let r,n=1/0;for(let s of We.values()){if((s.parts&e)!==e||(s.parts^e)&G.face||!t(s))continue;let i=16*Za(s.parts&~e&Ja)+Za(s.parts&~e);i<n&&([r,n]=[s,i])}return r},Ut=e=>(e.sync&&a.getSyncParameter(e.sync,a.SYNC_STATUS)===a.SIGNALED&&(a.deleteSync(e.sync),e.sync=null,dt.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),eo=e=>{let t=dt.get(e);if(t)return t;let r=De(e,s=>!!s.ready&&Ut(s))??De(e,s=>!!s.ready);for(;!r?.ready&&(r=De(e,s=>s.ready===void 0&&da(s.started))??De(e,s=>s.ready===void 0)??(We.has(e)?void 0:rt(e)),!!r);)Qa(r);let n=r?.ready??(e&ot?eo(fa(e&~ot)):null);return n&&(dt.set(e,n),F&&Xt(e)),n},to=e=>{ht!==e&&(ht=e,a.useProgram(e.program))},ha=(e,t)=>{let r=e.refraction,n=r&&!e.blob?.material?Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t:0,s=n>=Pt.sigma&&4*e.hx*e.hy*t*t>=Pt.area?Math.min(Pt.most,Math.floor(n/Pt.texel)):0;return s>=2?s:0},Nt=(e,t,r)=>{let n=e.refraction,s=0;e.face&&(s|=G.face),n?.tab&&(s|=G.tab),e.frame&&(s|=G.frame);let i=e.face?.bezel??0,o=i>0&&(e.face?.share??1)>=1;return!(o&&e.face?.kitLight===void 0)&&!(i>0&&(n?.tab?.lift??0)>0)&&(s|=G.lit),!o&&((n?.radial??0)>0||(n?.bezel?.depth??0)>0)&&(s|=G.bend),r&&(s|=G.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(s|=G.drops),e.blob&&(s|=G.blob),t&&(s|=G.near),fa(s)},ao=[Gt,Gt&~ot],ma=new Set,ba=!1,qe=[],Ee={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},bt=0,Dt=!1,oo=e=>!!De(e,t=>t.ready!==null&&!(t.parts&~e&Ja)),pa=e=>{let t=Qa(e);if(t){to(t);for(let r of[a.TEXTURE2,a.TEXTURE1,a.TEXTURE0])a.activeTexture(r),a.bindTexture(a.TEXTURE_2D,Ne.front);a.viewport(0,0,1,1),a.drawArrays(a.TRIANGLES,0,3),e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),t.warm=!0,dt.clear()}},pt=0,xa=0,ro=e=>{let{pointerType:t,buttons:r}=e;e.type==="pointermove"&&t==="mouse"&&!r?xa=performance.now():pt=performance.now()},Ar=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],no=e=>{for(let t of Ar)e?window.addEventListener(t,ro,{passive:!0,capture:!0}):window.removeEventListener(t,ro,{capture:!0})},nt=e=>ao.includes(e.parts),so=0,io=()=>{let e=[...We.values()].filter(t=>t.sync||t.ready!==null&&!t.ready?.warm&&(so<Ee.tries||!nt(t)));return e.find(t=>t.sync)??e.find(t=>!nt(t)&&mt(t))??e.find(t=>!nt(t))??e[0]},lo=()=>F?ao.filter(e=>!We.has(e)):[],xt=()=>[...J.keys()].some(e=>e.visible),uo=!1,Br=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0),co,Ot=0,fo=0,ho=!1,Ve=()=>{if(pe||xt())return;if(bt){if(!Dt||!qe.length)return;clearTimeout(bt)}bt=0;let e=io();if(e!==co&&([co,Ot]=[e,performance.now()]),ho!==!!e&&no(ho=!!e),!e&&!qe.length&&!lo().length)return;let t=()=>{if(bt=0,pe)return no(!1);if(xt())return;if(document.hidden)return document.addEventListener("visibilitychange",Ve,{once:!0});Le&&!Le.sure&&da(Le.program)&&Ka();let n=lo();if(qe.length){for(let s of qe.splice(0))oo(s)||rt(s);a.flush()}else if(n.length&&[...We.values()].every(mt))n.forEach(rt),a.flush();else{let s=performance.now(),i=io();if(i?.sync)Ut(i);else if(i&&mt(i)){fo||(fo=s);let o=s-(nt(i)?Math.max(pt,xa):pt)>Ee.calm;o&&s-Ot>Ee.calm&&!Xe&&!Br()?pa(i):nt(i)?so+=o?1:0:(o&&s-Ot>Ee.most||!po()&&s-fo<Ee.load&&!Xe&&s-pt>Ee.wait)&&pa(i)}}Ve()};Dt=!qe.length&&!!e&&nt(e)&&!e.sync&&mt(e);let r=Ee.calm+Math.max(pt,xa,Ot)-performance.now();bt=window.setTimeout(()=>{Dt=!1,typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:1e3}):t()},Dt?r>0?r+Ee.wait:Ee.last:Ee.wait)},Xt=e=>{!qe.includes(e)&&!oo(e)&&qe.push(e),Ve()},mo=e=>fa(e.reduce((t,r)=>t|G[r],0)),zt=(e=["face","tab","lit"],t=!1)=>{let r=mo(e);if(t)return Xt(r);ma.add(r),!ba&&(ba=!0,queueMicrotask(()=>{ba=!1;let n=[...ma];if(ma.clear(),!pe){for(let s of[G.face,0]){let i=n.filter(c=>(c&G.face)===s),o=i.reduce((c,u)=>c|u,0);i.length&&!De(o,c=>c.ready!==null)&&rt(o)}R.fade>0&&Bt(),a.flush(),F&&n.forEach(Xt),Ve()}}))},ga={most:2e4,after:5e3},J=new Map,gt=new Map,wa=!1,wt=!1,bo=e=>{e.type==="pointerdown"&&(wa=!0);let t=e.target;if(t instanceof Node&&[...J.keys()].some(r=>Z(r)?.contains(t))&&(wt=!0,B()),wa&&!J.size)for(let r of["pointerdown","keydown"])window.removeEventListener(r,bo,{capture:!0})};for(let e of["pointerdown","keydown"])window.addEventListener(e,bo,{passive:!0,capture:!0});let po=()=>wa||navigator.userActivation?.hasBeenActive!==!1,Pr=e=>{if(!F||po()||e.parts?.includes("frame"))return!1;let t=performance.getEntriesByType("navigation")[0];return!t?.loadEventEnd||performance.now()-t.loadEventEnd<ga.after},_t=e=>De(e,t=>!!t.ready&&Ut(t))??De(e,t=>t.ready!==null),va=e=>J.get(e)?.need??mo(e.parts),ya=e=>{let t=_t(e);return!!t&&!Ut(t)},xo=()=>[...J.keys()].some(e=>e.visible&&ya(va(e))),Gr=(e,t)=>{let r=J.get(e);return!r||!e.visible?!1:(r.since||(r.since=t||1),!wt&&(ya(va(e))||xo())&&t-r.since<ga.most?!0:(J.delete(e),gt.set(e,r),xt()||Ve(),!1))},Ur=(e,t)=>{let r=gt.get(e);return!r||(gt.delete(e),wt||performance.now()-r.since>=ga.most)||(!_t(t)&&rt(t)&&a.flush(),!ya(t)&&!xo())?!1:(r.need=t,J.set(e,r),e.dirty=!0,B(),!0)},Nr=({at:e,program:t},r)=>(e.has(r)||e.set(r,a.getUniformLocation(t,r)),e.get(r)??null),oe=[],ke=[],vt=[],f=(e,t,r,n,s)=>{ke.push(e),vt.push(r===void 0?1:n===void 0?2:s===void 0?3:4),oe.push(t,r??0,n??0,s??0)},Dr=e=>{let{held:t}=e;for(let r=0;r<ke.length;r++){let n=r*4,s=oe[n],i=oe[n+1],o=oe[n+2],c=oe[n+3],u=t.get(ke[r]);if(u&&u[0]===s&&u[1]===i&&u[2]===o&&u[3]===c)continue;u?[u[0],u[1],u[2],u[3]]=[s,i,o,c]:t.set(ke[r],u=[s,i,o,c]);let m=Nr(e,ke[r]);m&&(vt[r]===1?a.uniform1f(m,s):vt[r]===2?a.uniform2f(m,s,i):vt[r]===3?a.uniform3f(m,s,i,o):a.uniform4f(m,s,i,o,c))}},It=new WeakMap,ee=new Set,fe={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Ye=[],Y={x:0,y:0,row:0},Ht=[],Wt=0,Ma=0,Ce=null,qt=!1,Ea=!1,Ta=e=>void(e.canvas.shows={}),yt=()=>{for(let{v:e,x:t,y:r,w:n,h:s,only:i}of Ye){delete e.canvas.settle,Ta(e),e.ctx.clearRect(0,0,n,s);for(let o of i)e.ctx.drawImage(b,t+o.x,b.height-r-s+o.y,o.w,o.h,o.x,o.y,o.w,o.h)}Ye.length=0,Y.x=Y.y=Y.row=0},Ra=(e,t)=>{qt||(qt=e>b.width||t>b.height),b.width!==e&&(b.width=e),b.height!==t&&(b.height=t)},Oe=(e,t=fe.step)=>Math.ceil(e/t)*t,Vt=(e,t)=>Ra(Math.max(b.width,Oe(e)),Math.max(b.height,Oe(t))),Sa=(e,t=1,r=b.width,n=fe.step)=>{let s=0,i=r;for(let m=0;m<e.length;m+=2)s+=e[m]*e[m+1]*t,i=Math.max(i,e[m]);i=Oe(Math.max(i,Math.min(fe.side,Math.sqrt(s))),n);let o=0,c=0,u=0;for(let m=0;m<e.length*t;m+=2){let x=m%e.length;o+e[x]>i&&(c+=u,o=u=0),o+=e[x],u=Math.max(u,e[x+1])}return{w:i,h:Math.min(c+u,fe.side,Math.floor(fe.most/i/n)*n)}},Or=()=>{let e=[...ee].filter(n=>n.visible&&It.get(n)?.clear===!1).map(({canvas:n})=>({w:n.width,h:n.height,b:n.getBoundingClientRect()})),t=[],r=0;for(;e.length;){let n=e.splice(-1),s=0;for(let{w:i,h:o,b:c}of n){s+=i*o;for(let u=e.length;u--;){let m=e[u].b;m.left<c.right&&m.right>c.left&&m.top<c.bottom&&m.bottom>c.top&&n.push(...e.splice(u,1))}}s<=r||(r=s,t=n.flatMap(({w:i,h:o})=>[i+i%2,o+o%2]))}return t},Xr=(e,t)=>{let r=e+e%2,n=t+t%2;if(Ht.push(r,n),Y.x+r>b.width&&(Y.y+=Y.row,Y.x=Y.row=0),r>b.width||Y.y+n>b.height){if(Ye.length&&(yt(),++Wt>1&&!ft)){let{w:i,h:o}=Sa(Ht,2);Vt(i,o)}Y.x=Y.y=Y.row=0,Vt(r,n)}Ye.length||a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR]);let s={x:Y.x,y:Y.y};return Y.x+=r,Y.row=Math.max(Y.row,n),s},zr=e=>{yt(),Wt&&e&&(Ce=Sa(Ht)),qt&&!e&&(Ea=!0),qt=!1,Ma=Wt?Ma+1:0,Ce&&Ma>=fe.patience&&(Vt(Ce.w,Ce.h),Ce=null),Wt=Ht.length=0},Fa=0,_r=()=>{if(Fa=0,pe||Xe)return;let e=2,t=2,r=new Set;for(let{canvas:n}of ee)e=Math.max(e,n.width),t=Math.max(t,n.height),r.add(`${n.width}x${n.height}`);if(Ea&&ee.size){let n=Sa(Or(),1,e,fe.fit),s=Oe(Math.max(t,n.h),fe.fit);(!(n.w<=b.width&&s<=b.height)||n.w*s<b.width*b.height*(1-fe.spare))&&Ra(n.w,s)}else Ce&&Vt(Ce.w,Ce.h);Ce=null,Ea=qt=!1,(!ee.size||b.width*b.height>fe.most&&Oe(e)*Oe(t)<=fe.most)&&Ra(Oe(e),Oe(t));for(let[n,s]of Me)if(!r.has(s.of)){for(let i of[s.back,s.front])i&&(i.canvas.width=i.canvas.height=0);Me.delete(n)}for(let[n,s]of tt)It.get(n)?.clear&&(a.deleteTexture(s.back.tex),a.deleteTexture(s.front.tex),tt.delete(n));for(let n of $e.keys())Ga(n);for(let n of ue.values())if(!n.since)for(let s of[n.was,n.next])a.deleteTexture(s.tex),s.tex=null,s.w=s.h=0;if(!ee.size){for(let n of[_.clear,_.face,le])n.canvas.width=n.canvas.height=1;ce.width=ce.height=1,L.tex&&a.deleteTexture(L.tex),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Ne.front),L.tex=null,L.w=L.h=0}},go=()=>{Fa||(Fa=window.setTimeout(_r,fe.rest))},wo=window.matchMedia("(prefers-reduced-motion: reduce)"),pe=!1,La=document.createElement("canvas");La.width=La.height=1;let Mt=La.getContext("2d",{willReadFrequently:!0}),Ir=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Yt=new Map,Hr=e=>{if(!Mt)return[1,1,1,1];let t=Ir.test(e)&&!/currentcolor/i.test(e),r=t?Yt.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];let n=document.createElement("span");n.style.color=e,document.body.appendChild(n);let s=getComputedStyle(n).color;n.remove(),Mt.clearRect(0,0,1,1),Mt.fillStyle=s,Mt.fillRect(0,0,1,1);let[i,o,c,u]=Mt.getImageData(0,0,1,1).data;return t&&(Yt.size>400&&Yt.clear(),Yt.set(e,[i/255,o/255,c/255,u/255])),[i/255,o/255,c/255,u/255]},A={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},U={x:0,y:0,over:null,id:-1},de=new Map,ka=!1,Z=e=>e.canvas.parentElement,vo=e=>!!e.blob&&Math.abs(U.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(U.y-(e.sy+e.blob.y))<=e.blob.hy,yo=(e,t)=>{if((Math.abs(U.x-t.sx)>t.hx||Math.abs(U.y-t.sy)>t.hy)&&!vo(t))return!1;if(t.free)return!0;let r=Z(e);return!!r&&U.over instanceof Node&&r.contains(U.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Wr=e=>{let t=Z(e);for(let[r,n]of de){let s=Z(r);if(r!==e&&!n.free&&r.visible&&t&&s&&s!==t&&t.contains(s)&&yo(r,n))return!1}return!0},qr=e=>{let t=de.get(e);return!t||e.follows||t.free||t.lent||t.press||t.key||A.mix>0||ue.get(e)?.due?!1:!(U.over instanceof Node&&Z(e)?.contains(U.over))},Vr=(e,t,r)=>{let n=de.get(e);if(!n)return!1;let s=n.press||n.key,i=Q.on&&s?Q.press:0;if(r){let o=n.glow.x!==i;return n.glow.x=i,n.glow.v=0,o}return Lt(n.glow,i,s?{omega:2*Math.PI/Math.max(Q.rise,.01),zeta:E(1-Q.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Q.fade,.01),zeta:1},t)},Mo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Ae=new Map,$t=(e,t=!1)=>{if(t)return{...$t(e),...hn};if(e<=0)return kt;if(e>=1)return Ia;let r={...kt};for(let n of Object.keys(r))r[n]=fr(kt[n],Ia[n],e);return r},Et=(e,t,r,n,s,i=!1,o=!1)=>{let c=Z(e);if(!c)return null;let u=Ae.get(e);u||Ae.set(e,u={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let m=c.getBoundingClientRect();u.glow.x<.08&&(u.spread.x=u.spread.v=0),u.x=t===void 0?0:E(t-(m.left+m.width/2),-m.width/2,m.width/2),u.y=r===void 0?0:E(r-(m.top+m.height/2),-m.height/2,m.height/2),u.choice=!!n,u.halo=i,u.brief=o,u.height=(n??s??c).offsetHeight,u.small=n?0:1-oa(2,2.4,(s??c).offsetWidth/Math.max(u.height,1));let x=$t(u.small,u.brief),w=e.button===!0?1:e.flash??1;return u.level=Math.min(Math.max(u.glow.x,0)+(n?x.select:w),x.stack*w),u.hold=x.hold,B(),u},Yr=(e,t,r)=>{let n=Ae.get(e);if(!n)return!1;if(r){let m=n.glow.x!==0;return n.glow.x=n.glow.v=n.spread.x=n.spread.v=n.hold=0,m}let s=n.by!==-1||n.key||n.hold>0,i=n.hold>0;n.hold=Math.max(0,n.hold-t);let o=$t(n.small,n.brief),c=Lt(n.glow,s?n.level:0,{omega:s?o.riseSpeed:o.fadeSpeed,zeta:1},t),u=Lt(n.spread,s||n.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},t);return i||c||u&&n.glow.x>.004},Eo=e=>{let t=Ae.get(e);if(!t||t.glow.x<=.004)return;let r=$t(t.small,t.brief),n=Math.max(.5,e.grow??1),s=E(t.spread.x),i=t.choice?r.selectReach+r.selectSpread*s:r.reach+r.spread*s;return{x:t.x/n,y:t.y/n,r:t.height*i,amount:Math.max(0,t.glow.x)*r.amount,blob:1,halo:t.halo?{around:"body",amount:r.halo}:void 0}},Te=new Map,To=e=>{let t=Te.get(e);return t||Te.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},Ro=(e,t)=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2-t.x.x,y:r.top+r.height/2-t.y.x}},So=(e,t)=>{t.by=null,e.held=!1},$r=(e,t,r)=>{let n=Te.get(e);if(!n&&e.grow===void 0)return!1;let s=Z(e);if(!s)return!1;let i=n??To(e);i.by&&(e.pull!==!0||!O.on)&&So(e,i);let o=1,c=1,u=!1;if(r)i.x.x=i.x.v=i.y.x=i.y.v=i.driftX=i.driftY=0;else if(i.by||i.x.x!==0||i.y.x!==0||i.x.v!==0||i.y.v!==0||i.driftX!==0||i.driftY!==0){let y=Math.max(s.offsetWidth,1),I=Math.max(s.offsetHeight,1),k=Math.max(y,I),D=k<=O.smallUntil,xe=0,te=0,S=i.by;if(S){let T=Ro(s,i),Re=D?S.nowX-S.x-(T.x-S.cx):S.nowX-E(S.nowX,T.x-y/2,T.x+y/2),it=D?S.nowY-S.y-(T.y-S.cy):S.nowY-E(S.nowY,T.y-I/2,T.y+I/2),ze=D?O.smallReach+O.smallReachPerPx*k:Math.min(O.reachMax,O.reach+O.reachPerPx*k);xe=cr(Re,ze,O.resistance),te=cr(it,ze,O.resistance),t>0&&(i.driftX+=((T.x-S.lastX)/t-i.driftX)*Math.min(1,t*O.driftIn),i.driftY+=((T.y-S.lastY)/t-i.driftY)*Math.min(1,t*O.driftIn)),S.lastX=T.x,S.lastY=T.y}else i.driftX=Math.abs(i.driftX)<1?0:i.driftX*Math.exp(-t*O.driftOut),i.driftY=Math.abs(i.driftY)<1?0:i.driftY*Math.exp(-t*O.driftOut);let $=S?{omega:2*Math.PI/(O.follow+O.followPerPx*S.size),zeta:1}:{omega:2*Math.PI/O.release,zeta:1-O.releaseBounce},q=Lt(i.x,xe,$,t),ge=Lt(i.y,te,$,t),ie=D?O.smallStretchMax:O.stretchMax,Be=(T,Re,it)=>Math.min(ie,O.stretch*Math.abs(T.x)/Re+O.stretchPerSpeed*Math.abs(T.v)+O.stretchPerDrift*Math.abs(it)),Ke=Be(i.x,y,i.driftX),ae=Be(i.y,I,i.driftY);o=(1+Ke)/Math.sqrt(1+ae),c=(1+ae)/Math.sqrt(1+Ke),u=!!S||q||ge||i.driftX!==0||i.driftY!==0}let m=Math.abs(i.x.x)>.01||Math.abs(i.y.x)>.01,x=`${i.x.x.toFixed(3)}px`,w=`${i.y.x.toFixed(3)}px`,h=m?i.own?`calc(${i.own[0]} + ${x}) calc(${i.own[1]??"0px"} + ${w})`:`${x} ${w}`:"",p=e.grow??1,d=Math.abs(o-1)<1e-4&&Math.abs(c-1)<1e-4,g=d?p===1?"":p.toFixed(4):`${(p*o).toFixed(5)} ${(p*c).toFixed(5)}`;(h!==i.moved||g!==i.scaled)&&(u=!0),h!==i.moved&&(s.style.translate=i.moved=h),g!==i.scaled&&(s.style.scale=i.scaled=g);let M=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return M.x=m?i.x.x:0,M.y=m?i.y.x:0,M.sx=d?1:o,M.sy=d?1:c,u},Ca=e=>{let t=A.x-e.screenX,r=A.y-e.screenY,n=Math.hypot(t,r),s=e.cursorLight||e.face?.follow?A.mix:0;return{aim:s>0&&n>.5?Math.round(Math.atan2(r,t)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:s}},Fo=(e,t)=>{let r=Q.on&&t.pointerLight!==!1?E(e.glow.x):0;if(r<=0)return null;let n=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],s=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),i=E(Q.size*2*s,Q.sizeMin,Math.max(Q.sizeMin,Q.sizeMax));return[e.x,e.y,i,r*E(fr(Q.strengthDark,Q.strength,oa(.25,.6,n)))]},Kt=4,jt=Array.from({length:Kt},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${t}]`)),Kr=Array.from({length:Kt},(e,t)=>`uNearPair[${t}]`),st=jt[0].length*4+2,Aa=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*E((1-(e.face?.kitLight??e.refraction.frost))/.4):0,jr=e=>{let t=e.reflection?E(e.reflection.height*R.reach,R.reachMin,Math.max(R.reachMin,R.reachMax)):0;return{deep:Math.max(.01,R.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:Aa(e)>0&&e.reflection?t:0,soft:Math.max(0,R.soft)*t}},Lo=28,ko=new Set,he=new Map,Ba=new Set,Jt=!1,Jr=(e,t)=>{let r=Z(e);if(!r||!t||t.width<2||t.height<2)return null;let n=t.scale&&t.scale>0?t.scale:1,s=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),i=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:r,g:n,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*n,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*n,hy:Math.max(t.hy,.5*t.unit)*n,r:s*n,fr:Math.min(Math.max(s,i),Math.max(0,Math.min(t.hx,t.hy)-.5))*n,rest:bn*t.unit*n,du:t.unit*n}},Co=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,Ao=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Zr=(e,t,r,n,s)=>{let i=1/e.du,o=t.m,c=o.refraction,u=o.border?Math.max(0,o.borderWidth??1):0,m=o.border??o.color;s.push((t.x-e.sx)*i,(t.y-e.sy)*i,t.hx*i,t.hy*i),s.push(t.r*i,t.fr*i,Math.max(r*i,.001),Math.max(o.bevel,2)*t.du*i),s.push(o.color[0],o.color[1],o.color[2],c?E(c.frost):0),s.push(m[0],m[1],m[2],u>0?E(o.borderAlpha??1):0),s.push((c?.refract??0)*t.du*i,c?1:0,u*t.g*i,Ca(o).aim),s.push(o.shadow*o.strength,o.shadowSoftness*t.du*i,o.shadowOffset*t.du*i,t.du*i);let x=jr(o),w=Aa(e.m);s.push(x.deep*t.g*i,x.reach*t.g*i,x.soft*t.g*i,w>0?Aa(o)/w:0);let h=o.glow??Eo(t.v);h?s.push((t.sx+h.x*t.g-e.sx)*i,(t.sy+h.y*t.g-e.sy)*i,h.r*t.g*i,Math.max(0,h.amount)):s.push(0,0,1,0);let p=de.get(t.v),d=p?Fo(p,o):null;d?s.push((t.sx+d[0]*t.g-e.sx)*i,(t.sy+d[1]*t.g-e.sy)*i,d[2]*t.g*i,d[3]):s.push(0,0,1,0);let[g,M]=[Ao(e.host),Ao(t.host)];s.push((g!==M?M>g:e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,n)},Qr=e=>{let t=[],r=new Set;for(let o of ee){if(o.button!==!0||!o.visible)continue;r.add(o);let c=e.get(o);c===void 0&&e.set(o,c=o.lens(!1));let u=Jr(o,c);u&&t.push(u)}Ba=r;let n=new Set,s=new Set,i=new Set;for(let o of t){let c=[];for(let p of t){if(p===o)continue;let d=mn(Math.min(o.rest,p.rest));if(d<=0)continue;let g=Math.max(Math.abs(p.x-o.x)-o.hx-p.hx,Math.abs(p.y-o.y)-o.hy-p.hy);if(g>=Math.max(d,Lo)||Co(o)!==Co(p)||o.host.contains(p.host)||p.host.contains(o.host))continue;if(g<Lo){let y=Nt(o.m,!0,!1);ko.has(y)||(ko.add(y),Xt(y))}let M=d*(1-oa(.5,1,g/d));M>.05&&c.push({b:p,gap:g,k:M,join:(1-oa(d/4,d/2,g))*E(Fe.light)})}c.sort((p,d)=>p.gap-d.gap);let u=c.length?J.get(o.v):void 0;u&&(u.need=Nt(o.m,!0,ha(o.m,Math.min(window.devicePixelRatio||1,2))>0),!_t(u.need)&&rt(u.need)&&a.flush());let m=[],x=[];for(let{b:p,k:d,join:g}of c.slice(0,Kt))Zr(o,p,d,g,m),x.push(p.host);let w=he.get(o.v);((w?.length??0)!==m.length||m.some((p,d)=>p!==w[d]))&&n.add(o.v),m.length?(he.set(o.v,m),i.add(o.v)):he.delete(o.v);let h=o.v.near??[];(h.length!==x.length||x.some(p=>!h.includes(p)))&&(o.v.near=x.length?x:void 0,s.add(o.v))}for(let o of[...he.keys()])i.has(o)||(he.delete(o),n.add(o));return{changed:n,regrouped:s}},Pa={grain:32,most:.85},en=(e,t,r,n,s,i)=>{let o=t.refraction;if(!o?.part||i||o.tab||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&Fe.on&&he.get(e)?.length)return null;let c=t.unit,u=o.magnify>=0?1:1/(1+o.magnify),m=Math.max(t.hx,c/2)+2,x=Math.max(t.hy,c/2)+2,w=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*c,h=Math.log2(Math.max(c*r/2.27,.001)),p=Math.max(o.blurCenter,o.blurEdge)+h;if(t.face){let D=Math.max(0,t.face.frost??0);w=Math.max(w,Math.max(16,Math.min(m,x)/2)+2.5*D),p=Math.max(p,Math.log2(Math.max(D*.8*r,1))-.5,Math.max(h,0)+1.4)}let d=2**(Math.ceil(Math.max(p,0))+2)+4,g=(D,xe,te)=>{let S=Math.max(0,Math.floor(E(D*r,0,te)-d)),$=Math.min(te,Math.ceil(E(xe*r,0,te)+d)),q=Math.min(te,Math.ceil(($-S)/Pa.grain)*Pa.grain);return[Math.max(0,Math.min(S,te-q)),q]},[M,y]=g(t.cx+Math.min(0,u*(t.bodyX-m))-w,t.cx+Math.max(0,u*(t.bodyX+m))+w,n),[I,k]=g(t.cy-u*x-w,t.cy+u*x+w,s);return y*k<Pa.most*n*s?{x:M,y:I,w:y,h:k}:null},tn=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,Tt={pad:3,most:.85},an=(e,t,r,n,s,i)=>{if(s||i||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,c=Math.max(e.hx/o,.5),u=Math.max(e.hy/o,.5),m=c,x=u,w=u;if(e.face){let k=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;m=c+k,x=u+k,w=u+k}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let k=e.shadowSoftness,D=e.shadowOffset;if(!(k>0)||!Number.isFinite(D))return null;m=Math.max(m,c+1.5*k),x=Math.max(x,u+Math.max(0,k-D,1.5*k-1.6*D)),w=Math.max(w,u+Math.max(0,k+D,1.5*k+1.6*D))}let h=o*t,p=(e.cx+e.bodyX)/o,d=e.cy/o,g=Math.max(0,Math.floor((p-m)*h)-Tt.pad),M=Math.min(r,Math.ceil((p+m)*h)+Tt.pad),y=Math.max(0,Math.floor((d-x)*h)-Tt.pad),I=Math.min(n,Math.ceil((d+w)*h)+Tt.pad);return M>g&&I>y&&(M-g)*(I-y)<Tt.most*r*n?{x:g,y,w:M-g,h:I-y}:null},on=(e,t,r)=>{let n=(s,i,o)=>E(Math.round(s*r),i,i+o);return e.map(s=>{let i=n(s.x,t.x,t.w),o=n(s.y,t.y,t.h);return{x:i,y:o,w:n(s.x+s.w,t.x,t.w)-i,h:n(s.y+s.h,t.y,t.h)-o}}).filter(s=>s.w>0&&s.h>0)},Bo={after:3,most:25e5},$e=new Map,Po=a.createFramebuffer(),rn=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...jt.flatMap(e=>e.filter(t=>/Glow|Light/.test(t)))]),nn=new Set([...jt.flatMap(e=>e.filter(t=>/Look/.test(t)))]),sn=e=>{if(e.length!==oe.length)return!1;for(let t=0;t<ke.length;t++){let r=t*4;if(!(e[r]===oe[r]&&e[r+1]===oe[r+1]&&e[r+2]===oe[r+2]&&(e[r+3]===oe[r+3]||nn.has(ke[t])))&&!rn.has(ke[t]))return!1}return!0},Ga=e=>{let t=$e.get(e);t&&(a.bindFramebuffer(a.FRAMEBUFFER,Po),a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,null,0,0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,ua),a.deleteTexture(t.tex),$e.delete(e))},ln=(e,t,r,n,s,i)=>{let o=i>0||!!t.blob||(t.droplet?.r??0)>0||!!t.droplets?.length,c=Math.max(t.hx,t.unit/2),u=Math.max(t.hy,t.unit/2),m=M=>Math.max(0,2*Math.floor(M/2)-2),x=o?0:m((t.cx+t.bodyX-c)*r),w=o?0:m(s-(t.cy+u)*r),h=(o?n:Math.min(n,Math.ceil((t.cx+t.bodyX+c)*r)+2))-x,p=(o?s:Math.min(s,Math.ceil(s-(t.cy-u)*r)+2))-w;if(!(h>0&&p>0))return;let d=$e.get(e);if(d&&(d.w!==h||d.h!==p))Ga(e);else if(d)return d.x=x,d.y=w,d;let g=h*p;for(let M of $e.values())g+=M.w*M.h;if(!(g>Bo.most))return d={tex:a.createTexture(),x,y:w,w:h,h:p,colours:0},a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,d.tex),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,h,p,3),$e.set(e,d),d},un=(e,t,r,n,s=!1,i=!1)=>{if(pe)return;e.canvas.settle&&yt();let o=n!==void 0?n:e.lens(t),c=It.get(e);if(c||It.set(e,c={sent:[],box:"",still:0}),!o||o.width<2||o.height<2){c.clear||(Ta(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),c.clear=!0,c.sent.length=0;return}if(!e.parts&&!wt&&xt())return wt=e.dirty=!0,B();let u=Math.min(window.devicePixelRatio||1,2);if(gt.has(e)&&Ur(e,Nt(o,e.button===!0&&!!he.get(e)?.length,ha(o,u)>0)))return;let m=`${o.left}|${o.top}|${o.width}|${o.height}`;if(m!==c.box){c.box=m;let l=e.canvas.style;l.left=`${o.left}px`,l.top=`${o.top}px`,l.width=`${o.width}px`,l.height=`${o.height}px`}let x=Math.max(2,Math.round(o.width*u)),w=Math.max(2,Math.round(o.height*u));(e.canvas.width!==x||e.canvas.height!==w)&&(Ta(e),e.canvas.width=x,e.canvas.height=w,c.sent.length=0);let h=o.unit,p=o.refraction,d=!0,g,M,y=!1,I=!!p&&p.front!==!1&&p.paint.length>1,k=yr(o,u),D=p?.part?en(e,o,u,x,w,k):null;if(p){g=tt.get(e),g||tt.set(e,g={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let l=performance.now(),z=g.w===x&&g.h===w&&g.skip===k,V=tn(g.held,D);A.active&&Math.abs(A.x-o.screenX)<=o.width/2+ca.reach&&Math.abs(A.y-o.screenY)<=o.height/2+ca.reach&&(g.near=l);let ne=i&&l-g.near>ca.after;if(d=!r&&z&&V&&(s||ne||l-g.at<Lr),!d){let ve=k?Math.max(2,Math.ceil(x/2**k)):x,ye=k?Math.max(2,Math.ceil(w/2**k)):w,H=wr(ve,ye,I?x:0,I?w:0,`${x}x${w}`);H.back.ctx.setTransform(1,0,0,1,0,0),H.back.ctx.clearRect(0,0,ve,ye),k?H.back.ctx.setTransform(ve/o.width,0,0,ye/o.height,0,0):H.back.ctx.setTransform(u,0,0,u,0,0),I&&H.front&&(H.front.ctx.setTransform(1,0,0,1,0,0),H.front.ctx.clearRect(0,0,x,w),H.front.ctx.setTransform(u,0,0,u,0,0));let Ft=z&&V&&(!I||!!g.front.tex&&g.front.w===x&&g.front.h===w),Qe=p.paint(H.back.ctx,(H.front??ct).ctx,Ft);d=(Qe===!1||Qe==="same")&&z&&V,Qe==="same"&&(g.at=l),d||(M=H,y=I&&!(Ft&&Qe==="back"),g.w=x,g.h=w,g.skip=k,g.at=l)}}oe.length=ke.length=vt.length=0;let xe=p?E((1-(o.face?.kitLight??p.frost))/.4):0,te=o.strength*Math.max(0,o.tune?.mirror??1)*xe,S=!!o.face&&o.face.kitLight===void 0,$=S||te>.001?o.reflection:void 0;if(t&&o.reflection&&!$){let l=ue.get(e);l&&(l.due=!0)}let q,ge=!1,ie,Be=-1;if($){let l=ue.get(e);l||(R.fade>0&&Bt(),ue.set(e,l={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),ie=l;let z=l,V=E($.height*R.reach,S?84:R.reachMin,Math.max(R.reachMin,R.reachMax,S?84:0)),ne=Math.max(2,Math.ceil((o.width+2*V)*be)),ve=Math.max(2,Math.ceil((o.height+2*V)*be)),ye=performance.now();if((t||$.live&&r||l.w!==ne||l.h!==ve||l.reach!==V)&&(l.due=!0),!(l.due&&l.w&&e.around==="moving"&&!$.live)){if(l.due&&l.w&&ft&&!$.live&&ye-l.at<Fr)l.busy=!0;else if(l.due&&l.w&&ye-l.at<la)l.timer||(l.timer=window.setTimeout(()=>{z.timer=0,ue.get(e)===z&&(e.repaint=!0,B())},la-(ye-l.at)));else if(l.due){l.due=!1,(le.canvas.width!==ne||le.canvas.height!==ve)&&(le.canvas.width=ne,le.canvas.height=ve);let H=le.ctx;H.setTransform(1,0,0,1,0,0),H.clearRect(0,0,ne,ve),H.setTransform(be,0,0,be,V*be,V*be),$.paint(H,V),q=l,l.since&&ye-l.since>=l.over&&ia(l);let Ft=Math.max(0,$.live?Math.min(R.fade,la):R.fade),Qe=l.pic.tex!==null&&l.w===ne&&l.h===ve&&l.reach===V,za=Ft>0?Tr(le.canvas):null;Qe&&za&&l.glance&&Rr(za,l.glance)&&Bt()?(ge=!0,l.since=ye,l.over=Ft,l.even=!!$.live,l.dx=(o.left-l.left)*be/ne,l.dy=-(o.top-l.top)*be/ve):Qe||(l.since=0),l.glance=za,l.w=ne,l.h=ve,l.at=ye,l.left=o.left,l.top=o.top,l.reach=V,sa.push(l),d=!1}}if(l.since){d=!1;let H=(ye-l.since)/l.over;Be=H>=1?1:l.even?H:.5-.5*Math.cos(Math.PI*H),H<1&&At.add(e)}f("uAroundBox",(l.left-o.left-l.reach)/h,(l.top-o.top-l.reach)/h,l.w/be/h,l.h/be/h),f("uAroundScale",be*h),f("uReach",V/h)}else f("uAroundBox",0,0,1,1),f("uAroundScale",1),f("uReach",0);f("uTextured",p?1:0),f("uRefract",p?.refract??0),f("uMag",p?.magnify??0),f("uDisp",p?.dispersion??0),f("uBlurCenter",p?.blurCenter??0),f("uBlurEdge",p?.blurEdge??0),f("uBlurShift",Math.log2(Math.max(h*u/2.27,.001))),f("uFrost",p?.frost??0),f("uBackSkip",k),f("uFrostBlur",Math.max(0,p?.blur??0)/h),f("uFrostMix",E(p?.blurMix??1));let Ke=Math.max(0,p?.radial??0);f("uRadial",Ke&&Ke*window.innerWidth/h,Ke&&Ke*window.innerHeight/h);let ae=p?.bezel&&p.bezel.depth>0?p.bezel:void 0;f("uBezel",ae?ae.depth/h:0,ae?ae.bend/h:0,ae?E(ae.zoom??1,.25,8):1,ae?Math.max(0,ae.split??0):0),f("uBezelShine",ae?E(ae.shine??0):0);let T=o.face;if(T||p?.tab||o.frame){let l=o.frame;f("uFrame",l?.shine??0,l?.sheen??0,l?.hairline??0,l?.hairlineCap??0),f("uFrameOn",E(l?.body??0),l?1:0),f("uTab",p?.tab?.lift??0,p?.tab?.size??0,p?.tab?.zoom??1,p?.tab?.dark?1:0),f("uFace",T?.lift??0,T?.gain??0,T?.curve??0,T?.saturation??0),f("uFaceBend",T?.bezel??0,T?.pull??0,E(T?.dim??0),T?.gamma??1),f("uFaceLight",T?.shine??0,T?.sheen??0,T?.hairline??0,T?.hairlineCap??0),f("uFaceMore",E(T?.share??1),Math.max(0,T?.frost??p?.blur??0)/h,Math.max(1,T?.spread??3)/h);let z=T?.tint;f("uFaceTint",z?.color[0]??0,z?.color[1]??0,z?.color[2]??0,E(z?.alpha??0)),f("uFaceMade",T?.split??0,T?.squircle?1:E(l?.body??0)),f("uFaceAim",T?.kitLight!==void 0?-1:(T?.follow??0)*Ca(o).mix),f("uFaceCast",T?.shadow.y??0,T?.shadow.sigma??1,T?.shadow.alpha??0,p?.tab?.px??1)}f("uCssPx",1/h),f("uSize",x,w),f("uRoom",Math.max(0,o.room?.x??0)*u,Math.max(0,o.room?.top??0)*u),f("uUnit",h*u),f("uDevicePx",1/(h*u)),f("uCenter",o.cx/h,o.cy/h),f("uHalf",Math.max(o.hx/h,.5),Math.max(o.hy/h,.5));let Re=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/h);f("uRadius",Re);let it=p?ae?ae.depth/h:o.band??0:0;f("uBand",it);let ze=l=>Math.min(Math.max(l,it),Math.max(0,(Math.min(o.hx,o.hy)-.5)/h));f("uFieldRadius",ze(Re));let[jo,Jo,Zo,Qo]=o.corners?o.corners.map(l=>Math.max(0,Math.min(l,o.hx-.5,o.hy-.5)/h)):[Re,Re,Re,Re];f("uCorners",jo,Jo,Zo,Qo),f("uFieldCorners",ze(jo),ze(Jo),ze(Zo),ze(Qo)),f("uBodyX",o.bodyX/h),f("uDrop",(o.droplet?.x??0)/h,(o.droplet?.r??0)/h,(o.droplet?.k??0)/h);let lt=o.droplets,er=lt?Math.min(dr.length,lt.length):0;f("uDropCount",er);for(let l=0;l<er;l++)f(dr[l],lt[l].x/h,lt[l].y/h,lt[l].r/h,lt[l].k/h);let K=o.blob;f("uBlob",(K?.x??0)/h,(K?.y??0)/h,(K?.hx??0)/h,(K?.hy??0)/h),f("uBlobShape",(K?.r??0)/h,(K?.k??0)/h),f("uBlobNeck",(K?.neck?.x??0)/h,(K?.neck?.w??0)/h),f("uBlobFade",K?.fade?.amount??0,K?.fade?.reach??.5);let Se=K?.material;f("uBlobMat",E(Se?.frost??0),Math.max(0,Se?.blur??0)/h,Math.max(.05,Se?.bendCurve??1.6),.35*Math.max(.05,Se?.bendDepth??1)),f("uBlobLine",Math.max(0,Se?.borderWidth??0)/h,E(Se?.borderAlpha??0),Se?1:0,E(Se?.borderShade??1));let Da=Se?.color??o.color;f("uBlobLook",Da[0],Da[1],Da[2],Math.max(0,Se?.saturation??o.tune?.saturation??1)),f("uBevel",Math.max(o.bevel,2));let we=o.tune??{};f("uRim",.55*o.strength*(we.rim??1)),f("uCaustic",.08*o.strength*(we.caustic??1)),f("uInner",.1*o.strength*(we.inner??1)),f("uTopRefl",.3*o.strength*(we.reflection??1)),f("uTopBase",.02*o.strength*(we.reflection??1)),f("uRimWidth",Math.max(.05,we.rimWidth??1)),f("uFresnel",.02*(we.fresnel??1));let tr=o.reflection?E(o.reflection.height*R.reach,R.reachMin,Math.max(R.reachMin,R.reachMax)):0,fn=Math.max(.01,R.depth)*Math.max(1,Math.min(o.hx,o.hy,tr||1/0))/h;f("uMirror",E(R.line)*te,R.band*te,fn,E(R.dim)),f("uSoft",Math.max(0,R.soft)*tr/h);let Oa=Math.max(R.near+R.mid+R.far,.001);f("uSeen",R.near/Oa,R.mid/Oa,R.far/Oa,Math.max(0,R.gain)),f("uBounce",Math.max(0,R.bounce),E(R.tint)*xe),f("uFall",Math.max(.05,R.fall)),f("uUnder",Math.max(0,R.under),Math.max(R.under+.001,R.underFull)),f("uBendCurve",Math.max(.05,we.bendCurve??1.6)),f("uEdgeBand",.35*Math.max(.05,we.bendDepth??1)),f("uSaturation",Math.max(0,we.saturation??1)),f("uFrostEdge",Math.max(.05,we.frostEdge??1)),f("uShadow",o.shadow*o.strength),f("uShadowSoft",o.shadowSoftness),f("uShadowOffset",o.shadowOffset),f("uShadowFlush",o.shadowFlush?1:0),f("uSurface",...o.surface),f("uColor",...o.color),f("uEdgeClear",o.edgeClear),f("uBorder",...o.border??o.color);let Xa=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;f("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+Xa)/h:0),f("uOutline",...o.outline?.color??o.color,Xa?E(o.outline.alpha):0),f("uOutlineWidth",Xa/h),f("uBorderAlpha",E(o.borderAlpha??1));let{aim:ar,mix:dn}=Ca(o);f("uLightDir",Math.cos(ar),Math.sin(ar)),f("uLightMix",dn);let Pe=o.glow??Eo(e);f("uGlow",(Pe?.x??0)/h,(Pe?.y??0)/h,(Pe?.r??0)/h,Math.max(0,Pe?.amount??0)),f("uGlowHalo",Pe?.halo?Pe.halo.around==="blob"&&K?2:1:0,E(Pe?.halo?.amount??0)),f("uGlowBlob",E(Pe?.blob??1));let P=de.get(e),_e=o.lightOf&&o.lightOf!==e?de.get(o.lightOf):void 0;if(P&&(P.lent=!!_e),_e)P={..._e,x:_e.x+_e.sx-_e.bodyX-o.screenX,y:_e.y+_e.sy-o.screenY};else if(Q.on&&o.pointerLight!==!1){if(!P){let z=Z(e);P={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!z&&getComputedStyle(z).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},de.set(e,P)}P.sx=o.screenX+o.bodyX,P.sy=o.screenY,P.hx=o.hx,P.hy=o.hy,P.bodyX=o.bodyX,P.blob=K?{x:K.x,y:K.y,hx:K.hx,hy:K.hy}:null;let l=P.press||U.id!==-1&&yo(e,P)&&Wr(e);l!==P.press&&(ka=!0,l&&(P.x=U.x-o.screenX,P.y=U.y-o.screenY,P.onBlob=vo(P)&&(Math.abs(U.x-P.sx)>P.hx||Math.abs(U.y-P.sy)>P.hy))),P.press=l}let St=P?Fo(P,o):null;St?f("uLight",St[0]/h,St[1]/h,St[2]/h,St[3]):f("uLight",0,0,1,0);let Ie=e.button===!0&&Fe.on?he.get(e):void 0,je=Ie?Math.min(Kt,Ie.length/st):0;f("uNearCount",je),je&&f("uNearFade",Math.max(.01,Fe.lightFade));for(let l=0;l<je;l++){let z=jt[l];for(let V=0;V<z.length;V++){let ne=l*st+V*4;f(z[V],Ie[ne],Ie[ne+1],Ie[ne+2],Ie[ne+3])}f(Kr[l],Ie[l*st+st-2],Ie[l*st+st-1])}for(let l of o.shows??[])f("uShows",l.x,l.y,l.w,l.h);if(d&&c.sent.length===oe.length&&oe.every((l,z)=>l===c.sent[z]))return;c.still=!M&&o.face&&o.face.bezel>0&&(o.face.share??1)>=1&&!((p?.tab?.lift??0)>0)&&sn(c.sent)?c.still+1:0,c.sent=oe.slice(),c.clear=!1;let Je=Xr(x,w);a.activeTexture(a.TEXTURE0);let aa=!!p&&!Mr(o,u,je);g&&M?g.held=He(g.back,M.back.canvas,!0,D,aa,o.face?_.face:_.clear):a.bindTexture(a.TEXTURE_2D,g?.back.tex??Ne.back),g?.back.tex&&(aa&&!M&&!g.levels&&(a.generateMipmap(a.TEXTURE_2D),c.still=0),(aa||M)&&(g.levels=aa)),a.activeTexture(a.TEXTURE1),g&&M?.front&&y?He(g.front,M.front.canvas,!1):a.bindTexture(a.TEXTURE_2D,I&&g?.front.tex||Ne.front),q&&ge?([q.pic,q.was]=[q.was,q.pic],a.activeTexture(a.TEXTURE5),He(q.next,le.canvas,!0)):q&&(a.activeTexture(q.since?a.TEXTURE5:a.TEXTURE2),He(q.since?q.next:q.pic,le.canvas,!0)),ie?.since&&(Be>=1?ia(ie):Sr(ie,Be)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ie?.pic.tex||Ne.back);let Ge=ha(o,u),or=Ge?Math.ceil(x/Ge)+1:0,rr=Ge?Math.ceil(w/Ge)+1:0,nr=Ge>0&&kr(or,rr),X=eo(Nt(o,je>0,nr));if(!X)return Ko(a.isContextLost()?void 0:null);to(X),Dr(X);let sr=$e.get(e);sr&&!c.still&&(sr.colours=0);let re=c.still>=Bo.after&&X.keptAt?ln(e,o,u,x,w,je):void 0,Ze=re?.colours===3;if(X.reads&&!Ze&&(a.uniform3f(X.keptAt,0,0,0),X.reads=!1),nr&&!Ze){let l=1/(Ge*L.w),z=1/(Ge*L.h);a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Ne.front),a.bindFramebuffer(a.FRAMEBUFFER,L.fbo),a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.viewport(0,0,or,rr),a.uniform4f(X.frostPassAt,1,Ge,l,z),a.uniform2f(X.origin,0,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindTexture(a.TEXTURE_2D,L.tex),a.uniform4f(X.frostPassAt,2,Ge,l,z),X.frostPassHeld=2}else X.frostPassHeld&&(a.uniform4f(X.frostPassAt,0,1,0,0),X.frostPassHeld=0);re&&!Ze&&(a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,ua),a.bindFramebuffer(a.FRAMEBUFFER,Po),a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,re.tex,0,re.colours++),a.viewport(-re.x,-re.y,x,w),a.uniform3f(X.keptAt,re.colours,re.x,re.y),a.uniform2f(X.origin,-re.x,-re.y),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),X.reads=!0),(Ze||X.reads)&&(Ze&&(a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,re.tex)),a.uniform3f(X.keptAt,Ze?4:0,re?.x??0,re?.y??0),X.reads=Ze);let ir=an(o,u,x,w,je,!!Pe?.halo)??{x:0,y:0,w:x,h:w},lr=o.shows?on(o.shows,ir,u):[ir];a.uniform2f(X.origin,Je.x,Je.y),a.viewport(Je.x,Je.y,x,w),a.enable(a.SCISSOR_TEST);for(let l of lr)a.scissor(Je.x+l.x,Je.y+w-l.y-l.h,l.w,l.h),a.drawArrays(a.TRIANGLES,0,3);a.disable(a.SCISSOR_TEST),X.warm=!0,Ye.push({v:e,...Je,w:x,h:w,only:lr}),e.canvas.settle=yt,e.drawn?.()},Go=new WeakSet,Ua=(...e)=>{try{un(...e)}catch(t){Go.has(e[0])||console.error("[liquid-glass] a glass could not be drawn",t),Go.add(e[0]);let r=[_.clear.canvas,_.face.canvas,le.canvas,ce];for(let n of Me.values())for(let s of[n.back,n.front])s&&r.push(s.canvas);for(let n of r)n.width=n.height=0;_.clear=N(),_.face=N(),le=N(),ce=document.createElement("canvas"),at=ce.getContext("2d",{willReadFrequently:!0}),Me.clear()}},Rt=new Set,Uo=e=>{let t=!1;for(let r of[...Rt])r(e)?t=!0:Rt.delete(r);return t},Zt=!1,Qt=0,No=e=>{let t=Qt?Math.min((e-Qt)/1e3,.03333333333333333):.016666666666666666;Qt=e,Zt=Uo(t),Zt?requestAnimationFrame(No):Qt=0},Do=()=>{Zt||!Rt.size||(Zt=!0,requestAnimationFrame(No))},Xe=0,ea=0,cn=e=>{if(Xe=0,pe)return;for(let d of J.keys()){let g=d.visible?_t(va(d)):void 0;g?.ready===void 0&&g&&mt(g)&&pa(g)}gt.clear();let t=ea?Math.min((e-ea)/1e3,1/30):1/60;ea=e;let r=wo.matches,n=A.active&&!r?1:0,s=A.mix;A.mix+=(n-A.mix)*Math.min(1,t*6),Math.abs(A.mix-n)<.002&&(A.mix=n);let i=A.moved||A.mix!==s,o=A.slid;A.moved=A.slid=!1;let c=A.mix!==n;ft=ja||c,Uo(t)&&(c=ft=!0);let u=Fe.on;if(!u&&he.size){for(let d of he.keys())d.near=void 0,d.dirty=!0;he.clear()}let m=[],x=!1,w=!1,h=Jt;Jt=!1;for(let d of ee){if(J.size&&Gr(d,e)){d.visible&&(w=!0);continue}let g=d.step(t,r),M=$r(d,t,r),y=g||M,I=Vr(d,t,r),k=Yr(d,t,r),D=I||k;(y||D)&&(c=ft=!0);let xe=u&&d.button===!0;xe&&d.visible!==Ba.has(d)&&(h=!0);let te=At.delete(d);if(!d.visible)continue;let S=d.repaint===!0;if(d.around==="changed"){let ge=ue.get(d);ge&&x?w=!0:(d.around=void 0,ge&&(x=te=ge.due=!0))}let $=o&&!i&&qr(d),q=i||o&&!$;if($&&xe&&(h=!0),y||D||d.dirty||S||q||te){let ge=!(y||D||d.dirty||S||q),ie=d.dirty;d.dirty=!1,d.repaint=!1;let Be=!(y||D||ie||S);if(xe?m.push({v:d,refresh:ie,repaint:y||ie||S,kept:ge,lightOnly:Be}):Ua(d,ie,y||ie||S,void 0,ge,Be),pe)return}}if(u&&(m.length||h)){let d=new Map;for(let y of m)d.set(y.v,y.v.lens(y.refresh));let{changed:g,regrouped:M}=Qr(d);for(let y of m)Ua(y.v,y.refresh,y.repaint||M.has(y.v),d.get(y.v),y.kept,y.lightOnly&&!g.has(y.v)&&!M.has(y.v));for(let y of g)y.visible&&!J.has(y)&&!m.some(I=>I.v===y)&&Ua(y,!1,M.has(y),d.get(y))}if(zr(c),ka&&(c=!0),ka=!1,c)for(let d of sa)d.busy=!0;if(sa.length=0,ja=c,c)B();else{Xe||(ea=0);let d=!1;for(let[g,M]of ue)M.busy&&(M.busy=!1,M.due=!0,M.at=0,g.repaint=!0,d=!0);d&&B()}(At.size||w)&&B(),Xe||go();let p=J.size>0&&xt();uo&&!p&&Ve(),uo=p},B=()=>{!Xe&&!pe&&(Xe=requestAnimationFrame(cn))},ta=()=>{for(let e of ee)e.dirty=!0;B()},Oo=120,se={at:0,timer:0,boxes:new Set,beside:new Set},Xo=()=>{let e=Oo-(performance.now()-se.at);if(e>1){se.timer=window.setTimeout(Xo,e);return}se.timer=0,se.boxes.clear();let t=!1;for(let r of se.beside)ee.has(r)&&(r.around="changed",t=!0);se.beside.clear(),t&&B()};window.addEventListener("scroll",e=>{let t=e.target instanceof Element?e.target:null;if(!(!t||!ue.size)){if(!se.boxes.has(t)){se.boxes.add(t);let r;for(let[n,s]of ue){if(!n.visible||!s.w||se.beside.has(n)||t.contains(n.canvas))continue;r??(r=t.getBoundingClientRect());let i=n.canvas.getBoundingClientRect();r.right>i.left-s.reach&&r.left<i.right+s.reach&&r.bottom>i.top-s.reach&&r.top<i.bottom+s.reach&&(se.beside.add(n),n.around="moving")}}se.at=e.timeStamp,se.timer||(se.timer=window.setTimeout(Xo,Oo))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(A.x=e.clientX,A.y=e.clientY,A.active=!0,A.moved=!0,B())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,B()}),window.addEventListener("pointerdown",e=>{if(!O.on||e.button!==0||wo.matches||!(e.target instanceof Node)||_a.has(e))return;let t=null,r=null;for(let i of ee){let o=Z(i);if(!(i.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Te.get(i)?.by)return;(!r||r.contains(o))&&(t=i,r=o)}}if(!t||!r)return;let n=To(t);if(!n.moved){let i=getComputedStyle(r).translate;n.own=!i||i==="none"?null:i.split(" ")}let s=Ro(r,n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:s.x,cy:s.y,lastX:s.x,lastY:s.y,size:Math.max(r.offsetWidth,r.offsetHeight)},n.driftX=n.driftY=0,t.held=!0,B()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let t of Te.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,B())},{passive:!0,capture:!0});let zo=e=>{for(let[t,r]of Te)r.by?.id===e.pointerId&&(So(t,r),B())};window.addEventListener("pointerup",zo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",zo,{passive:!0,capture:!0});let _o=()=>{A.moved=!0,B()};window.addEventListener("pointermove",e=>{!Q.on||e.pointerId!==U.id||(U.x=e.clientX,U.y=e.clientY,U.over=e.target,A.slid=!0,B())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!Q.on||e.button!==0||_a.has(e)||(U.x=e.clientX,U.y=e.clientY,U.over=e.target,U.id=e.pointerId,_o())},{passive:!0,capture:!0});let Io=e=>{if(e.pointerId===U.id){U.id=-1,U.over=null;for(let t of de.values())t.press=!1;_o()}};window.addEventListener("pointerup",Io,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Io,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||_a.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Mo):null,r=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null,n=null,s=null;for(let o of ee){let c=Z(o);!c||c.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??c).contains(e.target):!r||o.choices===!1||!o.visible||!c.contains(r))||(!s||s.contains(c))&&(n=o,s=c)}let i=n&&Et(n,e.clientX,e.clientY,n.button===!0||n.flash?void 0:r??void 0);i&&(i.by=e.pointerId)},{passive:!0,capture:!0});let Ho=e=>{for(let t of Ae.values())t.by===e.pointerId&&(t.by=-1,B())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});let Wo=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&e.repeat)return;if(!t){for(let c of Ae.values())c.key=!1;return B()}let r=document.activeElement;if(!r)return;let n=r.closest(Mo),s=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,i=null,o=null;for(let c of ee){let u=Z(c);if(!(!u||u.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(c.button===!0){if(!r.contains(c.canvas))continue;let m=Et(c);m&&(m.key=!0)}else s&&c.choices!==!1&&c.visible&&u.contains(s)&&(!o||o.contains(u))&&(i=c,o=u)}if(i&&s){let c=s.getBoundingClientRect(),u=Et(i,c.left+c.width/2,c.top+c.height/2,s);u&&(u.key=!0)}B()};window.addEventListener("keydown",Wo,!0),window.addEventListener("keyup",Wo,!0),window.addEventListener("focusout",()=>{for(let e of Ae.values())e.key=!1;B()},!0);let qo=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&(!Q.on||e.repeat))return;let r=document.activeElement;for(let[n,s]of de){let i=t&&!s.free&&!!r&&r.contains(n.canvas);i&&!s.key&&!s.press&&(s.x=s.bodyX,s.y=0),s.key=i}B()};window.addEventListener("keydown",qo,!0),window.addEventListener("keyup",qo,!0),window.addEventListener("focusout",()=>{for(let e of de.values())e.key=!1;B()},!0),new MutationObserver(ta).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ta).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ta),window.addEventListener("resize",ta,{passive:!0});let Vo=new WeakSet,Yo=()=>{let e=N();return e.canvas.width=e.canvas.height=1,e},Na=Yo(),$o=null;hr=e=>{if(Vo.has(e))return!0;let t=a.getParameter(a.ACTIVE_TEXTURE);a.activeTexture(a.TEXTURE7),$o||a.bindTexture(a.TEXTURE_2D,$o=a.createTexture());try{return Na.ctx.drawImage(e,0,0,1,1,0,0,1,1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,Na.canvas),!a.isContextLost()}catch{return Na=Yo(),!1}finally{a.activeTexture(t)}};let Ko=e=>{if(!pe){pe=!0,hr=null;for(let{v:t}of Ye)delete t.canvas.settle;Ye.length=0;for(let t of ee)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(let[t,r]of Te){let n=Z(t);t.held=!1,n&&r.moved&&(n.style.translate=""),n&&r.scaled&&(n.style.scale="")}Te.clear(),Do(),ra=e}};b.addEventListener("webglcontextlost",()=>Ko(void 0));for(let e of vn.splice(0))zt(e,!0);return F||zt([]),{prepare:zt,add:e=>{ee.add(e),Vo.add(e.canvas),Jt=!0,e.parts&&(zt(e.parts),Pr(e)&&J.set(e,{since:0})),B()},remove:e=>{e.canvas.settle&&yt(),delete e.canvas.shows,ee.delete(e),go(),J.delete(e)&&Ve(),de.delete(e),Ae.delete(e),e.button===!0&&(Jt=!0,B()),he.delete(e),Ba.delete(e),e.near=void 0;let t=Te.get(e);if(t){Te.delete(e),e.held=!1;let s=Z(e);s&&t.moved&&(s.style.translate=""),s&&t.scaled&&(s.style.scale="")}let r=ue.get(e);r&&(ue.delete(e),At.delete(e),clearTimeout(r.timer),a.deleteTexture(r.pic.tex),a.deleteTexture(r.was.tex),a.deleteTexture(r.next.tex)),Ga(e);let n=tt.get(e);n&&(tt.delete(e),a.deleteTexture(n.back.tex),a.deleteTexture(n.front.tex))},wake:B,light:(e,t)=>{e.button===!0||t?.press?Et(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):Et(e,void 0,void 0,t?.on??Z(e)??void 0,void 0,!1,t?.brief)},lit:e=>(Ae.get(e)?.glow.x??0)>.004||(de.get(e)?.glow.x??0)>.004,drive:e=>(Rt.add(e),pe?Do():B(),()=>void Rt.delete(e)),awaits:e=>[...J.keys()].some(t=>t.visible&&Z(t)===e),resolveColor:Hr}}var ra,hr=null,vn=[];function ut(){return typeof window>"u"?null:(ra===void 0&&(ra=wn()),ra)}var qa=matchMedia("(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (forced-colors: active)"),Ha=new Map;function yn(b){let a=b.closest(".stage,.sample");if(!a)return;let v=getComputedStyle(a).backgroundImage.match(/url\("([^"]+)"\)/)?.[1];if(!v||!v.startsWith("blob:")&&new URL(v).origin!==location.origin)return;if(!Ha.has(v)){let W=new Image;W.onload=()=>{for(let C of Ue.values())C.dirty=!0,C.repaint=!0;ut()?.wake()},W.src=v,Ha.set(v,W)}let F=Ha.get(v);if(F.naturalWidth)return{front:!1,refract:32,magnify:1,dispersion:.09,blurCenter:.4,blurEdge:1,bezel:{depth:10,bend:22,shine:.92,split:.08},frost:.55,paint(W){let C=a.getBoundingClientRect(),N=b.getBoundingClientRect(),me=Math.max(C.width/F.naturalWidth,C.height/F.naturalHeight),j=me*F.naturalWidth,_=me*F.naturalHeight;W.drawImage(F,C.left-N.left+(C.width-j)/2,C.top-N.top+(C.height-_)/2,j,_)}}}var Ue=new Map,br=new ResizeObserver(b=>{for(let a of b){let v=Ue.get(a.target);v&&(v.dirty=!0)}Ue.size&&ut()?.wake()});function Va(b){let a=Ue.get(b);a&&(br.unobserve(b),ut()?.remove(a),a.canvas.remove(),Ue.delete(b))}function pr(b){if(qa.matches||Ue.has(b)||!b.isConnected)return;let a=ut();if(!a)return;let v=document.createElement("canvas"),F=v.getContext("2d");if(!F)return;v.setAttribute("aria-hidden","true"),v.className="ag-lens",b.append(v);let W={canvas:v,ctx:F,visible:!0,dirty:!0,step:()=>!1,lost:()=>{v.hidden=!0},drawn:()=>{v.hidden=!1},lens:()=>{let C=b.clientWidth,N=b.clientHeight;if(!C||!N)return null;let me=getComputedStyle(b),j=Math.min(C/2,N/2,parseFloat(me.borderRadius)||0),_=Math.min(.8,C/120,N/120);return{left:0,top:0,width:C,height:N,unit:_,cx:C/2,cy:N/2,hx:C/2,hy:N/2,radius:j,bodyX:0,bevel:Math.min(22,j/_),shadow:0,shadowSoftness:12,shadowOffset:0,refraction:yn(b),strength:1,color:[.9,.96,1],surface:[.76,.88,1],edgeClear:.2,cursorLight:!0,pointerLight:!0}}};Ue.set(b,W),br.observe(b),a.add(W)}var Wa=document.querySelector(".stage");Wa&&new MutationObserver(()=>{for(let[b,a]of Ue)Wa.contains(b)&&(a.dirty=!0,a.repaint=!0);Ue.size&&ut()?.wake()}).observe(Wa,{attributes:!0,attributeFilter:["style"]});var na=new Set,mr=new IntersectionObserver(b=>{for(let a of b){let v=a.target;a.isIntersecting&&v.isConnected?(na.add(v),pr(v)):(na.delete(v),Va(v))}});qa.addEventListener("change",()=>na.forEach(b=>qa.matches?Va(b):pr(b)));Object.assign(window,{AgentyLiquid:b=>{let a=Array.from(b.querySelectorAll(".card:not(.deck),.deck article,.foot-shell,.glass-preview"));return a.forEach(v=>mr.observe(v)),()=>a.forEach(v=>{mr.unobserve(v),na.delete(v),Va(v)})}});})();
