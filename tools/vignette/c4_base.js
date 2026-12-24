// Capitolo 4: pezzi comuni alle vignette (c4_vignette.js) e alle schede (c4_schede.js).
// Cavallo, uomo seduto per terra, uomo di fronte, albero, cappelli e fuoco sono ripresi dai capitoli 3 e 6 e copiati qui,
// cosi' i disegni del capitolo 4 non cambiano se cambiano quei file.
const L=require('./lib'),F=require('./fig');
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,soft,group}=L,{dk,md,lt,skin}=F;
const wash=(s,t,a,gap=20,o={})=>flat(s,{o:0,h:{a,gap,w:gap*1.25,t,over:gap,...o}});
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const bk={t:.93,o:0};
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
const cappellaccio=()=>{shape('-9.5,-18! -9,-30 -4,-35 0,-33 5,-35 9,-29 9.5,-18!',{t:.78,o:3});shape('-23,-18 -12,-22 0,-20 12,-22.5 22,-19.5 11,-15.5 0,-14.5 -12,-14.5',bk);cut('-8,-23 8,-24',2,.4)};
const cappellaccioB=()=>{shape('-9.5,-18! -9,-31 -4,-35 0,-33.5 4,-35 9,-31 9.5,-18!',{t:.78,o:3});shape('-24,-17 -12,-21 0,-20 12,-21 24,-17 12,-13 0,-12 -12,-13',bk)};
const barbaCrocco=()=>{shape('-3,-17! 0,-12 4,-10 8.7,-10.6! 11,-6 10,1 5,4.5 -1,2 -5,-6',bk);limb('4,-9.5,1.4 8.8,-10.4,1.6',bk);cut('6,-6.6 9,-7',1.6,.55)};
// ---- uomo di fronte
function fronte({hat,beard,hair=1,cloth=dk,legs=md,open=1,scalzo,arms='down',hs=1,giubba,w=1,look=0,giovane,walk=0}={}){
 for(const s of [-1,1]){const z=()=>{limb(`${s*8},-88,10 ${s*9},-48,7.6 ${s*9.5},-9,4.6`,scalzo?skin:lt(80));limb(`${s*8},-88,10.6 ${s*9},-50,8.6 ${s*9.3},${giubba?-14:-32},${giubba?6.4:7.6}`,legs(82));
  shape(`${s*5},-9 ${s*13.5},-9 ${s*18},-1 ${s*13},2 ${s*4.5},1`,scalzo?skin:bk);if(!scalzo&&!giubba)for(const y of [15,24])seg(s*9.5-5,-y,s*9.5+5,-y-3,2)};walk&&s===Math.sign(walk)?at(0,-Math.abs(walk),1,z):z()}
 const braccio=(s,p,h)=>{if(h)ell(h[0],h[1],4,4.6,skin);limb(p,cloth(75))};
 if(arms!=='tromba')braccio(-1,`${-20*w},-137,6.4 ${-26*w},-112,5.8 ${-27*w},-89,4.6`,[-27*w,-83]);
 if(arms==='down')braccio(1,`${20*w},-137,6.4 ${26*w},-112,5.8 ${27*w},-89,4.6`,[27*w,-83]);
 shape(`-8,-147! ${-19*w},-143 ${-23*w},-134 ${-19*w},-115 ${-17*w},-98 ${-19*w},-78! 0,-75 ${19*w},-78! ${17*w},-98 ${19*w},-115 ${23*w},-134 ${19*w},-143 8,-147! 0,-144`,cloth(80));
 if(open){flat('-6,-146 6,-146 8,-100 5,-79 -6,-79 -7,-100',{t:.05,o:2.5});flat('-15,-87 15,-87 15,-81 -15,-81',{t:.7,o:2})}
 if(giubba){for(let i=0;i<7;i++)ell(0,-139+i*8.6,1.7,1.7,{t:0,o:0});flat('-7,-149 7,-149 7,-142 -7,-142',{t:.25,o:2.5})}
 at(0,-146,hs,()=>{shape('-4,2! -5,-3 -8.3,-10 -8.5,-18 0,-25 8.5,-18 8.3,-10 5,-3 4,2! 0,3',{t:.1,o:3,h:{a:70,gap:8,w:8,t:.3,r:[.55,1]}});
  if(giovane)for(const s of [-1,1])ell(s*9.8,-13,2.6,4,skin);
  if(hair)shape('-9,-14! -9.8,-20 -5,-26.5 5,-27 9.8,-20 9,-14! 7.8,-19! 3,-21.5 -4,-20 -7.6,-18!',bk);
  for(const s of [-1,1]){seg(s*5,-14.4,s*2.6,-14.1,2.6);seg(s*5.8,-17,s*2.2,-16.6,2)}line('.3,-13 1.4,-9.8 -.6,-9.4',2,.8);
  if(beard)shape('-8.6,-12 -7.5,-2 0,4 7.5,-2 8.6,-12 5,-7.5 0,-8.6 -5,-7.5',bk);else seg(-2.4,-5.4,2.4,-5.4,2.4);
  if(hat==='wide')cappellaccioB();if(hat==='cap')shape('-10,-16! -10.5,-25 -4,-30 6,-29 10.5,-23 10,-16! 0,-19',md(30))},{rot:look})}
