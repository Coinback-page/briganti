// Pezzi in piu' per il capitolo 5: cavalli, figure sedute, cavalieri, attrezzi. Usa lib.js e fig.js senza toccarli.
// curve/horse/shoes/terra/faces/gun sono una copia di c3_lib.js (copiate per non dipendere da un file in lavorazione).
const L=require('./lib'),F=require('./fig');
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge}=L;
const wash=(s,t,a,gap=20,o={})=>flat(s,{o:0,h:{a,gap,w:gap*1.25,t,over:gap,...o}});
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const bk={t:.93,o:0};
// curva fitta passante per i punti
function curve(p,k=24){const o=[],n=p.length,g=i=>p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let q=0;q<k;q++){const t=q/k;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(p[n-1]);return o}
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
  ell(98,-184,2.6,2.6,bk);line('117,-152 113,-155',2.5);line('112,-146 119,-149',2.2);line('90,-164 84,-176 86,-188',2,.7,.6);
  if(bridle){line('110,-172 102,-154',2.6);line('80,-200 94,-160 102,-154',2.4)}};
 const body=()=>shape('-76,-112 -72,-134 -56,-145 -28,-139 6,-139 30,-146 56,-136 74,-116 66,-92 40,-79 6,-73 -28,-78 -52,-86 -70,-94',c);
 body();if(down)at(40,-120,1,()=>at(-40,120,1,neck),{rot:down});else neck();
 leg(`-60,-108,20 ${-70-w*.2},-52,7.6 ${-64-w},-9,5`,-64-w,c);leg(`56,-94,13 ${58+w*.6},-48,6.6 ${55+w},-9,4.8`,55+w,c);
 if(saddle){shape('-30,-138! -6,-141 26,-146! 28,-104 -26,-102!',{t:.12,o:3,h:{a:4,gap:9,w:4,t:.4}});shape('-28,-150! -20,-142 2,-141 20,-156! 26,-150 24,-138 10,-126 12,-104 -8,-104 -10,-126 -26,-136',{t:.88,o:3});line('0,-108 2,-82',3);ell(2,-77,6,6,{o:2.6});line('14,-104 16,-80',3.4)}
 if(sack){shape('-20,-142! 0,-150 22,-146! 34,-116 28,-94 -2,-92 -26,-98 -30,-120',{t:.2,o:3.5,h:{a:30,gap:9,w:4,t:.4}});line('-22,-138 0,-120 24,-142',2.5)}
},{flip,rot})}
// piede di profilo in unita' fig: sha = soldato | cioce | nudo | ferro
const shoes={
 soldato:()=>{shape('-6,-14! 6,-14! 9,-8 18,-4 20,1! -7,1! -8,-6',{t:.95,o:2});flat('-8,1 21,1 21,3.6 5,3.6 4,2.4 -1,2.4 -1,4.6 -8,4.6',{t:.98,o:1});cut('-2,-12 1,-6 9,-4',1.8,.75);cut('8,-6.5 16,-3.5',2,.6);for(const y of [-11,-8])cut([[1,y],[6,y+.6]],1.6,.8)},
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
const {dk,md,lt,skin}=F;
// ---- cappelli e barbe, nel sistema della testa di fig.js (mento 0,0; cranio -25)
const hatW=(t=.7)=>at(0,-2.6,1,()=>{shape('-9,-18.5! -9.6,-30 -4.5,-34 0,-32 5,-34 9.4,-30 9,-18.5!',{t,o:3,h:{a:78,gap:7,w:3,t:.4}});shape('-21.5,-18.5 -10,-21.5 0,-18.5 10,-22 20.5,-19.5 11,-15.5 0,-14 -12,-15',bk)});
const beardP=()=>{shape('-2.6,-12.4! 0,-8.6 4,-7.4 8.8,-9.6! 10.6,-5 9,2 4,5 -1,1 -4,-5',{t:.93,o:1});line('5.6,-6.6 9.2,-7.2',2,.25,.7)};
// uomo in piedi di profilo: come F.sideMan, piu' wide (cappello largo), full (barba piena), cape, over(dopo)
function man(o={}){const {wide,full,cape,before,over,...r}=o;const {hs=1,look=0}=r;
 if(before)before();
 F.sideMan(r);
 if(cape)shape('-4,-147! -14,-138 -20,-112 -25,-70 -27,-46! -10,-42 7,-46! 5,-80 9,-112 9,-136 5,-146!',{t:cape,o:4,h:{a:88,gap:9,w:4,t:.45}});
 if(cape||full||wide)at(1,-146,hs,()=>{if(full)beardP();if(wide)hatW()},{rot:look});
 if(over)over()}
// uomo di spalle con cappello largo
function back(o={}){const {wide,over,...r}=o;F.backMan(r);if(wide)at(0,-146,r.hs||1,()=>hatW(.74));if(over)over()}
// scure: origine alla mano, manico verso l'alto; roncola uguale con la lama curva
const axe=(l=58)=>{limb(`0,14,1.7 0,${-l},1.7`,{t:.45,o:2.6});at(0,-l,.8,()=>shape('-3.5,-1! -3,8! 4,8! 12,15 21,17! 23,4 20,-8! 12,-3 4,-1!',{t:.72,o:2.6}))};
const roncola=(l=52)=>{limb(`0,14,1.7 0,${-l},1.7`,{t:.45,o:2.6});at(0,-l,1,()=>shape('-2.4,4! -3,-10 2,-22 14,-26 24,-19! 14,-19 7,-12 4,4!',{t:.72,o:2.4}))};
// ---- testa di fronte
function headF({beard,hat,t=.1}={}){shape('-4,2! -5,-3 -8.3,-10 -8.5,-18 0,-25 8.5,-18 8.3,-10 5,-3 4,2! 0,3',{t,o:3,h:{a:70,gap:8,w:8,t:.3,r:[.55,1]}});
 if(hat!=='none')shape('-9,-13! -9.8,-20 -5,-26.5 5,-27 9.8,-20 9,-13! 7.8,-19! 3,-21.5 -4,-20 -7.6,-18!',hat==='white'?{t:.25,o:3}:bk);
 for(const s of [-1,1]){seg(s*5,-15,s*2.4,-14.6,3.5);seg(s*5.8,-17.6,s*2,-17,2.6)}line('.3,-14 1.4,-10.5 -.6,-10',2.5,.8);
 if(beard==='full')shape('-8.6,-13! -8,-3 0,3.5 8,-3 8.6,-13! 5,-8.4 0,-9.4 -5,-8.4',bk);else if(beard==='grey')shape('-8.4,-12! -7,-2 0,2.5 7,-2 8.4,-12! 5,-7.4 0,-9 -5,-7.4',{t:.45,o:2});else if(beard==='mous')shape('-5.5,-6 -3,-8.6 0,-8.4 3,-8.6 5.5,-6 0,-7',bk);else seg(-2.5,-6,2.5,-6,3);
 if(hat==='wide')hatW();if(hat==='cone'){shape('-9,-18! -6.5,-34 0,-39 6.5,-34 9,-18! 0,-15',dk(80));shape('-19,-18 -10,-20.5 0,-17 10,-20.5 19,-18 10,-14.5 0,-13 -10,-14.5',bk)}}
// seduto per terra visto di fronte, ginocchia alzate. origine a terra
function sitF({cloth=dk,legs=md,beard,hat,item,shirt=.05,look=0}={}){
 shape('-9,-63! -21,-58 -26,-44 -24,-6! 24,-6! 26,-44 21,-58 9,-63!',cloth(80));flat('-6,-63 6,-63 2,-34 -1,-34',{t:shirt,o:2.6});
 at(0,-62,1.04,()=>headF({beard,hat}),{rot:look});
 for(const s of [-1,1]){limb(`${s*12},-10,10 ${s*23},-24,9.5 ${s*27},-34,8.6`,legs(20));limb(`${s*27},-33,8 ${s*24},-18,6.6 ${s*21},-5,5`,legs(85));shape(`${s*16},-7! ${s*26},-7! ${s*29},1 ${s*22},4 ${s*14},2`,bk)}
 if(item)item();
 for(const s of [-1,1]){L.under(`${s*22},-54,6.4 ${s*31},-40,6 ${s*20},-34,4.6`,cloth(60));ell(s*16,-34,4.8,4.2,skin)}}
// cavaliere di profilo, stesse coordinate di horse (sella a -142)
function rider({cloth=dk,legs=md,beard,full,wide=1,hat,hair,cape,gunBack=1,arm='0,-134,7 9,-112,6 30,-110,4.6',look=0,free}={}){
 const h=free||[27,-173];
 if(gunBack)line([[-26,-152],[10,-246]],5,.92,1);
 line([h,[72,-168],[111,-151]],2.6);
 at(-4,-64,1,()=>{
  shape('-6,-147! -13,-138 -15,-120 -11,-100 -14,-78! 0,-74 13,-78! 12,-100 13,-122 11,-138 5,-146!',cloth(75));
  if(cape)shape('-3,-147! -15,-138 -24,-112 -40,-76 -56,-58! -34,-50 -8,-60! 2,-90 5,-120 6,-140!',{t:cape,o:4,h:{a:70,gap:9,w:4,t:.45}});
  at(1,-146,1,()=>{F.headP({beard,hair,hat});if(full)beardP();if(wide)hatW()},{rot:look});
  const q=arm.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1]+1,4.4,4.4,skin);L.under(arm,cloth(65))});
 L.under('-6,-146,11 14,-134,10 25,-120,8.6',legs(30));limb('25,-121,8 21,-100,6.8 15,-82,5.4',{t:.85,o:3});shape('10,-86! 20,-86! 24,-78 33,-74 33,-70! 10,-70!',bk)}
