const movie=document.querySelector('#movie'),video=movie.querySelector('video'),inquiry=document.querySelector('#inquiry')
const menu=document.querySelector('#menu'),links=document.querySelector('#links')
function navigation(open){
 links.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.innerHTML=open?'<svg class="lucide lucide-x" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>':'<svg class="lucide lucide-menu" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>'
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-play]')
 navigation(menu.contains(event.target)&&!links.classList.contains('open'))
 if(button){
  event.preventDefault()
  cancelSample()
  movie.showModal()
  video.currentTime=Number(button.dataset.play)
  video.play().catch(()=>{if(movie.open)video.controls=true})
 }
 if(event.target.closest('.book'))beginCall()
 if(event.target.closest('.close'))event.target.closest('dialog').close()
 if(event.target.matches('dialog')){
  const rect=event.target.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)event.target.close()
 }
})
movie.onclose=()=>video.pause()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){navigation(false);menu.focus()}})
const $=s=>document.querySelector(s)
const voices=[
 ['Salim','Qatari','signal','يا هلا فيك، معاك سالم من إيجنتي. تبي تحجز موعد للعرض التجريبي؟ أي يوم يناسبك؟'],
 ['Arwa','Fusha','rose','أهلاً بك، معك أروى من إيجنتي. هل ترغب في حجز عرض تجريبي؟ أي يوم يناسبك؟'],
 ['Majed','Emirati','amber','مرحبا الساع، وياك ماجد من إيجنتي. تبغي تحجز موعد للعرض التجريبي؟ أي يوم يناسبك؟'],
 ['Jake','American','prism','Hi, this is Jake from Agenty. Would you like to book a demo? What day works for you?']
]
const player=$('#sample')
const voiceFile=(name,step=0)=>'assets/voices/'+name.toLowerCase()+(step||'')+'.mp3?v=agent-tee-1'
let greetingTimer,selected=0
// Short-term energy in 192 time windows from the original MP3s, scaled to 0–35.
const recordings={
 Salim:{duration:4.8,peaks:'0018lwshejquruwk978dgc544434hrutprtqg9bikjwywxsuxrqqqomjjosjcfqsmb7799eec7321111114hulnvicssgcadksngjsvxwvrossjfelwtqpkqtnlcbmj8547dojccjghpstofekibceeqwroqyyvsnnnlkkifaa8322352113211100000000'},
 Arwa:{duration:7.52,peaks:'000000000000000000000003iuustwtspivr81221111114pyxtpf9oumsrwxywyzzywl9nwuljwwsd219jrqk920000003itsf6kqorjqqnwtbcokfisphiurqrrmnktyyraqwljussrimuwwk400001014lvrnsrqqttrrrrpqm8atpoob211000000000'},
 Majed:{duration:5.92,peaks:'alrvskggkqmpwuib9bouvurlgb779ensuwxyuk9aiqtuutnglqhhnssqmghmojhputqj87gjgb73111115lvriikowxob8oulgjhgrxrmpuwyytnlqslgkpommloqlhcilc46joielnosqieijgc7211129pxzyyzzzyuuvxuvxyvlb8ccgf724211100000'},
 Jake:{duration:4.32,peaks:'37juyzxvrkddmoieeeiljfb635dnxxvqg95657bjikhjknqpgaacghgc636a9fhfdb94211111111111211128kqpjkuxrsyyunb55eokgerwpb6bojfddnstttusrokgda7421112225eqtm834jwxxwqnostoc57a9876ahhfghffb8632212221000000'}
}
const transport=AgentyVoice.mount($('.ag-player'),player,{
 useIds:true,
 onPlaying:playing=>document.querySelectorAll('#choices ag-orb').forEach((orb,i)=>orb.toggleAttribute('active',i===selected&&playing))
})
function selectVoice(i){
 selected=i
 const [name,dialect,art]=voices[i]
 $('#choices').querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
 $('.ai-call ag-orb').setAttribute('tone',art)
 $('.transcript').querySelectorAll('p').forEach((p,j)=>p.id=i===j?'spoken':'')
 $('#dialect').textContent=dialect+(i===3?' English':' Arabic')
 transport.load(recordings[name],voiceFile(name))
}
voices.forEach(([name,dialect,art,script],i)=>{
 // Stack the transcripts so a change of language never moves the controls.
 const p=document.createElement('p')
 p.lang=i===3?'en':'ar'
 p.dir=i===3?'ltr':'rtl'
 p.textContent=script
 $('.transcript').append(p)
 const b=document.createElement('button')
 b.innerHTML='<ag-orb tone="'+art+'" aria-hidden="true"></ag-orb><span><strong>'+name+'</strong><small>'+dialect+'</small></span>'
 b.onclick=()=>{
  if(i===selected)return transport.toggle()
  selectVoice(i)
  transport.cue(800)
 }
 b.querySelector('ag-orb').media=player
 $('#choices').append(b)
})
$('.ai-call').onpointerenter=()=>$('.ai-call ag-orb').setAttribute('active','')
$('.ai-call').onpointerleave=()=>$('.ai-call ag-orb').removeAttribute('active')
function cancelSample(){transport.cancel()}
video.onplay=cancelSample
selectVoice(0)
const channels=[
 ['When’s my appointment?','Tuesday at 10:30 AM, West Bay branch.'],
 ['Can I switch to the afternoon?','Would 2:00 or 3:30 PM work?'],
 ['Any rooms for six?','Room A seats six. Which day?']
]
const tabs=document.querySelectorAll('#channels-list button')
tabs.forEach((b,i)=>b.onclick=()=>{
 tabs.forEach(tab=>tab.setAttribute('aria-pressed',tab===b))
 $('.chat-name').replaceChildren(b.querySelector('svg').cloneNode(true),document.createTextNode(b.textContent),$('#channel-title'))
 $('#channel-title').textContent='Example'
 $('#ask').textContent=channels[i][0]
 $('#reply').textContent=channels[i][1]
})
tabs[0].click()