// ---- albero spoglio, rami a caso ma ripetibili
function albero(x,y,h,w,{t=.9,lean=0,rami=3,s=1}={}){const c={t,o:0};
 const top=[x+lean,y-h];limb([[x,y,w],[x+lean*.4,y-h*.5,w*.72],[top[0],top[1],w*.3]],c);
 const ramo=(px,py,a,l,r,n)=>{const m=[px+Math.cos(a)*l*.5+(rnd()-.5)*l*.12,py+Math.sin(a)*l*.5],e=[px+Math.cos(a-.12)*l,py+Math.sin(a-.12*Math.sign(Math.cos(a)))*l];
  r>2.2?limb([[px,py,r],[...m,r*.7],[...e,r*.35]],c):line([[px,py],m,e],Math.max(2.2,r*2),t,.9);
  if(n>0)for(const k of [-1,1])ramo(k<0?m[0]:e[0],k<0?m[1]:e[1],a+k*(.35+rnd()*.35),l*(.5+rnd()*.2),r*.45,n-1)};
 for(let i=0;i<rami*2;i++){const k=.45+.5*(i+rnd()*.6)/(rami*2),d=i%2?1:-1;ramo(x+lean*k*k,y-h*k,-Math.PI/2+d*(.5+rnd()*.5),h*(.34-.18*k)*s,w*(1-k*.75)*.55,1)}}
function fuoco(x,y,s){at(x,y,s,()=>{limb('-60,4,8 50,-6,9',bk);limb('-46,-8,8 58,6,8',bk);
 shape('-40,-4! -46,-34 -28,-56 -24,-84! -8,-60 2,-108! 18,-66 30,-82! 46,-40 40,-4!',{t:0,o:0});shape('-20,-4! -22,-26 -8,-44 0,-66! 12,-40 22,-26 18,-4!',{t:.12,o:0});
 lines(['-30,-8 -26,-30 -18,-44','24,-8 26,-28 20,-44'],4,.45,.6);limb('-66,8,7 -20,2,8 36,10,7',bk)})}
// ---- uomo di profilo (fig.js) con qualcosa disegnato sopra la testa
const uomo=(o={},sopra)=>{F.sideMan(o);if(sopra)at(1,-146,o.hs||1,sopra,{rot:o.look||0})};
// ---- Crocco a trent'anni: robusto, barba scura non lunga, cappellaccio
const testaCrocco=(cap=1)=>()=>{barba30();if(cap)cappellaccio()};
const barba30=()=>{shape('-2.5,-16! 0,-11.5 4,-9.8 8.7,-10.6! 10.4,-6.5 9,-1.5 4.5,1 -.5,-1 -4,-7',bk);cut('6,-6.8 9,-7.2',1.6,.55)};
// ---- cappello posato, visto di lato (origine al centro della tesa)
const cappelloPosato=()=>{shape('-10,-1! -9.5,-12 -4,-16.5 0,-14.5 5,-16.5 9.5,-12 10,-1!',{t:.78,o:3});shape('-22,0 -12,-3.5 0,-1.5 12,-4 21,-1 11,3 0,4 -12,3.5',bk)};
// ---- arnesi in piedi, origine a terra
const zappa=(h=130)=>{line([[0,0],[2,-h]],5,.9,1);limb(`0,-${h-3},3.4 8,-${h-2},2.6`,{t:.8,o:2});shape(`6,-${h+2}! 20,-${h-2} 29,-${h-15} 31,-${h-30}! 23,-${h-28}! 19,-${h-13} 6,-${h-7}!`,{t:.72,o:2.2})};
const scure=(h=80)=>{line([[0,0],[1,-h]],5.5,.9,1);shape(`-2,-${h}! 6,-${h}! 20,-${h+6} 24,-${h-6} 20,-${h-18}! 6,-${h-10}! -2,-${h-10}!`,{t:.55,o:2.5})};
// ---- coccarda: rosetta a pieghe. fasce = toni dal centro al bordo
const coccarda=(x,y,r,fasce=[.55,.02,.85],n=18)=>at(x,y,1,()=>{const k=fasce.length;
 for(let j=k-1;j>=0;j--){const R=r*(j+1)/k,p=[];for(let i=0;i<n*2;i++){const a=i/n*Math.PI,q=R*(i%2?1:.93);p.push([Math.cos(a)*q,Math.sin(a)*q*.94])}flat(p,{t:fasce[j],o:Math.max(2,r*.045)});
  if(r>30)for(let i=0;i<n;i++){const a=i/n*2*Math.PI;seg(Math.cos(a)*R*.68,Math.sin(a)*R*.64,Math.cos(a)*R*.95,Math.sin(a)*R*.9,2.4,fasce[j]>.5?.1:.75,.5)}}
 ell(0,0,r*.1,r*.1,{t:.3,o:Math.max(1.5,r*.03)})});
