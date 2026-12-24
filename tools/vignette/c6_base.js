// Capitolo 6: figure e arnesi in piu' rispetto a fig.js. Unita' = centimetri, origine ai piedi, guardano a destra.
const L=require('./lib'),F=require('./fig');
const {rnd,at,shape,flat,limb,ell,line,lines,seg,cut,smudge}=L,{dk,md,lt,bk,skin}=F;
const wash=(s,t,a,gap=20,o={})=>flat(s,{o:0,h:{a,gap,w:gap*1.25,t,over:gap,...o}});
// ---- cappelli, disegnati sopra una testa di fig.js (origine al collo)
const cappellaccio=()=>{shape('-9.5,-18! -9,-30 -4,-35 0,-33 5,-35 9,-29 9.5,-18!',{t:.78,o:3});shape('-23,-18 -12,-22 0,-20 12,-22.5 22,-19.5 11,-15.5 0,-14.5 -12,-14.5',bk);cut('-8,-23 8,-24',2,.4)};
const cappellaccioB=()=>{shape('-9.5,-18! -9,-31 -4,-35 0,-33.5 4,-35 9,-31 9.5,-18!',{t:.78,o:3});shape('-24,-17 -12,-21 0,-20 12,-21 24,-17 12,-13 0,-12 -12,-13',bk)};
const kepi=()=>{shape('-10.5,-15! -11,-26 -7,-31 6,-31 9.5,-26 9.5,-18!',{t:.7,o:3});limb('-10.5,-17,2 0,-18.5,2.2 9.5,-19.5,2',bk);shape('8,-19! 16,-17.5 18,-15 8,-16.5!',bk);cut('-9,-21 8,-23',2,.55)};
const kepiB=()=>{shape('-10,-14! -10.5,-27 -6,-31 6,-31 10.5,-27 10,-14!',{t:.7,o:3});cut('-9,-19 9,-19',2,.55)};
const pizzo=()=>{shape('4,-9! 9,-9.5 10.5,-6 10.5,2 8.5,12! 4.5,4 2.5,-3',{t:.03,o:2.6,h:{a:85,gap:4,w:1.6,t:.5}});limb('3,-8,1.3 7,-10,1.9 11,-8,1.2',bk)};
// testa di Borjes di profilo: capelli grigi corti con la stempiatura, baffi scuri, pizzo chiaro a punta
const testaBorjes=()=>{F.headP({hair:'none'});
 shape('5.5,-23.5! 2,-22 -1,-18 0,-13! -3,-12 -4,-7 -8,-5! -10.4,-10 -10.3,-18 -6,-24.5 -1,-27 4,-27.5 7,-25!',{t:.36,o:2.5,h:{a:55,gap:3.4,w:1.5,t:.65}});
 shape('5.6,-6.2! 8.6,-7 10,-4 10.6,2 11.5,11! 7.6,6 5,.5',{t:.02,o:2.6,h:{a:80,gap:3,w:1,t:.5}});shape('3.4,-6.8! 6,-9.6 9.4,-10.4 12,-7.4! 9,-7.6 6,-6.6',bk);line('-3.4,-13 -2,-16 -4.6,-16.4',1.6,.7)};
