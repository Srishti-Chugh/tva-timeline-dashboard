// TVA Timeline Monitor: an unofficial, fan-made explainer. See README.md.
function start(DATA){
const T={br:["Branch","br"],cr:["Crossing","cr"],de:["Destruction","de"],sy:["System shift","sy"]};
const CAT={BRANCH:"br",CROSSING:"cr",DESTRUCTION:"de",SYSTEM_SHIFT:"sy"};
const FL={br:"Divergent timelines exist",cr:"Cross-universe contact",de:"Timelines lost or at risk",sy:"Multiverse structure altered",sac:"Sacred Timeline broken",ygg:"Yggdrasil formed"};
const AV={"TVA-001":["Avengers","#c28a1b","A"],"TVA-002":["Loki","#2e8b57","L"],"TVA-003":["Steve Rogers","#2f5fa8","S"],"TVA-004":["Hunter B-15","#d9731b","B"],"TVA-005":["Sylvie","#3fa66b","S"],"TVA-006":["Infinite Ultron","#8a96a3","U"],"TVA-007":["Wanda","#b3262e","W"],"TVA-008":["Peter Parker","#c0392b","P"],"TVA-009":["Doctor Strange","#7a2f2f","D"],"TVA-010":["America Chavez","#3b82c4","C"],"TVA-011":["Sinister Strange","#5b3a8c","D"],"TVA-012":["Kamala Khan","#8e44ad","K"],"TVA-013":["Monica Rambeau","#1ba1a8","M"],"TVA-014":["Kang","#4b6cb7","K"],"TVA-015":["Victor Timely","#8b6b3e","V"],"TVA-016":["Loki","#2e8b57","L"],"TVA-017":["Mr. Paradox","#d9731b","P"],"TVA-018":["Cassandra Nova","#7a2f7a","N"],"TVA-019":["Samuel Sterns","#3f8f5a","S"],"TVA-020":["Reed Richards","#2f5fa8","R"]};
const WD={"TVA-001":["The stones stay put and 2014 Thanos is still a threat.","Time splits into new branches, including one where 2014 Thanos and his army are gone."],"TVA-002":["Loki is beaten in 2012 and taken back to Asgard.","Loki escapes with the Tesseract and is picked up by the TVA."],"TVA-003":["The stones and Mjolnir go back to their proper times.","Steve stays in the past and lives his life with Peggy."],"TVA-015":["Victor Timely never exists.","Timely exists in 1868 and is groomed as a successor; the branch is later pruned."]};
const PHS={1:["Steve Rogers","assets/photos/steve-rogers.jpg"],2:["Loki","assets/photos/loki.jpg"],3:["Sylvie","assets/photos/sylvie.jpg"],4:["Ultron","assets/photos/ultron.jpg"],5:["Wanda","assets/photos/wanda.jpg"],6:["Doctor Strange","assets/photos/doctor-strange.jpg"],7:["America Chavez","assets/photos/america-chavez.jpg"],8:["Kamala Khan","assets/photos/kamala-khan.jpg"],9:["Monica Rambeau","assets/photos/monica-rambeau.jpg"],10:["Kang","assets/photos/kang.jpg"],11:["Victor Timely","assets/photos/victor-timely.jpg"],12:["Deadpool","assets/photos/deadpool.jpg"],13:["Cassandra Nova","assets/photos/cassandra-nova.jpg"],14:["Samuel Sterns","assets/photos/samuel-sterns.jpg"],15:["Reed Richards","assets/photos/reed-richards.jpg"]};
const PH={"TVA-001":PHS[1],"TVA-002":PHS[2],"TVA-003":PHS[1],"TVA-004":PHS[2],"TVA-005":PHS[3],"TVA-006":PHS[4],"TVA-007":PHS[5],"TVA-008":PHS[6],"TVA-009":PHS[6],"TVA-010":PHS[7],"TVA-011":PHS[6],"TVA-012":PHS[8],"TVA-013":PHS[9],"TVA-014":PHS[10],"TVA-015":PHS[11],"TVA-016":PHS[2],"TVA-017":PHS[12],"TVA-018":PHS[13],"TVA-019":PHS[14],"TVA-020":PHS[15]};
const PHOK={};
Object.values(PHS).forEach(p=>{const im=new Image();im.onload=()=>{PHOK[p[1]]=1;if(typeof render=="function")render()};im.src=p[1]});
const E=DATA.events.map(e=>({id:e.id,q:e.sequence,ls:e.leads_to,cb:e.caused_by,t:e.title,s:e.source_project,k:CAT[e.category],st:e.status,re:e.affected_realities,c:e.caused_by.map(x=>+x.slice(4)),f:[CAT[e.category]].concat(e.id=="TVA-005"?["sac"]:e.id=="TVA-016"?["ygg"]:[]),p:AV[e.id]||["Operator","#888","?"],d:e.summary,w:WD[e.id]}));
const MODEL={w:0.85,leak:0.03,N:3000,r:0.000012,cap:100,edges:{}};
const $=id=>document.getElementById(id),X=k=>70+k*64;
function sim(x,s){
 const n=E.length,cnt=new Array(n).fill(0),fc={};Object.keys(FL).forEach(f=>fc[f]=0);
 let seed=12345;const rnd=()=>{let t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 for(let r=0;r<MODEL.N;r++){
  const h=new Array(n).fill(false),fl={};
  for(let k=0;k<n;k++){
   const e=E[k],lu=rnd(),su=rnd();let on=e.c.length==0||lu<MODEL.leak;
   e.c.forEach(c=>{const u=rnd();if(h[c-1]&&u<(MODEL.edges[c+">"+(k+1)]??MODEL.w))on=true});
   if(k==x)on=su<s;
   h[k]=on;if(on){cnt[k]++;e.f.forEach(f=>fl[f]=1)}
  }
  for(const f in fl)fc[f]++;
 }
 return{p:cnt.map(c=>c/MODEL.N),f:Object.fromEntries(Object.keys(fc).map(f=>[f,fc[f]/MODEL.N]))};
}
const BASE=sim(-1,0);
let mode="story",i=0,sel=null,R=new Set(),cmp=null,timer=null,M=null,cxk=null,S=0,fc="ALL",fr="ALL";
const whatIf=k=>{cxk=k;M=sim(k,S);const r=new Set([k]);E.forEach((e,j)=>{if(j!=k&&M.p[j]<0.5*BASE.p[j])r.add(j)});return r};
const fl=skip=>{const s=new Set();E.forEach((e,k)=>{if((mode=="explore"||k<=i)&&!(skip&&R.has(k)))e.f.forEach(f=>s.add(f))});return s};
const fig=p=>`<svg viewBox="0 0 56 76" width="56" height="76" aria-hidden="true"><circle cx="28" cy="13" r="10" fill="${p[1]}"/><rect x="16" y="26" width="24" height="28" rx="7" fill="${p[1]}"/><path d="M17 30L7 48M39 30L49 48M23 54v18M33 54v18" stroke="${p[1]}" stroke-width="6" stroke-linecap="round" fill="none"/><text x="28" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${p[2]}</text></svg>`;
const VW=1376,VH=300,Y0=135,INC=["TVA-011","TVA-019"];
const rs=q=>{let t=q;return()=>{t=(t*9301+49297)%233280;return t/233280}};
const bez=(p,t)=>{const u=1-t;return[u*u*u*p[0]+3*u*u*t*p[2]+3*u*t*t*p[4]+t*t*t*p[6],u*u*u*p[1]+3*u*u*t*p[3]+3*u*t*t*p[5]+t*t*t*p[7]]};
const bt=(p,t)=>{const u=1-t;return[3*u*u*(p[2]-p[0])+6*u*t*(p[4]-p[2])+3*t*t*(p[6]-p[4]),3*u*u*(p[3]-p[1])+6*u*t*(p[5]-p[3])+3*t*t*(p[7]-p[5])]};
const is616=n=>n.indexOf("Earth-616")==0;
function chaos(x0,x1){const r=rs(7);let s="";
 for(let j=0;j<30;j++){const sd=r()<.5?-1:1,xs=x0+(x1-x0)*Math.pow(r(),.6),ys=Y0+sd*(55+r()*60),xe=Math.min(xs+70+r()*90,x1+14),yt=Y0+sd*(2+r()*8);let d="";
  for(let t=0;t<=1.001;t+=.2)d+=(t?"L":"M")+(xs+(xe-xs)*t).toFixed(1)+" "+(ys+(yt-ys)*Math.pow(t,1.4)+(r()-.5)*12).toFixed(1);
  s+=`<path d="${d}" class="ch" style="animation-delay:${(r()*2).toFixed(2)}s"/>`}
 return s}
function jit(x0,x1){const r=rs(3);let d=`M${x0} ${Y0}`;for(let x=x0+8;x<x1;x+=8)d+=`L${x} ${(Y0+(r()-.5)*9).toFixed(1)}`;return d+`L${x1} ${Y0}`}
const tr2=(x,y,l,a,d)=>{if(!d)return"";const x2=x+l*Math.cos(a),y2=y+l*Math.sin(a);return`M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`+tr2(x2,y2,l*.74,a-.55,d-1)+tr2(x2,y2,l*.74,a+.55,d-1)};
function nodeS(e,x,rm){
 if(rm)return `<circle cx="${x}" cy="${Y0}" r="12" class="rmn"/>`;
 if(INC.includes(e.id))return `<polygon points="${x},${Y0-15} ${x+14},${Y0+10} ${x-14},${Y0+10}" class="wt"/>`;
 if(e.k=="sy")return `<rect x="${x-10}" y="${Y0-10}" width="20" height="20" transform="rotate(45 ${x} ${Y0})" class="f-sy"/>`;
 return `<circle cx="${x}" cy="${Y0}" r="12" class="f-${e.k}"/>`}
function tree(){
 const n=E.length,last=mode=="explore"?n-1:i,cur=mode=="explore"?sel:i,rw=mode=="explore"?VW:Math.min(VW,X(last)+34);
 const i5=E.findIndex(e=>e.id=="TVA-005"),i16=E.findIndex(e=>e.id=="TVA-016"),a=X(i5),b=X(i16);
 let s=`<defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#FFB000" stop-opacity="0"/><stop offset=".5" stop-color="#FFB000" stop-opacity=".3"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></linearGradient><linearGradient id="cgg" x1="0" x2="1"><stop offset="0" stop-color="#00FF66" stop-opacity="0"/><stop offset=".5" stop-color="#00FF66" stop-opacity=".3"/><stop offset="1" stop-color="#00FF66" stop-opacity="0"/></linearGradient><clipPath id="rv"><rect x="0" y="0" width="${rw}" height="${VH}"/></clipPath></defs><rect x="0" y="2" width="${VW}" height="4" class="rb"/><rect x="0" y="${VH-6}" width="${VW}" height="4" class="rb"/><line x1="10" x2="${VW-10}" y1="${Y0}" y2="${Y0}" class="tr0"/>`;
 s+=`<g clip-path="url(#rv)"><line x1="10" x2="${a}" y1="${Y0}" y2="${Y0}" class="sac"/><text x="14" y="${Y0-12}" class="lb">SACRED TIMELINE</text>${chaos(a,b)}<path d="${jit(a,b)}" class="jt"/><line x1="${b}" x2="${VW-12}" y1="${Y0}" y2="${Y0}" class="tg"/><path d="${[.9,1.0].length?[b+50,b+130,b+210].map(q=>tr2(q,Y0,56,-1,3)+tr2(q,Y0,56,1,3)).join(""):""}" class="tg2"/><text x="${b+14}" y="22" class="lb gl2">YGGDRASIL</text></g>`;
 E.forEach((e,k)=>{
  if(k>last)return;
  const x=X(k),rm=R.has(k);let g="";
  if(e.k=="sy")g+=`<rect x="${x-6}" y="0" width="12" height="${VH}" fill="url(#${e.id=="TVA-016"?"cgg":"cg"})"/><rect x="${x-6}" y="0" width="12" height="5" fill="#fff" opacity=".5"><animate attributeName="y" from="0" to="${VH}" dur="2.6s" repeatCount="indefinite"/></rect><text x="${x}" y="16" text-anchor="middle" class="lb">${e.id}</text>`;
  if(e.k=="br"){
   const ext=e.st!="PRUNED",pf=e.st!="ACTIVE";let l="";
   if(ext){const L=k==0?100:122,y1=Y0+L,d=`M${x} ${Y0}L${x+L} ${y1}H${VW-16}`;l+=`<path d="${d}" class="bl"/><path d="${d}" class="hit"/><text x="${x+L+8}" y="${y1-7}" class="lb">${rm?"--PRUNED TIMELINE--":e.re[e.re.length-1]}</text>`}
   if(pf){const m=36,dy=ext?-m:m,xe=x+m,ye=Y0+dy;l+=`<path d="M${x} ${Y0}L${xe} ${ye}" class="bl"/><path d="M${xe-6} ${ye-6}l12 12m0-12l-12 12" class="xm"/>`}
   g+=`<g data-l="${k}" class="lane">${l}</g>`}
  if(e.k=="cr"){
   const sd=k%2?1:-1,o=e.re[0],dn=e.re[1]||o,yo=is616(o)?Y0:Y0+sd*64,yd=is616(dn)?Y0:(is616(o)?Y0+sd*64:Y0-sd*64),p=[x-24,yo,x+16,yo,x-16,yd,x+24,yd],m=bez(p,.5);
   [[o,yo],[dn,yd]].forEach(q=>{if(q[1]!=Y0)g+=`<line x1="${x-38}" x2="${x+38}" y1="${q[1]}" y2="${q[1]}" class="trk"/><text x="${x}" y="${q[1]+(q[1]>Y0?14:-6)}" text-anchor="middle" class="lb">${q[0].toUpperCase().slice(0,16)}</text>`});
   g+=`<line x1="${x}" y1="${Y0}" x2="${m[0].toFixed(1)}" y2="${m[1].toFixed(1)}" class="trk"/><path d="M${p[0]} ${p[1]}C${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}" class="arc ${/ACTIVE/.test(e.st)?"flow":""}"/>`;
   [.3,.55,.8].forEach(t=>{const q=bez(p,t),v=bt(p,t);g+=`<polygon points="-6,-4.5 6,0 -6,4.5" transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(Math.atan2(v[1],v[0])*180/Math.PI).toFixed(0)})" class="arh"/>`})}
  if(e.k=="de"){
   const r=rs(k*17+5),inc=INC.includes(e.id),amp=inc?22:38;let d=`M${x-26} ${Y0}`;
   for(let j=1;j<=9;j++)d+=`L${(x-26+j*5.8).toFixed(1)} ${(Y0+(j%2?-1:1)*amp*Math.sin(Math.PI*j/10)*(.5+r()*.7)).toFixed(1)}`;
   g+=`<rect x="${x-30}" y="${Y0-46}" width="60" height="92" class="gz"/>`;
   for(let j=0;j<7;j++)g+=`<rect x="${(x-28+r()*12).toFixed(1)}" y="${Y0-42+j*13}" width="${(18+r()*30).toFixed(1)}" height="2" class="gb"/>`;
   g+=`<path d="${d}L${x+30} ${Y0}" class="sp"/>`;
   if(inc){const dd=(u,c)=>`M${x-70} ${Y0+u*30}Q${x} ${Y0+c} ${x+70} ${Y0+u*30}`;
    g+=[-1,1].map(u=>`<path d="${dd(u,-u*26)}" class="inl"><animate attributeName="d" values="${dd(u,u*30)};${dd(u,-u*26)};${dd(u,-u*26)};${dd(u,u*30)}" keyTimes="0;.5;.8;1" dur="3.2s" repeatCount="indefinite"/></path>`).join("")}
   if(e.st=="AVERTED")g+=`<circle cx="${x}" cy="${Y0}" r="29" class="ring2"/>`}
  g+=`<g class="nd">${nodeS(e,x,rm)}${k==cur?`<circle cx="${x}" cy="${Y0}" r="21" class="ring"/>`:""}<text x="${x}" y="${Y0+(INC.includes(e.id)?7:4)}" text-anchor="middle" class="nn ${rm||INC.includes(e.id)?"nx":""}">${rm?"×":k+1}</text></g>`;
  s+=`<g data-k="${k}" class="ev ${k==cur?"sel":""} ${rm?"rm":""} ${match(e)?"":"dim"}">${g}</g>`;
 });
 return s;
}
function card(){
 const k=mode=="story"?i:sel;
 if(k==null)return `<div class="fh"><span>Case file</span><span class="tag t-co">Explore</span></div><div class="fb"><h2>Choose an event</h2><p>Tap any event on the monitor, then cancel it to see what the model says happens next.</p></div>`;
 const e=E[k],rm=R.has(k),ty=T[e.k];
 let b="";
 if(mode=="explore"&&!rm)b=`<button class="b" data-a="cx">Cancel this event</button> `;
 if(mode=="explore"&&R.size)b+=`<button class="b g" data-a="rs">Reset</button>`;
 return `<div class="fh"><span>Case file EVT-${String(k+1).padStart(2,"0")}</span><span class="tag t-${ty[1]}">${ty[0]}</span></div><div class="fb"><div class="id"><div class="av">${fig(e.p)}</div><div><h2>${e.t}</h2><p class="mut sm" style="margin:0">${e.s}</p></div></div><p class="sm"><b>Subject:</b> ${e.p[0]} · <b>Status:</b> ${rm?"Pruned in this scenario":e.st.replace(/_/g," ")}</p><p class="mut sm">${e.re.join(" · ")}</p>${e.k=="br"&&!rm&&mode=="story"?`<p class="al">Nexus event: a new branch just opened. Hover or tap the branch to compare worlds.</p>`:""}<p>${rm?"This event never happened, so it is removed from the timeline.":e.d}</p>${e.n?`<p class="mut sm">${e.n}</p>`:""}${e.c.length?`<p class="mut sm">Depends on: ${e.c.map(x=>"#"+x).join(", ")} (my reading)</p>`:""}${b}</div>`;
}
const MMI="assets/miss-minutes.webp";
const mm=t=>`<div class="mm"><img src="${MMI}" alt="Miss Minutes clock mascot" width="84" onerror="this.style.display='none'"><div class="sb">${t}</div></div>`;
const bdc=t=>/^(PRUNED|ACTIVE_THREAT|WARNING)$/.test(t)?"no":/^(PARTIALLY_PRUNED|REVERSED|SEALED_WITH_STRANDED_AGENT)$/.test(t)?"mid":t=="COMPLETED"?"info":"ok";
const bd=t=>`<span class="bd bd-${bdc(t)}">${t.replace(/_/g," ")}</span>`;
const PR={"TVA-005":["Sacred Timeline enforced. The TVA prunes any branch the moment it appears, so there is one path and one outcome.","No authority prunes anything. Branching is unchecked and the Sacred Timeline fractures into infinite realities.","rigid","fan"],"TVA-007":["Wanda’s power is untapped and unnamed, confined to one reality.","Wanda becomes the Scarlet Witch, wields chaos magic and the Darkhold, and starts probing the multiverse for her children.","dot","burst"],"TVA-016":["The Temporal Loom enforces order and weaves one controlled timeline, but overloads as branches multiply.","The Loom is gone. Loki sustains every branch himself, so the multiverse grows as an infinite, living Yggdrasil tree.","loom","tree"]};
function mini(t){let g="";
 if(t=="rigid")g=`<path d="M4 28H116" class="mn"/>`;
 else if(t=="dot")g=`<circle cx="60" cy="28" r="7" class="mf"/>`;
 else if(t=="fan")g=[-22,-11,0,11,22].map(y=>`<path d="M4 28C50 28 70 ${28+y} 116 ${28+y*1.2}" class="mn"/>`).join("");
 else if(t=="loom")g=[-20,-10,0,10,20].map(y=>`<path d="M4 ${28+y}Q60 28 116 28" class="mn"/>`).join("");
 else if(t=="burst")for(let a=0;a<8;a++){const c=Math.cos(a*Math.PI/4),d=Math.sin(a*Math.PI/4);g+=`<path d="M${60+9*c} ${28+9*d}L${60+25*c} ${28+25*d}" class="mn"/>`}
 else g=`<path d="${tr2(6,28,26,-.55,3)+tr2(6,28,26,.55,3)}" class="mn g"/>`;
 return `<svg viewBox="0 0 120 56" class="ms">${g}</svg>`}
function brn(e){return `<div class="two"><div class="rb2"><div class="lab">SACRED TIMELINE BASELINE</div><p>${e.w?e.w[0]:"The Sacred Timeline continues unbroken, as expected."}</p></div><div class="rb2 nbv"><div class="lab">DIVERGENT BRANCH VARIANCE</div><p style="margin:0 0 4px">${bd(e.st)}</p><p>${e.w?e.w[1]:e.d}</p><p class="sm mut"><b>Realities:</b> ${e.re.join(" · ")}</p></div></div>`}
function flow(e){const ex=e.re.slice(2);return `<div class="fl3"><div class="rb2"><div class="lab">ORIGIN REALITY</div><b>${e.re[0]}</b></div><div class="br2"><div class="lab">BREACH VECTOR</div><div class="bvw"><svg viewBox="0 0 120 24" class="bv"><path d="M2 12H106" class="bdash"/><polygon points="106,5 119,12 106,19" class="bhead"/></svg></div><div class="sm"><b>${e.s}</b></div>${bd(e.st)}</div><div class="rb2"><div class="lab">TARGET REALITY</div><b>${e.re[1]||e.re[0]}</b>${ex.length?`<div class="sm mut">${ex.map(x=>"+ "+x).join("<br>")}</div>`:""}</div></div>`}
function meter(t){const N=20;let c="off",on=0,lab=t.replace(/_/g," ");
 if(/^(PRUNED|COMPLETED)$/.test(t))lab="TIMELINE RESET / PRUNED";
 else if(/^(ACTIVE_THREAT|WARNING)$/.test(t)){c="th";on=4;lab="INCURSION IMMINENT"}
 else if(t=="AVERTED"){c="av";on=18;lab="THREAT NEUTRALIZED"}
 let b="";for(let j=0;j<N;j++)b+=`<i class="sg ${j<on?c:"off"} z${j<7?"r":j<13?"a":"g"}" style="--d:${j*70}ms"></i>`;
 return `<div class="lab">REALITY INTEGRITY &amp; RED-LINE METER</div><div class="seg">${b}</div><div class="zn"><span>RED LINE</span><span>CAUTION</span><span>STABLE</span></div><p class="rd2 ${c}">${Math.round(on/N*100)}% · ${lab}</p>`}
function sys(e){const q=PR[e.id]||["The previous multiverse rules applied.",e.d,"rigid","fan"];return `<div class="two"><div class="rb2"><div class="lab">PREVIOUS PROTOCOL</div>${mini(q[2])}<p>${q[0]}</p></div><div class="rb2 nbv"><div class="lab">NEW MULTIVERSE ARCHITECTURE</div>${mini(q[3])}<p>${q[1]}</p></div></div><p class="mut sm">Milestone: sequence ${E.indexOf(e)+1}. The rules in this diff are my reading of the story.</p>`}
function cmpH(){
 const k=mode=="story"?i:sel;
 if(k==null)return `<h3>Event analysis</h3>`+mm("Pick an event on the monitor, operator, and I’ll break it down for you.");
 const e=E[k],th=/^(ACTIVE_THREAT|WARNING)$/.test(e.st);
 const say={br:"Here’s how the main line and this branch split apart, operator.",cr:"Something crossed over, operator. Let’s trace the breach.",de:th?"Red line, operator! This one is still dangerous.":e.st=="AVERTED"?"Phew. Threat neutralized, operator.":"Checking the reality integrity gauge, operator.",sy:"The rules of the whole multiverse just changed, operator."}[e.k];
 const ttl={br:"Baseline vs. variance",cr:"Origin to target bridge",de:"Reality integrity and red-line meter",sy:"Protocol architecture diff"}[e.k];
 const vb=/^(PRUNED|COMPLETED)$/.test(e.st)?"Pruned":th?"Threatened":e.st=="AVERTED"?"Saved":"Affected";
 const body=e.k=="br"?brn(e):e.k=="cr"?flow(e):e.k=="de"?meter(e.st)+`<p class="sm"><b>Realities impacted (${vb.toLowerCase()}):</b></p><ul class="rl">${e.re.map(x=>`<li>${x}</li>`).join("")}</ul>`:sys(e);
 return `<h3>${ttl}: ${e.t}</h3>`+mm(say)+(R.has(k)?`<p class="sm mut">This event never happened in the current what-if scenario.</p>`:"")+body;
}
function fp(){if(mode=="explore"&&M)return Object.keys(FL).map(f=>{const a=BASE.f[f],b=M.f[f];return `<li class="${b<.5*a?"lost":"on"}">${Math.round(a*100)}% → ${Math.round(b*100)}% ${FL[f]}</li>`}).join("");const a=fl(false),o=fl(true);return Object.keys(FL).map(f=>{const st=!a.has(f)?"off":o.has(f)?"on":"lost";return `<li class="${st}">${st=="on"?"●":st=="lost"?"×":"○"} ${FL[f]}</li>`}).join("")}
function res(){
 if(mode!="explore"||!R.size)return "";
 const d=E.map((e,k)=>[k,BASE.p[k]-M.p[k]]).filter(a=>a[0]!=cxk&&a[1]>0.02).sort((a,b)=>b[1]-a[1]).slice(0,6),tot=E.reduce((a,e,k)=>a+BASE.p[k]-M.p[k],0);
 return `<h3>What the model says</h3><p>Cancelling #${cxk+1} removes about ${tot.toFixed(1)} events from the timeline on average, across ${MODEL.N} simulated runs.</p><p class="sm"><b>World state:</b> ${Object.keys(FL).filter(f=>BASE.f[f]>0).map(f=>`<span class="rt ${M.f[f]<.5*BASE.f[f]?"lost2":""}">${FL[f]} ${Math.round(BASE.f[f]*100)}% → ${Math.round(M.f[f]*100)}%</span>`).join("")}</p>`+(d.length?d.map(([k,v])=>`<div class="rw"><span>#${k+1} ${E[k].t}</span><span class="bar"><i style="width:${Math.round(M.p[k]*100)}%"></i></span><span>${Math.round(BASE.p[k]*100)}% → ${Math.round(M.p[k]*100)}%</span></div>`).join(""):`<p>Nothing else changes much: other causes keep every later event alive.</p>`)+`<p class="mut sm">Model: each cause triggers an event with ${Math.round(MODEL.w*100)}% strength (a few links differ), plus a ${Math.round(MODEL.leak*100)}% chance it happens anyway. These numbers are my guesses, not canon.</p>`;
}
function tiles(){
 const last=mode=="explore"?E.length-1:i,c={br:0,cr:0,de:0,sy:0};
 E.forEach((e,k)=>{if(k<=last&&!R.has(k)&&c[e.k]!=null)c[e.k]++});
 return [["Events reviewed",(mode=="explore"?E.length:i+1)+" / "+E.length],["Branches open",c.br],["Crossings",c.cr],["Destruction",c.de],["System shifts",c.sy]].map(a=>`<div class="tile"><b>${a[1]}</b><span>${a[0]}</span></div>`).join("");
}
const CATS=["BRANCH","CROSSING","DESTRUCTION","SYSTEM_SHIFT"],REAL=["Earth-616","Earth-838","Earth-10005","Earth-828","The Void"];
const cur=()=>mode=="story"?i:sel;
const match=e=>(fc=="ALL"||CAT[fc]==e.k)&&(fr=="ALL"||e.re.some(r=>r.includes(fr)));
const idx=id=>E.findIndex(q=>q.id==id);
const ms=()=>E.map((e,k)=>match(e)?k:-1).filter(k=>k>=0);
function filt(){
 const pill=(a,l,v,c)=>`<button class="pl ${v==l?"on":""} ${c||""}" data-${a}="${l}">${l}</button>`;
 return `<div class="fr"><span class="lab">CATEGORY</span>${["ALL",...CATS].map(c=>pill("fc",c,fc,c=="ALL"?"":"c-"+CAT[c])).join("")}</div><div class="fr"><span class="lab">REALITY</span>${["ALL",...REAL].map(c=>pill("fr",c,fr)).join("")}<span class="mt">${ms().length}/${E.length} match</span><button class="b g" data-a="fx">RESET FILTERS</button></div>`}
function dosH(){
 const k=cur();if(k==null)return "";
 const e=E[k],rm=R.has(k),m=ms(),pl=(id,a,z)=>{const j=idx(id);return `<button class="jp" data-j="${j}" title="${E[j].id}: ${E[j].t}">${a}${E[j].id} - ${E[j].t}${z}</button>`};
 const cb=e.cb.map(x=>pl(x,"← Caused By: ","")).join("")||`<span class="mut sm">Root event: nothing upstream</span>`;
 const ls=e.ls.map(x=>pl(x,"Leads To: "," →")).join("")||`<span class="mut sm">No downstream events</span>`;
 let b="";
 if(mode=="explore"&&!rm)b=`<button class="b" data-a="cx">Cancel this event</button> `;
 if(mode=="explore"&&R.size)b+=`<button class="b g" data-a="rs">Reset</button>`;
 return `<div class="dh"><button class="b g" data-a="pv" ${m.some(j=>j<k)?"":"disabled"}>◄ PREV</button><b>CASE FILE: ${e.id} (${e.q}/${E.length})</b><button class="b g" data-a="nx" ${m.some(j=>j>k)?"":"disabled"}>NEXT ►</button></div><div class="cz"><div class="cl">${cb}</div><div class="cl cr2">${ls}</div></div><div class="db"><div class="id"><div class="av">${PH[e.id]&&PHOK[PH[e.id][1]]?`<img class="ph" src="${PH[e.id][1]}" alt="${PH[e.id][0]}" width="84" height="84">`:fig(e.p)}</div><div><h2>${e.t}</h2><p class="mut sm" style="margin:0">${e.s}</p></div></div><p><span class="tag t-${e.k}">${T[e.k][0]}</span> ${bd(e.st)}${rm?` <span class="bd bd-no">REMOVED IN WHAT-IF</span>`:""}</p><p>${e.re.map(r=>`<span class="rt">${r}</span>`).join("")}</p><p>${e.d}</p>${b}</div>`}
function mapH(){
 const k=cur();
 return `<div class="osc">`+E.map((e,j)=>`<button class="tk2 c-${e.k} ${j==k?"act":""} ${match(e)?"":"off"} ${j<3?"tl":j>E.length-4?"trr":""}" data-j="${j}" data-tip="${e.id}: ${e.t}" aria-label="${e.id}: ${e.t}">${String(e.q).padStart(2,"0")}</button>`).join("")+`</div>`}
function render(){
 const k=cur();
 $("tree").innerHTML=tree();$("fa").innerHTML=filt();$("dos").innerHTML=dosH();$("mp").innerHTML=mapH();
 $("cmp").innerHTML=cmpH();$("res").innerHTML=res();
 
 $("tiles").innerHTML=tiles();
 const sq=mode=="explore"||i==4,si=mode=="explore"||[10,16,17,18].includes(i);
 $("q").hidden=!sq;$("ic").hidden=!si;$("lab").hidden=!(sq||si);
 const cu=k==null?0:k,ob=E.filter((e,j)=>j<=(mode=="explore"?E.length-1:i)&&!R.has(j)&&e.k=="br").length;
 $("rl").textContent=`TL MARK: (${7372+cu*113}.${1937+cu*7}.0156.${9735-cu*31})`;
 $("rr").textContent=`ACTIVE BRANCHES ${ob}`+(R.size?` · PRUNED ${R.size}`:"");
 $("mode").textContent=mode=="story"?"Story mode":"Explore mode";
 $("prog").textContent=k==null?"":`Event ${k+1} of ${E.length}`;
 $("mx").textContent=mode=="story"?"Explore what-ifs":"Back to story";
 if(k!=null){const sc=$("sc");sc.scrollTo({left:Math.max(0,X(k)-sc.clientWidth/2),behavior:"smooth"})}
}
function pick(k){if(mode=="story")i=k;else sel=k;if(E[k].w)cmp=k;render()}
function go(d){
 const c=cur(),m=ms(),t=c==null?(d>0?m[0]:m[m.length-1]):(d>0?m.find(k=>k>c):m.filter(k=>k<c).pop());
 if(t==null)return false;pick(t);return true}
function togMode(){if(mode=="story"){mode="explore";sel=i}else{mode="story";if(sel!=null)i=sel}R=new Set();M=null;cxk=null;render()}
function auto(){
 if(timer){clearInterval(timer);timer=null;$("auto").textContent="Auto-play";return}
 $("auto").textContent="Stop";
 timer=setInterval(()=>{if(mode!="story"||!go(1))auto()},4500);
}
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-a]");
 if(a){const v=a.dataset.a;
  if(v=="nx")go(1);else if(v=="pv")go(-1);else if(v=="au")auto();else if(v=="mx")togMode();else if(v=="fx"){fc="ALL";fr="ALL";render()}
  else if(v=="cx"){R=whatIf(sel);render()}else if(v=="rs"){R=new Set();M=null;cxk=null;render()}
  else if(v=="q1"){$("lam").value=2;drawQ()}else if(v=="q2"){$("lam").value=14;drawQ()}
  else if(v=="i1"){$("nu").value=5;drawI()}else if(v=="i2"){$("nu").value=100;drawI()}
  return}
 const jj=e.target.closest("[data-j]");if(jj){pick(+jj.dataset.j);return}
 const fcb=e.target.closest("[data-fc]");if(fcb){fc=fc==fcb.dataset.fc?"ALL":fcb.dataset.fc;render();return}
 const frb=e.target.closest("[data-fr]");if(frb){fr=fr==frb.dataset.fr?"ALL":frb.dataset.fr;render();return}
 const nd=e.target.closest("[data-k]");
 if(nd){const k=+nd.dataset.k;if(mode=="explore")sel=k;else if(k<=i)i=k;if(E[k].w)cmp=k;render();return}
 const l=e.target.closest("[data-l]");
 if(l){cmp=+l.dataset.l;$("cmp").innerHTML=cmpH()}
});
document.addEventListener("mouseover",e=>{const l=e.target.closest("[data-l]");if(l&&cmp!=+l.dataset.l){cmp=+l.dataset.l;$("cmp").innerHTML=cmpH()}});
document.addEventListener("keydown",e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;if(e.key=="ArrowRight"){e.preventDefault();go(1)}else if(e.key=="ArrowLeft"){e.preventDefault();go(-1)}});
function drawQ(){
 const l=+$("lam").value,m=+$("mu").value,T=60,cap=MODEL.cap,pts=[];let B=0;
 for(let t=0;t<=T;t++){pts.push(B);B=Math.max(0,B+l-m)}
 const mx=Math.max(cap*1.2,pts[T]),Y=b=>+(72-b/mx*68).toFixed(1);
 $("lv").textContent=l;$("mv").textContent=m;
 $("qc").innerHTML=`<line x1="0" x2="280" y1="${Y(cap)}" y2="${Y(cap)}" stroke="var(--de)" stroke-dasharray="4 3"/><text x="2" y="${Y(cap)-3}" class="lb">breaking point: ${cap} unpruned branches</text><polyline fill="none" stroke="var(--br)" stroke-width="3" points="${pts.map((b,t)=>(t/T*280).toFixed(1)+","+Y(b)).join(" ")}"/>`;
 $("qt").textContent=l<=m?`Load ratio ${(l/m).toFixed(2)}: the TVA keeps up and the backlog stays at zero.`:`Load ratio ${(l/m).toFixed(2)}: branches pile up faster than they are pruned. The breaking point arrives after about ${Math.ceil(cap/(l-m))} days.`;
}
function drawI(){
 const n=+$("nu").value,G=MODEL.r*n*(n-1)/2,H=4/G,pts=[];
 for(let t=0;t<=40;t++)pts.push(1-Math.exp(-G*H*t/40));
 $("nv").textContent=n;
 $("icv").innerHTML=`<polyline fill="none" stroke="var(--de)" stroke-width="3" points="${pts.map((p,t)=>(t/40*280).toFixed(1)+","+(72-p*68).toFixed(1)).join(" ")}"/>`;
 const d=1/G,f=d<60?Math.round(d)+" days":d<730?(d/30).toFixed(1)+" months":(d/365).toFixed(1)+" years";
 $("it").textContent=`${n} universes make ${(n*(n-1)/2).toLocaleString()} possible pairs. Expected time to the first incursion: about ${f}. The curve is the chance that one has already happened.`;
}
["lam","mu"].forEach(id=>$(id).addEventListener("input",drawQ));
$("nu").addEventListener("input",drawI);

drawQ();drawI();
$("tk").textContent="Branch 616.08r.xy453 | Branch 616.01o.yt521 | Branch 616.07j.xl234 | Branch 616.03k.zr118 | ".repeat(8);
render();
}
fetch("data/timeline.json").then(r=>r.json()).then(start).catch(e=>{document.body.insertAdjacentHTML("afterbegin","<p style='padding:16px'>Could not load data/timeline.json. Open this page through a local server (see README.md), not by double-clicking the file.</p>");console.error(e)});
