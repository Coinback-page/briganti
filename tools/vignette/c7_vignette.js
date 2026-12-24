// Capitolo 7, vignette 1600x900. Uso: node tools/vignette/c7_vignette.js [nome...]  -> img/vignette/<nome>.svg
const path=require('path'),C=require('./c7_lib'),{F,S,L,wash,box,bk,horse,terra,visi,crocco,nuca,mantello,tronco,chioma,erba,albero,scarf,rowOf,scarpa,gambe,giacca,petto,divisa,pecora,donna,busto,testaD,schioppo,masso,buca,cartuccia,ginocchio,ragazzo,masseria,muretto,lontano}=C;
const {rnd,at,shape,flat,limb,sleeve,ell,line,lines,seg,cut,smudge,soft,group,render,under}=L,{hand,head,body,T,M}=S;
const V={};
const notte=(y,a=.72,b=.6)=>{flat(box(0,0,1600,y+10),{t:a,o:0,h:{a:-4,gap:26,w:22,t:a-.12}});flat(box(0,y,1600,900-y),{t:b,o:0,h:{a:2,gap:22,w:18,t:b-.1}})};
const cape=(t,o=4)=>({t,o,h:[{a:84,gap:12,w:7,t:Math.min(.85,t*.75)}]});
// uomo seduto col mantello, di profilo verso il fuoco
const lato=(x,y,s,f,o={})=>{smudge(x,y+6,44*s,9*s,.7);group(5,()=>at(x,y,s,()=>terra({cloth:F.dk,legs:F.dk,k:[30,-40],f:[40,-5],k2:[25,-43],f2:[33,-5],arm:'6,-58,8 22,-40,7 40,-42,4.6',mid(){shape('-4,-70! -15,-60 -21,-34 -25,0! 6,3 18,-4! 14,-30 16,-52 9,-66!',cape(o.t||.7,3.5))},...o}),{flip:f}))};

V.c7_inverno=()=>{
 notte(470,.56,.6);smudge(1250,240,420,200,.5,{rub:true});smudge(240,260,380,200,.5,{rub:true});
 // imbocco della grotta
 group(5,()=>{shape('360,492! 420,360 520,250 600,190 700,120 860,96 1010,120 1130,190 1200,280 1290,370 1330,492!',{t:.5,o:6,h:[{a:58,gap:17,w:20,t:.56},{a:70,gap:16,w:18,t:.66,r:[.62,1]}]});lines(['520,250 560,350 520,470','600,190 640,250','700,122 720,200','1010,122 990,210 1040,250','1130,190 1090,300 1130,400 1100,470','440,360 480,420','1200,290 1170,350 1230,440'],7,.92,.75);
  shape('650,488! 654,380 706,290 800,246 910,254 990,316 1022,400 1026,488!',{t:.96,o:7})});
 // alberi nudi
 for(const [x,w,h,l] of [[60,30,640,20],[210,20,560,-14],[330,16,520,10],[430,12,470,-10],[1270,16,520,16],[1390,24,580,-18],[1530,34,660,-26]])albero(x,520,h,w,{t:.93,lean:l,rami:3});
 smudge(800,640,520,170,.95,{rub:true});smudge(800,610,300,110,.8,{rub:true});smudge(800,460,300,90,.35,{rub:true});
 // di fronte, oltre la buca
 for(const [x,y,s,o] of [[640,560,2.35,{t:.6,hat:'cone',look:2}],[936,560,2.4,{t:.68,hat:'larga',beard:1,look:-2}]]){smudge(x,y+4,90,14,.6);group(4,()=>at(x,y,s,()=>mantello({view:'front',...o})));smudge(x,y-2.3*82,54,40,.6)}
 lato(448,716,3.1,false,{hat:'cone',t:.74});lato(1156,716,3.1,true,{face:visi.larga,beard:'dark',t:.66});
 smudge(800,690,330,70,.9,{rub:true});buca(800,690,1.35);
 for(const [x,y] of [[640,500],[936,500]])smudge(x,y,60,26,.5,{rub:true});
 // uno di spalle, in primo piano, di lato
 group(7,()=>at(1040,872,3.7,()=>mantello({hat:'cap',t:.8,look:-2})));
 lines(rowOf(26,()=>{const x=80+rnd()*1440,y=790+rnd()*70;return [[x,y],[x+16+rnd()*20,y-6+rnd()*12]]}),4,.92,.6);
 return ['Fuochi piccoli','Un bosco spoglio di notte; pochi uomini accovacciati intorno a un fuoco basso, acceso dentro una buca, e dietro di loro l’imbocco buio di una grotta.']};

