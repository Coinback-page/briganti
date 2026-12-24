// Vignette del capitolo 6 (1600x900). Uso: node c6_scene.js [nome...]  -> img/vignette/c6_<nome>.svg
const path=require('path'),B=require('./c6_base');
const {L,F,wash,cappellaccio,cappellaccioB,kepi,kepiB,testaBorjes,borjesDietro,barbaCrocco,bottoni,schioppo,fronte,uomo,borjes,corre,seduto,cavaliere,tromba,albero,fuoco}=B;
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,group,render}=L,{dk,md,lt,bk,skin}=F;
const cx=(t)=>a=>({...dk(a),t});
const R={};
R.quaderno=()=>{
 flat('0,0 1600,0 1600,900 0,900',{t:.74,o:0,h:{a:88,gap:30,w:26,t:.2}});wash('0,640 1600,630 1600,900 0,900',.55,-2,26);
 smudge(1010,620,640,330,.75,{rub:true});smudge(1010,730,420,130,.9,{rub:true});
 // tronchi, i lontani piu' chiari
 for(const [x,w,t] of [[250,16,.72],[430,13,.7],[720,14,.62],[905,12,.6],[1180,13,.6],[1330,15,.66]])limb([[x,650,w],[x+6,300,w*.8],[x+2,-20,w*.6]],{t,o:0});
 // uomini nel buio
 for(const [x,y,s,o,f] of [[250,668,1.42,{cloth:cx(.8)},0],[366,660,1.34,{cloth:cx(.76),beard:'dark'},0],[1290,664,1.4,{cloth:cx(.8),beard:'dark'},1],[1420,672,1.5,{cloth:cx(.82)},1]]){smudge(x,y-120*s,70*s,120*s,.4,{rub:true});at(x,y,s,()=>{uomo({legs:cx(.7),socks:false,...o},cappellaccio);line([[-13,-60],[-18,-196]],5)},{flip:!!f})}
 for(const [x,w,b] of [[70,46,30],[1530,54,-30]])limb([[x,920,w*1.2],[x+b*.2,560,w],[x+b,-20,w*.8]],{t:.93,o:0,h:{a:88,gap:20,w:6,t:.6}});
 limb('70,300,18 170,210,12 260,60,7',bk);limb('1540,260,18 1430,170,12 1350,30,6',bk);
 smudge(640,806,330,34,.85);
 group(5,()=>{// ceppo
  smudge(560,640,330,260,.35,{rub:true});flat('478,652 652,652 668,800 462,800',{t:.36,o:6,h:[{a:88,gap:17,w:7,t:.45},{a:88,gap:14,w:20,t:.4,r:[0,.4]}]});ell(565,652,88,17,{t:.2,o:5});ell(565,652,50,9,{o:3,ot:.6});
  at(566,634,3.42,()=>seduto({cloth:cx(.58),legs:a=>({...md(a),t:.24}),tails:1,look:13,arm:'6,-50,6.6 13,-26,5.8 30,-25,4.2',arm2:'8,-50,5.5 26,-26,5 46,-19,4',
   testa:testaBorjes,
   mid(){bottoni2();flat('27,-10 55,-24 58,-22 30,-7',{t:.8,o:3});flat('26,-12 32,-25 59,-37 55,-23',{t:0,o:3.6});for(const k of [0,1,2])line([[33-k*1.6,-21+k*3],[43-k,-26+k*3.2],[53-k*.6,-30+k*3]],1.6,.6,.7)},
   dopo(){line('33,-22 42,-35',5);
    // suola che si apre
    cut('36,44.4 46,44.6',3.4,1);cut('51,44.4 60,44.6',3,.9)}}))});
 fuoco(1010,770,1.3);smudge(1010,800,220,26,.5);
 for(let i=0;i<14;i++){const x=950+rnd()*130,y=600-rnd()*230;ell(x,y,2.6,2.6,{t:0,o:0})}
 lines(Array.from({length:26},()=>{const x=180+rnd()*1240,y=815+rnd()*50;return `${x|0},${y|0} ${(x+12)|0},${(y-6)|0} ${(x+24)|0},${(y+2)|0}`}),4,.85,.6);
 return ['Il generale scrive','Di notte, in un bosco, un ufficiale dalla barba a punta siede dritto su un ceppo vicino a un fuoco e scrive su un quaderno; uomini armati lo guardano da lontano.']};
