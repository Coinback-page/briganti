// Capitolo 7, schede 800x800. Uso: node tools/vignette/c7_schede.js [id...]  -> img/schede/<id>.svg
const path=require('path'),C=require('./c7_lib'),{F,S,L,wash,box,bk,horse,terra,cavaliere,tronco,chioma,erba,albero,scarf,rowOf,scarpa,gambe,giacca,petto,divisa,pecora,donna,busto,testaD,schioppo,masso,cartuccia,ginocchio,ragazzo,masseria,muretto,lontano}=C;
const {zaccaria,generale,cape,coperta}=require('./c7_vignette');
const {rnd,at,shape,flat,limb,sleeve,ell,line,lines,seg,cut,smudge,soft,group,render}=L,{hand,head,body,T,M}=S;
const R={};
const notte=(t=.66)=>flat(box(0,0,800,800),{t,o:0,h:{a:-4,gap:26,w:24,t:t-.1}});
const terreno=(y,t,a=2)=>flat(box(0,y,800,800-y),{t,o:0,h:{a,gap:22,w:18,t:t+.07}});
const cielo=(t=.14,y=420)=>{wash([[40,40],[760,40],[760,y],[40,y+8]],t,-4,38);smudge(560,130,250,70,.3)};
// foglio a stampa: titolo e righe grigie
const stampa=(p,n=9)=>{const [a,b,c,d]=p,q=(u,v)=>[a[0]+(b[0]-a[0])*u+(d[0]-a[0])*v+(a[0]-b[0]+c[0]-d[0])*u*v,a[1]+(b[1]-a[1])*u+(d[1]-a[1])*v+(a[1]-b[1]+c[1]-d[1])*u*v];
 flat(p,{t:.02,o:5});line([q(.22,.1),q(.78,.1)],11,.55,.85);line([q(.34,.17),q(.66,.17)],6,.5,.8);for(let i=0;i<n;i++){const v=.26+i*(.62/n);line([q(.1,v),q(i%4===3?.62:.9,v)],4.5,.45,.75)}};

R.c7_manutengolo=()=>{
 notte(.5);smudge(120,200,260,400,.8);for(const [x,w] of [[560,20],[630,30],[730,44],[490,14]])tronco(x,506,w,-20,{t:.86});terreno(500,.56);smudge(700,640,260,160,.6);chioma(640,20,260,60,.88);smudge(420,630,300,110,.7,{rub:true});smudge(420,470,200,120,.35,{rub:true});
 group(4,()=>{limb('170,190,40 300,100,24 470,70,14',{t:.82,o:4});tronco(180,660,120,-20,{t:.82,lean:-16})});shape('100,640! 40,700 -20,720! -20,800! 60,800!',{t:.8,o:3});
 smudge(440,712,210,26,.9);
 group(5,()=>{shape('272,560! 600,560! 582,650 548,704! 326,704! 290,650',{t:.42,o:6});for(let i=0;i<4;i++)for(let k=0;k<11;k++){const y=584+i*32,u=(k+.5)/11,w=316-i*26,x=436-w/2+u*w;line([[x-w/26,y+(k+i)%2*7],[x,y-6+(k+i)%2*14],[x+w/26,y+(k+i)%2*7]],7,(k+i)%2?.75:.25,.8)}
  line('286,556 330,420 436,366 542,420 588,556',18,.82,1);line('290,548 336,424 436,374 538,424 582,548',5,.4,.8);
  // pani sotto il panno
  shape('262,574! 270,520 312,494 356,500 400,472 456,470 500,494 548,492 594,520 612,570! 596,612 560,584 520,628 470,586 420,632 372,586 326,616 296,584 270,606!',{t:.02,o:5});
  soft(()=>{shape('352,506 372,520 366,574 344,582',M(.3));shape('500,500 522,512 520,574 500,580',M(.3));shape('270,546 292,536 288,590 268,596',M(.32))});lines(['300,516 322,560','404,484 416,560 412,600','470,482 478,556','562,508 572,566'],4,.4,.7)});
 erba(18,60,740,720,772,22,.95);
 return ['Il manutengolo','Un cesto di pane coperto da un panno, lasciato di notte sotto un albero al margine di un bosco.']};

R.c7_taglia=()=>{
 for(let i=0;i<6;i++){const x=i*138-14;flat(box(x,-10,136,820),{t:.36+(i%3)*.05,o:6,h:[{a:89.5,gap:26,w:5,t:.6}]});smudge(x+130,400,18,420,.4)}for(const [x,y] of [[178,640],[618,250],[70,300],[720,560]]){ell(x,y,11,22,{t:.75,o:4});ell(x,y,22,38,{o:3})}
 for(const y of [70])for(let i=0;i<6;i++)ell(55+i*138,y,9,9,bk);
 smudge(420,380,250,300,.6);group(4,()=>stampa([[220,96],[574,82],[588,520],[232,536]],10));shape('588,520! 560,496 540,522!',{t:.3,o:4});
 for(const [x,y] of [[236,112],[560,98],[250,520]]){ell(x,y,11,10,bk);cut([[x-4,y-4],[x+1,y-5]],3,.8)}
 // borsa di cuoio appesa a un chiodo sotto l'avviso
 smudge(414,690,190,130,.5,{rub:true});smudge(414,752,130,18,.8);line('408,560 400,586 394,610',7,.92);line('408,560 420,586 430,610',7,.92);ell(408,556,11,11,bk);
 group(5,()=>{shape('366,600! 384,588 400,606 414,588 428,606 446,590 460,602! 450,628! 498,664 512,716 492,758 412,768 334,758 314,714 330,662 376,628!',{t:.5,o:6,h:{a:88,gap:13,w:18,t:.66,r:[0,.3]}});limb('370,628,7 414,634,7 456,628,7',{t:.85,o:0});lines(['392,650 372,700','418,650 420,712','444,648 466,696'],4,.75,.7);line('470,680 480,726',7,.15,.7);line('446,612 440,600',5,.2,.7)});
 for(const [x,y] of [[540,752],[572,764],[284,762]]){ell(x,y,19,8,{t:.03,o:4});}
 flat(box(0,768,800,40),{t:.7,o:5});
 return ['La taglia','Un avviso a stampa inchiodato a una porta, con sotto una borsa di monete; le scritte non si leggono.']};

