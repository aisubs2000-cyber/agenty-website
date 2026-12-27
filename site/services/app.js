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

const query = document.querySelector('#query').firstChild
const business = document.querySelector('mark')
const answer = document.querySelector('.result span')
const source = document.querySelector('.source span')
const examples = [
  [query.data, business.textContent, answer.textContent, source.textContent],
  ['Who can help me rent a flat on The Pearl?', 'Harbour Realty', 'lists furnished flats on The Pearl and offers viewings on Saturdays.', 'Harbour Realty · Rentals'],
  ['Where can I have breakfast by the sea in Doha?', 'Tide Café', 'serves breakfast on its waterfront terrace in Katara from 7 am daily.', 'Tide Café · Breakfast menu']
]
const buttons = document.querySelectorAll('.switch button')
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const [question, name, description, citation] = examples[index]
    query.data = question
    business.textContent = name
    answer.textContent = description
    source.textContent = citation
    buttons.forEach(item => item.setAttribute('aria-pressed', item === button))
  })
})
