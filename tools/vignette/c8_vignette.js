// Capitolo 8, vignette 1600x900. Uso: node tools/vignette/c8_vignette.js [nome...]  -> img/vignette/<nome>.svg
const path=require('path'),C=require('./c8_lib'),{F,S,L,wash,box,bk,horse,shoes,terra,gun,visi,crocco,nuca,mantello,cavaliere,tronco,chioma,fuoco,erba}=C;
const {rnd,at,shape,flat,limb,sleeve,ell,rect,line,lines,seg,cut,smudge,soft,group,render}=L,{hand,head,body,T,M}=S;
const V={};
const notte=(y=520)=>{flat(box(0,0,1600,900),{t:.6,o:0,h:[{a:-4,gap:26,w:22,t:.3}]});flat(box(0,y,1600,900-y),{t:.46,o:0,h:{a:2,gap:22,w:16,t:.35}})};

V.c8_posto_vuoto=()=>{
 notte(430);for(const [x,w] of [[180,46],[330,30],[470,36],[640,26],[960,28],[1120,38],[1270,30],[1430,50]])tronco(x,440+w*.4,w,-20,{t:.78,lean:(rnd()-.5)*30});
 smudge(800,470,520,300,.75,{rub:true});smudge(800,640,560,190,.75,{rub:true});smudge(800,60,900,130,.7);
 // di fronte, oltre il fuoco
 for(const [x,y,s,o] of [[632,516,2,{t:.62,hat:'cone',beard:1,look:2}],[746,502,2,{t:.5,hat:'cap',look:1}],[866,502,2.05,{t:.66,hat:0,beard:0,gun:1,look:-1}],[978,516,2,{t:.56,beard:2,look:-2}]]){smudge(x,y+4,80,14,.6);group(4,()=>at(x,y,s,()=>mantello({view:'front',...o})))}
 // ai lati
 const lato=(x,y,s,f,o)=>{smudge(x,y+6,120,20,.7);group(5,()=>at(x,y,s,()=>terra({cloth:F.dk,legs:F.dk,k:[30,-40],f:[40,-5],k2:[25,-43],f2:[33,-5],arm:'6,-58,8 22,-38,7 34,-38,4.6',mid(){shape('-4,-70! -15,-60 -21,-34 -25,0! 6,3 18,-4! 14,-30 16,-52 9,-66!',{t:o.t||.66,o:3.5,h:{a:84,gap:12,w:6,t:.5}})},...o}),{flip:f}))};
 lato(486,606,2.4,false,{face:visi.larga,beard:'dark',handOver(){at(-8,-45,.8,gun,{rot:-6});ell(37,-46,4.6,4.4,F.skin);L.under('6,-58,6.4 18,-41,5.8 34,-45,4.6',F.dk(60))}});lato(1128,606,2.4,true,{hat:'cone',beard:'mous',t:.56});
 fuoco(800,648,1.25,1.1);
 // il posto vuoto: terra illuminata e il ceppo
 smudge(800,792,230,84,.95,{rub:true});smudge(808,806,96,15,.7);
 group(4,()=>{limb('742,790,23 800,786,24 858,780,23',{t:.42,o:5,h:{a:-4,gap:9,w:4,t:.5}});ell(860,780,14,24,{t:.12,o:4.5},-4);ell(860,780,7,12,{o:3,ot:.6},-4);limb('776,768,7 768,744,5',{t:.5,o:4})});
 // di spalle, vicini a chi guarda
 for(const [x,y,s,o] of [[180,742,3.2,{hat:'cone',t:.66}],[1420,742,3.2,{hat:'larga',t:.74}],[376,836,3.7,{hat:'larga',t:.78,look:2}],[1224,836,3.7,{hat:'cap',t:.7,look:-2}]])group(7,()=>at(x,y,s,()=>mantello(o)));
 return ['Il posto vuoto','Uomini col mantello seduti stretti intorno a un fuoco, di notte, nel bosco; nel cerchio, verso chi guarda, resta un posto vuoto con un ceppo in terra.']};

