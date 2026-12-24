// Figure in "centimetri": origine ai piedi, y negativa verso l'alto, guardano a destra. Luce da sinistra.
const L=require('./lib');const {at,shape,flat,limb,ell,line,seg,cut,group}=L;
const sh=(t,a=75)=>({a,gap:11,w:12,t,r:[.5,1]});
const skin={t:.14,o:3,h:{a:60,gap:8,w:8,t:.3,r:[.55,1]}};
const face={t:.1,o:3};
const dk=(a=72)=>({t:.66,o:4,h:[{a,gap:13,w:6,t:.4},sh(.55,a)]}),md=(a=65)=>({t:.38,o:4,h:[{a,gap:13,w:5,t:.3},sh(.45,a)]}),lt=(a=60)=>({t:.07,o:4,h:sh(.28,a)}),bk={t:.93,o:2,h:[]};
function headP({hat,beard,hair='short'}={}){
 shape('-5,3! -6,-3 -9.5,-9 -9.5,-17 -4,-24 3,-24 7.5,-20 8.3,-16.5 11.2,-11.8! 8.6,-10.6! 9.3,-8 7.8,-3.8 3,-1.8 3.5,3!',face);
 seg(5.2,-15.6,7.2,-16,4);line('4.4,-18.4 8,-18.2',3);
 if(beard==='white')shape('-1,-10! 3,-10.5 8.7,-10.4! 10.5,-6 9.5,0 6,7 2,5 -1,-2',{t:.03,o:2.5,h:{a:80,gap:8,w:3,t:.5}});
 if(beard==='dark')shape('0,-11! 4,-9.5 8.7,-10.4! 10,-7 8.5,-1.5 4,0 0,-4',bk);
 if(beard==='whisk')shape('-1,-15! 2.5,-14 3,-8 6,-5 3,-3 -1,-7',bk);
 if(beard==='mous')limb('4.5,-8.5,.8 8.6,-10,1.3',bk);
 if(hair!=='none')shape('7,-20! 2,-19 .5,-14 -1.5,-10! -4,-6 -7,-4! -10,-9 -10.2,-17 -5,-24.6 3,-24.8',hair==='white'?{t:.1,o:2.5,h:{a:75,gap:8,w:3,t:.4}}:bk);
 hatOf(hat)}
const hats={cone:()=>{shape('-9,-19! -6.5,-34 0,-39 5.5,-34 9,-20! 0,-17',dk(80));shape('-19,-19 -10,-21 0,-18.5 10,-21.5 18,-21 10,-16 0,-14 -11,-15',bk)},
 top:()=>{flat('-9.5,-19 -11,-42 10.5,-42 9,-19',bk);cut('-7,-38 -6,-24',3,.45);shape('-17,-20 -8,-20.5 0,-18.5 9,-20.5 16,-20.5 8,-16.4 0,-15 -9,-16.2',bk)},
 cap:()=>{shape('-10.5,-15! -11.5,-22 -6,-28.5 3,-28 9,-20!',md(40));limb('-10,-15,1.8 0,-18,2 8.7,-20.3,1.7',dk(20))},
 bicorne:()=>{shape('-15,-18! -9,-31 0,-35 8,-30 17,-19! 8,-20 0,-17.5 -8,-17',bk)},
 shako:()=>{flat('-9,-19 -10.5,-37 11.5,-39 9,-21',bk);limb('8,-20,1 14,-18.5,.8',bk);cut('-8,-24 8,-26',2.5)}};
const hatOf=h=>h&&hats[h]();
function headB({hat,hair='dark'}={}){shape('-4.5,3! -4.8,-3 -8.5,-9 -8.5,-17 0,-24.5 8.5,-17 8.5,-9 4.8,-3 4.5,3!',skin);
 shape('-8.6,-10 -8.8,-18 0,-25 8.8,-18 8.6,-10 5,-5.5 0,-4.5 -5,-5.5',hair==='white'?lt(80):{...bk,t:.85});
 if(hat==='bicorne'){shape('-25,-13! -18,-24 -8,-31 0,-33 8,-31 18,-24 25,-13! 12,-16 0,-17 -12,-16',bk);cut('-17,-19 0,-24 17,-19',2.5,.6)}
 else if(hat==='shako'){flat('-9,-15 -11,-38 11,-38 9,-15',bk);cut('-8,-19 8,-19',3)}else hatOf(hat)}
