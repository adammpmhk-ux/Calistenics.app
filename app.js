// ===== LOGIQUE =====
const R=['E','D','D+','C','C+','C++','B','B+','B++','A','A+','A++','S','S+','SS'];
const BASE=[3,6,10,14,18,22,27,32,38,45,52,60,70,80];
const FX=[['pompes','Pompes','push',1],['diamant','Pompes diamant','push',.6],['incl','Pompes inclinées','push',1.5],['dips','Dips','push',.5],['trac','Tractions','pull',.3],['crunch','Crunchs','core',1.5],['jambes','Relevés de jambes','core',.7],['gainage','Gainage (secondes)','core',3,'s'],['squat','Squats','legs',2],['saut','Squats sautés','legs',1],['fentes','Fentes','legs',1.2],['pistol','Pistol squats','legs',.25]].map(([id,n,cat,k,u])=>({id,n,cat,k,u:u||'reps'}));
const AX=[['mu','Muscle-up',.1,[['trac',8],['dips',6]]],['lsit','L-sit (secondes)',.5,[['gainage',5],['jambes',5]]],['fl','Front lever (secondes)',.2,[['trac',7],['gainage',6]]],['hs','Handstand (secondes)',1,[['pompes',6],['gainage',4]]]].map(([id,n,k,req])=>({id,n,cat:'adv',k,u:id=='mu'?'reps':'s',adv:1,req}));
const CATN={push:'Poussée',pull:'Tirage',core:'Abdos & gainage',legs:'Jambes',adv:'Exercices avancés',cust:'Mes exercices'};
const K='cali-v1';let S=null;
try{S=JSON.parse(localStorage.getItem(K)||'null')}catch(e){S=null}
S=S||{prof:null,start:{},sess:[],hist:[],custom:[]};function migrate(){S.theme=S.theme||'blue';S.ref=S.ref||{};S.tests=S.tests||null;S.coach=S.coach||{};S.coach.lv=S.coach.lv||{};S.coach.tgt=S.coach.tgt||{};S.weights=S.weights||[];S.v=2}migrate();
const TCOL={blue:'#0A1236',violet:'#12062A',red:'#200508'};
function applyTheme(){if(typeof document==='undefined')return;document.documentElement.dataset.theme=S.theme;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=TCOL[S.theme]||TCOL.blue}
applyTheme();
let P=[],saveErr=null;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}};
const ALL=()=>FX.concat(AX,S.custom),by=id=>ALL().find(e=>e.id===id);
const TH={pompes:[5,10,15,20,25,30,36,42,48,55,62,70,85,100],diamant:[3,6,10,14,18,22,26,30,35,40,45,50,60,70],incl:[10,15,20,30,40,50,60,70,80,90,100,110,120,135],dips:[2,5,8,12,16,20,25,30,35,40,45,50,60,75],trac:[1,2,4,6,8,10,12,14,16,18,20,22,25,30],crunch:[10,20,30,40,50,60,75,90,105,120,135,150,175,200],jambes:[2,4,6,8,10,12,15,18,21,25,28,32,38,45],gainage:[15,30,45,60,75,90,110,130,150,180,210,240,300,420],squat:[10,20,30,40,50,60,75,90,105,120,140,160,190,230],saut:[8,15,20,25,30,35,42,50,58,66,75,85,100,120],fentes:[10,16,22,28,34,40,48,56,64,72,80,90,105,125],pistol:[1,2,3,4,5,6,8,10,12,14,16,20,25,30],mu:[1,2,3,4,5,6,8,10,12,14,16,18,22,26],lsit:[3,6,10,15,20,25,30,40,50,60,75,90,105,120],fl:[2,4,6,8,10,12,15,18,21,25,30,35,45,60],hs:[5,10,15,20,30,40,50,60,75,90,105,120,150,180]};
const th=(e,i)=>TH[e.id]?TH[e.id][i]:Math.ceil(+(BASE[i]*e.k).toFixed(6));
const today=()=>new Date().toLocaleDateString('sv');
const eff=(e,it)=>(it.reps||0)*(e.u==='reps'?1+(it.w||0)/((S.prof&&S.prof.poids)||70):1);
const best=e=>{let b=S.start[e.id]||0;const rd=S.ref[e.id]||0;S.sess.forEach(s=>{if(s.id<rd)return;s.items.forEach(it=>{if(it.id===e.id)b=Math.max(b,eff(e,it))})});return b};
const idxOf=e=>{const b=best(e);let c=0;for(let i=0;i<14;i++)if(b>=th(e,i))c++;return c};
const unlocked=e=>!e.adv||e.req.every(([id,r])=>idxOf(by(id))>=r);
const rkIdx=e=>unlocked(e)?idxOf(e):0;
function glob(){const cs=['push','pull','core','legs'].map(c=>{const l=FX.filter(e=>e.cat===c);return l.reduce((s,e)=>s+idxOf(e),0)/l.length});
 const g=.5*cs.reduce((a,b)=>a+b)/4+.5*Math.min(...cs),minF=Math.min(...FX.map(idxOf)),advS=AX.every(e=>rkIdx(e)>=12);
 const i=minF>=12?(advS?14:13):Math.min(Math.floor(g),12);return{i,frac:i>=12?(i==14?1:minF>=12&&!advS&&i==13?.5:g-12>0?Math.min(g-12,.99):0):g-Math.floor(g),cs}}
const snap=()=>{const o={G:glob().i};ALL().forEach(e=>o[e.id]=rkIdx(e));return o};
const numW={zero:0,un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,vingts:20,trente:30,quarante:40,cinquante:50,soixante:60,cent:100,quatrevingt:80,quatrevingts:80};
const NW='(?:'+Object.keys(numW).join('|')+')';
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const AL={pompes:'pompes?',diamant:'pompes? diamants?',incl:'pompes? inclinees?',dips:'dips?',trac:'tractions?',crunch:'crunch(?:e?s)?|abdos?|abdominaux',jambes:'releves? de jambes?',gainage:'gainage|planche',squat:'squats?',saut:'squats? saute(?:s|e)?',fentes:'fentes?',pistol:'pistols?(?: squats?)?',mu:'muscle[- ]?ups?',lsit:'l[- ]?sits?',fl:'front[- ]?levers?',hs:'handstands?|equilibres?'};
function parse(raw){
 let t=norm(raw).replace(/quatre[ -]vingts?/g,'quatrevingt').replace(/(vingt|trente|quarante|cinquante|soixante) et (un|onze)/g,'$1 $2').replace(/(\d+)\s*[x×]\s*(\d+)/g,'$1 series de $2');
 t=t.replace(new RegExp('\\b'+NW+'(?:[ -]'+NW+')*\\b','g'),m=>m.split(/[ -]/).reduce((s,w)=>s+numW[w],0));
 const ms=[];ALL().forEach(e=>{const a=AL[e.id]||norm(e.n).replace(/[^a-z0-9 ]/g,'').trim();const r=new RegExp('\\b(?:'+a+')\\b','g');let m;while((m=r.exec(t)))ms.push({e,i:m.index,l:m[0].length})});
 ms.sort((a,b)=>a.i-b.i||b.l-a.l);let le=-1;const M=ms.filter(m=>m.i>=le&&(le=m.i+m.l,1));
 const items=[];let prev=0;
 M.forEach((m,k)=>{const end=m.i+m.l,nx=M[k+1],lim=nx?nx.i:t.length,rest=t.slice(end,lim),sp=rest.search(/[,.;]| et | puis | non /),ce=sp<0?lim:end+sp;
  let seg=t.slice(prev,ce);prev=ce;const wm=seg.match(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilos?)/);const w=wm?+wm[1].replace(',','.'):0;if(wm)seg=seg.replace(wm[0],' ');
  const n=(seg.match(/\d+/g)||[]).map(Number);let sets=1,reps=null;
  if(n.length>=2){sets=n[0];reps=n[1]}else if(n.length==1){if(/series?|fois/.test(seg)){sets=n[0]}else reps=n[0]}
  if(/minutes?/.test(seg)&&reps)reps*=60;
  if(/\bnon\b/.test(seg)){const j=items.map(x=>x.id).lastIndexOf(m.e.id);if(j>=0)items.splice(j,1)}
  items.push({id:m.e.id,sets,reps,w,note:''})});
 const tm=t.slice(prev).match(/non\D*(\d+)/);if(tm&&items.length)items[items.length-1].reps=+tm[1];
 return items}