// forchetta: denti a destra; storta = un dente piegato
const forchetta=(x,y,s,rot,storta)=>at(x,y,s,()=>{limb('-110,0,8 -60,0,5 10,0,4',{t:.12,o:4});shape('8,-6! 24,-18 44,-18! 44,18! 24,18 8,6!',{t:.12,o:4});for(const d of [-14,-5,5,14])limb(storta&&d===-14?'42,-14,3 62,-17,3 82,-32,2.6':`42,${d},3 88,${d},2.4`,{t:.08,o:3})},{rot});
V.c7_cucina=()=>{
 flat(box(0,0,1600,900),{t:.66,o:0,h:[{a:86,gap:28,w:28,t:.56},{a:3,gap:80,w:8,t:.75}]});
 smudge(830,420,620,430,.95,{rub:true});smudge(830,440,300,260,.7,{rub:true});
 // rami appesi e mensola
 line('520,86 1180,86',12,.9);for(const [x,r] of [[770,40],[880,50],[1000,36]]){seg(x,90,x,140,5);ell(x,140+r,r,r,{t:.42,o:5,h:{a:60,gap:9,w:8,t:.6,r:[.5,1]}});ell(x-r*.3,140+r*.7,r*.24,r*.3,{t:.08,o:0})}
 // sedia impagliata con la giubba stesa ad asciugare: la spalliera resta visibile sopra e in mezzo
 group(6,()=>{for(const x of [130,322]){limb([[x,268,12],[x-4,860,13]],{t:.42,o:5});ell(x,262,15,17,{t:.42,o:5})}limb('128,304,14 324,304,14',{t:.42,o:5});limb('128,352,10 324,352,10',{t:.42,o:5});
  shape('112,346! 180,338 276,338 344,346! 352,470 346,690! 300,704 226,690 160,706 108,690! 104,470',{t:.6,o:5,h:[{a:87,gap:17,w:9,t:.72},{a:88,gap:14,w:20,t:.74,r:[0,.26]}]});
  shape('174,340! 226,372 280,340! 268,324 186,324!',{t:.86,o:4});line('226,372 232,520 224,694',5,.95);for(let i=0;i<6;i++)for(const d of [-28,28])ell(228+d,410+i*46,6,6,{t:0,o:2.5});
  // maniche vuote, piegate sul davanti
  shape('112,348! 78,390 66,500 84,600! 128,604! 126,500 140,400!',{t:.52,o:5,h:{a:86,gap:14,w:8,t:.68}});shape('344,348! 372,396 384,480 366,566! 322,560! 334,470 318,400!',{t:.52,o:5,h:{a:86,gap:14,w:8,t:.68}});line('80,572 128,578',6,.12,.9);line('324,534 370,542',6,.12,.9);
  for(const [x,d] of [[134,-1],[322,1]]){shape([[x-34,344],[x+34,344],[x+36,360],[x-36,360]],{t:.04,o:4});lines([0,1,2,3].map(i=>[[x-26+i*17,360],[x-26+i*17,376]]),4,.15,.9)}});
 // don Ignazio, in panciotto, tovagliolo al collo
 group(7,()=>at(560,316,1.8,()=>{body({t:.06,o:3,h:{a:84,gap:14,w:14,t:.3,r:[0,.4]}},{w:1.08,hem:260});
  shape('-52,34! -20,30 18,110 44,30 58,34! 74,120 80,256! -76,260! -80,140',{t:.52,o:3.5,h:[{a:84,gap:14,w:7,t:.68}]});line('20,108 34,170 32,256',3.5);for(const y of [130,160,190,220])ell(24+(y-130)*.06,y,4,4,{t:.05,o:2});
  shape('-22,20! 10,34 38,18! 50,60 30,118 14,126 -8,110 -26,58',{t:0,o:3});lines(['-10,40 6,104','28,40 20,104'],3,.4,.7);
  head({hair:'greyr',beard:'whisk',old:1})}));
 // Crocco seduto col mantello
 group(8,()=>at(1130,376,1.8,()=>{body(giacca(.55),{w:.9,hem:240});petto(230,.24);
  shape('-20,16! -76,30 -112,120 -124,280! -50,280! -48,150 -18,64!',cape(.78));shape('30,18! 80,36 116,120 124,280! 70,280! 66,130 48,60!',cape(.78));limb('-20,22,8 12,44,8 40,20,7',{t:.85,o:0});
  at(0,0,1,()=>crocco(),{rot:8})},{flip:true}));
 // tavola con la tovaglia
 shape('250,632! 1430,632! 1600,900! 60,900!',{t:.04,o:5,h:{a:2,gap:30,w:14,t:.1}});lines(['420,640 380,900','1290,640 1350,900','760,800 750,900'],4,.35,.5);
 smudge(560,652,150,20,.45);smudge(1130,656,170,20,.5);
 // candela
 at(62,-34,1,()=>{smudge(806,702,70,14,.6);group(3,()=>{ell(806,694,46,13,{t:.4,o:4});limb('806,690,8 806,640,8',{t:.45,o:3.5});ell(806,636,20,6,{t:.4,o:3.5});flat('794,634 794,540 818,540 818,634',{t:.02,o:4});seg(806,540,806,530,3)});
 group(9,()=>shape('806,532 794,514 806,474 820,512',{t:0,o:3,ot:.7}));});
 // foglio, calamaio
 flat('880,700 1042,686 1084,772 906,792',{t:0,o:4.5});lines(['906,718 1030,707','912,734 1038,722','920,750 1010,742'],4,.4,.8);
 shape('1112,740! 1106,704 1122,692 1148,692 1164,704 1158,740!',{t:.9,o:3});
 // piatto, posate
 smudge(430,762,130,22,.35);ell(420,752,112,30,{t:.03,o:4.5});ell(420,750,70,17,{t:.1,o:3});forchetta(268,758,.8,-68,1);limb('560,790,6 586,740,5',{t:.55,o:3});limb('586,740,6 608,690,3',{t:.06,o:3});
 // braccio di Ignazio: indica il foglio
 group(4,()=>{at(900,692,1.5,()=>{shape('-26,-13! 0,-15 14,-8 18,4 8,14 -10,14 -26,9!',{t:.1,o:3});limb('10,-7,4.6 26,3,4.2 38,14,3.4',{t:.08,o:3});lines(['4,0 14,2','2,6 11,8'],2.4,.8,.7)},{rot:16});sleeve('690,432,34 770,566,31 862,676,22',{t:.05,o:3.5});soft(()=>shape('664,452 740,590 836,690 848,676 760,570 690,440',{t:.3,o:0}));limb('846,662,22 866,680,21',{t:.02,o:2.4})});
 // braccio di Crocco con la penna
 group(4,()=>{limb('1064,722,3 1096,650,3.4',{t:.2,o:2.5});shape('1092,656! 1090,610 1122,566 1136,560 1134,606 1106,654!',{t:.02,o:4});sleeve('1246,470,36 1258,640,34 1118,712,22',giacca(.55));at(1086,712,1.45,()=>hand(0,0,0,1),{flip:true,rot:4})});
 return ['La cucina di don Ignazio','Una cucina signorile a lume di candela: un galantuomo in panciotto indica un foglio a un uomo col mantello, seduto a tavola; sulla spalliera di una sedia una giubba da ufficiale.']};