// impronta di scarpa chiodata vista in scorcio
const orma=(x,y,s,rot,flip,k=.62)=>{const c=Math.cos(rot*Math.PI/180),n=Math.sin(rot*Math.PI/180),q=(a,b)=>{const u=(flip?-a:a);return [x+(u*c-b*n)*s,y+(u*n+b*c)*s*k]};
 const P=(a)=>a.map(p=>q(...p));shape(P([[-11,-14],[-15,-36],[-9,-56],[4,-60],[15,-46],[15,-28],[9,-12]]),{t:.36,o:4.5,ot:.85});shape(P([[-9,-4],[8,-4],[9,12],[4,21],[-6,21],[-11,10]]),{t:.42,o:4.5,ot:.85});
 for(const [a,b] of [[-8,-50],[3,-53],[10,-43],[-10,-38],[1,-41],[10,-30],[-9,-25],[1,-27],[-5,1],[4,1],[-5,13],[4,13]]){const [u,v]=q(a,b);ell(u,v,3.1*s,2.3*s,{t:.97,o:0})}};
V.c8_grotta=()=>{
 flat(box(0,0,1600,900),{t:.2,o:0,h:{a:86,gap:28,w:28,t:.12}});
 for(const [x,w,t] of [[70,46,.5],[170,28,.35],[290,34,.42],[400,22,.3]])tronco(x,470,w,-20,{t,lean:14});smudge(240,210,240,220,.45,{rub:true});
 // roccia e bocca della grotta
 group(6,()=>{shape('470,500! 500,330 580,220 700,130 880,70 1080,60 1300,90 1460,170 1620,220! 1620,520!',{t:.34,o:7,h:[{a:58,gap:26,w:14,t:.3},{a:70,gap:20,w:22,t:.35,r:[.6,1]}]});
  lines(['600,230 640,310 610,420','760,130 770,200','1000,66 1040,140','1240,90 1290,190 1270,300 1330,420','1430,170 1400,280 1460,400','560,330 540,440'],6,.8,.7);
  shape('700,500! 706,380 760,280 860,220 980,214 1090,260 1150,350 1168,500!',{t:.96,o:8});});
 smudge(930,470,190,40,.4,{rub:true});
 flat([[0,486],[1600,486],[1600,900],[0,900]],{t:.1,o:0,h:{a:2,gap:26,w:20,t:.14}});line('0,488 420,480 700,498',5,.7,.7);line('1168,498 1400,488 1600,494',5,.7,.7);
 for(const [x,y,a] of [[486,500,46],[1220,506,52],[1320,516,34]])shape([[x-a,y],[x-a*.6,y-a*.7],[x+a*.3,y-a*.75],[x+a,y],[x,y+a*.2]],{t:.4,o:4.5,h:{a:60,gap:10,w:8,t:.4,r:[.5,1]}});
 // cenere pestata e tizzoni
 soft(()=>{for(const [x,y,a,b] of [[1190,650,190,42],[1290,680,120,28],[1080,664,100,22]])ell(x,y,a,b,M(.34))});for(let i=0;i<40;i++)ell(1000+rnd()*400,625+rnd()*70,2+rnd()*4,2+rnd()*2,{t:.8,o:0});for(const q of ['1150,632,9 1220,620,7','1200,650,8 1262,662,7','1120,652,7 1170,664,6'])limb(q,{t:.9,o:3});
 // impronte: da e verso la grotta
 for(const [x,y,s,r,f] of [[800,522,.42,8,0],[846,538,.45,2,1],[930,524,.42,-6,0],[980,542,.46,184,1],[1050,528,.43,176,0],[770,556,.5,14,0],[880,572,.55,4,1],[1010,580,.56,-8,0],[700,596,.62,16,1],[822,618,.7,6,0],[950,630,.72,182,1],[1130,734,1.1,-14,0],[1260,752,1.05,-8,1],[890,664,.95,4,0],[1010,690,1.05,-4,1],[1370,706,.9,170,0],[1450,770,1.35,-12,0],[1130,820,1.6,-10,0],[1310,812,1.55,-4,1],[960,790,1.6,8,1]])orma(x,y,s,r,f);
 orma(800,768,2,24,0);
 // Eustachio in ginocchio
 smudge(400,804,250,28,.75);
 group(7,()=>at(330,800,3.35,()=>{
  // gamba lontana, piede a terra
  limb('0,-44,11 34,-46,9 36,-26,7 33,-6,5.5',F.dk(80));at(34,-3,1,shoes.cioce);
  // gamba vicina, ginocchio a terra
  limb('0,-44,12 14,-24,10.5 20,-8,8',F.md(60));limb('20,-7,7.5 -10,-6,6.5 -34,-6,5',F.md(4));at(-36,-4,1,shoes.cioce,{rot:62});
  // busto inclinato
  limb('54,-84,6 52,-64,5.4 40,-52,4.4',F.md(70));
  shape('-15,-48! -14,-66 4,-84 26,-98 46,-108! 60,-100 62,-88! 48,-72 26,-52 10,-34! -6,-36',F.dk(40));
  at(55,-100,1.12,()=>{F.headP({hair:'short'});visi.grigia();shape('-9.5,-18! -10,-28 -4,-32 5,-31 9.5,-26 9,-19!',{t:.6,o:3});shape('-16,-16 -8,-20 0,-18 10,-21 16,-20 9,-16 0,-14.5 -9,-14',bk)},{rot:44});
  // braccio vicino fino all'impronta: palma aperta, nera
  limb('48,-90,7.2 78,-66,6.2 108,-26,4.8',F.dk(60));}));
 // mano aperta a spanna: pollice al tacco, mignolo alla punta
 group(3,()=>{shape('678,690! 706,694 736,694 756,706 756,728 738,740 708,738 684,722',{t:.92,o:3});for(const q of ['742,700,8 772,690,7 794,684,5.5','748,710,8 784,706,7 810,704,5.5','746,722,8 780,724,7 806,726,5.5','736,732,7 764,742,6 786,750,5','700,732,8 708,752,7 722,768,5.5'])limb(q,{t:.92,o:2})});
 lines(['750,704 764,699','752,714 768,712','748,726 764,728'],3,.3,.8);
 return ['La grotta con due uscite','Un uomo anziano dalle mani nere, in ginocchio davanti a una grotta, misura con la mano l’impronta di una scarpa chiodata; in terra ce ne sono molte altre, tra la cenere.']};