// testa di Borjes vista da dietro
const testaBorjesB=()=>{shape('-4.6,3! -4.8,-3 -8.5,-9 -8.6,-18 0,-25 8.6,-18 8.5,-9 4.8,-3 4.6,3!',skin);shape('-8.8,-9 -9,-18 0,-25 9,-18 8.8,-9 5,-4.5 0,-3.5 -5,-4.5',{t:.4,o:2.5,h:{a:85,gap:4,w:2,t:.65}})};
const barbaCrocco=()=>{shape('-3,-17! 0,-12 4,-10 8.7,-10.6! 11,-6 10,1 5,4.5 -1,2 -5,-6',bk);limb('4,-9.5,1.4 8.8,-10.4,1.6',bk);cut('6,-6.6 9,-7',1.6,.55)};
// busto da ufficiale: due file di bottoni e cinturone (sopra sideMan)
const bottoni=(y0=-136)=>{for(let i=0;i<5;i++){ell(9-i*.2,y0+i*8,1.1,1.1,{t:0,o:0});ell(3-i*.2,y0+i*8,1.1,1.1,{t:0,o:0})}};
const schioppo=(x,y,X,Y)=>{const dx=X-x,dy=Y-y,p=k=>[x+dx*k,y+dy*k];limb([[...p(0),3.6],[...p(.16),3.2],[...p(.3),1.8]],{t:.6,o:2.5});line([p(.24),p(1)],4.5);line([p(.3),p(.78)],7,.7)};
// ---- uomo di fronte
function fronte({hat,beard,hair=1,cloth=dk,legs=md,open=1,scalzo,arms='down',hs=1,giubba,w=1,look=0,giovane,rado}={}){if(rado){const f=cloth,q=legs,u=k=>a=>{const z=k(a);return {...z,h:[].concat(z.h||[]).slice(-1)}};cloth=u(f);legs=u(q)}
 for(const s of [-1,1]){limb(`${s*8},-88,10 ${s*9},-48,7.6 ${s*9.5},-9,4.6`,scalzo?skin:lt(80));limb(`${s*8},-88,10.6 ${s*9},-50,8.6 ${s*9.3},${giubba?-14:-32},${giubba?6.4:7.6}`,legs(82));
  shape(`${s*5},-9 ${s*13.5},-9 ${s*18},-1 ${s*13},2 ${s*4.5},1`,scalzo?skin:bk);if(!scalzo&&!giubba)for(const y of [15,24])seg(s*9.5-5,-y,s*9.5+5,-y-3,2)}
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
// ---- uomo di profilo con testa a scelta: testa() disegna sopra la testa di fig.js
const uomo=(o={},sopra)=>{F.sideMan(o);if(sopra)at(1,-146,o.hs||1,sopra,{rot:o.look||0})};
const borjes=(o={},{cappello=1}={})=>{uomo({hair:'none',legs:md,socks:false,tails:1,cloth:a=>({...dk(a),t:.66}),...o},()=>{testaBorjes();if(cappello)kepi()})};
// ---- chi corre curvo, col fucile basso
function corre({beard,hat=1,cloth=dk,legs=md}={}){
 limb('0,-76,10.5 -16,-44,8 -44,-30,5',legs(40));shape('-44,-36! -39,-24! -48,-14 -56,-10 -58,-18 -52,-30',bk);
 limb('4,-76,11.5 30,-54,8.6 23,-10,5',legs(75));shape('18,-10! 28,-10! 40,-3 40,1 18,1!',bk);
 limb('16,-116,6 -4,-104,5.4 0,-88,4.2',cloth(60));
 shape('-13,-84! -8,-106 8,-126 24,-133! 37,-124 30,-100 14,-72! 0,-68',cloth(50));
 at(30,-124,1,()=>{F.headP({beard});if(hat)cappellaccio()},{rot:12});
 schioppo(-14,-82,84,-112);
 ell(0,-86,4.2,4.2,skin);ell(45,-99,4.2,4.2,skin);L.under('24,-120,6.6 24,-98,5.8 42,-98,4.4',cloth(65))}
// ---- seduto di profilo (origine all'anca), piu' largo di spalle se w>1
function seduto({cloth=dk,legs=md,w=1,arm='6,-50,6.5 16,-28,5.8 40,-30,4.4',arm2,mid,tails,look=0,hs=1,testa,stivali,dopo}={}){
 const leg=(kx,fx)=>{limb(`${kx},0,6.5 ${fx},38,4.8`,stivali?bk:legs(80));shape(`${fx-5},36 ${fx+4},35 ${fx+15},42 ${fx+15},46 ${fx-5},46`,bk);limb(`0,-3,${10*w} ${kx-4},-4,8.7 ${kx+1},9,7.2`,legs(80))};
 leg(43,48);leg(37,33);
 if(tails)shape('-10,-10! -17,10 -16,26 -4,27! 4,2!',cloth(80));
 if(arm2){const q=arm2.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1],4.2,4.2,skin);limb(arm2,cloth(60))}
 shape(`-1,-62! ${-10*w},-55 ${-14*w},-34 ${-13*w},-8 ${-10*w},6! 8,7 ${13*w},-6! ${14*w},-30 ${15*w},-46 9,-60!`,cloth(75));
 at(6,-60,hs,testa,{rot:look});if(mid)mid();
 const q=arm.split(' ').pop().split(',').map(Number);ell(q[0]+4,q[1]+1,4.4,4,skin);L.under(arm,cloth(65));if(dopo)dopo()}