// Zaccaria: rasato, dritto, mantello scuro buono chiuso con la mano davanti
const zaccaria=(lungo=430)=>{shape(`-22,16! -78,30 -112,110 -134,${lungo}! 0,${lungo+12} 126,${lungo}! 104,110 74,32 26,16!`,{t:.74,o:4,h:[{a:88,gap:22,w:9,t:.86},{a:88,gap:14,w:18,t:.84,r:[0,.3]}]});
 lines([`14,60 20,200 10,${lungo}`,`-60,90 -84,300 -90,${lungo}`,`72,100 92,300 92,${lungo}`],5,.96,.6);shape('-34,10! -10,34 20,46 44,14! 62,28 30,72 -8,64 -50,26',{t:.86,o:3.5});
 hand(20,96,196,1);shape('30,66! 58,70 70,100 60,124 32,116!',{t:.78,o:0});
 head({hair:'corti'})};
V.c7_prospero=()=>{
 wash('40,40 1560,40 1560,420 40,430',.2,-4,40);smudge(300,120,420,90,.4);smudge(1240,170,440,90,.35);
 shape('-20,430! 300,380 620,400 940,360 1300,390 1620,350! 1620,560! -20,560!',{t:.3,o:3,ot:.5,h:{a:10,gap:20,w:16,t:.24}});
 for(const [x,h,w,l] of [[120,360,13,10],[250,300,9,-8],[1360,310,10,10],[1500,390,15,-14],[720,230,6,4],[840,240,7,-6]])albero(x,480,h,w,{t:.55,lean:l,rami:3});
 flat('0,470 1600,470 1600,900 0,900',{t:.34,o:0,h:[{a:2,gap:28,w:22,t:.24},{a:-2,gap:56,w:7,t:.5}]});for(const [x,y,a] of [[640,560,110],[1420,640,120],[190,690,90]]){ell(x,y,a,a*.13,{t:.08,o:3,ot:.6});}
 // Vituccio, un po' indietro, guarda per terra
 smudge(1180,748,130,16,.7);group(6,()=>at(1180,266,.82,()=>{schioppo(84,560,1.12,-92);gambe(.44,{cioce:1,w:.86});body({t:.12,o:3.5},{w:.86,hem:262});soft(()=>shape('-70,60 -44,60 -40,250 -66,252',{t:.36,o:0}));line('8,40 14,254',3,.6,.6);
  at(10,10,1.04,()=>ragazzo({dark:.12}),{rot:26});sleeve('-62,56,21 -84,140,20 -72,226,15',{t:.12,o:3.5,h:{a:86,gap:12,w:12,t:.36,r:[0,.5]}});hand(-68,240,86,.8);sleeve('58,56,18 86,120,17 92,176,13',{t:.12,o:3.5});hand(93,186,84,.8)},{flip:true}));
 // Zaccaria
 smudge(400,800,170,20,.8);group(7,()=>at(400,220,.98,()=>{gambe(.42,{stivali:1});zaccaria(430);
  // corda nella mano
  sleeve('-84,90,20 -112,200,18 -98,300,14',{t:.7,o:3.5});hand(-94,314,84,.9);for(const r of [0,1,2])ell(-92+r*7,366+r*4,24-r*3,48-r*4,{o:7,ot:.05});line('-86,414 -72,470 -88,506',7,.05,1)}));
 // Prospero, mani legate davanti
 smudge(790,822,180,22,.8);group(8,()=>at(790,240,1,()=>{gambe(.5,{cioce:1});body(giacca(.46),{w:.94,hem:252});petto(240,.12);pecora(.98,262);head({hair:'greyr',beard:'grey',old:1});
  sleeve('-78,60,22 -96,150,20 -14,212,15',T(.46));sleeve('72,58,19 98,146,17 50,204,14',T(.42));hand(0,216,14,.95);at(48,214,.95,()=>hand(0,0,-10,1),{flip:true});
  for(const k of [0,1,2])limb(`${-20+k*7},${196+k*4},4 ${8+k*3},${224+k*5},4.4 ${44-k*5},${230+k*3},4 ${64-k*6},${200+k*4},4`,{t:.12,o:3});line('24,236 30,290 22,320',5,.55)}));
 // secchio coperto e sacco di pane
 smudge(1010,836,190,16,.8);group(5,()=>at(0,-22,1,()=>{flat('950,742 1050,742 1038,850 962,850',{t:.5,o:5,h:{a:88,gap:15,w:7,t:.68}});line('954,770 1046,770',6,.92);line('960,822 1040,822',6,.92);shape('938,748! 940,726 970,716 1004,712 1036,718 1060,730 1064,752! 1050,784! 1030,756 1000,776 976,754 952,780!',{t:.02,o:4});line('950,742 960,690 1000,672 1040,690 1050,742',5,.85)}));
 smudge(600,830,120,14,.7);group(5,()=>at(-20,-22,1,()=>{for(const [x,y,a,b,q] of [[598,742,34,24,-24],[640,728,36,25,12],[668,752,30,22,40]]){ell(x,y,a,b,{t:.46,o:4.5,h:{a:30,gap:9,w:6,t:.6,v:[.4,1]}},q);line([[x-14,y-4],[x+8,y-10]],4,.1,.8)}
  shape('556,772! 576,752 600,768 628,756 656,770 690,754! 700,800 720,836 706,852! 620,858 544,852! 532,834 556,806',{t:.08,o:5});soft(()=>shape('552,776 580,768 572,820 590,850 546,848 538,830',{t:.36,o:0}));lines(['600,772 594,812 604,846','656,776 664,816 652,848','690,770 684,800','556,776 586,790 640,784 688,770'],4,.6,.7)}));
 return ['Prospero','Un pastore sui cinquant’anni, le mani legate davanti, in piedi tra due uomini armati; per terra un secchio e un sacco di pane.']};