const bottoni2=()=>{for(let i=0;i<5;i++){ell(11.5+i*.1,-50+i*8.4,1,1,{t:0,o:0});ell(6.5+i*.1,-50+i*8.4,1,1,{t:0,o:0})}};
R.fila=()=>{
 wash('40,50 1560,50 1560,330 40,340',.12,-3,36);smudge(1220,190,420,120,.7,{rub:true});smudge(260,110,320,70,.35);
 for(let i=0;i<17;i++){const x=40+i*96+rnd()*40;albero(x,500+rnd()*16,300+rnd()*110,8+rnd()*4,{t:.42,rami:2,fini:0})}
 smudge(800,470,900,110,.9,{rub:true});wash('0,520 1600,515 1600,900 0,900',.2,-2,30);
 // la fila storta: 20 uomini, in due riprese
 const J=[cx(.7),md,cx(.55),lt,cx(.8),md],n=20;
 const u=[];for(let i=0;i<n;i++){const k=i/(n-1);u.push({x:120+k*1370+(rnd()-.5)*26,y:640+Math.sin(k*7)*20+(rnd()-.5)*30-k*34,s:1.62-k*.24+(rnd()-.5)*.08,i})}
 u.filter(q=>Math.abs(q.x-985)>62&&Math.abs(q.x-560)>50).sort((a,b)=>a.y-b.y).forEach(({x,y,s,i})=>{const g=i%5===2,scalzo=i%4===1;smudge(x,y,40*s,7*s,.6);group(3,()=>at(x,y,s,()=>{
  fronte({hat:g?'cap':i%7===4?0:'wide',beard:i%3===0,cloth:g?cx(.78):J[i%6],legs:i%2?md:lt,open:!g,giubba:g,scalzo,look:(rnd()-.5)*12,hs:1.04,rado:1});
  if(i%3!==1){const f=i%2?1:-1;schioppo(f*29,-4,f*(31+(rnd()-.5)*12),i%4===3?-120:-158)}else if(i%6===1){line([[30,0],[33,-176]],5);seg(33,-176,33,-196,3)}}))});
 smudge(420,690,520,44,.7,{rub:true});smudge(1300,650,420,38,.7,{rub:true});
 // Celestino, un passo avanti
 smudge(985,640,130,250,.95,{rub:true});smudge(560,600,190,260,.8,{rub:true});smudge(980,826,100,14,.75);group(6,()=>at(980,826,2.5,()=>{fronte({cloth:cx(.68),legs:lt,open:0,giubba:1,giovane:1,arms:'tromba',w:.86,hs:1.02});
  at(32,-106,.56,()=>tromba({cordone:1}),{rot:-16});limb('-17,-137,6 -23,-112,5.4 -23,-89,4.4',cx(.68)(75));ell(-23,-83,3.8,4.6,skin);
  L.under('17,-137,6 27,-114,5.6 14,-101,4.4',cx(.62)(60));ell(11,-101,4.2,4.2,skin)}));
 // Borjes di spalle
 smudge(560,850,150,18,.8);group(7,()=>at(560,848,3.1,borjesDietro));
 return ['La fila','All’alba, in una radura, uomini vestiti da contadini e da soldati stanno in una fila storta; davanti a loro un ragazzo con la tromba e un ufficiale con le mani dietro la schiena.']};
