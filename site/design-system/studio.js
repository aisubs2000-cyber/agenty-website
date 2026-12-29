;(()=>{
const {services,families,applications:apps,patterns,version}=AgentyRelease
const el=id=>document.getElementById(id)
const grid=(id,items)=>el(id).innerHTML=items.map(([name,body,link,cta])=>'<div><h3>'+name+'</h3><p>'+body+'</p>'+(link?'<a class="btn secondary" href="#'+link+'">'+cta+'</a>':'')+'</div>').join('')
el('version').textContent=version
grid('services-list',services.map((name,i)=>[name,['Build an agent for a specific role.','Automate repetitive steps with human review.','Connect tools so teams enter information once.','Train teams on real tasks and safe escalation.'][i]]))
grid('families',families.map(([name,body],i)=>[name,body,['halo','backgrounds','arc','component-20','foundations','arc'][i],'View '+name]))
el('families').querySelectorAll('a')[4].onclick=()=>el('tabs').children[3].click()
grid('recipes',patterns.map(([name,body,cta,i])=>[name,body,'component-'+i,cta]))
grid('sizes',[
 ['Spacing','4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 px'],
 ['Corners','8 px details, 12 px tiles, 16 px cards, 24 px panels, 32 px heroes. Pills for actions.'],
 ['Icons','16 · 20 · 24 · 32 px. Retain 26 px for existing feature tiles.'],
 ['Controls','36 px compact, 44 px standard and 52 px prominent.'],
 ['Motion','160 ms control, 240 ms feedback, 300 ms exit and 380 ms expansion.'],
 ['Materials','Solid tables, reading surfaces and inputs. Frosted floating controls. Avoid stacking glass.']
])
const studio=el('editor'),app=el('template'),lang=el('language'),art=el('art'),format=el('format'),heading=el('headline'),caption=el('kicker'),save=el('save-cover'),canvas=el('composition')
const url=k=>getComputedStyle(document.documentElement).getPropertyValue('--ag-'+k).trim().slice(5,-2)
const arc=['midnight-arc','ice-arc','cobalt-arc','silver-arc','blue-hour-arc','daylight-paper','midnight-horizon']
const label=s=>s.replace(/(^|-)([a-z])/g,(_,a,b)=>(a?' ':'')+b.toUpperCase())
for(const key of arc){
 const a=document.createElement('a'),im=new Image()
 im.src=a.href=url('background-'+key);im.alt='';im.loading='lazy'
 a.download='Agenty-'+key+'.png';a.append(im,label(key));el('arc-grid').append(a)
}
for(const tone of ['signal','signal-rose','signal-sand','signal-prism','signal-amber','signal-coral',...arc,...['midnight','signal','ice','rose','prism','sand'].map(x=>'halo-'+x)]){
 art.add(new Option(label(tone),tone))
}
const cache=new Map()
function image(key){
 if(!cache.has(key)){
  const im=new Image()
  im.src=url(key.startsWith('logo-')?key:'background-'+key)
  cache.set(key,im.decode().then(()=>im))
 }
 return cache.get(key)
}
const light=new Set(['signal-sand','ice-arc','silver-arc','daylight-paper','halo-ice','halo-sand'])
const fonts=Promise.all(['500 40px "IBM Plex Sans"','400 40px "IBM Plex Sans"','700 40px Almarai','400 40px Almarai'].map(f=>document.fonts.load(f)))
async function draw(target,w,h,tone,title,sub,ar){
 const bright=light.has(tone),fg=bright?'#010432':'#fff'
 const [mark,bg]=await Promise.all([image('logo-symbol-'+(bright?'dark':'light')),tone.startsWith('halo-')?null:image(tone),fonts])
 target.width=w;target.height=h
 const ctx=target.getContext('2d')
 if(bg){
  const scale=Math.max(w/bg.width,h/bg.height)
  ctx.drawImage(bg,(w-bg.width*scale)/2,(h-bg.height*scale)/2,bg.width*scale,bg.height*scale)
 }else{
  const tmp=document.createElement('canvas');tmp.width=Math.min(3200,Math.max(w,h*2));tmp.height=tmp.width/2
  paintHalo(tmp,tone.slice(5))
  const scale=Math.max(w/tmp.width,h/tmp.height)
  ctx.drawImage(tmp,(w-tmp.width*scale)*.82,(h-tmp.height*scale)/2,tmp.width*scale,tmp.height*scale)
 }
 const u=Math.min(w,h),pad=u*.075,wide=w>1.35*h,lower=['signal','signal-rose'].includes(tone)&&!wide
 const shade=ctx.createLinearGradient(0,0,0,h)
 const base=bright?'#fffaf4':'#010432'
 shade.addColorStop(0,base+'72');shade.addColorStop(.38,base+(lower?'0a':'9e'));shade.addColorStop(.65,base+(lower?'77':'33'));shade.addColorStop(1,base+'ce')
 ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
 const x=ar?w-pad:pad,side=u*(wide?.128:.15)
 ctx.drawImage(mark,ar?x-side:x,pad,side,side)
 ctx.fillStyle=fg;ctx.direction=ar?'rtl':'ltr';ctx.textAlign=ar?'right':'left';ctx.textBaseline='middle'
 const family=ar?'Almarai':'"IBM Plex Sans"'
 const available=w-2*pad
 let size=u*(wide?.12:.105),lines,lh
 do{
  ctx.font=(ar?700:500)+' '+size+'px '+family
  lines=[]
  for(const word of title.trim().split(/\s+/)){
   const next=lines.length?lines.at(-1)+' '+word:word
   if(!lines.length||ctx.measureText(next).width>available)lines.push(word)
   else lines[lines.length-1]=next
  }
  lh=size*(ar?1.45:1.13)
  if(lines.length*lh<=h*.43&&lines.every(l=>ctx.measureText(l).width<=available))break
  size*=.93
 }while(size>3)
 const start=lower?h-pad-u*.116-lines.length*lh:Math.min(h*.38,h-pad-u*.1-lines.length*lh)
 lines.forEach((l,i)=>ctx.fillText(l,x,start+(i+.5)*lh,available))
 ctx.font='400 '+u*(wide?.05:.041)+'px '+family
 ctx.fillText(sub,x,h-pad-u*.022,available)
}
const drafts=new Map(),tiles=[]
function choose(i){
 app.value=i;art.value=apps[i][4];format.value=''
 tiles.forEach((tile,k)=>tile.setAttribute('aria-pressed',k===i));load()
}
function load(){
 const item=apps[+app.value],ar=lang.value==='ar'
 ;[heading.value,caption.value]=drafts.get(app.value+lang.value)||[item[ar?2:1],item[ar?3:0]]
 for(const input of [heading,caption]){input.lang=lang.value;input.dir=ar?'rtl':'ltr'}
 update()
}
let frame,sequence=0
function update(){
 const n=++sequence
 save.disabled=true
 drafts.set(app.value+lang.value,[heading.value,caption.value])
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(async()=>{
  const [w,h]=format.value?format.value.split(' × ').map(Number):apps[+app.value].slice(-2)
  const next=document.createElement('canvas')
  try{
   await draw(next,w,h,art.value,heading.value,caption.value,lang.value==='ar')
   if(n!==sequence)return
   canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(next,0,0)
   canvas.setAttribute('aria-label',heading.value+' · '+caption.value)
   el('dimensions').textContent=w+' × '+h+' px'
   save.disabled=false
  }catch(err){el('dimensions').textContent='Artwork unavailable. Choose a different background.';console.error(err)}
 })
}
apps.forEach(([name,title,, ,tone,desc],i)=>{
 app.add(new Option(name,i))
 const b=document.createElement('button'),thumb=document.createElement('canvas')
 b.innerHTML='<strong>'+name+'</strong><span>'+desc+'</span>'
 b.prepend(thumb);tiles.push(b);el(i<6?'covers':'more-covers').append(b)
 draw(thumb,480,i<6?600:300,tone,title,name,false)
 b.onclick=()=>{choose(i);studio.scrollIntoView({block:'center'});heading.focus({preventScroll:true})}
})
heading.oninput=caption.oninput=art.onchange=format.onchange=update
lang.onchange=load;app.onchange=()=>choose(+app.value)
save.onclick=()=>{
 const a=document.createElement('a');a.download='Agenty-'+app.selectedOptions[0].text.replaceAll(' ','-')+'-'+lang.value+'.png'
 canvas.toBlob(blob=>{a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)})
}
choose(0)
const example=document.createElement('canvas')
example.width=1600;example.height=800
paintHalo(example,'midnight')
document.querySelector('.brand-story').style.backgroundImage='var(--ag-gradient-brand),url('+example.toDataURL('image/jpeg',.92)+')'
})()
