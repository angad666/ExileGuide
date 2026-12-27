// Conquerors army solver: node solve.mjs battles/<file>.json [seconds] [seed] [power]
// Simulates stacks in 2D (reach, speed, attack time, counters, auras). Row I is melee only. Unknown rules (aura width, mirroring, melee frontage, share of ranged that can fire) are varied and averaged.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const D=JSON.parse(fs.readFileSync(path.join(dir,'army-data-1.0.1.json'),'utf8'));
const U=Object.fromEntries(D.Units.map(u=>[u.Name,u]));
export function mk([name,n,rank]){const u=U[name];if(!u)throw Error('unknown unit '+name);const f=D.Facts[u.Id]||{},A=new Set(u.Abilities||[]),R=new Set(u.Resistances||[]),T=new Set(u.Tags);
 const k=rank==='Elite'?2:rank==='Veteran'?1.5:1;
 return {name,n,rank,power:u.Power,life:u.Life*k,dps:f.Idle?0:u.Damage*k/(f.Seconds||1.5),reach:u.Reach,speed:u.Speed,A,R,T,ranged:T.has('Ranged'),
 el:A.has('DamageFire')?'Fire':A.has('DamageLightning')?'Lightning':A.has('DamageCold')?'Cold':null};}
const EFF={EffectiveBeasts:'Beast',EffectiveHumans:'Human',EffectiveUndead:'Undead',EffectiveLightweight:'Lightweight',EffectiveGargantuan:'Gargantuan'};
function mult(a,d,dI,dB,gv){let m=1;if(gv&&a.el&&d.name==='Gargoyle Demon')m*=2;for(const k in EFF)if(a.A.has(k)&&d.T.has(EFF[k]))m*=2;
 if(a.el){if(d.R.has(a.el+'Vulnerable'))m*=2;if(d.R.has(a.el+'Resistant'))m*=.5;}
 else{if(dI||d.A.has('Intangible'))m*=.1;else if(d.A.has('Sturdy'))m*=.5;}
 if(a.ranged&&d.A.has('BlocksRanged')&&!dB)m*=.25;
 if(a.A.has('UnholyMagic')&&d.A.has('ImmunityUndeadMagic'))m=0;return m;}
const H=(x,y)=>Math.sqrt(x*x+y*y);
function auras(g,o,sc){return g.map((s,i)=>{if(!s)return null;const c=i%4,r=i>>2;let dm=1,lf=1,intan=false,brk=false,v=0,el=null;
 g.forEach((t,j)=>{if(!t||j===i)return;const tc=j%4,tr=j>>2,adj=(tc===c&&tr!==r)||(tr===r&&Math.abs(tc-c)===1),ali=tc===c||tr===r;
  if(t.A.has('MotivatingPercent')&&ali)dm=Math.max(dm,1.5);
  if(t.A.has('BuffAlliedLife')&&adj)lf=1.5;
  if(r===0&&tr===1&&(sc.rowAura||tc===c)){if(t.A.has('AlliesIntangible')&&!sc.noI)intan=true;if(t.A.has('BuffsAllies'))dm*=2;}
  if(!s.ranged&&adj){if(t.A.has('EmpowersMeleeWithFire'))el='Fire';if(t.A.has('EmpowersWithLightning'))el=el||'Lightning';}
  if(t.A.has('Vampiric'))v++;});
 if(s.A.has('Vampiric')&&sc.vamp){dm*=1+.2*v;lf*=1+.2*v;}
 if(r===0){const f=o[sc.mirror?3-c:c];if(f&&f.A.has('ArmourBreaking'))brk=true;}
 o.forEach((t,j)=>{if(t&&t.A.has('SiphoningShot')&&j%4===(sc.mirror?3-c:c))lf*=.5;});
 return{dm,lf,intan,brk,el};});}
export function sim(me,en,sc,log){const sides=[me,en].map((g,si)=>{const au=auras(g,si?me:en,{...sc,vamp:si===0});return g.map((s,i)=>{if(!s)return null;let c=i%4;if(si&&sc.mirror)c=3-c;
  if(!si&&sc.vet&&s.rank==='Veteran')s={...s,life:s.life/1.5*sc.vet,dps:s.dps/1.5*sc.vet};const L=s.life*au[i].lf;return{s:au[i].el&&!s.el?{...s,el:au[i].el}:s,L,hp:s.n*L,max:s.n*L,dps:s.dps*au[i].dm,I:au[i].intan,B:au[i].brk,x:c*10,y:(si?1:-1)*(sc.gap/2+(i>>2)*8),slot:i};}).filter(Boolean);});
 const M=sides.map((S,k)=>S.map(a=>sides[1-k].map(d=>mult(a.s,d.s,d.I,d.B,sc.gv)))),dt=sc.dt||.25;let t=0;
 for(;t<240;t+=dt){const dm=sides.map(S=>S.map(()=>0));let alive=[0,0];
  for(let k=0;k<2;k++)sides[k].forEach((a,i)=>{if(a.hp<=0)return;alive[k]++;let b=-1,bd=1e9;const back=a.s.A.has('TargetsBackLine')||a.s.name==='Gemling Sniper';
   sides[1-k].forEach((d,j)=>{if(d.hp<=0)return;let q=H(a.x-d.x,a.y-d.y);if(back&&d.slot>3)q-=1000;if(a.s.A.has('DazeRanged')&&d.s.ranged)q-=1000;if(q<bd){bd=q;b=j;}});if(b<0)return;
   const d=sides[1-k][b],q=H(a.x-d.x,a.y-d.y),re=Math.max(a.s.reach,2.5);
   if(q<=re){if((a.s.A.has('DazesFrontline')&&!d.s.ranged)||(a.s.A.has('DazeRanged')&&d.s.ranged))d.dzN=1;let n=Math.ceil(a.hp/a.L);if(!a.s.ranged)n=Math.min(n,sc.front*(a.s.reach>8?2:1),Math.ceil(a.s.n*(sc.rel||1)*(a.s.reach>8?2:1)));else if(k===0)n*=sc.fire;dm[1-k][b]+=n*a.dps*M[k][i][b]*dt*(a.dz&&!a.s.A.has('Unstoppable')?(sc.dz??1):1)*(k?sc.ed||1:1);}
   else{const st=Math.min(a.s.speed*dt,q-re+.01);a.nx=a.x+(d.x-a.x)/q*st;a.ny=a.y+(d.y-a.y)/q*st;}});
  for(let k=0;k<2;k++)sides[k].forEach((a,i)=>{a.hp-=dm[k][i];a.dz=a.dzN;a.dzN=0;if(a.nx!==undefined){a.x=a.nx;a.y=a.ny;a.nx=undefined;}});
  if(!alive[0]||!alive[1])break;}
 let lost=0,pw=0;const det=sides[0].map(a=>{const l=Math.min(a.s.n,Math.max(0,(a.max-Math.max(0,a.hp))/a.L));lost+=l;pw+=l*a.s.power;return[a.s.name,a.s.rank||'',a.slot,Math.round(l)];});
 const el=sides[1].reduce((q,a)=>q+Math.max(0,a.hp)/a.max,0);return{lost,pw,win:el<=0,left:el,t,det};}