// Local, turn-based booking preview. Only the browser's speech service receives microphone input.
const voiceAudio=$('#prompt'),mic=$('#mic'),statusLine=$('#mic-state')
$('#call-avatar').media=voiceAudio
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
let turn,recognizer,day,slot,english,calendar,callVoice
const wording=[
 ['زين، تفضّل الساعة عشر الصبح، أو الساعة ثنتين الظهر؟','يعطيك العافية، هذي تجربة بس، ما حجزنا موعد فعلي.'],
 ['هل يناسبك الموعد في العاشرة صباحاً أم الثانية ظهراً؟','شكراً لك. هذه تجربة فقط، ولم يتم حجز موعد فعلي.'],
 ['تمام، يناسبك الساعة عشر الصبح، ولا ثنتين الظهر؟','مشكور، هذي تجربة بس، ما حجزنا موعد فعلي.'],
 ['Would ten in the morning or two in the afternoon work better?','Thank you. This was a preview, so no appointment was booked.']
]
const avatar=$('#call-avatar'), replay=$('#replay'), language=$('#language')
const tr=(en,ar)=>english?en:ar
const label=(button,text)=>{
 button.title=text
 button.setAttribute('aria-label',text)
}
function status(state,message){
 inquiry.dataset.state=state
 statusLine.textContent=message
 avatar.toggleAttribute('active',state==='speaking')
 const playing=state==='speaking'
 label(replay,playing?tr('Pause voice','إيقاف مؤقت'):tr('Play voice','تشغيل الصوت'))
 replay.querySelector('svg').innerHTML=playing?'<path stroke-width="4" d="M8 5v14M16 5v14"/>':'<use href="#play"/>'
}
function endMic(){
 const old=recognizer
 recognizer=null
 if(old)old.abort()
 mic.setAttribute('aria-pressed','false')
 $('#mic span').textContent=tr('Speak','تحدث')
}
function beginCall(){
 cancelSample()
 callVoice=3 // Start each call in English. The language switch recalls the selected Arabic voice.
 calendar=[1,2].map(offset=>{
  const date=new Date(Date.now()+offset*86400000)
  const format=(locale,opts)=>new Intl.DateTimeFormat(locale,{...opts,timeZone:'Asia/Qatar'}).format(date)
  const short={weekday:'short',month:'short',day:'numeric'}
  return {date:format('en-GB',short),shortDate:format('en-GB',{month:'short',day:'numeric'}),arabicDate:format('ar-QA',short),en:format('en',{weekday:'long'}),ar:format('ar-QA',{weekday:'long'})}
 })
 inquiry.showModal()
 renderTurn(0)
}
language.onclick=()=>{
 callVoice=english?(selected===3?0:selected):3
 renderTurn(turn)
}
function renderTurn(n){
 clearTimeout(greetingTimer)
 turn=n
 if(!turn)day=null
 if(turn<2)slot=null
 english=callVoice===3
 endMic()
 voiceAudio.pause()
 const [name,dialect,art,greeting]=voices[callVoice]
 inquiry.lang=english?'en':'ar'
 inquiry.dir=english?'ltr':'rtl'
 $('#call-label').textContent=tr('Booking preview','تجربة الحجز')
 language.lang=english?'ar':'en'
 language.textContent=tr('العربية','English')
 label($('.call-top .close'),tr('Close preview','إغلاق التجربة'))
 label($('#hang'),tr('End call','إنهاء المكالمة'))
 const complete=n===2
 inquiry.classList.toggle('preview-complete',complete)
 $('#title').textContent=complete
  ?tr('Sample booking confirmed','تم تأكيد الحجز التجريبي')
  :tr(name+' · '+dialect+' English',['سالم · قطري','أروى · فصحى','ماجد · إماراتي'][callVoice])
 avatar.setAttribute('tone',art)
 const message=$('#talk')
 message.textContent=n===0?greeting:wording[callVoice][n-1]
 const list=$('#answers')
 list.replaceChildren()
 const date=i=>english?calendar[i].date:calendar[i].arabicDate
 const times=tr(['10:00 AM','2:00 PM'],['١٠:٠٠ صباحاً','٢:٠٠ ظهراً'])
 const zone=tr('Doha time','بتوقيت الدوحة')
 const add=(tag,parent,text,cls='')=>{
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  parent.append(el)
  return el
 }
 if(n===1){
  const meta=add('div',list,date(day),'call-meta')
  add('button',meta,tr('Change day','تغيير اليوم'),'edit').onclick=()=>renderTurn(0)
 }
 if(n<2){
  const days=tr(['Tomorrow',calendar[1].en],callVoice===1?['غداً','بعد غد']:['بكرة','بعد بكرة'])
  for(const i of [0,1]){
   const button=add('button',list,'')
   add('b',button,n?times[i]:days[i])
   add('small',button,n?zone:english?calendar[i].shortDate:date(i))
   button.onclick=()=>choose(i)
  }
 }else{
  const summary=add('div',list,date(day),'summary')
  add('b',summary,times[slot]+' · '+zone)
  add('button',list,tr('Change time','تغيير الوقت'),'retry').onclick=()=>renderTurn(1)
  add('button',list,tr('Start over','من البداية'),'retry').onclick=()=>renderTurn(0)
 }
 $('#done').hidden=n!==2
 $('#done').textContent=tr('Done','تم')
 $('#hang').hidden=n===2
 mic.hidden=n===2||!Recognition
 const focusTarget=complete?$('#title'):message
 focusTarget.focus({preventScroll:true})
 inquiry.scrollTop=0
 voiceAudio.src=voiceFile(name,n)
 if(n===0){
  status('connecting',tr('Connecting…','جارٍ الاتصال…'))
  greetingTimer=setTimeout(speak,1600)
 }else speak()
}
function choose(i){
 if(turn===0)day=i
 else if(turn===1)slot=i
 else return
 renderTurn(turn+1)
}
function speak(){
 clearTimeout(greetingTimer)
 if(!inquiry.open)return
 endMic()
 status('speaking',tr('Speaking…','يتحدث الآن…'))
 voiceAudio.play().catch(e=>{
  if(inquiry.open&&e.name==='NotAllowedError')status('idle',tr('Press play to hear the greeting.','اضغط على زر التشغيل لسماع الترحيب.'))
  else if(inquiry.open&&e.name!=='AbortError')status('idle',tr('Audio unavailable. Read the message below.','الصوت غير متاح. اقرأ الرسالة أدناه.'))
 })
}
replay.onclick=()=>{
 if(!voiceAudio.paused){
  voiceAudio.pause()
  status('paused',tr('Paused','متوقف مؤقتاً'))
 }else{
  if(voiceAudio.ended||inquiry.dataset.state!=='paused')voiceAudio.currentTime=0
  speak()
 }
}
voiceAudio.onended=()=>{
 if(!inquiry.open||recognizer)return
 status('idle',turn===2?tr('Preview complete','انتهت التجربة'):mic.hidden?tr('Choose a reply','اختر إجابة'):tr('Tap a reply or press Speak','اختر إجابة أو اضغط على «تحدث»'))
}
function interpret(raw){
 const text=raw.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064B-\u065F]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
 const matches=turn===0?
 [/tomorrow|بكر|باجر|غد|first|الاول/,/day after|بعد (?:بكر|باجر|غد)|second|الثاني|تاني/]:
 [/\b(10|ten|morning|first)\b|عشر|عاشر|صباح|الصبح|الاول/,/\b(2|14|two|afternoon|second)\b|ثنتين|اتنين|تنتين|اثنين|الثانية|ثانيتين|ظهر/]
 if(turn===0){
  const index=calendar.findIndex(d=>text.includes(d.en.toLowerCase())||text.includes(d.ar.replace(/[أإآ]/g,'ا')))
  if(index>=0)return index
 }
 if(matches[1].test(text))return 1
 return matches[0].test(text)?0:-1
}
mic.onclick=()=>{
 if(recognizer){
  endMic()
  status('idle',tr('Microphone off','الميكروفون مغلق'))
  return
 }
 if(!Recognition||turn===2)return
 clearTimeout(greetingTimer)
 voiceAudio.pause()
 const unavailable=tr('Microphone unavailable. Tap a reply.','الميكروفون غير متاح. اختر إجابة.')
 const retry=tr('No speech detected. Try again or tap a reply.','لم نسمعك. حاول مرة أخرى أو اختر إجابة.')
 let rec
 try{rec=recognizer=new Recognition()}catch{status('error',unavailable);return}
 rec.lang=['ar-QA','ar-SA','ar-AE','en-US'][callVoice]
 const fail=message=>{if(rec===recognizer){endMic();status('error',message)}}
 rec.onresult=e=>{
  if(rec!==recognizer)return
  const i=interpret(e.results[0][0].transcript)
  if(i<0)fail(tr('Please say one of the two options.','اذكر أحد الخيارين.'))
  else choose(i)
 }
 rec.onerror=e=>fail(e.error==='no-speech'?retry:unavailable)
 rec.onend=()=>fail(retry)
 rec.onstart=()=>{
  if(rec===recognizer)status('listening',tr('Listening…','أستمع إليك…'))
 }
 status('starting',tr('Starting microphone…','جارٍ تشغيل الميكروفون…'))
 mic.setAttribute('aria-pressed','true')
 $('#mic span').textContent=tr('Stop listening','إيقاف الاستماع')
 try{rec.start()}catch{fail(unavailable)}
}
$('#done').onclick=$('#hang').onclick=()=>inquiry.close()
inquiry.onclose=()=>{clearTimeout(greetingTimer);voiceAudio.pause();endMic();avatar.removeAttribute('active')}
