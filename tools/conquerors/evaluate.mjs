// Stress-test finalists at 1x, 1.5x and 2x enemy damage: node evaluate.mjs <folder with solve/refine output> battles/x.json <file prefix>
// Prints avg/wins/min/max per damage level, average Power lost, losses per slot, and the average loss if each enemy stack is removed.
import fs from 'fs';const{load,sim,SC}=await import('./solve.mjs');
const[,,D,F,pre]=process.argv,{en,res}=load(F);const nm=x=>(x.rank?x.rank[0]+'.':'')+x.name;const S=new Set();
for(const f of fs.readdirSync(D))if(f.startsWith(pre))for(const m of fs.readFileSync(D+'/'+f,'utf8').matchAll(/I: (.*?) \| II: (.*?) \|/g))S.add(m[1]+', '+m[2]);
const O=[...S].map(s=>{const g=s.split(', ').map(x=>res.find(u=>nm(u)===x)||null);const sh=(e,ed)=>{const l=SC.map(c=>sim(g,e,{...c,ed})),v=l.map(r=>r.lost);return[Math.round(v.reduce((q,r)=>q+r,0)/6),l.filter(r=>r.win).length,Math.round(Math.min(...v)),Math.round(Math.max(...v))];};
const a=Array(8).fill(0);let pw=0;SC.forEach(c=>{const r=sim(g,en,{...c,ed:1});pw+=r.pw/6;r.det.forEach(d=>a[d[2]]+=d[3]/6);});return{s,g,pw,x:[1,1.5,2].map(e=>sh(en,e)),a:a.map(Math.round),sh};}).sort((a,b)=>a.x[0][0]+a.x[2][0]-b.x[0][0]-b.x[2][0]);
for(const o of O.slice(0,6))console.log(o.s,'\n  ',o.x.map(x=>x.join('/')).join(' | '),'pw',Math.round(o.pw),'loss',o.a.join(' '),'\n   kill',en.map((u,i)=>u.name+u.n+':'+o.sh(en.map((v,j)=>j===i?null:v),1)[0]).join(', '));
