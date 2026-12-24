// Capitolo 4, vignette, seconda parte: municipio, bosco, volta, cerchio. Aggiunge le voci a R (vedi c4_vignette.js).
const {R,panno,palazzo,busto}=require('./c4_vignette'),C=require('./c4_base');
const {L,F,wash,box,bk,dk,md,lt,skin,horse,shoes,terra,gun,cappellaccio,cappellaccioB,testaCrocco,barba30,fronte,albero,fuoco,uomo,cappelloPosato,zappa,scure,coccarda,gradino,scritto}=C;
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,soft,group}=L;
R.municipio=()=>{
 // facciata
 flat(box(0,0,1600,520),{t:.2,o:0,h:[{a:88,gap:28,w:28,t:.12},{a:2,gap:58,w:5,t:.3}]});smudge(120,200,320,400,.45);smudge(1500,200,320,400,.45);
 flat(box(0,250,1600,20),{t:.45,o:4});
 // portone
 shape('672,520! 672,360 700,318 800,296 900,318 928,360 928,520!',{t:.36,o:7});shape('702,520! 702,372 726,340 800,322 874,340 898,372 898,520!',{t:.86,o:6});seg(800,324,800,520,5,.3,.7);for(const x of [730,828])for(const y of [380,452])flat(box(x,y,44,54),{t:.92,o:3,ot:.4});
 for(const x of [330,1090]){flat(box(x,350,130,110),{t:.6,o:6});lines([[[x+65,350],[x+65,460]],[[x+32,350],[x+32,460]],[[x+98,350],[x+98,460]],[[x,405],[x+130,405]]],5,.95)}
 // finestre del primo piano; in quella di mezzo la sagoma
 for(const x of [310,1070]){flat(box(x,50,150,176),{t:.62,o:7});seg(x+75,50,x+75,226,6,.1,.8);seg(x,130,x+150,130,5,.1,.8)}
 flat(box(712,34,176,196),{t:.3,o:9});soft(()=>{shape('752,226! 756,164 780,144 800,142 822,144 846,164 850,226!',{t:.72,o:0});ell(801,108,20,26,{t:.72,o:0});flat(box(791,124,20,30),{t:.72,o:0})});seg(800,34,800,228,5,.05,.6);seg(712,130,888,130,5,.05,.6);lines(['726,120 760,60','740,206 776,150','840,122 872,66'],6,0,.35);flat(box(696,228,208,16),{t:.5,o:4});
 wash('0,522 1600,522 1600,900 0,900',.16,-1,28);for(const [x,r] of [[150,9],[196,5],[240,-3],[1372,-6],[1414,2],[1462,-9],[1506,-5]])at(x,556,1.5,()=>zappa(118),{rot:r});
 // gradini
 const G=[[520,250],[588,205],[660,160],[738,110],[822,55]];
 G.forEach(([y,x],i)=>{const n=G[i+1]||[912,0];flat([[x,y],[1600-x,y],[1600-x+22,y+26],[x-22,y+26]],{t:.06,o:4});flat([[x-22,y+26],[1622-x,y+26],[1622-x,n[0]],[x-22,n[0]]],{t:.34,o:4,h:{a:1,gap:14,w:9,t:.2}})});wash('0,880 1600,880 1600,900 0,900',.3,0,14);
 // guardie nazionali vestite da civili
 group(5,()=>at(596,546,1.62,()=>{F.sideMan({hat:'top',beard:'mous',socks:false,tails:1,legs:lt,cloth:panno(.7),arm:'0,-134,7 4,-112,6 13,-106,4.6'});line([[16,-2],[16,-152]],7,.95,1);line([[16,-2],[16,-34]],12,.95,1);ell(15,-104,4.4,4.6,skin);flat('-13,-101 13,-101 13,-95 -13,-95',{t:.1,o:2.5})}));
 group(5,()=>at(1006,546,1.6,()=>{F.sideMan({hat:'cap',beard:'none',socks:false,legs:md,cloth:lt,look:16,arm:'0,-134,7 4,-112,6 13,-106,4.6'});line([[16,-2],[16,-152]],7,.95,1);line([[16,-2],[16,-34]],12,.95,1);ell(15,-104,4.4,4.6,skin);flat('-13,-101 13,-101 13,-95 -13,-95',{t:.1,o:2.5})},{flip:true}));
 // contadini
 const file=[[600,1.18,[400,482,700,776,860,1120,1204]],[676,1.32,[290,384,470,590,676,770,866,950,1046,1150,1240]].map((q,i)=>i===2?q.filter((_,k)=>k%6!==3):q),[756,1.46,[230,330,446,560,662,772,884,1000,1100,1214,1330]]],H=['wide','cone','cap','wide','cone'];
 let k=0;file.forEach(([y,s,X])=>X.forEach((x,j)=>{const i=k++;const X0=x+(rnd()-.5)*14;smudge(X0,y+46*s,30*s,5*s,.5);
  if(i%3===0)at(X0+31*s,y+46*s,s,()=>zappa(108),{rot:-9+rnd()*8});
  group(3,()=>at(X0,y,s*(.95+rnd()*.1),()=>gradino({hat:H[(i*3+j)%5],beard:['none','full','mous','none','white','full','none'][i%7],cloth:[lt,dk,md,panno(.52),lt,panno(.7)][(i*5)%6],legs:[md,dk,panno(.5)][i%3],w:.95+rnd()*.12,look:[-7,0,6,0,-3][i%5],mani:i%4===1?'giunte':'ginocchia',scalzo:i%6===4})))}));
  return ['I gradini del municipio','Una trentina di contadini seduti sui gradini di un municipio, le zappe accanto; alla finestra del primo piano la sagoma di un signore.']};
