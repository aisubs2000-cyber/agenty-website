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
 ['Salim','Qatari','signal','يا هلا فيك، معاك سالم من أجنتي. تبي تحجز موعد للعرض التجريبي؟ أي يوم يناسبك؟'],
 ['Arwa','Fusha','rose','أهلاً بك، معك أروى من أجنتي. هل ترغب في حجز عرض تجريبي؟ أي يوم يناسبك؟'],
 ['Majed','Emirati','amber','مرحبا الساع، وياك ماجد من أجنتي. تبغي تحجز موعد للعرض التجريبي؟ أي يوم يناسبك؟'],
 ['Jake','American','prism','Hi, this is Jake from Agenty. Would you like to book a demo? What day works for you?']
]
const player=$('#sample'),toggle=$('#audio-toggle'),seek=$('#seek'),speed=$('#rate')
const bars=Array.from({length:84},(_,i)=>{
 const bar=document.createElement('b')
 bar.style.height=(5+31*Math.abs(Math.sin(i*.75)*Math.sin(i*.17)))+'px'
 $('.timeline').append(bar)
 return bar
})
function progress(){
 const fraction=player.duration?player.currentTime/player.duration:0
 seek.value=1000*fraction
 bars.forEach((bar,i)=>bar.classList.toggle('past',i/bars.length<fraction))
 $('#clock').textContent='0:'+String(Math.ceil((player.duration||0)-player.currentTime)).padStart(2,'0')
}
function playSample(){player.play().catch(e=>{if(e.name!=='AbortError')toggle.textContent='Try again'})}
let selected=0
function selectVoice(i){
 selected=i
 player.pause()
 const [name,dialect,art,script]=voices[i]
 $('#choices').querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
 $('.ai-call ag-orb').setAttribute('tone',art)
 $('#spoken').textContent=script
 $('#spoken').dir=i===3?'ltr':'rtl'
 $('#spoken').lang=i===3?'en':'ar'
 $('#dialect').textContent=dialect+(i===3?' English':' Arabic')
 player.src='assets/voices/'+name.toLowerCase()+'.mp3'
 player.defaultPlaybackRate=player.playbackRate=Number(speed.value)
 progress()
}
voices.forEach(([name,dialect,art],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<ag-orb tone="'+art+'" aria-hidden="true"></ag-orb><span><strong>'+name+'</strong><small>'+dialect+'</small></span>'
 b.onclick=()=>{selectVoice(i);playSample()}
 b.querySelector('ag-orb').media=player
 $('#choices').append(b)
})
player.ontimeupdate=player.onloadedmetadata=progress
player.onplay=()=>toggle.innerHTML='<svg class="lucide lucide-pause" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg>Pause'
player.onpause=()=>toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#play"/></svg>Play voice'
for(const event of ['playing','pause','ended'])player.addEventListener(event,()=>{
 document.querySelectorAll('#choices ag-orb').forEach((orb,i)=>orb.toggleAttribute('active',i===selected&&!player.paused))
})
$('.ai-call').onpointerenter=()=>$('.ai-call ag-orb').setAttribute('active','')
$('.ai-call').onpointerleave=()=>$('.ai-call ag-orb').removeAttribute('active')
player.onended=()=>{player.currentTime=0;progress()}
toggle.onclick=()=>player.paused?playSample():player.pause()
speed.onchange=()=>player.playbackRate=Number(speed.value)
seek.oninput=()=>{if(player.duration)player.currentTime=player.duration*seek.value/1000}
video.onplay=()=>player.pause()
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
let turn,recognizer,autoListen,day,slot,english,calendar,callVoice
const wording=[
 ['زين، تفضّل الساعة عشر الصبح، أو الساعة ثنتين الظهر؟','يعطيك العافية، هذي تجربة بس، ما حجزنا موعد فعلي.'],
 ['هل يناسبك الموعد في العاشرة صباحاً أم الثانية ظهراً؟','شكراً لك. هذه تجربة فقط، ولم يتم حجز موعد فعلي.'],
 ['تمام، يناسبك الساعة عشر الصبح، ولا ثنتين الظهر؟','مشكور، هذي تجربة بس، ما حجزنا موعد فعلي.'],
 ['Would ten in the morning or two in the afternoon work better?','Thank you. This was a preview, so no appointment was booked.']
]
function stopListening(){
 const old=recognizer
 recognizer=null
 if(old)old.abort()
}
function endMic(){
 autoListen=false
 stopListening()
 mic.textContent='Use microphone'
}
function beginCall(){
 player.pause()
 callVoice=selected
 const [name,dialect,art]=voices[callVoice]
 english=callVoice===3
 calendar=[1,2].map(offset=>{
  const date=new Date(Date.now()+offset*86400000)
  const format=(locale,opts)=>new Intl.DateTimeFormat(locale,{...opts,timeZone:'Asia/Qatar'}).format(date)
  return {date:format('en-GB',{weekday:'short',month:'short',day:'numeric'}),en:format('en',{weekday:'long'}),ar:format('ar-QA',{weekday:'long'})}
 })
 day=slot=null
 endMic()
 $('#title').textContent=name+' · '+dialect
 $('#call-avatar').setAttribute('tone',art)
 inquiry.showModal()
 renderTurn(0)
}
function renderTurn(n){
 stopListening()
 turn=n
 const message=$('#talk')
 message.lang=english?'en':'ar'
 message.dir=english?'ltr':'rtl'
 message.textContent=n===0?voices[callVoice][3]:wording[callVoice][n-1]
 const list=$('#answers')
 list.replaceChildren()
 const times=['10:00 AM','2:00 PM']
 const choices=n===0?calendar.map((d,i)=>[english?['Tomorrow','Day after tomorrow'][i]:['بكرة','بعد بكرة'][i],d.date]):n===1?times.map((time,i)=>[time,english?'Doha time':['صباحاً','ظهراً'][i]]):[]
 choices.forEach(([main,sub],i)=>{
  const b=document.createElement('button')
  b.innerHTML='<b>'+main+'</b><small>'+sub+'</small>'
  b.onclick=()=>choose(i)
  list.append(b)
 })
 mic.hidden=n===2||!Recognition
 if(n===2){
  endMic()
  list.innerHTML='<div class="summary">Preview only · '+calendar[day].date+' · '+times[slot]+' Doha</div>'
  const reset=document.createElement('button')
  reset.textContent='Try again'
  reset.onclick=beginCall
  list.append(reset)
 }
 voiceAudio.src='assets/voices/'+voices[callVoice][0].toLowerCase()+(n||'')+'.mp3'
 speak()
}
function choose(i){
 if(turn===0)day=i
 else if(turn===1)slot=i
 else return
 renderTurn(turn+1)
}
function speak(){
 stopListening()
 voiceAudio.currentTime=0
 statusLine.textContent='Speaking…'
 $('#call-avatar').setAttribute('active','')
 voiceAudio.play().catch(e=>{if(e.name!=='AbortError'){statusLine.textContent='Tap the waveform to replay.';$('#call-avatar').removeAttribute('active')}})
}
voiceAudio.onended=()=>{
 $('#call-avatar').removeAttribute('active')
 if(turn===2){statusLine.textContent='Preview complete';return}
 if(autoListen)listen()
 else statusLine.textContent=Recognition?'Speak or tap a reply.':'Tap a reply.'
}
function interpret(raw){
 const text=raw.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064B-\u065F]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
 const matches=turn===0?
 [/tomorrow|بكر|باجر|غد|first|الاول/,/day after|بعد|second|الثاني/]:
 [/\b(10|ten|morning|first)\b|عشر|عاشر|صباح|الصبح|الاول/,/\b(2|14|two|afternoon|second)\b|ثنتين|اثنين|الثانية|ثانيتين|ظهر/]
 if(turn===0){
  const index=calendar.findIndex(d=>text.includes(d.en.toLowerCase())||text.includes(d.ar.replace(/[أإآ]/g,'ا')))
  if(index>=0)return index
 }
 if(matches[1].test(text))return 1
 return matches[0].test(text)?0:-1
}
function listen(){
 if(!Recognition||!inquiry.open||turn===2)return
 stopListening()
 const rec=recognizer=new Recognition()
 rec.lang=['ar-QA','ar-SA','ar-AE','en-US'][callVoice]
 rec.maxAlternatives=1
 const fail=message=>{if(rec===recognizer){endMic();statusLine.textContent=message}}
 rec.onresult=e=>{
  if(rec!==recognizer)return
  const i=interpret(e.results[0][0].transcript)
  if(i<0)fail('Please repeat one of the choices or tap it.')
  else choose(i)
 }
 rec.onerror=()=>fail('Microphone unavailable. Tap an answer to continue.')
 rec.onend=()=>fail('No answer heard. Try again or tap a choice.')
 try{rec.start();statusLine.textContent='Listening…'}catch{fail('Tap a choice to continue.')}
}
mic.onclick=()=>{
 if(autoListen){endMic();statusLine.textContent='Microphone off. Tap an answer.';return}
 autoListen=true
 mic.textContent='Mute microphone'
 voiceAudio.pause()
 $('#call-avatar').removeAttribute('active')
 listen()
}
$('#replay').onclick=speak
$('#hang').onclick=()=>inquiry.close()
inquiry.onclose=()=>{voiceAudio.pause();endMic();$('#call-avatar').removeAttribute('active')}