function backMan({hat,cloth=dk,legs=md,arms='down',walk=0,socks=true,vest,hair,hs=1}={}){
 const leg=(s,k)=>{limb(`${s*8},-88,9.5 ${s*9.5},-${48+k},7.2 ${s*9.5},-${9+k*1.4},4.4`,socks?lt(75):legs(80));shape(`${s*5},-${10+k*1.6} ${s*13.5},-${10+k*1.6} ${s*15.5},-${k*1.6} ${s*9.5},${1.5-k*1.6} ${s*4.5},-${k*1.6}`,bk);
  if(socks){limb(`${s*8},-88,10 ${s*9.5},-${47+k},8.4`,legs(80));for(const y of [18,30])seg(s*9.5-5,-y-k,s*9.5+5,-y-4-k,2.5)}};
 leg(-1,walk>0?walk:0);leg(1,walk<0?-walk:0);
 if(arms==='down')for(const s of [-1,1]){ell(s*27.5,-83,3.6,5.5,skin);limb(`${s*20},-137,6.5 ${s*26.5},-112,5.8 ${s*27.5},-89,4.6`,cloth(75))}
 shape('-9,-147! -19,-143 -24,-134 -20,-115 -18,-98 -21,-80! 0,-77 21,-80! 18,-98 20,-115 24,-134 19,-143 9,-147! 0,-145',cloth(75));
 if(vest)vest();
 if(arms!=='down'){for(const s of [-1,1])L.under(`${s*21},-137,6.5 ${s*27},-113,6 ${s*6},-97,4.4`,cloth(60));
  if(arms==='hat'){ell(0,-86,16,11,bk);ell(0,-87,7.5,5.5,{t:.6,o:0})}
  ell(-3,-97,4.5,4,skin);ell(4,-95,4.5,4,skin);if(arms==='behind'){limb('-7,-99.5,1.3 0,-101,1.5 7,-99.5,1.3',bk);line('1,-93 2,-82 0,-74',4)}}
 at(0,-146,hs,()=>headB({hat,hair}))}
function gendarme({walk=0,gun=1}={}){const w={t:0,o:2,h:[]};backMan({hat:'bicorne',legs:lt,socks:false,walk,cloth:a=>({...dk(a),t:.78}),vest:()=>{limb('-17,-141,3 17,-98,3',w);limb('17,-141,3 -17,-98,3',w);
  shape('-15,-95! -17,-72 -6,-68! -1,-84 0,-95!',dk(80));shape('15,-95! 17,-72 6,-68! 1,-84 0,-95!',dk(80));flat('-19,-101 19,-101 18.5,-95 -18.5,-95',w)}});
 if(gun){line([[gun*20,-92],[gun*27,-222]],9);line([[gun*27,-220],[gun*28.6,-246]],4);line([[gun*19.5,-94],[gun*22,-132]],15);ell(gun*21,-108,5,4.4,skin);limb(`${gun*22},-137,6.5 ${gun*31},-118,5.8 ${gun*24},-107,4.4`,dk(75))}}
