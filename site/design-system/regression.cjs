// Optional local visual checks. Run with Playwright, Chrome and a local static server.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const base=process.env.DS_URL||'http://127.0.0.1:4398/'
const out=process.env.DS_SHOTS
const data=require('./design-system.json')
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true})
 try{
 const page=await browser.newPage({viewport:{width:1366,height:900},reducedMotion:'reduce'})
 page.setDefaultTimeout(6500)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,180))})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url().slice(0,90))})
 await page.goto(base,{waitUntil:'load'})
 const inspect=async name=>{
 const defects=await page.evaluate(()=>[...document.querySelectorAll('.sample,.sample .card,#applications,.v-editor,.v-tools,body')].filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>[el.id||el.closest('.sample')?.id||el.className,el.scrollWidth-el.clientWidth]))
 if(defects.length)console.log(name,defects)
 return defects.length
 }
 async function shot(key,id){
 if(!out)return
 fs.mkdirSync(out,{recursive:true})
 const b=await page.locator(id).screenshot({animations:'disabled'})
 const file=path.join(out,key+'.png')
 if(process.env.DS_COMPARE){
  if(!fs.readFileSync(file).equals(b))errors.push('Visual difference '+key)
 }else fs.writeFileSync(file,b)
 }
 await page.waitForSelector('#save-cover:enabled')
 assert.equal(await page.locator('.entry').count(),Object.keys(data.components).length)
 await page.evaluate(()=>document.fonts.ready)
 async function checkFields(view){
  const issues=await view.evaluate(()=>{
   const errors=[]
   const ref=getComputedStyle(document.querySelector('input.field'))
   for(const el of document.querySelectorAll('input.field,textarea.field,select.field,.sort-toggle')){
    const s=getComputedStyle(el),id=el.id||el.closest('.sample')?.id||el.tagName
    if(s.height!==(el.matches('textarea')?'110px':'44px')||s.fontSize!=='16px'||s.borderRadius!=='12px'||s.backgroundColor!=='rgb(255, 255, 255)'||s.borderColor!==ref.borderColor)errors.push([id,s.height,s.fontSize,s.borderRadius,s.backgroundColor,s.borderColor])
    const icon=el.closest('.select-wrap,.field-search')?.querySelector('svg')
    if(icon){
     const a=el.getBoundingClientRect(),b=icon.getBoundingClientRect()
     if(b.width!==18||Math.abs(b.top+b.height/2-a.top-a.height/2)>1)errors.push([id,'icon',b.width,b.top-a.top])
    }
   }
   return errors
  })
  assert.deepEqual(issues,[])
 }
 async function checkButtonSizes(){
  const widths=()=>page.locator('#example-1 .btn').evaluateAll(list=>list.map(b=>b.offsetWidth))
  const normal=await widths()
  const presets=page.locator('#component-1 .preview-states button')
  await presets.nth(4).evaluate(b=>b.click())
  assert.deepEqual(await widths(),normal)
  assert.equal(await page.locator('#example-1 [aria-busy=true]').count(),3)
  await presets.first().evaluate(b=>b.click())
  assert.equal(await page.locator('#example-1 [aria-busy=true]').count(),0)
 }
 await checkButtonSizes()
 const compareMounts=await page.evaluate(()=>{
  const root=document.createElement('div')
  document.body.append(root)
  const color=node=>getComputedStyle(node.querySelector('.card')).backgroundColor
  AgentyUI.mount(root,'service-card')
  const same=color(root)===color(document.querySelector('#example-3'))
  AgentyUI.setSurface(root,'glass')
  const glass=root.dataset.lens
  AgentyUI.mount(root,'text-input',{surface:'glass'})
  root.querySelector('input').value='Noura'
  const form=root.dataset.lens
  AgentyUI.setSurface(root,'inverse')
  const result=[same,glass,form,getComputedStyle(root).backgroundColor,root.querySelector('input').value]
  root.remove()
  return result
 })
 assert.deepEqual(compareMounts,[true,'on','off','rgb(1, 4, 50)','Noura'])
 await page.locator('#glass-mode').click()
 assert.equal(await page.locator('#example-3').getAttribute('data-lens'),'on')
 assert.equal(await page.locator('#example-7').getAttribute('data-lens'),'off')
 await page.locator('#glass-mode').click()
 assert.equal(await page.locator('#example-3').getAttribute('data-lens'),'off')
 assert.equal(await page.locator('#art option[value="halo-signal"]').textContent(),'Halo Azure')
 await page.locator('#template').selectOption('9')
 await page.waitForSelector('#save-cover:enabled')
 await page.locator('#template').selectOption('0')
 await checkFields(page)
 const snippet=fs.readFileSync(path.join(__dirname,'exports/Agenty-Design-System.md'),'utf8').split('### Form controls for every generated')[1]
 const standalone=await browser.newPage({viewport:{width:375,height:812}})
 const extract=lang=>snippet.split('```'+lang+'\n')[1].split('```')[0]
 await standalone.setContent('<style>'+extract('css')+'</style>'+extract('html'))
 await checkFields(standalone)
 await standalone.close()
 const sort=page.locator('#example-28 .sort-toggle')
 await sort.focus()
 await page.keyboard.press('ArrowDown')
 await page.keyboard.press('ArrowDown')
 await page.keyboard.press('Enter')
 assert.equal(await sort.textContent(),'Sort by name')
 await page.keyboard.press('Space')
 await page.keyboard.press('Escape')
 assert.equal(await sort.getAttribute('aria-expanded'),'false')
 await sort.evaluate(el=>el.blur())
 const check=page.locator('#example-11 .task').first()
 const box=check.locator('input')
 assert.equal((await box.boundingBox()).width,22)
 assert.ok((await check.boundingBox()).height>=44)
 await check.click({position:{x:100,y:20}})
 assert.equal(await box.isChecked(),true)
 await box.press('Space')
 assert.equal(await box.isChecked(),false)
 const [month,day,year]=await page.locator('#example-24 [role=spinbutton]').all()
 await month.press('Home')
 await day.press('End')
 await month.press('ArrowDown')
 assert.equal(Number(await day.getAttribute('aria-valuenow')),new Date(Number(await year.getAttribute('aria-valuenow')),2,0).getDate())
 await day.press('Home')
 await day.click({position:{x:35,y:154}})
 assert.equal(await day.getAttribute('aria-valuenow'),'2')
 for(const number of [15,16]){
  const head=page.locator('#example-'+number+' thead th').first()
  assert.equal(await head.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(227, 247, 255)')
 }
 await shot('covers','#covers')
 await shot('sidebar','aside')
 await shot('buttons','#example-1')
 const primary=page.locator('#example-1 .btn').first()
 const fill=()=>primary.evaluate(b=>[getComputedStyle(b).backgroundColor,getComputedStyle(b).backgroundImage])
 const featureBlue=await page.locator('#example-18 .diagram svg').first().evaluate(el=>getComputedStyle(el).color)
 assert.equal(featureBlue,'rgb(0, 25, 98)')
 const midnight='rgb(1, 4, 50)'
 assert.deepEqual(await fill(),[midnight,'none'])
 for(const selector of ['#example-8 .chips [aria-pressed=true]','#example-0 .voice-toggle','#example-27 [aria-pressed=true]']){
  assert.equal(await page.locator(selector).first().evaluate(el=>getComputedStyle(el).backgroundColor),midnight)
 }
 assert.equal(await page.locator('#example-18 h3').first().evaluate(el=>getComputedStyle(el).color),'rgb(1, 4, 50)')
 await primary.hover()
 await page.waitForTimeout(300)
 assert.deepEqual(await fill(),['rgb(37, 40, 63)','none'])
 const appearance=el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.boxShadow]}
 for(const selector of ['.secondary','.inverse']){
  const action=page.locator('#example-1 '+selector)
  await action.hover()
  await page.waitForTimeout(250)
  assert.deepEqual((await action.evaluate(appearance)).slice(0,2),['rgb(240, 242, 246)','none'])
 }
 const track=page.locator('#example-7 .switch')
 await track.hover()
 for(const selector of ['#example-7 .switch','#example-7 .card']){
  assert.deepEqual((await page.locator(selector).evaluate(appearance)).slice(1),['none','none'])
 }
 await shot('flat-switch','#example-7')
 await page.locator('#component-1 .preview-states button').nth(1).click()
 await shot('soft-hover','#example-1')
 await page.locator('#component-1 .preview-states button').first().click()
 await page.mouse.move(0,0)
 for(const language of ['en','ar']){
  await page.selectOption('#language',language)
  for(const [i,item] of data.release.applications.entries()){
   await page.selectOption('#template',String(i))
   await page.waitForSelector('#save-cover:enabled')
   assert.deepEqual(await page.locator('#composition').evaluate(el=>[el.width,el.height]),item.slice(-2))
  }
 }
 await page.selectOption('#template','0')
 let overflow=await inspect('desktop')

 await page.locator('#headline').fill('كيف يعمل الذكاء الاصطناعي؟')
 await page.waitForSelector('#save-cover:enabled')
 const [download]=await Promise.all([page.waitForEvent('download',{timeout:15000}),page.locator('#save-cover').click()])
 const png=fs.readFileSync(await download.path())
 assert.equal(png.readUInt32BE(16),1080);assert.equal(png.readUInt32BE(20),1350)
 await page.evaluate(()=>document.activeElement.blur())
 await page.mouse.move(0,0)
 await page.locator('#editor').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await page.waitForTimeout(350)
 await shot('arabic-editor','#editor')
 for(const id of ['rtl','phone','night','still'])await page.locator('#'+id).click()
 await page.waitForSelector('#example-29[dir=rtl]')
 assert.match(await page.locator('#example-29').innerText(),/جاهز/)
 assert.match(await page.locator('#example-15').innerText(),/القنوات/)
 console.log('Untranslated UI',await page.locator('.sample').evaluateAll(nodes=>nodes.flatMap(el=>el.innerText.split('\n').filter(t=>/[a-zA-Z]{3,}/.test(t)).map(t=>el.id+' '+t))))
 await shot('arabic-agent','#example-29')
 console.log('Arabic previews',await page.locator('.sample[dir=rtl]').count())
 overflow+=await inspect('rtl-phone')
 for(const id of ['phone','night'])await page.locator('#'+id).click()
 await page.setViewportSize({width:390,height:844})
 await checkFields(page)
 await checkButtonSizes()
 overflow+=await inspect('mobile')
 await shot('phone','#example-15')
 await page.setViewportSize({width:1366,height:900})
 const phoneStates=async()=>{
 const defects=[]
 for(let round=0;round<8;round++){
 const items=[]
 for(const bar of document.querySelectorAll('.preview-states')){
 const b=bar.children[round]
 if(!b)continue
 b.click()
 const el=bar.nextElementSibling
 items.push([el,b])
 }
 await new Promise(r=>setTimeout(r,100))
 for(const [el,b] of items){
 if(b.getAttribute('aria-pressed')!=='true'||el.dataset.preview!==b.textContent.toLowerCase())defects.push([el.id,b.textContent,el.dataset.preview])
 for(const e of [el,...el.querySelectorAll('.card,.row,.chips,.tabs,.foot-grid,button,.foot-shell,.foot-base,.liquid-group,fieldset,.pager')]){
 if(e.scrollWidth>e.clientWidth+4)defects.push([el.id,b.textContent,e.className,e.scrollWidth-e.clientWidth])
 }
 }
 document.querySelector('dialog[open]')?.close()
 }
 return defects
}
 await page.setViewportSize({width:375,height:844})
 assert.deepEqual(await page.evaluate(phoneStates),[])
 await page.setViewportSize({width:1366,height:900})
 const sweep=async()=>page.evaluate(async()=>{
 let n=0
 for(const bar of document.querySelectorAll('.preview-states')){
  for(const b of bar.children){
   b.click()
   await new Promise(resolve=>requestAnimationFrame(resolve))
   document.querySelector('dialog[open]')?.close()
   n++
  }
  bar.firstElementChild.click()
 }
 return n
 })
 const total=Object.values(data.components).reduce((n,c)=>n+c.states.length,0)
 assert.equal(await sweep(),total)
 await page.locator('#rtl').click()
 assert.match(await page.locator('#example-29').innerText(),/Idle/)
 await page.setViewportSize({width:375,height:844})
 assert.deepEqual(await page.evaluate(phoneStates),[])
 await page.setViewportSize({width:1366,height:900})
 assert.equal(await sweep(),total)
 console.log('Exercised',total,'presets per locale')
 // Direct interaction must agree with the corresponding preset, including on reversal.
 await page.locator('#still').click()
 await page.emulateMedia({reducedMotion:'no-preference'})
 const toggle=page.locator('#example-7 .switch')
 await toggle.scrollIntoViewIfNeeded()
 await toggle.focus()
 await page.keyboard.press('Space')
 assert.equal(await toggle.getAttribute('aria-checked'),'true')
 await page.keyboard.press('Space')
 await page.waitForTimeout(300)
 assert.equal(await toggle.getAttribute('aria-checked'),'false')
 for(const [id,state,selector,expected] of [[2,1,'p','مرحبًا'],[6,1,'p','كيف'],[8,1,'p','Call routing'],[14,1,'span','Saved'],[30,1,'small',' / 240']]){
  const target=page.locator('#example-'+id)
  await target.scrollIntoViewIfNeeded()
  await page.waitForTimeout(120)
  await target.evaluate((el,n)=>el.previousElementSibling.children[n].click(),state)
  assert.ok((await target.locator(selector).first().textContent()).includes(expected))
  assert.equal(await target.locator('.ag-lens:not(:empty)').count(),0)
 }
 await toggle.scrollIntoViewIfNeeded()
 await page.waitForTimeout(240)
 const result=await page.evaluate(async()=>{
  const sample=i=>document.getElementById('example-'+i)
  const choose=(id,i)=>sample(id).previousElementSibling.children[i].click()
  const read=(i,s)=>sample(i).querySelector(s)
  const pause=n=>new Promise(resolve=>setTimeout(resolve,n))
  const shell=read(19,'.foot-shell'),card=read(8,'.card')
  const control=read(7,'.switch')
  const thumb=()=>getComputedStyle(control,'::before').transform
  const resting=thumb()
  choose(7,1)
  const moving=[control===read(7,'.switch'),resting,control.getAttribute('aria-checked'),read(7,'p').hidden,getComputedStyle(control,'::before').transitionDuration]
  choose(19,1)
  choose(12,1)
  choose(8,2)
  choose(4,1)
  await pause(70)
  choose(4,0)
  choose(7,0)
  read(8,'.chips').lastChild.click()
  read(12,'.pager').lastChild.click()
  await pause(70)
  choose(4,1)
  await pause(500)
  const footer=read(19,'.foot-shell'),row=read(12,'.pager')
  return [shell!==footer,getComputedStyle(footer).backgroundColor,getComputedStyle(footer).backgroundImage,
    card===read(8,'.card'),sample(8).dataset.preview,getComputedStyle(read(8,'.chips')).gap,
    sample(12).dataset.preview,row.lastChild.disabled,Math.round(row.getBoundingClientRect().top-read(12,'h3').getBoundingClientRect().bottom),
    moving,read(7,'.switch').getAttribute('aria-checked'),read(4,'details').open,sample(4).dataset.preview]
 })
 assert.deepEqual(result,[true,'rgb(1, 4, 50)','none',true,'web','8px','last',true,16,[true,'none','true',false,'0.16s'],'false',true,'expanded'])
 await page.locator('#still').click()
 await page.emulateMedia({reducedMotion:'reduce'})
 for(const i of [19,8,12])await shot('state-'+i,'#example-'+i)
 const arrows=await page.evaluate(()=>Array.from(document.querySelectorAll('.btn,.pill,.cta,.announce')).filter(b=>b.querySelector('[class*=lucide-arrow],[class*=lucide-chevron]')||/[→←›»]/.test(b.textContent+getComputedStyle(b,'::after').content+getComputedStyle(b,'::before').content)).length)
 assert.equal(arrows,0)
 await page.goto(new URL('exports/Agenty-Design-System.html#halo',base).href)
 await page.frameLocator('#halo-preview').getByRole('button',{name:'Azure',exact:true}).click()
 await page.locator('#template').selectOption('6')
 await page.waitForSelector('#save-cover:enabled')
 console.log('Offline artwork',await page.locator('#dimensions').innerText())
 assert.deepEqual([...new Set(errors)].slice(0,8),[])
 assert.equal(overflow,0)
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
