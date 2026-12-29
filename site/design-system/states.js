// Documentation-only state controls. Keep live transitions between related presets.
window.AgentyStates=[
  ['Ready','Playing','Paused','Disabled'],
  ['Default','Hover','Focus','Pressed','Loading','Disabled'],
  ['English','Arabic','Focus','Disabled'],
  ['Default','Hover','Focus','Disabled'],
  ['Collapsed','Expanded','Focus','Disabled'],
  ['Empty','Focus','Filled','Sent','Disabled'],
  ['English','Arabic','Focus','Disabled'],
  ['Off','On','Focus','Disabled'],
  ['All','Voice','SMS','Web','Disabled'],
  ['Normal','Slow','Fast','Disabled'],
  ['Empty','Focus','Filled','Error','Valid','Disabled'],
  ['Empty','Partial','Complete','Disabled'],
  ['First','Middle','Last','Disabled'],
  ['Closed','Open','Focus','Disabled'],
  ['Default','Saved','Error'],
  ['Channels','Workflows','Support','Disabled'],
  ['Ascending','Descending','Loading','Empty'],
  ['Default','Pilot','Rollout','Expansion'],
  ['Default','Hover','Focus','Disabled'],
  ['Default','Dark','Compact'],
  Object.keys(AgentyGlass.palettes).map(k=>k[0].toUpperCase()+k.slice(1)),
  ['Calls','Inbox','Team','Disabled'],
  ['Ready','Dragging','Confirmed','Disabled'],
  ['Empty','Results','No results','Disabled'],
  ['Today','Selected','Disabled'],
  ['Idle','Listening','Disabled'],
  ['Ready','Testing','Offline'],
  ['All','Voice','Chat','Disabled'],
  ['Closed','Open','Selected','Disabled'],
  ['Idle','Listening','Thinking','Speaking','Processing','Success','Handoff','Error'],
  ['Empty','Filled','Focus','Disabled'],['Phone','WhatsApp','Web','Disabled'],
  ['Start','Half','Complete'],['Empty','Filtered','Error'],
  ['Empty','Focus','Filled','Error','Read only','Disabled']
 ]