V.c8_taglia=()=>{
 notte(640);for(const [x,w] of [[90,60],[300,34],[690,40],[800,26],[1010,34],[1240,30],[1520,64]])tronco(x,650,w,-20,{t:.82,lean:(rnd()-.5)*24});
 smudge(720,560,620,420,.8,{rub:true});smudge(800,40,900,120,.75);
 // i tre
 const M3=(x,y,s,r,fn)=>group(7,()=>at(x,y,s,fn,{flip:true,rot:r}));
 M3(1440,350,1.66,0,()=>{shape('-24,18! -84,36 -118,130 -130,330! 118,330! 104,120 72,34 26,18!',{t:.74,o:4,h:{a:92,gap:18,w:9,t:.45}});lines(['-60,70 -76,300','50,70 70,300','-10,60 -14,300'],4,.95,.5);head({hat:'cone',hair:'dark',beard:'must'})});
 // Ninco Nanco: asciutto, capo scoperto, fucile
 M3(1180,300,1.78,0,()=>{body({t:.56,o:3.5,h:[{a:82,gap:15,w:9,t:.4}]},{w:.84,hem:330});shape('-2,20! 18,40 34,18! 40,100 36,300! 6,300!',{t:.1,o:3});limb('-54,40,8 0,130,8 44,240,8',{t:.85,o:3});head({hat:'wide',hair:'dark',gaunt:1,beard:'nera'});sleeve('-66,54,19 -96,120,16 -82,176,13',T(.56));hand(-84,190,80,.9);sleeve('58,54,16 82,130,14 78,200,12',T(.5))});
 // Egidio: giacca da soldato senza insegne, si sporge
 M3(962,372,1.8,16,()=>{body({t:.66,o:3.5,h:[{a:82,gap:15,w:9,t:.4}]},{w:.88,hem:330});limb('-22,16,9 8,30,9 34,16,8',{t:.85,o:0});line('26,30 34,150 32,300',4,.95,.7);for(const y of [60,92,124,156])ell(41,y,4,4,{t:.2,o:2.5});head({hair:'dark',beard:'whisk'});sleeve('-64,56,20 -84,134,17 -40,196,14',T(.62));hand(-26,204,20,.9)});
 // Crocco col foglio
 group(8,()=>at(470,306,1.95,()=>{
  shape('-26,18! -96,40 -136,140 -156,330! 40,330! 60,120 60,34 26,18!',{t:.78,o:4,h:{a:96,gap:20,w:10,t:.45}});
  body({t:.52,o:3.5,h:[{a:82,gap:15,w:9,t:.4}]},{w:.86,hem:330});shape('2,30! 20,44 36,26! 48,120 44,310! 8,310!',{t:.14,o:3});for(const y of [96,130,164,198])ell(28,y,3.6,3.6,{t:.8,o:0});
  shape('-20,16! -70,32 -108,130 -120,330! -60,330! -52,150 -22,60!',{t:.74,o:4,h:{a:96,gap:18,w:9,t:.45}});
  at(0,0,1,()=>crocco(),{rot:7});
  sleeve('58,58,17 96,128,15 112,112,12',T(.5));
  flat('74,66 172,54 184,176 84,186',{t:.03,o:4});lines(['92,84 158,76','96,100 164,92','94,114 160,107','98,128 166,121','97,142 162,136'],4,.2,.6);line('100,158 130,155',4,.2,.6);
  hand(112,182,-60,.8);sleeve('-66,64,22 -70,164,18 60,180,14',T(.6));hand(84,174,-14,.95)}));
 // il fuoco, in basso
 smudge(770,760,300,170,.75,{rub:true});fuoco(770,824,2.5,1);
 return ['La taglia','Di notte, accanto a un fuoco, un uomo con la barba e il cappello tiene un foglio stampato; tre uomini in piedi guardano la sua faccia.']};

