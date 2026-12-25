/* Original educational 1-D threshold-collision Monte Carlo model. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FH=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const H=6.62607015e-34,C=299792458,E=1.602176634e-19,HC=H*C/E*1e9;
const gases={Hg:{name:'Mercury vapor',energy:4.89,max:45,temp:170,retard:1.6,contact:1.8,thermal:.18,lambda:.018},Ne:{name:'Neon gas',energy:18.7,max:100,temp:25,retard:5,contact:2.5,thermal:.35,lambda:.025}};
const defaults={gas:'Hg',v:24,temp:170,density:1,retard:1.6,contact:1.8,emission:65,noise:.10,step:.20,seed:20261225,inelastic:true};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function rng(seed){let s=Number(seed)>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const exp=r=>-Math.log(Math.max(1e-14,1-r()));
const normal=r=>Math.sqrt(2*exp(r))*Math.cos(2*Math.PI*r());
function params(p){let g=gases[p.gas],T=p.temp+273.15; // approximate sensitivity, not pressure calibration
let rel=p.gas==='Hg'?p.density*Math.exp(0.035*(p.temp-170))*443.15/T:p.density*298.15/T;
return{...g,rel,flight:g.lambda/rel,F:Math.max(0,p.v-p.contact),T}}
function electron(p,r,events=false){let z=params(p),K0=z.thermal*exp(r),F=z.F,loss=0,x=0,n=0,history=events?[]:null;
if(p.inelastic&&F>0){for(let i=0;i<32;i++){let threshold=Math.max(x,(loss+z.energy-K0)/F,0);if(threshold>=1)break;let next=threshold+z.flight*exp(r);if(next>=1)break;let pre=K0+F*next-loss;loss+=z.energy;n++;x=next;if(events)history.push({x,pre,post:Math.max(0,pre-z.energy),loss:z.energy});}}
let grid=K0+F-loss,after=grid-p.retard; // blurred transmission, represents angular/contact spread only
let width=p.gas==='Hg'?.13:.32,pass=1/(1+Math.exp(-after/width));
return{K0,n,grid,after,pass,history,F,loss}}
function ensemble(p,N=1000,seed=p.seed,collect=false){let r=rng(seed),sum=0,coll=0,grid=0,counts=Array(28).fill(0);let sumSq=0;for(let i=0;i<N;i++){// independent per electron; same sub-seeds vs voltage
let particle=electron(p,rng((r()*4294967296)>>>0),collect);sum+=particle.pass;sumSq+=particle.pass**2;coll+=particle.n;grid+=particle.grid;if(collect)for(let a of particle.history)counts[Math.min(27,Math.floor(a.x*28))]++}
let z=params(p),envelope=20*p.emission/100*(1-Math.exp(-z.F/(p.gas==='Hg'?5:13)))*Math.exp(-.105*z.rel);
return{current:envelope*sum/N,transmit:sum/N,avgColl:coll/N,meanGrid:grid/N,bands:counts.map(x=>x/N),mcSE:envelope*Math.sqrt(Math.max(0,sumSq/N-(sum/N)**2)/N),density:z.rel,flight:z.flight}}
function read(p,model,r){return Math.round((model.current+p.noise*normal(r))*100)/100}
function sweep(p,N=900){let g=gases[p.gas],r=rng((p.seed^0x1f2e3d4c)>>>0),points=[],n=Math.floor(g.max/p.step+1e-8);for(let k=0;k<=n;k++){let v=+(p.step*k).toFixed(4),z=ensemble({...p,v},N,p.seed,false);points.push({v,model:z.current,i:read(p,z,r),mcSE:z.mcSE})}return {p:{...p},N,points}}
function smooth(points,radius=2){return points.map((q,i)=>{let s=0,w=0;for(let k=-radius;k<=radius;k++){if(i+k<0||i+k>=points.length)continue;let a=radius+1-Math.abs(k);s+=a*points[i+k].i;w+=a}return {...q,sm:s/w}})}
/* Local peaks by fixed user-set minimum prominence and separation, no excitation reference used. */
function extrema(points,type='min',prom=.55,minSpacing=2,radius=2){let s=smooth(points,radius),sgn=type==='max'?1:-1,out=[];const y=i=>sgn*s[i].sm;let range=Math.max(3,Math.round(minSpacing/(points[1]?.v-points[0]?.v||1)));
for(let i=radius+1;i<s.length-radius-1;i++){if(y(i)<=y(i-1)||y(i)<y(i+1))continue;let a=Math.max(0,i-range),b=Math.min(s.length-1,i+range),left=Infinity,right=Infinity;for(let j=a;j<i;j++)left=Math.min(left,y(j));for(let j=i+1;j<=b;j++)right=Math.min(right,y(j));let prominence=Math.min(y(i)-left,y(i)-right);if(prominence<prom)continue;let peak={v:s[i].v,i:s[i].i,sm:s[i].sm,prominence,index:i};if(out.length&&peak.v-out.at(-1).v<minSpacing){if(peak.prominence>out.at(-1).prominence)out[out.length-1]=peak}else out.push(peak)}
return{points:s,peaks:out}}
function regression(peaks){let p=peaks.slice().sort((a,b)=>a.v-b.v);if(p.length<3)return{ok:false,note:'Select at least three consecutive extrema of the same type.'};let n=p.length,x=p.map((q,i)=>Number.isFinite(q.order)?q.order:i+1);if(new Set(x).size!==n||x.some((v,i)=>i>0&&v<=x[i-1]))return{ok:false,note:'Extremum indices must increase with voltage.'};let mx=x.reduce((s,a)=>s+a,0)/n,my=p.reduce((s,a)=>s+a.v,0)/n,xx=0,xy=0,yy=0;for(let i=0;i<n;i++){xx+=(x[i]-mx)**2;xy+=(x[i]-mx)*(p[i].v-my);yy+=(p[i].v-my)**2};let slope=xy/xx,intercept=my-slope*mx;if(!(slope>0))return{ok:false,note:'Nonpositive or invalid spacing.'};let residuals=p.map((q,i)=>q.v-(intercept+slope*x[i])),sse=residuals.reduce((s,a)=>s+a*a,0),se=Math.sqrt(sse/(n-2)/xx);return{ok:true,n,slope,intercept,se,r2:1-sse/yy,residuals,pts:p.map((q,i)=>({x:x[i],y:q.v})),spacings:p.slice(1).map((q,i)=>(q.v-p[i].v)/(x[i+1]-x[i]))}}
return{H,C,E,HC,gases,defaults,rng,normal,params,electron,ensemble,read,sweep,smooth,extrema,regression,clamp}
});
