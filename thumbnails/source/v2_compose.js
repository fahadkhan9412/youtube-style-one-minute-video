const {chromium}=require('playwright'),fs=require('fs');const F='../../cartoon-video-pro/assets/fonts/archivo-black-latin-400-normal.woff2';
const b64=f=>fs.readFileSync(f).toString('base64');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});
const s=1382/2576, im=`<image href="data:image/png;base64,${b64('artwork_v2.png')}" width="2576" height="1449"/>`;
await p.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b64(F)})}body{margin:0}</style>
<svg width="1280" height="720" style="filter:contrast(1.1) saturate(1.2)"><defs>
<radialGradient id="v" cx=".56" cy=".55" r=".72"><stop offset=".5" stop-color="#050208" stop-opacity="0"/><stop offset="1" stop-color="#050208" stop-opacity=".82"/></radialGradient>
<linearGradient id="t" x2="0" y2="1"><stop offset="0" stop-color="#05030a" stop-opacity=".95"/><stop offset=".5" stop-color="#05030a" stop-opacity=".72"/><stop offset="1" stop-color="#05030a" stop-opacity="0"/></linearGradient>
<radialGradient id="gr"><stop offset="0" stop-color="#4dff3a" stop-opacity=".6"/><stop offset="1" stop-color="#1fd01a" stop-opacity="0"/></radialGradient>
<radialGradient id="go"><stop offset="0" stop-color="#ffb63a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a1a" stop-opacity="0"/></radialGradient>
<linearGradient id="pp" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d9c8ac"/></linearGradient></defs>
<g transform="translate(-72 74) scale(${s})"><g transform="scale(1 -1)">${im}</g>${im}
<g transform="translate(1034 352) rotate(27)"><path d="M-22 0 L26 -58 H318 V66 H26Z" fill="#000" opacity=".4" transform="translate(8 14)"/><path d="M-22 0 L26 -58 H318 V66 H26Z" fill="url(#pp)" stroke="#160d0a" stroke-width="7" stroke-linejoin="round"/><circle cx="16" cy="2" r="10" fill="#2a1a10"/><text x="178" y="35" text-anchor="middle" font-family="A" font-size="90" fill="#d3222b">SOLD</text></g>
<path d="M930 290 C926 330 990 356 1048 362" fill="none" stroke="#e8d2a0" stroke-width="5"/>
<path d="M1712 652 C1738 634 1766 628 1806 604 C1790 634 1758 652 1714 660Z M1668 654 C1650 652 1634 648 1614 634 C1626 660 1648 668 1666 664Z" fill="#17100e"/></g>
<g style="mix-blend-mode:screen"><ellipse cx="940" cy="660" rx="250" ry="200" fill="url(#gr)"/><ellipse cx="440" cy="400" rx="230" ry="300" fill="url(#go)"/></g>
<rect width="1280" height="720" fill="url(#v)"/><rect width="1280" height="190" fill="url(#t)"/>
<text x="640" y="107" text-anchor="middle" font-family="A" font-size="106" textLength="1130" lengthAdjust="spacingAndGlyphs" stroke="#080305" stroke-width="16" stroke-linejoin="round" paint-order="stroke"><tspan fill="#ff3b30">HE DIDN'T</tspan><tspan fill="#fff"> OWN IT</tspan></text></svg>`);
await p.evaluate(()=>document.fonts.load('40px A'));await p.waitForTimeout(500);await p.screenshot({path:'out_v2.png'});await b.close()})()
