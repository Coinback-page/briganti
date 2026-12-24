// Carboncino: si dipinge in grigi opachi (bianco = carta/gomma); un solo filtro finale
// trasforma il buio in alfa, irregolarizza i bordi e aggiunge la grana.
const fs=require('fs'),W=1600,H=900;
let out,stack,groups,seed;
const reset=(s=7)=>{out=[];stack=[[1,0,0,1,0,0]];groups=[];seed=s};
const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return (seed>>8)/0x7fffff};
const top=()=>stack[stack.length-1];
const tp=([x,y,r])=>{const m=top();return [m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5],r===undefined?undefined:r*Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]))]};
function at(x,y,s,fn,{flip=false,rot=0}={}){const m=top(),c=Math.cos(rot*Math.PI/180),n=Math.sin(rot*Math.PI/180),f=flip?-1:1;
 const a=[s*c*f,s*n*f,-s*n,s*c];
 stack.push([m[0]*a[0]+m[2]*a[1],m[1]*a[0]+m[3]*a[1],m[0]*a[2]+m[2]*a[3],m[1]*a[2]+m[3]*a[3],m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]);fn();stack.pop()}
const pp=s=>typeof s==='string'?s.trim().split(/\s+/).map(t=>{const c=t.endsWith('!');const a=t.replace('!','').split(',').map(Number);a.c=c;return a}):s;
function smooth(s,closed){const p=pp(s),n=p.length,o=[];const g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
 for(let i=0;i<(closed?n:n-1);i++){const b=g(i),c=g(i+1);const a=b.c?b:g(i-1),d=c.c?c:g(i+2);
  if(b.c&&c.c){o.push([...b]);continue}
  for(let k=0;k<8;k++){const t=k/8,t2=t*t,t3=t2*t;const f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);
   const q=[f(0),f(1)];if(b.length>2)q.push(f(2));o.push(q)}}
 if(!closed)o.push([...p[n-1]]);return o}
function limbPts(s){const c=smooth(s,false).map(tp),A=[],B=[],n=c.length;
 for(let i=0;i<n;i++){const a=c[Math.max(0,i-1)],b=c[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const r=c[i][2];A.push([c[i][0]-dy*r,c[i][1]+dx*r]);B.push([c[i][0]+dy*r,c[i][1]-dx*r])}
 const e=(p,d)=>{const o=[],a=Math.atan2(d[1],d[0]);for(let k=2;k>=-2;k--)o.push([p[0]+Math.cos(a+k*Math.PI/6)*p[2],p[1]+Math.sin(a+k*Math.PI/6)*p[2]]);return o};
 return [...A,...e(c[n-1],[c[n-1][0]-c[n-2][0],c[n-1][1]-c[n-2][1]]),...B.reverse(),...e(c[0],[c[0][0]-c[1][0],c[0][1]-c[1][1]])]}
function dp(p,e){if(p.length<3)return p;const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]];while(st.length){const [a,b]=st.pop();let m=0,mi=-1;const A=p[a],B=p[b],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);for(let i=a+1;i<b;i++){const d=l<.01?Math.hypot(p[i][0]-A[0],p[i][1]-A[1]):Math.abs((p[i][0]-A[0])*dy-(p[i][1]-A[1])*dx)/l;if(d>m){m=d;mi=i}}if(m>e){keep[mi]=1;st.push([a,mi],[mi,b])}}return p.filter((_,i)=>keep[i])}
const D=(p,closed,e=1.1)=>{p=dp(p,e);let x=Math.round(p[0][0]),y=Math.round(p[0][1]),s=`M${x} ${y}l`,f=1;for(let i=1;i<p.length;i++){const X=Math.round(p[i][0]),Y=Math.round(p[i][1]);if(X===x&&Y===y)continue;const a=X-x,b=Y-y;s+=(f||a<0?'':' ')+a+(b<0?'':' ')+b;f=0;x=X;y=Y}return f?'':s+(closed?'z':'')};
const g=t=>{const v=Math.round(255*(1-Math.max(0,Math.min(1,t)))).toString(16).padStart(2,'0');return '#'+(v[0]===v[1]?v[0].repeat(3):v.repeat(3))};
const op=v=>v>=1?'':` opacity="${+v.toFixed(2)}"`;
const stroke=(d,w,t,o=1)=>d&&out.push(`<path d="${d}" stroke="${g(t)}" stroke-width="${+w.toFixed(1)}"${op(o)}/>`);
// tratteggio largo, col carboncino di piatto, tagliato sulla forma
function hatch(p,h){const c=Math.cos((h.a||0)*Math.PI/180),n=Math.sin((h.a||0)*Math.PI/180),gap=h.gap||10,w=h.w||gap*.9,ov=h.over??2;
 const xs=p.map(q=>q[0]),x0=Math.min(...xs),x1=Math.max(...xs),ys=p.map(q=>q[1]),y0=Math.min(...ys),y1=Math.max(...ys);const [ra,rb,ta,tb]=[...(h.r||[0,1]),...(h.v||[0,1])];
 const q=p.map(([x,y])=>[x*c+y*n,-x*n+y*c]),v=q.map(k=>k[1]),lo=Math.min(...v),hi=Math.max(...v),ds=['',''];
 for(let y=lo+gap*.6;y<hi;y+=gap){const j=y+(rnd()-.5)*gap*.5,X=[];for(let i=0,k=q.length-1;i<q.length;k=i++){const a=q[i],b=q[k];if((a[1]>j)!==(b[1]>j))X.push(a[0]+(j-a[1])/(b[1]-a[1])*(b[0]-a[0]))}X.sort((a,b)=>a-b);
  for(let i=0;i+1<X.length;i+=2){let a=X[i]+w*.4-rnd()*ov,b=X[i+1]-w*.4+rnd()*ov;
   // limita alla porzione richiesta
   let s0=null,s1=null;for(let s=a;s<=b;s+=4){const px=s*c-j*n,py=s*n+j*c;const u=(px-x0)/((x1-x0)||1),z=(py-y0)/((y1-y0)||1);if(u>=ra-rnd()*.06&&u<=rb+rnd()*.06&&z>=ta&&z<=tb){if(s0===null)s0=s;s1=s}}
   if(s0===null||s1-s0<3)continue;const f=s=>[s*c-j*n,s*n+j*c];const m=(s0+s1)/2,bd=(rnd()-.5)*gap*.3,M=[m*c-(j+bd)*n,m*n+(j+bd)*c];ds[rnd()<.35?1:0]+=D(s1-s0<90?[f(s0),f(s1)]:[f(s0),M,f(s1)])}}
 stroke(ds[0],w,h.c??.9,h.t);stroke(ds[1],w*.8,h.c??.9,Math.min(1,h.t*1.6))}