R.trivigno=()=>{
 flat('0,0 1600,0 1600,900 0,900',{t:.2,o:0});wash('40,30 1560,30 1560,420 40,430',.24,-8,40);
 // fumo dietro i tetti
 for(const [x,y,a,b,k] of [[560,150,190,120,.75],[690,60,230,90,.6],[480,250,130,110,.7],[1040,190,150,110,.6],[1150,80,220,90,.5]])smudge(x,y,a,b,k);
 for(const [x,y,a,b] of [[610,190,90,46],[1070,120,100,40]])smudge(x,y,a,b,.55,{rub:true});
 // strada in salita
 flat('-20,920 1620,920 930,470 760,470',{t:.1,o:0,h:{a:2,gap:26,w:18,t:.14}});
 for(let i=0;i<10;i++){const k=Math.pow((i+.6)/10,1.55),y=482+k*410,a=760-(y-470)*1.72,b=930+(y-470)*1.52,h=5+25*k,w=(j)=>Math.sin(j*1.3+i*2)*4*k;
  const p=[],q=[];for(let j=0;j<=9;j++){const x=a+(b-a)*j/9;p.push([x,y+w(j)]);q.push([x,y+h+w(j+.4)])}flat([...p,...q.reverse()],{t:.42,o:0,h:{a:88,gap:26,w:9,t:.35}});line(p,2.5+4*k,.85,.8);
  for(let j=0;j<7;j++)if(rnd()<.6){const x=a+(b-a)*(j+rnd())/7;line([[x,y+h+4*k],[x-(x-845)*-.03,y+h+24*k]],2+2*k,.6,.5)}}
 // case in fondo
 for(const a of [[742,474,44,74,1],[902,474,44,84,-1]])B.casa(a[0],a[1],a[2],a[3],{lean:a[4],dark:.3,door:0});
 // facciate: s=-1 sinistra, 1 destra; u da 0 (vicino) a 1 (lontano)
 const P=(s,u,h)=>{const n=s<0?[-120,960]:[1720,960],f=s<0?[762,474]:[926,474],x=n[0]+(f[0]-n[0])*u,y=n[1]+(f[1]-n[1])*u,H=860*(1-u)+120*u;return [x,y-h*H]};
 const quad=(s,a,b,h0,h1,o)=>flat([P(s,a,h0),P(s,b,h0),P(s,b,h1),P(s,a,h1)],o);
 for(const s of [-1,1]){const T=s<0?.5:.22;
  for(const [a,b,h] of [[.8,1,1],[.56,.8,1.08],[.3,.56,.92],[-.02,.3,1.02]]){quad(s,a,b,0,h,{t:T+(a>.5?.05:0),o:6,h:{a:86,gap:26,w:24,t:.14}});
   for(let r=0;r<9;r++)for(let c=0;c<5;c++)if(rnd()<.42){const g0=a+(b-a)*(c+rnd()*.5)/5,g1=Math.min(b,g0+(b-a)*.13),q=.06+r*.105;line([P(s,g0,q),P(s,g1,q),P(s,g1,q+.05)],3,s<0?.85:.6,.5)}
   const e=[P(s,a-.01,h-.02),P(s,b+.01,h-.02),P(s,b+.01,h+.07),P(s,a-.01,h+.07)];flat(e,{t:.8,o:4})}}
 const apertura=(s,a,b,h)=>quad(s,a,b,0,h,{t:.95,o:7});
 // sinistra: porta sfondata col battente che pende
 apertura(-1,.38,.485,.47);flat([P(-1,.375,.45),P(-1,.35,.40),P(-1,.36,-.05),P(-1,.39,.01)],{t:.38,o:5,h:{a:88,gap:12,w:4,t:.6}});
 quad(-1,.12,.2,.52,.74,bk);quad(-1,.4,.46,.62,.8,bk);quad(-1,.62,.67,.56,.76,bk);quad(-1,.72,.77,0,.42,bk);quad(-1,.88,.92,0,.42,bk);
 // destra: porta sfondata, tavole rotte
 apertura(1,.36,.48,.48);quad(1,.13,.2,.55,.76,bk);quad(1,.39,.45,.63,.8,bk);quad(1,.6,.66,0,.42,bk);quad(1,.7,.75,.56,.74,bk);quad(1,.86,.9,0,.4,bk);
 {const a=P(1,.475,.44),b=P(1,.47,0);limb([[a[0]-4,a[1],7],[a[0]-34,a[1]+90,7],[b[0]-26,b[1]-60,6]],{t:.5,o:4});flat([[a[0]-6,a[1]+20],[a[0]-44,a[1]+36],[a[0]-52,a[1]+120],[a[0]-30,a[1]+100],[a[0]-34,a[1]+160],[a[0]-6,a[1]+140]],{t:.42,o:5,h:{a:88,gap:11,w:4,t:.6}})}
 // sedia rovesciata sui gradini
 for(const z of [[-40,30,130,52],[30,64,190,40],[-110,90,20,104]]){const [x,y]=P(-1,.4,0);limb([[x+z[0]+40,y+z[1],8],[x+z[2]+40,y+z[3],7]],{t:.45,o:4.5})}
 smudge(1150,806,130,18,.7);group(5,()=>at(1150,790,1.25,()=>{const c={t:.55,o:5};
  limb('-70,-4,6 60,8,6',c);limb('-52,-52,6 72,-38,6',c);for(const k of [-58,-34])seg(k,-6,k+18,-52,8);
  flat('10,4 62,8 74,-40 24,-46',{t:.28,o:5,h:{a:10,gap:8,w:3,t:.5}});limb('60,6,6 92,-46,5',c);limb('72,-40,6 106,-88,5',c);limb('14,4,5 44,-54,4.5',c);limb('26,-46,5 58,-98,4.5',c);seg(78,-24,92,-68,6)}));
 // panno per terra
 group(4,()=>shape('560,800! 590,770 640,782 680,764 742,784 790,778 806,806! 760,820 716,812 668,832 610,818',{t:.03,o:5,h:{a:30,gap:18,w:6,t:.3}}));lines(['600,796 650,792 690,802','700,782 730,796 770,796'],3,.6,.6);
 // uomo armato in fondo, di spalle
 smudge(846,420,70,90,.9,{rub:true});smudge(846,536,40,7,.7);group(3,()=>at(846,534,.95,()=>{F.backMan({cloth:cx(.8),legs:cx(.6)});at(0,-146,1,cappellaccioB);line([[-24,-84],[24,-196]],7)}));
 return ['Trivigno','Una strada in salita di un paese, verso sera: porte sfondate, una sedia rovesciata sui gradini, fumo dietro i tetti; in fondo un uomo armato, di spalle.']};