// coperta di lana sulle spalle, chiusa davanti con la mano, orlo a frange
const coperta=()=>{shape('-24,14! -70,26 -104,84 -128,210 -144,300! -70,334 -14,300! 0,210 14,110 18,60! 30,120 48,210 66,276! 92,270 112,236! 100,110 70,32 28,14! 4,40',{t:.2,o:4});soft(()=>{shape('-104,90 -70,60 -84,200 -92,316 -136,300',{t:.46,o:0});shape('-10,70 14,70 6,170 -12,290 -26,290',{t:.42,o:0})});
 lines(['-134,264 -72,296 -16,266','-130,246 -70,278 -14,248'],5,.72,.8);lines(['58,240 82,238 106,210'],5,.72,.8);lines(rowOf(9,i=>[[-138+i*14,304+Math.sin(i/8*3.1)*28],[-140+i*14,322+Math.sin(i/8*3.1)*28]]),3.5,.8,.8);lines(['-56,40 -84,130 -96,230','-26,40 -46,150 -52,250','60,50 78,140 84,230'],4,.7,.6)};
V.c7_campo=()=>{
 // tramonto a sinistra, buio a destra
 flat(box(0,0,1600,520),{t:.24,o:0,h:{a:-3,gap:30,w:28,t:.17}});flat(box(0,510,1600,390),{t:.34,o:0,h:{a:2,gap:24,w:20,t:.24}});
 smudge(420,430,460,150,.9,{rub:true});for(let i=0;i<4;i++)smudge(1430+i*40,430,360,620,.62);smudge(1250,120,520,160,.7);
 for(const [x,w,t] of [[40,44,.8],[190,24,.55],[330,18,.45],[520,20,.5],[700,26,.6],[1080,30,.75],[1230,40,.88],[1560,60,.95]])tronco(x,540+w*.5,w,-20,{t,lean:(rnd()-.5)*30});
 for(const [x,y,a,b,t] of [[120,50,220,70,.6],[480,20,240,60,.55],[840,36,240,66,.66],[1200,30,260,80,.8],[1500,60,220,90,.9]])chioma(x,y,a,b,t);
 // cavallo e Filomena
 smudge(960,756,330,24,.8);group(6,()=>horse(960,752,2.85,{t:.46,flip:true}));
 smudge(590,790,130,16,.7);group(7,()=>at(590,300,.8,()=>{donna({skirt:.55,ap:0});body(giacca(.62),{w:.8,hem:214});flat('-6,18 16,56 32,16 34,60 20,96 8,80',{t:.05,o:3});limb('-26,18,9 6,36,10 34,18,8',{t:.16,o:3});at(0,2,.94,()=>head({hair:'raccolti'}));
  sleeve('-64,56,20 -88,136,18 -58,206,14',T(.62));hand(-48,212,30,.8);sleeve('58,54,18 104,72,16 150,34,13',T(.56));hand(164,24,-30,.85)}));
 line('728,322 716,342 712,420 726,520',5,.95);
 // Giuseppina in ginocchio sulla coperta
 smudge(340,806,350,24,.6);flat('70,744 640,736 720,828 40,836',{t:.2,o:5});lines(['66,764 656,756','48,812 706,804'],8,.55,.7);
 group(7,()=>at(262,474,.86,()=>ginocchio({testa:()=>at(8,4,.94,()=>{head({mouth:1});at(0,17,1,scarf)},{rot:20}),bracci(){sleeve('4,62,18 60,160,16 150,226,13',{t:.06,o:3.5,h:{a:50,gap:12,w:12,t:.3,r:[0,.5]}});hand(164,238,40,.85);sleeve('66,76,16 130,170,15 214,268,12',{t:.06,o:3.5});hand(226,284,50,.85)}})));
 for(let i=0;i<8;i++)cartuccia(452+i*29,764,.85,-82);for(let i=0;i<4;i++)cartuccia(452+i*29,810,.85,-82);
 // Maria Giovanna, di lato, ascolta verso il buio
 smudge(1390,560,150,300,.75,{rub:true});smudge(1390,810,130,16,.7);
 group(7,()=>at(1390,286,.84,()=>{donna({skirt:.5,ap:0,corp:.4});
  coperta();
  hand(26,120,190,.8);at(0,2,.94,()=>{head({mouth:1});at(0,17,1,scarf)},{rot:-6})}));
 return ['Quando le bande si univano','Tre donne in un accampamento nel bosco: una conta cartucce su una coperta, una tiene un cavallo per la briglia, una ascolta verso il buio.']};

