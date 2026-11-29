// ===== LOGIQUE =====
const R=['E','D','D+','C','C+','C++','B','B+','B++','A','A+','A++','S','S+','SS'];
const BASE=[3,6,10,14,18,22,27,32,38,45,52,60,70,80];
const FX=[['pompes','Pompes','push',1],['diamant','Pompes diamant','push',.6],['incl','Pompes inclinées','push',1.5],['dips','Dips','push',.5],['trac','Tractions','pull',.3],['crunch','Crunchs','core',1.5],['jambes','Relevés de jambes','core',.7],['gainage','Gainage (secondes)','core',3,'s'],['squat','Squats','legs',2],['saut','Squats sautés','legs',1],['fentes','Fentes','legs',1.2],['pistol','Pistol squats','legs',.25]].map(([id,n,cat,k,u])=>({id,n,cat,k,u:u||'reps'}));
const AX=[['mu','Muscle-up',.1,[['trac',8],['dips',6]]],['lsit','L-sit (secondes)',.5,[['gainage',5],['jambes',5]]],['fl','Front lever (secondes)',.2,[['trac',7],['gainage',6]]],['hs','Handstand (secondes)',1,[['pompes',6],['gainage',4]]]].map(([id,n,k,req])=>({id,n,cat:'adv',k,u:id=='mu'?'reps':'s',adv:1,req}));
const CATN={push:'Poussée',pull:'Tirage',core:'Abdos & gainage',legs:'Jambes',adv:'Exercices avancés',cust:'Mes exercices'};
const K='cali-v1';let S=null;
try{S=JSON.parse(localStorage.getItem(K)||'null')}catch(e){S=null}
S=S||{prof:null,start:{},sess:[],hist:[],custom:[]};S.theme=S.theme||'blue';S.ref=S.ref||{};S.tests=S.tests||null;
const TCOL={blue:'#0A1236',violet:'#12062A',red:'#200508'};
function applyTheme(){if(typeof document==='undefined')return;document.documentElement.dataset.theme=S.theme;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=TCOL[S.theme]||TCOL.blue}
applyTheme();
let P=[],saveErr=null;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}};
const ALL=()=>FX.concat(AX,S.custom),by=id=>ALL().find(e=>e.id===id);
const th=(e,i)=>Math.ceil(+(BASE[i]*e.k).toFixed(6));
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
function record(items,d){const b=snap();S.sess.push({id:Date.now(),d,items});const a=snap(),ch=[];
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
 S.tests=Object.assign({},t,n);logCh(b);return ch}
function doResetRanks(){const b=snap(),now=Date.now();S.start={};S.tests=null;S.ref={};ALL().forEach(e=>S.ref[e.id]=now);logCh(b)}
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
 a.innerHTML=({home,log,auto,week,hist,set:setg,retest})[tab]();window.scrollTo(0,0)}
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
<div class=hub><div class=vis>${badge(g.i,'big')}</div><div class=menu>${[['log','Séance','Enregistrer'],['auto','Auto','Dicter sa séance'],['week','Bilan','Ta semaine'],['hist','Historique','Records et rangs']].map(([k,t,s])=>`<a onclick="go('${k}')"><b>${t}</b><small>${s}</small></a>`).join('')}</div></div>`}
function nextB(){const x=new Date(),w=x.getDay();if(w>0&&w<6)x.setDate(x.getDate()+6-w);
 return `<h2>À venir</h2><div class=next onclick="go('week')"><div class=d>${x.getDate()}<small>${x.toLocaleDateString('fr-FR',{month:'short'}).toUpperCase()}</small></div><div><b>Bilan hebdomadaire</b><div class=yl>${w==0||w==6?'Disponible aujourd’hui':'Samedi et dimanche'}</div></div></div>`}
function addEx(){const n=$('#cn').value.trim(),s=+$('#ck').value;if(!n||!(s>0)){toast('Nom et valeur visée requis.');return}
 S.custom.push({id:'c'+Date.now(),n,cat:'cust',k:s/60,u:$('#cu').value,cust:1});save();go()}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='cali-sauvegarde-'+today()+'.json';a.click()}
function imp(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.prof||!Array.isArray(d.sess))throw 0;S=d;save();toast('Sauvegarde importée.');go('home')}catch(e){toast('Fichier invalide.')}};r.readAsText(f)}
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
 return `<h1>Bilan de la semaine</h1>${full?'':'<div class=card>Bilan provisoire. Le bilan complet est prévu samedi et dimanche.</div>'}