// ---- Borjes di spalle, mani dietro la schiena, falde della giubba e cinturone
function borjesDietro(){const c=a=>({...dk(a),t:.62}),m=a=>({...md(a),t:.32});
 for(const s of [-1,1]){limb(`${s*8},-88,10 ${s*9.5},-48,8 ${s*9.5},-9,5.4`,m(82));shape(`${s*5},-10 ${s*13.5},-10 ${s*16},-1 ${s*9.5},1.5 ${s*4},-1`,bk)}
 shape('-9,-147! -19,-143 -23,-134 -19,-116 -16,-100 -20,-76 -21,-54! 0,-50 21,-54! 20,-76 16,-100 19,-116 23,-134 19,-143 9,-147! 0,-145',c(84));
 line('0,-143 0,-104',2.5);line('0,-96 0,-52',4);flat('-17,-104 17,-104 17,-98 -17,-98',bk);for(const s of [-1,1])ell(s*5,-93,1.3,1.3,{t:0,o:0});
 for(const s of [-1,1])limb(`${s*19},-137,6 ${s*25},-117,5.6 ${s*20},-100,4.8 ${s*6},-91,4.2`,c(60));ell(-3,-89,4.4,4,skin);ell(3,-86,4.6,4,skin);line('-6,-86 0,-84 5,-83',1.6,.7);
 flat('-7,-150 7,-150 8,-144 -8,-144',c(5));at(0,-146,1,()=>{testaBorjesB();kepiB()})}
// ---- cavaliere al passo visto da dietro: groppa larga e chiara, coda, garretti; sopra l'uomo, piu' stretto e scuro
function cavaliere({rado,t=.3,d=1,cappello='wide',manto=.76,passo=0,fucile=1}={}){
 const c={t,o:4.5,h:rado?[]:[{a:84,gap:12,w:5,t:.2},{a:80,gap:11,w:14,t:.4,r:[.6,1]}]},sc={t:Math.min(.8,t+.3),o:3},cr={t:.9,o:2};
 // collo e testa che spuntano di lato
 limb(`${d*14},-156,17 ${d*34},-196,12 ${d*42},-212,9`,c);limb(`${d*40},-212,9 ${d*56},-196,7 ${d*64},-180,5.4`,c);for(const e of [34,44])limb(`${d*e},-218,3.2 ${d*(e+1)},-233,1.2`,sc);line(`${d*20},-172 ${d*27},-196 ${d*32},-216`,6);
 for(const s of [-1,1])limb(`${s*11},-90,9 ${s*9},-18,4.6`,sc);
 for(const s of [-1,1]){const k=s===passo?10:0;limb(`${s*19},-112,20 ${s*26},-${76+k},11 ${s*21},-${56+k},7 ${s*21},-${32+k},5 ${s*20},-${12+k},5.4`,c);line(`${s*28},-${66+k} ${s*25},-${50+k}`,3);flat([[s*13,-13-k],[s*27,-13-k],[s*30,-1-k],[s*11,-1-k]],bk)}
 shape('0,-162! -22,-158 -39,-138 -43,-112 -36,-84! -14,-88 0,-80 14,-88 36,-84! 43,-112 39,-138 22,-158',c);
 line('-6,-158 -16,-140 -14,-110',2.5,.8,.6);line('6,-158 16,-140 14,-110',2.5,.8,.6);
 limb(`0,-152,6 ${d*2},-122,10 ${-d*3},-82,9 ${d*3},-40,3`,cr);
 for(const s of [-1,1]){limb(`${s*14},-160,12 ${s*43},-134,9 ${s*46},-100,6.6`,{t:.62,o:3.5});shape(`${s*40},-102! ${s*52},-102! ${s*53},-88 ${s*56},-80 ${s*41},-80 ${s*39},-88`,bk)}
 flat('-24,-164 24,-164 27,-150 -27,-150',{t:.55,o:3.5});
 at(0,-14,1,()=>{shape('-8,-210! -20,-205 -27,-186 -28,-166 -27,-146! 0,-142 27,-146! 28,-166 27,-186 20,-205 8,-210!',{t:manto,o:4,h:rado?[]:[{a:86,gap:12,w:5,t:.45},{a:80,gap:11,w:12,t:.5,r:[.55,1]}]});
 lines(['-12,-196 -14,-152','8,-190 11,-150'],3,.95,.7);
 at(0,-208,1,()=>{cappello==='kepi'?testaBorjesB():F.headB({hair:'dark'});cappello==='kepi'?kepiB():cappellaccioB()});
 if(fucile)line([[-d*24,-148],[d*27,-240]],6,.95,1)})}
// ---- tromba da soldato, senza pistoni: campana a destra, bocchino a sinistra, lunga circa 100
function tromba({cordone=0}={}){const o={t:.04,o:4.5,h:{a:4,gap:6,w:2,t:.25,v:[.6,1]}};
 limb('-28,-13,3 26,-13,3 37,-9,3 40,0,3 35,9,3 26,12,3 -20,12,3 -31,8,3 -34,0,3 -31,-7,3 -22,-9,3',o);
 limb('-22,-2,3 -34,-3,2.6 -56,-3,2',o);limb('-56,-3,3.4 -61,-3,4.4',o);
 shape('-22,-6! 20,-6 40,-10 52,-17 60,-24! 63,-2 60,20! 52,13 40,6 20,2 -22,2!',o);ell(61,-2,4.6,22,{t:.62,o:4});
 for(const x of [-14,14])flat([[x,-17],[x+5,-17],[x+5,15],[x,15]],{t:.5,o:2.5});
 if(cordone){line('-12,14 -4,30 10,32 17,15',3.5);limb('4,31,2 6,42,3',bk)}}
