const {mount,components,segment,icon}=window.AgentyUI,$=s=>document.querySelector(s)
const number=i=>String(i+1).padStart(2,"0")
window.AgentyUI.siteFooter($('#footer'))
let slide=0,theme='prism'
function show(n){
 $('#demo audio')?.pause();slide=(n+components.length)%components.length;mount($('#demo'),slide)
 applyTheme(theme)
 $('#caption').innerHTML='<small>'+number(slide)+' / '+components.length+'</small>'+components[slide][0];$('#caption').href='#component-'+slide
}
$('.control button').onclick=()=>show(slide-1);$('.control button:last-child').onclick=()=>show(slide+1);show(0)
components.forEach(([name,desc,spec],i)=>{
 let el=document.createElement('article');el.id='component-'+i;el.className=i>=15?'entry wide':'entry'
 el.innerHTML=`<div><div class="sub">${number(i)} / ${components.length}</div><h3 style="margin-top:var(--ag-space-12)">${name}</h3><p>${desc}</p><div class="sub">${spec}</div><a class="token-jump" href="#tokens" data-for="${AgentyUI.ids[i]}" aria-label="View ${name} tokens">${icon('braces')} View tokens</a></div><div class="preview-host"></div>`
 $('#links').insertAdjacentHTML('beforeend',`<a href="#component-${i}">${name}</a>`);$('#library').append(el);window.mountPreview(el.lastChild,i,name,mount)
})
let timer
async function copy(value,label){
 let ok=false
 try{await navigator.clipboard.writeText(value);ok=true}
 catch{
  const focused=document.activeElement
  const box=document.createElement('textarea')
  box.value=value
  box.style.position='fixed'
  box.style.opacity='0'
  box.readOnly=true
  document.body.append(box)
  box.select()
  try{ok=document.execCommand('copy')}catch{}
  box.remove()
  focused?.focus({preventScroll:true})
 }
 if(!ok&&label){
  const prompt=$('#starter-prompt')
  prompt.focus()
  getSelection().selectAllChildren(prompt)
 }
 $('output').textContent=ok?(label||'Copied '+value):label?'Prompt selected. Use Copy to save it.':value
 clearTimeout(timer)
 timer=setTimeout(()=>$('output').textContent='',ok?1800:4000)
}
$('#copy-prompt').onclick=()=>copy($('#starter-prompt').textContent.trim(),'Prompt copied')
const value=k=>getComputedStyle(document.documentElement).getPropertyValue('--ag-'+k).trim()
document.querySelectorAll('.guide-art [data-background]').forEach(img=>{img.src=value('semantic-'+img.dataset.background+'-background').slice(5,-2)})
segment($('#tabs'),['Colors','Typography','Spacing','Motion'],i=>{
 let f=$('#foundation')
 if(i===0){
 f.innerHTML='<div class="palette"></div><p>Select a swatch to copy its hex value. Use Midnight for text, Deep Blue for actions and the two lighter blues for accents.</p>'
 for(let name of ['Midnight','Deep Blue','Electric Cyan','Signal Ice','White','Black']){
 let hex=value('color-'+name.toLowerCase().replace(' ','-')),b=document.createElement('button');b.className='swatch';b.innerHTML=`<span style="background:${hex}"></span>${name}<small>${hex}</small>`;b.onclick=()=>copy(hex);f.firstChild.append(b)}
 }
 if(i===1)f.innerHTML='<p>IBM Plex Sans for English and Almarai for Arabic. These are the only brand typefaces. The immersive display role uses the same fonts with responsive oversized sizing.</p>'+['Display','Heading','Title','Body','Label','Caption'].map(name=>{
  const role=name.toLowerCase()
  function sample(lang,label){
   const base='--ag-type-'+lang+'-'+role
   return `<div lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}" style="font-size:min(var(${base}-size),10vw);font-weight:var(${base}-weight);line-height:var(${base}-line);letter-spacing:${lang==='ar'?'normal':role==='display'?'var(--ag-tracking-display)':role==='heading'?'var(--ag-tracking-title)':role==='title'?'var(--ag-tracking-label)':'var(--ag-tracking-body)'}">${label}</div>`
  }
  return `<div class="scale"><small>${name} · ${value('type-en-'+role+'-size')}</small>${sample('en','Agenty')}${sample('ar','أهلاً بك')}</div>`
 }).join('')
 if(i===2)f.innerHTML=`<p>Use a ${value('space-4')} base, ${value('layout-gap')} grid gaps and 5% page gutters. Keep ordinary cards at ${value('radius-card')} and large demo panels at ${value('surface-radius')}. Use fully rounded controls.</p>`+[4,8,12,16,24,32,48,64,96].map(s=>`<div class="scale"><small>--ag-space-${s}</small><span style="width:var(--ag-space-${s})"></span>${value('space-'+s)}</div>`).join('')
 if(i===3){
  f.innerHTML=`<p>Controls respond in ${value('motion-duration')} with ${value('motion-ease')}. Accordions and dialogs open in ${value('component-accordion-open')} and close in ${value('component-accordion-close')}. Reduced motion skips the transitions.</p><details><summary>Preview accordion motion</summary><p>Toggle again mid-transition to reverse the motion. The answer fades as the panel expands to fit its content.</p></details>`
 }
})
document.querySelectorAll('nav [data-mark]').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.mark)))
const menu=$('#menu'),rail=$('#rail')
function toggle(open){
 menu.setAttribute('aria-expanded',String(open))
 rail.classList.toggle('open',open)
 menu.innerHTML=icon(open?'close':'menu')
}
menu.onclick=()=>toggle(!rail.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&rail.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu)&&rail.classList.contains('open'))toggle(false)})
const links=[...document.querySelectorAll('nav a')].map(a=>[a,$(a.hash)]).sort((a,b)=>a[1].offsetTop-b[1].offsetTop)
let active
function track(){
 const next=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?links.at(-1)[0]:links.filter(([,s])=>s.getBoundingClientRect().top<=120).at(-1)?.[0]
 if(next===active)return
 active?.removeAttribute('aria-current')
 active=next
 active?.setAttribute('aria-current','location')
 if(active&&rail.clientHeight){
 const list=$('nav'),box=active.getBoundingClientRect(),bounds=list.getBoundingClientRect()
 if(box.bottom>bounds.bottom||box.top<bounds.top)list.scrollTop+=box.top-bounds.top-list.clientHeight/2
 }
}
window.addEventListener('scroll',track,{passive:true})
window.addEventListener('load',track)
const skies=Object.keys(AgentyGlass.palettes).map(k=>k[0].toUpperCase()+k.slice(1))
skies.forEach((name,i)=>{
 const file=AgentyGlass.background(name.toLowerCase())
 const tile=document.createElement('div')
 if(name==='Prism')tile.id='prism'
 tile.innerHTML=`<button aria-pressed="${name==='Prism'}" aria-label="Preview ${name}"><span class="artwork"><img src="${file}?v=waves2" alt=""><span aria-hidden="true">Agenty Assistant</span></span>${name}</button><a href="${file}?v=waves2" aria-label="Download ${name}" download="Agenty-${name}.jpg">${icon('download')}</a>`
 tile.firstChild.onclick=()=>{
 applyTheme(name.toLowerCase())
 location.hash='overview'
 $('.control button').focus({preventScroll:true})
 }
 $('#gallery').append(tile)
})