function record(items,d,x){const b=snap();S.sess.push(Object.assign({id:Date.now(),d,items},x||{}));const a=snap(),ch=[];
 Object.keys(a).forEach(k=>{if(a[k]!==b[k]){S.hist.push({d,id:k,from:b[k],to:a[k]});ch.push(k)}});return ch}
const tgt=b=>Math.min(Math.ceil(b*1.1),Math.max(Math.floor(b)+1,Math.ceil(b*1.05)));
function startRanks(t,prof){S.prof=prof;const f=v=>Math.floor(v*.85),o={pompes:t.pompes,trac:t.trac,dips:t.dips,squat:t.squat,gainage:t.gainage,jambes:t.jambes,diamant:t.pompes*.6,incl:t.pompes*1.5,crunch:t.jambes*2,saut:t.squat*.5,fentes:t.squat*.6,pistol:0};
 Object.keys(o).forEach(k=>S.start[k]=f(o[k]))}
function weekData(){const dt=new Date(),dow=(dt.getDay()+6)%7;dt.setDate(dt.getDate()-dow);const mon=dt.toLocaleDateString('sv');
 const mx={};Object.keys(S.start).forEach(k=>mx[k]=S.start[k]);const prs=[];
 [...S.sess].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id).forEach(s=>s.items.forEach(it=>{const e=by(it.id);if(!e)return;const v=eff(e,it);if(v>(mx[it.id]||0)){if(s.d>=mon&&(mx[it.id]||0)>0)prs.push(it.id);mx[it.id]=v}}));
 const ws=S.sess.filter(s=>s.d>=mon);return{mon,ws,prs:[...new Set(prs)],ch:S.hist.filter(h=>h.d>=mon),worked:[...new Set(ws.flatMap(s=>s.items.map(i=>i.id)))]}}
const TESTS=[['pompes','Pompes (reps)'],['trac','Tractions (reps)'],['dips','Dips (reps)'],['squat','Squats (reps)'],['jambes','Relevés de jambes (reps)'],['gainage','Gainage (secondes)']];
const DER={pompes:[['diamant',.6],['incl',1.5]],jambes:[['crunch',2]],squat:[['saut',.5],['fentes',.6]]};
const curTests=()=>S.tests||Object.fromEntries(TESTS.map(([k])=>[k,Math.round((S.start[k]||0)/.85)]));
function logCh(b){const a=snap(),d=today();Object.keys(a).forEach(k=>{if(a[k]!==b[k])S.hist.push({d,id:k,from:b[k],to:a[k],t:1})})}
function doRetest(n){const t=curTests(),ch=TESTS.map(x=>x[0]).filter(k=>n[k]!=t[k]);if(!ch.length)return ch;const b=snap(),now=Date.now();
 ch.forEach(k=>{S.start[k]=Math.floor(n[k]*.85);S.ref[k]=now;(DER[k]||[]).forEach(([d,f])=>{S.start[d]=Math.floor(n[k]*f*.85);S.ref[d]=now})});
 S.tests=Object.assign({},t,n);S.coach.lv={};S.coach.tgt={};logCh(b);return ch}
function doResetRanks(){const b=snap(),now=Date.now();S.start={};S.tests=null;S.ref={};S.coach.lv={};S.coach.tgt={};ALL().forEach(e=>S.ref[e.id]=now);logCh(b)}
let _g=0;const COL=['#8A97C4','#3E86E0','#22B07D','#8E6CE8','#F08A4B','#E3A83A','#E3A83A'];
function icon(i){const r=R[i],L=r==='SS'?6:'EDCBAS'.indexOf(r[0]),W=r==='SS'||r.endsWith('++')?2:r.endsWith('+')?1:0,c=COL[L],id='g'+(_g++),lt=L==6?'#FF5CA8':c;
 const pts=(n,a,b)=>Array.from({length:n*2},(_,k)=>{const q=k%2?b:a,t=Math.PI*k/n-Math.PI/2;return(50+q*Math.cos(t)).toFixed(1)+','+(32+q*Math.sin(t)).toFixed(1)}).join(' ');
 const fill=L<2?c:`url(#${id})`,st=L==6?['#FFF3B8','#E3A83A','#FF2D78']:['#ffffff',c,c];
 const defs=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${st[0]}"/><stop offset=".45" stop-color="${st[1]}"/><stop offset="1" stop-color="${st[2]}"/></linearGradient>`;
 const wc=L==6?'#FFD98A':L>=3?'#fff':c,ws=L<3?'#ffffff88':lt;
 const wing=(ang,n,sc)=>Array.from({length:n},(_,k)=>{const a=ang+(k-(n-1)/2)*11,ln=(20-Math.abs(k-(n-1)/2)*1.6)*sc;return`<g transform="rotate(${a.toFixed(1)} 30 32)"><ellipse cx="${(28-ln/2).toFixed(1)}" cy="32" rx="${(ln/2).toFixed(1)}" ry="${(3.3*sc).toFixed(1)}"/></g>`}).join('');
 let w='';if(W==1)w=wing(8,2+L,1);if(W==2)w=wing(26,Math.max(3,1+L),1)+wing(-22,Math.max(2,L),.75);
 const wings=W?`<g fill="${wc}" fill-opacity="${L<3?1:.92}" stroke="${ws}" stroke-width=".8">${w}<g transform="translate(100 0) scale(-1 1)">${w}</g></g>`:'';
 const P=(p,x)=>`<polygon points="${p}" ${x}/>`,ln='fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"';
 let b=[`<circle cx="50" cy="32" r="21" fill="${fill}"/>`,`<circle cx="50" cy="32" r="22" fill="${fill}"/><circle cx="50" cy="32" r="16.5" ${ln}/>`,P(pts(3,24,24),`fill="${fill}"`)+P(pts(3,18,18),ln),
  P(pts(3,25,25),`fill="${fill}" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"`)+P(pts(3,18.5,18.5),ln)+`<circle cx="50" cy="32" r="12" ${ln}/>`,
  P(pts(8,27,22),`fill="${fill}" stroke="#fff" stroke-width="1.2"`)+P(pts(4,17,17),ln),
  P(pts(12,28,22),`fill="${fill}" stroke="#fff" stroke-width="1.2"`)+`<circle cx="50" cy="32" r="17" ${ln}/>`,
  P(pts(16,29,22),`fill="${fill}" stroke="#fff" stroke-width="1.3"`)+P(pts(8,24,17),ln+' transform="rotate(22 50 32)"')+`<circle cx="50" cy="32" r="17" ${ln}/>`][L];
 const sp=(x,y,s)=>`<path d="M${x} ${y-s}L${x+s/4} ${y-s/4}L${x+s} ${y}L${x+s/4} ${y+s/4}L${x} ${y+s}L${x-s/4} ${y+s/4}L${x-s} ${y}L${x-s/4} ${y-s/4}Z" fill="#fff"/>`;
 const spk=L>=5?sp(24,11,4.5)+sp(77,13,4)+sp(80,52,3.2)+(L==6?sp(18,50,3.5)+sp(50,4,3):''):L==4?sp(79,14,3):'';
 const tx=`<text x="50" y="${L==6?41:42}" text-anchor="middle" font-size="${L==6?24:27}" font-weight="800" font-style="italic" fill="#fff" stroke="#0008" stroke-width="3" paint-order="stroke" style="font-family:inherit">${L==6?'SS':r[0]}</text>`;
 const gl=[0,0,1,3,4,5,7][L];
 return`<svg class="ri${L>=5?' pulse':''}" viewBox="${W?'0 2 100 60':'20 2 60 60'}" role="img" aria-label="Rang ${r}" style="--g:${lt};${gl?`filter:drop-shadow(0 0 ${gl}px ${lt})`:''}"><defs>${defs}</defs>${wings}${b}${spk}${tx}</svg>`}