R.acinello=()=>{
 wash('40,50 1560,50 1560,420 40,430',.16,-6,38);smudge(300,130,380,80,.4);
 shape('-20,470! 260,420 560,440 860,400 1180,360 1420,380 1620,410! 1620,760! -20,760!',{t:.24,o:4,ot:.6,h:{a:-10,gap:22,w:18,t:.16}});
 // nemici lontani: sagome e fucileria
 for(let i=0;i<11;i++){const x=1010+i*46+rnd()*24,y=388+Math.abs(i-7)*1.6+rnd()*7;at(x,y,.5,()=>{shape('-14,-140 14,-140 16,-80 0,-76 -16,-80',{t:.72,o:0});for(const s of [-7,7])seg(s,-80,s*1.5,0,5,.72);ell(0,-154,11,12,{t:.72,o:0});flat('-12,-158 -11,-178 11,-178 14,-156',{t:.85,o:0});if(i%2)line('-6,-120 -80,-126',3.5,.85)})}
 for(const [x,y,a,b,k] of [[1000,350,150,46,.95],[1180,330,190,50,.9],[1400,345,150,44,.9],[860,320,130,60,.95],[1290,290,120,46,.95]]){smudge(x+20,y+30,a*.9,b*.7,.6);smudge(x,y,a,b,k,{rub:true})}
 shape('-20,700! 260,610 560,560 800,548 1080,580 1380,650 1620,690! 1620,920! -20,920!',{t:.15,o:5,ot:.75,h:{a:-8,gap:28,w:24,t:.16}});
 lines(Array.from({length:60},()=>{const x=80+rnd()*1440,y=660+rnd()*190;return `${x|0},${y|0} ${(x+7)|0},${(y-16-rnd()*16)|0}`}),4,.8,.6);
 // uomini in corsa, dietro
 for(const [x,y,s,o] of [[330,690,1.55,{cloth:md,beard:'dark'}],[1010,672,1.45,{cloth:cx(.76)}],[1230,694,1.5,{cloth:md,legs:cx(.6),beard:'dark'}]]){smudge(x,y+2,62*s,8*s,.6);group(4,()=>at(x,y,s,()=>corre(o)))}
 smudge(560,560,260,90,.75,{rub:true});smudge(180,520,220,80,.7,{rub:true});
 // Borjes in piedi
 smudge(690,792,130,16,.8);group(7,()=>at(690,790,2.75,()=>{borjes({walk:3,arm:'0,-134,7 -8,-112,6 2,-95,4.6'});bottoni();ell(66,-139,4.2,4,skin);L.under('3,-133,7 32,-136,6 61,-138,4.6',cx(.5)(5));
  limb('67,-140,2.4 76,-141,1.5',skin);flat('-13,-103 12,-103 12,-97 -13,-97',bk);line('-10,-96 -26,-60 -44,-30',6);}));
 for(const [x,y,s,o] of [[330,852,2.25,{cloth:cx(.72)}],[1130,846,2.2,{cloth:cx(.62),beard:'dark'}]]){smudge(x,y+2,66*s,8*s,.75);group(6,()=>at(x,y,s,()=>corre(o)))}
 smudge(1450,600,190,70,.6,{rub:true});
 return ['Acinello','Una collina con il fumo degli spari; un ufficiale in piedi allo scoperto indica un punto con il braccio teso, uomini curvi gli passano accanto di corsa.']};