R.c7_legge_pica=()=>{
 flat(box(0,0,800,300),{t:.5,o:0,h:{a:86,gap:28,w:28,t:.42}});smudge(120,120,260,240,.7,{rub:true});flat(box(0,290,800,510),{t:.5,o:0,h:[{a:-1,gap:24,w:20,t:.42},{a:-1,gap:70,w:6,t:.72}]});line('0,290 800,290',7);smudge(220,480,300,200,.45,{rub:true});
 smudge(420,690,280,40,.75);group(4,()=>stampa([[222,310],[566,300],[664,700],[160,716]],11));
 // sciabola di traverso: lama curva, elsa a destra in basso
 soft(()=>shape('66,398 280,470 480,568 600,640 590,664 460,596 260,496 62,420',M(.5)));
 group(4,()=>{shape('46,368! 160,392 300,440 440,506 590,592! 582,612! 430,532 290,466 150,414!',{t:.08,o:5});line('90,388 220,424 370,488 570,594',3.5,.6,.8);
  limb('588,602,15 640,634,16 700,676,18',{t:.8,o:4});for(let i=0;i<6;i++)line([[604+i*17,592+i*12],[590+i*17,622+i*12]],3.5,.25,.8);
  line('576,560 640,560 706,612 716,672',13,.3,1);line('576,560 640,560 706,612 716,672',4,.05,.9);limb('570,632,8 598,574,9 600,560,8',{t:.24,o:4});ell(712,684,18,15,{t:.24,o:4.5})});
 return ['La legge Pica','Un foglio di legge stampato su un tavolo, con sopra una sciabola posata di traverso.']};

R.c7_massari=()=>{
 flat(box(0,0,800,800),{t:.3,o:0,h:{a:87,gap:34,w:30,t:.22}});for(const x of [90,690]){flat([[x-34,0],[x+34,0],[x+34,640],[x-34,640]],{t:.2,o:5,h:{a:88,gap:18,w:8,t:.4,r:[.5,1]}})}smudge(420,260,280,280,.75,{rub:true});
 group(7,()=>at(390,216,1.3,()=>{shape('-26,18! -76,34 -100,80 -96,190 -120,470! 116,470! 96,190 98,70 66,34 30,18! 6,40',giacca(.7));shape('-8,20! 18,60 36,18! 40,90 34,200! 6,200! -4,110',{t:.3,o:3});flat('-8,18 18,54 36,16 28,96 12,98',{t:0,o:2.6});shape('4,22! 18,34 30,20! 30,38 6,40!',bk);
  head({hair:'dark',beard:'whisk'});sleeve('-76,58,24 -104,150,21 -24,188,16',T(.66));sleeve('68,58,21 112,140,19 112,170,15',T(.62));
  flat('-14,96 72,122 66,232 -24,204',{t:.06,o:4.5});flat('72,122 168,92 164,200 66,232',{t:.02,o:4.5});for(let i=0;i<5;i++)line([[82,142+i*18],[154,118+i*18]],3,.4,.7);lines(['-16,210 66,240 166,207','-14,216 66,247 166,214'],2.6,.7,.8);
  hand(-6,192,14,.95);at(152,184,.95,()=>hand(0,0,-10,1),{flip:true})}));
 smudge(400,700,460,170,.5);
 // colleghi: solo teste e spalle, di spalle
 for(const [x,y,s,h,t] of [[250,628,1.9,0,.7],[420,618,1.8,1,.66],[586,630,1.9,0,.72],[110,720,2.6,1,.82],[330,732,2.7,0,.8],[540,728,2.7,2,.84],[728,716,2.6,0,.8]])group(4,()=>at(x,y,s,()=>{shape('-8,2! -24,8 -34,22 -38,60! 38,60! 34,22 24,8 8,2!',{t,o:3});shape('-8,2! -7,-6 7,-6 8,2!',{t:.3,o:2});if(h===1){shape('-8.6,-8 -9,-18 0,-25 9,-18 8.6,-8 0,-4',{t:.42,o:2});ell(0,-20,5.4,4,{t:.18,o:0})}else shape('-8.8,-7 -9.4,-18 0,-26 9.4,-18 8.8,-7 0,-3',{t:.88,o:0});if(h===2)for(const q of [-1,1])ell(q*9.6,-12,2,4,{t:.3,o:2})}));
 return ['L’inchiesta Massari','Un signore in redingote legge da un fascicolo, in piedi; davanti a lui, in ombra, le teste dei colleghi seduti.']};