V.c8_frusci=()=>{
 wash('40,40 1560,40 1560,430 40,440',.15,-4,40);smudge(300,140,420,90,.4);smudge(1300,110,380,80,.35);
 shape('-20,470! 220,410 460,430 700,390 1000,400 1300,370 1620,430! 1620,700! -20,700!',{t:.26,o:4,ot:.6,h:{a:12,gap:20,w:14,t:.2}});
 // il campo in salita
 shape('-20,640! 240,560 520,470 760,412 900,400 1060,420 1300,500 1620,600! 1620,920! -20,920!',{t:.12,o:5,ot:.8,h:{a:-16,gap:30,w:20,t:.16}});
 for(let i=0;i<9;i++){const a=60+i*190;line([[a,900],[a+(860-a)*.45,660],[a+(860-a)*.82,470]],7,.6,.4)}
 // fumo
 soft(()=>{for(const [x,y,a,b,t] of [[892,250,44,56,.62],[930,185,70,56,.52],[1000,120,110,56,.45],[1120,76,150,50,.36],[1270,60,160,44,.25]])ell(x,y,a,b,M(t))});smudge(910,170,46,40,.6,{rub:true});smudge(1010,104,70,26,.6,{rub:true});
 // la capanna
 group(5,()=>{flat('796,424 802,346 974,346 982,424',{t:.24,o:5,h:[{a:2,gap:14,w:4,t:.5}]});lines(['820,372 850,372','900,362 930,364','940,392 966,392','812,400 838,402'],3,.7);
  shape('770,356! 830,300 886,262 946,300 1006,356! 888,344',{t:.5,o:5,h:[{a:66,gap:10,w:4,t:.6},{a:114,gap:16,w:5,t:.4}]});
  flat('862,426 862,366 906,366 906,426',{t:.98,o:5})});
 for(const [x,y,s] of [[858,300,.34],[902,284,.42],[940,310,.3]])at(x,y,s,()=>shape('-26,2! -30,-22 -16,-44 -13,-26 -4,-78 8,-40 16,-56 27,-24 26,2!',{t:0,o:3,ot:.8}));
 chioma(1190,398,54,46,.55);limb('1190,430,8 1190,486,9',bk);chioma(620,420,40,34,.5);limb('620,446,6 620,482,7',bk);
 // uomini armati, fermi e lontani
 const u=(x,y,s,f,h)=>{smudge(x,y+2,30*s,7*s,.6);group(2.5,()=>at(x,y,s,()=>{for(const q of [-1,1])limb(`${q*7},-86,9 ${q*9},-4,6`,{t:.8,o:0});shape('-9,-148! -22,-140 -22,-82! 22,-82! 22,-140 9,-148!',{t:.88,o:0});ell(0,-160,9,12,{t:.5,o:0});if(h)shape('-24,-162! 0,-186 24,-162! 0,-168',bk);else{ell(0,-166,18,4,bk);shape('-10,-166! -8,-182 8,-182 10,-166!',bk)}line('20,-120 34,-196',6*s,.92,1);limb('-20,-138,7 -26,-110,6 6,-104,5',{t:.88,o:0});limb('20,-138,7 28,-116,6 20,-104,5',{t:.88,o:0})},{flip:f}))};
 for(const a of [[520,520,.62,0,1],[596,556,.68,0,0],[700,590,.74,0,1],[1064,590,.74,1,0],[1168,556,.68,1,1],[1270,540,.64,1,0],[420,560,.68,0,0],[880,622,.8,1,0]])u(...a);
 // muretto a secco in primo piano
 for(let i=0;i<24;i++){const x=20+i*68,y=838+Math.sin(i*.7)*8;for(const d of [0,-30])ell(x+(d?30:0),y+d+rnd()*5,37,17,{t:.25+rnd()*.2,o:5,h:{a:10,gap:9,w:6,t:.4,v:[.5,1]}})}
 erba(26,60,1540,770,800,24);
 return ['Contrada Frusci','Una capanna di pietra e paglia in cima a un campo, con il fumo che esce dal tetto e la porta aperta e nera; intorno, lontani, uomini armati fermi.']};