V.c7_catapano=()=>{
 wash('40,40 1560,40 1560,300 40,310',.16,-2,42);smudge(1200,300,520,120,.8,{rub:true});smudge(360,110,460,90,.4);
 shape('-20,330! 200,306 420,318 640,292 900,312 1200,300 1620,316! 1620,380! -20,380!',{t:.34,o:0,h:{a:4,gap:16,w:14,t:.26}});
 flat('0,350 1600,340 1600,900 0,900',{t:.17,o:0,h:[{a:1,gap:30,w:24,t:.12},{a:-1,gap:64,w:7,t:.32}]});line('0,352 800,344 1600,342',4,.6,.6);
 // strada bianca
 shape('1620,398! 1300,404 1060,424 880,462 760,520 640,612 560,720! 900,720! 900,620 940,540 1050,476 1240,438 1620,424!',{t:0,o:4,ot:.55});
 // la fila lontana dei cavalleggeri
 for(let i=0;i<9;i++){const u=i/8,x=1500-u*380,y=412+u*36,s=.2+u*.09;smudge(x,y+1,26*s*4,3,.5);lontano(x,y,s,true)}smudge(1520,398,90,16,.5,{rub:true});
 // la masseria
 smudge(430,536,430,22,.55);group(4,()=>masseria(170,530,.86,{t:.14}));muretto(20,560,560,592,26,13,2,.22);erba(30,40,1560,610,690,14,.7);
 // muretto in primo piano e schiene
 muretto(-20,800,1620,790,56,15,3,.24);
 for(const [x,y,s,o] of [[250,900,3.6,{hat:'larga',t:.72,look:2}],[520,924,3.7,{hat:'cone',t:.6,look:3}],[1010,926,3.8,{hat:'larga',t:.8,look:2}],[1290,900,3.5,{hat:'cap',t:.6,look:1}]])group(7,()=>at(x,y,s,()=>mantello(o)));
 // canne dei fucili appoggiate, ferme
 for(const [x,y,X,Y] of [[380,900,410,650],[1140,900,1166,660]]){limb([[x,y,8],[X,Y,4.5]],{t:.92,o:2})}
 return ['Masseria Catapano, 12 marzo 1863','Una masseria isolata nella pianura, all’alba; sulla strada, lontano, una fila di soldati a cavallo; in primo piano, dietro un muretto, le schiene di alcuni uomini.']};