R.c7_domicilio=()=>{
 flat(box(0,0,800,590),{t:.17,o:0,h:{a:86,gap:36,w:34,t:.12}});flat(box(0,590,800,210),{t:.3,o:0,h:[{a:1,gap:30,w:24,t:.24},{a:1,gap:64,w:6,t:.5}]});line('0,590 800,590',7);
 // finestra
 flat(box(96,150,170,200),{t:0,o:9});seg(181,150,181,350,8);line('96,250 266,250',8);flat('84,350 278,350 284,372 78,372',{t:.3,o:5});shape('110,618! 330,618! 430,700! 170,700!',{t:.16,o:0});
 // porta chiusa
 flat(box(430,90,254,506),{t:.3,o:7});flat(box(450,112,214,484),{t:.58,o:6});for(const x of [521,593])seg(x,114,x,592,5,.9);for(const y of [180,500])flat(box(452,y,210,30),{t:.66,o:5});ell(636,366,10,10,{t:.1,o:5});shape('630,392! 642,392! 646,414! 626,414!',bk);
 for(const [x,y,w] of [[330,470,60],[60,480,70],[340,140,50]])line([[x,y],[x+w,y-3]],4,.5,.5);
 // fagotto piccolo
 smudge(360,690,130,20,.75);group(5,()=>{shape('330,596! 306,560 284,564 262,588! 290,590 326,614!',{t:.16,o:5});shape('352,594! 372,552 400,548 426,560! 398,574 362,608!',{t:.16,o:5});
  shape('258,690! 236,664 250,626 296,606 340,600 392,608 440,634 448,668 430,692! 340,702',{t:.1,o:6});soft(()=>{shape('250,640 300,614 296,690 258,684',M(.36));shape('352,612 392,624 420,690 380,694',M(.3))});
  lines(['336,612 300,640 276,680','340,614 330,650 332,696','348,612 380,644 392,692','354,608 404,628 434,656','330,608 286,620 256,646'],4,.6,.75);shape('322,596! 342,584 364,596! 362,614 342,622 324,614',{t:.24,o:5})});
 // scarpe
 smudge(560,706,130,16,.75);for(const [x,y] of [[500,676],[592,690]])group(4,()=>at(x,y,1,()=>{shape('-34,-50! 2,-52! 8,-26 44,-14 62,4 60,16! -36,16! -40,-14',{t:.68,o:5});flat('-40,14 64,14 64,24 -40,24',{t:.95,o:3});ell(-16,-50,18,7,{t:.95,o:4});lines(['2,-38 -10,-32','8,-26 -4,-20','18,-20 6,-12'],4,.15,.9)}));
 return ['Il domicilio coatto','Un fagotto e un paio di scarpe accanto a una porta chiusa, in una stanza nuda con una finestra.']};

R.c7_brigantessa=()=>{
 wash('40,40 760,40 760,620 40,620',.24,86,34);terreno(620,.4);smudge(400,320,330,260,.7,{rub:true});smudge(400,728,300,30,.85);
 // cavalletto
 for(const [a,b,c] of [[262,206,1],[548,600,1],[310,336,0],[500,474,0]])limb([[a,480,13],[b,726,13]],{t:c?.5:.74,o:5});limb('170,474,17 640,474,17',{t:.46,o:5});
 // sella: coperta, quartiere, seggio, arcioni alti
 group(7,()=>{shape('228,392! 400,400 580,384! 604,470 584,590! 420,606 250,594! 214,480',{t:.08,o:6});lines(['236,560 420,574 590,558','232,540 420,554 594,538'],6,.5,.8);
  shape('300,386! 420,410 520,380! 552,450 516,540 420,566 330,540 286,450',{t:.38,o:6});soft(()=>shape('300,396 420,420 520,390 530,420 420,450 296,424',M(.62)));line('316,430 340,520 420,548 500,520 526,430',3,.75,.7);
  shape('214,330! 208,286 226,262 254,268 272,306 330,358 430,366 494,330 512,250! 520,212 548,202 572,218 570,262 556,340 566,396! 470,426 330,430 232,404!',{t:.66,o:6});soft(()=>shape('232,300 252,290 300,356 420,392 520,366 540,240 560,240 548,390 430,420 260,400',M(.84)));line('276,322 334,372 430,380 502,346',6,.2,.7);
  line('430,540 434,634',9,.85);ell(434,666,32,34,{o:9,ot:.75});line('404,690 466,690',11,.75)});
 // fucile di traverso, appoggiato alla sella
 group(6,()=>schioppo(112,700,1.27,-37));
 // fazzoletto sull'arcione posteriore
 group(5,()=>{shape('190,300! 206,256 250,246 288,276 306,330! 312,400 296,452! 276,420 262,470 234,520! 218,470 196,440 172,456! 180,380',{t:.02,o:5});soft(()=>{shape('200,300 220,280 226,440 200,430',M(.3));shape('268,280 288,300 296,420 278,410',M(.28))});lines(['236,262 248,360 240,500','258,262 280,340 284,420'],4,.45,.7);lines(['186,420 220,444 238,488','270,430 300,416'],4,.6,.7)});
 // stivali in piedi, davanti
 for(const [x,y] of [[570,728],[656,742]])group(5,()=>at(x,y,1,()=>{shape('-34,-220! 26,-224! 28,-120 24,-62 40,-34 82,-18 88,4! -36,6! -34,-60 -40,-140',{t:.72,o:6});soft(()=>shape('-34,-200 -14,-204 -18,-60 -10,0 -36,0',M(.88)));ell(-4,-222,30,9,{t:.93,o:4});flat('-38,4 90,4 90,14 14,14 12,20 -38,20',bk);line('6,-190 8,-80',6,.3,.6);line('34,-32 64,-16',4,.3,.6)}));
 return ['La brigantessa','Un fazzoletto da testa, un fucile e un paio di stivali posati su una sella.']};

