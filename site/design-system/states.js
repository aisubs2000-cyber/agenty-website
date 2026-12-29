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
  ['Start','Half','Complete'],['Empty','Filtered','Error']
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
  Array.from(bar.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 }
 function render(n){
  const state=options[n]
  const old=find('audio')
  if(old){old.onpause=null;old.pause()}
  mount(sample,index)
  if(index===29)sample.querySelector('ag-orb').setAttribute('tone',theme)
  sample.dataset.preview=state.toLowerCase()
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
  if(state==='Focus'||state==='Hover'||state==='Pressed'){
   const target=find('input:not([type=hidden]),textarea,select,summary,.btn,button')
   const targets=index===1?root.querySelectorAll('.btn'):[target]
   for(const item of targets)item?.classList.add('simulate-'+state.toLowerCase())
   if(index===3||index===18) (find('article')||root).classList.add('lifted')
  }
  if(root.preset){
   root.addEventListener('previewchange',event=>{mark(event.detail);sample.dataset.preview=options[event.detail].toLowerCase()})
   root.preset(n)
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
     root.inert=true
     root.querySelectorAll('.btn').forEach(a=>{a.setAttribute('aria-busy','true');a.innerHTML='<span class="busy-ring"></span>Loading'})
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
    details.ontoggle=()=>{if(root.isConnected)mark(+details.open)}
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
    for(let j=0;j<n;j++)press('button',1)
    root.addEventListener('click',()=>mark(+find('.player span').textContent[0]-1))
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
    root.addEventListener('click',()=>mark(['Undo','تراجع'].includes(find('button').textContent)?1:0))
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
 options.forEach((name,i)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=name;b.setAttribute('aria-controls',sample.id)
  b.onclick=()=>{
   if(index===20)return find('.tones').children[i].click()
   if(index===4&&i<2&&['expanded','collapsed'].includes(sample.dataset.preview)){
    const panel=find('details')
    const expanded=panel.open&&!panel.hasAttribute('data-collapsing')
    if(expanded!==Boolean(i))panel.querySelector('summary').click()
    sample.dataset.preview=name.toLowerCase()
    mark(i)
    return
   }
   render(i)
  }
  bar.append(b)
 })
 render(0)
}