// ===== COACH (logique) =====
const VR=`pk|Pompes sur les genoux|pectoraux,triceps|épaules|-|pompes:0|r|Genoux au sol, corps aligné, poitrine près du sol.|Bassin qui plonge, dos creux.
incl|Pompes inclinées|pectoraux,triceps|épaules|support|pompes:1|r|Mains sur un support stable, corps gainé, poitrine vers le support.|Coudes trop ouverts, bassin cambré.
pompes|Pompes classiques|pectoraux,triceps|épaules|-|pompes:2|r|Mains sous les épaules, corps droit, poitrine proche du sol.|Amplitude réduite, bassin qui s’affaisse.
larges|Pompes larges|pectoraux|triceps,épaules|-|pompes:3|r|Mains plus larges que les épaules, descente contrôlée.|Mains trop écartées, coudes à plus de 90°.
decl|Pompes déclinées|pectoraux,épaules|triceps|support|pompes:6|r|Pieds sur un support, corps gainé, descends jusqu’à effleurer le sol.|Dos creux, tête qui plonge.
dk|Pompes diamant sur les genoux|triceps|pectoraux|-|pompes:0|r|Mains en losange, genoux au sol, coudes près du corps.|Coudes écartés, épaules qui montent.
diamant|Pompes diamant|triceps|pectoraux,épaules|-|pompes:3|r|Mains en losange sous la poitrine, coudes le long du corps.|Poignets forcés, bassin cambré.
dips_c|Dips sur chaise|triceps|pectoraux,épaules|support|pompes:2|r|Mains sur le bord d’une chaise stable, fléchis les coudes vers l’arrière.|Épaules qui montent, descente trop profonde.
dips|Dips aux barres parallèles|pectoraux,triceps|épaules|paral|pompes:3|r|Bras tendus, descends à 90° aux coudes, penche-toi pour les pectoraux.|Épaules écrasées, descente trop profonde.
pike|Pompes pike|épaules|triceps,pectoraux|-|pompes:2|r|Bassin haut en V, descends la tête entre les mains.|Bassin qui redescend, nuque en avant.
aus|Rowing australien|dos|biceps,avant-bras|barre/support|trac:0|r|Allongé sous une barre ou table solide, tire la poitrine vers elle, corps droit.|Bassin qui tombe, nuque qui tire.
trac|Tractions pronation|dos|biceps,avant-bras|barre|trac:1|r|Prise pronation, tire la poitrine vers la barre, épaules basses.|Balancement, seul le menton qui dépasse.
aus_s|Rowing australien supination|biceps,dos|avant-bras|barre/support|trac:0|r|Paumes vers toi, corps droit, tire vers le haut du ventre.|Épaules qui montent, bassin qui tombe.
trac_s|Tractions supination|biceps,dos|avant-bras|barre|trac:2|r|Paumes vers toi, largeur d’épaules, menton au-dessus de la barre.|Coudes devant, élan.
trac_n|Tractions prise neutre|dos,biceps|avant-bras|barre|trac:3|r|Paumes face à face si possible, coudes près du corps.|Élan, descente non contrôlée.
hang|Suspension à la barre|avant-bras|dos,épaules|barre|trac:0|s|Pendu bras tendus, épaules actives, loin des oreilles.|Épaules écrasées, prise lâche.
squat|Squats|jambes|fessiers,abdominaux|-|squat:0|r|Pieds largeur d’épaules, descends hanches sous les genoux, talons au sol.|Genoux qui rentrent, talons qui décollent.
fentes|Fentes|jambes|fessiers|-|squat:2|r|Grand pas, genou arrière près du sol, buste droit.|Pas trop court, genou qui rentre.
pistol|Pistol squats|jambes|fessiers,abdominaux|-|squat:6|r|Une jambe tendue devant, descends sur l’autre en contrôle (appui possible).|Chute en bas, talon qui décolle.
pont|Pont fessier|fessiers|ischio-jambiers|-|squat:0|r|Dos au sol, pousse les hanches vers le haut, serre les fessiers.|Dos cambré, poussée par le dos.
saut|Squats sautés|jambes|fessiers|-|squat:3|r|Squat puis saut explosif, réception souple.|Réception genoux tendus.
genoux|Relevés de genoux allongé|abdominaux|fléchisseurs de hanche|-|jambes:0|r|Allongé, ramène les genoux vers la poitrine en contrôle, bas du dos plaqué.|Élan, bas du dos creusé.
genoux_s|Relevés de genoux suspendu|abdominaux|fléchisseurs de hanche,avant-bras|barre|jambes:1|r|Suspendu, monte les genoux à hauteur de hanche sans balancer.|Balancement, épaules écrasées.
jambes_p|Relevés de jambes pliées|abdominaux|fléchisseurs de hanche,avant-bras|barre|jambes:2|r|Suspendu, jambes à demi pliées, monte vers l’horizontale.|Élan, bassin qui bascule.
jambes|Relevés de jambes tendues|abdominaux|fléchisseurs de hanche,avant-bras|barre|jambes:3|r|Suspendu, jambes tendues jusqu’à l’horizontale en contrôle.|Élan, jambes qui plient.
gainage_g|Gainage sur les genoux|abdominaux|épaules|-|gainage:0|s|Avant-bras au sol, genoux posés, corps aligné, ventre serré.|Bassin trop haut, respiration bloquée.
gainage|Gainage planche|abdominaux|épaules,fessiers|-|gainage:1|s|Avant-bras au sol, corps droit des talons à la tête, fessiers serrés.|Dos creux, bassin qui tombe.`;
const VAR={};VR.split('\n').forEach(l=>{const[id,n,m,s,rq,rf,u,how,err]=l.split('|'),[ref,nd]=rf.split(':');VAR[id]={id,n,m:m.split(','),s:s.split(','),rq,ref,need:+nd,u:u=='s'?'s':'reps',how,err}});
const LAD={push_main:'pk,incl,pompes,larges,decl',push_tri:'dk,diamant',dips:'dips_c,dips',push_ep:'pike',pull_back:'aus,trac',pull_bi:'aus_s,trac_s,trac_n',pull_gr:'hang',leg_a:'squat,fentes,pistol',leg_b:'pont,saut',core_dyn:'genoux,genoux_s,jambes_p,jambes',core_stat:'gainage_g,gainage'};
const KN={push_main:'Poussée : pectoraux',push_tri:'Triceps',dips:'Dips',push_ep:'Épaules',pull_back:'Tirage : dos',pull_bi:'Biceps',pull_gr:'Avant-bras',leg_a:'Jambes : force',leg_b:'Fessiers et explosivité',core_dyn:'Abdos dynamiques',core_stat:'Gainage'};
const WHY={push_main:'Pectoraux : base de la poussée.',push_tri:'Cible les triceps.',dips:'Pectoraux et triceps en poussée verticale.',push_ep:'Renforce les épaules.',pull_back:'Développe le dos, base du tirage.',pull_bi:'Cible les biceps.',pull_gr:'Muscle la prise et les avant-bras.',leg_a:'Force des jambes.',leg_b:'Fessiers et explosivité.',core_dyn:'Abdos en mouvement.',core_stat:'Stabilité du tronc.'};
const TPL={push:['push_main','push_tri','dips','push_ep'],pull:['pull_back','pull_bi','pull_gr'],legs:['leg_a','leg_b','core_dyn','core_stat']};
const CAPS={pk:15,incl:25,pompes:25,larges:25,decl:20,dk:15,diamant:20,dips_c:15,dips:20,pike:12,aus:15,trac:12,aus_s:15,trac_s:12,trac_n:12,hang:45,squat:30,fentes:20,pistol:8,pont:25,saut:20,genoux:20,genoux_s:15,jambes_p:15,jambes:12,gainage_g:45,gainage:90};
const eqOk=v=>v.rq=='-'||v.rq.split('/').some(r=>(S.eq||{})[r]);
const ladder=k=>LAD[k].split(',').filter(id=>eqOk(VAR[id]));
const keyOf=id=>Object.keys(LAD).find(k=>LAD[k].split(',').includes(id));
const unlockedV=v=>idxOf(by(v.ref))>=v.need;
const isRk=id=>FX.concat(AX).some(e=>e.id==id);
function lvOf(k){const L=ladder(k);if(!L.length)return-1;let c=S.coach.lv[k];if(c==null){c=0;L.forEach((id,j)=>{if(unlockedV(VAR[id]))c=j})}return Math.min(c,L.length-1)}
function estV(v){const rb=best(by(isRk(v.id)?v.id:v.ref));return isRk(v.id)?rb:v.u=='s'?Math.min(60,15+5*rb):Math.max(6,rb*.9)}
function tgtOf(v){const t=S.coach.tgt[v.id];if(t)return t;const cap=CAPS[v.id]||12,e=estV(v);return{reps:v.u=='s'?Math.max(10,Math.min(Math.round(cap*.8),Math.round(e*.65/5)*5)):Math.max(2,Math.min(Math.round(cap*.8),Math.round(e*.65))),streak:0,fails:0,red:0}}
const restFor=(v,r)=>v.u=='s'?60:r<=6?120:r<=10?90:60;
const dd=(a,b)=>Math.round((new Date(a)-new Date(b))/864e5);
function fill(x){const v=VAR[x.v],t=tgtOf(v);x.reps=t.reps;x.rest=restFor(v,x.reps);x.done=Array(x.sets).fill(null)}
function mkEx(k,sets){const L=ladder(k);if(!L.length)return null;const j=lvOf(k),x={key:k,v:L[j],sets,why:WHY[k],lv:j,n:L.length};fill(x);return x}
function plan(){const c=S.coach,t=today();if(!S.eq)return{st:'setup'};if(S.run)return{st:'run'};
 if(S.sess.some(s=>s.d==t&&s.plan))return{st:'done'};
 const ds=S.sess.map(s=>s.d).sort(),last=ds.length?ds[ds.length-1]:null,gap=last?dd(t,last):99,wk=S.sess.filter(s=>dd(t,s.d)<7&&dd(t,s.d)>=0).length;
 if(c.pain&&dd(t,c.pain)<2)return{st:'rest',why:'pain',gap,need:2};
 const tired=c.tired&&dd(t,c.tired)<4,need=c.tired&&dd(t,c.tired)<2?3:2;
 if(gap<need)return{st:'rest',why:'recup',gap,need};if(wk>=4)return{st:'rest',why:'vol',gap,need};
 const ty=['push','pull','legs'].filter(k=>k!='pull'||ladder('pull_back').length),n=S.sess.filter(s=>s.plan).length,type=ty[n%ty.length];
 const sets=tired||gap>=10?2:3;return{st:'train',type,gap,ex:TPL[type].map(k=>mkEx(k,sets)).filter(Boolean),soft:sets==2}}