// cavaliere visto da dietro; turn = da che parte volta il muso il cavallo. origine a terra
function rear({t=.4,cloth=dk,wide=1,hat,turn=1,cape,gun:g=1,walk=5,rider:rd=1,load,legs=md,hair}={}){
 const c={t,o:4,h:[{a:84,gap:13,w:8,t:Math.min(.6,t+.1)},{a:88,gap:13,w:12,t:Math.min(.7,t+.18),r:[.62,1]}]},b={t:Math.min(.85,t+.3),o:3};
 for(const s of [-1,1]){limb(`${s*13},-84,9 ${s*13},-46,6.4 ${s*12},-12,4.6`,b);ell(s*12,-5,7,6,bk)}
 at(0,0,1,()=>{limb('8,-134,19 25,-168,14 33,-190,10',c);shape('26,-200! 36,-205 46,-196 56,-176 64,-158! 60,-149 51,-149 42,-164 28,-176',c);shape('27,-199! 27,-216 35,-203!',b);shape('36,-203! 40,-219 45,-200!',b);limb('24,-200,4 12,-176,5 4,-154,4',{t:Math.min(.95,t+.5),o:2});line('48,-184 58,-162',2.4)},{flip:turn<0});
 for(const s of [-1,1]){const k=(s>0?walk:0);limb(`${s*17},-112,18 ${s*21},-66,10 ${s*17},${-50-k},7.6 ${s*17},${-12-k},5.4`,c);shape(`${s*17-6},${-13-k}! ${s*17+6},${-13-k}! ${s*17+8.5},${-k}! ${s*17-8.5},${-k}!`,bk)}
 shape('-35,-104 -37,-126 -25,-143 0,-148 25,-143 37,-126 35,-104 22,-82 0,-76 -22,-82',c);
 limb('0,-143,5.5 1,-114,9.5 4,-70,8.5 2,-38,3',{t:Math.min(.95,t+.5),o:2.4});
 if(load)load();
 if(!rd)return;
 for(const s of [-1,1]){limb(`${s*18},-146,11 ${s*37},-131,10 ${s*42},-118,8.6`,legs(30));limb(`${s*42},-119,8 ${s*43},-98,6.8 ${s*41},-82,5.6`,{t:.85,o:3});shape(`${s*35},-85! ${s*47},-85! ${s*51},-74 ${s*44},-70 ${s*36},-72`,bk)}
 shape('-26,-150! -14,-143 14,-143 26,-150! 24,-136 -24,-136',{t:.88,o:3});
 at(0,-64,1,()=>{for(const s of [-1,1])limb(`${s*20},-137,7 ${s*30},-116,6.4 ${s*20},-101,5`,cloth(60));
  shape('-9,-147! -19,-143 -24,-134 -20,-115 -18,-98 -21,-78! 0,-74 21,-78! 18,-98 20,-115 24,-134 19,-143 9,-147! 0,-145',cloth(75));
  if(cape)shape('-9,-148! -23,-141 -30,-116 -34,-70 -30,-52! 0,-46 30,-52! 34,-70 30,-116 23,-141 9,-148! 0,-145',{t:cape,o:4,h:{a:88,gap:10,w:5,t:.5}});
  if(g){line([[-22,-84],[24,-176]],5.5,.95,1);line([[-19,-90],[-10,-108]],9,.95,1)}
  at(0,-146,1,()=>{F.headB({hat,hair});if(wide)hatW(.74)})})}