R.c7_cavalleggeri=()=>{
 cielo(.15,440);smudge(200,220,240,60,.3);flat(box(0,440,800,360),{t:.2,o:0,h:{a:1,gap:28,w:22,t:.14}});line('0,440 800,436',4,.7,.7);shape('356,440! 420,440! 660,800! 130,800!',{t:0,o:4,ot:.5});for(const x of [80,150,640,730])seg(x,440,x,420-(x%7)*3,5,.6,.7);
 smudge(400,744,170,22,.8);
 group(7,()=>{cavaliere(400,744,2.72,{t:.46,ct:.72,hat:0});at(400,744-2.72*206,2.94,()=>{shape('-10,-14! -10.5,-27 -6,-31.5 6,-31.5 10.5,-27 10,-14! 0,-12',{t:.7,o:3});cut('-9.4,-18.5 9.4,-18.5',2,.8);shape('-8,-6! -11,2 0,6 11,2 8,-6! 0,-3',{t:.85,o:2})});
  // mantello lungo che copre la groppa
  at(400,744,2.72,()=>{shape('-11,-207! -25,-200 -34,-176 -44,-128 -48,-104! -20,-98 0,-102 20,-98 48,-104! 44,-128 34,-176 25,-200 11,-207! 0,-203',{t:.72,o:4,h:[{a:86,gap:9,w:5,t:.82}]});lines(['-10,-196 -20,-150 -24,-102','10,-196 18,-150 24,-102','0,-196 1,-104','-26,-180 -38,-110'],4,.95,.6)});
  // sciabola nel fodero, al fianco sinistro
  at(400,744,2.72,()=>{line('-40,-116 -50,-84 -53,-48',7.5,.88,1);line('-41,-112 -50,-82 -53,-52',2,.15,.9);ell(-40,-119,4.6,4,{t:.12,o:3});line('-44,-122 -37,-130 -33,-124',3.4,.2,1)})});
 erba(22,60,300,600,770,20,.7);erba(18,560,750,560,770,20,.7);
 return ['I cavalleggeri','Un soldato a cavallo visto di spalle, col mantello, su una strada di pianura.']};

R.c7_tito=()=>{
 notte(.8);for(const [x,w] of [[90,44],[210,24],[650,34],[740,50]])tronco(x,760,w,-20,{t:.93});smudge(400,330,270,330,.75,{rub:true});smudge(690,400,200,400,.8);
 group(7,()=>at(376,300,1.62,()=>{shape('-50,180! 0,170 46,176! 96,270 110,330! -120,330! -90,260',{t:.6,o:3});busto(.45);coperta();hand(30,118,190,.95);
  at(0,2,.94,()=>{head({mouth:1});at(0,17,1,scarf)},{rot:-7})}));
 return ['Maria Giovanna Tito','Una giovane donna col fazzoletto in testa e una coperta sulle spalle, in piedi al buio, che ascolta.']};

R.c7_filomena=()=>{
 cielo(.12,520);flat(box(0,560,800,240),{t:.16,o:0,h:{a:2,gap:28,w:22,t:.12}});shape('-20,560! 200,500 420,528 620,480 820,520! 820,620! -20,620!',{t:.26,o:3,ot:.5});smudge(400,752,310,22,.7);
 const s=2.75,X=350,Y=752;
 group(6,()=>{horse(X,Y,s,{t:.38,walk:12});
  at(X-10,Y-s*204,.64,()=>{
   // veste raccolta sulla sella, gamba con lo stivale
   limb('56,320,22 84,420,18 78,494,14',{t:.84,o:3});shape('62,478! 94,478! 102,500 136,514 136,526! 60,526!',bk);
   shape('-44,190! 0,176 48,188! 108,226 128,300 118,392! 60,410 0,396 -60,360! -92,290 -76,230',{t:.56,o:3.5,h:[{a:70,gap:18,w:8,t:.66}]});lines(['20,210 70,280 76,390','-20,220 10,300 16,390'],4,.95,.5);
   body(giacca(.62),{w:.8,hem:214});flat('-6,18 16,56 32,16 34,60 20,96 8,80',{t:.05,o:3});limb('-26,18,9 6,36,10 34,18,8',{t:.16,o:3});at(0,2,.94,()=>head({hair:'raccolti'}));
   sleeve('-64,56,20 -98,130,18 -96,206,14',T(.62));hand(-92,220,84,.85)});
  // redini in una mano sola
  line([[X+66,Y-s*147],[X+s*66,Y-s*160],[X+s*108,Y-s*151]],4.5,.95);
  at(X-10,Y-s*204,.64,()=>{sleeve('58,54,18 98,130,16 118,176,13',T(.56));hand(124,188,30,.95)})});
 erba(20,60,740,740,775,20,.7);
 return ['Filomena Pennacchio','Una giovane donna a cavallo, coi capelli raccolti, che tiene le redini con una mano sola.']};

R.c7_giuseppina=()=>{
 wash('40,40 760,40 760,520 40,520',.2,-6,36);for(const [x,w] of [[110,30],[250,18],[660,24],[740,36]])tronco(x,520,w,-20,{t:.45});terreno(510,.3);smudge(420,300,260,220,.5,{rub:true});
 smudge(410,742,360,30,.7);flat('70,612 700,600 770,744 30,756',{t:.14,o:6});lines(['62,640 712,628','44,716 754,704'],9,.5,.7);
 group(7,()=>at(270,250,1.16,()=>ginocchio({lean:15,testa:()=>at(8,4,.94,()=>{head({mouth:1});at(0,17,1,scarf)},{rot:19}),bracci(){sleeve('6,62,18 66,160,16 154,238,13',{t:.06,o:3.5});soft(()=>shape('-6,70 14,64 80,170 60,180',M(.3)));hand(168,250,40,.9);sleeve('66,76,16 134,172,15 226,290,12',{t:.06,o:3.5});hand(238,306,50,.9)}})));
 for(let i=0;i<7;i++)cartuccia(486+i*36,664,1.05,-82);for(let i=0;i<8;i++)cartuccia(464+i*36,724,1.1,-82);
 return ['Giuseppina Vitale','Una giovane donna inginocchiata su una coperta, che mette in fila delle cartucce.']};

