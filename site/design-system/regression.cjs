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
 await shot('covers','#covers')
 await shot('sidebar','aside')
 await shot('buttons','#example-1')
 const primary=page.locator('#example-1 .btn').first()
 const fill=()=>primary.evaluate(b=>[getComputedStyle(b).backgroundColor,getComputedStyle(b).backgroundImage])
 assert.deepEqual(await fill(),['rgb(1, 4, 50)','none'])
 await primary.hover()
 await page.waitForTimeout(300)
 assert.deepEqual(await fill(),['rgb(0, 25, 98)','none'])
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
 overflow+=await inspect('mobile')
 await shot('phone','#example-15')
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
 assert.equal(await sweep(),total)
 console.log('Exercised',total,'presets per locale')
 const arrows=await page.evaluate(()=>Array.from(document.querySelectorAll('.btn,.pill,.cta,.announce')).filter(b=>b.querySelector('[class*=lucide-arrow],[class*=lucide-chevron]')||/[→←›»]/.test(b.textContent+getComputedStyle(b,'::after').content+getComputedStyle(b,'::before').content)).length)
 assert.equal(arrows,0)
 await page.goto(new URL('exports/Agenty-Design-System.html#halo',base).href)
 await page.frameLocator('#halo-preview').getByRole('button',{name:'Ice',exact:true}).click()
 await page.locator('#template').selectOption('6')
 await page.waitForSelector('#save-cover:enabled')
 console.log('Offline artwork',await page.locator('#dimensions').innerText())
 assert.deepEqual([...new Set(errors)].slice(0,8),[])
 assert.equal(overflow,0)
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