// mulo: cavallo piu' basso con le orecchie lunghe e il basto carico
function mule(x,y,s,o={}){horse(x,y,s*.88,{saddle:0,bridle:1,t:.45,...o});at(x,y,s*.88,()=>{
 shape('73,-201! 66,-232 72,-234 82,-206!',{t:.6,o:2.6});shape('82,-204! 86,-236 92,-234 92,-202!',{t:.5,o:2.6});
 flat('-34,-152 34,-154 38,-98 -36,-96',{t:.16,o:4,h:{a:6,gap:10,w:5,t:.4}});limb('-30,-160,11 0,-166,13 30,-162,11',{t:.55,o:3.5,h:{a:20,gap:8,w:4,t:.4}});lines(['-20,-172 -22,-97','18,-174 20,-98'],3);line('-36,-124 38,-126',3)},{flip:o.flip,rot:o.rot||0})}
const smoke=(x,y,a=1)=>{for(let i=0;i<6;i++)smudge(x+i*26*a+rnd()*10,y-i*38,(38+i*17)*Math.abs(a),24+i*7,.4)};
const tuft=(n,x0,x1,y0,y1,h=24,w=4)=>lines(Array.from({length:n},()=>{const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0);return `${x|0},${y|0} ${(x+7)|0},${(y-h*(.6+rnd()*.7))|0}`}),w,.8,.7);
// castello di Melfi da lontano: mura larghe, torri quadre e poligonali
function castello(x,y,s,t=.2){at(x,y,s,()=>{const c={t,o:4,h:{a:88,gap:11,w:9,t:Math.min(.8,t+.2),r:[.5,1]}};
 flat('-130,0 -130,-46 130,-46 130,0',c);flat('-60,-40 -60,-84 50,-84 50,-40',c);
 for(const [a,w,h] of [[-140,34,74],[-78,30,104],[-10,26,70],[44,34,112],[108,36,80]]){flat([[a,0],[a,-h],[a+w,-h],[a+w,0]],c);flat([[a-3,-h],[a-3,-h-8],[a+w+3,-h-8],[a+w+3,-h]],{t:Math.min(.9,t+.25),o:3})}
 for(const a of [-104,-34,24,86])rect(a,-30,6,13,bk)})}