<div class=card><b>${d.ws.length} séance(s)</b><div class=mut>Exercices : ${d.worked.map(i=>by(i).n).join(', ')||'aucun pour l\'instant'}</div></div>
<div class=card><b>Records battus</b><div class=mut>${d.prs.map(i=>by(i).n).join(', ')||'Aucun cette semaine.'}</div></div>
<div class=card><b>Changements de rang</b><div>${d.ch.map(h=>`<span class=chip>${h.id=='G'?'Global':by(h.id).n} ${badge(h.from)}→${badge(h.to)}</span>`).join('')||'<span class=mut>Aucun.</span>'}</div></div>
${full?`<div class=card><b>Conseils pour la semaine prochaine</b><p class=mut>Facultatifs, à adapter à ta forme.</p><ul>${adv||'<li>Aucune séance cette semaine : reprends doucement avec 2 séances.</li>'}</ul>
<p>🎯 Point faible : <b>${weak.n}</b> (rang ${R[idxOf(weak)]}${d.worked.includes(weak.id)?'':', non travaillé cette semaine'}). Ajoute-le 1 à 2 fois.</p>${d.ws.length>4?'<p>😴 Beaucoup de séances : garde 1 à 2 jours de repos.</p>':''}<p class=mut>Progresse de 5 à 10 % maximum et garde une technique propre.</p></div>`:''}`}
function hist(){const g=S.hist.filter(h=>h.id=='G');
 return `<h1>Historique</h1><h2>Évolution globale</h2><div class=card>${badge(0)}${g.map(h=>` → ${badge(h.to)}`).join('')||''}<div class=mut>${g.map(h=>h.d+' : '+R[h.to]).join(' · ')||'Aucun changement de rang global.'}</div></div>
<h2>Records</h2><div class=card>${ALL().filter(unlocked).map(e=>`<div class=chip>${badge(idxOf(e))} ${esc(e.n)} : <b>${Math.floor(best(e))}</b></div>`).join('<br>')}</div>
<h2>Changements de rang</h2><div class=card>${S.hist.filter(h=>h.id!='G').slice().reverse().map(h=>`<div class=chip>${h.d} ${esc(by(h.id)?by(h.id).n:'?')} ${badge(h.from)}→${badge(h.to)}</div>`).join('<br>')||'<span class=mut>Rien pour l\'instant.</span>'}</div>
<h2>Séances</h2>${S.sess.slice().reverse().map(s=>`<div class=card><b>${s.d}</b><div class=mut>${s.items.map(i=>`${esc(by(i.id)?by(i.id).n:'?')} ${i.sets}×${i.reps}${i.w?' +'+i.w+'kg':''}${i.note?' ('+esc(i.note)+')':''}`).join('<br>')}</div></div>`).join('')||'<div class=card>Aucune séance enregistrée.</div>'}`}
const DATA=`<div class=card><details><summary>Ajouter un exercice</summary><input id=cn placeholder="Nom"><select id=cu><option value=reps>Répétitions</option><option value=s>Secondes</option></select><input id=ck type=number placeholder="Valeur visée pour le rang S"><button class=big onclick=addEx()>Ajouter</button></details>
<button onclick=exp()>Exporter une sauvegarde</button> <button onclick="$('#imp').click()">Importer</button><input id=imp type=file accept=.json hidden onchange=imp(this)>
<p class=mut>Données stockées sur cet appareil. Exporte régulièrement une sauvegarde.</p><button onclick=reset()>Tout réinitialiser</button></div>`;
function setP(k,v){v=parseFloat(String(v).replace(',','.'));if(v>=0&&v<500){S.prof[k]=v;if(!save())toast('Sauvegarde impossible (stockage bloqué).')}}
function setTheme(k){S.theme=k;applyTheme();save();go()}
function setg(){const p=S.prof;return `<h1>Réglages</h1><h2>Profil</h2><div class=card>${[['age','Âge'],['taille','Taille (cm)'],['poids','Poids (kg)']].map(([k,n])=>`<label class=mut>${n}<input type=number inputmode=decimal value="${p[k]||''}" oninput="setP('${k}',this.value)"></label>`).join('')}<p class=mut>Sauvegardé automatiquement. Le poids est utilisé pour les exercices lestés.</p></div>
<h2>Thème</h2><div class=card>${[['blue','Bleu'],['violet','Violet'],['red','Rouge']].map(([k,n])=>`<button class="${S.theme==k?'sel':''}" onclick="setTheme('${k}')">${n}</button>`).join(' ')}</div>
<h2>Classement</h2><div class=card><button class=big onclick="go('retest')">Refaire mes tests</button><button onclick=resetRanks()>Réinitialiser mes rangs</button><p class=mut>La réinitialisation conserve ton profil et ton historique d’entraînement.</p></div><h2>Données</h2>${DATA}`}
function retest(){const t=curTests();return `<h1>Refaire mes tests</h1><div class=card><p class=mut>Modifie seulement les tests à refaire : les autres restent inchangés. Technique propre, sans douleur, 1 à 2 répétitions avant l’échec. Les nouveaux résultats remplacent tes références ; ton historique est conservé.</p>${TESTS.map(([k,n])=>`<label class=mut>${n}<input id=r_${k} type=number inputmode=numeric min=0 value="${t[k]}"></label>`).join('')}<button class=big onclick=applyRetest()>Confirmer</button><button onclick="go('set')">Annuler</button></div>`}
function applyRetest(){const n={};TESTS.forEach(([k])=>n[k]=Math.max(0,Math.min(+$('#r_'+k).value||0,500)));const g0=glob().i,ch=doRetest(n);
 if(!ch.length){toast('Aucun test modifié.');return}
 if(!save())toast('Sauvegarde impossible (stockage bloqué).');else toast(`Rangs recalculés. Rang global : ${R[g0]} → ${R[glob().i]}`);go('home')}
function resetRanks(){if(!confirm('Réinitialiser tous tes rangs et résultats de référence ? Ton profil et ton historique d’entraînement sont conservés.'))return;doResetRanks();save();toast('Rangs réinitialisés. Refais tes tests pour recalibrer.');go('home')}
render();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
