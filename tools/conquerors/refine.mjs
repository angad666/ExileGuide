// Polish one line-up: node refine.mjs battles/x.json "I1,I2,I3,I4,II1,II2,II3,II4" [seconds]   (prefix V. = Veteran, E. = Elite)
import {load,sim,SC,score,place} from './solve.mjs';
const{en,res}=load(process.argv[2]);const T=(+process.argv[4]||45)*1000,t0=Date.now();
const nm=x=>(x.rank?x.rank[0]+'.':'')+x.name,f=n=>res.findIndex(r=>nm(r)===n.trim());
let cur=process.argv[3].split(',').map(f);if(cur.some(i=>i<0))throw Error('unit not in reserve');
const G=ix=>place(ix,res),split=process.argv.includes('split');let cs=score(G(cur),en),done=false;
while(Date.now()-t0<T){let b=null,bs=cs;const tr=n=>{const s=score(G(n),en);if(s<bs){bs=s;b=n;}};
 for(let i=0;i<8;i++){for(let j=i+1;j<8;j++){const n=cur.slice();[n[i],n[j]]=[n[j],n[i]];tr(n);}for(let v=0;v<res.length;v++)if(v!==cur[i]&&(split||!cur.includes(v))){const n=cur.slice();n[i]=v;tr(n);}}
 if(!b){done=true;break;}cur=b;cs=bs;}
const x=G(cur),run=(a,e)=>SC.map(s=>sim(a,e,s)),avg=(R,k)=>Math.round(R.reduce((q,r)=>q+r[k],0)/R.length),R=run(x,en);
console.log(`avg ${avg(R,'lost')} pw ${avg(R,'pw')} converged ${done} win ${R.every(r=>r.win)} | ${R.map(r=>Math.round(r.lost)).join(' ')}`);
console.log(' I:',x.slice(0,4).map(nm).join(', '),'| II:',x.slice(4).map(nm).join(', '),'| base power',x.reduce((q,u)=>q+u.n*u.power,0));
const ag=Array(8).fill(0);R.forEach(r=>r.det.forEach(d=>ag[d[2]]+=d[3]/R.length));console.log(' losses',x.map((u,i)=>u.n+' '+nm(u)+' '+Math.round(ag[i])).join(', '));
console.log(' drop-one',x.map((u,i)=>{const y=x.slice();y[i]=null;const r=run(y,en);return nm(u)+' '+avg(r,'lost')+(r.every(z=>z.win)?'':'L');}).join(', '));
console.log(' without enemy',en.map((u,i)=>{const e=en.slice();e[i]=null;return(i<4?'I':'II')+(i%4+1)+' '+u.name+' '+avg(run(x,e),'lost');}).join(', '));