R.bosco=()=>{
 wash('40,50 1560,50 1560,420 40,430',.2,-3,36);smudge(400,130,460,90,.4);smudge(1300,280,360,90,.65,{rub:true});
 // valle con la strada bianca e le prime case
 shape('900,430! 1080,360 1240,336 1420,352 1620,320! 1620,520! 900,520!',{t:.3,o:4,ot:.6,h:{a:12,gap:18,w:14,t:.18}});
 flat('860,440 1620,420 1620,600 860,610',{t:.06,o:0});
 shape('1000,612! 1090,560 1180,534 1300,510 1370,478 1436,452! 1452,456! 1404,492 1330,526 1230,556 1150,590 1110,616!',{t:0,o:0});lines(['1000,612 1090,560 1180,534 1300,510 1370,478 1436,452','1110,616 1150,590 1230,556 1330,526 1404,492 1452,456'],5,.8,.8);
 group(3,()=>{for(const [x,y,w,h] of [[1420,448,46,30],[1474,440,54,36],[1536,446,50,30],[1448,478,56,34],[1518,482,60,38]]){flat(box(x,y-h,w,h),{t:.3,o:3.5});flat([[x-5,y-h],[x+w*.5,y-h-20],[x+w+5,y-h]],{t:.05,o:3.5});flat(box(x+w*.4,y-h*.55,9,h*.55),bk)}});
 // bosco dietro
 wash('0,300 860,300 860,600 0,600',.24,84,24);for(const [x,h,w] of [[80,470,14],[190,420,11],[300,460,13],[430,400,10],[540,440,12],[700,420,11],[840,460,13]])albero(x,590+rnd()*20,h,w,{t:.55,rami:3,s:.8});
 // neve
 shape('-20,580! 300,560 620,590 900,606 1200,626 1620,600! 1620,920! -20,920!',{t:.03,o:4,ot:.5});for(const [x,y,a] of [[300,640,240],[900,690,260],[1350,740,240],[500,850,300],[1200,860,300]])smudge(x,y,a,12,.28);
 // cavalli legati
 albero(640,690,640,26,{rami:4,lean:-20});for(const [x,y] of [[690,700],[470,706],[330,700]])smudge(x,y,90,10,.6);
 group(4,()=>horse(300,690,1.18,{t:.62,saddle:0,flip:false,down:22}));group(4,()=>horse(450,700,1.26,{t:.3,saddle:1,down:8}));group(4,()=>horse(850,694,1.2,{t:.2,saddle:0,flip:true,down:12}));
 lines(['410,498 520,520 626,500','600,505 620,506 634,500','706,508 680,520 652,502'],4,.92);limb('622,500,5 656,498,5',bk);
 // figure
 at(0,-46,1,()=>{
 shape('900,846! 940,822 1030,812 1120,820 1170,846! 1120,872 1010,880 930,868',{t:.62,o:0,h:{a:3,gap:12,w:9,t:.4}});smudge(1036,846,190,34,.6);
 limb('690,812,17 860,806,16',{t:.66,o:5,h:{a:2,gap:9,w:5,t:.5}});cut('690,796 850,790',9,1);limb('1190,816,17 1350,824,16',{t:.66,o:5,h:{a:2,gap:9,w:5,t:.5}});cut('1200,800 1340,806',9,1);
 // Bernardo, magro, con l'accetta
 smudge(850,846,110,10,.6);group(6,()=>at(790,764,2.15,()=>{F.seated({hat:'cone',beard:'none',cloth:md,legs:panno(.55),look:-7,arm2:'6,-50,6 20,-30,5.4 40,-22,4.2',arm:'6,-50,6 14,-28,5.4 31,-14,4.2'});}));
 at(852,846,2.15,()=>scure(66),{rot:6});ell(862,740,10,9,skin);
 // Oronzo, cappello storto, mani che si muovono
 smudge(1180,850,110,10,.6);group(6,()=>at(1262,768,2.2,()=>{F.seated({beard:'none',cloth:lt,legs:dk,look:-10,arm2:'6,-50,6.6 24,-52,5.8 38,-72,4.4',arm:'6,-50,6.8 22,-36,6 42,-46,4.6'});at(6,-60,1,()=>{limb('4,-9,1.2 7,-10.4,1.9 11,-8.6,1.4',bk);at(0,0,1,cappellaccio,{rot:-14})},{rot:-10});lines(['42,-78 47,-84','38,-79 40,-86','47,-48 54,-51','47,-45 54,-45'],3.4,.85)},{flip:true}));
 fuoco(1036,850,.98);for(const p of ['1000,844 992,812 1012,792 1018,764 1034,790 1040,744 1056,784 1070,768 1082,806 1074,844'])line(p,4,.75,.7);smudge(1050,650,30,110,.17);
 // Crocco in piedi
 smudge(600,846,110,12,.7);group(13,()=>at(590,846,2.55,()=>{line([[-13,-66],[-20,-196]],9,.95,1);uomo({beard:'none',cloth:panno(.62),legs:dk,look:6,hs:1.03,arm:'0,-134,7.4 -5,-111,6.4 4,-91,4.8'},testaCrocco());shape('-7,-147! -16,-140 -20,-118 -23,-84 -20,-60! -10,-58! -8,-90 -4,-120 4,-144!',{t:.5,o:4,h:{a:84,gap:12,w:6,t:.4}});}));
 });
 // tronchi vicini
 albero(96,900,960,38,{lean:20,rami:5});albero(1530,910,980,34,{lean:-20,rami:5});for(const x of [96,1530])cut([[x-20,860],[x-14,500],[x-6,200]],9,.75);
 for(let i=0;i<60;i++){const x=60+rnd()*1480,y=70+rnd()*560;ell(x,y,3,3,{t:0,o:0})}
 return ['Il bosco di Monticchio','Tre uomini intorno a un fuoco basso in un bosco innevato; dietro di loro tre cavalli legati a un albero, più in là una strada bianca.']};