function sideMan({hat,beard,hair,cloth=dk,legs=md,arm='0,-134,7 -4,-110,6 4,-90,4.6',arm2,walk=0,socks=true,tails,hs=1,look=0}={}){
 const a=6+walk,b=-5-walk;
 for(const f of [b,a]){limb(`0,-88,10.5 ${f*.9+3},-48,7.6 ${f},-9,4.6`,socks?lt(75):legs(80));shape(`${f-5},-9 ${f+4},-10 ${f+15},-3.5 ${f+15},.5 ${f-5},1`,bk);
  if(socks){limb(`0,-88,11 ${f*.9+3},-47,8.8`,legs(80));for(const y of [18,30])seg(f-4,-y,f+6,-y-4,2.5)}}
 if(arm2){const q=arm2.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1],4.4,4.4,skin);limb(arm2,cloth(60))}
 shape('-6,-147! -13,-138 -15,-120 -11,-100 -14,-80! 0,-77 12,-80! 12,-100 13,-122 11,-138 5,-146!',cloth(75));
 if(tails)shape('-11,-102! -17,-75 -17,-52 -8,-50! -2,-75 6,-98!',cloth(80));
 at(1,-146,hs,()=>headP({hat,beard,hair}),{rot:look});
 if(arm){const q=arm.split(' ').pop().split(',').map(Number);ell(q[0]+2,q[1]+3,4.4,4.8,skin);L.under(arm,cloth(65))}}
// donna di profilo: gonna lunga, grembiule, panno in testa
function woman({arm='0,-132,6 -5,-112,5 9,-98,4',arm2,belly=0,jar}={}){
 if(arm2){const q=arm2.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1],4,4,skin);limb(arm2,lt(60))}
 shape('-10,-102! -17,-80 -23,-40 -27,-3! 0,1 27,-3! 21,-40 15,-80 10,-102!',md(85));for(const k of [-14,-5,3])line(`${k*.5},-92 ${k},-50 ${k*1.5},-8`,3,.7,.7);
 shape(`3,-103! ${12+belly},-90 ${15+belly*.7},-74 20,-40 25,-16! 13,-13 8,-55`,{t:.03,o:3.5,h:{a:80,gap:12,w:4,t:.3}});
 shape('-7,-141! -13,-131 -12,-112 -11,-99! 11,-99! 13,-114 11,-130 5,-141!',dk(75));
 at(0,-140,1,()=>{headP({hair:'none'});shape('7.5,-21! 2.5,-19 1,-12 -1,-3! -4,10 -16,17! -14,-4 -11.5,-18 -4,-26.5 4,-26',{t:.05,o:4,h:{a:75,gap:9,w:4,t:.35}});if(jar)jar()});
 const q=arm.split(' ').pop().split(',').map(Number);ell(q[0]+3,q[1]+1,4,4,skin);L.under(arm,lt(60))}
// seduto di profilo: origine all'anca. peg = gamba di legno
function seated({cloth=dk,legs=md,hat,beard,hair,arm='6,-50,6.5 16,-28,5.8 40,-30,4.4',peg,mid,tails,look=0,socks=true}={}){
 const leg=(kx,fx)=>{limb(`${kx},0,6.5 ${fx},38,4.6`,socks?lt(75):legs(80));shape(`${fx-5},36 ${fx+4},35 ${fx+15},42 ${fx+15},46 ${fx-5},46`,bk);limb(`0,-3,10.5 ${kx-4},-4,8.5 ${kx+1},8,7`,legs(80))};
 peg?leg(38,24):leg(42,46);
 if(peg){limb('0,-3,11 26,-3,9.5 42,2,8',legs(20));limb('40,1,6.5 50,10,5',{t:.75,o:3});limb('49,9,4 84,44.5,2.6',{t:.35,o:4.5});limb('43,3,7.6 53,12,6.4',bk);}else leg(38,34);
 if(tails)shape('-10,-10! -16,10 -15,28 -5,28! 2,0!',cloth(80));
 shape('-1,-62! -10,-54 -14,-34 -13,-8 -9,6! 8,7 13,-6! 13,-30 15,-46 9,-60!',cloth(75));
 at(6,-60,1,()=>headP({hat,beard,hair}),{rot:look});
 if(mid)mid();
 const q=arm.split(' ').pop().split(',').map(Number);ell(q[0]+4,q[1]+1,4.4,4,skin);L.under(arm,cloth(65))}