// ---- seduto di fronte su un gradino: origine alle anche, piedi a y=+44
function gradino({hat='wide',beard,cloth=dk,legs=md,look=0,w=1,mani='ginocchia',scalzo,giovane}={}){
 for(const s of [-1,1]){limb(`${s*13},8,8 ${s*12},24,6.4 ${s*11},40,4.6`,scalzo?skin:lt(80));if(!scalzo)for(const y of [22,31])seg(s*11.5-5,y+3,s*11.5+5,y,2);shape(`${s*7},38 ${s*15},38 ${s*19},47 ${s*13},50 ${s*5},49`,scalzo?skin:bk)}
 shape(`-8,-60! ${-19*w},-55 ${-23*w},-45 ${-20*w},-22 ${-19*w},2! ${19*w},2! ${20*w},-22 ${23*w},-45 ${19*w},-55 8,-60! 0,-57`,cloth(80));
 flat('-5,-59 5,-59 6,-10 -6,-10',{t:.06,o:2.2});
 for(const s of [-1,1]){limb(`${s*8},-2,10 ${s*13},3,9.4 ${s*13},16,7.6`,legs(82))}
 if(mani==='ginocchia')for(const s of [-1,1]){limb(`${s*20*w},-50,6.2 ${s*27*w},-28,5.6 ${s*17},-6,4.4`,cloth(75));ell(s*15,-2,4.6,4,skin)}
 else{for(const s of [-1,1])limb(`${s*20*w},-50,6.2 ${s*26*w},-24,5.6 ${s*5},-3,4.4`,cloth(75));ell(-3,0,4.6,4,skin);ell(4,2,4.6,4,skin)}
 at(0,-59,1,()=>{shape('-4,2! -5,-3 -8.3,-10 -8.5,-18 0,-25 8.5,-18 8.3,-10 5,-3 4,2! 0,3',{t:.1,o:3,h:{a:70,gap:8,w:8,t:.3,r:[.55,1]}});
  shape('-9,-14! -9.8,-20 -5,-26.5 5,-27 9.8,-20 9,-14! 7.8,-19! 3,-21.5 -4,-20 -7.6,-18!',bk);
  for(const s of [-1,1]){seg(s*5,-14.4,s*2.6,-14.1,2.6)}line('.3,-13 1.4,-9.8 -.6,-9.4',2,.8);
  if(beard==='full')shape('-8.6,-12 -7.5,-2 0,4 7.5,-2 8.6,-12 5,-7.5 0,-8.6 -5,-7.5',bk);else if(beard==='white')shape('-8.6,-12 -7.5,-2 0,6 7.5,-2 8.6,-12 5,-7.5 0,-8.6 -5,-7.5',{t:.05,o:2.4});else if(beard==='mous')limb('-4.5,-7,1.2 0,-8.3,1.7 4.5,-7,1.2',bk);else seg(-2.4,-5.4,2.4,-5.4,2.4);
  if(hat==='wide')cappellaccioB();if(hat==='cap')shape('-10,-16! -10.5,-25 -4,-30 6,-29 10.5,-23 10,-16! 0,-19',md(30));if(hat==='cone'){shape('-9,-18! -6,-36 0,-41 6,-36 9,-18!',dk(80));shape('-20,-17 -10,-20 0,-18.5 10,-20 20,-17 10,-13 0,-12 -10,-13',bk)}},{rot:look})}
// ---- scrittura illeggibile
const scritto=(x,y,w,n,dy,f=3.5,t=.8)=>lines(Array.from({length:n},(_,i)=>{const l=w*(i===n-1?.55:.88+rnd()*.12),p=[];for(let k=0;k<=l;k+=15)p.push([x+k,y+i*dy+(rnd()-.5)*dy*.4]);return p}),f,t,.85);
module.exports={L,F,wash,box,bk,dk,md,lt,skin,horse,shoes,terra,faces,gun,cappellaccio,cappellaccioB,barbaCrocco,barba30,testaCrocco,fronte,albero,fuoco,uomo,cappelloPosato,zappa,scure,coccarda,gradino,scritto};
