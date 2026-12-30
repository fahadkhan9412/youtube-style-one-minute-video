const {chromium}=require('playwright'),fs=require('fs');const K='../../cartoon-video-pro/';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.log(e.message)});
const f=(n,x)=>`@font-face{font-family:${n};src:url(data:font/woff2;base64,${fs.readFileSync(K+'assets/fonts/'+x).toString('base64')})}`;
await p.setContent(`<style>${f('ArchivoB','archivo-black-latin-400-normal.woff2')}${f('Kalam','kalam-latin-700-normal.woff2')}body{margin:0}</style><div id=r></div>`);
await p.addScriptTag({content:'const WORDS=[],DUR=1;'+['lib/engine.js','lib/props.js'].map(x=>fs.readFileSync(K+x,'utf8')).join('\n')+fs.readFileSync('v1_drawing.js','utf8')});
await p.evaluate(()=>Promise.all([document.fonts.load('40px ArchivoB'),document.fonts.load('40px Kalam')]));await p.evaluate(()=>{r.innerHTML=thumb()});await p.screenshot({path:'out_v1_raw.png'});await b.close()})()