V.c7_manifesto=()=>{
 notte(520,.7,.56);for(const [x,w] of [[60,60],[250,34],[430,26],[980,28],[1160,40],[1350,30],[1540,62]])tronco(x,540+w*.4,w,-20,{t:.84,lean:(rnd()-.5)*24});for(const [x,a] of [[150,240],[520,260],[900,240],[1300,280]])chioma(x,24,a,70,.84);
 smudge(780,560,640,380,.92,{rub:true});smudge(780,700,520,150,.8,{rub:true});
 // la folla in fondo: sagome
 const h=['larga','cone','cap'];for(const [x,y,sc,k] of [[300,640,2.5,2],[492,626,2.4,0],[590,640,2.5,1],[866,630,2.45,1],[962,642,2.55,0],[1062,628,2.4,2],[1276,640,2.5,0]])group(4,()=>at(x,y,sc,()=>{for(const q of [-1,1]){limb(`${q*9},-86,10 ${q*10},-40,7.4 ${q*10},-8,5`,{t:.78,o:0});shape(`${q*10-6},-9! ${q*10+6},-9! ${q*10+q*10},1! ${q*10-q*6},2!`,bk)}shape('-9,-149! -21,-144 -26,-132 -24,-72! 24,-72! 26,-132 21,-144 9,-149!',{t:.64,o:0});for(const q of [-1,1])line(`${q*18},-126 ${q*17},-78`,3,.85,.8);
  if(k!==2)line('27,-70 31,-196',5,.9,1);at(0,-148,1,()=>{nuca(h[k]);shape('-7,-16! 7,-16! 7.5,-6 0,1 -7.5,-6',{t:.26,o:0});if(k)shape('-7,-9 0,-7 7,-9 5,1 0,4 -5,1',{t:.8,o:0})})}));
 smudge(780,470,520,90,.25,{rub:true});
 // uomini piu' vicini, in piedi, rivolti a lui
 const u=(x,y,s,f,fn)=>{smudge(x,y+584*s,140*s,16*s,.7);group(6,()=>at(x,y,s,fn,{flip:f}))};
 const uomo=(o)=>()=>{gambe(o.l||.44,{cioce:o.c,stivali:!o.c});if(o.f)schioppo(-104,300,1,-78);body(giacca(o.t),{w:o.w||.94,hem:226});petto(214,o.v||.16);if(o.cape)shape('-22,16! -80,32 -112,120 -128,400! -44,410! -44,150 -16,60!',cape(.76));head(o.h);sleeve('-74,56,22 -104,136,19 -92,214,15',T(o.t));hand(-88,228,84,.88);sleeve('64,56,18 88,130,16 80,206,13',T(o.t));hand(80,218,84,.85)};
 u(400,296,.8,false,uomo({t:.56,c:1,f:1,h:{hat:'cone',hair:'dark',beard:'must'}}));
 u(1180,290,.8,true,uomo({t:.62,f:1,cape:1,h:{hat:'wide',hair:'dark',beard:'corta'}}));
 u(216,296,.88,false,uomo({t:.66,cape:1,h:{hair:'corti',beard:'whisk'}}));
 u(1370,282,.9,true,uomo({t:.5,c:1,f:1,h:{hat:'cone',hair:'dark',beard:'stub'}}));
 // Crocco, col foglio
 smudge(740,440,230,300,.4,{rub:true});smudge(720,826,170,20,.8);
 group(9,()=>at(700,222,1.02,()=>{gambe(.42,{stivali:1});
  shape('-24,18! -84,36 -124,140 -146,420! 40,430! 70,140 60,36 26,18!',cape(.78));body(giacca(.54),{w:.9,hem:232});petto(220,.24);shape('-20,16! -70,32 -106,130 -120,420! -58,424! -50,150 -22,60!',cape(.78));
  at(0,0,1,()=>crocco(),{rot:10});
  flat('84,14 176,0 192,128 98,144',{t:0,o:4.5});lines(['98,34 164,24','100,50 168,40','102,66 170,56','104,82 172,72','108,98 174,88','110,114 150,108'],3.6,.35,.8);
  sleeve('58,58,18 104,150,16 132,132,12',T(.5));hand(136,122,-60,.8);sleeve('-66,64,22 -40,168,19 70,150,14',T(.58));hand(88,142,-14,.92)}));
 // fuoco basso
 smudge(960,800,260,90,.9,{rub:true});C.fuoco(960,816,1.9,.9);
 return ['Il foglio','Un uomo con la barba legge un foglio stampato alla luce di un fuoco; intorno, in piedi, uomini armati che lo guardano in silenzio.']};

