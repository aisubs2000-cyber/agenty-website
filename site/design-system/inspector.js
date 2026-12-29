// The index carries paths and types only. Values come from the loaded stylesheet.
;(()=>{
  const filter=$('#token-filter'), search=$('#token-search'), rows=$('#token-rows')
  const prev=$('#token-prev'), next=$('#token-next'), back=$('#token-back')
  const size=7
  let page=0
  const items=window.AgentyTokenIndex.map(([key,type,alias])=>{
    const path=key.replaceAll('.','-'), css='var(--ag-'+path+')'
    const resolved=value(path)
    return {key,type,alias,css,resolved,index:[key,type,css,alias,resolved].join(' ').toLowerCase()}
  })
  const titles={semantic:'Semantic roles',color:'Colors',font:'Font families',type:'Type scale','font-size':'Font sizes',weight:'Font weights',tracking:'Letter spacing',leading:'Line height',space:'Spacing',size:'Sizes',radius:'Radii',shadow:'Shadows',border:'Borders',icon:'Icons',motion:'Motion',layout:'Layout',breakpoint:'Breakpoints',container:'Container queries',logo:'Logos',gradient:'Gradients',background:'Artwork and backgrounds',orb:'Orb palettes',surface:'Card surfaces',field:'Form fields',table:'Tables',deck:'Card groups',component:'All components'}
  function options(label,entries){
    const group=document.createElement('optgroup')
    group.label=label
    for(const [id,name] of entries)group.append(new Option(name,id))
    filter.append(group)
  }
  options('Token groups',Object.entries(titles))
  options('Components',AgentyUI.ids.map((id,i)=>['component.'+id,components[i][0]]))
  // Start with shared roles. A component filter keeps its own roles in source order.
  items.sort((a,b)=>Number(b.key.startsWith('semantic.'))-Number(a.key.startsWith('semantic.')))
  function row({key,type,alias,css,resolved}){
    const button=document.createElement('button')
    button.type='button'
    button.className='token-line'
    button.title='Copy '+css
    button.setAttribute('aria-label','Copy '+css+' · '+resolved)
    const label=document.createElement('code'), source=document.createElement('span'), result=document.createElement('span')
    label.textContent=key
    source.textContent=alias||'—'
    result.className='token-result'
    if(['color','gradient','asset'].includes(type)){
      const chip=document.createElement('span')
      chip.style.background=css
      result.append(chip)
    }
    const text=document.createElement('code')
    text.textContent=type==='asset'?resolved.split('/').at(-1).slice(0,-2):resolved
    result.append(text)
    button.append(label,source,result)
    button.insertAdjacentHTML('beforeend',icon('copy'))
    button.onclick=()=>copy(css)
    return button
  }
  function draw(){
    const q=search.value.trim().toLowerCase().split(/\s+/), prefix=filter.value
    const matches=items.filter(t=>(!prefix||t.key.startsWith(prefix+'.')) && q.every(w=>t.index.includes(w)))
    const start=page*size
    rows.replaceChildren(...matches.slice(start,start+size).map(row))
    if(!matches.length){
      const empty=document.createElement('p')
      empty.textContent='No matching tokens. Try another name or group.'
      rows.append(empty)
    }
    $('#token-count').textContent=matches.length?(start+1)+'–'+Math.min(start+size,matches.length)+' of '+matches.length+' tokens':'0 tokens'
    prev.disabled=!page
    next.disabled=start+size>=matches.length
    const i=AgentyUI.ids.indexOf(prefix.split('.')[1])
    back.hidden=i<0
    if(i>=0){
      back.href='#component-'+i
      back.textContent='View '+components[i][0].toLowerCase()
    }
  }
  function reset(){page=0;draw()}
  search.oninput=filter.onchange=reset
  prev.onclick=()=>{page--;draw()}
  next.onclick=()=>{page++;draw()}
  document.querySelectorAll('a[href="#tokens"]').forEach(link=>link.addEventListener('click',()=>{
    search.value=''
    filter.value=link.dataset.for?'component.'+link.dataset.for:''
    reset()
  }))
  draw()
})()