window.mountPreview=(host,index,title,mount)=>{
 const options=window.AgentyStates[index]
 const bar=document.createElement('div'),sample=document.createElement('div')
 bar.lang='en';bar.dir='ltr';bar.className='preview-states'
 bar.setAttribute('role','group')
 bar.setAttribute('aria-label',title+' preview states')
 sample.className='sample'
 sample.id='example-'+index
 host.append(bar,sample)
 const find=s=>sample.querySelector(s)
 function mark(n){
  if(!options[n])return
  sample.dataset.preview=options[n].toLowerCase()
  Array.from(bar.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 }
 function simulate(root,state){
  const targets=index===1?root.querySelectorAll('.btn'):[find('input:not([type=hidden]),textarea,select,summary,.btn,button')]
  for(const item of targets){
   for(const role of ['focus','hover','pressed'])item?.classList.toggle('simulate-'+role,role===state.toLowerCase())
  }
  if(index===3||index===18)(find('article')||root).classList.toggle('lifted',state==='Hover'||state==='Focus')
 }
 function render(n){
  const state=options[n]
  const old=find('audio')
  if(old){old.onpause=null;old.pause()}
  mount(sample,index,{surface:sample.closest('#library')?.dataset.surface||'solid'})
  if(index===29)sample.querySelector('ag-orb').setAttribute('tone',theme)
  const root=sample.firstElementChild
  const input=find('input,select'),button=find('button')
  const press=(selector,i)=>sample.querySelectorAll(selector)[i].click()
  const fill=value=>{input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}))}
  mark(n)
  if(state==='Disabled'){
   root.inert=true
   root.querySelectorAll('button,input,textarea,select').forEach(el=>el.disabled=true)
   root.querySelectorAll('a,summary').forEach(el=>el.setAttribute('aria-disabled','true'))
   return
  }
  if(['Focus','Hover','Pressed'].includes(state))simulate(root,state)
  if(root.preset){
   root.addEventListener('previewchange',event=>mark(event.detail))
   root.preset(n)
   mark(n)
   return
  }
  switch(index){
   case 0:{
    const audio=find('audio')
    const sync=()=>{if(root.isConnected)mark(audio.paused?(audio.currentTime>.01?2:0):1)}
    for(const name of ['play','pause','seeked','ended'])audio.addEventListener(name,sync)
    if(n===1)find('.play').click()
    if(n===2){root.voice.seek(3.5)}
    break
   }
   case 1:
    if(state==='Loading'){
     root.querySelectorAll('.btn').forEach(a=>{
      a.setAttribute('aria-busy','true')
      a.setAttribute('aria-disabled','true')
      a.onclick=e=>{e.preventDefault();e.stopImmediatePropagation()}
      const original=document.createElement('span')
      original.className='busy-original'
      original.append(...a.childNodes)
      a.append(original)
      a.insertAdjacentHTML('beforeend','<span class="busy-ring" aria-hidden="true"></span>')
     })
    }
    break
   case 2:case 8:case 15:{
    const group=find('.tabs,.chips')
    if(state!=='Focus')group.children[n].click()
    group.addEventListener('click',e=>{const k=[...group.children].indexOf(e.target.closest('button'));if(k>=0)mark(k)})
    break
   }
   case 4:{
    const details=find('details')
    details.open=n===1
    details.ontoggle=()=>{if(root.isConnected&&!details.hasAttribute('data-collapsing'))mark(+details.open)}
    break
   }
   case 5:
    if(n===2||n===3)fill(host.lang==='ar'?'هل يمكنني حجز معاينة غداً؟':'Can I book a viewing tomorrow?')
    if(n===3)button.click()
    input.oninput=()=>mark(input.value?2:0)
    find('form').addEventListener('submit',()=>mark(3))
    break
   case 6:
    if(n===1){input.selectedIndex=1;input.dispatchEvent(new Event('change'))}
    input.addEventListener('change',()=>mark(input.selectedIndex))
    break
   case 7:
    if(n===1)button.click()
    button.addEventListener('click',()=>mark(+(button.getAttribute('aria-checked')==='true')))
    break
   case 9:
    fill([1,.7,1.5][n])
    input.addEventListener('input',()=>mark(+input.value===1?0:+input.value<1?1:2))
    break
   case 10:{
    const feedback=find('[role=status]')
    if(n>=2)fill(n===3?'name@':'name@company.com')
    if(n===3){input.setAttribute('aria-invalid','true');feedback.textContent='Enter a valid email.'}
    if(n===4)button.click()
    input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');mark(input.value?2:0)})
    find('form').addEventListener('submit',()=>mark(4))
    break
   }
   case 11:
    for(let j=0;j<[0,1,3][n];j++)press('input',j)
    root.addEventListener('change',()=>{const count=root.querySelectorAll(':checked').length;mark(count===3?2:count?1:0)})
    break
   case 12:
    root.showPage(n)
    root.addEventListener('click',()=>mark(+root.dataset.page))
    break
   case 13:
    button.addEventListener('click',()=>{
     mark(1)
     document.querySelector('dialog.ag-dialog').addEventListener('close',()=>{if(root.isConnected)mark(0)},{once:true})
    })
    if(n===1)button.click()
    break
   case 14:
    if(n===1){button.click();bar.children[n].focus({preventScroll:true})}
    if(n===2){find('[role=status]').textContent='Couldn’t save preset.';button.textContent='Retry'}
    root.addEventListener('click',e=>{if(e.target.closest('button'))mark(+(button.getAttribute('aria-pressed')==='true'))})
    break
   case 16:
    if(n===1)button.click()
    if(n>1){
     const tbody=find('tbody')
     tbody.innerHTML=n===2?'<tr><td colspan="3" class="table-note"><span class="busy-ring"></span>Loading agents…</td></tr>':'<tr><td colspan="3" class="table-note">No agents found.</td></tr>'
     root.querySelectorAll('button').forEach(b=>b.disabled=true)
     root.querySelector('[aria-sort]').removeAttribute('aria-sort')
    }else root.addEventListener('click',()=>mark(find('[aria-sort]').getAttribute('aria-sort')==='ascending'?0:1))
    break
   case 17:
    if(n>0)root.children[n-1].classList.add('selected-plan')
    break
   case 19:
    if(n===1)find('img').src='assets/logo/agenty-brand-lockup-light.svg'
    break
   case 20:{
    const tones=find('.tones')
    tones.children[n].click()
    tones.addEventListener('click',e=>mark([...tones.children].indexOf(e.target.closest('button'))))
    break
   }
  }
 }
 // Preserve focus, geometry and ongoing interactions when a control has a live setter.
 function choose(i){
  const root=sample.firstElementChild
  const state=options[i]
  if(index===34&&!root.inert&&state!=='Disabled'){
   root.preset(i)
   find('input').classList.toggle('simulate-focus',state==='Focus')
   mark(i)
   return
  }
  if(root.inert||find('[aria-busy=true]')||state==='Disabled'||state==='Loading')return render(i)
  if([1,3,18].includes(index)){simulate(root,state);mark(i);return}
  if(state==='Focus'||find('.simulate-focus'))return render(i)
  if(root.preset){root.preset(i);mark(i);return}
  switch(index){
   case 2:case 8:case 15:find('.tabs,.chips').children[i].click();return
   case 4:{
    const panel=find('details')
    if((panel.open&&!panel.hasAttribute('data-collapsing'))!==Boolean(i))panel.querySelector('summary').click()
    break
   }
   case 6:{
    const field=find('select')
    field.selectedIndex=i
    field.dispatchEvent(new Event('change'))
    break
   }
   case 7:{
    const toggle=find('.switch')
    if((toggle.getAttribute('aria-checked')==='true')!==Boolean(i))toggle.click()
    break
   }
   case 9:{
    const range=find('input')
    range.value=[1,.7,1.5][i]
    range.dispatchEvent(new Event('input',{bubbles:true}))
    break
   }
   case 11:root.querySelectorAll('input').forEach((box,j)=>{if(box.checked!==(j<[0,1,3][i]))box.click()});break
   case 12:root.showPage(i);break
   case 17:Array.from(root.children).forEach((card,j)=>card.classList.toggle('selected-plan',j===i-1));break
   case 20:find('.tones').children[i].click();break
   default:return render(i)
  }
  mark(i)
 }
 let resizing,appearing
 function transition(i){
  if(sample.closest('[data-motion=reduce]')||matchMedia('(prefers-reduced-motion: reduce)').matches)return choose(i)
  const old=sample.firstElementChild
  const start=sample.getBoundingClientRect().height
  resizing?.cancel()
  appearing?.cancel()
  choose(i)
  const style=getComputedStyle(sample)
  const time=key=>parseFloat(style.getPropertyValue('--ag-motion-'+key))
  const easing=style.getPropertyValue('--ag-motion-ease').trim()
  const end=sample.getBoundingClientRect().height
  if(Math.abs(end-start)>1&&index!==4){
   resizing=sample.animate([{height:start+'px'},{height:end+'px'}],{duration:time(end>start?'expand':'collapse'),easing})
  }
  const root=sample.firstElementChild
  if(old!==root)appearing=root.animate([{opacity:parseFloat(getComputedStyle(root).opacity)*.66},{}],{duration:time('duration'),easing})
 }
 options.forEach((name,i)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=name;b.setAttribute('aria-controls',sample.id)
  b.onclick=()=>transition(i)
  bar.append(b)
 })
 render(0)
}