$('#text-preview').onclick=e=>{
 const enabled=$('#gallery').classList.toggle('with-text')
 e.currentTarget.setAttribute('aria-pressed',String(enabled))
 e.currentTarget.textContent=enabled?'Hide text':'Preview text'
}

const brandPanels=document.querySelectorAll('.brand-panel')
segment($('#brand-options'),['Logo','Color & type','Voice','Imagery'],i=>{
 brandPanels.forEach((panel,n)=>panel.hidden=n!==i)
})
segment($('#surface'),['Light','Dark'],i=>{
 const variant=i?'light':'dark'
 $('#marks').classList.toggle('night',!!i)
 $('#marks').innerHTML=[
 ['brand-lockup','Full signature','33.7 mm'],
 ['wordmark','Wordmark','25 mm'],
 ['symbol','Symbol','5 mm']
 ].map(([key,label,print])=>{
 const url=value('logo-'+key+'-'+variant).slice(5,-2)
 const screen=value('logo-'+(key==='brand-lockup'?'lockup':key)+'-min')
 return `<a href="${url}" download aria-label="Download ${variant} ${label} SVG"><div><img src="${url}" alt="Agenty ${label}"></div><b>${label} ${icon('download')}</b><small>Min. ${screen} / ${print}</small></a>`
 }).join('')
})
for(const name of ['Midnight','Deep Blue','Electric Cyan','Signal Ice','White','Black']){
 const color=value('color-'+name.toLowerCase().replace(' ','-'))
 const b=document.createElement('button')
 b.innerHTML=`<span style="background:${color}"></span>${name}<small>${color}</small>`
 b.onclick=()=>copy(color)
 $('#brand-colors').append(b)
}