// {t:tono pieno, o:contorno, ot:tono contorno, h:[...]}
let sc=1;const scale=()=>{const m=top();return Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]))};
function put(p,o={}){let {t,o:ow=4,ot=.92,h=[]}=o;const z=scale();if(z!==1)ow*=Math.max(.5,Math.min(1,z/2.3));groups.forEach(k=>k.polys.push(p));const d=D(p,true);
 if(t!==undefined&&t!==null)out.push(`<path d="${d}" fill="${g(t)}" stroke="none"/>`);
 const soft=!ow&&[].concat(h).length;if(soft)out.push('<g filter="url(#s)">');for(const k of [].concat(h))hatch(p,z!==1&&z<1.6?{...k,gap:k.gap*.7,w:(k.w||k.gap)*.7}:k);if(soft)out.push('</g>');
 if(ow&&z<1.3&&z!==1)stroke(d,ow*1.2,ot,.85);else if(ow){stroke(d,ow*.55,ot,.75);const n=p.length;let s='';for(let i=0;i<n;){const len=Math.floor(n*(.1+rnd()*.22))+2;const run=[];for(let k=0;k<=len;k++)run.push(p[(i+k)%n]);s+=D(run);i+=len+Math.floor(n*(.04+rnd()*.12))+1}stroke(s,ow*1.25,ot,.9)}}