R.volta=()=>{
 flat(box(0,0,1600,900),{t:.56,o:0,h:[{a:86,gap:28,w:28,t:.28}]});
 // parete di fondo ad arco
 const arco=(cx,w,sp,top,b)=>{const p=[[cx-w,b],[cx-w,sp]];for(let i=1;i<12;i++){const q=Math.PI*(1-i/12);p.push([cx+Math.cos(q)*w,sp-Math.sin(q)*(sp-top)])}p.push([cx+w,sp],[cx+w,b]);p.forEach((q,i)=>{if(i<2||i>p.length-3)q.c=true});return p};
 // soffitto a botte: fasce curve
 shape(arco(800,900,400,-260,960),{t:.6,o:0,h:{a:88,gap:26,w:24,t:.3}});
 for(const k of [.86,.72,.6,.5])shape(arco(840,430+(900-430)*k*.95,360+30*k,170-330*k,690+200*k),{t:.64-k*.12,o:3,ot:.7,h:{a:88,gap:24,w:20,t:.24}});
 shape(arco(840,430,360,170,690),{t:.36,o:7,h:[{a:88,gap:24,w:22,t:.2},{a:2,gap:52,w:6,t:.25}]});
 // pavimento
 flat('410,690 1270,690 1720,960 -140,960',{t:.5,o:0,h:{a:1,gap:22,w:17,t:.32}});line('410,690 1270,690',6);lines(['410,690 -40,920','1270,690 1640,912'],6);
 for(let i=1;i<12;i++){const q=Math.PI*(1-i/12),a=[840+Math.cos(q)*430,360-Math.sin(q)*190],b=[800+Math.cos(q)*930,380-Math.sin(q)*640];line([a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b],4,.85,.38)}
 for(const k of [.12,.27,.46,.7]){const p=arco(840-40*k,430+500*k,360+20*k,170-450*k,690+200*k);line(p.slice(1,-1).map(q=>[q[0],q[1]]),6,.9,.6);cut(p.slice(1,-1).map(q=>[q[0]+3,q[1]+8]),4,.35)}lines(['410,360 -40,384','1270,360 1640,384'],7,.92,.8);
 // finestrella con i ferri intatti
 smudge(940,400,250,210,.75,{rub:true});flat(box(866,300,150,150),{t:.34,o:7,h:{a:80,gap:12,w:8,t:.4}});flat(box(884,318,114,114),{t:0,o:5});for(const x of [908,941,974])seg(x,316,x,434,9);for(const y of [356,396])seg(884,y,998,y,7);
 // luce di luna sul pavimento
 flat('800,726 940,726 900,816 720,816',{t:.1,o:0});lines(['846,726 780,816','892,726 838,816','780,756 930,756','752,786 916,786'],7,.45,.8);smudge(830,770,170,70,.45,{rub:true});
 // crepe
 smudge(388,196,250,170,.6,{rub:true});lines(['520,170 580,150 640,160 690,130','300,300 262,360 270,420 240,470','470,270 520,310 530,360','330,110 300,70 310,30'],4,.9,.8);
 // buco: intonaco, canne e mattoni, buio
 group(4,()=>{const orlo=(cx,cy,a,b,n,j)=>Array.from({length:n},(_,i)=>{const q=i/n*6.283,k=1+(rnd()-.5)*j;return [cx+Math.cos(q)*a*k+(q>3.6&&q<5?-14:0),cy+Math.sin(q)*b*k]});
  at(372,196,1,()=>{flat(orlo(0,0,166,104,31,.3),{t:.2,o:3,ot:.7});const m=orlo(4,2,136,82,27,.24);flat(m,{t:.56,o:4});
   for(let r=-3;r<=3;r++){const y=r*22,w=Math.sqrt(Math.max(0,1-(y/82)**2))*122;line([[-w,y+4],[0,y],[w,y+3]],4,.95,.75);for(let x=-w+18+(r&1?24:0);x<w-6;x+=48)seg(x,y+2,x+1,y+22,4,.95,.7)}
   flat('-74,-6 -70,-30 -48,-34 -46,-54 -4,-56 0,-48 42,-50 44,-28 70,-26 72,2 50,6 48,30 6,34 2,44 -40,42 -44,22 -72,20',{t:.99,o:8,ot:1})},{rot:-16})});smudge(376,192,70,46,.95);
 // pagliericcio con calcinacci e coperta
 smudge(400,820,340,46,.85);group(5,()=>{shape('150,770! 190,734 330,728 520,726 640,738! 652,786 640,820! 420,834 180,830! 138,806',{t:.24,o:6,h:[{a:4,gap:16,w:9,t:.3},{a:88,gap:44,w:7,t:.45}]});
  lines(Array.from({length:22},()=>{const x=150+rnd()*480,y=816+rnd()*20;return `${x|0},${y|0} ${(x+rnd()*50-25)|0},${(y+10+rnd()*14)|0}`}),4,.85,.8)});
 // coperta attorcigliata
 group(4,()=>{limb('470,762,15 520,746,21 560,772,17 604,756,21 640,784,18 668,824,17 720,842,20 762,832,12',{t:.5,o:5,h:{a:60,gap:12,w:7,t:.5}});lines(['496,744 514,768','536,752 548,784','578,746 590,778','622,762 624,796','656,796 680,816','698,828 708,856'],5,.92,.8)});
 const pezzo=(x,y,r)=>flat([[x-r,y+r*.2],[x-r*.6,y-r*.7],[x+r*.3,y-r*.8],[x+r,y-r*.2],[x+r*.7,y+r*.5],[x-r*.5,y+r*.6]],{t:.03,o:4,h:{a:60,gap:8,w:6,t:.35,r:[.5,1]}});
 for(const [x,y,r] of [[300,752,30],[372,742,21],[250,776,18],[420,770,25],[340,786,16],[214,800,13],[470,800,12],[300,808,12],[390,812,14],[120,858,20],[250,870,13],[520,868,15],[600,880,10],[64,836,12],[360,866,9]])pezzo(x,y,r);
 for(let i=0;i<26;i++)ell(130+rnd()*500,770+rnd()*100,4,3,{t:0,o:2,ot:.5});
 lines(Array.from({length:9},()=>{const x=330+rnd()*110,y=340+rnd()*330;return `${x|0},${y|0} ${(x+1)|0},${(y+12)|0}`}),4,.05,.7);
 // brocca
 smudge(1180,800,90,14,.7);group(4,()=>{shape('1146,800! 1130,752 1144,716 1166,700 1162,676! 1204,676! 1200,700 1222,716 1234,752 1218,800!',{t:.4,o:6,h:{a:88,gap:12,w:10,t:.4,r:[.5,1]}});line('1204,686 1238,700 1226,736',7)});
 // anello al muro
 ell(1170,560,16,19,{o:7});
 return ['Il carcere di Cerignola','Una stanza di carcere con il soffitto a volta; in un angolo, in alto, un buco nero nell’intonaco e calcinacci sul pagliericcio.']};