function adapt(x){const c=S.coach,v=VAR[x.v],L=ladder(x.key),j=L.indexOf(x.v),cap=CAPS[x.v]||12,stp=v.u=='s'?5:x.reps<10?1:2;
 const t=Object.assign({streak:0,fails:0,red:0},c.tgt[x.v]);t.reps=x.reps;
 const dn=x.done.filter(n=>n!=null),hit=dn.length>=x.sets&&dn.every(n=>n>=x.reps),over=hit&&dn.every(n=>n>=x.reps+3),fb=x.fb||(hit?'ok':'hard'),sw=x.v0&&x.v0!==x.v,nx=L[j+1];let m='';
 if(fb=='cant'||fb=='pain'){t.streak=0;if(sw)m='On reste sur '+VAR[x.v0].n;else if(j>0){c.lv[x.key]=j-1;delete c.tgt[L[j-1]];m='Version plus facile : '+VAR[L[j-1]].n}else{t.reps=Math.max(1,x.reps-stp);m='Objectif réduit à '+t.reps}}
 else if(fb=='up'||(sw&&hit&&fb=='ok')){if(sw){c.lv[x.key]=j;m='Nouvelle variante adoptée : '+v.n}else if(nx&&unlockedV(VAR[nx])){c.lv[x.key]=j+1;delete c.tgt[nx];m='Variante plus difficile : '+VAR[nx].n}else m='Pas encore débloquée : continue sur '+v.n}
 else if(hit){t.fails=0;t.red=0;if(fb=='ok'){t.streak++;if(t.streak>=2||(over&&t.streak>=1)){t.streak=0;if(t.reps>=cap){if(nx&&unlockedV(VAR[nx])){c.lv[x.key]=j+1;delete c.tgt[nx];m='Variante plus difficile débloquée : '+VAR[nx].n}else m='Objectif maximal atteint sur cette variante'}else{t.reps=Math.min(cap,t.reps+stp);m='Objectif relevé : '+t.reps}}else m='Encore une séance réussie avant d’augmenter'}else{t.streak=0;m='Réussi mais difficile : même objectif'}}
 else{t.streak=0;t.fails++;m='Résultat enregistré, même objectif';if(t.fails>=2){t.fails=0;t.red++;t.reps=Math.max(1,t.reps-stp);m='Objectif ajusté pour consolider : '+t.reps;if(t.red>=2&&j>0){c.lv[x.key]=j-1;t.red=0;delete c.tgt[L[j-1]];m='Retour à '+VAR[L[j-1]].n+' pour consolider'}}}
 c.tgt[x.v]=t;return m}
function finishRun(fat){const r=S.run,items=[],pl=[];
 r.ex.forEach(x=>{const dn=x.done.filter(n=>n!=null);let m='';if(dn.length){if(isRk(x.v))items.push({id:x.v,sets:dn.length,reps:Math.max(...dn),w:0,note:''});m=adapt(x)}
  pl.push({v:x.v,key:x.key,sets:x.sets,reps:x.reps,done:x.done,rest:x.rest,fb:x.fb||null,msg:m})});
 const ch=record(items,today(),{plan:pl,fat,dur:Math.round((Date.now()-r.t0)/60000)});
 if(fat=='pain'||pl.some(p=>p.fb=='pain'))S.coach.pain=today();if(fat=='tired')S.coach.tired=today();S.run=null;return ch}
//UI
// ===== INTERFACE =====
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let tab='home';const TB=[['home','Accueil','rangs'],['log','Séance','saisie'],['auto','Auto','voix'],['week','Bilan','semaine'],['hist','Histo','records'],['set','Réglages','profil']];
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',3500)};
const badge=(i,c='')=>`<span class="rb ${c}">${icon(i)}</span>`;
const go=t=>{if(t)tab=t;render()};
function render(){const a=$('#app');$('#nav').style.display=S.prof?'flex':'none';
 if(!S.prof){a.innerHTML=onb();return}
 $('#nav').innerHTML=TB.map(([k,n,s])=>`<button class="${k==tab?'on':''}" onclick="go('${k}')">${n}<i>${s}</i></button>`).join('');
 a.innerHTML=({home,log,auto,week,hist,set:setg,retest,run})[tab]();window.scrollTo(0,0);if(tab=='run')startTick();else stopTick()}
function onb(){return `<h1>Bienvenue 💪</h1><div class=card><p>Pour estimer ton vrai niveau, renseigne ces infos (elles servent seulement de contexte), puis tes tests.</p>
<input id=age type=number placeholder="Âge"><input id=taille type=number placeholder="Taille (cm)"><input id=poids type=number placeholder="Poids (kg)"></div>
<div class=card><b>Tests (max de répétitions propres)</b><p class=mut>Échauffe-toi bien. Arrête-toi 1–2 répétitions avant l'échec, technique propre, sans douleur. Mets 0 si tu ne peux pas ou si tu préfères passer. Tu ne débloques aucun exercice avancé ici.</p>
${[['pompes','Pompes (reps)'],['trac','Tractions (reps)'],['dips','Dips (reps)'],['squat','Squats (reps)'],['jambes','Relevés de jambes (reps)'],['gainage','Gainage (secondes)']].map(([k,n])=>`<label class=mut>${n}<input id=t_${k} type=number inputmode=numeric value=0 min=0></label>`).join('')}
<button class=big onclick=finishOnb()>Calculer mes rangs</button></div>`}
function finishOnb(){const v=id=>Math.max(0,Math.min(+$('#'+id).value||0,500));const age=v('age'),poids=v('poids');
 if(!age||!poids){toast("Renseigne au moins l'âge et le poids.");return}
 const t={};['pompes','trac','dips','squat','jambes','gainage'].forEach(k=>t[k]=v('t_'+k));
 startRanks(t,{age,taille:v('taille'),poids});S.tests=t;if(!save())toast('Sauvegarde impossible (stockage bloqué).');
 toast(age<16||age>60?'Rangs calculés. Reste prudent : privilégie la technique.':'Rangs de départ calculés !');go('home')}
