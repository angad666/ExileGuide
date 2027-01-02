// Fewest losses under an army Power cap (whole or partial stacks, empty slots allowed), scored under normal, 1.5x enemy damage, no Guide aura, mirrored columns and other start distances, then re-tested on unseen conditions.
// SIEGE=1 keeps one middle back slot for the siege weapon and scores every army with it in back 2 and in back 3 (printed as back 2; for back 3 swap those two slots). It also needs troops in front slots 2 and 3, because the simulation does not model enemies reaching the weapon.
// Front stacks under 800,000 total Life and short-range support (Hornbearer, Wardrum Kin) behind an empty front slot are penalised: both died in real fights. Any other back stack behind an empty front slot gets a smaller penalty: 458 of 845 Tormentors died there once, other ranged stacks lost nothing.
// node lowpower.mjs battles/x.json <power cap> <min front stacks> whole|part <seed> [seconds]   Optional START='[[reserve index,count]|null x8]' in the environment.
import os from 'os';import fs from 'fs';try{os.setPriority(0,10);}catch{}
const{load,sim,SC}=await import('./solve.mjs'),MINLIFE=8e5,SG=!!process.env.SIEGE,VS=g=>SG?[g,[...g.slice(0,5),g[6],g[5],g[7]]]:[g];
const[,,F,capS,mfS,mode,seed,sec]=process.argv,cap=+capS,mf=+mfS,T=(+sec||40)*1000,{en,res}=load(F),need=JSON.parse(fs.readFileSync(F,'utf8')).requiredPower||0,MIN=300,t0=Date.now();
let s=+seed*7919+1;const rnd=()=>(s=(s*48271)%2147483647)/2147483647;
const nm=x=>(x.rank?x.rank[0]+'.':'')+x.name,P=g=>g.reduce((q,u)=>q+(u?u.n*u.power:0),0),mk=c=>c.map(x=>x&&({...res[x[0]],n:x[1]}));
const X=[{},{ed:1.5},{noI:1},{mirror:true},{gap:22},{ed:1.5,gap:40}],memo=new Map();
function sc(c){const k=JSON.stringify(c);if(memo.has(k))return memo.get(k);const g=mk(c),p=P(g);let q=0,v;
 if(SG&&(c[5]||!c[1]||!c[2]))v=1e9;else if(p>cap)v=1e7+p-cap;else if(p<need)v=1e7+need-p;else if(g.slice(0,4).filter(Boolean).length<mf)v=1e8;else if(g.slice(0,4).some(u=>u&&(u.ranged||u.A.has('MotivatingPercent'))))v=1e9;
 else{for(let i=0;i<4;i++){const u=g[i];if(u&&u.n*u.life<MINLIFE)q+=12*(2000*(1-u.n*u.life/MINLIFE)+500);}
  const W=VS(g);for(const g of W){for(let i=4;i<8;i++)if(g[i]&&!g[i-4])q+=12*(g[i].A.has('MotivatingPercent')?200:60);
  X.forEach((y,i)=>{for(const x of[SC[i],SC[(i+3)%6]]){const r=sim(g,en,{...x,dt:.5,...y});q+=r.lost+r.pw*.05+(r.win?0:1e5*(1+r.left));}});}v=q/12/W.length;}
 memo.set(k,v);return v;}
const opts=i=>{const N=res[i].n;if(mode==='whole'||N<=MIN)return[N];const o=[];for(const f of[300,400,500,600,700,800,1000,1200,1500,1800,2100,2500,3000,4000])if(f<N)o.push(f);o.push(N);return o;};
let best=[1e18];let runs=0;
while(Date.now()-t0<T){runs++;let cur;if(runs===1&&process.env.START)cur=JSON.parse(process.env.START);else do{cur=Array(8).fill(null);const k=3+(rnd()*4|0);for(let z=0;z<k;z++){const v=rnd()*res.length|0,a=rnd()*8|0;if(cur.some(x=>x&&x[0]===v))continue;const o=opts(v);cur[a]=[v,o[rnd()*o.length|0]];}}while(sc(cur)>=1e7&&rnd()<.97);
 let cs=sc(cur),stuck=0;
 for(;Date.now()-t0<T;){const a=rnd()*8|0,n=cur.slice(),z=rnd();if(z<.2&&n[a]&&mode==='part'){const o=opts(n[a][0]),j=o.indexOf(n[a][1]),b=rnd()*8|0;n[a]=[n[a][0],o[Math.max(0,Math.min(o.length-1,j+(rnd()<.5?-1:1)))]];if(b!==a&&n[b]&&rnd()<.5){const q=opts(n[b][0]);n[b]=[n[b][0],q[rnd()*q.length|0]];}}else if(z<.35){const b=rnd()*8|0;[n[a],n[b]]=[n[b],n[a]];}else if(z<.45)n[a]=null;else{const v=rnd()*res.length|0;if(n.some((x,j)=>x&&x[0]===v&&j!==a))continue;const o=opts(v);n[a]=[v,o[rnd()*o.length|0]];if(rnd()<.3){n[rnd()*8|0]=null;}}
  if(SG)n[5]=null;const ns=sc(n);if(ns<cs){cs=ns;cur=n;stuck=0;}else if(++stuck>700)break;}
 if(cs<best[0])best=[cs,cur];}
const g=mk(best[1]),run=x=>SC.map(k=>sim(g,en,{...k,...x})),av=R=>Math.round(R.reduce((q,r)=>q+r.lost,0)/6),w=R=>R.filter(r=>r.win).length,A=run({}),d=Array(8).fill(0);A.forEach(r=>r.det.forEach(z=>d[z[2]]+=z[3]/6));
const H=[];for(const s of SC)for(const gap of[12,18,26,35])for(const ed of[1,1.3])for(const noI of[0,1])for(const mirror of[false,true])H.push({...s,gap,ed,noI,mirror});
const HR=H.map(k=>sim(g,en,k)),hl=HR.map(r=>r.lost).sort((a,b)=>a-b);
const f=x=>{const R=run(x);return av(R)+(w(R)<6?`(${w(R)}/6 win)`:'');};
console.log(`${mode} front>=${mf} cap ${cap} s${seed} | POWER ${P(g)} | lost ${f({})} worst ${Math.round(Math.max(...A.map(r=>r.lost)))} | 2x ${f({ed:2})} | noGuide ${f({noI:1})} | unseen: median ${Math.round(hl[hl.length>>1])} p90 ${Math.round(hl[Math.floor(hl.length*.9)])} wins ${HR.filter(r=>r.win).length}/${HR.length}\n   I: ${g.slice(0,4).map(u=>u?u.n+' '+nm(u):'-').join(', ')} | II: ${g.slice(4).map(u=>u?u.n+' '+nm(u):'-').join(', ')} | per slot ${d.map(Math.round).join(' ')} | runs ${runs} | START ${JSON.stringify(best[1])}`);
