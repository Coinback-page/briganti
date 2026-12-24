// Pezzi del capitolo 8: Crocco a 33-34 anni, figure sedute e a cavallo viste di spalle, alberi, fuoco.
// cavallo, scarpe, terra e fucile sono copiati da c3_lib.js, per non dipendere da un file altrui.
const F=require('./fig'),S=require('./schede'),L=S.L;
const {rnd,at,shape,flat,limb,sleeve,ell,rect,line,lines,seg,cut,smudge,soft,group,render}=L;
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
// fucile a percussione, calcio a sinistra; lungo 100 unita' (bocca a x=100)
const gun=(w=1)=>{limb('28,-.8,1.5 100,-1.4,1.1',{t:.9,o:2});limb('18,.8,2.6 50,1,2.1 82,.4,1.4',{t:.6,o:2.2});shape('0,2! -1,9 4,10 16,5 24,3! 24,-2! 14,-1',{t:.6,o:2.6});limb('24,-2,1.2 22,-6,1.4',bk);line('26,3 28,7 34,3',2)};

// ---- teste piccole, di profilo (unita' di fig.headP)
const visi={
 // cappello floscio e barba piena, dal ritratto fotografico
 crocco:()=>{shape('-2.5,-13! 0,-8 4,-8 8.6,-9.8! 11.5,-4 12,5 8,13 2,14 -2.5,6 -4,-5',{t:.92,o:0});lines(['2,-4 4,8','7,-4 8,7'],2,.4,.6);
  shape('-9.6,-20! -10.5,-30 -6,-35.5 1,-33 6,-35.5 9.6,-29 9,-21!',{t:.72,o:3});line('-9,-23 0,-22 9,-24',4,.95,.9);shape('-20,-16 -10,-22 0,-20.5 10,-24 21,-24 12,-19.5 0,-17.5 -11,-16',bk)},
 larga:()=>{shape('-9.6,-18! -10,-30 -4,-34 5,-34 9.5,-29 9,-19!',{t:.8,o:2});shape('-20,-18 -10,-20.5 0,-18 10,-21 20,-19.5 11,-15.5 0,-14 -11,-15',bk)},
 ombra:()=>shape('0,-20! 9,-20! 9,-11 4,-8 -2,-11',{t:.55,o:0}),
 grigia:()=>shape('-1.5,-12! 3,-10 8.5,-10.6! 9.8,-6 8,-1 3,.6 -1,-3',{t:.4,o:1.5,h:{a:80,gap:5,w:2.4,t:.8}}),
 corta:()=>shape('-1.5,-12! 3,-10 8.5,-10.6! 9.8,-7 8,-2.6 3,-.6 -1,-4',{t:.75,o:1})};
// ---- Crocco grande, di tre quarti (unita' di schede.head)
S.beards.crocco=()=>{shape('-23,-64! -12,-46 -4,-27 12,-29 24,-25 36,-28 47,-8 48,18 38,42 20,54 2,46 -14,26 -27,-18',{t:.88,o:0});line('17,-17 26,-15 34,-17',4,.2,.6);lines(['-6,-8 0,14 8,34','6,2 10,26 18,42','22,0 26,24 26,42','36,-2 38,20'],3,.3,.5)};
S.hats.floscio=()=>{shape('-43,-80! -46,-116 -34,-138 -8,-131 14,-140 34,-126 42,-84!',{t:.66,o:3,h:{a:72,gap:14,w:10,t:.45}});line('-43,-90 0,-83 42,-92',10,.93,.95);shape('-98,-62 -56,-86 0,-80 50,-96 98,-98 60,-72 0,-62 -56,-58',{t:.93,o:3})};
const crocco=(o={})=>S.head({hair:'dark',beard:'crocco',hat:'floscio',gaunt:1,old:0,...o});
// ---- testa vista da dietro, con cappello a tesa larga
const nuca=(hat='larga')=>{shape('-4.5,3! -4.8,-3 -8.5,-9 -8.5,-17 0,-24.5 8.5,-17 8.5,-9 4.8,-3 4.5,3!',{t:.3,o:2});shape('-8.6,-9 -8.8,-18 0,-25 8.8,-18 8.6,-9 5,-5 0,-4 -5,-5',{t:.85,o:0});
 if(hat==='larga'){shape('-9.6,-17! -10,-30 -4,-34 4,-34 10,-30 9.6,-17!',{t:.82,o:2});shape('-21,-16 -10,-20 0,-19 10,-20 21,-16 10,-12.5 0,-11.5 -10,-12.5',bk)}
 if(hat==='cone'){shape('-9,-17! -6,-33 0,-38 6,-33 9,-17!',{t:.8,o:2});shape('-18,-16 0,-19 18,-16 9,-12.5 0,-12 -9,-12.5',bk)}
 if(hat==='cap'){shape('-10,-13! -11,-23 0,-29 11,-23 10,-13! 0,-11',{t:.55,o:3})}};