V.c8_ofanto=()=>{
 wash('40,40 1560,40 1560,300 40,310',.12,-3,40);
 shape('100,350! 420,318 640,300 860,250 1000,150 1080,96 1160,110 1280,190 1420,250 1620,300! 1620,480! 100,480!',{t:.2,o:4,ot:.55,h:[{a:40,gap:20,w:12,t:.18}]});
 // ponte a piu' arcate
 group(4,()=>{shape('340,474! 340,420! 700,360 900,326 1060,306 1200,302 1360,316 1620,346! 1620,480!',{t:.16,o:6,h:[{a:3,gap:18,w:4,t:.35}]});line('340,426 700,366 900,332 1060,312 1200,308 1360,322 1620,352',6,.85);
  for(const [x,w,h] of [[1010,60,92],[1108,82,120],[1230,90,132],[1356,82,118],[1470,64,92]])shape([[x-w/2,474],[x-w/2,474-h*.6],[x-w*.32,474-h*.9],[x,474-h],[x+w*.32,474-h*.9],[x+w/2,474-h*.6],[x+w/2,474]].map((q,i)=>{if(!i||i===6)q.c=true;return q}),{t:.72,o:5});
  for(const x of [1056,1168,1294,1414])flat([[x-12,480],[x-9,400],[x+9,400],[x+14,480]],{t:.3,o:4})});
 // fumo
 for(const [x,y,a,b,k] of [[1240,300,260,80,.85],[930,290,190,60,.75],[1430,390,220,70,.8],[760,410,150,46,.6]])smudge(x,y,a,b,k,{rub:true});soft(()=>{for(const [x,y,a,b] of [[1180,236,130,36],[1370,196,150,40],[960,234,90,26],[1500,310,90,30]])ell(x,y,a,b,M(.34))});smudge(1230,220,150,24,.5,{rub:true});
 // fiume basso, con ghiaia
 flat('0,470 1600,470 1600,900 0,900',{t:.1,o:0,h:{a:1,gap:28,w:20,t:.12}});shape('700,474! 1000,520 1180,570 1130,640 1240,720 1620,790! 1620,474!',{t:.3,o:4,ot:.55,h:{a:1,gap:17,w:8,t:.2}});lines(['1010,500 1160,496 1300,502','1220,560 1380,554 1540,562','1260,640 1400,634 1560,642','900,492 980,490','1340,710 1480,704 1590,712'],8,0,.9);lines(['1100,528 1260,524','1300,600 1460,596','1330,680 1500,676'],4,.8,.6);
 // cavalli senza cavaliere, lontani
 for(const [x,y,s,f] of [[1280,590,.72,0],[1450,566,.62,0]]){smudge(x,y+2,60*s,8,.5);group(3,()=>horse(x,y,s,{t:.62,flip:f,walk:16,bridle:0}))}
 // argine a sinistra
 shape('-20,330! 120,340 300,400 420,500 500,620 620,740 760,920! -20,920!',{t:.42,o:6,h:[{a:52,gap:24,w:14,t:.3},{a:60,gap:44,w:7,t:.35}]});erba(24,30,330,350,420,34);
 flat('0,770 1600,800 1600,900 0,900',{t:.14,o:0,h:{a:1,gap:22,w:16,t:.2}});
 // salice
 group(5,()=>{chioma(330,110,300,86,.34);limb('330,260,30 400,160,20 500,100,9',{t:.6,o:5});limb('322,260,30 250,150,20 160,100,9',{t:.6,o:5});limb('326,250,22 330,150,14 350,80,7',{t:.6,o:5});tronco(300,800,82,236,{t:.55,lean:26,o:0});lines(['262,700 276,480 292,250','342,700 346,480 362,250'],6,.95,.9)});
 for(let i=0;i<48;i++){const x=70+rnd()*520,y=50+rnd()*80,h=130+rnd()*190;line([[x,y],[x+(rnd()-.3)*26,y+h*.5],[x+(rnd()-.4)*36,y+h]],4,.75,.65);for(let k=0;k<4;k++){const v=y+h*(.3+k*.2);seg(x+4,v,x+(rnd()<.5?-10:16),v+16,5,.7,.7)}}
 // Egidio seduto contro il tronco, gamba fasciata
 smudge(470,826,220,24,.75);
 group(7,()=>at(392,822,3.3,()=>{terra({cloth:a=>({...F.dk(a),t:.62}),legs:a=>({...F.md(a),t:.42}),shoe:'soldato',lean:-9,look:4,k2:[32,-34],f2:[48,-5],k:[40,-13],f:[84,-6],arm:'2,-58,6.6 14,-34,5.8 32,-20,4.4',beard:'whisk',mid(){
   limb('30,-14,9.4 42,-13,9.4 54,-10,8.4',{t:.02,o:3.5});lines(['31,-23 36,-4','38,-23 43,-4','45,-22 49,-3','51,-19 55,-2'],2.6,.8);shape('36,-19 44,-20 47,-13 40,-11',{t:.5,o:0});line('-4,-58 -7,-30 -6,-10',2,.95,.6)}})}));
 // Crocco in piedi, voltato verso Eustachio
 smudge(766,846,150,20,.75);group(7,()=>at(752,842,3.25,()=>{at(48,-2,1.3,gun,{rot:-88});F.sideMan({cloth:F.dk,legs:F.md,arm:'0,-134,7.4 -10,-112,6.4 0,-92,4.8',arm2:'2,-134,7 24,-118,6 43,-104,4.6'});limb('-10,-136,2.2 12,-96,2.2',{t:.1,o:2.5});at(1,-146,1.1,visi.crocco)}));
 // Eustachio, col sacco
 smudge(1020,852,150,20,.75);group(7,()=>at(1030,848,3.15,()=>{F.sideMan({cloth:F.md,legs:F.dk,arm:null});at(1,-146,1.04,()=>{visi.grigia();shape('-9.5,-18! -10,-28 -4,-32 5,-31 9.5,-26 9,-19!',{t:.6,o:3});shape('-16,-16 -8,-20 0,-18 10,-21 16,-20 9,-16 0,-14.5 -9,-14',bk)});
  shape('-8,-146! -20,-138 -26,-110 -22,-78 -14,-74! -8,-100 0,-132!',{t:.2,o:3.5,h:{a:80,gap:10,w:5,t:.4}});ell(4,-88,5,5.4,bk);L.under('0,-134,7.2 -5,-111,6.4 1,-94,5',F.md(65))},{flip:true}));
 erba(16,620,1500,860,884,20);
 return ['L’Ofanto','Un fiume basso con un ponte di pietra nel fumo; sotto l’argine un uomo con la gamba fasciata è seduto contro un salice e altri due gli stanno accanto in piedi; lontano, cavalli senza cavaliere.']};

