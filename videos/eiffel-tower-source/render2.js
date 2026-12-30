const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
const [,,mode,a,b,out]=process.argv;const D=__dirname;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
const f=n=>fs.readFileSync(D+'/'+n).toString('base64');
await p.setContent(`<style>@font-face{font-family:Kalam;src:url(data:font/woff2;base64,${f('kalam-latin-700-normal.woff2')})}@font-face{font-family:ArchivoB;src:url(data:font/woff2;base64,${f('archivo-black-latin-400-normal.woff2')})}@font-face{font-family:Marker;src:url(data:font/woff2;base64,${f('permanent-marker-latin-400-normal.woff2')})}body{margin:0;overflow:hidden;background:#000}</style><div id=r></div>`);
await p.addScriptTag({content:fs.readFileSync(D+'/lib2.js','utf8')+fs.readFileSync(D+'/shots.js','utf8')+';window.go=t=>{r.innerHTML=frame(t)}'});
await p.evaluate(()=>Promise.all(['Kalam','ArchivoB','Marker'].map(x=>document.fonts.load('40px '+x,'AÉ$'))));
if(mode=='s'){for(const t of a.split(',')){await p.evaluate(t=>go(t),+t);await p.screenshot({path:`${b}/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,type:'jpeg',quality:85})}}
else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-filter_complex','[0]format=gbrp,split[a][b];[b]scale=480:270,gblur=sigma=7,scale=1920:1080:flags=bilinear[c];[a][c]blend=all_mode=screen:all_opacity=0.2,eq=contrast=1.05:saturation=1.08,format=yuv420p','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let i=+a;i<+b;i++){await p.evaluate(t=>go(t),i/24);const s=await p.screenshot({type:'jpeg',quality:94});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await br.close()})();