// ---- uomo col mantello seduto in terra: di spalle o di fronte. Origine a terra.
function mantello({view='back',hat='larga',t=.7,beard,look=0,lean=0,gun:g}={}){at(0,0,1,()=>{const c={t,o:3.5,h:[{a:84,gap:12,w:6,t:Math.min(.8,t*.7)},{a:92,gap:12,w:10,t:.45,r:[0,.3]},{a:92,gap:12,w:10,t:.45,r:[.7,1]}]};
 if(view==='back'){shape('-8,-66! -22,-60 -30,-42 -36,-16 -41,1! 0,5 41,1! 36,-16 30,-42 22,-60 8,-66! 0,-63',c);lines(['-9,-58 -14,-30 -17,-2','8,-56 12,-28 14,-2','-20,-46 -27,-10'],3,.95,.5);shape('-12,-66! -8,-58 8,-58 12,-66! 0,-70',{t:Math.min(.95,t+.15),o:2});at(look,-65,1.12,()=>nuca(hat))}
 else{shape('-8,-64! -22,-58 -29,-40 -34,-14 -37,1! 0,4 37,1! 34,-14 29,-40 22,-58 8,-64!',c);
  for(const s of [-1,1]){limb(`${s*8},-10,9 ${s*17},-31,8.5 ${s*14},-6,6`,{t:Math.min(.85,t+.1),o:3});shape(`${s*8},-5! ${s*20},-5! ${s*22},2! ${s*7},2!`,bk)}
  flat('-4,-60 4,-60 6,-30 -6,-30',{t:.12,o:2});
  at(look,-63,1.12,()=>{shape('-4,2! -5,-3 -8.3,-10 -8.5,-18 0,-25 8.5,-18 8.3,-10 5,-3 4,2! 0,3',{t:.1,o:2.5});for(const s of [-1,1]){seg(s*5.4,-15.2,s*2.4,-14.8,3.6,.85,.9)}line('.2,-14 1.2,-10.4',2,.7);if(beard)shape('-8.4,-13! -8,-2 -4,4 0,6 4,4 8,-2 8.4,-13! 5,-8.5 0,-9.6 -5,-8.5',{t:beard===2?.35:.9,o:0});else seg(-2,-6.6,2,-6.6,2.4,.8);
   shape('-9,-14! -9.5,-20 0,-24 9.5,-20 9,-14! 7.5,-19 0,-20 -7.5,-19',{t:.88,o:0});
   if(hat==='larga'){shape('-9.6,-20! -10,-31 -4,-35 4,-35 10,-31 9.6,-20!',{t:.82,o:2});shape('-21,-19 -10,-21 0,-20 10,-21 21,-19 10,-16.5 0,-15.5 -10,-16.5',bk)}
   if(hat==='cone'){shape('-9,-20! -6,-34 0,-39 6,-34 9,-20!',{t:.8,o:2});shape('-18,-19 0,-21 18,-19 9,-16 0,-15.5 -9,-16',bk)}
   if(hat==='cap')shape('-10,-16! -11,-25 0,-30 11,-25 10,-16! 0,-18',{t:.55,o:3})});
  if(g)at(-44,-30,.92,gun,{rot:-7});ell(-7,-29,5,4.4,F.skin);ell(9,-30,5,4.4,F.skin)}},{rot:lean})}
