(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const root = document.documentElement;
  const bar = $('#bar'), nav = $('#nav'), toggle = $('#toggle'), language = $('#language');
  const workflow = $('#workflow'), strip = $('.steps'), steps = all('.steps article');
  const form = $('#callback'), modal = $('#project'), result = $('#result');
  $('#year').textContent=new Date().getFullYear();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 620px)');
  const menuMode = matchMedia('(max-width: 840px)');
  const localized = all('[data-ar]');
  localized.forEach(el => el.dataset.en = el.textContent);

  const home=$('#home'),stage=$('#stage'),panels=all('.chapter'),models=all('.model');
  const hint=$('.scroll'),track=$('.workflow-inner'),loader=$('#loader');
  const clamp=x=>Math.max(0,Math.min(x,1)), ease=x=>clamp(x)**2*(3-2*clamp(x));
  const choose=(en,arabic)=>ar?arabic:en;
  const rectTop=el=>el.getBoundingClientRect().top+window.scrollY;
  const goTo=top=>window.scrollTo({top,behavior:reduced.matches?'auto':'smooth'});
  const etch=$('.etch'),titles=all('.fusion .word'),fusions=all('.fusion');
  const lastScene=panels.length-1, stepsOfScroll=lastScene+.25;
  const slots=[],shown=new Set();
  let ar=false,previousFocus,art=null,animated=false,frame=0,ready=false,staticOnly=false;
  let length=1,homeEnd=0,stageHeight=0,demoLength=0,offset=0,range=0,barHeight=0;
  let target=0,anchor=0,position=0,progress=0,travel=0;
  let last=0,time=0,x=0,y=0,moveX=0,moveY=0,inView=true,initialized=false;
  let masks=[],aspect=1,metricsKey='',side=0,prevPaint=-1,prevCards=-1;
  let head=0,body=0;
  // Three equal dampers in series. The exact time step preserves velocity on
  // reversals and produces the same glide at 60, 90 or 120 Hz.
  function glide(dt){
    const q=dt*(7.28+Math.min(9,Math.max(0,Math.abs(position-target)-1)*6));
    const k=Math.exp(-q),a=head-target,b=body-target,c=position-target;
    head=target+a*k;
    body=target+(b+q*a)*k;
    position=target+(c+q*b+.5*q*q*a)*k;
    if(Math.abs(position-target)+Math.abs(head-target)+Math.abs(body-target)<.00002)
      position=body=head=target;
  }
  function zoom(d){return 1+.039*ease((d+.31)/.64)}
  function releaseType(){
    masks.forEach(m=>m?.texture.dispose());masks=[];metricsKey='';
    fusions.forEach(el=>el.classList.remove('lit'));
  }
  function free(slot){
    if(slot.owner<0)return;
    models[slot.owner].classList.remove('live');
    fusions[slot.owner].classList.remove('lit');
    slot.owner=-1;
  }
  function dropArt(){
    slots.forEach(slot=>{free(slot);slot.canvas.remove();slot.renderer.dispose?.()});
    slots.length=0;
    releaseType();
    art=null;staticOnly=true;prevPaint=-1;
  }
  function sizeArt(){
    if(!art)return;
    side=models[0].offsetWidth;
    const types=titles.map(el=>{const c=getComputedStyle(el);return {size:parseFloat(c.fontSize),family:c.fontFamily,weight:c.fontWeight,spacing:parseFloat(c.letterSpacing)||0}});
    const key=[side,ar,...types.flatMap(t=>[t.size,t.family,t.weight,t.spacing]),window.devicePixelRatio].join('-');
    if(key===metricsKey)return;
    releaseType();
    masks=titles.map((el,i)=>AgentyArt.wordTexture(document.createElement('canvas'),
      ar?el.textContent:el.textContent.toUpperCase(),ar,types[i],side));
    if(masks.some(m=>!m))throw Error('Title texture unavailable');
    metricsKey=key;
    // Bound the pixel count for each surface, even on a 3x phone or a 4K screen.
    aspect=Math.max(1,...masks.map(t=>t.width*1.065/2.76));
    const budget=innerWidth<760?1050000:1880000;
    const pixels=side*Math.min(2.5,Math.max(1.75,window.devicePixelRatio||1));
    const h=Math.max(1,Math.floor(Math.min(Math.sqrt(budget/aspect),3160/aspect,pixels)));
    const w=Math.ceil(h*aspect);
    for(const slot of slots){
      slot.canvas.style.setProperty('--frame',(aspect*100)+'%');
      if(slot.canvas.width!==w||slot.canvas.height!==h)slot.renderer.setSize(w,h,false);
    }
    prevPaint=-1;
  }
  // Both adjacent scenes have live glass from the first to the last visible
  // frame. A surface is only recycled once its previous panel has disappeared.
  function prepare(){
    if(!animated||art||staticOnly||!window.THREE||!window.AgentyArt)return;
    try{
      const opts={alpha:true,premultipliedAlpha:true,antialias:true};
      let failed=false;
      for(let i=0;i<2;i++){
        const canvas=document.createElement('canvas');
        const context=canvas.getContext('webgl2',opts);
        if(!context){dropArt();return}
        const renderer=new THREE.WebGLRenderer({...opts,canvas,context});
        renderer.setClearColor(0x000000,0);
        renderer.debug.onShaderError=()=>{failed=true};
        slots.push({canvas,renderer,owner:-1});
        canvas.addEventListener('webglcontextlost',e=>{
          e.preventDefault();
          if(slots.some(s=>s.canvas===canvas)){dropArt();renderNeeded()}
        });
        canvas.addEventListener('webglcontextrestored',()=>{
          if(!art){staticOnly=false;prepare();renderNeeded()}
        });
      }
      art=AgentyArt.createStage();
      sizeArt();
      for(let i=0;i<models.length;i++){
        art.setTitle(masks[i],aspect);art.update(i,0);
        slots[i%2].renderer.render(art.scene,art.camera);
      }
      if(failed)dropArt();
    }catch(error){dropArt();console.warn('Using the offline glass renders.',error)}
  }
  function draw(index,d){
    if(!art)return;
    const slot=slots[index%2];
    try{
      const fresh=slot.owner!==index;
      if(fresh){
        free(slot);
        if(slot.canvas.parentElement!==models[index])models[index].append(slot.canvas);
        slot.owner=index;
      }
      art.setTitle(masks[index],aspect,zoom(d));
      art.update(index,time,d,x,y);
      slot.renderer.render(art.scene,art.camera);
      if(fresh||!fusions[index].classList.contains('lit')){
        models[index].classList.add('live');
        fusions[index].classList.add('lit');
      }
      if(index===3){
        const map=art.scene.children[3];
        etch.style.transform='translate(-50%,-50%) translateY('+(-map.position.y/2.76*side)+'px) rotate('+(-map.rotation.z)+'rad)';
      }
    }catch{dropArt()}
  }
  function read(){
    const scroll=window.scrollY;
    inView=scroll<homeEnd;
    hint.hidden=scroll>=homeEnd-Math.min(barHeight,stageHeight*.1);
    // Let the animated background meet the top edge throughout the intro.
    bar.classList.toggle('frost',animated?scroll>length+stageHeight*.12:scroll>20);
    // The first downward swipe should move the opener straight away. The
    // first interval rejoins the rest with the same slope at the first example.
    const linear=animated?clamp(scroll/length)*stepsOfScroll:0;
    const raw=linear<1?linear+1.85*linear*(1-linear)**2:linear;
    // Let the word lean with the wheel, then carry it smoothly through the
    // centre. A small deadband prevents alternating slides near a boundary.
    if(Math.abs(raw-anchor)>.535)anchor=Math.min(lastScene,Math.round(raw));
    target=anchor+(raw-anchor)*.32;
    // Keep a short lead-in and lead-out to bring the end cards forward
    // as the section arrives, then settle them back as it departs.
    progress=demoLength>1?Math.max(-.2,Math.min(1.2,(scroll-offset)/demoLength)):0;
    renderNeeded();
  }
  // Advance one chapter, without changing or intercepting native scrolling.
  hint.addEventListener('click',()=>{
    if(animated&&anchor<lastScene){
      goTo(length*(anchor+1)/stepsOfScroll);
      return;
    }
    if(!animated){
      const next=panels.find(panel=>rectTop(panel)>window.scrollY+barHeight+24);
      if(next){goTo(Math.max(0,rectTop(next)-barHeight));return;}
    }
    workflow.setAttribute('tabindex','-1');
    workflow.focus({preventScroll:true});
    goTo(rectTop(workflow)-(demoLength>1?0:barHeight));
  });
  function layout(){
    if(narrow.matches&&language.parentElement!==nav)nav.append(language);
    else if(!narrow.matches&&language.parentElement!==$('.actions'))$('.actions').prepend(language);
    if(!menuMode.matches)menu(false);
    const before=animated;
    animated=!reduced.matches&&window.innerHeight>=430;
    root.classList.toggle('motion',animated);
    if(!animated){
      slots.forEach(slot=>{free(slot);slot.canvas.remove()});
      panels.forEach(el=>{el.removeAttribute('style');el.classList.remove('onstage')});
      shown.clear();
    }
    homeEnd=home.offsetHeight;stageHeight=stage.offsetHeight;
    length=Math.max(1,homeEnd-stageHeight);
    barHeight=bar.offsetHeight;
    offset=rectTop(workflow);demoLength=workflow.offsetHeight-track.offsetHeight;
    range=Math.max(0,strip.offsetWidth-track.clientWidth);
    prevPaint=prevCards=-1;read();
    if(!initialized||before!==animated){
      position=head=body=target;travel=progress;initialized=true;
    }
    if(ready&&animated){
      try{if(art)sizeArt();else prepare()}catch{dropArt()}
    }
  }
  function pose(el,i,d){
    const distance=clamp(Math.abs(d));
    const t=.12*distance+.88*ease(distance);
    const sign=d<0?-1:1,enter=d<0;
    const fade=1-ease((Math.abs(d)-.172)/.656);
    if(fade<.00015){
      if(shown.delete(i)){
        el.style.visibility='hidden';el.style.opacity='0';el.classList.remove('onstage');
        if(i>0&&art&&slots[(i-1)%2].owner===i-1)free(slots[(i-1)%2]);
      }
      return;
    }
    if(!shown.has(i)){
      shown.add(i);el.style.visibility='visible';el.classList.add('onstage');
    }
    // The title, refracted object and caption travel as one composition.
    // Positive distance past a chapter moves it up. The next one rises
    // from below, so reversing the scroll retraces the same path.
    const shift=-sign*(enter?63:56)*t;
    const z=(enter?-215:142)*t;
    const roll=sign*(ar?-1:1)*1.65*t;
    el.style.opacity=fade.toFixed(5);
    el.style.transform='translate3d(0,'+shift+'%,'+z+'px) rotateX('+(-4.6*t)+'deg) rotateZ('+roll+'deg)';
    if(i>0)el.style.setProperty('--zoom',zoom(d));
  }
  function renderCards(){
    const pinned=demoLength>1;
    const p=clamp(travel);
    const lastCard=steps.length-1;
    const linear=p*lastCard;
    // Slow continuously near each card's center, in either direction.
    // The same position drives movement and depth, even on a quick reversal.
    const center=linear-.115*Math.sin(2*Math.PI*linear);
    // With three cards in view, center each interior card and clamp the ends.
    // Each resting position keeps the neighboring examples fully readable.
    const fraction=window.innerWidth>=1080?clamp((center-1)/(lastCard-2)):center/lastCard;
    const page=casePage(linear);
    previousCase.disabled=page===0;
    nextCase.disabled=page===lastCard-2*caseInset();
    const entrance=1-ease(Math.abs(travel-p)/.2);
    const shift=(ar?1:-1)*fraction*range;
    strip.style.transform=pinned?'translate3d('+shift+'px,0,0)':'none';
    steps.forEach((card,i)=>{
      const focus=pinned?entrance*(1-ease(Math.abs(i-center))):0;
      card.style.setProperty('--focus',focus.toFixed(5));
    });
    prevCards=travel;
  }
  function renderNeeded(){if(!frame&&!document.hidden)frame=requestAnimationFrame(render)}
  function render(now){
    frame=0;
    const dt=last?Math.max(0,Math.min(1/24,(now-last)*.001)):1/60;
    last=now;
    glide(dt);
    travel+=(progress-travel)*(1-Math.exp(-dt*10));
    if(Math.abs(progress-travel)<.00002)travel=progress;
    const pointerBlend=1-Math.exp(-dt*5.4);
    x+=(moveX-x)*pointerBlend;y+=(moveY-y)*pointerBlend;
    let live=false;
    if(animated&&inView){
      const moved=position!==prevPaint;
      if(moved){
        panels.forEach((el,i)=>pose(el,i,position-i));
        prevPaint=position;
      }
      if(!modal.open)time+=dt;
      if(art&&(!modal.open||moved)){
        for(const i of shown)if(i>0){draw(i-1,position-i);live=true}
      }
    }
    if(travel!==prevCards)renderCards();
    if(live||position!==target||head!==target||body!==target||travel!==progress)renderNeeded();
    else last=0;
  }
  // The outer article stays level. Measure its fixed hit area so that
  // tilting the glass never changes the coordinates under the cursor.
  const cardPointer=matchMedia('(any-hover: hover) and (any-pointer: fine)');
  steps.forEach(card=>{
    function tilt(event){
      if(reduced.matches||!cardPointer.matches||event.pointerType==='touch')return;
      const rect=card.getBoundingClientRect();
      const u=clamp((event.clientX-rect.left)/rect.width)*2-1;
      const v=clamp((event.clientY-rect.top)/rect.height)*2-1;
      card.style.setProperty('--turn',u*3.1+'deg');
      card.style.setProperty('--pitch',-v*2.7+'deg');
      card.style.setProperty('--shine-x',u*31+'%');
      card.style.setProperty('--shine-y',v*32+'%');
    }
    card.addEventListener('pointerenter',tilt,{passive:true});
    card.addEventListener('pointermove',tilt,{passive:true});
  });
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    moveX=e.clientX/innerWidth*2-1;moveY=1-e.clientY/innerHeight*2;
  },{passive:true});
  document.addEventListener('pointerleave',()=>{moveX=moveY=0});
  function menu(open){
    document.body.classList.toggle('menu',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?choose('Close menu','إغلاق القائمة'):choose('Menu','القائمة'));
  }
  toggle.onclick=()=>{
    const opening=!document.body.classList.contains('menu');
    menu(opening);
    if(opening)nav.querySelector('a').focus({preventScroll:true});
  };
  bar.addEventListener('focusout',e=>{
    if(e.relatedTarget&&!bar.contains(e.relatedTarget))menu(false);
  });
  document.addEventListener('click',event=>{
    if(!bar.contains(event.target)) menu(false);
  });
  // Keep keyboard focus on the same card as the magnification, even
  // when the next link starts outside the pinned viewport.
  const cardTop=i=>offset+demoLength*i/Math.max(1,steps.length-1);
  const previousCase=$('#prev-case'),nextCase=$('#next-case');
  const caseInset=()=>innerWidth>=1080?1:0;
  const casePage=linear=>Math.max(0,Math.min(steps.length-1-2*caseInset(),Math.round(linear)-caseInset()));
  function advanceCase(direction){
    const page=casePage(progress*(steps.length-1));
    const next=casePage(page+direction+caseInset());
    if(page===next)return;
    const last=steps.length-1;
    const index=next===0?0:next===last-2*caseInset()?last:next+caseInset();
    goTo(cardTop(index));
  }
  previousCase.onclick=()=>advanceCase(-1);
  nextCase.onclick=()=>advanceCase(1);
  $('.case-controls').hidden=false;

  // Play once when a preview enters view. A deliberate revisit can replay it.
  function playPreview(card){
    if(reduced.matches||card.classList.contains('playing'))return;
    card.classList.add('playing');
    setTimeout(()=>card.classList.remove('playing'),3400);
  }
  const previews=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.intersectionRatio>=.6)playPreview(entry.target)});
  },{threshold:.6});
  let startTouch;
  strip.addEventListener('touchstart',e=>{startTouch=e.touches[0]},{passive:true});
  strip.addEventListener('touchend',e=>{
    if(!startTouch||demoLength<=1||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-startTouch.clientX;
    const dy=e.changedTouches[0].clientY-startTouch.clientY;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*2)advanceCase(Math.sign(dx)*(ar?1:-1));
    startTouch=null;
  },{passive:true});
  steps.forEach((card,i)=>{
    previews.observe(card);
    card.addEventListener('pointerenter',()=>playPreview(card));
    card.addEventListener('focusin',()=>playPreview(card));
    card.querySelector('a').addEventListener('focus',event=>{
      if(demoLength>1&&event.target.matches(':focus-visible')){
        goTo(cardTop(i));
      }
    });
  });
  const services=$('#services'),offers=all('.services details');
  function showOffer(offer){
    for(const item of offers)item.open=item===offer;
  }
  const linkedOffer=offers.find(item=>'#'+item.id===window.location?.hash);
  if(linkedOffer)showOffer(linkedOffer);
  all('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
    const target=$(link.getAttribute('href'));
    if(!target||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();menu(false);
    if(offers.includes(target)){
      showOffer(target);
      target.querySelector('summary').focus({preventScroll:true});
      // Keep the section title in view whenever the expanded answer fits.
      const top=rectTop(target);
      const latest=top-barHeight-16;
      const earliest=top+target.offsetHeight+24-innerHeight;
      goTo(Math.min(latest,Math.max(rectTop(services)-barHeight,earliest)));
      return;
    }
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    const cardIndex=steps.indexOf(target);
    if(cardIndex>=0&&demoLength>1)goTo(cardTop(cardIndex));
    else if(target===workflow&&demoLength>1)goTo(rectTop(target));
    else goTo(Math.max(0,rectTop(target)-bar.offsetHeight));
  }));
  document.addEventListener('keydown',e=>{
    if(modal.open)return;
    if(e.key==='Escape'&&document.body.classList.contains('menu')){menu(false);toggle.focus();return}
  });
  const description=$('meta[name=description]'), englishDescription=description.content;
  language.onclick=()=>{
    ar=!ar;
    root.lang=choose('en','ar');root.dir=choose('ltr','rtl');
    localized.forEach(el=>el.textContent=el.dataset[root.lang]);
    language.textContent=choose('العربية','English');
    language.lang=choose('ar','en');language.dir=choose('rtl','ltr');
    document.title=choose('Agenty — What happens when your business meets AI?','أجينتي — ماذا يضيف الذكاء الاصطناعي إلى أعمالك؟');
    description.content=choose(englishDescription,'نساعد الشركات في قطر على استخدام الذكاء الاصطناعي في أعمالها اليومية. نطوّر وكلاء أذكياء ونربط الأنظمة وندرّب فرق العمل.');
    $('#close').setAttribute('aria-label',choose('Close','إغلاق'));
    nav.setAttribute('aria-label',choose('Navigation','القائمة الرئيسية'));
    menu(false);result.textContent='';
    layout();
    // A language change can request a new webfont after WebGL has drawn the headings.
    const requestedLanguage=root.lang;
    document.fonts?.ready.then(()=>{
      if(root.lang!==requestedLanguage)return;
      metricsKey='';layout();renderNeeded();
    });
  };
  const contactDetail=$('#contact-detail');
  all('[data-project]').forEach(button=>button.onclick=()=>{
    form.reset();
    contactDetail.setCustomValidity('');
    previousFocus=button;menu(false);result.textContent='';modal.showModal();
  });
  $('#close').onclick=()=>modal.close();
  modal.addEventListener('close',()=>{previousFocus?.focus({preventScroll:true});renderNeeded()});
  modal.addEventListener('click',e=>{
    const r=modal.getBoundingClientRect();
    if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close();
  });
  contactDetail.oninvalid=()=>{
    if(contactDetail.validity.valueMissing)contactDetail.setCustomValidity(choose('Enter your email or WhatsApp number.','أدخل بريدك الإلكتروني أو رقم واتساب.'));
  };
  form.oninput=e=>{e.target.setCustomValidity('');result.textContent=''};
  form.onsubmit=e=>{
    e.preventDefault();
    const raw=contactDetail.value.trim();
    const value=raw.includes('@')?raw:raw.replace(/[٠-٩۰-۹]/g,digit=>String(digit.charCodeAt(0)%16));
    const email=/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value);
    const phone=value.replace(/[\s().-]/g,'');
    if(!email&&!/^\+?\d{7,15}$/.test(phone)){
      contactDetail.setCustomValidity(choose('Enter a valid email address or WhatsApp number.','تأكّد من كتابة البريد الإلكتروني أو رقم واتساب بشكل صحيح.'));
      contactDetail.reportValidity();
      return;
    }
    const inbox=form.dataset.inbox;
    if(inbox.endsWith('.example')){
      result.textContent=choose('Preview only. Your details haven’t been sent.','هذا نموذج تجريبي. لم نرسل بياناتك.');
      return;
    }
    const service=previousFocus?.closest('details')?.querySelector('summary span')?.textContent;
    const subject=[choose('Agenty contact request','طلب تواصل مع أجينتي'),service].filter(Boolean).join(' — ');
    const message=choose('Please contact me via '+(email?'email':'WhatsApp')+' at ',email?'يرجى التواصل معي عبر البريد الإلكتروني ':'يرجى التواصل معي على واتساب عبر الرقم ')+value;
    result.textContent=choose('Send the draft in your email app to complete your request.','لإتمام طلبك، أرسل الرسالة من تطبيق البريد الإلكتروني.');
    location.href='mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);
  };

  // Open at the headline even after refreshing halfway through a slide.
  // Leave explicit section links to native fragment navigation.
  if(!window.location?.hash && window.history && 'scrollRestoration' in window.history){
    window.history.scrollRestoration='manual';
    if(window.scrollY)window.scrollTo({top:0,behavior:'instant'});
  }
  addEventListener('resize',layout,{passive:true});
  addEventListener('scroll',read,{passive:true});
  document.addEventListener('visibilitychange',()=>{last=0;renderNeeded()});
  reduced.addEventListener('change',layout);
  all('details').forEach(d=>d.addEventListener('toggle',layout));
  if('ResizeObserver' in window)new ResizeObserver(layout).observe(services);
  layout();
  function start(){
    if(ready)return;
    ready=true;layout();renderNeeded();
    if(location.hash==="#workflow"&&demoLength>1)window.scrollTo({top:offset,behavior:"instant"});
    const linkedCard=steps.findIndex(card=>'#'+card.id===window.location?.hash);
    if(linkedCard>=0&&demoLength>1)window.scrollTo({top:cardTop(linkedCard),behavior:'instant'});
    requestAnimationFrame(()=>loader.classList.add('ready'));
  }
  const assets=[document.fonts?.ready,...all('img').map(img=>img.decode?.())];
  const timeout=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  Promise.all([Promise.race([Promise.allSettled(assets),timeout(2200)]),timeout(reduced.matches?0:450)]).then(start);
})();
