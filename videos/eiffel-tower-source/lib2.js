const W=1920,H=1080,K='#17110f';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p;
const es=p=>{p=cl(p);return p*p*(3-2*p)};
const eo=p=>1-Math.pow(1-cl(p),3);
const seg=(t,a,b)=>cl((t-a)/(b-a));
const pop=(t,t0,d=.35)=>{let p=(t-t0)/d;if(p<=0)return 0;if(p>=1)return 1;const c=2.2;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const rnd=n=>{const x=Math.sin(n*127.1+3.3)*43758.5453;return x-Math.floor(x)};
const g=(x,y,s,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})">${c}</g>`;
const P=(d,f='none',w=5,s=K,e='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const R=(x,y,w,h,f,r=0,sw=5,s=K,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const C=(x,y,r,f,sw=5,s=K,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const E=(x,y,a,b,f,sw=5,s=K,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const T=(x,y,s,txt,f=K,font='Kalam',e='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="${font}" text-anchor="middle" ${e}>${txt}</text>`;
const glow=(x,y,r,o=1,id='gw')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${o}"/>`;
const shadow=(x,y,a,b=14)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#000" opacity=".22"/>`;
const flick=t=>.88+.07*Math.sin(t*11)+.05*Math.sin(t*23.7);
const cam=(z,cx,cy,c)=>`<g transform="translate(${W/2} ${H/2}) scale(${z}) translate(${-cx} ${-cy})">${c}</g>`;
const DEFS=`<defs>
<radialGradient id="skin" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffe3bd"/><stop offset=".6" stop-color="#f0c496"/><stop offset="1" stop-color="#c98f62"/></radialGradient>
<radialGradient id="skin2" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffd9c0"/><stop offset=".6" stop-color="#eeb193"/><stop offset="1" stop-color="#c17e62"/></radialGradient>
<radialGradient id="skin3" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#d9a477"/><stop offset=".6" stop-color="#bd855a"/><stop offset="1" stop-color="#8d5c3a"/></radialGradient>
<radialGradient id="gw"><stop offset="0" stop-color="#ffe88a" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc64d" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient>
<radialGradient id="gwh"><stop offset="0" stop-color="#fffbe0" stop-opacity=".95"/><stop offset=".35" stop-color="#fff3a8" stop-opacity=".45"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient>
<radialGradient id="gr"><stop offset="0" stop-color="#ff4a3a" stop-opacity=".8"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="gb"><stop offset="0" stop-color="#4a8bff" stop-opacity=".8"/><stop offset="1" stop-color="#2a5aff" stop-opacity="0"/></radialGradient>
<radialGradient id="vg" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#7cc7d8"/><stop offset="1" stop-color="#e3f6ee"/></linearGradient>
<linearGradient id="sunset" x2="0" y2="1"><stop offset="0" stop-color="#4b2a5e"/><stop offset=".45" stop-color="#d9583f"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
<linearGradient id="night" x2="0" y2="1"><stop offset="0" stop-color="#0c1230"/><stop offset="1" stop-color="#34427a"/></linearGradient>
<linearGradient id="grass" x2="0" y2="1"><stop offset="0" stop-color="#8ccf62"/><stop offset="1" stop-color="#5a9a45"/></linearGradient>
<linearGradient id="iron" x2="1" y2="0"><stop offset="0" stop-color="#b9744a"/><stop offset=".5" stop-color="#9a5a38"/><stop offset="1" stop-color="#6e3d27"/></linearGradient>
<linearGradient id="wood" x2="0" y2="1"><stop offset="0" stop-color="#4a281a"/><stop offset="1" stop-color="#24120d"/></linearGradient>
<linearGradient id="cloth" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset="1" stop-color="#bfa777"/></linearGradient>
<filter id="b6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b14" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
<clipPath id="cl"><rect width="960" height="1080"/></clipPath><clipPath id="cr"><rect x="963" width="957" height="1080"/></clipPath>
<clipPath id="head"><circle r="120"/></clipPath></defs>`;

// ---------- character ----------
const HAIR={
 victor:()=>P('M-121 -8 C-138 -98 -70 -142 0 -138 C70 -142 138 -98 121 -8 C112 -40 100 -62 78 -70 C30 -52 -40 -58 -82 -72 C-102 -56 -112 -36 -121 -8Z','#1d1a20')+P('M-60 -108 C-20 -122 30 -122 60 -108','none',4,'#5b5566'),
 fedora:()=>P('M-120 -20 C-126 -60 -110 -70 -96 -76 L96 -76 C110 -70 126 -60 120 -20 C112 -46 100 -58 84 -62 L-84 -62 C-100 -58 -112 -46 -120 -20Z','#1d1a20')+P('M-92 -82 C-98 -150 -80 -196 -44 -190 C-20 -184 20 -184 44 -190 C80 -196 98 -150 92 -82Z','#3a3542')+P('M-95 -84 C-96 -100 -95 -108 -94 -114 L94 -114 C95 -108 96 -100 95 -84Z','#d3222b')+P('M-172 -66 C-130 -100 130 -100 172 -66 C120 -52 -120 -52 -172 -66Z','#3a3542'),
 bald:()=>P('M-122 14 C-140 -10 -134 -52 -112 -62 C-104 -40 -104 -10 -108 16Z','#8a5a33')+P('M122 14 C140 -10 134 -52 112 -62 C104 -40 104 -10 108 16Z','#8a5a33')+P('M-20 -118 C-14 -146 6 -146 10 -132 M4 -119 C10 -140 28 -140 30 -126','none',4,'#8a5a33')+`<path d="M-62 -78 C-40 -98 -20 -102 0 -102" stroke="#fff" stroke-width="8" opacity=".55" fill="none" stroke-linecap="round"/>`,
 cap:c=>P('M-122 -46 C-130 -128 -50 -152 10 -146 C90 -142 130 -100 122 -46 C60 -66 -60 -66 -122 -46Z',c||'#6b6f52')+P('M40 -60 C90 -66 150 -50 166 -28 C130 -30 90 -36 44 -38Z',c||'#6b6f52'),
 grey:()=>P('M-122 0 C-146 -90 -80 -146 0 -140 C80 -146 146 -90 122 0 C116 -40 90 -80 40 -84 C-20 -76 -90 -70 -122 0Z','#9a968f')+P('M-70 -112 C-50 -120 -20 -122 0 -118','none',4,'#6b6660'),
 ginger:()=>P('M-122 -6 C-140 -110 -60 -150 10 -140 C90 -146 140 -80 122 -6 C104 -50 70 -76 20 -70 C-40 -50 -100 -60 -122 -6Z','#c4622d'),
 kepi:()=>P('M-108 -56 L-96 -150 C-40 -170 40 -170 96 -150 L108 -56Z','#1f3a78')+P('M-108 -62 L-105 -86 L105 -86 L108 -62Z','#c9a13b')+P('M-112 -56 C-60 -76 60 -76 118 -56 C140 -44 130 -30 110 -36 C50 -52 -50 -52 -112 -40Z','#141d38')+C(0,-118,16,'#ffd84d',4),
 conv:()=>P('M-120 -30 C-126 -120 -60 -146 0 -146 C60 -146 126 -120 120 -30 C60 -58 -60 -58 -120 -30Z','#e8e4d8')+[-90,-50,-8,34,74].map(x=>P(`M${x} -${128-Math.abs(x)*.25} L${x+4} -54`,'none',13,'#3b3b46')).join('')+P('M-120 -30 C-126 -120 -60 -146 0 -146 C60 -146 126 -120 120 -30 C60 -58 -60 -58 -120 -30Z')
};
function face(m,t,o){const lx=(o.look||[0,0])[0],ly=(o.look||[0,0])[1],sd=o.seed||1;
 const bl=((t+sd*1.37)%3.1)<.12; let h='';const ex=[-38+lx,46+lx],ey=-2+ly;
 const eye=x=>bl?P(`M${x-12} ${ey} Q${x} ${ey+7} ${x+12} ${ey}`,'none',6):E(x,ey,9,14,K,0)+C(x+3,ey-5,3.5,'#fff',0);
 if(m=='happy') h+=ex.map(x=>P(`M${x-17} ${ey+8} Q${x} ${ey-18} ${x+17} ${ey+8}`,'none',7)).join('');
 else if(m=='shock') h+=ex.map(x=>C(x,ey,24,'#fff',5)+C(x+lx*.2,ey,7,K,0)).join('');
 else if(m=='sus') h+=ex.map(x=>E(x,ey+4,9,8,K,0)+P(`M${x-20} ${ey-4} L${x+20} ${ey-4}`,'none',6)).join('');
 else if(m=='wink') h+=eye(ex[0])+P(`M${ex[1]-17} ${ey-2} Q${ex[1]} ${ey+12} ${ex[1]+17} ${ey-2}`,'none',7);
 else h+=ex.map(eye).join('');
 const br={smile:[-42,-44,-46,-42],grin:[-52,-40,-36,-54],wink:[-58,-54,-32,-32],sus:[-46,-28,-30,-50],worried:[-34,-54,-54,-34],sad:[-32,-50,-50,-32],shock:[-58,-66,-66,-58],happy:[-46,-52,-52,-46],angry:[-50,-28,-28,-50]}[m]||[-44,-46,-46,-44];
 h+=P(`M${ex[0]-24} ${br[0]+ly} Q${ex[0]} ${(br[0]+br[1])/2-8+ly} ${ex[0]+22} ${br[1]+ly}`,'none',7)+P(`M${ex[1]-22} ${br[2]+ly} Q${ex[1]} ${(br[2]+br[3])/2-8+ly} ${ex[1]+24} ${br[3]+ly}`,'none',7);
 const mx=4+lx,my=48+ly, open=o.talk?Math.abs(Math.sin(t*13+sd)*Math.sin(t*5.3+sd))*.9+.12:0;
 if(o.talk) h+=P(`M${mx-26} ${my} Q${mx} ${my-6} ${mx+28} ${my-2} Q${mx+22} ${my+10+34*open} ${mx} ${my+10+36*open} Q${mx-22} ${my+8+30*open} ${mx-26} ${my}Z`,'#7d1420',5);
 else if(m=='grin'||m=='happy') h+=P(`M${mx-42} ${my-6} Q${mx} ${my+4} ${mx+46} ${my-12} Q${mx+36} ${my+44} ${mx} ${my+44} Q${mx-32} ${my+42} ${mx-42} ${my-6}Z`,'#7d1420',5)+P(`M${mx-39} ${my-5} Q${mx} ${my+5} ${mx+43} ${my-11} L${mx+37} ${my+7} Q${mx} ${my+20} ${mx-33} ${my+11}Z`,'#fff',3);
 else if(m=='shock') h+=E(mx,my+14,17,24,'#7d1420',5);
 else if(m=='worried') h+=P(`M${mx-34} ${my+12} q11 -14 22 0 t22 0 t22 0`,'none',6);
 else if(m=='sad'||m=='angry') h+=P(`M${mx-28} ${my+18} Q${mx} ${my-8} ${mx+28} ${my+18}`,'none',6);
 else if(m=='sus') h+=P(`M${mx-22} ${my+10} L${mx+24} ${my+4}`,'none',6);
 else h+=P(`M${mx-30} ${my} Q${mx+4} ${my+26} ${mx+34} ${my-8}`,'none',6);
 const mu=o.mus; if(mu=='thin') h+=P(`M${mx-2} ${my-15} C${mx-16} ${my-22} ${mx-32} ${my-12} ${mx-44} ${my-20} M${mx+4} ${my-15} C${mx+18} ${my-22} ${mx+34} ${my-12} ${mx+48} ${my-22}`,'none',7,'#1d1a20');
 if(mu=='big') h+=P(`M${mx} ${my-20} C${mx-26} ${my-38} ${mx-52} ${my-10} ${mx-68} ${my-16} C${mx-58} ${my+12} ${mx-18} ${my+8} ${mx} ${my-6} C${mx+18} ${my+8} ${mx+58} ${my+12} ${mx+68} ${my-16} C${mx+52} ${my-10} ${mx+26} ${my-38} ${mx} ${my-20}Z`,'#8a5a33',4);
 if(mu=='beard') h+=`<g clip-path="url(#head)">${P('M-122 10 C-90 40 -50 24 -30 26 L36 26 C60 24 94 40 122 10 L122 130 L-122 130Z',o.mc||'#9a968f')}</g>`+P(`M${mx-24} ${my+8} Q${mx} ${my+22} ${mx+26} ${my+6}`,'none',6);
 if(o.glasses) h+=ex.map(x=>C(x,ey,30,'#ffffff44',5)).join('')+P(`M${ex[0]+30} ${ey} L${ex[1]-30} ${ey}`,'none',5);
 if(o.sweat) for(let i=0;i<3;i++){const p=((t*.8+i*.37)%1);h+=P(`M${-92+i*88} ${-60+p*100} q-10 16 0 20 q10 -4 0 -20Z`,'#8fd4ff',3,'#2a6da0',`opacity="${1-p*.6}"`)}
 return h}
const SUIT=(c,o)=>{const v=o.stripes?[-70,-35,0,35,70].map(x=>`<path d="M${x*.7} 110 L${x*1.1} 310" stroke="#ffffff" opacity=".13" stroke-width="3"/>`).join(''):'';
 let b=P('M-58 98 C-96 120 -104 200 -108 312 L108 312 C104 200 96 120 58 98Z',c)+v;
 if(o.conv) return P('M-58 98 C-96 120 -104 200 -108 312 L108 312 C104 200 96 120 58 98Z','#e8e4d8')+[130,180,230,280].map((y,i)=>`<path d="M${-88-i*5} ${y+4} Q0 ${y+22} ${88+i*5} ${y+4}" stroke="#3b3b46" stroke-width="20" fill="none"/>`).join('')+P('M-58 98 C-96 120 -104 200 -108 312 L108 312 C104 200 96 120 58 98Z');
 b+=P('M-34 104 L0 210 L34 104Z','#fbf6ea',4)+(o.bow?P('M0 126 L-26 112 L-26 142Z M0 126 L26 112 L26 142Z',o.tie||'#d3222b',4):P('M-9 118 L9 118 L13 180 L0 200 L-13 180Z',o.tie||'#d3222b',4));
 b+=P('M-40 100 L-58 160 L-8 226','none',5)+P('M40 100 L58 160 L8 226','none',5)+(o.hank?P('M48 176 l10 -16 l8 12 l12 -10 l2 18Z','#d3222b',3):'')+C(0,250,5,K,0)+C(0,280,5,K,0);
 return b};
function ch(o,t){const sd=o.seed||1,bob=Math.sin(t*2.6+sd*2)*4*(o.bob??1),tilt=(o.tilt||0)+Math.sin(t*1.7+sd)*1.6;
 let s='';const arm=(a,side)=>{if(!a)return'';const sx=side*80,sy=158,[hx,hy,bx=0,by=40]=a;const mx=(sx+hx)/2+bx,my=(sy+hy)/2+by;
  const an=Math.atan2(hy-my,hx-mx)*180/Math.PI;
  return P(`M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}`,'none',13)+(a[4]?'':g(hx,hy,1,an,P('M0 0 L20 -13 M0 0 L25 0 M0 0 L19 13','none',8)))};
 if(o.legs!==undefined&&o.legs!==false){const r=o.legs;const L=(x,ph)=>{if(r===true)return P(`M${x} 308 L${x} 430 l${x<0?-26:26} 0`,'none',13);const a=Math.sin(ph),b=Math.cos(ph);return P(`M${x} 306 Q${x+a*50+22} ${360-10*b} ${x+a*92} ${428-Math.max(0,b)*62} l26 ${-6*b}`,'none',13)};
  s+=L(-36,r)+L(36,r+Math.PI)}
 const front=(o.aL&&!o.aLb?arm(o.aL,-1):'')+(o.aR&&!o.aRb?arm(o.aR,1):'');
 s+=(o.aLb?arm(o.aLb,-1):'')+(o.aRb?arm(o.aRb,1):'')+SUIT(o.suit||'#2b2833',o);
 const hd=C(0,0,120,`url(#${o.skin||'skin'})`,6)+`<path d="M-88 72 A114 114 0 0 0 112 -22 A132 132 0 0 1 -88 72Z" fill="#ffe08a" opacity="${o.warm?.75:.4}"/><path d="M-104 -36 A110 110 0 0 0 -70 84 A150 150 0 0 1 -104 -36Z" fill="#8a4a2a" opacity=".22"/>`+face(o.m||'smile',t,o)+HAIR[o.hair||'victor'](o.hc);
 s+=`<g transform="translate(${o.hx||0} ${bob+(o.hy||0)}) rotate(${tilt})">${hd}</g>`+front+(o.over||'');
 return `<g transform="translate(${o.x} ${o.y}) scale(${(o.flip?-1:1)*o.s} ${o.s}) rotate(${o.rot||0})">${s}</g>`}
const VIC={hair:'victor',mus:'thin',suit:'#2b2a3a',stripes:1,hank:1,tie:'#d3222b',seed:1};
const POI={hair:'bald',mus:'big',suit:'#7a5230',bow:1,tie:'#2f6b4f',skin:'skin2',seed:2.3};
// ---------- props ----------
function tower(o={}){const f=o.f||'url(#iron)',lw=o.lw||5,c=o.c||K;let s='';
 const body='M-14 -900 L14 -900 C24 -640 50 -470 96 -330 L104 -290 L-104 -290 L-96 -330 C-50 -470 -24 -640 -14 -900Z';
 const low='M-112 -290 L112 -290 L150 -160 L290 0 L172 0 C160 -92 90 -130 0 -130 C-90 -130 -160 -92 -172 0 L-290 0 L-150 -160Z';
 let x='';for(let i=0;i<11;i++){const y0=-870+i*52,y1=y0+52,w=y=>14+Math.pow((y+900)/610,2.1)*84;x+=`M${-w(y0)} ${y0} L${w(y1)} ${y1} M${w(y0)} ${y0} L${-w(y1)} ${y1} `}
 for(let i=0;i<4;i++){const a=-112-i*42,b=-60-i*30;x+=`M${a} ${-280+i*68} L${b-20} ${-212+i*68} M${b} ${-280+i*68} L${a-36} ${-212+i*68} M${-a} ${-280+i*68} L${-b+20} ${-212+i*68} M${-b} ${-280+i*68} L${-a+36} ${-212+i*68} `}
 s+=P('M0 -900 L0 -990','none',8,c)+P(body,f,lw,c)+P(low,f,lw,c)+`<path d="${x}" stroke="${c}" stroke-width="3.5" opacity=".55" fill="none"/>`+R(-24,-918,48,26,f,4,lw,c)+R(-68,-566,136,24,f,4,lw,c)+R(-130,-306,260,30,f,4,lw,c)+R(-176,-168,352,24,f,4,lw,c)+P('M-300 0 L-160 0 M160 0 L300 0','none',14,c);
 if(o.rust) s+=[[-20,-420,26],[30,-520,16],[-90,-230,30],[110,-220,24],[-190,-70,28],[210,-60,34],[10,-690,12],[60,-350,20]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#e8772e" opacity=".8"/><circle cx="${a+6}" cy="${b+4}" r="${r*.5}" fill="#a33d12" opacity=".8"/>`).join('');
 return s}
const cloud=(x,y,s)=>g(x,y,s,0,P('M-90 30 C-130 26 -118 -22 -76 -16 C-70 -56 -14 -64 4 -34 C32 -58 82 -34 74 -4 C112 -4 112 30 84 30Z','#fff',4));
const house=(x,y,w,h,c,r)=>R(x,y-h,w,h,c,0,4)+P(`M${x-12} ${y-h} L${x+20} ${y-h-60} L${x+w-20} ${y-h-60} L${x+w+12} ${y-h}Z`,r,4)+[0,1,2].map(i=>[0,1].map(j=>R(x+w*(.14+.28*i),y-h+26+j*78,w*.17,46,'#a9d5e6',0,3)).join('')).join('')+R(x+w*.7,y-h-92,24,34,'#a4543a',0,4);
const paris=(y,o=1)=>`<g opacity="${o}">`+[[0,230,210,'#ecd9b2','#5d7186'],[250,200,250,'#e4c9a4','#6b7f92'],[480,260,190,'#f2e4c6','#54687c'],[1290,220,230,'#ecd9b2','#5d7186'],[1530,210,270,'#e4c9a4','#6b7f92'],[1760,230,200,'#f2e4c6','#54687c']].map(a=>house(a[0],y,a[1],a[2],a[3],a[4])).join('')+'</g>';
const tree=(x,y,s)=>g(x,y,s,0,R(-10,-60,20,70,'#6b4426',0,5)+P('M-70 -60 C-120 -90 -90 -150 -60 -150 C-60 -210 50 -220 60 -156 C110 -150 110 -80 66 -60 C30 -44 -40 -44 -70 -60Z','#3f8a4e',5)+`<path d="M-40 -140 Q-20 -170 10 -170" stroke="#7fc37e" stroke-width="7" fill="none" stroke-linecap="round"/>`);
const sign=(w,h,l,c='#d3222b',sz=70)=>R(-w/2,-h/2,w,h,'#fffaf0',10,7)+C(-w/2+18,-h/2+18,5,'#888',2)+C(w/2-18,-h/2+18,5,'#888',2)+l.map((x,i)=>T(0,(i-(l.length-1)/2)*sz*1.02+sz*.33,sz,x,c)).join('');
const stamp=(l,sz=110,c='#d3222b')=>{const w=l.length*sz*.72+50;return `<g>${R(-w/2,-sz*.72,w,sz*1.44,'#fffaf0ee',12,10,c)}${T(0,sz*.36,sz,l,c,'ArchivoB')}</g>`};
const bill=(r=0)=>g(0,0,1,r,R(-46,-24,92,48,'#9fd49a',5,4)+C(0,0,14,'#6fb06c',3)+R(-38,-17,76,34,'none',3,2,'#3c7a45'));
const cash=(x,y,n,s=1)=>g(x,y,s,0,Array.from({length:n},(_,i)=>g((rnd(i)*8-4),-i*13,1,0,P('M-60 0 L-40 -16 L60 -16 L44 0Z M-60 0 L44 0 L44 11 L-60 11Z M44 0 L60 -16 L60 -5 L44 11Z','#9fd49a',3.5)+P('M-14 -15 L4 -15 L-4 1 L-4 11 L-20 11 L-20 0Z','#fff6d0',2))).join(''));
const suitcase=(open,s=1)=>open?P('M-130 -10 L-112 -120 L112 -120 L130 -10Z','#6a3d20',6)+P('M-108 -20 L-96 -106 L96 -106 L108 -20Z','#caa06a',4)+[-66,0,66].map(x=>cash(x,-4,4,.5)).join('')+R(-134,-8,268,70,'#8a5230',10,6)+R(-20,-2,40,22,'#ffd84d',4,4):P('M-34 -62 Q-34 -92 0 -92 Q34 -92 34 -62','none',10)+R(-110,-62,220,130,'#8a5230',14,6)+P('M-110 -14 L110 -14','none',5)+R(-70,-26,26,26,'#ffd84d',4,4)+R(44,-26,26,26,'#ffd84d',4,4);
const candle=(x,y,t,s=1)=>g(x,y,s,0,glow(0,-70,330,flick(t))+R(-46,-70,92,80,'#ffe88a66',12,5)+R(-20,-46,40,56,'#fff7dd',5,4)+P(`M0 -46 C-15 -62 -4 -76 ${Math.sin(t*9)*4} -92 C10 -76 14 -60 0 -46Z`,'#ffb52e',3,'#e8772e'));
const roses=(x,y,s)=>g(x,y,s,0,[[-40,0],[0,-10],[40,0],[-60,-34],[-20,-46],[22,-46],[62,-34],[0,-80]].map(([a,b])=>P(`M${a} ${b} L${a*.2} 70`,'none',4,'#3f8a4e')+C(a,b,24,'#e33b3b',4)+P(`M${a-9} ${b+2} q8 -14 16 -2 q-4 12 -12 6`,'none',3,'#8d1420')).join(''));
const glass=(x,y,s,r=0)=>g(x,y,s,r,P('M0 0 L0 -70','none',7,'#f5efe0')+E(0,2,32,7,'#f5efe0',4)+P('M-34 -170 L34 -170 C40 -110 22 -72 0 -70 C-22 -72 -40 -110 -34 -170Z','#ffffff2a',4)+P('M-35 -128 L35 -128 C32 -92 18 -74 0 -73 C-18 -74 -32 -92 -35 -128Z','#a51631',0)+P('M-22 -156 Q-28 -120 -18 -100','none',5,'#ffffffaa'));
const steak=(x,y)=>g(x,y,1,0,E(0,0,120,24,'#fffaf0',5)+E(0,-3,86,15,'none',2.5,'#b8a888')+P('M-48 -8 C-50 -38 50 -38 50 -6 C30 6 -30 6 -48 -8Z','#7a3018',5)+C(66,-6,9,'#e33b3b',3)+C(76,2,8,'#ffc23d',3));
const bubble=(w,h,c,dir=1)=>P(`M${-w/2} ${-h/2+30} Q${-w/2} ${-h/2} ${-w/2+30} ${-h/2} L${w/2-30} ${-h/2} Q${w/2} ${-h/2} ${w/2} ${-h/2+30} L${w/2} ${h/2-30} Q${w/2} ${h/2} ${w/2-30} ${h/2} L${dir*40+26} ${h/2} L${dir*90} ${h/2+58} L${dir*40-34} ${h/2} L${-w/2+30} ${h/2} Q${-w/2} ${h/2} ${-w/2} ${h/2-30}Z`,'#fffdf6',6)+c;
const burst=(x,y,p,r=150,c='#ffd84d')=>p<=0||p>=1?'':Array.from({length:10},(_,i)=>{const a=i*Math.PI/5+.2,r0=r*(.7+p*.7),r1=r0+r*.35*(1-p);return P(`M${x+Math.cos(a)*r0} ${y+Math.sin(a)*r0} L${x+Math.cos(a)*r1} ${y+Math.sin(a)*r1}`,'none',9,c)}).join('');
const split=(a,b,p)=>{const e=es(p),z=mix(2,1,e),cx=mix(960,480,e);return `<g transform="translate(${cx} 540) scale(${z}) translate(-480 -540)"><g clip-path="url(#cl)">${a}</g></g>`+(e<=0?'':`<g transform="translate(${(1-e)*960} 0)"><g clip-path="url(#cr)">${b}</g><path d="M960 -60 V1140" stroke="${K}" stroke-width="7"/></g>`)};
const popg=(x,y,p,r,c)=>p<=0?'':g(x,y,p,r,c);
const slam=(t,t0,x,y,r,c)=>t<t0?'':g(x,y,mix(2.6,1,eo((t-t0)/.16)),r,`<g opacity="${cl((t-t0)/.08)}">${c}</g>`);
const sun=(x,y)=>glow(x,y,330,.95,'gwh')+C(x,y,62,'#ffee7a',5);
const wallR=(c='url(#wood)')=>R(-100,-100,2200,1300,c,0,0)+[0,1,2,3,4,5,6,7].map(i=>R(40+i*250,120,190,560,'#00000022',4,4,'#120806')).join('')+R(-100,700,2200,26,'#5b3322',0,4);
const nightwin=(x,y,w,h,t)=>R(x,y,w,h,'url(#night)',0,8,'#7a5a2a')+[0,1,2,3,4,5,6,7,8].map(i=>C(x+20+rnd(i)*(w-40),y+20+rnd(i+20)*(h*.6),2.5+rnd(i+9)*2,'#fff',0,K,`opacity="${.5+.5*Math.sin(t*3+i)}"`)).join('')+g(x+w*.5,y+h-4,.26*h/300,0,tower({f:'#1a2148',c:'#0c1230',lw:6}))+P(`M${x+w/2} ${y} V${y+h}`,'none',7,'#7a5a2a')+P(`M${x-60} ${y-30} C${x-20} ${y+h*.4} ${x-10} ${y+h} ${x-50} ${y+h+60} L${x-110} ${y+h+60} L${x-110} ${y-30}Z M${x+w+60} ${y-30} C${x+w+20} ${y+h*.4} ${x+w+10} ${y+h} ${x+w+50} ${y+h+60} L${x+w+110} ${y+h+60} L${x+w+110} ${y-30}Z`,'#a3121f',5);
const paper=(w,h,c)=>R(-w/2,-h/2,w,h,'#f7efdb',6,6)+c;
const lines=(x,y,w,n,gp=20)=>Array.from({length:n},(_,i)=>`<path d="M${x} ${y+i*gp} h${w*(i==n-1?.6:1)}" stroke="#8d8372" stroke-width="5"/>`).join('');
const chair=(x,y,s=1)=>g(x,y,s,0,P('M-150 420 L-150 -40 C-150 -130 150 -130 150 -40 L150 420Z','#8d1420',7)+[-90,-45,0,45,90].map(a=>C(a,-84+Math.abs(a)*.22,6,'#ffd84d',2)).join(''));
const Tx=T;