R.c7_schiavone=()=>{
 cielo(.14,500);shape('-20,500! 200,440 420,470 640,420 820,460! 820,600! -20,600!',{t:.24,o:3,ot:.5});terreno(560,.22);smudge(470,752,320,24,.75);
 group(6,()=>horse(408,734,2.6,{t:.34}));smudge(250,480,130,260,.55,{rub:true});
 group(8,()=>at(226,186,.93,()=>{gambe(.36,{stivali:1,w:1.02});body(giacca(.6),{w:.94,hem:196});petto(188,.2);shape('-70,180! 0,196 70,180! 72,216! 0,230 -72,216!',{t:.1,o:3.5,h:{a:4,gap:10,w:4,t:.4}});limb('-20,18,8 10,36,8 34,18,7',{t:.8,o:0});head({hair:'dark',beard:'must'});
  sleeve('62,56,19 104,120,17 132,176,13',T(.56));hand(142,186,40,.9);
  sleeve('-76,58,22 -100,140,19 -70,214,15',T(.6));
  // cappello tenuto in mano davanti alla coscia
  group(3,()=>{ell(-66,268,74,24,{t:.88,o:3},-14);shape('-104,262! -104,226 -84,206 -58,212 -34,200 -20,220 -18,246! -58,268',{t:.7,o:3})});hand(-62,232,60,.9)}));
 return ['Giuseppe Schiavone','Un giovane capobanda in giacca corta e stivali, il cappello in mano, accanto al cavallo.']};

R.c7_sacchitiello=()=>{
 flat(box(0,0,800,800),{t:.42,o:0,h:{a:86,gap:28,w:28,t:.34}});for(const [x,w] of [[60,60],[190,30],[420,34],[590,26],[740,66]])tronco(x,780,w,-20,{t:.82});chioma(160,20,260,80,.8);chioma(600,14,280,84,.84);smudge(400,380,330,280,.6,{rub:true});
 const fr=(o)=>()=>{schioppo(o.g?-104:110,330,1.02,o.g?-74:-106,!1);body(giacca(o.t),{w:1.04,hem:340});petto(320,o.v);shape('-30,18! -52,24 60,250 74,226!',{t:.86,o:2.5});head({hat:o.hat,hair:'dark',beard:o.b});sleeve('-84,60,25 -114,160,22 -100,262,17',T(o.t));hand(-96,278,84,1);sleeve('74,58,21 98,160,19 90,256,15',T(o.t));hand(90,272,84,.95)};
 group(7,()=>at(536,262,1.36,fr({t:.5,v:.2,hat:'cone2',b:'must'})));group(8,()=>at(254,300,1.46,fr({t:.62,v:.12,g:1,hat:'cone2',b:'must'})));

 return ['I Sacchitiello','Due uomini che si somigliano, coi fucili a tracolla, all’ingresso di un bosco.']};

R.c7_teodoro=()=>{
 wash('40,40 760,40 760,760 40,760',.3,-6,36);smudge(400,300,280,280,.6,{rub:true});shape('-20,560! 240,520 520,560 820,510! 820,820! -20,820!',{t:.4,o:4,h:{a:8,gap:22,w:14,t:.32}});for(let i=0;i<9;i++){const x=40+i*90;seg(x,560,x-4,470,8,.7,.8)}line('20,498 780,480',7,.7,.8);
 group(8,()=>at(400,290,1.56,()=>{body(giacca(.56),{w:.9,hem:340});petto(320,.3);group(3,()=>schioppo(-30,270,.84,-105));
  at(4,2,1,()=>head({hat:'cone2',hair:'dark',beard:'corta',gaunt:1,dark:.14}),{rot:9});
  sleeve('-74,60,22 -116,164,19 -70,236,15',T(.56));hand(-52,240,-8,1);sleeve('64,56,18 88,160,17 78,262,13',T(.52));hand(80,278,84,.9)}));
 return ['Caporal Teodoro','Un uomo sui quarant’anni, asciutto, con la barba corta e il fucile appoggiato alla spalla.']};

R.c7_michele_caruso=()=>{
 cielo(.16,560);smudge(180,300,260,60,.3);flat(box(0,560,800,240),{t:.22,o:0,h:{a:1,gap:28,w:22,t:.15}});line('0,560 800,556',4,.75,.8);
 for(const [x,s] of [[56,.3],[108,.32],[166,.3],[600,.3],[650,.32],[704,.3],[752,.33]]){smudge(x,578,30,4,.5);lontano(x,578,s)}
 smudge(390,748,290,22,.8);const s=2.6,X=374,Y=746;
 group(7,()=>{horse(X,Y,s,{t:.42});
  at(X-8,Y-s*204,.62,()=>{limb('50,300,26 90,390,20 84,500,14',{t:.8,o:3});shape('66,484! 98,484! 108,506 142,520 142,532! 64,532!',bk);
   body(giacca(.5),{w:.96,hem:240});petto(220,.14);
   shape('-26,16! -84,32 -124,120 -170,260 -230,372! -150,410 -60,420 10,392! 20,300 -20,180 -16,60!',cape(.8));shape('26,18! 78,34 108,110 120,230 104,330! 70,330! 60,150 46,60!',cape(.8));limb('-24,20,10 10,42,10 38,20,9',{t:.86,o:0});
   head({hat:'wide',hair:'dark',beard:'baffoni'})});
  line([[X+76,Y-s*140],[X+s*66,Y-s*158],[X+s*108,Y-s*151]],4.5,.97);at(X-8,Y-s*204,.62,()=>{sleeve('70,150,17 104,200,16 130,232,13',T(.46));hand(140,242,30,.95)})});
 erba(20,60,740,740,775,18,.7);
 return ['Michele Caruso','Un cavaliere col mantello fermo in una pianura vuota, la banda lontana dietro di lui.']};