// bersagliere in arrivo, solo sagoma; plume cadenti da un lato
const bers=(x,y,s,t,o={})=>at(x,y,s,()=>{const m={t,o:0};limb('-7,-88,10 -10,-48,7.5 -9,-6,5.5',m);limb('7,-88,10 12,-52,7.5 9,-16,5.5',m);ell(-10,-3,8,5,m);ell(10,-12,8,5,m);shape('-9,-148! -23,-141 -25,-112 -22,-74! 22,-74! 25,-112 23,-141 9,-148!',m);ell(0,-158,8.5,11,m);
 shape('-22,-162 0,-168 22,-164 12,-159 0,-158 -12,-158',{t:t+.12,o:0});shape('-10,-164! -9,-178 9,-178 10,-164!',{t:t+.1,o:0});
 shape('4,-178! 16,-186 28,-176 32,-158 28,-138! 25,-150! 22,-136! 18,-152! 14,-142! 12,-160 6,-168',{t:t+.12,o:0});
 line('-24,-104 26,-124',7*s,t+.1,1);line('26,-124 62,-139',4*s,t+.1,1);limb('-22,-138,7 -30,-114,6 -10,-107,5',m);limb('22,-138,7 32,-118,6 14,-117,5',m)},{flip:o.f});
V.c8_cisterna=()=>{
 flat(box(0,0,1600,900),{t:.2,o:0,h:{a:88,gap:34,w:32,t:.12}});smudge(800,360,700,330,.9,{rub:true});
 for(const [x,w] of [[210,18],[330,14],[440,20],[560,14],[650,18],[770,13],[890,17],[1010,14],[1100,20],[1210,15],[1330,19],[1440,14]])tronco(x,520+rnd()*20,w,-20,{t:.24,lean:(rnd()-.5)*20,o:2.5});
 flat(box(0,530,1600,370),{t:.18,o:0,h:{a:1,gap:28,w:22,t:.16}});smudge(800,520,720,70,.85,{rub:true});
 bers(585,600,1.24,.5);bers(716,574,1.1,.42);bers(1016,578,1.12,.42,{f:1});bers(1150,606,1.26,.5,{f:1});bers(468,570,1.06,.36);
 // Caruso, davanti a tutti: mantello e cappello, nessuna uniforme
 smudge(872,664,90,12,.5);group(4,()=>at(872,662,1.72,()=>{const m={t:.72,o:0};limb('-8,-80,10 -13,-44,7.5 -12,-6,5.5',m);limb('8,-80,10 10,-48,7.5 8,-14,5.5',m);ell(-13,-3,9,5,bk);ell(9,-10,9,5,bk);
  shape('-8,-150! -22,-143 -30,-112 -36,-66 -30,-52! 0,-60 32,-50! 36,-70 29,-114 22,-143 8,-150!',{t:.74,o:3,h:{a:88,gap:11,w:6,t:.45}});lines(['-6,-138 -9,-64','10,-138 14,-62'],3,.95,.5);ell(0,-159,8.6,11.5,{t:.86,o:0});shape('-9,-165! -6.5,-181 0,-187 6.5,-181 9,-165!',{t:.86,o:2});shape('-20,-162 -10,-167 0,-165 10,-167 20,-162 10,-158 0,-157 -10,-158',bk)}));
 for(const [x,y,a,b] of [[640,600,300,44],[1120,616,300,44],[880,520,340,40]])smudge(x,y,a,b,.6,{rub:true});
 // tronchi vicini
 for(const [x,y,w,t] of [[330,700,54,.6],[1330,690,58,.62],[1500,780,96,.8],[110,800,110,.82],[1236,640,30,.42],[424,640,30,.42]])tronco(x,y,w,-20,{t,lean:(rnd()-.5)*30});
 smudge(800,30,860,90,.55);erba(60,200,1450,690,860,30,.8);for(const [x,y] of [[300,846],[1180,858],[1400,850]])for(let k=0;k<6;k++)line([[x,y],[x+(k-2.5)*24,y-46],[x+(k-2.5)*52,y-40+Math.abs(k-2.5)*12]],4,.85,.8);
 // la coperta abbandonata
 smudge(720,838,250,26,.75);group(6,()=>{shape('500,836! 520,784 590,752 660,770 716,738 800,752 858,790 930,806 960,840! 860,856 760,842 640,860 560,848',{t:.3,o:6,h:[{a:14,gap:15,w:7,t:.35}]});shape('660,770 690,800 676,838 650,856! 760,842 800,796 800,752 716,738',{t:.46,o:4,h:{a:70,gap:12,w:7,t:.4}});lines(['540,800 600,780 640,800','830,790 880,812 900,840','560,828 620,818','820,826 860,834'],5,.85,.8);lines(['520,808 580,772 650,790','810,768 870,806 940,824'],9,.06,.9);for(let i=0;i<8;i++)seg(866+i*13,852-i*1.6,870+i*13,868-i*1.6,3.5)});
 return ['Bosco Cisterna, all’alba','Un bosco nella nebbia dell’alba; tra i tronchi avanzano sagome di bersaglieri, preceduti da un uomo col mantello di cui non si vede il viso. In primo piano una coperta abbandonata.']};

