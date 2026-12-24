// Pezzi in piu' per il capitolo 2: soldati in posa libera, scarpe chiodate, cannone. Usa lib.js e fig.js senza toccarli.
const L=require('./lib'),F=require('./fig');
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge}=L,{skin}=F;
const wash=(s,t,a,gap=20,o={})=>flat(s,{o:0,h:{a,gap,w:gap*1.25,t,over:gap,...o}});
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const bk={t:.93,o:2},white={t:0,o:2};
const uni=a=>({...F.dk(a),t:.76}); // panno della divisa
const camicia=a=>({t:.05,o:4,h:{a,gap:11,w:12,t:.26,r:[.55,1]}});
// ---- berretto di fatica, senza numeri ne' fregi (coordinate della testa di fig.js)
const capP=()=>{shape('-10.6,-14.5! -12,-21 -10,-28 -3,-30.5 6,-29.5 10.5,-25 9.2,-19.4!',{t:.88,o:2.5});cut('-10,-18.5 0,-20.5 8.6,-22',1.8,.55);limb('8,-19.4,1.4 14.5,-16.6,1',bk)};
const capB=()=>{shape('-10,-14! -11.8,-21 -9.5,-28 0,-30.5 9.5,-28 11.8,-21 10,-14! 0,-12.5',{t:.88,o:2.5});cut('-9.6,-18 0,-16.6 9.6,-18',1.8,.55)};
// orecchie larghe di Tobia
const earP=()=>{shape('-5,-17 -9.5,-18.5 -11.5,-14 -9,-8.5 -5,-9.5',{...skin,o:3});line('-6,-15 -8.8,-14.5 -7.5,-10.5',2)};
const earB=()=>{for(const s of [-1,1])shape(`${s*8},-16 ${s*11.6},-17.5 ${s*12.8},-14 ${s*10.8},-9.4 ${s*8},-9.5`,{...skin,o:3})};
// scarpa di profilo: origine alla caviglia, suola a y=9
const shoe=(x,y,rot=0,s=1,flip=false)=>at(x,y,s,()=>{shape('-5.5,-3! 4.5,-3.5! 7,1 15,3.5 17,7.5! -6,7.5!',bk);flat('-6.4,7 17.6,7 17.6,9.4 -6.4,9.4',{t:.98,o:1})},{rot,flip});
// ---- uomo in posa, di profilo verso destra. hip = anca; lean = gradi in avanti; braccia = [gomito],[mano] rispetto alla spalla; ginocchia e piedi rispetto all'anca
function posa({hip=[0,-88],lean=0,look=0,k1=[5,42],f1=[4,79,0],k2=[-2,42],f2=[-6,79,0],a1=[[-4,24],[4,44]],a2,cloth=uni,legs=F.lt,hat,beard,hair,belt,back,ears,hs=1.05,mid,head,hand=1,neckUp=0,shoes=1}={}){
 const c=Math.cos(lean*Math.PI/180),n=Math.sin(lean*Math.PI/180),[hx,hy]=hip,S=[hx+46*n,hy-46*c],N=[hx+(58+neckUp)*n+c,hy-(58+neckUp)*c+n];
 const leg=(k,f)=>{if(shoes)shoe(hx+f[0],hy+f[1],f[2]||0);limb([[hx,hy,10.5],[hx+k[0],hy+k[1],7.8],[hx+f[0]-.5,hy+f[1]-1,5.4]],legs(80+lean*.3))};
 const armD=(a,far)=>{const [e,h]=a;const d=Math.atan2(h[1]-e[1],h[0]-e[0]),X=S[0]+h[0],Y=S[1]+h[1];if(hand)ell(X+Math.cos(d)*4,Y+Math.sin(d)*4,5,4.3,skin,d*180/Math.PI);const p=[[...S,7],[S[0]+e[0],S[1]+e[1],6],[X,Y,4.6]];far?limb(p,cloth(60)):L.under(p,cloth(65))};
 if(a2)armD(a2,1);
 leg(k2,f2);leg(k1,f1);
 at(hx,hy,1,()=>{shape('-6,-59! -13,-50 -15,-32 -11.5,-12 -14,8! 0,11 12.5,8! 12,-12 13.5,-34 11,-50 5,-58!',cloth(75));
  if(belt){limb('-6,-56,2.3 4,-34,2.3 12,-12,2.3',white);line('-12,-8 12,-8',4,0,.85)}if(mid)mid()},{rot:lean});
 at(N[0],N[1],hs,()=>{if(head)head();else if(back){F.headB({hair});if(ears)earB();if(hat==='forage')capB()}else{F.headP({beard,hair,hat:hat==='forage'?undefined:hat});if(ears)earP();if(hat==='forage')capP()}},{rot:look,flip:!!(back&&back.flip)});
 if(a1)armD(a1);
 return {S,N}}