// di spalle con le braccia a scelta (come F.backMan); aL/aR = braccia, item disegnato prima delle mani
function backA({hat,wide,cloth=dk,legs=md,walk=0,socks=true,aL='-20,-137,6.5 -26.5,-112,5.8 -27.5,-89,4.6',aR='20,-137,6.5 26.5,-112,5.8 27.5,-89,4.6',item,front=0,hs=1,hair}={}){
 for(const s of [-1,1]){const k=s<0?Math.max(0,walk):Math.max(0,-walk);limb(`${s*8},-88,9.5 ${s*9.5},-${48+k},7.2 ${s*9.5},-${9+k*1.4},4.4`,socks?lt(75):legs(80));shape(`${s*5},-${10+k*1.6} ${s*13.5},-${10+k*1.6} ${s*15.5},-${k*1.6} ${s*9.5},${1.5-k*1.6} ${s*4.5},-${k*1.6}`,bk);
  if(socks){limb(`${s*8},-88,10 ${s*9.5},-${47+k},8.4`,legs(80));for(const y of [18,30])seg(s*9.5-5,-y-k,s*9.5+5,-y-4-k,2.5)}}
 const arms=()=>{if(item)item();for(const a of [aL,aR]){const q=a.split(' ').pop().split(',').map(Number);ell(q[0],q[1]+(q[1]>-100?6:-6),4.4,5,skin);limb(a,cloth(75))}};
 if(!front)arms();
 shape('-9,-147! -19,-143 -24,-134 -20,-115 -18,-98 -21,-80! 0,-77 21,-80! 18,-98 20,-115 24,-134 19,-143 9,-147! 0,-145',cloth(75));
 if(front)arms();
 at(0,-146,hs,()=>{F.headB({hat,hair});if(wide)hatW(.74)})}
// mano vista dal dorso, appoggiata; dita verso l'alto (y negativa), polso a (0,30). palmo = vista dal palmo
function mano({flip,t=.14,spread=1,palmo}={}){at(0,0,1,()=>{const c={t,o:3,h:{a:80,gap:8,w:5,t:t+.2,r:[.6,1]}};
 limb('0,8,14 0,34,11 0,52,11',c);
 limb(`-10,14,7 -23,-4,5.6 ${-31*spread},-17,4.6`,c);
 for(const [x,l,k] of [[-10.5,-39,-4],[-3.4,-45,-1],[3.8,-42,2],[10.4,-33,5]])limb(`${x},-8,4.6 ${x+k*.5*spread},${l*.6},4.3 ${x+k*spread},${l},3.6`,c);
 shape('-14,-10 -8,-13 0,-14 8,-13 14,-9 15,6 13,20 6,26 -7,26 -14,18',{t,o:0});
 lines(palmo?['-13,-2 -2,4 4,18','-10,-8 2,-4 13,-6','-12,8 -6,14 -4,24']:['-8,-9 -7,4','0,-10 0,4','8,-9 7,4'],2,.6,.5);
 if(!palmo)for(const [x,l,k] of [[-10.5,-39,-4],[-3.4,-45,-1],[3.8,-42,2],[10.4,-33,5]])line([[x+k*spread-1.6,l+1],[x+k*spread+1.8,l+1]],2,.6,.7)},{flip})}
const moneta=(x,y,r=17,k=.42)=>{ell(x,y+r*.22,r,r*k,{t:.5,o:3});ell(x,y,r,r*k,{t:.02,o:3.4});ell(x,y,r*.68,r*k*.66,{o:1.8,ot:.5})};
module.exports={backA,mano,moneta,L,F,wash,box,bk,curve,horse,shoes,terra,faces,gun,hatW,beardP,man,back,axe,roncola,headF,sitF,rider,rear,mule,smoke,tuft,castello};