function card(e){const i=rkIdx(e),b=best(e);
 if(!unlocked(e))return `<div class="card lock"><div class=top>${badge(0)}<div><b>🔒 ${e.n}</b><div class=mut>Prérequis : ${e.req.map(([id,r])=>`${by(id).n.split(' (')[0]} ${R[r]} (actuel ${R[idxOf(by(id))]})`).join(' · ')}</div></div></div></div>`;
 const nx=i<14?th(e,i):null,pv=i>0?th(e,i-1):0,p=nx?Math.max(0,Math.min(1,(b-pv)/(nx-pv))):1,u=e.u=='s'?'s':' reps';
 return `<div class=card><div class=top>${badge(i)}<div><b>${e.n}</b><div class=mut>Record : ${Math.floor(b)}${u}${e.cust?'':''}</div><div class=bar><i style="width:${p*100}%"></i></div><div class=mut>${nx?`Prochain rang ${R[i+1]} : ${nx}${u} sur une série`:'Rang maximum !'}</div></div></div>
<details><summary>Critères & historique</summary>${BASE.map((_,j)=>`<span class=chip>${badge(j+1)} ${b>=th(e,j)?'<span class=ok>✓</span>':''}${th(e,j)}</span>`).join('')}
<div class=mut>${S.hist.filter(h=>h.id==e.id).map(h=>`${h.d} : ${R[h.from]} → ${R[h.to]}`).join('<br>')||'Aucun changement de rang enregistré.'}</div></details></div>`}
function home(){const g=glob(),w=g.cs.indexOf(Math.min(...g.cs)),wn=['Poussée','Tirage','Abdos & gainage','Jambes'][w];
 return hero(g)+`<div class=card><div class=top><div><b>RANG GLOBAL</b><div class=bar><i style="width:${g.frac*100}%"></i></div><div class=mut>Moyenne équilibrée des 4 familles. Point faible : ${wn}.</div></div></div>
<details><summary>Comment ça marche</summary><p class=mut>Le rang global mélange la moyenne et ta famille la plus faible. S+ : tous les exercices fondamentaux au rang S. SS : en plus, tous les exercices avancés au rang S.</p></details></div>
${nextB()}${['push','pull','core','legs'].map(c=>`<h2>${CATN[c]}</h2>${FX.filter(e=>e.cat==c).map(card).join('')}`).join('')}
<h2>${CATN.adv}</h2>${AX.map(card).join('')}${S.custom.length?`<h2>${CATN.cust}</h2>${S.custom.map(card).join('')}`:''}
`}
function hero(g){const d=new Date(),mo=d.toLocaleDateString('fr-FR',{month:'short'}).toUpperCase(),wd=d.toLocaleDateString('fr-FR',{weekday:'long'}).toUpperCase(),n=weekData().ws.length;
 return `<div class=hero><div class=day>${d.getDate()}</div><div class=dm><b>${mo}</b><span>${wd}</span></div><div class=box>RANG<b>${R[g.i]}</b></div></div><p class=sub>${n?n+' séance(s) cette semaine':'Aucune séance cette semaine pour l’instant'}</p>
${coachCard()}<div class=hub><div class=vis>${badge(g.i,'big')}</div><div class=menu>${[['log','Séance','Enregistrer'],['auto','Auto','Dicter sa séance'],['week','Bilan','Ta semaine'],['hist','Historique','Records et rangs']].map(([k,t,s])=>`<a onclick="go('${k}')"><b>${t}</b><small>${s}</small></a>`).join('')}</div></div>`}
function nextB(){const x=new Date(),w=x.getDay();if(w>0&&w<6)x.setDate(x.getDate()+6-w);
 return `<h2>À venir</h2><div class=next onclick="go('week')"><div class=d>${x.getDate()}<small>${x.toLocaleDateString('fr-FR',{month:'short'}).toUpperCase()}</small></div><div><b>Bilan hebdomadaire</b><div class=yl>${w==0||w==6?'Disponible aujourd’hui':'Samedi et dimanche'}</div></div></div>`}
function addEx(){const n=$('#cn').value.trim(),s=+$('#ck').value;if(!n||!(s>0)){toast('Nom et valeur visée requis.');return}
 S.custom.push({id:'c'+Date.now(),n,cat:'cust',k:s/60,u:$('#cu').value,cust:1});save();go()}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='cali-sauvegarde-'+today()+'.json';a.click()}
function imp(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.prof||!Array.isArray(d.sess))throw 0;S=d;migrate();save();toast('Sauvegarde importée.');go('home')}catch(e){toast('Fichier invalide.')}};r.readAsText(f)}
function reset(){if(confirm('Effacer toutes les données ?')){localStorage.removeItem(K);S={prof:null,start:{},sess:[],hist:[],custom:[]};P=[];render()}}
function draft(){return P.length?`<div class=card><b>Récapitulatif</b><p class=mut>Vérifie et modifie avant d'enregistrer.</p>${P.map((p,i)=>`<div class="row ${p.reps?'':'warn'}"><span>${esc(by(p.id).n)}${p.reps?'':'<br>à compléter'}${p.note?'<br><i>'+esc(p.note)+'</i>':''}</span><input type=number inputmode=numeric placeholder=séries value="${p.sets||''}" oninput="P[${i}].sets=+this.value"><input type=number inputmode=numeric placeholder=reps value="${p.reps||''}" oninput="P[${i}].reps=+this.value"><input type=number inputmode=decimal placeholder="+kg" value="${p.w||''}" oninput="P[${i}].w=+this.value"><button onclick="P.splice(${i},1);go()">✕</button></div>`).join('')}
<label class=mut>Date<input type=date id=dt value="${today()}"></label><button class=big onclick=saveS()>Enregistrer la séance</button></div>`:''}
function saveS(){if(P.some(p=>!(p.reps>0)||!(p.sets>0))){toast('Complète les lignes en jaune (séries et reps).');return}
 const ch=record(P.map(p=>({...p})),$('#dt').value||today());P=[];if(!save())toast('Erreur : sauvegarde impossible. Exporte tes données.');
 const up=ch.filter(k=>k!='G').map(k=>`${by(k).n} → ${R[S.hist.filter(h=>h.id==k).pop().to]}`);
 toast(up.length?'Séance enregistrée ! Rang gagné : '+up.join(', '):'Séance enregistrée !');go('home')}
function log(){const ex=ALL().filter(unlocked);return `<h1>Nouvelle séance</h1><div class=card><select id=lx>${ex.map(e=>`<option value=${e.id}>${esc(e.n)}</option>`).join('')}</select>
<div class=row><input id=ls type=number inputmode=numeric placeholder="Séries"><input id=lr type=number inputmode=numeric placeholder="Reps / sec"><input id=lw type=number inputmode=decimal placeholder="+kg"></div><input id=ln placeholder="Notes (facultatif)">
<button class=big onclick=addIt()>Ajouter à la séance</button></div>${draft()}`}
function addIt(){const s=+$('#ls').value,r=+$('#lr').value;if(!(s>0&&r>0)){toast('Indique séries et répétitions.');return}P.push({id:$('#lx').value,sets:s,reps:r,w:+$('#lw').value||0,note:$('#ln').value.trim()});go()}
let rec=null;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function auto(){return `<h1>Automatisation</h1><div class=card><p class=mut>Dicte ta séance (« deux séries de huit tractions, vingt pompes, non trente pompes… ») avec le micro de ton clavier iPhone, ou le bouton ci-dessous si ton navigateur le permet.</p>
<textarea id=vt rows=5 placeholder="Je viens de finir ma séance : j'ai fait deux séries de huit tractions…"></textarea>
${SR?'<button onclick=mic()>🎙️ Dicter</button> ':''}<button class=big onclick=ana()>Analyser</button></div>${draft()}`}
function mic(){try{rec=new SR();rec.lang='fr-FR';rec.onresult=e=>{$('#vt').value+=' '+e.results[0][0].transcript};rec.onerror=()=>toast('Micro indisponible : utilise le micro du clavier.');rec.start()}catch(e){toast('Micro indisponible : utilise le micro du clavier.')}}
function ana(){const it=parse($('#vt').value);if(!it.length){toast("Aucun exercice reconnu. Essaie : « deux séries de huit tractions ».");return}
 P=P.concat(it);const miss=it.filter(i=>!i.reps).length;toast(miss?`${miss} ligne(s) à compléter.`:'Vérifie le récapitulatif puis enregistre.');go('auto')}