V.c7_rionero=()=>{
 flat(box(0,0,1600,480),{t:.24,o:0,h:{a:87,gap:34,w:32,t:.17}});flat(box(0,470,1600,430),{t:.4,o:0,h:{a:2,gap:28,w:22,t:.3}});line('0,472 1600,472',7);line('0,78 1600,78',9,.7,.7);smudge(1420,200,340,320,.5);
 // finestra
 flat(box(150,110,190,290),{t:0,o:9});seg(245,110,245,400,8);lines(['150,206 340,206','150,304 340,304'],7);smudge(300,330,420,300,.55,{rub:true});
 // bandiera appoggiata al muro
 limb('716,468,7 612,92,6',{t:.7,o:4});ell(610,84,8,12,{t:.3,o:4});
 group(4,()=>{shape('624,112! 690,176 726,270 716,404! 700,410 682,392! 694,290 664,196!',{t:.42,o:4.5});shape('620,112! 664,190 694,290 684,394! 668,384 650,366! 660,290 648,206!',{t:0,o:4.5});shape('616,110! 640,176 660,280 652,366! 634,358 618,336! 622,240!',{t:.7,o:4.5})});lines(['640,240 640,330','706,260 704,380','676,280 670,372'],3.5,.6,.6);
 // il generale a capotavola
 group(5,()=>{flat(box(724,200,152,260),{t:.62,o:5});at(800,298,.98,()=>generale())});
 // tavola
 shape('668,470! 932,470! 1250,900! 350,900!',{t:.03,o:6,h:{a:2,gap:34,w:16,t:.09}});smudge(800,484,120,16,.5);
 // ufficiali a sinistra, uomini col mantello a destra
 const off=(x,y,s,o)=>group(6,()=>at(x,y,s,()=>{divisa(.64,.92,330);head(o);sleeve('-74,58,22 -104,160,19 -98,340,15',T(.64));sleeve('62,56,19 96,140,17 142,196,13',T(.6));hand(158,204,20,.85)}));
 const bri=(x,y,s,o,t,pet)=>group(6,()=>at(x,y,s,()=>{body(giacca(.5),{w:.92,hem:330});petto(300,pet||.14);shape('-22,16! -80,30 -114,120 -128,330! -40,330! -40,150 -16,60!',cape(t));shape('30,18! 78,34 110,120 116,220! 76,330! 64,130 46,60!',cape(t));head(o);sleeve('70,70,18 104,150,17 142,200,13',T(.5));hand(156,206,20,.88)},{flip:true}));
 off(556,322,.94,{hair:'corti',beard:'must'});bri(1040,322,.94,{hat:'cone',hair:'dark',beard:'must'},.7);
 off(452,352,1.24,{hair:'dark',beard:'whisk'});bri(1150,352,1.24,{hat:'wide',hair:'dark',beard:'corta'},.8);
 off(290,404,1.68,{hair:'corti',beard:'baffoni'});bri(1316,404,1.68,{hat:'cone2',hair:'dark',beard:'stub'},.74);
 // piatti, bottiglie, bicchieri
 const piatto=(x,y,s)=>{ell(x,y,46*s,13*s,{t:.02,o:4});ell(x,y-1,28*s,7*s,{t:.12,o:2.5})},bott=(x,y,s)=>{smudge(x+6,y,30*s,7*s,.6);shape([[x-15*s,y],[x-15*s,y-52*s],[x-6*s,y-74*s],[x-6*s,y-104*s],[x+6*s,y-104*s],[x+6*s,y-74*s],[x+15*s,y-52*s],[x+15*s,y]].map((q,i)=>{if([0,3,4,7].includes(i))q.c=true;return q}),{t:.78,o:3});cut([[x-8*s,y-44*s],[x-8*s,y-14*s]],3.5*s,.7)},bic=(x,y,s)=>flat([[x-10*s,y-30*s],[x+10*s,y-30*s],[x+8*s,y],[x-8*s,y]],{t:.2,o:3});
 flat('770,486 836,484 842,504 768,506',{t:0,o:3.5});
 piatto(752,522,.7);piatto(852,522,.7);piatto(706,602,1.05);piatto(904,602,1.05);piatto(662,738,1.4);piatto(950,738,1.4);bott(800,580,.9);bott(808,676,1.1);bic(712,552,.8);bic(888,552,.8);bic(660,656,1.1);bic(946,660,1.1);bic(590,820,1.5);bic(1016,822,1.5);
 group(3,()=>{shape('748,798! 762,776 812,770 848,782 856,802! 802,814',{t:.4,o:4.5,h:{a:20,gap:10,w:5,t:.55}});lines(['778,778 784,792','806,774 812,790'],4,.1,.8)});
 return ['Rionero, settembre 1863','Una lunga tavola apparecchiata in una sala: da un lato ufficiali in uniforme, dall’altro uomini col mantello e il cappello in testa; una bandiera appoggiata al muro.']};
