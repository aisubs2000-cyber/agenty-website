(function(root,T){
'use strict';
const PI=Math.PI,cos=Math.cos,sin=Math.sin;
// Qatar outline adapted from Mapsicon by djaiss (https://github.com/djaiss/mapsicon), north up. Map icons may not be resold.
const coast=[[5405,10233],[5304,10136],[5103,10151],[4828,9770],[4671,9755],[4281,9549],[4146,9079],[4078,9037],[4028,9158],[4000,9101],[4030,8880],[3948,8472],[3864,8473],[3830,8330],[3854,8231],[3956,8205],[3983,8028],[3922,7895],[3798,7830],[3840,7953],[3766,8080],[3646,8042],[3542,7891],[3600,7713],[3486,7558],[3563,7073],[3688,6965],[3930,7035],[3834,6814],[3699,6908],[3651,6858],[3540,6483],[3591,6410],[3546,6353],[3621,6329],[3555,6161],[3408,6095],[3413,6258],[3499,6283],[3475,6408],[3400,6360],[3322,6647],[3380,7040],[3220,7126],[3179,7054],[3274,6926],[3161,6984],[3260,6874],[3144,6979],[2940,6905],[2943,6822],[3074,6823],[3126,6720],[3071,6383],[3183,6007],[3080,6079],[3010,6282],[2841,6377],[2713,6243],[2774,3890],[2956,3637],[2990,3470],[2920,3153],[3260,2565],[3320,1986],[3268,1759],[3036,1641],[3665,445],[4015,190],[4604,-2],[5694,207],[5792,735],[5650,775],[5640,850],[5298,865],[5254,930],[5335,1060],[5350,995],[5555,1070],[5616,1025],[5668,1180],[5679,965],[5709,1050],[5857,979],[5979,1080],[5958,838],[6029,998],[6008,845],[5886,701],[5928,506],[6135,641],[6193,931],[6426,1050],[6511,1205],[6890,2251],[7230,2691],[7360,2925],[7310,2973],[7547,3267],[7465,3521],[7514,4354],[7398,4647],[7440,4890],[7116,4966],[7140,5030],[6968,5002],[6962,5118],[7050,5191],[6941,5252],[6943,5922],[6741,6227],[6716,6394],[6830,6632],[6776,6758],[6813,6848],[6923,6988],[7042,6964],[7123,7126],[7104,7219],[7020,7160],[7044,7315],[6885,7430],[7134,7466],[7090,7354],[7235,7320],[7340,7566],[7281,7694],[7221,7560],[6981,7801],[7134,7720],[7192,7867],[7149,7886],[7316,8014],[7274,7790],[7351,7821],[7251,8745],[6902,8977],[6336,9045],[6257,9337],[6072,9549],[6048,9888]];
const vertexShader=`
varying vec3 N,P;
void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 P=p.xyz;N=normalMatrix*normal;
 gl_Position=projectionMatrix*p;
}`;
// The ink plane and the lens share one alpha mask in camera space.
const sampleInk=`
const vec3 midnight=vec3(1.,4.,50.)/255.;
uniform sampler2D ink;
uniform mat3 typePlane;
float letter(vec2 p){
 vec2 uv=(typePlane*vec3(p,1.)).xy;
 return smoothstep(.105,.895,texture2D(ink,clamp(uv,0.,1.)).a);
}
`;
const fragmentShader=`
${sampleInk}
uniform float morph;
varying vec3 N,P;
uniform float finish,lightAngle;
float band(float x,float w){return 1.-smoothstep(.0,w,abs(x));}
void main(){
 vec3 n=normalize(N);
 vec2 p=P.xy;
 n=normalize(n+vec3(.075*p+.028*sin(p.yx*4.),0.));
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float f=1.-clamp(n.z,0.,1.);
 float s=r.x*.68+r.y*.74;
 float b=r.y*.62-r.x*.78;
 float t=lightAngle;
 // Broad light sources diffuse across the frosted faces. The cool tint is
 // strongest in the thicker parts, leaving the polished rims almost white.
 float q=.66*p.x-.74*p.y+t+.62*n.x-.43*n.y+.08*sin(3.8*p.y+2.5*p.x+t);
 float u=.79*p.x+.63*p.y-.82*t+.38*n.y+.4*n.x;
 float v=q+.08*sin(4.5*u);
 float sky=.5+.5*sin(4.4*v+.8);
 float pool=.5+.5*cos(5.2*u-.6);
 float key=band(v+.23,.45)+.78*band(v-.82,.32);
 float fill=band(u+.51,.33)+band(u-.56,.34);
 float edge=smoothstep(.012,.24,f);
 float frost=smoothstep(-.29,1.22,.47*sky+.18*pool+.49*key+.24*fill);
 vec3 shade=vec3(.685,.821,.972)-finish*vec3(.049,.023,.006);
 vec3 body=mix(shade,vec3(.985,.998,1.),frost);
 float env=.5+.5*sin(8.*f+3.*s+3.*p.y+t);
 vec3 rim=mix(vec3(.617,.769,.928),vec3(.928,.965,1.),env);
 vec3 col=mix(body,rim,edge);
 float spec=band(f-.076,.069)+.53*band(f-.34,.18)
     +.52*band(s-.78,.34)+.82*band(b-.14+t*.35,.24)*edge;
 col=mix(col,vec3(1.),min(1.,spec+.92*band(f-.83,.16)));
 col=mix(col,shade,.36*band(f-.021,.019));
 float alpha=mix(.68+.16*frost,.87,edge);

 // Use the same unshifted mask and ink on both sides of every glass edge.
 // Premultiply before multisampling so clear pixels don't darken the rim.
 float stroke=letter(p)*morph;
 float glassAlpha=alpha*(1.-stroke);
 gl_FragColor=vec4(col*glassAlpha+midnight*stroke,glassAlpha+stroke);
}`;
function makeMaterial(tint,shared){
 return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{...shared,lightAngle:{value:0},finish:{value:tint}},transparent:false,blending:T.NoBlending});
}
function createStage(){
 const camera=new T.OrthographicCamera(-1.38,1.38,1.38,-1.38,.01,30);
 camera.position.z=6;camera.updateMatrixWorld();
 const scene=new T.Scene(),groups=Array.from({length:4},()=>new T.Group());
 scene.add(...groups);
 const shared={ink:{value:null},typePlane:{value:new T.Matrix3()},morph:{value:0}};
 const clear=makeMaterial(.035,shared),blue=makeMaterial(.82,shared),ice=makeMaterial(.51,shared);
 const lettering=new T.Mesh(new T.PlaneGeometry(2.76,2.76),new T.ShaderMaterial({
   uniforms:shared,vertexShader,blending:T.NoBlending,depthWrite:false,
   fragmentShader:sampleInk+`
    varying vec3 P;
    void main(){gl_FragColor=vec4(midnight,1.)*letter(P.xy);}
   `
 }));
 lettering.renderOrder=-1;lettering.position.z=-2;lettering.visible=false;
 scene.add(lettering);
 function setTitle(title,aspect=1,zoom=1){
   if(camera.right!==1.38*aspect){
     camera.right=1.38*aspect;camera.left=-camera.right;
     camera.updateProjectionMatrix();

   }
   lettering.visible=!!title;shared.morph.value=title?1:0;
   if(!title)return;
   const {texture,width,height}=title;
   // Rasterize only the word's footprint instead of shading the entire stage.
   lettering.scale.set(width*zoom/2.76,height*zoom/2.76,1);
   shared.ink.value=texture;
   shared.typePlane.value.set(1/(width*zoom),0,.5,0,-1/(height*zoom),.5,0,0,1);
 }
 function glass(i,shape,material=clear,bevel=.062,thickness=.126){
   const g=new T.ExtrudeGeometry(shape,{depth:thickness,curveSegments:24,bevelEnabled:true,bevelSegments:14,bevelSize:bevel,bevelThickness:bevel});
   g.translate(0,0,-thickness/2);
   // Shared normals across the curved chamfers preserve continuous highlights.
   const pos=g.attributes.position,n=g.attributes.normal,shared=new Map(),keys=[];
   for(let j=0;j<pos.count;j++){
     const key=[pos.getX(j),pos.getY(j),pos.getZ(j)].map(v=>Math.round(v*100000)).join('/');
     if(!shared.has(key))shared.set(key,new T.Vector3());
     keys[j]=shared.get(key);keys[j].add(new T.Vector3().fromBufferAttribute(n,j));
   }
   shared.forEach(v=>v.normalize()); keys.forEach((v,j)=>n.setXYZ(j,v.x,v.y,v.z));
   const m=new T.Mesh(g,material);groups[i].add(m);return m;
 }
 const shape=()=>new T.Shape();
 const left=glass(0,shape().moveTo(-.50,.61).bezierCurveTo(-1.12,.57,-1.44,-.09,-.96,-.42)
  .quadraticCurveTo(-.95,-.54,-1.06,-.715).quadraticCurveTo(-.92,-.665,-.767,-.506)
  .quadraticCurveTo(-.63,-.55,-.50,-.542).closePath());
 const right=glass(0,shape().moveTo(.50,.61).bezierCurveTo(1.27,.58,1.33,-.48,.50,-.542).closePath());
 const bars=[.245,.443,.715,.443,.245].map((h,i)=>{
   const y=h/2-.048,r=.039;
   const m=glass(0,shape().absarc(0,y,r,0,PI,false).lineTo(-r,-y).absarc(0,-y,r,PI,2*PI,false).closePath(),blue,.021,.077);
   m.position.set((i-2)*.185,.027,.03);return m;
 });
 const a=PI*.258, end=PI*2+.133;
 const arrow=shape().moveTo(.864*cos(a),.864*sin(a));
 function arc(cx,cy,r,from,to,segments){
   for(let i=1;i<=segments;i++){const v=from+(to-from)*i/segments;arrow.lineTo(cx+r*cos(v),cy+r*sin(v));}
 }
 arc(0,0,.864,a,end,128);
 arc(.79*cos(end),.79*sin(end),.074,end,end+PI,24);
 arc(0,0,.716,end,a,128);
  const X=.79*cos(a),Y=.79*sin(a);
 for(const [u,v] of [[-.224,0],[.0,.288],[.224,0]])arrow.lineTo(X+u*cos(a)+v*sin(a),Y+u*sin(a)-v*cos(a));
 const loop=glass(1,arrow.closePath(),clear,.042);
 const tick=glass(1,shape().moveTo(-.377,.045).quadraticCurveTo(-.418,-.001,-.377,-.045)
 .lineTo(-.117,-.30).quadraticCurveTo(-.072,-.346,-.024,-.30).lineTo(.397,.17)
 .quadraticCurveTo(.46,.252,.37,.285).quadraticCurveTo(.335,.302,.303,.265)
 .lineTo(-.074,-.149).lineTo(-.286,.045).quadraticCurveTo(-.332,.091,-.377,.045).closePath(),blue,.037);
 const key=glass(2,shape().moveTo(-.06,.50).lineTo(-.813,.50).quadraticCurveTo(-1.06,.5,-1.06,.253)
 .lineTo(-1.06,-.253).quadraticCurveTo(-1.06,-.50,-.813,-.50).lineTo(-.06,-.50).lineTo(-.06,-.174)
 .bezierCurveTo(-.06,-.112,.01,-.161,.066,-.161).bezierCurveTo(.299,-.161,.299,.161,.066,.161)
 .bezierCurveTo(.01,.161,-.06,.112,-.06,.174).closePath(),clear,.047);
 const lock=glass(2,shape().moveTo(.048,.50).lineTo(.813,.50).quadraticCurveTo(1.06,.5,1.06,.253)
 .lineTo(1.06,-.253).quadraticCurveTo(1.06,-.50,.813,-.50).lineTo(.048,-.50).lineTo(.048,-.267)
 .bezierCurveTo(.447,-.29,.447,.29,.048,.267).closePath(),ice,.043);
 const border=new T.Shape(coast.map(([x,y])=>new T.Vector2((x-5120)/4740,(y-5120)/4740)));
 glass(3,border,clear,.012,.14);
 const shore=border.getPoints().map(v=>new T.Vector3(v.x,v.y,.075));
 const contour=new T.CatmullRomCurve3(shore,true);
 const lip=new T.Mesh(new T.TubeGeometry(contour,1100,.011,14,true),clear);
 groups[3].add(lip);
 function update(i,time,d=0,px=0,py=0){
  groups.forEach((g,k)=>{g.visible=k===i});
  const g=groups[i],lean=i===3?.44:1;
  const lead=Math.max(0,Math.min(1,-d/.84));
  const entry=lead*lead*(3-2*lead);
  g.rotation.set(lean*(.102*cos(.84*time)+.11*py-.19*d),lean*(-.135+.16*sin(.68*time)+.195*px+.9*d),lean*(.026*sin(time*.67)-.118*d));
  g.position.y=.023*sin(time*.95);
  // Let the speech bars cross the negative space between E and N, and
  // keep the tip of the rotating arrow clear of the top of the T.
  g.position.x=i===0?.078:0;
  if(i===0){
   left.position.x=-entry*.082;right.position.x=entry*.082;
   bars.forEach((m,k)=>{m.scale.y=1+.225*sin(time*4.25+k*1.89)*cos(time*2.65-k*.45)});
  }else if(i===1){
   loop.rotation.z=.10-d*1.72+.066*sin(time*1.23);
   tick.scale.setScalar(1-entry*.84+.044*sin(time*2.46));
  }else if(i===2){
   const offset=.17*entry+.009*(1-cos(time*.85));
   key.position.x=-offset;lock.position.x=offset;
   key.position.z=entry*.32;lock.position.z=-entry*.32;
  }
  for(const mat of [clear,ice,blue])mat.uniforms.lightAngle.value=.19*sin(.56*time)+px*.14+.21*d;
  scene.updateMatrixWorld();
 }
 return {scene,camera,update,setTitle};
}
// Render the loaded typeface once per word. Units match the orthographic camera.
function wordTexture(canvas,word,ar,size,side){
 const em=368,ctx=canvas.getContext('2d');
 if(!ctx||!ctx.measureText||!side||!size)return null;
 function setup(){
   ctx.font=(ar?'500 ':'400 ')+em+'px '+(ar?'"Tajawal"':'"IBM Plex Sans"')+', sans-serif';
   if('letterSpacing' in ctx)ctx.letterSpacing=ar?'0px':(-.059*em)+'px';
   ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.direction=ar?'rtl':'ltr';
 }
 setup();
 const m=ctx.measureText(word);
 canvas.width=Math.ceil(m.width+.38*em);canvas.height=Math.ceil(1.49*em);setup();
 const y=canvas.height*.5+((m.actualBoundingBoxAscent||em*.7)-(m.actualBoundingBoxDescent||0))*.5;
 const x=canvas.width*.5;
 ctx.fillStyle='#fff';ctx.fillText(word,x,y);
 const texture=new T.CanvasTexture(canvas);texture.flipY=false;
 const unit=2.76*size/(side*em);
 return {texture,width:canvas.width*unit,height:canvas.height*unit};
}
root.AgentyArt={createStage,wordTexture};
})(typeof window==='undefined'?module.exports:window,typeof window==='undefined'?require('./vendor/three.min.js'):window.THREE);