R.stigliano=()=>{
 flat('0,0 1600,0 1600,900 0,900',{t:.66,o:0,h:[{a:86,gap:28,w:28,t:.2},{a:4,gap:80,w:8,t:.25}]});wash('0,770 1600,770 1600,900 0,900',.5,2,24);line('0,770 1600,768',6);
 smudge(800,440,680,430,.95,{rub:true});smudge(800,410,330,250,.8,{rub:true});
 // imposta chiusa e chiodo
 flat('742,90 906,90 906,250 742,250',{t:.6,o:7,h:{a:88,gap:20,w:7,t:.5}});seg(824,92,824,250,7);
 // ombre dei due sul muro
 smudge(300,300,170,260,.5);smudge(1310,290,180,270,.55);
 smudge(800,846,520,30,.85);
 const S=3.55;
 // Borjes a sinistra
 group(6,()=>at(420,676,S,()=>{for(const x of [-13,13])seg(x,10,x*1.25,46,15);flat('-20,6 20,6 20,12 -20,12',dk(5));flat('-19,6 -14,6 -17,-52 -21,-52',dk(85));
  seduto({cloth:cx(.68),legs:md,tails:1,look:4,arm:'6,-50,6.6 22,-30,5.8 40,-44,4.2',arm2:'8,-48,5.6 24,-30,5 44,-28,4',testa:testaBorjes,mid(){bottoni2()},dopo(){line('44,-43 52,-55',3.6);shape('48,-49! 50,-62 62,-76! 62,-62 53,-49',{t:0,o:3})}})}));
 // Carmine a destra
 group(6,()=>at(1216,676,S*1.04,()=>{for(const x of [-14,14])seg(x,10,x*1.25,43,15);flat('-22,6 22,6 22,12 -22,12',dk(5));
  seduto({w:1.24,hs:1.06,cloth:cx(.56),legs:cx(.42),stivali:1,look:4,arm:'6,-50,8 9,-26,7 21,-20,5',testa:()=>{F.headP({});barbaCrocco()},
   mid(){shape('6,-59! 13,-56 16,-40 14,-10 9,-6! 8,-30',{t:.06,o:3});
    // cappello sul ginocchio
    },dopo(){smudge(37,-14,34,22,.5,{rub:true});at(36,-10,1.05,()=>{shape('-10,-2! -9,-13 -4,-18 0,-16 5,-18 9,-13 10,-2!',{t:.84,o:3});shape('-22,-1 -10,-5 0,-3 10,-5 22,-1 10,3 0,4 -10,3',bk)},{rot:4});ell(25,-19,4.6,4,skin)}})},{flip:true}));
 // tavolo
 group(5,()=>{for(const [x,k] of [[610,-6],[990,6]])limb([[x,590,14],[x+k,838,11]],{t:.78,o:5});flat('556,556 1040,556 1062,592 534,592',{t:.3,o:6,h:{a:1,gap:9,w:4,t:.4}});flat('534,592 1062,592 1060,614 536,614',{t:.72,o:5})});
 // quaderno aperto
 group(3,()=>{shape('572,576! 590,556 630,554 652,564! 652,578! 620,572 596,574',{t:0,o:4});shape('652,564! 676,552 712,554 728,574! 700,572 674,572 652,578!',{t:0,o:4});lines(['592,564 612,560 634,564','590,570 612,566 636,570','668,562 690,558 708,562','670,569 692,565 714,568'],2.6,.7,.8)});
 // candela
 smudge(800,470,120,150,.9,{rub:true});ell(800,572,36,9,{t:.5,o:4});flat('787,570 787,486 813,486 813,570',{t:.02,o:5});line('800,486 800,474',4);shape('800,430! 786,458 789,474 800,478 811,474 814,458',{t:0,o:4,ot:.7});
 lines(['760,440 738,430','840,440 862,430','800,410 800,388','772,416 756,398','828,416 844,398'],4,.35,.5);
 // due mele
 for(const x of [874,932]){smudge(x,588,30,6,.6);shape([[x,550],[x+15,546],[x+24,558],[x+22,574],[x+10,587],[x,585],[x-10,587],[x-22,574],[x-24,558],[x-15,546]],{t:.16,o:5,h:{a:70,gap:9,w:12,t:.45,r:[.62,1]}});line([[x-7,551],[x,555],[x+7,551]],3);line([[x,553],[x+6,534]],4.5);cut([[x-14,560],[x-12,570]],5,.9)}
 return ['Stigliano, di notte','Una stanza di notte, con una candela: due uomini ai lati di un tavolo, uno con la penna in mano e il quaderno aperto; tra loro due mele.']};