R.c7_tortora=()=>{
 cielo(.15,480);shape('-20,470! 220,430 480,470 820,410! 820,820! -20,820!',{t:.26,o:4,ot:.6,h:{a:6,gap:26,w:18,t:.2}});for(const [x,y,s] of [[90,560,.8],[170,540,.7],[690,548,.8],[740,580,.9]])at(x,y,s,()=>F.sheep({graze:x%4}));
 smudge(400,330,250,240,.4,{rub:true});
 group(8,()=>at(396,300,1.6,()=>{body(giacca(.5),{w:1.2,hem:330});petto(320,.12);flat('-70,236 78,232 80,262 -72,266',{t:.9,o:3});pecora(1.18,320);head({hat:'wide',hair:'dark',beard:'stub'});
  sleeve('-98,64,29 -132,160,26 -60,226,20',T(.48));sleeve('90,62,24 124,160,22 62,226,17',T(.44));hand(-36,230,8,1.35);at(48,232,1.35,()=>hand(0,0,-8,1),{flip:true})}));
 return ['Donato Tortora','Un uomo robusto con la giacca di pelle di pecora e un cappello a tesa larga.']};

R.c7_bianchi=()=>{at(800,0,1,()=>{
 cielo(.12,470);flat(box(0,470,800,330),{t:.18,o:0,h:{a:1,gap:28,w:22,t:.12}});line('0,470 800,466',4,.6,.7);muretto(20,560,780,556,40,11,2,.2);smudge(440,752,330,24,.7);
 group(6,()=>horse(412,734,2.6,{t:.46}));smudge(240,460,130,250,.6,{rub:true});
 group(8,()=>at(222,190,.93,()=>{gambe(.3,{stivali:1});for(const s of [-1,1])line([[s*46,226],[s*44,372]],5,.85,.7);divisa(.6,.9,232);flat('-66,186 64,182 66,204 -68,208',{t:.05,o:3.5});flat('-4,180 24,180 24,210 -4,210',{t:.3,o:3});
  line('-60,206 -92,300 -110,420 -112,520',13,.82,1);line('-62,216 -91,304 -108,420',3,.15,.8);ell(-60,204,13,11,{t:.2,o:3.5});
  head({hair:'corti',beard:'must'});
  // si infila il guanto: una mano tira il polsino dell'altra
  sleeve('64,56,18 100,124,16 66,152,13',T(.56));sleeve('-74,56,22 -98,134,19 -20,150,14',T(.6));
  shape('0,136! 20,134 46,138 52,150 46,164 20,164 0,160!',{t:0,o:3.5});for(const q of ['40,140,5 62,128,4.6','44,146,5 70,140,4.6','44,153,5 70,153,4.6','42,160,5 62,166,4.4'])limb(q,{t:0,o:3});line('4,136 6,162',3,.6,.8);at(-8,152,.8,()=>hand(0,0,6,1))}));},{flip:true});
 return ['Giacomo Bianchi','Un giovane ufficiale di cavalleria in piedi accanto al cavallo, che si infila un guanto.']};

R.c7_fontana=()=>{
 flat(box(0,0,800,800),{t:.34,o:0,h:{a:87,gap:32,w:30,t:.26}});smudge(180,200,260,260,.6,{rub:true});smudge(700,240,200,300,.5);
 group(4,()=>{flat(box(246,150,300,420),{t:.6,o:7});flat(box(270,176,252,390),{t:.5,o:4,h:{a:45,gap:26,w:5,t:.65}});for(const x of [246,546])ell(x,146,17,19,{t:.6,o:5})});
 group(7,()=>at(396,268,1.62,()=>generale(300)));
 shape('-20,590! 820,590! 820,820! -20,820!',{t:.06,o:7,h:{a:2,gap:34,w:18,t:.1}});smudge(396,606,230,18,.5);
 flat('268,650 540,636 584,752 250,768',{t:0,o:5.5});for(let i=0;i<6;i++)line([[284-i*3,670+i*15],[(i===5?430:536)+i*6,658+i*15]],4,.42,.75);
 group(5,()=>{sleeve('270,356,40 232,500,36 300,650,27',T(.6));limb('294,634,29 306,656,28',{t:.03,o:4});at(346,680,1.75,()=>hand(0,0,8,1));sleeve('520,356,34 590,490,32 578,630,25',T(.58));limb('579,618,27 577,638,26',{t:.03,o:4});at(566,672,1.65,()=>hand(0,0,-60,1),{flip:true})});
 for(const [x,y] of [[90,690]]){ell(x,y,66,20,{t:.03,o:5});ell(x,y-2,40,11,{t:.12,o:3})}flat('676,596 728,596 722,672 682,672',{t:.16,o:5});
 return ['Il generale Fontana','Un generale seduto a capotavola, con una carta davanti e la mano ferma sopra.']};