const under=(s,o)=>{const p=limbPts(s);out.push(`<path d="${D(p,true)}" stroke="#fff" stroke-width="11" opacity=".5"/>`);put(p,o)};
// manica: come limb, ma senza contorno in cima (l'attacco alla spalla resta aperto)
const sleeve=(s,o)=>{const p=limbPts(s),q=p.slice(3,-8);out.push(`<path d="${D(q)}" stroke="#fff" stroke-width="9" opacity=".4"/>`);put(p,{...o,o:0});stroke(D(q),(o.o||3)*.9,o.ot??.9,.9)};
const shape=(s,o)=>put(smooth(s,true).map(tp),o);
const flat=(s,o)=>{const p=pp(s).map(tp),q=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];for(let k=0;k<6;k++)q.push([a[0]+(b[0]-a[0])*k/6,a[1]+(b[1]-a[1])*k/6])});put(q,o)};
const limb=(s,o)=>put(limbPts(s),o);
const ell=(x,y,a,b,o,rot=0)=>{const p=[],c=Math.cos(rot*Math.PI/180),n=Math.sin(rot*Math.PI/180);for(let i=0;i<24;i++){const t=i/12*Math.PI,u=a*Math.cos(t),v=b*Math.sin(t);p.push(tp([x+u*c-v*n,y+u*n+v*c]))}put(p,o)};
const rect=(x,y,w,h,o)=>flat([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],o);
const line=(s,w=3,t=.92,o=.9)=>stroke(D(smooth(s,false).map(tp)),w,t,o);
const lines=(a,w=3,t=.92,o=.9)=>stroke(a.map(s=>D(smooth(s,false).map(tp))).join(''),w,t,o);
const seg=(x,y,X,Y,w=3,t=.92,o=.9)=>line([[x,y],[X,Y]],w,t,o);
const cut=(s,w=3,o=.9)=>line(s,w,0,o); // gomma
// sfumato col dito: ellisse sfumata, k = opacita, dark o gomma
const smudge=(x,y,a,b,k=.5,{rub=false,rot=0}={})=>{const q=tp([x,y,1]);out.push(`<ellipse cx="${Math.round(q[0])}" cy="${Math.round(q[1])}" rx="${Math.round(a*q[2])}" ry="${Math.round(b*q[2])}" fill="url(#${rub?'g':'d'})" stroke="none"${op(k)}${rot?` transform="rotate(${rot} ${Math.round(q[0])} ${Math.round(q[1])})"`:''}/>`)};
// alone cancellato attorno alle figure
function group(halo,fn){const i=out.length,k={polys:[]};groups.push(k);fn();groups.pop();const d=k.polys.map(p=>D(p,true,4)).join('');out.splice(i,0,`<path d="${d}" fill="#fff" stroke="#fff" stroke-width="${halo*1.7}" opacity=".6"/>`)}
// masse sfumate col dito (una sfocatura per gruppo)
function soft(fn){out.push('<g filter="url(#m)">');fn();out.push('</g>')}
function render(name,title,desc,{edge=58,w:W=1600,h:H=900,N=14,M=8,dir='.'}={}){
 const e=[],j=k=>edge*(.72+rnd()*.75);for(let i=0;i<N;i++)e.push([edge+i*(W-2*edge)/N,j()]);for(let i=0;i<M;i++)e.push([W-j(),edge+i*(H-2*edge)/M]);for(let i=0;i<N;i++)e.push([W-edge-i*(W-2*edge)/N,H-j()]);for(let i=0;i<M;i++)e.push([j(),H-edge-i*(H-2*edge)/M]);
 const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img"><title>${title}</title><desc>${desc}</desc><defs><radialGradient id="d"><stop stop-color="#111"/><stop offset=".5" stop-color="#111" stop-opacity=".55"/><stop offset="1" stop-color="#111" stop-opacity="0"/></radialGradient><radialGradient id="g"><stop stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="s" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation="7"/></filter><filter id="m" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="19"/></filter><filter id="c" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".42 .47" numOctaves="2" seed="${seed%90}" result="n"/><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="2" seed="${seed%50}" result="p"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="s"/><feColorMatrix in="s" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1 0 0 1 0" result="a"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.4 0 1.5 0 -.95" result="k"/><feComposite in="a" in2="k" operator="arithmetic" k1="1.1" k2=".52" result="q"/><feColorMatrix in="p" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 .06" result="r"/><feComposite in="q" in2="r" operator="arithmetic" k1=".7" k2=".68" result="m"/><feColorMatrix in="m" values="0 0 0 0 .11 0 0 0 0 .102 0 0 0 0 .09 0 0 0 1.05 -.02"/></filter></defs><g filter="url(#c)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path fill="#fff" d="M0 0h${W}v${H}H0z"/>${out.join('')}<path fill="#fff" fill-rule="evenodd" filter="url(#b)" d="M-90-90h${W+180}v${H+180}H-90z${D(smooth(e,true),true)}"/></g></svg>\n`;
 fs.writeFileSync(dir+'/'+name+'.svg',s);console.log(name,(s.length/1024).toFixed(1)+'KB')}
module.exports={sleeve,soft,under,reset,rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,group,render,W,H};