R.cerchio=()=>{
 flat(box(0,0,1600,560),{t:.46,o:0,h:{a:-3,gap:34,w:36,t:.2}});smudge(800,250,520,160,.6,{rub:true});
 shape('-20,300! 200,250 500,290 800,270 1100,292 1400,250 1620,290! 1620,560! -20,560!',{t:.66,o:0,h:{a:88,gap:18,w:12,t:.35}});
 for(const [x,h,w] of [[60,560,24],[190,470,16],[330,440,13],[470,420,11],[620,400,10],[760,390,9],[900,400,10],[1040,410,10],[1180,430,12],[1310,450,14],[1430,500,17],[1546,570,24]])albero(x,520+(w-9)*4,h,w,{t:.86,rami:3,s:.75});
 flat('0,470 1600,470 1600,900 0,900',{t:.48,o:0,h:{a:1,gap:26,w:22,t:.28}});smudge(840,610,680,220,1,{rub:true});smudge(840,520,260,220,.7,{rub:true});
 const s=y=>(y-250)/235;
 const tipi=[()=>({hat:'cone',cloth:lt,legs:md}),()=>({hat:'wide',cloth:panno(.66),legs:dk,beard:1}),()=>({hat:'cap',cloth:panno(.8),legs:lt,open:0}),()=>({hat:'wide',cloth:md,legs:panno(.55)}),()=>({hat:null,cloth:lt,legs:dk,beard:1}),()=>({hat:'cap',cloth:panno(.8),legs:md,open:1})];
 const arma=(i)=>{const q=i%5;if(q===0||q===3)at(29,0,1,()=>scure(92));else if(q===1&&i%2)at(28,0,1,()=>line([[0,0],[2,-150]],7,.95,1));else if(q===2)at(30,0,1,()=>zappa(120))};
 const manto=t=>{shape('-8,-148! -22,-142 -29,-110 -32,-46! 0,-40 32,-46! 29,-110 22,-142 8,-148! 0,-143',{t,o:4,h:{a:86,gap:12,w:7,t:.4}});line('0,-140 2,-44',4,.95)};
 let k=0;const front=(x,y)=>{const i=k++,S=s(y);smudge(x,y+2,34*S,6*S,.5);group(3,()=>at(x,y,S*(.94+rnd()*.12),()=>{const o=tipi[i%6]();arma(i);if(o.hat==='cone'){fronte({...o,hat:null,scalzo:i%4===0,look:0});at(0,-146,1,()=>{shape('-9,-18! -6,-36 0,-41 6,-36 9,-18!',dk(80));shape('-20,-17 -10,-20 0,-18.5 10,-20 20,-17 10,-13 0,-12 -10,-13',bk)})}else{fronte({...o,scalzo:i%4===0});if(i%7===3)manto(.7)}}))};
 // in fondo, di la' dal fuoco
 for(let i=0;i<9;i++)front(500+i*86+(rnd()-.5)*22,508+(rnd()-.5)*8);
 for(let i=0;i<10;i++)front(430+i*92+(rnd()-.5)*18,538+Math.abs(i-4.5)*5);
 // ai lati, di profilo, girati verso Crocco
 const lato=(x,y,flip,i)=>{const S=s(y);smudge(x,y+2,40*S,6*S,.6);group(4,()=>at(x,y,S,()=>{const q=i%4;
  if(q===0)at(18,0,1,()=>scure(88));if(q===1)line([[17,0],[19,-158]],8,.95,1);if(q===2)at(18,0,1,()=>zappa(128));
  uomo({hat:['cone',null,'cap',null][q],beard:['dark','none','none','mous'][q],cloth:[lt,panno(.72),panno(.82),md][q],legs:[md,dk,lt,panno(.55)][q],arm:q<3?'0,-134,7 0,-112,6 14,-104,4.6':'0,-134,7 -5,-111,6 2,-91,4.6'},q===1||q===3?cappellaccio:null);
  if(q===2)for(let j=0;j<4;j++)lines([[[8,-132+j*9],[10,-129+j*9]]],2.4,.1,.8)},{flip}))};
 [[330,570],[262,606],[372,622],[196,664],[312,690]].forEach(([x,y],i)=>lato(x,y,false,i));
 [[1370,570],[1440,604],[1330,618],[1492,660],[1392,694]].forEach(([x,y],i)=>lato(x,y,true,i+1));
 lato(150,770,false,3);lato(1500,776,true,0);
 // fuoco grande
 smudge(850,640,200,40,.5);fuoco(850,644,1.5);for(let i=0;i<20;i++){const x=780+rnd()*150,y=300+rnd()*200;seg(x,y,x+3,y-7,4,0,.9)}
 // Crocco di spalle
 smudge(640,900,220,50,.85);group(9,()=>at(640,972,3.05,()=>{F.backMan({cloth:panno(.72),legs:dk,arms:'down'});at(0,-146,1,cappellaccioB);line('0,-140 1,-84',3.4,.95,.7)}));
 return ['In cerchio','Una radura di sera: decine di uomini in cerchio, chi con la scure, chi con un vecchio fucile, girati verso un uomo in piedi visto di spalle.']};
