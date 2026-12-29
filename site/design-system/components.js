window.AgentyUI=(()=>{
const $=s=>document.querySelector(s)
// Lucide 1.96.0. Keep this subset available in standalone builds.
const symbols={"phone-incoming":"<path d=\"M16 2v6h6\"/><path d=\"m22 2-6 6\"/><path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","calendar-check-2":"<path d=\"M19 3H5\"/><path d=\"M21 13V5\"/><path d=\"M21 5a2 2 0 0 0-2-2\"/><path d=\"M3 19a2 2 0 0 0 2 2\"/><path d=\"M3 5v14\"/><path d=\"M5 3a2 2 0 0 0-2 2\"/><path d=\"m16 19 2 2 4-4\"/><path d=\"M16 2v3\"/><path d=\"M3 9h18\"/><path d=\"M5 21h7.5\"/><path d=\"M8 2v3\"/>","headset":"<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z\"/><path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"/>","audio-lines":"<path d=\"M2 10v3\"/><path d=\"M6 6v11\"/><path d=\"M10 3v18\"/><path d=\"M14 8v7\"/><path d=\"M18 5v13\"/><path d=\"M22 10v3\"/>","mic":"<path d=\"M12 19v3\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"/>","message-circle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","phone-call":"<path d=\"M13 2a9 9 0 0 1 9 9\"/><path d=\"M13 6a5 5 0 0 1 5 5\"/><path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","messages-square":"<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\"/><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\"/>","bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","calendar-clock":"<path d=\"M16 2v3\"/><path d=\"M17 15.5v1.7l1 .625\"/><path d=\"M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935\"/><path d=\"M3 9h9.873\"/><path d=\"M8 2v3\"/><circle cx=\"17\" cy=\"17\" r=\"5\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","contact":"<path d=\"M16 2v2\"/><path d=\"M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","languages":"<path d=\"m5 8 6 6\"/><path d=\"m4 14 6-6 2-3\"/><path d=\"M2 5h12\"/><path d=\"M7 2h1\"/><path d=\"m22 22-5-10-5 10\"/><path d=\"M14 18h6\"/>","search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","arrow-up-right":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","arrow-up":"<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","minus":"<path d=\"M5 12h14\"/>","arrow-up-down":"<path d=\"m21 16-4 4-4-4\"/><path d=\"M17 20V4\"/><path d=\"m3 8 4-4 4 4\"/><path d=\"M7 4v16\"/>","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","gem":"<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\"/><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\"/><path d=\"M2 9h20\"/>","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>","shapes":"<path d=\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\"/>","book-open":"<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>","component":"<path d=\"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/><path d=\"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","volume-2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","sliders-horizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","send":"<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/><path d=\"M20.7 3.3 9.34 14.66\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","clipboard-check":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","workflow":"<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>","package-open":"<path d=\"M12 22v-9\"/><path d=\"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z\"/><path d=\"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13\"/><path d=\"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z\"/>","receipt-text":"<path d=\"M13 16H8\"/><path d=\"M14 8H8\"/><path d=\"M16 12H8\"/><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>","circle-question-mark":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/><path d=\"M12 17h.01\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","calendar-days":"<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M8 13h.01\"/><path d=\"M12 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M8 17h.01\"/><path d=\"M12 17h.01\"/><path d=\"M16 17h.01\"/>","file-music":"<path d=\"M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M8 20v-7l3 1.474\"/><circle cx=\"6\" cy=\"20\" r=\"2\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","arrow-down":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","text-align-start":"<path d=\"M21 5H3\"/><path d=\"M15 12H3\"/><path d=\"M17 19H3\"/>"}
const aliases={left:'chevron-left',right:'chevron-right',close:'x',text:'file-text',arrow:'arrow-right'}
const icon=key=>{
 const name=aliases[key]||key
 const shape=symbols[name]||window.lucideCatalog?.[name]?.[1]
 if(typeof shape!=='string')return ''
 return `<svg class="lucide lucide-${name}" aria-hidden="true" viewBox="0 0 24 24" fill="${['play','pause'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function modal(title,html){
 if(!$('dialog.ag-dialog'))document.body.insertAdjacentHTML('beforeend','<dialog class="ag-dialog" aria-labelledby="ag-dialog-title"><form method="dialog"><button aria-label="Close">'+icon('close')+'</button></form><h3 id="ag-dialog-title"></h3><div class="ag-content"></div></dialog>')
 $('dialog.ag-dialog h3').textContent=title;$('.ag-content').innerHTML=html;$('dialog.ag-dialog').showModal()}
// Update only the result, keeping controls and keyboard focus stationary.
const feedback=new WeakMap()
function reveal(node){
 if(!node?.isConnected||node.closest('[data-motion=reduce]')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 feedback.get(node)?.cancel()
 const style=getComputedStyle(node)
 feedback.set(node,node.animate([{opacity:.6},{opacity:1}],{
  duration:parseFloat(style.getPropertyValue('--ag-motion-feedback')),
  easing:style.getPropertyValue('--ag-motion-ease').trim()
 }))
}
function segment(root,labels,change){
 root.innerHTML=labels.map(name=>'<button>'+name+'</button>').join('')
 function select(i){
  const previous=root.querySelector('[aria-pressed=true]')
  Array.from(root.children).forEach((el,n)=>el.setAttribute('aria-pressed',n===i))
  change(i)
  if(previous&&previous!==root.children[i]&&root.closest(".ag-component"))reveal(root.nextElementSibling)
 }
 ;[...root.children].forEach((el,i)=>el.onclick=()=>select(i));select(0)
}
let current
function voice(root){
 root.innerHTML=`<div class="row"><ag-orb class="orb" aria-hidden="true"></ag-orb><div><strong>Agenty Assistant</strong><div class="sub">English · Voice preview</div></div><button class="icon end" title="View transcript" aria-label="View transcript">${icon('text')}</button></div><div class="ag-player"></div><audio preload="metadata" src="assets/voice.wav"></audio>`
 const a=root.querySelector('audio'),orb=root.querySelector('ag-orb')
 orb.media=a
 const activity=root.querySelector('.sub')
 activity.setAttribute('role','status')
 const describe=()=>{activity.textContent=a.paused?'English · Voice preview':'English · Speaking'}
 a.addEventListener('playing',describe)
 a.addEventListener('pause',describe)
 root.querySelector('.icon').onclick=()=>modal('Voice transcript','<p>Welcome to Agenty. How can I help you today? I can book a viewing, check your appointment, or connect you with someone on our team in Doha.</p><small>Synthesized demonstration</small>')
 const controls=AgentyVoice.mount(root.querySelector('.ag-player'),a,{onPlaying:playing=>{orb.toggleAttribute('active',playing);if(playing&&current!==a){current?.pause();current=a}}})
 controls.load({duration:7.943,peaks:'iuwvsjetxtipwvvusmjswphlqoib3100019putjcpvwvuusopvvsf8qwkgoohrvuspke710003ltqcftwwoquldpngtyyvuqokc30002bjtuobeuwvtoa7mxxvpputpmd41002ftuoaeuyyvqb4ajwyturd9bovwywxwxwvvwvupdeqyzzyxytrvvtoproh6'})
 root.voice=controls
}
const components=[
 ['Voice player','Use a real waveform and a fixed play button. Drag to preview, release to seek, or use the arrow keys. Offer three playback speeds.','{component.voice-player.play-size} play control · {component.voice-player.wave-height} seek area · 0.25 s keyboard steps',voice],
 ['Buttons','Use a filled pill for the main action, an outline for a second choice and a white pill on dark artwork. Keep CTA labels free of arrows and chevrons.','{component.buttons.height} height · {component.buttons.inset} horizontal padding · {component.buttons.duration} transition',r=>r.innerHTML=`<div class="buttons"><a class="btn" href="Agenty-UI.zip" download>Download kit ${icon('download')}</a><a class="btn secondary" href="#guidelines">Guidelines</a></div><div class="inverse-demo"><button class="btn inverse" type="button">Let’s talk about what’s next</button></div>`],
 ['Segmented control','Switch related views in place. Keep the labels short and show a single active choice.','{component.segmented-control.height} options · {component.segmented-control.inset} inset · raised selection',r=>{
 r.innerHTML='<div class="tabs"></div><p></p>'
 segment(r.firstChild,['English','العربية'],i=>{let p=r.querySelector('p');p.lang=i?'ar':'en';p.dir=i?'rtl':'ltr';p.textContent=i?'مرحبًا، كيف يمكنني مساعدتك اليوم؟':'Hello, how can I help you today?'})
 r.querySelector('button:last-child').lang='ar'
 }],
 ['Service card','Introduce one service with a brief outcome and a single action that reveals more detail.','{component.service-card.title} title · {component.service-card.body} body · {component.service-card.radius} radius',r=>{
 r.innerHTML=`<h3>AI Agents</h3><p>Give customers and staff a clear answer or a next step in Arabic or English.</p><button class="btn">See example</button>`
 r.querySelector('button').onclick=()=>modal('Property viewing','<p>A Doha property agency books a viewing through WhatsApp and sends pricing negotiations to a broker.</p><small>Illustrative scenario</small>')
 }],
 ['Accordion','Let people scan questions, then open an answer with a click, Enter or Space. Reverse smoothly if they change their mind.','{component.accordion.open} open · {component.accordion.close} close · instant with reduced motion',r=>r.innerHTML='<details><summary>When does a person take over?</summary><p>The agent passes sensitive requests to a team member with a summary, so the customer can continue where they left off.</p></details>']
]
components.push(
 ['Chat composer','Let visitors try a question before starting a conversation. This local demo accepts text without sending it.','Single-line input · Enter to preview',r=>{
 r.innerHTML='<strong>Ask Agenty</strong><p aria-live="polite">What can I help you with?</p><form class="row"><input class="field" aria-label="Message" required maxlength="90" placeholder="Type a message…"><button class="btn play" aria-label="Preview message">'+icon('file-text')+'</button></form>'
 r.querySelector('form').onsubmit=e=>{e.preventDefault();const input=r.querySelector('input');if(input.value.trim()){r.querySelector('p').textContent=(r.closest('[lang=ar]')?'مسودة · ':'Draft · ')+input.value;input.value=''}}
 }],
 ['Language picker','Offer a native selector when the available languages need more space than tabs.','{component.language-picker.height} field · mirrored Arabic sample',r=>{
 r.innerHTML='<label>Conversation language<span class="select-wrap"><select class="field"><option>English</option><option>العربية</option></select>'+icon('chevron-down')+'</span></label><p>How can I help you?</p>'
 r.querySelector('option:last-child').lang='ar';r.querySelector('select').onchange=e=>{const ar=e.target.selectedIndex,p=r.querySelector('p');e.target.lang=ar?'ar':'en';p.lang=ar?'ar':'en';p.dir=ar?'rtl':'ltr';p.textContent=ar?'كيف يمكنني مساعدتك؟':'How can I help you?'}
 }],
 ['Switch','Use a switch for a setting that takes effect immediately.','{component.switch.width} × {component.switch.height} track · on and off states',r=>{
 r.innerHTML='<div class="row">Show live captions<button class="switch end" role="switch" aria-label="Show live captions" aria-checked="false"></button></div><p hidden>Welcome to Agenty.</p>'
 const b=r.querySelector('button'),captions=r.querySelector('p')
 b.onclick=()=>{
  captions.hidden=!captions.hidden
  b.setAttribute('aria-checked',String(!captions.hidden))
  if(!captions.hidden)reveal(captions)
 }
 }],
 ['Filter chips','Narrow a list to a single channel. Keep an option to restore the full list.','{component.filter-chips.height} chips · selected fill',r=>{
 r.innerHTML='<div class="chips"></div><p aria-live="polite"></p>'
 const items=['Call routing','Appointment reminders','Website assistant']
 segment(r.firstChild,['All','Voice','SMS','Web'],i=>r.querySelector('p').textContent=i?items[i-1]:items.join(' · '))
 }],
 ['Speech speed','Let listeners fine-tune the sample. Show the new value while they drag.','0.5× to 2× · 0.1× increments',r=>{
 r.innerHTML='<div class="row">Speech speed<strong class="end">1.0×</strong></div><div class="row player"><button class="btn play" aria-label="Play sample">'+icon('play')+'</button><input type="range" aria-label="Speech speed" min=".5" max="2" step=".1" value="1"></div><audio src="assets/voice.wav" preload="none"></audio>'
 const a=r.querySelector('audio'),b=r.querySelector('button')
 r.querySelector('input').oninput=e=>{a.playbackRate=Number(e.target.value);r.querySelector('strong').textContent=a.playbackRate.toFixed(1)+'×'}
 b.onclick=()=>{if(a.paused){current?.pause();current=a;a.play()}else a.pause()}
 a.onplay=a.onpause=()=>{b.innerHTML=icon(a.paused?'play':'pause');b.setAttribute('aria-label',a.paused?'Play sample':'Pause sample')}
 }],
 ['Email field','Check the address format before moving to the next step. This example stores nothing.','Email input · inline feedback',r=>{
 r.innerHTML='<form><label>Work email<input class="field" type="email" placeholder="name@company.com" required></label><div class="row"><button class="btn">Check format</button><small role="status"></small></div></form>'
 r.firstChild.onsubmit=e=>{e.preventDefault();r.querySelector('small').textContent='Valid format'}
 r.firstChild.oninput=()=>r.querySelector('small').textContent=''
 }],
 ['Checklist','Show how many steps remain in a short setup process.','{component.checklist.size} checkboxes · {component.checklist.target} tap rows · live progress',r=>{
 r.innerHTML='<strong aria-live="polite">0 of 3 complete</strong>'+['Choose a voice','Write a greeting','Test the conversation'].map(t=>'<label class="task"><input type="checkbox"> '+t+'</label>').join('')
 r.onchange=()=>r.firstChild.textContent=r.querySelectorAll(':checked').length+' of 3 complete'
 }],
 ['Pagination','Move between related examples without changing the surrounding layout.','{component.pagination.arrow-size} arrows · bounded navigation',r=>{
 const items=['Book a viewing','Reschedule a booking','Speak to a broker']
 r.innerHTML='<h3 aria-live="polite"></h3><div class="row pager"><button class="icon" aria-label="Previous scenario">'+icon('left')+'</button><span></span><button class="icon" aria-label="Next scenario">'+icon('right')+'</button></div>'
 const [prev,next]=r.querySelectorAll('button')
 function page(i){if(r.dataset.page!=null&&+r.dataset.page!==i)reveal(r.firstChild);r.dataset.page=i;r.firstChild.textContent=items[i];r.querySelector('span').textContent=(i+1)+' of 3';prev.disabled=i===0;next.disabled=i===2;prev.onclick=()=>page(i-1);next.onclick=()=>page(i+1)}
 r.showPage=page
 page(0)
 }],
 ['Dialog','Keep longer supporting information available without leaving the current view.','{motion.expand} open · {motion.collapse} close · Escape to dismiss',r=>{
 r.innerHTML='<div class="row">Agent handoff<button class="btn secondary end">Details</button></div>'
 r.querySelector('button').onclick=()=>modal('Agent handoff','<p>When a guest requests a billing adjustment, the agent shares the booking reference and a short summary with the front desk for review.</p><small>Hotel demonstration</small>')
 }],
 ['Notification','Confirm a reversible action and offer a way to undo it.','Inline status · undo action',r=>{
 let saved=false
 r.innerHTML='<div class="row"><span role="status"></span><button class="btn end"></button></div>'
 const message=r.querySelector('span'),action=r.querySelector('button')
 function draw(){
  message.textContent=saved?'Saved to this preview':'Voice preset'
  action.textContent=saved?'Undo':'Save'
  action.setAttribute('aria-pressed',String(saved))
 }
 action.onclick=()=>{saved=!saved;draw();reveal(message)}
 draw()
 }]
)
function comparison(r){
 const groups=[
 ['Channels',['Phone calls',1,0,1],['Web chat',0,1,1],['WhatsApp',0,1,1]],
 ['Workflows',['Book a viewing',1,1,1],['Send a location pin',0,1,1],['Transfer a call',1,0,1]],
 ['Support',['English',1,1,1],['Arabic',1,1,1],['Human handoff',1,1,1]]
 ]
 r.innerHTML='<div class="tabs"></div><table class="matrix" aria-label="Example agent configurations"><thead><tr><th scope="col">Capability</th><th scope="col">Voice</th><th scope="col">Chat</th><th scope="col">Both</th></tr></thead><tbody></tbody></table>'
 segment(r.firstChild,groups.map(g=>g[0]),i=>{
 r.querySelector('tbody').innerHTML=groups[i].slice(1).map(([title,...flags])=>'<tr><th scope="row">'+title+'</th>'+flags.map(flag=>'<td><span role="img" aria-label="'+(flag?'Included':'Unavailable')+'">'+icon(flag?'check':'x')+'</span></td>').join('')+'</tr>').join('')
 })
}
function records(r){
 const rows=[['Bookings','Chat','Live'],['Front desk','Voice','Testing'],['Reservations','Voice','Live'],['Support','Chat','Draft']]
 r.innerHTML='<table class="matrix records" aria-label="Example agent directory"><thead><tr>'+['Agent','Channel','Status'].map(label=>'<th scope="col"><button>'+label+'<span aria-hidden="true"></span></button></th>').join('')+'</tr></thead><tbody></tbody></table>'
 let col=-1,dir=1
 function order(i){
 dir=col===i?-dir:1;col=i
 r.querySelectorAll('thead button').forEach((btn,n)=>{
 btn.lastChild.innerHTML=icon(n===i?(dir===1?'arrow-up':'arrow-down'):'arrow-up-down')
 btn.parentNode.removeAttribute('aria-sort')
 if(n===i)btn.parentNode.setAttribute('aria-sort',dir===1?'ascending':'descending')
 btn.onclick=()=>order(n)
 })
 r.querySelector('tbody').innerHTML=rows.slice().sort((a,b)=>dir*(r.closest('[lang=ar]')?(window.AgentyArabic?.[a[i]]||a[i]).localeCompare(window.AgentyArabic?.[b[i]]||b[i],'ar'):a[i].localeCompare(b[i]))).map(([agent,channel,status])=>'<tr><th scope="row">'+agent+'</th><td>'+channel+'</td><td><span class="state '+status+'">'+status+'</span></td></tr>').join('')
 }
 order(0)
}
function deck(r,items,draw){
 r.classList.add('deck')
 r.innerHTML=items.map((item,i)=>'<article>'+draw(item,i)+'</article>').join('')
 r.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>modal(items[i][0],'<p>'+items[i][2]+'</p><small>Illustrative scenario</small>'))
}
function plans(r){
 deck(r,[
 ['Pilot','One workflow','A Doha hotel tests reservation changes in English and Arabic with its front desk team.',['One location','Staff review']],
 ['Rollout','Multiple branches','Branch managers adapt the approved workflow to local hours and handoff rules.',['Branch routing','Local approvals']],
 ['Expansion','New workflows','The team adds guest requests and checks the new routing with each department.',['New channels','Team training']]
 ],([name,scope,detail,features])=>`<div class="plan-top"><h3>${name}</h3><span>${scope}</span></div><button class="btn" aria-label="Explore ${name}">Explore</button><ul>${features.map(f=>'<li>'+icon('check')+f+'</li>').join('')}</ul>`)
}
function features(r){
 deck(r,[
 ['Answer calls','Route incoming calls by intent.','A caller asks about room availability. The voice agent collects dates and connects them to reservations.'],
 ['Book visits','Find a time that fits.','A property agent offers open slots for a viewing and confirms the selected time.'],
 ['Hand off','Pass context to a person.','A billing question goes to a team member with the booking reference and a summary.']
 ],([title,desc],i)=>{
 return `<div class="diagram"><span>${icon(['phone-incoming','calendar-check-2','headset'][i])}</span></div><h3>${title}</h3><p>${desc}</p><button aria-label="View example for ${title}">Example</button>`
 })
}
components.push(
 ['Comparison table','Switch categories to compare sample agent configurations.','Category tabs · dotted rows · labeled checkmarks',comparison],
 ['Data table','Select a column heading to sort the sample agent directory. Select it again to reverse the order.','Sortable headings · text status labels',records],
 ['Plan cards','Compare three rollout stages. Highlight one stage with the Signal background.','Full-width actions · feature lists · illustrative stages',plans],
 ['Feature cards','Use a Lucide icon and one example to explain each capability.','{component.feature-cards.icon-size} Lucide icons · equal-height columns · detail dialogs',features]
)
function siteFooter(root){
 root.innerHTML=`<div class="foot-grid">
 <div class="foot-brand">
 <a href="#overview"><img width="130" src="assets/logo/agenty-brand-lockup-dark.svg" alt="Agenty"></a>
 <span>Design System</span>
 <a class="btn secondary" href="Agenty-UI.zip" download>${icon('download')} Download kit</a>
 </div>
 <div><h3>Design</h3>
 <a href="#brand-guidelines">Brand guidelines</a><a href="#foundations">Foundations</a><a href="#tokens">Design tokens</a><a href="#backgrounds">Backgrounds</a><a href="#guidelines">Guidelines</a></div>
 <div><h3>Components</h3>
 <a href="#component-0">Voice player</a><a href="#component-1">Buttons</a><a href="#component-15">Tables</a><a href="#component-17">Cards</a></div>
 <div><h3>Resources</h3>
 <a href="brand-tokens.css" download>CSS tokens ${icon('download')}</a><a href="brand-tokens.json" download>JSON tokens ${icon('download')}</a><a href="assets/logo/agenty-brand-lockup-dark.svg" download>Logo SVG ${icon('download')}</a><a href="design-system.json" download>AI manifest ${icon('download')}</a><a href="README.md" download>Setup guide ${icon('download')}</a></div>
 </div>
 <div class="foot-base"><span>© ${new Date().getFullYear()} Agenty</span><a href="#overview">Back to top ${icon('arrow-up')}</a></div>`
}
components.push(['Footer','Group navigation and downloads by purpose. Keep the logo and primary action together.','Three link groups · responsive columns',r=>{
 r.className='foot-shell'
 r.innerHTML='<div class="ag-foot"></div>'
 siteFooter(r.firstChild)
}])
components.push(['Glass orb','Each orb shares its palette and wave direction with an Agenty background. Play a sample to see the glow respond to speech.','Voice-reactive WebGL · 768px transparent PNG',r=>{
 r.className='glass-preview'
 r.innerHTML='<div class="glass-light"><ag-orb active aria-hidden="true"></ag-orb><button class="hear-orb">'+icon('play')+'Play voice</button><audio preload="metadata" src="assets/voice.wav"></audio></div><div class="glass-options"><h3>Signal</h3><div class="tones"></div><div class="row"><button class="btn secondary">Pause</button><a class="btn" download>PNG '+icon('download')+'</a></div></div>'
 const mark=r.querySelector('ag-orb'),colors=r.querySelector('.tones'),link=r.querySelector('a')
 for(const tone of Object.keys(AgentyGlass.palettes)){
  const button=document.createElement('button'),title=tone[0].toUpperCase()+tone.slice(1)
  button.setAttribute('aria-label',title)
  button.title=title
  button.innerHTML='<ag-orb tone="'+tone+'" aria-hidden="true"></ag-orb>'
  button.dataset.tone=tone
  button.onclick=()=>{
   for(const option of colors.children)option.setAttribute('aria-pressed',option===button)
   mark.setAttribute('tone',tone)
   r.querySelector('.glass-light').style.setProperty('--scene','url("'+AgentyGlass.background(tone)+'")')
   r.querySelector('h3').textContent=title
   link.href='assets/orbs/'+tone+'.png'
   link.download='Agenty-'+title+'.png'
  }
  colors.append(button)
 }
 colors.firstChild.onclick()
 const sample=r.querySelector('audio'),hear=r.querySelector('.hear-orb')
 mark.media=sample
 hear.onclick=()=>{
  if(!sample.paused){sample.pause();return}
  current?.pause();current=sample
  mark.setAttribute('active','')
  pause.textContent='Pause'
  sample.play()
 }
 sample.onplay=()=>hear.innerHTML=icon('pause')+'Pause voice'
 sample.onpause=()=>hear.innerHTML=icon('play')+'Play voice'
 const pause=r.querySelector('.secondary')
 pause.onclick=()=>pause.textContent=mark.toggleAttribute('active')?'Pause':'Animate'
 const pref=matchMedia('(prefers-reduced-motion: reduce)')
 pause.hidden=pref.matches
}])
// DOM adaptations of Liquid Glass controls. Presets share the live handlers.
function glassExample(name,usage,spec,setup){
 components.push([name,usage,spec,root=>{
  root.classList.add('liquid-example')
  let previous
  const report=i=>{
   if(previous!=null&&previous!==i)reveal(root.querySelector('.agent-badge,.agent-results,.sort-items:not([hidden]),p[role=status]'))
   previous=i
   root.dispatchEvent(new CustomEvent('previewchange',{detail:i}))
  }
  root.preset=setup(root,report)
  root.preset(0)
 }])
}
function glassChoices(root,report,style,label,items){
 root.innerHTML='<div class="'+style+'" role="group" aria-label="'+label+'"></div><div class="glass-caption" role="status"></div>'
 const group=root.firstElementChild
 segment(group,items.map(([name,glyph])=>icon(glyph)+name),i=>{
  root.querySelector('.glass-caption').textContent=items[i][2]
  group.style.setProperty('--choice',i)
  report(i)
 })
 return i=>group.children[i].click()
}
glassExample('Tab bar','Move between the main areas of a workspace. Pair each icon with a short label.','{component.tab-bar.height} navigation · sliding selection',
 (root,report)=>glassChoices(root,report,'liquid-bar','Workspace',[
  ['Calls','phone','Two calls need a follow-up.'],['Inbox','message-circle','One new booking request.'],['Team','users','Three agents available.']
 ]))
glassExample('Slide to confirm','Ask for a deliberate gesture before a consequential step. This preview never books a call.','{component.slide-to-confirm.height} track · release to confirm · keyboard support',(root,report)=>{
 root.innerHTML='<div class="slide-track" dir="ltr"><span>Slide to confirm</span><input type="range" min="0" max="100" step="1" value="0" aria-label="Slide to confirm preview"></div><button type="button" class="btn secondary slide-reset" hidden>Reset preview</button><div class="glass-caption" role="status"></div>'
 const track=root.firstElementChild,input=track.querySelector('input'),label=track.querySelector('span'),reset=root.querySelector('button')
 function paint(){
  track.style.setProperty('--progress',input.value/100)
  label.style.opacity=String(Math.max(0,1-input.value/55))
  input.setAttribute('aria-valuetext',input.value+' percent')
 }
 function state(i){
  track.hidden=i===2
  reset.hidden=i!==2
  input.value=[0,45,100][i]
  paint()
  root.querySelector('.glass-caption').textContent=i===2?'Preview confirmed. No call was booked.':'Drag to the end or press End to confirm.'
  report(i)
 }
 input.oninput=()=>{paint();report(input.valueAsNumber?1:0)}
 input.onchange=()=>{
  if(input.valueAsNumber===100){state(2);reset.focus({preventScroll:true})}
  else if(!keyboard)state(0)
 }
 let keyboard=false
 input.onkeydown=e=>{keyboard=true;if(e.key==='Escape')state(0)}
 input.onpointerdown=()=>{keyboard=false}
 input.onpointercancel=()=>state(0)
 input.onblur=()=>{if(!track.hidden)state(0)}
 reset.onclick=()=>{state(0);input.focus({preventScroll:true})}
 return state
})
glassExample('Search','Filter a small directory as the visitor types. Keep a clear way back to the full list.','{component.search.height} search field · live matches · Escape to clear',(root,report)=>{
 const rows=[['Receptionist','phone'],['Sales assistant','users'],['Booking assistant','calendar-clock']]
 root.innerHTML='<label class="field-search">'+icon('search')+'<input class="field" type="search" placeholder="Find an agent" aria-label="Find an agent"></label><div class="agent-results" aria-live="polite"></div>'
 const input=root.querySelector('input')
 function update(){
  const term=input.value.trim().toLowerCase(),matches=rows.filter(([name])=>name.toLowerCase().includes(term)||!!window.AgentyArabic?.[name]?.includes(term))
  root.querySelector('.agent-results').innerHTML=matches.map(([name,glyph])=>'<span>'+icon(glyph)+name+'</span>').join('')||'<span>No agents found</span>'
  report(!term?0:matches.length?1:2)
 }
 input.oninput=update
 input.onkeydown=e=>{if(e.key==='Escape'){input.value='';update()}}
 return i=>{input.value=(root.closest('[lang=ar]')?['','مساعد','تصميم']:['','assistant','Design'])[i];update()}
})
glassExample('Date reel','Tap a visible date, drag a column or scroll. Use arrow keys for one step and Home or End for the limits.','{component.date-reel.row} rows · momentum and snap · calendar-aware days',(root,report)=>{
 root.innerHTML='<div class="date-wheels"></div><div class="glass-caption" role="status"></div>'
 const ar=!!root.closest('[lang=ar]')
 const months=ar?'يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر'.split(' '):'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
 const now=new Date(),base=now.getFullYear(),values=[now.getMonth(),now.getDate()-1,0]
 const limit=k=>k===0?12:k===1?new Date(base+values[2],values[0]+1,0).getDate():10
 const name=(k,v)=>k===0?months[v]:String(v+(k===1?1:base))
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||root.closest('[data-motion=reduce]')
 const reels=['Month','Day','Year'].map((label,k)=>{
  const wheel=document.createElement('div')
  wheel.tabIndex=0
  wheel.setAttribute('role','spinbutton')
  wheel.setAttribute('aria-label',label)
  root.firstElementChild.append(wheel)
  const slots=Array.from({length:7},()=>{
   const slot=document.createElement('span')
   slot.setAttribute('aria-hidden','true')
   wheel.append(slot)
   return slot
  })
  const bounded=v=>k===2?clamp(v,0,limit(k)-1):v
  const wrap=v=>((v%limit(k))+limit(k))%limit(k)
  let pos=values[k],target=pos,frame=0,drag=null,lastWheel=0,delta=0
  function paint(){
   const center=Math.round(pos)
   slots.forEach((slot,j)=>{
    const index=center+j-3,d=index-pos,dist=Math.abs(d)
    const text=bounded(index)!==index?'':name(k,wrap(index))
    if(slot.textContent!==text)slot.textContent=text
    slot.style.transform='translateY('+((d-.5)*100)+'%) rotateX('+(-d*18)+'deg) scale('+(1-Math.min(dist,3)*.072)+')'
    slot.style.opacity=String(Math.max(0,1-dist*.39))
    slot.classList.toggle('picked',dist<.5)
   })
  }
  function sync(){
   const v=values[k],offset=k===2?base:1
   for(const [key,num] of Object.entries({min:offset,max:limit(k)-1+offset,now:v+offset,text:name(k,v)}))wheel.setAttribute('aria-value'+key,num)
   paint()
  }
  function reset(){
   cancelAnimationFrame(frame);drag=null;delta=0;pos=target=values[k];sync()
  }
  function settle(next){
   cancelAnimationFrame(frame)
   target=bounded(Math.round(next))
   values[k]=wrap(target)
   if(k!==1){
    const day=values[1]
    values[1]=Math.min(day,limit(1)-1)
    if(day!==values[1]||reels[1].max!==limit(1))reels[1].reset()
   }
   sync()
   announce()
   const from=pos,start=performance.now()
   const duration=parseFloat(getComputedStyle(root).getPropertyValue('--ag-component-date-reel-snap'))
   function tick(t){
    if(!root.isConnected)return
    const progress=reduced()||from===target?1:clamp((t-start)/duration,0,1)
    pos=from+(target-from)*(1-Math.pow(1-progress,3))
    if(progress===1)pos=target=values[k]
    paint()
    if(progress<1)frame=requestAnimationFrame(tick)
   }
   tick(start)
  }
  wheel.onkeydown=e=>{
   const next={ArrowUp:target-1,ArrowDown:target+1,PageUp:target-3,PageDown:target+3,Home:0,End:limit(k)-1}[e.key]
   if(next!==undefined){e.preventDefault();settle(next)}
  }
  wheel.addEventListener('wheel',e=>{
   if(e.ctrlKey||drag||!e.deltaY)return
   e.preventDefault()
   if(e.timeStamp-lastWheel>160||Math.sign(delta)!==Math.sign(e.deltaY))delta=0
   lastWheel=e.timeStamp
   delta+=clamp(e.deltaY*(e.deltaMode?32:1),-100,100)
   if(Math.abs(delta)>=48){settle(target+Math.sign(delta));delta=0}
  },{passive:false})
  wheel.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   cancelAnimationFrame(frame)
   drag={start:e.clientY,y:e.clientY,time:e.timeStamp,velocity:0,origin:pos,moved:false}
   wheel.setPointerCapture(e.pointerId)
  }
  wheel.onpointermove=e=>{
   if(!drag||!e.isPrimary)return
   const step=wheel.clientHeight/5,travel=drag.start-e.clientY
   if(!drag.moved&&Math.abs(travel)<4)return
   drag.moved=true
   const elapsed=Math.max(8,e.timeStamp-drag.time)
   drag.velocity=.55*drag.velocity+.45*(drag.y-e.clientY)/step/elapsed
   drag.y=e.clientY;drag.time=e.timeStamp
   pos=bounded(drag.origin+travel/step)
   paint()
  }
  wheel.onpointerup=e=>{
   if(!drag||!e.isPrimary)return
   const coast=!reduced()&&e.timeStamp-drag.time<90?clamp(drag.velocity*100,-3,3):0
   const row=clamp(Math.floor((e.clientY-wheel.getBoundingClientRect().top)*5/wheel.clientHeight)-2,-2,2)
   const next=drag.moved?pos+coast:Math.round(pos)+row
   drag=null
   settle(next)
  }
  wheel.onpointercancel=wheel.onlostpointercapture=()=>{if(drag)reset()}
  return {reset,get max(){return Number(wheel.getAttribute('aria-valuemax'))}}
 })
 function announce(){
  root.querySelector('.glass-caption').textContent=new Date(base+values[2],values[0],values[1]+1).toLocaleDateString(ar?'ar-QA':'en-GB',{dateStyle:'full'})
  report(values[2]===0&&values[0]===now.getMonth()&&values[1]===now.getDate()-1?0:1)
 }
 return i=>{
  const date=new Date(base,now.getMonth(),now.getDate()+(i?7:0))
  values.splice(0,3,date.getMonth(),date.getDate()-1,date.getFullYear()-base)
  reels.forEach(r=>r.reset())
  announce()
 }
})
glassExample('Action button','Give a frequent action a single round control. This example simulates a microphone without requesting access.','{component.action-button.size} touch target · toggle state',(root,report)=>{
 root.innerHTML='<button type="button" class="liquid-action" aria-label="Microphone preview">'+icon('mic')+'</button><div class="glass-caption" role="status"></div>'
 const button=root.firstElementChild
 function set(i){
  button.setAttribute('aria-pressed',i===1)
  root.querySelector('.glass-caption').textContent=i?'Listening · preview only':'Tap to try voice input'
  report(i)
 }
 button.onclick=()=>set(button.getAttribute('aria-pressed')==='true'?0:1)
 return set
})
glassExample('Badge','Pair a short status with a symbol so color is never the only signal.','{component.badge.height} status pill · icon and label',(root,report)=>{
 root.innerHTML='<div class="row"><strong>Voice agent</strong><span class="agent-badge end" role="status"></span></div><button type="button" class="btn secondary">Cycle status</button>'
 const labels=['Ready','Testing','Offline']
 let current=0
 function set(i){
  current=i
  const badge=root.querySelector('.agent-badge')
  badge.dataset.mode=labels[i]
  badge.innerHTML=icon(['circle-check','clock','circle-x'][i])+labels[i]
  report(i)
 }
 root.querySelector('button').onclick=()=>set((current+1)%labels.length)
 return set
})
glassExample('Button group','Keep related channel filters together. Show a clear selection and update the summary in place.','{component.button-group.height} joined controls · single selection',
 (root,report)=>glassChoices(root,report,'liquid-group','Channel filters',[
  ['All','layout-grid','12 conversations'],['Voice','audio-lines','8 phone calls'],['Chat','messages-square','4 chat threads']
 ]))
glassExample('Dropdown menu','Choose how to order the agent directory. Press Escape to dismiss the choices.','{component.dropdown-menu.row} options · selected indicator',(root,report)=>{
 const labels=['Recently used','Name','Availability']
 root.innerHTML='<div class="select-wrap"><button type="button" class="field sort-toggle" aria-expanded="false"><span></span></button>'+icon('chevron-down')+'</div><div class="sort-items" role="group" aria-label="Sort agents" hidden>'+labels.map(label=>'<button type="button">'+label+icon('check')+'</button>').join('')+'</div>'
 const toggle=root.querySelector('.sort-toggle'),list=root.querySelector('.sort-items')
 list.id='ag-options-'+(++fieldSerial)
 toggle.setAttribute('aria-controls',list.id)
 let picked=0
 function show(open){
  toggle.firstElementChild.textContent='Sort by '+labels[picked].toLowerCase()
  list.hidden=!open
  toggle.setAttribute('aria-expanded',open)
  Array.from(list.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===picked))
  report(open?1:picked?2:0)
 }
 toggle.onclick=()=>show(list.hidden)
 Array.from(list.children).forEach((b,i)=>b.onclick=()=>{picked=i;show(false);toggle.focus({preventScroll:true})})
 root.onkeydown=e=>{
  if(e.key==='Escape'){show(false);toggle.focus({preventScroll:true})}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   const i=Array.from(list.children).indexOf(e.target)
   show(true)
   list.children[i<0?picked:(i+(e.key==='ArrowDown'?1:2))%3].focus({preventScroll:true})
  }
 }
 root.onfocusout=e=>{if(!root.contains(e.relatedTarget))show(false)}
 return i=>{picked=i===2?1:0;show(i===1)}
})
// Public controls keep stable IDs. The last examples share preset events with the gallery.
glassExample('Agent status','Keep the chosen agent visible as its activity changes. Use real events in production.','Eight activity states · fixed identity',(root,report)=>{
 const topic=window.AgentyFoundations.find(t=>t.id==='intelligence')
 root.innerHTML='<div class="row"><ag-orb class="orb" tone="rose" aria-hidden="true"></ag-orb><strong>Agenty Assistant</strong></div><p role="status"></p><button class="btn secondary">Next state</button>'
 let current=0
 function set(i){
  current=i
  const [label,description,key]=topic.options[i],signal=topic.signals[i]
  const p=root.querySelector('p')
  p.innerHTML='<b class="row">'+icon(signal.glyph)+label+'</b><span>'+description+'</span>'
  p.firstChild.style.color='var(--ag-'+key.replaceAll('.','-')+')'
  const orb=root.querySelector('ag-orb')
  orb.toggleAttribute('active',!!signal.level)
  root.dataset.activity=label.toLowerCase()
  orb.intensity=signal.level
  report(i)
 }
 root.querySelector('button').onclick=()=>set((current+1)%topic.options.length)
 root.setActivity=state=>{
  const i=topic.options.findIndex(row=>row[0].toLowerCase()===state.toLowerCase())
  if(i<0)throw new RangeError('Unknown activity')
  set(i)
 }
 return set
})
glassExample('Text area','Collect a short request. Show the character limit before submission.','Multiline · 240 characters',(root,report)=>{
 root.innerHTML='<label>Request<textarea class="field" maxlength="240" rows="3"></textarea></label><small role="status"></small>'
 const input=root.querySelector('textarea')
 function count(){root.querySelector('small').textContent=input.value.length+' / 240'}
 input.oninput=()=>{count();report(input.value?1:0)}
 return i=>{input.value=i===1?(root.closest('[lang=ar]')?'هل يمكنني تغيير موعدي؟':'Can I change my appointment?'):'';count()}
})
glassExample('Radio group','Choose one contact channel. Use arrow keys to move between options.','Native single selection',(root,report)=>{
 root.innerHTML='<form><fieldset><legend>Preferred channel</legend>'+['Phone','WhatsApp','Web chat'].map((label,i)=>'<label class="task"><input name="reply" type="radio" value="'+i+'"> '+label+'</label>').join('')+'</fieldset></form>'
 root.onchange=e=>report(+e.target.value)
 return i=>root.querySelectorAll('input')[i].checked=true
})
glassExample('Progress','Show progress when the amount of work is known.','Determinate · native progress',(root,report)=>{
 root.innerHTML='<label>Setup progress<progress max="100"></progress></label><div class="row"><span role="status"></span><button class="btn secondary end">Next step</button></div>'
 let current
 function set(i){current=i;const v=[0,50,100][i];root.querySelector('progress').value=v;root.querySelector('span').textContent=v+'%';report(i)}
 root.querySelector('button').onclick=()=>set((current+1)%3)
 return set
})
glassExample('Empty state','Explain what is missing and give one next step.','Empty, filtered and recovery views',(root,report)=>{
 const views=[['inbox','No conversations yet','Start a preview'],['search','No matching conversations','Clear filters'],['circle-x','Could not load conversations','Retry']]
 function set(i){
  const [glyph,label,action]=views[i]
  root.innerHTML='<div role="status">'+icon(glyph)+'<p>'+label+'</p></div><button class="btn secondary">'+action+'</button>'
  root.querySelector('button').onclick=()=>{root.innerHTML='<p role="status">Sample conversation</p><button class="btn secondary">Reset</button>';root.querySelector('button').onclick=()=>set(i);root.querySelector('button').focus({preventScroll:true})}
  report(i)
 }
 return set
})
// Expose the same token-resolved specifications to the gallery and build.
for(const item of components){
 item[2]=item[2].replace(/\{([a-z0-9.-]+)\}/g,(_,key)=>
  getComputedStyle(document.documentElement).getPropertyValue('--ag-'+key.replaceAll('.','-')).trim())
}
let fieldSerial=0
components.push(['Text input','Use one field style for names, contact details, search and dropdowns. Give each field a visible label.','{component.text-input.height} height · {field.radius} corners · {field.inset} inset',root=>{
 const id='ag-field-'+(++fieldSerial)
 root.innerHTML='<label>Full name<input class="field" type="text" autocomplete="name" placeholder="Enter your name" aria-describedby="'+id+'"></label><small id="'+id+'" role="status"></small>'
 const input=root.querySelector('input'),note=root.querySelector('small')
 function validate(){
  const invalid=input.value.trim().length===1
  input.setAttribute('aria-invalid',String(invalid))
  note.textContent=invalid?'Enter at least two characters.':''
  root.dispatchEvent(new CustomEvent('previewchange',{detail:invalid?3:input.value?2:0}))
 }
 input.oninput=()=>{input.classList.remove('simulate-focus');validate()}
 root.preset=i=>{
  const ar=!!root.closest('[lang=ar]')
  input.readOnly=i===4
  input.value=i===3?(ar?'ن':'N'):[2,4].includes(i)?(ar?'نورة علي':'Noura Ali'):''
  validate()
  if(input.readOnly)note.textContent='Read only'
 }
}])
const ids=components.map(([name])=>name.toLowerCase().replaceAll(' ','-'))
// A plain mount must match the library. Keep form and reading surfaces opaque.
const glassEligible=new Set(['voice-player','segmented-control','service-card','filter-chips','speech-speed','pagination','notification','glass-orb','tab-bar','slide-to-confirm','date-reel','action-button','badge','button-group','agent-status'])
function setSurface(root,surface='solid'){
 if(!['solid','glass','inverse'].includes(surface))throw new RangeError('Unknown Agenty surface '+surface)
 root.disposeLiquid?.()
 root.dataset.surface=surface
 const glass=surface==='glass'&&glassEligible.has(root.dataset.component)
 root.dataset.lens=glass?'on':'off'
 root.disposeLiquid=glass&&!root.closest('[data-motion=reduce]')?window.AgentyLiquid?.(root):null
}
function mount(root,id,{surface='solid'}={}){
 const index=typeof id==='string'?ids.indexOf(id):id
 if(!Number.isInteger(index)||!components[index])throw new RangeError('Unknown Agenty component '+id)
 root.firstElementChild?.voice?.dispose()
 root.classList.add('ag-component')
 root.dataset.component=ids[index]
 root.innerHTML='<div class="card"></div>'
 components[index][3](root.firstChild)
 setSurface(root,surface)
 const inverse=root.querySelector(".inverse-demo button")
 if(inverse)inverse.onclick=()=>modal("Primary action on dark artwork","<p>The white button stands out against Midnight. On hover it stays light and lifts one pixel. The label stays Midnight.</p>")
}

return {mount,setSurface,components,ids,segment,icon,siteFooter}
})()