// mezza figura frontale dietro un tavolo: origine al bordo del tavolo
function half({beard,hair='dark',armR,cloth=a=>({...dk(a),t:.72})}={}){
 shape('-9,-49! -22,-44 -27,-32 -26,0! 26,0! 27,-32 22,-44 9,-49!',cloth(80));
 flat('-7,-50 7,-50 1,-16',{t:0,o:3});limb('-4,-47,2 4,-47,2',bk);line('-9,-49 -10,-34 0,-14',4,0,.5);line('9,-49 10,-34 0,-14',4,0,.5);
 at(0,-48,1,()=>{shape('-4,2! -5,-3 -8.3,-10 -8.5,-18 0,-25 8.5,-18 8.3,-10 5,-3 4,2! 0,3',{t:.1,o:3,h:{a:70,gap:8,w:8,t:.3,r:[.55,1]}});
  shape(hair==='bald'?'-9.5,-9! -10,-17 -8,-22 -7.5,-15! -7.5,-9!':'-9,-14! -9.8,-20 -5,-26.5 5,-27 9.8,-20 9,-14! 7.8,-19! 3,-21.5 -4,-20 -7.6,-18!',hair==='white'||hair==='bald'?{t:.25,o:3}:bk);
  if(hair==='bald')shape('9.5,-9! 10,-17 8,-22 7.5,-15! 7.5,-9!',{t:.25,o:3});
  for(const s of [-1,1]){seg(s*5,-15.6,s*2.4,-15.2,3.5);seg(s*5.6,-17.8,s*2,-17.4,2.5)}line('.3,-14 1.4,-10.5 -.6,-10',2.5,.8);
  if(beard==='mous')shape('-5.5,-6 -3,-8.6 0,-8.4 3,-8.6 5.5,-6 0,-7',bk);else seg(-2.5,-6,2.5,-6,3);
  if(beard==='whisk')for(const s of [-1,1])shape(`${s*8.6},-15 ${s*8.8},-7 ${s*5.4},-2 ${s*6},-9`,bk);
  if(beard==='full')shape('-8.6,-13 -8,-3 0,3 8,-3 8.6,-13 5,-8 0,-9 -5,-8',hair==='white'?{t:.2,o:3}:bk)})}
// bestie
function sheep(o={}){for(const x of [-26,-20,20,26])limb(`${x},-22,3 ${x+(x%4?2:-1)},-2,2`,bk);
 shape('-37,-38 -34,-52 -20,-57 -4,-60 12,-58 28,-57 36,-46 34,-30 20,-23 2,-20 -18,-22 -33,-26',{t:.03,o:4,h:{a:20,gap:11,w:7,t:.35,v:[.5,1]}});
 L.lines(['-26,-46 -20,-50 -15,-45','-8,-50 -2,-54 4,-48','10,-44 17,-49 22,-43','-16,-36 -10,-40 -4,-35'],3,.7,.6);
 shape(o.graze?'32,-46 40,-40 46,-22 42,-16 36,-22 28,-34':'29,-56 36,-66 44,-64 54,-54 51,-49 42,-49 34,-42',{t:.72,o:3});if(!o.graze)limb('35,-63,2 28,-60,2.4',bk)}
function dog(c=dk){limb('-34,-46,7 -24,-26,4.2 -34,-14,3.2 -30,-2,3',c(80));limb('24,-44,6.5 34,-22,4 32,-2,3',c(80));
 limb('-40,-52,3.5 -58,-58,3 -68,-72,1.6',c(20));
 shape('-45,-53 -20,-60 15,-61 34,-70 42,-84 52,-88! 57,-81 70,-75 73,-70! 58,-64 50,-54 38,-40 20,-37 -5,-40 -25,-46 -42,-41',c(70));
 limb('-40,-48,8.5 -36,-28,4.4 -46,-14,2.6 -42,-2,2.8',c(80));limb('26,-46,6.5 25,-22,3.2 23,-2,2.8',c(80));shape('44,-86! 38,-80 38,-70 45,-76',bk);cut('57,-79 60,-79',4)}
module.exports={woman,seated,half,sheep,dog,headP,headB,backMan,gendarme,sideMan,skin,dk,md,lt,bk,sh};