function week(){const d=weekData(),dow=new Date().getDay(),full=dow==0||dow==6;
 const weak=FX.filter(e=>!d.worked.includes(e.id)).sort((a,b)=>idxOf(a)-idxOf(b))[0]||FX.slice().sort((a,b)=>idxOf(a)-idxOf(b))[0];
 const adv=d.worked.map(by).filter(Boolean).map(e=>{const b=best(e);return `<li>${e.n} : viser ${tgt(b)}${e.u=='s'?'s':' reps'} (record ${Math.floor(b)})</li>`}).join('');
 return `<h1>Bilan de la semaine</h1>${weightCard(d.mon)}${coachBilan(d)}${full?'':'<div class=card>Bilan provisoire. Le bilan complet est prévu samedi et dimanche.</div>'}
<div class=card><b>${d.ws.length} séance(s)</b><div class=mut>Exercices : ${d.worked.map(i=>by(i).n).join(', ')||'aucun pour l\'instant'}</div></div>
<div class=card><b>Records battus</b><div class=mut>${d.prs.map(i=>by(i).n).join(', ')||'Aucun cette semaine.'}</div></div>
<div class=card><b>Changements de rang</b><div>${d.ch.map(h=>`<span class=chip>${h.id=='G'?'Global':by(h.id).n} ${badge(h.from)}→${badge(h.to)}</span>`).join('')||'<span class=mut>Aucun.</span>'}</div></div>
${full?`<div class=card><b>Conseils pour la semaine prochaine</b><p class=mut>Facultatifs, à adapter à ta forme.</p><ul>${adv||'<li>Aucune séance cette semaine : reprends doucement avec 2 séances.</li>'}</ul>
<p>🎯 Point faible : <b>${weak.n}</b> (rang ${R[idxOf(weak)]}${d.worked.includes(weak.id)?'':', non travaillé cette semaine'}). Ajoute-le 1 à 2 fois.</p>${d.ws.length>4?'<p>😴 Beaucoup de séances : garde 1 à 2 jours de repos.</p>':''}<p class=mut>Progresse de 5 à 10 % maximum et garde une technique propre.</p></div>`:''}`}
function hist(){const g=S.hist.filter(h=>h.id=='G');
 return `<h1>Historique</h1><h2>Évolution globale</h2><div class=card>${badge(0)}${g.map(h=>` → ${badge(h.to)}`).join('')||''}<div class=mut>${g.map(h=>h.d+' : '+R[h.to]).join(' · ')||'Aucun changement de rang global.'}</div></div>
<h2>Records</h2><div class=card>${ALL().filter(unlocked).map(e=>`<div class=chip>${badge(idxOf(e))} ${esc(e.n)} : <b>${Math.floor(best(e))}</b></div>`).join('<br>')}</div>
<h2>Changements de rang</h2><div class=card>${S.hist.filter(h=>h.id!='G').slice().reverse().map(h=>`<div class=chip>${h.d} ${esc(by(h.id)?by(h.id).n:'?')} ${badge(h.from)}→${badge(h.to)}</div>`).join('<br>')||'<span class=mut>Rien pour l\'instant.</span>'}</div>
${libH()}<h2>Séances</h2>${S.sess.slice().reverse().map(s=>`<div class=card><b>${s.d}</b><div class=mut>${s.items.map(i=>`${esc(by(i.id)?by(i.id).n:'?')} ${i.sets}×${i.reps}${i.w?' +'+i.w+'kg':''}${i.note?' ('+esc(i.note)+')':''}`).join('<br>')}${(s.plan||[]).map(p=>`<div>${esc(VAR[p.v]?VAR[p.v].n:p.v)} · prévu ${p.sets}×${p.reps} · fait ${p.done.map(n=>n==null?'–':n).join('-')}${p.msg?' → '+esc(p.msg):''}</div>`).join('')}</div></div>`).join('')||'<div class=card>Aucune séance enregistrée.</div>'}`}
const EQN={barre:'Barre de traction',paral:'Barres parallèles (dips)',support:'Table, chaise ou banc solide'};
const eqForm=()=>Object.keys(EQN).map(k=>`<label class=row><input type=checkbox style="width:auto" ${(S.eq||{})[k]?'checked':''} onchange="setEq('${k}',this.checked)"><span>${EQN[k]}</span></label>`).join('');
function setEq(k,v){S.eq=S.eq||{};S.eq[k]=v;S.coach.lv={};save()}
function okEq(){S.eq=S.eq||{};save();go('home')}
const pills=a=>a.map(x=>`<span class=pill>${x}</span>`).join('');
const TN={push:'Poussée',pull:'Tirage',legs:'Jambes et abdos'};
const MOB=['Cercles d’épaules et de poignets, 1 minute.','Étirement des pectoraux contre un mur, 30 s par côté.','Posture de l’enfant ou suspension relâchée, 1 minute.','Rotations de hanches, 1 minute.','Marche tranquille de 15 à 20 minutes.'];
function recentProg(){const m={};S.sess.filter(s=>s.plan).forEach(s=>s.plan.forEach(p=>{const d=p.done.filter(n=>n!=null);if(d.length)(m[p.v]=m[p.v]||[]).push(Math.max(...d))}));
 return Object.keys(m).filter(k=>m[k].length>1).map(k=>{const a=m[k],l=a[a.length-1],p=a[a.length-2];return l!=p?`${VAR[k].n} : ${p} → ${l}`:null}).filter(Boolean).slice(0,3)}
function coachCard(){const p=plan(),h='<div class=card>';
 if(p.st=='run')return h+`<div class=st>SÉANCE EN COURS</div><button class=big onclick="go('run')">Reprendre ma séance</button></div>`;
 if(p.st=='setup')return h+`<div class=st>TON MATÉRIEL</div><p class=mut>Coche ce que tu possèdes : le programme n’utilisera que ça.</p>${eqForm()}<button class=big onclick=okEq()>Valider</button></div>`;
 const wk=weekData().ws,sets=wk.reduce((a,s)=>a+(s.plan?s.plan.reduce((b,q)=>b+q.done.filter(n=>n!=null).length,0):s.items.reduce((b,i)=>b+(i.sets||0),0)),0);
 const st=`<div class=stats><div><b>${wk.length}</b>séance(s) cette semaine</div><div><b>${sets}</b>séries</div><div><b>${S.sess.length}</b>séances au total</div></div>`,rp=recentProg();
 const tail=`${st}<p class=mut>${rp.length?'Évolution récente : '+rp.join(' · '):'Évolution récente : disponible après deux séances guidées du même exercice.'}</p><button onclick=warn()>Douleur ou grosse fatigue</button></div>`;
 if(p.st=='done'){const s=S.sess.filter(q=>q.d==today()&&q.plan).pop();return h+`<div class=st>SÉANCE TERMINÉE ✓</div><p class=mut>Bien joué. Récupère : la prochaine séance viendra quand tu seras prêt.</p>${s.plan.filter(q=>q.msg).map(q=>`<div class=mut>${esc(VAR[q.v].n)} : ${esc(q.msg)}</div>`).join('')}${tail}`}
 if(p.st=='rest'){const w={pain:'Tu as signalé une douleur : on lève le pied. Si elle persiste, demande l’avis d’un professionnel de santé.',recup:'Tes muscles se renforcent pendant le repos : c’est là que la progression se construit.',vol:'Tu as déjà bien travaillé ces 7 derniers jours : récupérer fait partie du programme.'}[p.why];
  return h+`<div class=st>JOUR DE REPOS</div><p>${w}</p><p class=mut>Mobilité légère (facultatif) : ${MOB[new Date().getDate()%MOB.length]}</p><p class=mut>${p.why=='vol'?'Je te proposerai une séance dès que ta récupération le permet.':'Prochaine séance possible dans '+Math.max(1,p.need-p.gap)+' jour(s).'}</p>${tail}`}
 const mu=[...new Set(p.ex.flatMap(x=>VAR[x.v].m))];
 return h+`<div class=st>SÉANCE DU JOUR</div><b>${TN[p.type]}</b> · ${p.ex.length} exercices${p.soft?' · volume allégé':''}<div>${pills(mu)}</div>${p.ex.map(x=>`<div class=mut>${esc(VAR[x.v].n)} : ${x.sets} × ${x.reps}${VAR[x.v].u=='s'?' s':''}</div>`).join('')}<button class=big onclick=startRun()>Commencer ma séance</button>${tail}`}