// Rule sets that best fit the battles fought with a known line-up (node calibrate.mjs). dz = damage share left while Dazed; not in the game data, so varied.
// Refit on five battles: Guide covers only the stack directly in front of it (rowAura false), simulated totals then average about 1.0-1.2x the real ones.
export const SC=[[0,1,75,1,.5,15,.5,1],[0,0,150,1,1,30,.5,1],[0,1,300,1,1,15,.5,1],[0,0,300,1,1,15,.5,1],[0,0,75,1,.5,15,.5,1.5],[0,0,150,1,1,15,.5,1]].map(([r,gv,front,rel,fire,gap,dz,vet])=>({rowAura:!!r,gv,front,rel,fire,gap,dz,vet,mirror:false}));
export function load(f){const B=JSON.parse(fs.readFileSync(f,'utf8'));const en=[...B.enemyRowI,...B.enemyRowII].map(x=>x&&mk(x));const p=en.reduce((q,s)=>q+(s?s.n*s.power:0),0);
 if(B.enemyPower&&p!==B.enemyPower)console.error(`WARNING power check: units sum ${p}, screen ${B.enemyPower}`);need=B.requiredPower||0;return{en,res:B.reserve.map(mk)};}
export const place=(ix,res)=>ix.map(i=>{if(i<0)return null;const k=ix.filter(j=>j===i).length;return k===1?res[i]:{...res[i],n:Math.floor(res[i].n/k)};});
// The 2026-12-27 dig site battle: 94 Osseodons (0.22M Life) died in front of 2,570 Guides and 2,222 Guides followed.
export const MINLIFE=5e5;
let need=0;export function score(g,en,byPower){let q=0;if(need&&g.reduce((a,u)=>a+(u?u.n*u.power:0),0)<need)return 1e9;for(let i=0;i<4;i++){const u=g[i];if(!u)continue;if(u.ranged||u.A.has('MotivatingPercent'))return 1e9;if(u.n*u.life<MINLIFE)q+=2000*(1-u.n*u.life/MINLIFE)+500;}
 // ROBUST=1: half the rule sets get double enemy damage
 for(const[k,sc]of SC.entries()){const r=sim(g,en,{...sc,dt:.5,...(process.env.ROBUST&&k%2?{ed:2}:{})});q+=(byPower?r.pw:r.lost+r.pw*.1)+(r.win?0:1e5*(1+r.left));}return q/SC.length;}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const{en,res}=load(process.argv[2]);const T=(+process.argv[3]||40)*1000,byP=process.argv[5]==='power';let s=+process.argv[4]||1;const rnd=()=>(s=(s*48271)%2147483647)/2147483647;
 const G=ix=>place(ix,res),split=process.argv.includes('split');const top=new Map(),t0=Date.now();let runs=0;
 while(Date.now()-t0<T){let cur=res.map((_,i)=>i).sort(()=>rnd()-.5).slice(0,8);while(cur.length<8)cur.push(-1);let cs=score(G(cur),en,byP),temp=1;runs++;
  for(let it=0;it<700&&Date.now()-t0<T;it++){const n=cur.slice(),a=rnd()*8|0;if(rnd()<.5){const b=rnd()*8|0;[n[a],n[b]]=[n[b],n[a]];}else{const v=rnd()*res.length|0;if(!split&&n.includes(v))continue;n[a]=v;}
   const ns=score(G(n),en,byP);temp=.25*(1-it/700)+.001;if(ns<cs||rnd()<Math.exp((cs-ns)/(cs*temp*.3+1e-9))){cur=n;cs=ns;top.set(n.join(),ns);}}}
 const best=[...top].sort((a,b)=>a[1]-b[1]).slice(0,4);
 for(const[k,v]of best){const g=G(k.split(',').map(Number)),R=SC.map(sc=>sim(g,en,sc)),nm=x=>x?(x.rank?x.rank[0]+'.':'')+x.name:'-';
  console.log(v.toFixed(1),'| I:',g.slice(0,4).map(nm).join(', '),'| II:',g.slice(4).map(nm).join(', '),'| lost',R.map(r=>Math.round(r.lost)+(r.win?'':'L')).join(' '),'| avg pw',Math.round(R.reduce((q,r)=>q+r.pw,0)/R.length));}
 console.log('restarts',runs);}