V.c8_viaggio=()=>{
 flat(box(0,0,1600,470),{t:.62,o:0,h:[{a:-3,gap:30,w:26,t:.32}]});smudge(1240,150,240,150,.75,{rub:true});ell(1240,136,36,36,{t:0,o:0});ell(1254,130,31,31,{t:.42,o:0});smudge(500,120,520,60,.5);smudge(900,260,460,34,.45);smudge(800,440,900,60,.55,{rub:true});
 for(let i=0;i<46;i++){const x=70+rnd()*1460,y=60+rnd()*300;if(Math.hypot(x-1240,y-136)>120)ell(x,y,1.6+rnd()*2,1.6+rnd()*2,{t:0,o:0})}
 shape('-20,470! 260,440 520,456 820,446 1160,458 1400,436 1620,462! 1620,520! -20,520!',{t:.74,o:0});
 flat(box(0,474,1600,426),{t:.56,o:0,h:{a:-2,gap:22,w:16,t:.35}});
 // tratturo
 shape('740,476! 560,560 330,700 110,920! 1500,920! 1260,700 1010,560 860,476!',{t:.24,o:0,h:{a:88,gap:34,w:14,t:.16}});lines(['742,478 560,562 330,702 120,900','858,478 1010,562 1260,702 1490,900'],8,.8,.6);erba(70,130,1480,600,880,20,.85);
 const R=[[800,506,.2],[776,512,.22],[822,518,.25],[784,530,.3],[836,540,.36],[762,556,.44],[858,574,.55],[746,602,.7],[900,640,.95],[676,690,1.2]];
 R.forEach(([x,y,s],i)=>{smudge(x,y,52*s,8*s,.8);group(3,()=>cavaliere(x,y,s,{t:i%3===2?.12:.36,ct:.84,hat:i%3===1?'cone':'larga',lato:i%2?1:-1,passo:i%2?7:0,fucile:i%3===0}))});
 smudge(1050,778,110,18,.9);group(5,()=>cavaliere(1050,776,1.72,{t:.34,ct:.76,hat:'cone',lato:-1,passo:8,coda:-3,fucile:1}));
 smudge(600,856,140,22,.9);group(6,()=>cavaliere(590,836,2.15,{t:.1,ct:.7,hat:'larga',lato:1,curvo:1,coda:4}));
 return ['Di notte, verso Roma','Una fila di uomini a cavallo visti di spalle, di notte, su una larga strada d’erba; l’ultimo è piegato sul collo del cavallo.']};