const catalog=window.lucideCatalog, glyphs=$('#glyphs'), search=$('#find-icon'), more=$('#more-icons')
const names=Object.keys(catalog)
let visibleIcons=24
function renderIcons(){
 const q=search.value.toLowerCase().trim().replace(/\s+/g,'-')
 const filtered=names.filter(n=>n.includes(q))
 $('#matches').textContent=filtered.length.toLocaleString('en-US')+' '+(filtered.length===1?'icon':'icons')
 glyphs.innerHTML=filtered.slice(0,visibleIcons).map(n=>`<button data-name="${n}" title="${n}"><span aria-hidden="true">&#${catalog[n][0]};</span>${n}</button>`).join('')
 if(!filtered.length)glyphs.innerHTML='<p>No matches. Try “phone” or “calendar”.</p>'
 more.hidden=filtered.length<=visibleIcons
}
search.oninput=()=>{visibleIcons=24;renderIcons()}
more.onclick=()=>{visibleIcons+=48;renderIcons()}
const inspect=document.createElement('dialog')
inspect.className='icon-dialog'
inspect.setAttribute('aria-labelledby','icon-title')
document.body.append(inspect)
glyphs.onclick=e=>{
 const name=e.target.closest('button')?.dataset.name
 if(!name)return
 const markup=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${value('icon-stroke')}" stroke-linecap="round" stroke-linejoin="round">${catalog[name][1]}</svg>`
 inspect.innerHTML=`<form method="dialog"><button aria-label="Close">${icon('close')}</button></form><h3 id="icon-title">${name}</h3><div class="icon-preview">${markup}</div><div class="buttons"><button class="btn">${icon('copy')} Copy SVG</button><a class="btn secondary" download="${name}.svg" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}">${icon('download')} SVG</a></div>`
 inspect.querySelector('.buttons button').onclick=async e=>{
  const button=e.currentTarget
  try{await navigator.clipboard.writeText(markup);button.textContent='Copied'}catch{const t=document.createElement('textarea');t.value=markup;inspect.append(t);t.select()}
 }
 inspect.showModal()
}
renderIcons()

function applyTheme(tone){
 theme=tone
 $('.stage').style.setProperty('--art','var(--ag-background-signal'+(tone==='signal'?'':'-'+tone)+')')
 document.querySelectorAll('#gallery button').forEach((b,i)=>b.setAttribute('aria-pressed',String(Object.keys(AgentyGlass.palettes)[i]===tone)))
 document.querySelectorAll('ag-orb.orb').forEach(orb=>orb.setAttribute('tone',tone))
 document.querySelectorAll('.tones').forEach(row=>{
  const button=row.querySelector('[data-tone="'+tone+'"]')
  if(button&&button.getAttribute('aria-pressed')!=='true')button.click()
 })
}
document.addEventListener('click',event=>{
 const b=event.target.closest('.tones button')
 if(b&&theme!==b.dataset.tone)applyTheme(b.dataset.tone)
})
applyTheme(theme)