function warn(){if(confirm('Signaler une douleur ou une fatigue inhabituelle ? Le programme proposera du repos.')){S.coach.pain=today();save();toast('Noté. Repos conseillé : prends soin de toi.');go('home')}}
let AC=null,TK=null;
function startRun(){const p=plan();if(p.st!='train')return;S.run={t0:Date.now(),type:p.type,cur:0,ex:p.ex.map(x=>Object.assign(x,{v0:x.v}))};save();try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}go('run')}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function tLeft(){const t=S.run&&S.run.timer;if(!t)return null;return t.pause!=null?t.pause:Math.max(0,Math.ceil((t.end-Date.now())/1000))}
function tStart(s){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}S.run.timer={end:Date.now()+s*1000,pause:null,fired:0};save();startTick()}
function tPause(){const t=S.run.timer;if(t.pause!=null){t.end=Date.now()+t.pause*1000;t.pause=null}else t.pause=tLeft();save();go()}
function tAdd(){const t=S.run.timer;if(t.pause!=null)t.pause+=30;else{t.end+=30000;t.fired=0}save();go()}
function tStop(){S.run.timer=null;save();go()}
function ping(){try{navigator.vibrate&&navigator.vibrate([200,100,200]);if(AC)[0,.35].forEach(d=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;o.connect(g);g.connect(AC.destination);g.gain.value=.2;o.start(AC.currentTime+d);o.stop(AC.currentTime+d+.2)})}catch(e){}toast('Repos terminé !')}
function startTick(){if(TK)return;TK=setInterval(()=>{const t=S.run&&S.run.timer;if(!t){stopTick();return}const l=tLeft(),e=$('#tm');if(e)e.textContent=fmt(l);if(l==0&&!t.fired){t.fired=1;save();ping();render()}},250)}
function stopTick(){clearInterval(TK);TK=null}
const tmH=()=>{const t=S.run&&S.run.timer;if(!t)return'';const l=tLeft();return `<div class="tm ${l==0?'end':''}"><b id=tm>${fmt(l)}</b>${l==0?'<span>Repos terminé !</span><button onclick=tStop()>OK</button>':`<button onclick=tPause()>${t.pause!=null?'Reprendre':'Pause'}</button><button onclick=tAdd()>+30 s</button><button onclick=tStop()>Stop</button>`}</div>`};
const cx=()=>S.run.ex[S.run.cur];
function sw(d){const x=cx(),L=ladder(x.key),n=L[L.indexOf(x.v)+d];if(!n)return;if(d>0&&!unlockedV(VAR[n])){toast('Pas encore débloquée : monte d’abord ton rang de base.');return}x.v=n;fill(x);save();go()}
function altEx(){const x=cx(),m=VAR[x.v].m[0],c=Object.keys(VAR).filter(id=>id!=x.v&&keyOf(id)!=x.key&&VAR[id].m[0]==m&&eqOk(VAR[id])&&unlockedV(VAR[id])&&!S.run.ex.some(e=>e.v==id));
 if(!c.length){toast('Aucun exercice équivalent avec ton matériel.');return}x.alt=(x.alt||0)+1;x.v=c[(x.alt-1)%c.length];x.key=keyOf(x.v);x.v0=x.v;x.why=WHY[x.key];fill(x);save();go()}
function setDone(k){const x=cx(),v=+$('#s'+k).value;if(!(v>=0&&v<=500)){toast('Valeur invalide.');return}x.done[k]=v;save();if(k<x.sets-1)tStart(x.rest);go()}
function undoSet(k){cx().done[k]=null;save();go()}
function nav(d){S.run.cur=Math.max(0,S.run.cur+d);save();go()}
function fbk(f){cx().fb=f;if(f=='pain')toast('Arrête cet exercice : la douleur passe avant tout.');S.run.cur++;save();go()}
function run(){const r=S.run;if(!r)return home();
 if(r.cur>=r.ex.length)return `<h1>Bravo !</h1><div class=card><b>Comment te sens-tu ?</b><button class=big onclick="finRun('good')">En forme</button><button class=big onclick="finRun('tired')">Fatigué</button><button class=big onclick="finRun('pain')">Douleur</button><button onclick="nav(-1)">Retour</button></div>${tmH()}`;
 const x=cx(),v=VAR[x.v],L=ladder(x.key),j=L.indexOf(x.v),u=v.u=='s'?' s':'';
 return `<h1>${esc(v.n)}</h1><p class=mut>Exercice ${r.cur+1}/${r.ex.length} · niveau ${j+1}/${L.length} · ${j<x.lv?'régression':j>x.lv?'progression':'variante de ton niveau'}</p>
<div class=card><div class=st>${x.sets} × ${x.reps}${u}</div><p>Repos : ${x.rest} s</p><div>${pills(v.m)}<span class=mut>secondaire :</span> ${pills(v.s)}</div><p class=mut>Pourquoi : ${x.why}</p>
<details><summary>Comment faire</summary><p>${v.how}</p><p class=mut>À éviter : ${v.err}</p></details></div>
<div class=card>${x.done.map((d,k)=>`<div class=row><span>Série ${k+1}</span><input id=s${k} type=number inputmode=numeric value="${d==null?x.reps:d}"><button onclick="${d==null?`setDone(${k})`:`undoSet(${k})`}">${d==null?'✓':'↺'}</button></div>`).join('')}
<button onclick="tStart(${x.rest})">Démarrer le repos</button></div>
<div class=card><button onclick="sw(-1)" ${j>0?'':'disabled'}>Plus facile</button> <button onclick="sw(1)" ${j<L.length-1?'':'disabled'}>Plus dur</button> <button onclick=altEx()>Remplacer</button>
<p class=mut>Ressenti sur cet exercice :</p><button onclick="fbk('cant')">Je n’y arrive pas</button> <button onclick="fbk('hard')">Difficilement</button> <button onclick="fbk('ok')">Je maîtrise</button> <button onclick="fbk('up')">Essayer plus dur</button> <button onclick="fbk('pain')">Douleur</button>
<p><button onclick="nav(-1)" ${r.cur?'':'disabled'}>Précédent</button> <button onclick="nav(1)">Exercice suivant</button></p></div>${tmH()}`}
function finRun(f){const ch=finishRun(f);if(!save())toast('Erreur de sauvegarde : exporte tes données.');const up=ch.filter(k=>k!='G'&&by(k)).map(k=>`${by(k).n} → ${R[S.hist.filter(h=>h.id==k).pop().to]}`);toast(up.length?'Séance enregistrée ! Rang gagné : '+up.join(', '):'Séance enregistrée !');go('home')}
function weightCard(mon){const cur=S.weights.find(x=>x.wk==mon),sk=S.coach.skipW&&S.coach.skipW[mon];let h='<div class=card><b>Poids de la semaine</b> <span class=mut>(facultatif)</span>';
 h+=!cur&&!sk?`<input id=wkg type=number inputmode=decimal step=0.1 placeholder="Poids actuel (kg)"><button class=big onclick="saveW('${mon}')">Enregistrer</button><button onclick="skipW('${mon}')">Passer</button>`:cur?`<p>${cur.kg} kg cette semaine. <button onclick="editW('${mon}')">Modifier</button></p>`:`<p class=mut>Étape passée. <button onclick="editW('${mon}')">Saisir</button></p>`;return h+wChart()+'</div>'}