// il generale Fontana: capelli grigi, baffi e favoriti grigi, spalline
const generale=(hem=230)=>{divisa(.62,.96,hem);for(const s of [-1,1])lines(rowOf(6,i=>[[s*(62+i*5),52],[s*(64+i*5),70+i]]),3.5,.15,.9);head({hair:'greyr',beard:'grigi',old:1})};

V.c7_posto_vuoto=()=>{
 notte(400,.7,.58);
 for(const [x,w] of [[90,40],[250,26],[410,34],[1300,30],[1460,46]])tronco(x,430+w*.4,w,-20,{t:.86,lean:(rnd()-.5)*26});
 for(const [x,y,a,b] of [[100,40,220,80],[430,20,260,76],[780,30,260,70],[1150,24,240,76],[1480,50,220,90],[620,110,150,40],[1330,116,170,44]])chioma(x,y,a,b,.82);
 smudge(800,560,660,260,.95,{rub:true});smudge(800,600,340,150,.7,{rub:true});
 // l'albero accanto al posto vuoto
 smudge(1120,300,170,330,.55,{rub:true});
 group(5,()=>tronco(1120,580,86,-20,{t:.74,lean:-22}));
 // il posto: terra illuminata, coperta piegata
 smudge(960,512,140,54,.9,{rub:true});smudge(956,540,100,16,.75);
 group(4,()=>{shape('872,528! 868,506 884,496 960,500 1030,490 1050,502 1046,526! 1000,536 930,532',{t:.32,o:4.5});shape('876,504! 872,484 890,474 960,478 1022,468 1044,480 1048,500! 1000,510 930,506',{t:.22,o:4.5});shape('884,480! 884,462 904,454 960,458 1010,450 1034,460 1038,478! 990,488 930,484',{t:.1,o:4.5});lines(['892,520 960,524 1036,514','894,497 960,500 1036,490'],3.5,.75,.7);for(const x of [998,1012])line([[x,452],[x+5,484]],5,.5,.7);lines(rowOf(6,i=>[[884+i*9,530],[882+i*9,542]]),3.5,.7,.8)});
 // il cerchio
 for(const [x,y,s,o] of [[486,504,2.2,{t:.62,hat:'cap',look:2}],[640,480,2.15,{t:.52,hat:0,look:2}],[790,476,2.2,{t:.66,hat:'larga',beard:1,look:1}]]){smudge(x,y+4,84,13,.6);group(4,()=>at(x,y,s,()=>mantello({view:'front',...o})))}
 lato(330,640,2.8,false,{face:visi.larga,beard:'dark',t:.72});lato(1290,670,2.9,true,{hat:'cone',beard:'mous',t:.6});
 smudge(800,650,330,70,.9,{rub:true});buca(830,650,1.25);
 for(const [x,y,s,o] of [[350,866,3.5,{hat:'cap',t:.72,look:2}],[566,890,3.6,{hat:'larga',t:.8,look:2}],[1130,876,3.5,{hat:'cone',t:.7,look:-2}]])group(7,()=>at(x,y,s,()=>mantello(o)));
 // foglie cadute
 for(let i=0;i<22;i++){const x=80+rnd()*1440,y=560+rnd()*290;if(Math.abs(x-800)<260&&y<760)continue;ell(x,y,7,3.5,{t:.8,o:0},rnd()*60-30)}
 return ['Il posto vuoto','Uomini seduti in cerchio intorno a un fuoco basso, nel bosco; tra due di loro uno spazio vuoto, con una coperta piegata per terra.']};

module.exports={V,zaccaria,generale,forchetta,cape,coperta};
if(require.main===module){const dir=path.join(__dirname,'../../img/vignette'),k=Object.keys(V),chi=process.argv.slice(2);
 for(const n of chi.length?chi:k){L.reset(711+k.indexOf(n)*37);const [t,d]=V[n]();render(n,t,d,{dir})}}
