const menu=document.querySelector('#menu'),links=document.querySelector('#links')
function navigation(open){
 links.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.innerHTML=open?'<svg class="lucide lucide-x" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>':'<svg class="lucide lucide-menu" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>'
}
document.addEventListener('click',event=>{
 navigation(menu.contains(event.target)&&!links.classList.contains('open'))
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){navigation(false);menu.focus()}})

const buttons = document.querySelectorAll('.switch button')
const panels = document.querySelectorAll('.sample')
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', item === button))
    panels.forEach((panel, i) => panel.hidden = i !== index)
  })
})