function saveW(mon){const v=parseFloat($('#wkg').value.replace(',','.'));if(!(v>20&&v<300)){toast('Poids invalide.');return}S.weights=S.weights.filter(x=>x.wk!=mon).concat({wk:mon,d:today(),kg:v}).sort((a,b)=>a.wk<b.wk?-1:1);save();go()}
function skipW(mon){S.coach.skipW=S.coach.skipW||{};S.coach.skipW[mon]=1;save();go()}
function editW(mon){S.weights=S.weights.filter(x=>x.wk!=mon);if(S.coach.skipW)delete S.coach.skipW[mon];save();go()}
function wChart(){const w=S.weights.slice(-12);if(w.length<2)return '<p class=mut>Le graphique apparaît dès deux mesures.</p>';const ks=w.map(x=>x.kg),mn=Math.min(...ks)-.5,mx=Math.max(...ks)+.5,X=i=>20+i*(280/(w.length-1)),Y=k=>100-(k-mn)/(mx-mn)*80,l=w[w.length-1],p=w[w.length-2],dl=l.kg-p.kg;
 return `<svg viewBox="0 0 320 120" style="width:100%"><polyline fill="none" stroke="var(--cy)" stroke-width="3" points="${w.map((x,i)=>X(i)+','+Y(x.kg)).join(' ')}"/>${w.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.kg)}" r="4" fill="var(--pk)"/>`).join('')}<text x="4" y="116" fill="var(--mut)" font-size="11">${w[0].wk}</text><text x="316" y="116" text-anchor="end" fill="var(--mut)" font-size="11">${l.wk}</text></svg><p class=mut>Dernière mesure : ${l.kg} kg · précédente : ${p.kg} kg (${dl>0?'+':''}${dl.toFixed(1)} kg). Le poids n’influence ni tes rangs ni ton programme.</p>`}
function coachBilan(d){const pl=d.ws.filter(s=>s.plan),rows=pl.flatMap(s=>s.plan),mx=p=>Math.max(0,...p.done.filter(n=>n!=null)),bef={},now={},hard=new Set();
 S.sess.filter(s=>s.plan&&s.d<d.mon).forEach(s=>s.plan.forEach(p=>bef[p.v]=Math.max(bef[p.v]||0,mx(p))));
 rows.forEach(p=>{now[p.v]=Math.max(now[p.v]||0,mx(p));if(p.fb=='cant'||p.fb=='hard'||p.done.some(n=>n!=null&&n<p.reps))hard.add(p.v)});
 const imp=Object.keys(now).filter(v=>bef[v]!=null&&now[v]>bef[v]).map(v=>`${VAR[v].n} : ${bef[v]} → ${now[v]}`),ps=rows.reduce((a,p)=>a+p.sets,0),ds=rows.reduce((a,p)=>a+p.done.filter(n=>n!=null).length,0),tr=pl.filter(s=>s.fat=='tired'||s.fat=='pain').length;
 const L=a=>a.length?'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':'<span class=mut>Rien à signaler.</span>';
 return `<div class=card><b>Séances guidées</b><div class=mut>${pl.length} séance(s) · séries prévues ${ps}, réalisées ${ds}</div></div>
<div class=card><b>Exercices améliorés</b>${L(imp)}</div><div class=card><b>Exercices à consolider</b>${L([...hard].map(v=>VAR[v].n))}</div>
<div class=card><b>Récupération</b><div class=mut>${tr?'Fatigue ou douleur signalée '+tr+' fois : le volume est allégé pour t’aider à récupérer.':pl.length?'Aucune fatigue signalée.':'Pas de données cette semaine.'}</div></div>
<div class=card><b>Objectifs de la semaine prochaine</b>${L(Object.keys(now).map(v=>`${VAR[v].n} : ${(S.coach.tgt[v]||tgtOf(VAR[v])).reps}${VAR[v].u=='s'?' s':' reps'} par série`))}</div>`}
function libH(){return '<h2>Bibliothèque</h2>'+Object.keys(LAD).map(k=>{const L=LAD[k].split(',');return `<details class=card><summary>${KN[k]}</summary>${L.map((id,j)=>{const v=VAR[id];return `<div><b>${v.n}</b> <span class=mut>niveau ${j+1}/${L.length}${eqOk(v)?'':' · matériel requis'}${unlockedV(v)?'':' · à débloquer'}</span><div class=mut>Principal : ${v.m.join(', ')} · Secondaire : ${v.s.join(', ')}</div><div>${v.how}</div><div class=mut>À éviter : ${v.err}</div><div class=mut>${j>0?'Plus facile : '+VAR[L[j-1]].n+'. ':''}${j<L.length-1?'Plus dur : '+VAR[L[j+1]].n:''}</div></div>`}).join('<hr>')}</details>`}).join('')}
const DATA=`<div class=card><details><summary>Ajouter un exercice</summary><input id=cn placeholder="Nom"><select id=cu><option value=reps>Répétitions</option><option value=s>Secondes</option></select><input id=ck type=number placeholder="Valeur visée pour le rang S"><button class=big onclick=addEx()>Ajouter</button></details>
<button onclick=exp()>Exporter une sauvegarde</button> <button onclick="$('#imp').click()">Importer</button><input id=imp type=file accept=.json hidden onchange=imp(this)>
<p class=mut>Données stockées sur cet appareil. Exporte régulièrement une sauvegarde.</p><button onclick=reset()>Tout réinitialiser</button></div>`;
function setP(k,v){v=parseFloat(String(v).replace(',','.'));if(v>=0&&v<500){S.prof[k]=v;if(!save())toast('Sauvegarde impossible (stockage bloqué).')}}
function setTheme(k){S.theme=k;applyTheme();save();go()}
function setg(){const p=S.prof;return `<h1>Réglages</h1><h2>Profil</h2><div class=card>${[['age','Âge'],['taille','Taille (cm)'],['poids','Poids (kg)']].map(([k,n])=>`<label class=mut>${n}<input type=number inputmode=decimal value="${p[k]||''}" oninput="setP('${k}',this.value)"></label>`).join('')}<p class=mut>Sauvegardé automatiquement. Le poids est utilisé pour les exercices lestés.</p></div>
<h2>Thème</h2><div class=card>${[['blue','Bleu'],['violet','Violet'],['red','Rouge']].map(([k,n])=>`<button class="${S.theme==k?'sel':''}" onclick="setTheme('${k}')">${n}</button>`).join(' ')}</div>
<h2>Matériel</h2><div class=card><p class=mut>Le programme n’utilise que ce matériel.</p>${eqForm()}</div><h2>Classement</h2><div class=card><button class=big onclick="go('retest')">Refaire mes tests</button><button onclick=resetRanks()>Réinitialiser mes rangs</button><p class=mut>La réinitialisation conserve ton profil et ton historique d’entraînement.</p></div><h2>Données</h2>${DATA}`}
function retest(){const t=curTests();return `<h1>Refaire mes tests</h1><div class=card><p class=mut>Modifie seulement les tests à refaire : les autres restent inchangés. Technique propre, sans douleur, 1 à 2 répétitions avant l’échec. Les nouveaux résultats remplacent tes références ; ton historique est conservé.</p>${TESTS.map(([k,n])=>`<label class=mut>${n}<input id=r_${k} type=number inputmode=numeric min=0 value="${t[k]}"></label>`).join('')}<button class=big onclick=applyRetest()>Confirmer</button><button onclick="go('set')">Annuler</button></div>`}
function applyRetest(){const n={};TESTS.forEach(([k])=>n[k]=Math.max(0,Math.min(+$('#r_'+k).value||0,500)));const g0=glob().i,ch=doRetest(n);
 if(!ch.length){toast('Aucun test modifié.');return}
 if(!save())toast('Sauvegarde impossible (stockage bloqué).');else toast(`Rangs recalculés. Rang global : ${R[g0]} → ${R[glob().i]}`);go('home')}
function resetRanks(){if(!confirm('Réinitialiser tous tes rangs et résultats de référence ? Ton profil et ton historique d’entraînement sont conservés.'))return;doResetRanks();save();toast('Rangs réinitialisés. Refais tes tests pour recalibrer.');go('home')}
render();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