R.potenza=()=>{
 flat('0,0 1600,0 1600,900 0,900',{t:.58,o:0,h:{a:-4,gap:34,w:34,t:.18}});smudge(1080,330,560,130,.75,{rub:true});smudge(300,90,600,160,.5);smudge(1400,80,400,140,.45);
 // altura con la citta'
 shape('420,560! 640,500 860,420 960,396 1240,392 1340,424 1500,500 1640,540! 1640,680! 420,680!',{t:.74,o:0,h:{a:12,gap:22,w:16,t:.3}});
 let x=930;while(x<1260){const w=20+rnd()*20,h=14+rnd()*20;flat([[x,404],[x,404-h],[x+w/2,396-h],[x+w,404-h],[x+w,404]],{t:.84,o:0});x+=w*.86}
 for(let i=0;i<15;i++){const a=942+i*21+rnd()*9,b=394+rnd()*30;smudge(a,b,17,15,.85,{rub:true});ell(a,b,3.6,4,{t:0,o:0})}
 for(const [a,b] of [[890,448],[1330,446]]){smudge(a,b,13,12,.8,{rub:true});ell(a,b,3,3,{t:0,o:0})}
 shape('-20,560! 300,560 700,610 1100,600 1620,570! 1620,740! -20,740!',{t:.66,o:0,h:{a:3,gap:22,w:14,t:.3}});
 shape('-20,640! 260,640 560,680 900,700 1240,690 1620,640! 1620,920! -20,920!',{t:.52,o:3,h:{a:-3,gap:26,w:16,t:.25}});smudge(1000,780,560,70,.45,{rub:true});
 // viti spoglie sui paletti
 const vite=(x,y,s,d=1)=>at(x,y,s,()=>{seg(0,4,2,-128,9*Math.min(1.3,s),.95,1);limb(`${d*-14},4,6 ${d*-10},-26,5 ${d*4},-46,4 ${d*-2},-78,3.6 ${d*10},-96,3`,bk);
  lines([`${d*10},-96 ${d*34},-112 ${d*58},-104 ${d*76},-116`,`${d*2},-84 ${d*-26},-104 ${d*-50},-98`,`${d*34},-112 ${d*40},-130`,`${d*-26},-104 ${d*-34},-122`,`${d*4},-50 ${d*26},-62 ${d*36},-56`],5*Math.min(1.2,s),.95,.95)});
 for(const [a,b,s,d] of [[720,700,.66,1],[860,712,.68,-1],[1010,712,.66,1],[1160,706,.7,-1],[1320,694,.68,1],[1470,680,.7,-1],[210,664,.7,1],[90,660,.7,-1]])vite(a,b,s,d);
 for(const [a,b,s,d] of [[900,824,1.35,1],[1150,838,1.4,-1],[1420,826,1.45,1],[130,836,1.5,1]])vite(a,b,s,d);
 // l'uomo accovacciato, da dietro
 smudge(480,470,300,250,.6,{rub:true});smudge(480,850,230,24,.8);
 group(5,()=>at(480,846,3.5,()=>{
  for(const s of [-1,1]){limb(`${s*16},-20,13 ${s*37},-36,10 ${s*30},-8,7`,cx(.7)(70));shape(`${s*8},-9! ${s*22},-10! ${s*24},0 ${s*20},3 ${s*8},3`,bk)}
  shape('-9,-82! -22,-77 -30,-62 -32,-38 -30,-12! 0,-4 30,-12! 32,-38 30,-62 22,-77 9,-82!',{t:.7,o:4,h:[{a:84,gap:14,w:6,t:.4},{a:78,gap:12,w:12,t:.55,r:[0,.5]}]});lines(['-14,-70 -20,-22','4,-74 3,-18','18,-66 22,-24'],3,.95,.7);
  at(0,-81,1.06,()=>{F.headB({});cappellaccioB()});cut('10,-79 22,-75 29,-62 31,-44',3,.6)}));
 return ['I lumi di Potenza','Da una collina buia, tra le viti spoglie, un uomo accovacciato guarda i lumi di una città lontana.']};
