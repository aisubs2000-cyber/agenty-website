const fs=require('fs')
process.chdir(__dirname)
let html=fs.readFileSync('edition.html','utf8')
// Read only the standalone ribbon, independent of the wordmark.
const symbol=fs.readFileSync('../assets/logo/agenty-symbol-dark.svg','utf8')
const paths=symbol.match(/ d="([^"]+)"/)[1].split(/Z\s*/).filter(Boolean)
if(paths.length!==4)throw Error('Review the ribbon geometry before rebuilding Halo')
const curves=paths.slice(1,3).map(path=>Array.from(path.matchAll(/([MCL])([0-9. ]+)/g),m=>[m[1],...m[2].trim().split(/ +/).map(Number)]))
html=html.replace('RIBBON_PATHS',JSON.stringify(curves)).replace('SYMBOLSRC','data:image/svg+xml;base64,'+Buffer.from(symbol).toString('base64'))
for(const [key,file] of Object.entries({DARKLOGO:'logo/agenty-brand-lockup-dark.svg',LIGHTLOGO:'logo/agenty-brand-lockup-light.svg',FONT400:'fonts/ibm-plex-sans-400.ttf',FONT600:'fonts/ibm-plex-sans-600.ttf'})){
 html=html.replaceAll(key,(key.startsWith('FONT')?'':'data:image/svg+xml;base64,')+fs.readFileSync('../assets/'+file).toString('base64'))
}
fs.writeFileSync('../exports/Agenty-Halo.html',html.replace('LICENSEFONT',()=>fs.readFileSync('../assets/fonts/IBM-PLEX-SANS-OFL.txt','utf8').replace(/[ \t\r]+$/gm,'').replaceAll('<','&lt;')))