R.c7_catapano=()=>{
 cielo(.1,380);smudge(260,120,260,60,.35);shape('-20,350! 200,326 420,344 640,316 820,336! 820,400! -20,400!',{t:.26,o:0});flat(box(0,380,800,420),{t:.14,o:0,h:[{a:1,gap:28,w:22,t:.1},{a:-2,gap:60,w:6,t:.28}]});
 shape('820,470! 640,480 560,520 520,600 420,700 330,820! 690,820! 690,720 690,620 720,560 820,530!',{t:0,o:4.5,ot:.6});
 smudge(330,560,320,22,.6);group(5,()=>masseria(112,556,.8,{t:.12}));muretto(20,652,470,650,34,8,2,.22);erba(34,40,440,690,770,20,.7);erba(12,710,780,600,770,20,.7);
 chioma(716,424,40,34,.5);limb('716,450,6 716,482,7',bk);
 return ['Masseria Catapano','Una grande casa di campagna isolata, con un muretto e una strada bianca che le passa accanto.']};

R.c7_prospero=()=>{
 cielo(.16,360);for(const [x,y,a,b] of [[590,96,34,30],[626,60,48,34],[690,34,60,30]])smudge(x,y,a*1.4,b*1.2,.5);
 flat(box(0,560,800,240),{t:.26,o:0,h:{a:2,gap:26,w:20,t:.2}});
 group(4,()=>{flat('170,590 170,250 690,250 690,590',{t:.24,o:6});flat('140,262 236,140 640,140 722,262',{t:.52,o:6,h:{a:64,gap:13,w:5,t:.74}});flat(box(560,104,48,66),{t:.34,o:5});flat(box(372,330,110,262),{t:.88,o:6})});
 for(let i=0;i<46;i++){const x=184+rnd()*480,y=272+rnd()*300;if(x>340&&x<500&&y>310)continue;shape([[x-20,y],[x-14,y-10],[x+10,y-11],[x+20,y],[x+10,y+9],[x-14,y+9]],{t:.16+rnd()*.24,o:3,ot:.7})}
 smudge(400,720,330,30,.6);
 group(8,()=>at(258,304,1.24,()=>{body(giacca(.46),{w:.96,hem:400});petto(330,.12);flat('-62,240 64,236 66,262 -64,266',{t:.85,o:3});pecora(1,300);head({hair:'greyr',beard:'grey',old:1});sleeve('-80,60,23 -106,160,21 -92,258,16',T(.46));hand(-88,274,84,1);sleeve('72,58,20 96,160,18 90,254,14',T(.42));hand(90,270,84,.95)}));
 group(8,()=>at(536,344,1.12,()=>{
  shape('-50,178! 0,170 46,176! 90,260 104,420! -118,420! -92,260',{t:.58,o:3.5,h:[{a:84,gap:18,w:9,t:.7}]});shape('-18,184! 40,182! 60,280 68,420! -24,420! -32,300',{t:.1,o:3});
  // sacco sulla spalla, dietro il capo
  shape('-58,26! -78,-6 -104,-44 -150,-58 -192,-36 -212,20 -206,96 -176,146 -124,150 -88,116 -66,66!',{t:.24,o:4.5,h:[{a:35,gap:12,w:3.5,t:.42},{a:125,gap:14,w:3,t:.4}]});soft(()=>shape('-206,0 -176,-30 -170,130 -200,100',M(.5)));lines(['-62,36 -96,20 -140,-10','-62,46 -104,56 -160,60','-66,56 -96,90 -124,130'],4,.7,.75);
  busto(.7);at(0,2,.94,()=>{head({mouth:1,old:1});at(0,17,1,scarf)});
  sleeve('-52,56,18 -92,118,16 -58,58,13',{t:.08,o:3.5});hand(-48,40,-50,.9);sleeve('58,56,16 82,146,15 60,214,12',{t:.08,o:3.5});hand(56,228,100,.85)}));
 return ['Prospero e Filippa','Un pastore con la giacca di pelle di pecora e una donna col sacco in spalla, davanti a una casa di pietra.']};

R.c7_zaccaria=()=>{
 wash('40,40 760,40 760,760 40,760',.24,-6,36);for(const [x,h,w] of [[90,560,12],[190,480,8],[640,520,10],[730,600,14]])albero(x,700,h,w,{t:.5,rami:3});smudge(400,320,250,280,.65,{rub:true});terreno(690,.36);
 group(8,()=>at(396,286,1.56,()=>zaccaria(380)));
 return ['Zaccaria','Un uomo sui trentacinque anni, dritto come un soldato, avvolto in un mantello troppo buono per lui.']};