R.monticchio=()=>{
 wash('40,40 1560,40 1560,520 40,530',.17,-3,38);smudge(800,460,860,110,.55,{rub:true});
 for(let i=0;i<13;i++)albero(50+i*124+rnd()*50,520+rnd()*20,400+rnd()*90,11+rnd()*5,{t:.4,rami:2,fini:0});
 wash('0,540 1600,530 1600,900 0,900',.2,-2,30);
 // Borjes sotto un albero, in fondo
 albero(1330,590,560,30,{t:.86,lean:20,rami:4});smudge(1432,606,60,9,.6);smudge(1432,500,60,110,.6,{rub:true});group(4,()=>at(1432,606,1.34,()=>borjes({arm:'0,-134,7 -4,-110,6 5,-92,4.6'}),{flip:true}));
 // la riga dei ragazzi
 const n=9;for(let i=n-1;i>=0;i--){const x=(i?348:300)+i*92+(rnd()-.5)*14,y=690-i*9+(rnd()-.5)*8,s=1.98-i*.07;smudge(x,y,40*s,7*s,.6);group(4,()=>at(x,y,s,()=>{
  fronte({hat:i===0||i%3===1?0:'cap',giubba:1,open:0,giovane:i%2===0,cloth:cx([.68,.74,.6,.78][i%4]),legs:i%3?md:lt,arms:i?'down':'tromba',w:.92,look:[0,5,-4,8,3][i%5],rado:i>0});
  if(i===0){at(33,-105,.56,()=>tromba({cordone:1}),{rot:-14});limb('-18,-137,6 -24,-112,5.4 -24,-89,4.4',cx(.68)(75));ell(-24,-83,3.8,4.6,skin);L.under('18,-137,6 27,-114,5.6 14,-101,4.4',cx(.62)(60));ell(11,-101,4.2,4.2,skin)}
  else if(i>3)schioppo(29,-3,32,-150)}))}
 // mucchio dei fucili
 smudge(250,836,250,24,.8);group(5,()=>{for(const [a,b,c,d] of [[70,836,420,800],[90,812,430,836],[60,822,400,784],[110,842,450,818],[96,800,410,826],[130,826,380,770]]){const p=k=>[a+(c-a)*k,b+(d-b)*k];limb([[...p(0),11],[...p(.16),10],[...p(.3),6]],{t:.5,o:4,h:{a:0,gap:7,w:3,t:.5}});line([p(.24),p(1)],10,.92,1);cut([p(.4),p(.9)],2.5,.5)}});
 // uno esce dalla riga e consegna; l'uomo col cappellaccio prende
 smudge(1010,800,90,12,.7);smudge(1160,804,90,12,.7);
 group(6,()=>at(1010,798,2.25,()=>uomo({cloth:cx(.62),legs:lt,socks:false,look:10,arm:'0,-134,7 6,-112,6 28,-108,4.4'},()=>shape('-10.5,-15! -11,-25 -5,-30 5,-29 9.5,-20!',md(30)))));
 group(6,()=>at(1160,802,2.35,()=>uomo({cloth:cx(.76),legs:md,look:6,arm:'0,-134,7 6,-118,6 26,-122,4.6'},cappellaccio),{flip:true}));
 group(4,()=>at(1086,800,2.3,()=>{schioppo(3,-52,-1,-196)}));at(1086,800,2.3,()=>{ell(-2,-107,4.2,4.4,skin);ell(3,-122,4.2,4.4,skin)});
 // un altro, di spalle, col fucile gia' in spalla
 smudge(640,828,96,13,.75);group(6,()=>at(640,826,2.4,()=>{F.backMan({cloth:md,legs:cx(.62),arms:'down',walk:4});at(0,-146,1,cappellaccioB);line('-20,-140 18,-96',6);schioppo(24,-92,14,-206);ell(26,-98,4.4,4.6,skin);limb('20,-137,6.4 30,-116,5.8 28,-101,4.8',md(60))}));
 // uno torna al mucchio con una bracciata di fucili
 smudge(180,800,90,12,.7);group(6,()=>at(150,792,2.3,()=>{uomo({cloth:cx(.72),legs:md,beard:'dark',walk:7,look:14,arm:'0,-134,7 -2,-110,6 22,-102,4.6'},cappellaccio);schioppo(-20,-92,86,-128);schioppo(-18,-100,84,-114);schioppo(-22,-106,82,-138);ell(25,-101,4.6,4.4,skin);L.under('0,-134,7 -2,-112,6 20,-101,4.6',cx(.66)(60))}));
 return ['I fucili','Nel bosco, in inverno, una fila di giovani soldati consegna i fucili a uomini col cappellaccio; in fondo un ufficiale guarda da sotto un albero.']};
