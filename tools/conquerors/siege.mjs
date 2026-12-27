// 7 troops + siege weapon: node siege.mjs battles/x.json "<8-unit line-up>" <blocked slot 0-7> [seconds]
import {load,sim,SC,score,place} from './solve.mjs';
const{en,res}=load(process.argv[2]),p=+process.argv[4],T=(+process.argv[5]||12)*1000,t0=Date.now();
const nm=x=>x?(x.rank?x.rank[0]+'.':'')+x.name:'[SIEGE]';
const base=process.argv[3].split(',').map(n=>res.findIndex(r=>nm(r)===n.trim())),G=ix=>place(ix,res);
let starts=base.map((_,u)=>{const c=base.slice();if(u!==p)c[u]=base[p];c[p]=-1;return[score(G(c),en),c];}).sort((a,b)=>a[0]-b[0]).slice(0,3),best=[1e18];
for(let[cs,cur]of starts){for(;Date.now()-t0<T;){let b=null,bs=cs;const tr=n=>{const s=score(G(n),en);if(s<bs){bs=s;b=n;}};
 for(let i=0;i<8;i++){if(i===p)continue;for(let j=i+1;j<8;j++)if(j!==p){const n=cur.slice();[n[i],n[j]]=[n[j],n[i]];tr(n);}for(let v=0;v<res.length;v++)if(!cur.includes(v)){const n=cur.slice();n[i]=v;tr(n);}}
 if(!b)break;cur=b;cs=bs;}if(cs<best[0])best=[cs,cur];}
const x=G(best[1]),run=e=>SC.map(s=>sim(x,e,s)),av=R=>Math.round(R.reduce((q,r)=>q+r.lost,0)/R.length),R=run(en),ag=Array(8).fill(0);R.forEach(r=>r.det.forEach(d=>ag[d[2]]+=d[3]/R.length));
console.log(`slot ${p<4?'I':'II'}${p%4+1} blocked: avg ${av(R)} win ${R.every(r=>r.win)} | ${R.map(r=>Math.round(r.lost)).join(' ')} | I: ${x.slice(0,4).map(nm).join(', ')} | II: ${x.slice(4).map(nm).join(', ')} | losses ${ag.map(Math.round).join(' ')} | power ${x.reduce((q,u)=>q+(u?u.n*u.power:0),0)}\n   kill: ${en.map((u,i)=>{const e=en.slice();e[i]=null;return u.name+' '+u.n+': '+av(run(e));}).join(', ')}`);