// ---- albero spoglio, rami a caso ma ripetibili
function albero(x,y,h,w,{t=.9,lean=0,rami=3,s=1,fini=1}={}){const c={t,o:0};
 shape([[x-w*1.7,y+w*.1],[x-w*1.05,y-w*.5],[x-w*.9,y-w*2],[x+w*.9,y-w*2],[x+w*1.05,y-w*.5],[x+w*1.7,y+w*.1],[x+w*.7,y+w*.12],[x,y+w*.3],[x-w*.7,y+w*.12]],c);const top=[x+lean,y-h];limb([[x,y-w*1.2,w],[x+lean*.4,y-h*.5,w*.72],[top[0],top[1],w*.3]],c);
 const ramo=(px,py,a,l,r,n)=>{const m=[px+Math.cos(a)*l*.5+(rnd()-.5)*l*.12,py+Math.sin(a)*l*.5],e=[px+Math.cos(a-.12)*l,py+Math.sin(a-.12*Math.sign(Math.cos(a)))*l];
  r>2.2?limb([[px,py,r],[...m,r*.7],[...e,r*.35]],c):line([[px,py],m,e],Math.max(2.2,r*2),t,.9);
  if(n>0)for(const k of [-1,1])ramo(k<0?m[0]:e[0],k<0?m[1]:e[1],a+k*(.35+rnd()*.35),l*(.5+rnd()*.2),r*.45,n-1)};
 for(let i=0;i<rami*2;i++){const k=.45+.5*(i+rnd()*.6)/(rami*2),d=i%2?1:-1;ramo(x+lean*k*k,y-h*k,-Math.PI/2+d*(.5+rnd()*.5),h*(.34-.18*k)*s,w*(1-k*.75)*.55,fini)}}
// ---- casa a timpano, come in scene.js
function casa(x,y,w,h,{rado,side=.45,lean=1,dark=.12,door=1,win=1,o=4,roof=.4}={}){const s=w*side*lean,r=h*.36,f=x+(lean>0?w:0);
 flat([[f,y],[f+s,y-h*.06],[f+s,y-h],[f,y-h]],{t:Math.min(.7,dark+.4),o:o*.8,h:rado?[]:{a:80,gap:10,w:7,t:.3}});
 flat([[x,y],[x+w,y],[x+w,y-h],[x+w/2,y-h-r],[x,y-h]],{t:dark,o,h:rado?[]:{a:78,gap:15,w:9,t:.16}});
 const e=lean>0?x+w+3:x-3;flat([[x+w/2,y-h-r-2],[x+w/2+s,y-h-r-2],[e+s,y-h+2],[e,y-h+3]],{t:roof,o,h:{a:lean>0?55:125,gap:9,w:4,t:.55}});line([[lean>0?x-4:x+w+4,y-h+3],[x+w/2,y-h-r-2]],o*1.3);
 if(door)flat([[x+w*.18,y],[x+w*.42,y],[x+w*.42,y-h*.5],[x+w*.18,y-h*.5]],bk);if(win)flat([[x+w*.6,y-h*.55],[x+w*.76,y-h*.55],[x+w*.76,y-h*.77],[x+w*.6,y-h*.77]],bk)}
// ---- fuoco basso
function fuoco(x,y,s){at(x,y,s,()=>{limb('-60,4,8 50,-6,9',bk);limb('-46,-8,8 58,6,8',bk);
 shape('-40,-4! -46,-34 -28,-56 -24,-84! -8,-60 2,-108! 18,-66 30,-82! 46,-40 40,-4!',{t:0,o:0});shape('-20,-4! -22,-26 -8,-44 0,-66! 12,-40 22,-26 18,-4!',{t:.12,o:0});
 lines(['-30,-8 -26,-30 -18,-44','24,-8 26,-28 20,-44'],4,.45,.6);limb('-66,8,7 -20,2,8 36,10,7',bk)})}
module.exports={L,F,wash,cappellaccio,cappellaccioB,kepi,kepiB,pizzo,testaBorjes,testaBorjesB,borjesDietro,barbaCrocco,bottoni,schioppo,fronte,uomo,borjes,corre,seduto,cavaliere,tromba,albero,casa,fuoco};
