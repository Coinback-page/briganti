// Pezzi in piu' per il capitolo 3: catene, cavalli fermi, figure sedute per terra. Usa lib.js e fig.js senza toccarli.
const L=require('./lib'),F=require('./fig');
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge}=L;
const wash=(s,t,a,gap=20,o={})=>flat(s,{o:0,h:{a,gap,w:gap*1.25,t,over:gap,...o}});
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const bk={t:.93,o:0};
// curva fitta passante per i punti
function curve(p,k=24){const o=[],n=p.length,g=i=>p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let q=0;q<k;q++){const t=q/k;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(p[n-1]);return o}
// catena lungo una curva: r = mezza lunghezza della maglia; halo = alone chiaro per i fondi scuri
function chain(p,r=14,{halo=.55,t=.95}={}){const c=curve(p);if(halo)line(c.filter((_,i)=>i%6===0||i===c.length-1),r*1.9,0,halo);
 let d=0,next=0,i=0;for(let k=1;k<c.length;k++){const [a,b]=[c[k-1],c[k]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(d+l>=next){const u=(next-d)/(l||1),x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,q=Math.atan2(b[1]-a[1],b[0]-a[0]);
  if(i%2)seg(x-Math.cos(q)*r*.8,y-Math.sin(q)*r*.8,x+Math.cos(q)*r*.8,y+Math.sin(q)*r*.8,r*.42,t,1);else ell(x,y,r,r*.62,{o:r*.34,ot:t},q*180/Math.PI);i++;next+=r*1.45}d+=l}}
// cavallo fermo di profilo, guarda a destra; zoccoli a y=0, garrese a -146. down = testa bassa
function horse(x,y,s,{t=.4,saddle=1,flip=false,down=0,walk=0,bridle=1,far=0,sack=0,rot=0}={}){at(x,y,s,()=>{
 const c={t,o:4,h:[{a:78,gap:15,w:9,t:Math.min(.6,t*.8+.12)},{a:4,gap:13,w:12,t:Math.min(.7,t+.18),v:[.62,1]}]},b={t:Math.min(.8,t+.22),o:3},hf={t:.93,o:1},dk={t:Math.min(.95,t+.45),o:2};
 const leg=(pts,f,k)=>{limb(pts,k);shape(`${f-5},-12! ${f+5},-12! ${f+9},0! ${f-7},0!`,hf)};
 const w=walk;
 leg(`46,-92,12 ${40-w*.4},-48,6 ${38-w},-9,4.4`,38-w,b);leg(`-54,-104,17 ${-58+w*.3},-52,7 ${-50+w},-9,4.6`,-50+w,b);
 limb('-72,-134,6 -88,-112,8 -90,-66,6 -84,-44,2.5',dk);
 const neck=()=>{shape('16,-140! 40,-164 58,-188 72,-203! 80,-207 92,-200 104,-182 119,-160 123,-150! 118,-143 110,-143! 100,-153 90,-163 84,-160! 80,-140 78,-118 62,-92! 30,-96',c);
  shape('70,-202! 71,-219 80,-206!',{t:t+.1,o:3});shape('80,-206! 85,-220 89,-203!',{t,o:3});
  limb('74,-205,4 56,-184,6 38,-162,6 22,-144,4',dk);limb('78,-206,3 88,-196,3 93,-186,1.6',dk);
  ell(97,-184,4.6,3.4,{t:.02,o:1.5},25);ell(98,-184,2.7,2.7,bk);line('117,-152 113,-155',2.5);line('112,-146 119,-149',2.2);line('90,-164 84,-176 86,-188',2,.7,.6);
  if(bridle){line('110,-172 102,-154',2.6);line('80,-200 94,-160 102,-154',2.4)}};
 const body=()=>shape('-76,-112 -72,-134 -56,-145 -28,-139 6,-139 30,-146 56,-136 74,-116 66,-92 40,-79 6,-73 -28,-78 -52,-86 -70,-94',c);
 body();if(down)at(40,-120,1,()=>at(-40,120,1,neck),{rot:down});else neck();
 leg(`-60,-108,20 ${-70-w*.2},-52,7.6 ${-64-w},-9,5`,-64-w,c);leg(`56,-94,13 ${58+w*.6},-48,6.6 ${55+w},-9,4.8`,55+w,c);
 if(saddle){shape('-30,-138! -6,-141 26,-146! 28,-104 -26,-102!',{t:.12,o:3,h:{a:4,gap:9,w:4,t:.4}});shape('-28,-150! -20,-142 2,-141 20,-156! 26,-150 24,-138 10,-126 12,-104 -8,-104 -10,-126 -26,-136',{t:.88,o:3});line('0,-108 2,-82',3);ell(2,-77,6,6,{o:2.6});line('14,-104 16,-80',3.4)}
 if(sack){shape('-20,-142! 0,-150 22,-146! 34,-116 28,-94 -2,-92 -26,-98 -30,-120',{t:.2,o:3.5,h:{a:30,gap:9,w:4,t:.4}});line('-22,-138 0,-120 24,-142',2.5)}
},{flip,rot})}
// piede di profilo in unita' fig: sha = soldato | cioce | nudo | ferro
const shoes={
 soldato:()=>{shape('-6,-14! 6,-14! 9,-8 18,-4 20,1! -7,1! -8,-6',{t:.76,o:3});flat('-8,1 21,1 21,3.6 5,3.6 4,2.4 -1,2.4 -1,4.6 -8,4.6',{t:.98,o:1});cut('-6,-1 6,-1 19,-.6',2.6,.75);cut('9,-6 16,-3.4',3,.7);for(const y of [-11,-8])cut([[0,y],[7,y+1]],2.6,.95)},
 cioce:()=>{shape('-5,-11! 5,-11! 8,-5 18,-3 20,1! -6,1!',{t:.2,o:3});shape('-6,-3! 6,-1 16,-4 21,-1 19,2! -6,2!',{t:.75,o:2});lines(['-5,-8 7,-4','-4,-3 6,-9'],2.4)},
 nudo:()=>{shape('-5,-12! 5,-12! 8,-6 18,-3 20,0 17,2! -5,2 -7,-3',{...F.skin,o:3});lines(['15,-1 18,-1.5'],1.6)}};
// seduto per terra, di profilo verso destra: origine sotto il sedere, y=0 terra. k/f = ginocchio e piede (vicino), k2/f2 (lontano)
function terra({cloth=F.dk,legs=F.md,hat,beard,hair,arm='7,-60,6.5 20,-40,5.8 38,-46,4.4',arm2,k=[36,-42],f=[58,-5],k2=[30,-46],f2=[48,-5],shoe='cioce',lean=0,look=0,mid,face,girth=1,hs=1.05,handOver}={}){
 const leg=(K,Q,c)=>{const d=Math.atan2(Q[1]-K[1],Q[0]-K[0])*180/Math.PI,flatLeg=d<35;
  limb([[K[0],K[1],7],[(K[0]+Q[0])/2-(flatLeg?0:3),(K[1]+Q[1])/2+(flatLeg?2:0),6.4],[Q[0],Q[1]-(flatLeg?1:8),5]],legs(d+8));
  at(Q[0]+(flatLeg?4:1),Q[1]+(flatLeg?0:4),1,shoes[shoe],{rot:flatLeg?-62:0});
  limb([[0,-11,11],[K[0]*.55,(K[1]-11)*.55,9.6],[K[0],K[1],7.6]],c)};
 leg(k2,f2,legs(30));
 if(arm2){const q=arm2.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1],4.4,4.2,F.skin);limb(arm2,cloth(60))}
 at(0,-6,1,()=>{const g=girth;shape(`-1,-66! ${-10*g},-59 ${-14*g},-40 ${-14*g},-14 ${-11*g},5! 6,7 ${13*g},-6! ${14*g},-32 ${14*g},-50 9,-64!`,cloth(75));
  at(6,-64,hs,()=>{F.headP({hat,beard,hair});if(face)face()},{rot:look-lean})},{rot:lean});
 leg(k,f,legs(20));if(mid)mid();
 if(arm){const p=()=>L.under(arm,cloth(65)),q=arm.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1]+1,4.6,4.4,F.skin);p()}
 if(handOver)handOver()}
// barba corta di profilo, per headP
const faces={
 corta:(t=.55)=>()=>shape('-1.5,-12! 3,-10 8.5,-10.6! 9.8,-7 8,-2.6 3,-.6 -1,-4',{t,o:1.5,h:{a:80,gap:5,w:2.4,t:.8}}),
 ride:()=>{shape('4,-9.4! 9.8,-10.6! 8.6,-6 5.4,-5.8!',{t:.95,o:1});cut('5.2,-9 9,-9.8',2,.95);line('3.2,-12 2.4,-8.6 4,-5',2,.7,.8)}};
// fucile a percussione, calcio a sinistra; lungo 100 unita' (bocca a x=100)
const gun=(w=1)=>{limb('28,-.8,1.5 100,-1.4,1.1',{t:.9,o:2});limb('18,.8,2.6 50,1,2.1 82,.4,1.4',{t:.6,o:2.2});shape('0,2! -1,9 4,10 16,5 24,3! 24,-2! 14,-1',{t:.6,o:2.6});limb('24,-2,1.2 22,-6,1.4',bk);line('26,3 28,7 34,3',2)};
module.exports={L,F,wash,box,bk,curve,chain,horse,shoes,terra,faces,gun};