V.c8_porta=()=>{
 flat(box(0,0,1600,900),{t:.6,o:0,h:[{a:3,gap:64,w:8,t:.4},{a:84,gap:30,w:26,t:.3}]});for(const [y,o] of [[120,0],[250,60],[380,0],[510,60],[640,0]])for(let i=0;i<14;i++)if(i*130+o<430||i*130+o>1160)seg(i*130+o,y,i*130+o,y+128,5,.95,.6);
 // stipite di pietra
 flat('440,40 1160,40 1160,786 440,786',{t:.34,o:8,h:{a:88,gap:30,w:22,t:.3}});for(const y of [180,330,480,630])lines([`440,${y} 508,${y}`,`1092,${y} 1160,${y}`],6,.95);
 flat('508,86 1092,86 1092,778 508,778',{t:.5,o:10,h:[{a:89,gap:96,w:60,t:.14},{a:20,gap:70,w:10,t:.18}]});
 smudge(140,300,300,460,.7);smudge(1460,300,300,460,.7);smudge(800,60,700,120,.6);
 // lamiere e bandelle con i chiodi
 const ch=(x,y,r=9)=>{ell(x,y,r,r,{t:.3,o:4,ot:1});ell(x-r*.3,y-r*.3,r*.34,r*.34,{t:.12,o:0})};
 seg(800,92,800,772,7,1,.9);for(const y of [150,404,650]){flat(box(508,y,584,54),{t:.7,o:7,ot:1});cut([[514,y+3],[1086,y+3]],3,.45);for(let i=0;i<9;i++)ch(540+i*65,y+27,10)}
 for(const x of [530,1070])for(const y of [112,250,300,350,500,550,600,740])ch(x,y,7);
 // spioncino chiuso
 flat(box(712,256,176,104),{t:.34,o:8,ot:1});flat(box(732,272,136,72),{t:.66,o:6,ot:1});line('742,280 858,280',4,.3,.8);limb('846,308,8 884,308,7',{t:.6,o:4,ot:1});for(const q of [[722,266],[878,266],[722,350],[878,350]])ch(...q,5);
 // serratura e cardini
 flat(box(1000,470,70,104),{t:.3,o:7,ot:1});for(const q of [[1010,482],[1060,482],[1010,562],[1060,562]])ch(...q,5);for(const y of [160,660])limb([[496,y,13],[496,y+36,13]],{t:.95,o:4});
 // luce da sotto
 flat('0,786 1600,786 1600,900 0,900',{t:.72,o:0,h:{a:2,gap:22,w:16,t:.3}});
 flat('512,778 1088,778 1088,790 512,790',{t:0,o:0});flat('512,792 1088,792 1270,900 330,900',{t:.12,o:0});smudge(800,794,340,40,.95,{rub:true});smudge(800,850,520,50,.6,{rub:true});for(const x of [612,968])smudge(x,800,30,24,.35);
 return ['La porta','Una porta di ferro chiusa vista dall’interno buio di una cella, con i chiodi e lo spioncino abbassato; la luce passa solo da sotto.']};

module.exports={V};
if(require.main===module){const dir=path.join(__dirname,'../../img/vignette'),k=Object.keys(V),who=process.argv.slice(2);
 for(const n of who.length?who:k){L.reset(803+k.indexOf(n)*37);const [t,d]=V[n]();render(n,t,d,{dir})}}