// ---- soldato di fronte, testa bassa
function fronte({cloth=uni,legs=F.lt,belt=1,down=1,beard,hs=1.05,arms='giu',wide=0,ears}={}){
 for(const s of [-1,1]){const x=9+wide;limb(`${s*8},-88,10 ${s*(8.5+wide*.5)},-48,7.6 ${s*x},-9,5.6`,legs(80));shape(`${s*(x-5)},-10 ${s*(x+4)},-10 ${s*(x+7)},0 ${s*(x+1)},2.5 ${s*(x-5.5)},0`,bk)}
 for(const s of [-1,1]){if(arms==='giu'){ell(s*27,-83,3.8,5.4,skin);limb(`${s*20},-137,6.6 ${s*26},-112,5.8 ${s*27},-89,4.8`,cloth(75))}
  else{limb(`${s*20},-137,7 ${s*37},-116,6 ${s*20},-98,5`,cloth(75));ell(s*17,-96,4.6,4,skin)}}
 shape('-9,-147! -19,-143 -24,-134 -20,-115 -18,-98 -20,-78! 0,-75 20,-78! 18,-98 20,-115 24,-134 19,-143 9,-147! 0,-144',cloth(75));
 if(belt){limb('-17,-141,2.4 0,-120,2.4 17,-96,2.4',white);line('-19,-94 19,-94',4,0,.85)}
 at(0,-146+(down?3:0),hs,()=>{shape('-4,2! -5,-3 -8.3,-10 -8.5,-18 0,-25 8.5,-18 8.3,-10 5,-3 4,2! 0,3',{t:.12,o:3,h:{a:70,gap:8,w:8,t:.3,r:[.55,1]}});
  if(ears)earB();
  if(down){for(const s of [-1,1])line(`${s*6},-11.4 ${s*4},-10.6 ${s*2},-11.2`,2.6);line('.3,-10.5 1.2,-7 -.8,-6.6',2,.8);line('-2.4,-3.6 2.4,-3.6',2.6)}
  else{for(const s of [-1,1]){seg(s*5,-15,s*2.4,-14.6,3.4);seg(s*5.8,-18,s*2,-16.8,3)}line('.3,-14 1.4,-10.5 -.6,-10',2.4,.8)}
  if(beard==='mous')shape('-6,-6 -3,-8.6 0,-8.2 3,-8.6 6,-6 0,-6.6',bk);
  shape('-10,-15.5! -11.8,-21 -9.5,-28 0,-30.5 9.5,-28 11.8,-21 10,-15.5! 0,-13.8',{t:.88,o:2.5});shape(down?'-9.6,-16! -6,-12 0,-11 6,-12 9.6,-16! 0,-15':'-9.6,-17! -6,-15 0,-14.4 6,-15 9.6,-17! 0,-17',bk)})}
// ---- scarpone chiodato grande, di profilo. o.rotta = suola aperta; o.sotto = mostra la suola coi chiodi. circa 100x60
function scarpone(x,y,s,{rot=0,flip=false,rotta=0,t=.8}={}){at(x,y,s,()=>{
 shape('-46,-62! -8,-66! 0,-40 22,-26 46,-18 54,-2! -48,-2!',{t,o:4,h:{a:70,gap:17,w:8,t:.35}});
 shape('-46,-62! -28,-58 -8,-66! -26,-70',{t:.97,o:2});cut('-12,-54 4,-44',3,.7);cut('-8,-44 12,-34',3,.7);cut('0,-34 20,-26',3,.7);cut('-44,-20 -20,-18 0,-6',2,.4);
 if(rotta){shape('0,-4! 28,-8 54,-4! 50,6 10,4!',{t:0,o:0});shape('-50,-4! 8,-3 34,8 60,16! 58,24 22,16 -50,8!',{t:.95,o:2});lines(['24,-6 27,8','40,-6 44,11'],1.6,.8)}
 else{flat('-50,-4 56,-4 56,6 -50,6',{t:.97,o:1});lines(Array.from({length:8},(_,i)=>[[-44+i*13,8],[-40+i*13,8]]),5,.5,1)}},{rot,flip})}
const suola=(x,y,s,rot=0,flip=false,t=.55)=>at(x,y,s,()=>{shape('-14,58 -17,34 -12,8 -19,-24 -15,-52 0,-64 15,-52 20,-24 13,8 16,34 14,58 0,64',{t,o:4});for(const [a,b] of [[-9,-44],[0,-52],[9,-44],[-12,-24],[0,-30],[13,-24],[-8,-6],[7,-6],[-9,38],[9,38],[0,50],[0,30]])ell(a,b,3.2,3.2,{t:0,o:1.6})},{rot,flip});
// ---- cannone di profilo, bocca verso sinistra, coda (affusto) verso destra. Origine sotto la ruota; R = raggio ruota
function cannone({R=66}={}){
 limb([[10,-R-2,9],[70,-40,9],[128,-22,7]],{t:.62,o:4,h:{a:20,gap:9,w:4,t:.5}});ell(132,-22,7,7,{o:4});
 limb([[-92,-R-16,9.5],[-30,-R-15,12],[26,-R-14,15]],{t:.88,o:4});limb([[-97,-R-22,3],[-97,-R-10,3]],{t:.95,o:4});ell(44,-R-14,5,5,bk);for(const x of [-52,-6])seg(x,-R-27,x,-R-3,3,.3,.7);cut([[-86,-R-22],[20,-R-24]],3,.35);
 ell(0,-R,R-3,R-3,{o:7.5,ot:.95});ell(0,-R,R-10,R-10,{o:2,ot:.7});
 for(let i=0;i<6;i++){const q=i*Math.PI/6+.26;seg(-Math.cos(q)*(R-6),-R-Math.sin(q)*(R-6),Math.cos(q)*(R-6),-R+Math.sin(q)*(R-6),8,.85)}
 ell(0,-R,10,10,bk);ell(0,-R,4,4,{t:.3,o:0})}
module.exports={...L,F,wash,box,bk,white,uni,camicia,capP,capB,earP,earB,shoe,posa,fronte,scarpone,suola,cannone,skin};