// ---- cavaliere di spalle col mantello. Origine tra gli zoccoli. curvo = piegato sul collo del cavallo
function cavaliere(x,y,s,{t=.45,ct=.75,hat='larga',curvo=0,lato=1,passo=0,coda=0,fucile=0}={}){at(x,y,s,()=>{
 const c={t,o:3.5,h:[{a:88,gap:9,w:10,t:Math.min(.7,t+.2),r:[.7,1]},{a:92,gap:9,w:9,t:Math.min(.6,t+.12),r:[0,.16]}]},d={t:Math.min(.85,t+.25),o:2.5},m={t:ct,o:3.5,h:{a:88,gap:12,w:6,t:.5}};
 // zampe davanti, collo e testa del cavallo
 for(const q of [-1,1]){limb(`${q*11},-88,9 ${q*11},-40,5.5 ${q*11},-8,4.4`,d);shape(`${q*11-6},-12! ${q*11+6},-12! ${q*11+7},-2! ${q*11-7},-2!`,bk)}
 const k=lato,hy=curvo?-204:-206,kx=curvo?20:0;limb(`${k*2},-140,22 ${k*(20+kx*.7)},-172,17 ${k*(34+kx)},${hy},11`,c);
 at(k*kx,0,1,()=>{shape(`${k*27},${hy-11}! ${k*40},${hy-14} ${k*58},${hy+9} ${k*65},${hy+23}! ${k*56},${hy+30} ${k*42},${hy+19} ${k*31},${hy+13}`,c);for(const e of [[29,26],[37,39]])shape(`${k*e[0]-4},${hy-8}! ${k*e[1]},${hy-28}! ${k*e[0]+4.5},${hy-8}!`,d)});limb(`${k*8},-164,5 ${k*(17+kx*.6)},-190,5 ${k*(27+kx)},${hy-7},4`,{t:.85,o:2});
 // zampe dietro
 for(const q of [-1,1]){const u=q===1?passo:0;limb(`${q*17},-104,15 ${q*19},-66,9 ${q*17},${-46-u},6.6 ${q*18},${-9-u},5`,c);shape(`${q*18-7},${-13-u}! ${q*18+7},${-13-u}! ${q*18+9},${-u}! ${q*18-9},${-u}!`,bk)}
 shape('0,-156 -23,-151 -36,-130 -36,-104 -27,-80! 0,-90 27,-80! 36,-104 36,-130 23,-151',c);line('0,-100 0,-90',3);
 limb(`0,-142,5 ${1+coda},-116,8 ${coda*1.5},-74,10.5 ${3+coda*2},-34,3`,{t:.92,o:2.5});lines([`${coda*.5-3},-120 ${coda*1.5-4},-60`,`${coda*.5+3},-116 ${coda*1.5+4},-54`],2,.4,.6);
 // gambe del cavaliere
 for(const q of [-1,1]){limb(`${q*26},-152,10 ${q*42},-130,8.5 ${q*42},-100,5.6`,{t:.6,o:3});shape(`${q*42-5.5},-108! ${q*42+5.5},-108! ${q*42+q*5},-94 ${q*42+q*15},-88! ${q*42-q*6},-87!`,bk)}
 if(curvo){shape(`${k*-20},-152! ${k*-27},-168 ${k*-14},-186 ${k*8},-198 ${k*22},-192! ${k*31},-180 ${k*34},-164 ${k*27},-150! 0,-144`,m);lines([`${k*-4},-188 ${k*-12},-168 ${k*-12},-150`,`${k*12},-192 ${k*8},-168 ${k*10},-148`],3,.95,.5);limb(`${k*24},-186,7.5 ${k*42},-166,6.4 ${k*47},-138,5`,m);ell(k*47.5,-131,4.4,5.4,{t:.08,o:3});at(k*19,-190,1.08,()=>nuca(hat),{rot:k*38})}
 else{if(fucile){line([[-26,-134],[26,-238]],5)}
  shape('-9,-208! -23,-201 -30,-180 -34,-146! 0,-139 34,-146! 30,-180 23,-201 9,-208! 0,-205',m);lines(['-9,-198 -13,-170 -15,-146','9,-198 12,-170 14,-146','-20,-186 -25,-152'],3,.96,.5);shape('-13,-207! -9,-199 9,-199 13,-207! 0,-212',{t:Math.min(.95,ct+.15),o:2});at(0,-206,1.08,()=>nuca(hat))}
})}
// ---- alberi
function tronco(x,y,w,top=-20,{t=.7,lean=0,r=1,o=4}={}){const p=[[x-w*1.5*r,y+w*.12],[x-w*.62,y-w*.8],[x-w*.5+lean*.5,(y+top)/2],[x-w*.42+lean,top],[x+w*.42+lean,top],[x+w*.5+lean*.5,(y+top)/2],[x+w*.6,y-w*.8],[x+w*1.4*r,y+w*.1],[x+w*.3,y+w*.02]];p[0].c=p[3].c=p[4].c=p[7].c=true;
 shape(p,{t,o,h:[{a:89,gap:Math.max(9,w*.22),w:Math.max(4,w*.09),t:Math.min(.95,t+.2)},{a:88,gap:Math.max(9,w*.2),w:w*.2,t:.5,r:[.55,1]}]})}
const chioma=(x,y,a,b,t=.6)=>{const n=13,p=[];for(let i=0;i<n;i++){const u=i/n*Math.PI*2,k=.86+rnd()*.28;p.push([x+a*k*Math.cos(u),y+b*k*Math.sin(u)])}shape(p,{t,o:3,ot:.75,h:[{a:35,gap:15,w:11,t:.4},{a:120,gap:22,w:8,t:.4}]});for(let i=0;i<4;i++)smudge(x+(rnd()-.6)*a,y-(.1+rnd()*.5)*b,a*.3,b*.18,.5,{rub:true})};
// ---- fuoco: braci, legni, fiamme
function fuoco(x,y,s,h=1){at(x,y,s,()=>{for(const [a,b,c,d] of [[-46,8,30,-10],[46,8,-28,-12],[-20,14,40,2]])limb([[a,b,7],[c,d,6]],{t:.88,o:3});
 shape([[-26,2],[-30,-22*h],[-16,-44*h],[-13,-26*h],[-4,-78*h],[8,-40*h],[16,-56*h],[27,-24*h],[26,2],[0,8]],{t:0,o:4,ot:.7});shape([[-12,2],[-14,-16*h],[-2,-44*h],[6,-20*h],[13,-24*h],[13,2]],{t:.12,o:2.5,ot:.5})})}
const erba=(n,x0,x1,y0,y1,h=20,t=.85)=>lines(Array.from({length:n},()=>{const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0);return [[x,y],[x+(rnd()-.4)*10,y-h*(.6+rnd()*.7)]]}),4,t,.75);
module.exports={F,S,L,wash,box,bk,horse,shoes,terra,gun,visi,crocco,nuca,mantello,cavaliere,tronco,chioma,fuoco,erba};