R.partenza=()=>{
 wash('40,40 1560,40 1560,420 40,430',.13,-4,38);smudge(300,130,380,80,.35);smudge(1000,250,420,130,.6,{rub:true});
 shape('-20,430! 300,370 560,310 740,282 900,290 1080,320 1320,340 1620,340! 1620,920! -20,920!',{t:.2,o:3,ot:.5,h:{a:-8,gap:28,w:24,t:.14}});
 for(let i=0;i<15;i++){const x=40+i*108+rnd()*40;if(Math.abs(x-752)>70)albero(x,400-Math.max(0,90-Math.abs(x-760)*.16)+rnd()*20,230+rnd()*70,7+rnd()*3,{t:.45,rami:2,fini:0})}
 
 // sentiero in salita, a esse
 const q=[[752,318,.27,1],[766,350,.33,-1],[812,384,.4,1],[884,420,.49,1],[972,462,.6,1],[1040,518,.74,1],[1030,588,.92,-1],[916,660,1.12,-1],[748,736,1.36,-1],[540,812,1.64,-1]];
 {const a=[],b=[];q.slice().reverse().concat([[752,296,.2]]).forEach(([x,y,s],i)=>{const w=66*s+8;a.push([x-w,y+6*s]);b.unshift([x+w,y+8*s])});const p=[[150,930],...a,...b,[760,930]];p[0].c=p[p.length-1].c=true;shape(p,{t:.08,o:0});lines([p.slice(0,8),p.slice(-8)],7,.75,.5)}
 // brina
 for(let i=0;i<110;i++){const x=60+rnd()*1480,y=470+rnd()*390,h=5+(y-460)*.03;for(const d of [-1,0,1])cut([[x+d*2,y],[x+d*h*.7,y-h*(1.3-Math.abs(d)*.4)]],2.4,.85)}
 q.forEach(([x,y,s,d],i)=>{smudge(x,y,46*s,8*s,.65);group(4,()=>at(x,y,s,()=>cavaliere({rado:s<.7,t:[.3,.5,.12,.4,.5,.2,.45,.06,.42,.16][i],d,passo:i%2?1:-1,cappello:i===0||i===7?'kepi':'wide',manto:i===7?.66:[.8,.7,.84,.74][i%4],fucile:i!==0&&i!==7&&i%3!==2})))});
 // alberi vicini
 albero(1440,790,720,34,{lean:-50,rami:5});albero(120,730,660,28,{lean:36,rami:4});
 // ceneri spente
 smudge(1130,806,210,40,.75);group(5,()=>{for(let i=0;i<11;i++){const a=i/11*6.283,x=1130+Math.cos(a)*158,y=800+Math.sin(a)*34;shape([[x-26,y+6],[x-20,y-13],[x+4,y-18],[x+24,y-8],[x+26,y+8],[x,y+14]],{t:.22,o:5,h:{a:70,gap:10,w:9,t:.4,r:[.5,1]}})}
  at(0,-24,1,()=>{shape('1010,824 1050,806 1120,800 1190,804 1246,822 1200,842 1120,848 1050,842',{t:.4,o:0,h:{a:6,gap:9,w:6,t:.4}});smudge(1130,820,90,17,.85,{rub:true});limb('1040,832,9 1110,816,8',bk);limb('1150,838,8 1226,814,9',bk);limb('1100,806,6 1160,816,6',bk)})});
 return ['Con pochi','Pochi uomini a cavallo, di spalle, salgono per un sentiero tra alberi spogli; in primo piano, a terra, le ceneri di un fuoco.']};
module.exports=R;
if(require.main===module){const who=process.argv.slice(2),k=Object.keys(R);for(const n of who.length?who:k){L.reset(311+k.indexOf(n)*41);const [t,d]=R[n]();render('c6_'+n,t,d,{dir:path.join(__dirname,'../../img/vignette')})}}
