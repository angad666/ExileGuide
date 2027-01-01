// Rank siege line-ups that keep the same front row for the siege weapon in back 2 and back 3: node both.mjs <folder with siege output> battles/x.json
// Prints avg/wins/min/max at 1x and 2x enemy damage per slot, then losses per slot, and the average if each own stack is left out or each enemy stack is removed.
import fs from 'fs';import{load,sim,SC}from'./solve.mjs';
const[,,D,F]=process.argv,{en,res}=load(F),nm=x=>x?(x.rank?x.rank[0]+'.':'')+x.name:'[SIEGE]',S=new Map();
for(const f of fs.readdirSync(D))for(const m of fs.readFileSync(D+'/'+f,'utf8').matchAll(/I: (.*?) \| II: (.*?) \|/g)){const g=(m[1]+', '+m[2]).split(', ');const a=g.slice(),i=g.indexOf('[SIEGE]');if(i!==5&&i!==6)continue;if(i===6)[a[5],a[6]]=[a[6],a[5]];S.set(a.join(),a);}
const G=a=>a.map(n=>res.find(u=>nm(u)===n)||null),flip=g=>{const h=g.slice();[h[5],h[6]]=[h[6],h[5]];return h;};
const run=(g,e,ed)=>{const R=SC.map(c=>sim(g,e,{...c,ed})),v=R.map(r=>r.lost),a=Array(8).fill(0);R.forEach(r=>r.det.forEach(d=>a[d[2]]+=d[3]/6));return{av:v.reduce((q,x)=>q+x,0)/6,w:R.filter(r=>r.win).length,lo:Math.min(...v),hi:Math.max(...v),pw:R.reduce((q,r)=>q+r.pw,0)/6,a};};
const s=r=>[r.av,r.w,r.lo,r.hi].map(Math.round).join('/');
const O=[...S.values()].map(a=>{const g=G(a),h=flip(g),r=[run(g,en,1),run(g,en,2),run(h,en,1),run(h,en,2)];return{a,g,h,r,k:r.reduce((q,x)=>q+x.av+x.pw/10+(6-x.w)*1e4,0)};}).sort((a,b)=>a.k-b.k);
for(const o of O.slice(0,5)){console.log(`\n${o.a.join(', ')}\n  back 2: ${s(o.r[0])} | 2x ${s(o.r[1])} pw ${Math.round(o.r[0].pw)} loss ${o.r[0].a.map(Math.round).join(' ')}\n  back 3: ${s(o.r[2])} | 2x ${s(o.r[3])} pw ${Math.round(o.r[2].pw)} loss ${o.r[2].a.map(Math.round).join(' ')}`);
 for(const[l,g]of[['back 2',o.g],['back 3',o.h]])console.log(`  ${l} without: ${g.map((u,i)=>{if(!u)return'';const r=run(g.map((v,j)=>j===i?null:v),en,1);return`${nm(u)} ${Math.round(r.av)}/${r.w}`;}).filter(Boolean).join(', ')}\n  ${l} kill: ${en.map((u,i)=>u.name+u.n+' '+Math.round(run(g,en.map((v,j)=>j===i?null:v),1).av)).join(', ')}`);}