R.c7_vituccio=()=>{
 cielo(.1,480);for(const [x,w] of [[70,34],[190,20],[640,22],[735,40]])tronco(x,560,w,-20,{t:.36});terreno(550,.24);smudge(380,320,260,220,.6,{rub:true});smudge(380,730,320,26,.75);
 at(0,-24,1,()=>{group(5,()=>{shape('176,744! 178,630 230,572 330,556 420,566 456,630 470,744! 320,758',{t:.14,o:6});soft(()=>shape('180,730 190,630 250,590 420,600 440,640 300,660 280,750',M(.34)));lines(['250,640 300,690 290,740','400,640 420,700'],5,.6,.7)});
 group(7,()=>at(330,262,1.12,()=>{
  // gamba lontana
  limb('10,262,28 100,252,24 150,262,20',{t:.52,o:3.5});limb('150,262,21 160,330,16 156,396,12',{t:.5,o:3.5});shape('138,384! 172,384! 180,402 216,414 218,428! 136,428!',{t:.7,o:4});
  body({t:.08,o:3.5},{w:.92,hem:266});soft(()=>shape('-74,60 -46,60 -44,258 -70,260',M(.34)));lines(['14,40 20,250','-20,120 -34,240','40,130 44,240'],3,.5,.6);
  at(6,6,1.06,()=>ragazzo(),{rot:18});
  // gamba vicina
  limb('-14,270,31 70,276,27 126,290,22',{t:.44,o:3.5,h:{a:8,gap:14,w:8,t:.55}});limb('126,288,23 122,360,18 110,418,13',{t:.42,o:3.5,h:{a:86,gap:12,w:8,t:.54}});shape('92,406! 128,406! 136,424 170,436 178,444 176,452! 88,452!',{t:.62,o:4});ell(166,440,8,6,{t:.12,o:3});line('100,420 124,416',4,.1,.8);
  }));
 // fucile di traverso sulle ginocchia: piu' lungo delle gambe
 group(5,()=>schioppo(196,604,1.0,-9));
 group(4,()=>at(330,262,1.12,()=>{sleeve('-66,56,23 -96,160,21 -20,238,15',{t:.08,o:3.5});soft(()=>shape('-84,70 -70,64 -86,170 -104,160',M(.32)));hand(-6,248,14,1);sleeve('64,56,19 112,140,18 150,204,13',{t:.08,o:3.5});shape('140,196! 176,196 188,216 178,240 150,238 136,220',{t:.3,o:4});hand(160,214,30,.95)}))});
 return ['Vituccio','Un ragazzo di sedici anni seduto su una pietra, che pulisce un fucile più lungo delle sue gambe.']};

R.c7_bastiano=()=>{
 wash('40,40 760,40 760,600 40,600',.18,-5,36);for(const [x,w] of [[60,30],[720,34],[640,20]])tronco(x,600,w,-20,{t:.4});terreno(590,.28);smudge(440,752,340,26,.8);
 group(6,()=>horse(490,752,3.15,{t:.4,saddle:0,flip:true}));smudge(570,440,120,150,.35,{rub:true});
 smudge(610,756,110,14,.8);
 group(8,()=>at(604,226,.88,()=>{gambe(.36,{cioce:1,w:.84});body(giacca(.34),{w:.8,hem:240});petto(226,.1);
  at(2,2,1,()=>head({hair:'white',beard:'grey',old:1,gaunt:1}),{rot:10});sleeve('-60,56,18 -84,146,16 -70,226,12',T(.34));hand(-66,240,84,.85);
  sleeve('54,54,17 104,96,15 156,96,12',T(.32));hand(168,92,-6,.95);
  for(let i=0;i<13;i++)line([[176+rnd()*10,80+i*2.4],[214+rnd()*26,62+i*6.4]],4.5,i%3?.05:.55,.95)},{flip:true}));
 erba(16,60,740,745,775,18,.7);
 return ['Bastiano','Un uomo anziano e magro che asciuga un cavallo con un pugno di paglia.']};

R.c7_ignazio=()=>{
 notte(.78);
 // muro esterno, vano della porta e luce da dentro
 flat('250,60 640,60 640,800 250,800',{t:.06,o:9});smudge(440,360,200,300,.5,{rub:true});flat('262,72 628,72 628,800 262,800',{t:.05,o:0});
 // cucina dietro: mensola con rami
 line('300,190 600,190',8,.5,.7);for(const [x,r] of [[330,20],[560,26]]){seg(x,190,x,212,4,.5,.7);ell(x,212+r,r,r,{t:.3,o:4,ot:.6})}
 // battente aperto verso di noi, a sinistra
 group(4,()=>{flat('250,60 90,20 90,830 250,800',{t:.58,o:7,h:{a:89,gap:22,w:8,t:.7}});line('170,40 170,814',5,.92);for(const y of [180,600])flat([[90,y],[250,y+6],[250,y+36],[90,y+36]],{t:.66,o:5})});
 flat('250,800 640,800 760,820 180,820',{t:.1,o:0});
 group(8,()=>at(452,300,1.52,()=>{body({t:.06,o:3,h:{a:84,gap:14,w:14,t:.26,r:[0,.4]}},{w:1.12,hem:340});
  shape('-56,34! -20,30 18,110 44,30 60,34! 82,130 92,250 84,340! -80,340! -90,250 -84,140',{t:.54,o:3.5,h:[{a:84,gap:14,w:7,t:.68}]});line('20,108 38,190 34,336',3.5);for(const y of [132,166,200,236,272])ell(29+(y-130)*.05,y,4.4,4.4,{t:.05,o:2});line('36,214 66,232 92,214',3.5,.1,.9);
  shape('-22,20! 10,34 38,18! 50,60 30,118 14,126 -8,110 -26,58',{t:0,o:3});lines(['-10,40 6,104','28,40 20,104'],3,.4,.7);
  head({hair:'greyr',beard:'whisk'});
  shape('-186,50! -160,50! -158,122! -184,122!',{t:.3,o:4});sleeve('-86,60,25 -116,142,22 -146,92,14',{t:.05,o:3.5});soft(()=>shape('-104,74 -88,68 -112,146 -130,140',M(.26)));hand(-164,84,196,1);sleeve('76,58,21 116,160,19 104,262,15',{t:.05,o:3.5});hand(102,280,84,.98)}));
 return ['Don Ignazio','Un signore in panciotto, col tovagliolo ancora al collo, che tiene aperta la porta della cucina.']};

if(require.main===module){const dir=path.join(__dirname,'../../img/schede'),k=Object.keys(R),who=process.argv.slice(2);
 for(const n of who.length?who:k){L.reset(1201+k.indexOf(n)*37);const [t,d]=R[n]();render(n,t,d,{w:800,h:800,edge:44,N:8,M:8,dir})}}
