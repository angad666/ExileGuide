// Fit the unknown rules to battles that were fought with a known line-up. 'Name*600' fields part of a stack.
import {load,sim} from './solve.mjs';
const nm=x=>(x.rank?x.rank[0]+'.':'')+x.name;
const C=[['battles/2026-12-27-ezomyte-47238.json','Ancestral Warrior,Ngamahu Devastator,V.Gargoyle Demon,V.Gemling Shieldbearer,Ancestral Guide,Wardrum Kin,Shaman Kin,Faridun Javelineer',[0,0,124,145,0,0,0,0]],
['battles/2026-12-27-vulnerable-colony.json','V.Gemling Shieldbearer,Drudge Osseodon,Ezomyte Cleaver,Ancestral Warrior,Ngamahu Devastator,Faridun Javelineer,Ancestral Guide,Wardrum Kin',[145,null,124,163,41,15,0,0]],
['battles/2026-12-27-siege-47749.json','Ngamahu Devastator,Ancestral Warrior,V.Gargoyle Demon,Drudge Osseodon,Shaman Kin,-,Wardrum Kin,Ancestral Guide',[38,18,213,84,0,0,0,0]],
['battles/2026-12-27-rathmire.json','Ancestral Warrior,Drudge Osseodon,Ngamahu Devastator,V.Gargoyle Demon,Wardrum Kin,-,Shaman Kin,Ancestral Guide',[88,111,70,12,0,0,0,0]],
['battles/2026-12-27-morukoa.json','Jade Warrior,Ngamahu Devastator,Lost Men Brute,Blackbark Demolisher,Wardrum Kin,-,Shaman Kin,Ancestral Guide',[377,62,304,43,0,0,0,0]],
['battles/2026-12-27-dig-site.json','Ngamahu Devastator,V.Lost Men Brute,Jade Warrior,Drudge Osseodon,Blackbark Demolisher,Shaman Kin,Wardrum Kin,Ancestral Guide',[80,100,352,94,8,0,272,null]],
['battles/2026-12-27-gemling-sanctum.json','Jade Warrior,Ngamahu Devastator,Blackbark Demolisher,Gargoyle Demon,Ancestral Guide,Skeleton Spriggan,Wardrum Kin,Shaman Kin',[0,44,21,0,0,0,0,0]],
['battles/2026-12-27-dried-cistern.json','Faridun Javelineer,Blackbark Demolisher,Ancestral Warrior,Jade Warrior,Shaman Kin,Wardrum Kin,-,Ancestral Guide',[0,187,144,272,0,0,0,0]],
['battles/2026-12-27-necromancer.json','Lost Men Brute,Ngamahu Devastator,Faridun Javelineer,Blackbark Demolisher,Shaman Kin,Wardrum Kin,Skeleton Spriggan,Gemling Sniper',[0,93,258,202,0,0,0,0]],
['battles/2027-01-01-desert-forum.json','-,Jade Warrior*700,-,Blackbark Demolisher*500,Ezomyte Sharpshooter,Ancestral Guide,Iron Thaumaturgist*1200,Ancestral Hornbearer*500',[0,11,0,100,0,0,0,0]],
['battles/2027-01-01-desert-forum-2.json','Gemling Shieldbearer,Jade Warrior*700,-,Blackbark Demolisher*600,Ancestral Hornbearer*700,Faridun Tormentor,Ezomyte Sharpshooter,Ancestral Guide',[244,163,0,19,0,0,0,0]],
['battles/2027-01-01-coastal-warcamp.json','-,Blackbark Demolisher*800,-,Honoured Warmaster*600,Shaman Kin,Ezomyte Sharpshooter*1500,Ancestral Hornbearer*500,Ancestral Guide',[0,362,0,0,0,0,278,0]],
['battles/2027-01-01-morukoa.json','-,Jade Warrior*700,V.Gargoyle Demon*700,Blackbark Demolisher*700,Faridun Tormentor,Ancestral Guide,-,Ancestral Hornbearer*1000',[0,274,0,0,0,0,0,0]],
['battles/2027-01-01-rathmire.json','Blackbark Demolisher*1000,Ngamahu Devastator*500,V.Gargoyle Demon*800,-,Ancestral Guide*2100,Ancestral Hornbearer*800,-,Gemling Sniper',[0,72,61,0,0,0,0,0]],
['battles/2027-01-01-lazarin.json','Ngamahu Devastator,Blackbark Demolisher*700,Jade Warrior*700,Honoured Warmaster*700,Wardrum Kin*300,Ancestral Channeler,-,Ancestral Guide',[47,11,0,0,0,0,0,0]],
['battles/2027-01-02-fortified-penitentiary.json','Ngamahu Devastator*511,-,Jade Warrior*603,Blackbark Demolisher*592,Wardrum Kin*417,Gemling Sniper,Ancestral Guide*1874,Faridun Tormentor*504',[73,0,37,18,0,0,0,0]],
['battles/2027-01-02-desert-forum.json','-,Jade Warrior*1106,-,Blackbark Demolisher*1046,Faridun Tormentor,Ancestral Guide,Ezomyte Sharpshooter,Wardrum Kin*301',[0,0,0,241,458,0,0,0]]]
.map(([f,l,a])=>{const{en,res}=load(new URL(f,import.meta.url));return{en,x:l.split(',').map(t=>{const[n,k]=t.split('*'),u=res.find(r=>nm(r)===n);return u?{...u,n:+k||u.n}:null;}),a};});
const R=[];for(const ed of[1,1.5,2.2])for(const vet of[1,1.5])for(const dz of[.5])for(const noI of[0,1])for(const rowAura of[false])for(const gv of[0,1])for(const[front,rel]of[[75,1],[150,1],[300,1],[1e9,.1],[1e9,.15],[1e9,.25],[1e9,1]])for(const fire of[1,.5,.25,.1])for(const gap of[15,30]){const sc={noI,ed,vet,dz,rowAura,gv,front,rel,fire,gap,mirror:false,dt:.5};
 const o=C.map(c=>{const r=sim(c.x,c.en,sc);let e=0;const v=Array(8).fill(0);r.det.forEach(d=>{v[d[2]]=d[3];if(c.a[d[2]]!==null)e+=Math.abs(d[3]-c.a[d[2]]);});return{e:e/c.a.reduce((q,z)=>q+(z||0),0)+(r.win?0:2),v,w:r.win};});R.push({e:o.reduce((q,z)=>q+z.e,0),sc,o});}
R.sort((a,b)=>a.e-b.e);for(const r of R.slice(0,14))console.log(r.e.toFixed(2),'sim/real totals',r.o.map((o,i)=>(o.v.reduce((q,z,j)=>q+(C[i].a[j]===null?0:z),0)/C[i].a.reduce((q,z)=>q+(z||0),0)).toFixed(1)).join(' '),`noI${r.sc.noI} ed${r.sc.ed} vet${r.sc.vet} dz${r.sc.dz} row${+r.sc.rowAura} gv${r.sc.gv} front ${r.sc.front} rel ${r.sc.rel} fire ${r.sc.fire} gap ${r.sc.gap}`,'|',r.o.map(o=>o.e.toFixed(2)+' '+o.v.join(' ')).join(' | '));
for(const k of['noI','ed','vet','dz','rowAura','gv','fire','gap'])console.log(k,Object.entries(Object.groupBy(R,r=>r.sc[k])).map(([v,a])=>`${v}: ${a[0].e.toFixed(2)}`).join(', '));
