// Capitolo 4, schede: cose e luoghi. Aggiunge le voci a R (vedi c4_schede.js).
const {R,st,parete}=require('./c4_schede'),C=require('./c4_base');
const {L,F,wash,box,bk,dk,md,lt,skin,horse,cappellaccio,albero,coccarda,scritto,barba30,uomo}=C;
const {panno,palazzo,busto}=require('./c4_vignette');
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,soft,group}=L;
R.c4_fortunato=()=>{
 wash('50,50 750,50 750,150 50,160',.12,-4,34);wash('0,590 800,584 800,800 0,800',.2,-1,28);
 group(4,()=>{flat(box(70,120,660,478),{t:.1,o:6,h:[{a:88,gap:26,w:24,t:.13}]});flat(box(52,98,696,26),{t:.5,o:5});flat(box(70,344,660,14),{t:.45,o:4});for(const x of [70,704])for(let i=0;i<9;i++)flat(box(x,130+i*52,i%2?26:18,46),{t:.3,o:3});
  // persiane accostate
  const per=(x,y,w,h)=>{flat(box(x-10,y-14,w+20,12),{t:.45,o:3.5});flat(box(x,y,w,h),{t:.92,o:5});for(const s of [0,1]){const X=x+s*(w/2+2);flat(box(X+1,y+3,w/2-5,h-6),{t:.44,o:3.5});for(let k=1;k<h/11-1;k++)seg(X+5,y+4+k*11,X+w/2-9,y+4+k*11,3,.92,.8)}flat(box(x-8,y+h,w+16,9),{t:.45,o:3.5})};
  for(const x of [128,266,464,602])per(x,176,70,128);for(const x of [128,602])per(x,404,70,110);
  // balcone sopra il portone, senza stemma
  per(365,176,70,142);flat(box(336,322,128,14),{t:.55,o:4});for(let i=0;i<9;i++)seg(342+i*14.5,282,342+i*14.5,322,3.4);seg(338,282,462,282,6);
  shape('300,598! 300,440 330,396 400,376 470,396 500,440 500,598!',{t:.36,o:7});shape('326,598! 326,450 350,416 400,402 450,416 474,450 474,598!',{t:.84,o:6});seg(400,404,400,598,5,.15,.7);for(const x of [340,412])for(const y of [458,526])flat(box(x,y,48,52),{t:.9,o:3,ot:.35})});
 // carrozza ferma, con un cavallo, senza cocchiere
 smudge(400,744,330,24,.8);
 group(7,()=>{horse(610,742,1.36,{t:.5,saddle:0});line('330,662 470,640 640,636',8);line('560,600 700,588',5);
  shape('130,580! 124,520 150,488 300,484 326,516 330,580! 320,650 270,672 180,672 140,646',{t:.76,o:6,h:{a:86,gap:18,w:10,t:.45}});flat('166,506 224,506 224,578 160,578',{t:.3,o:5});flat('238,506 290,506 300,578 238,578',{t:.3,o:5});cut('140,590 322,590',4,.5);line('231,500 231,668',4,.15,.6);
  shape('330,590! 392,576 402,600 360,628 334,640!',{t:.7,o:5});line('388,580 384,538',6);
  const ruota=(x,y,r)=>{ell(x,y,r,r,{o:11,ot:.95});for(let i=0;i<6;i++){const q=i*Math.PI/6+.2;seg(x-Math.cos(q)*r,y-Math.sin(q)*r,x+Math.cos(q)*r,y+Math.sin(q)*r,5)}ell(x,y,9,9,bk)};ruota(166,686,60);ruota(338,700,46);line('112,640 166,618 226,640',5)});
 return ['I Fortunato di Rionero','Un palazzo di paese con il portone grande e le persiane accostate; una carrozza ferma davanti.']};
R.c4_galantuomini=()=>{
 flat(box(0,0,800,560),{t:.26,o:0,h:{a:86,gap:30,w:30,t:.14}});flat(box(0,556,800,244),{t:.42,o:0,h:{a:-1,gap:24,w:18,t:.25}});line('0,558 800,553',5);smudge(400,300,330,200,.55,{rub:true});smudge(400,720,360,26,.75);
 group(5,()=>{for(const x of [96,676])flat([[x,500],[x+34,500],[x+(x<400?22:44),716],[x+(x<400?-8:14),716]],{t:.7,o:6});flat('50,432 752,426 772,470 30,476',{t:.34,o:6,h:{a:-.5,gap:13,w:7,t:.35}});flat('30,476 772,470 770,506 34,512',{t:.62,o:6,h:{a:-.5,gap:11,w:6,t:.45}});flat('120,610 690,606 690,626 120,630',{t:.7,o:4})});
 [[134,1,0,1],[308,.94,1,0],[486,1.03,0,1],[660,.96,1,0]].forEach(([x,s,m,c],i)=>{smudge(x+16,448,92,13,.7);group(5,()=>at(x,440,s*1.02,()=>{
  shape(`-46,-8! -44,-70 ${m?-50:-46},-156! ${m?50:46},-156! 44,-70 46,-8! 0,4`,{t:.82+i%2*.05,o:5,h:{a:88,gap:13,w:8,t:.5}});ell(0,-156,m?50:46,11,{t:.68,o:5});cut('-28,-140 -30,-40',7,.42);cut('-18,-140 -20,-50',3,.3);shape('-46,-34! 0,-22 45,-34! 46,-8! 0,4 -46,-8!',{t:.97,o:0});
  shape('-80,-14 -54,-16 -44,-6 0,4 44,-6 54,-16 80,-14 62,8 0,20 -62,8',{t:.93,o:5});cut('-66,2 -20,14 30,14',4,.45);if(c){for(const k of [-1,1])flat([[22+k*4,-66],[22+k*16,-68],[22+k*20,-34],[22+k*13,-40],[22+k*6,-32]],{t:k<0?.03:.42,o:4});coccarda(22,-84,25,[.85,.02,.45],14)}}))});
 return ['I galantuomini','Quattro cilindri in fila su una panca, due con la stessa coccarda e due senza.']};
R.c4_comitati=()=>{
 flat(box(0,0,800,800),{t:.66,o:0,h:[{a:86,gap:28,w:28,t:.3}]});
 // imposte chiuse
 flat(box(290,60,220,260),{t:.6,o:8});for(const x of [304,406]){flat(box(x,74,92,232),{t:.5,o:5,h:{a:88,gap:18,w:8,t:.45}});for(const y of [92,196])flat(box(x+14,y,64,86),{t:.58,o:4})}seg(300,196,500,190,11);
 smudge(400,440,320,250,1,{rub:true});smudge(400,410,170,150,.7,{rub:true});
 const uomoC=(x,y,s,o,flip)=>group(6,()=>at(x,y,s,()=>{const c=panno(o.t);shape('-34,50! -40,-20 -30,-50 -6,-66 14,-62! 26,-44 30,-20 28,50!',c(70));
  at(16,-58,1.12,()=>{F.headP({hat:o.hat,beard:o.beard,hair:o.hair});if(o.sopra)o.sopra()},{rot:o.r});L.under(o.arm||'0,-46,8 16,-18,7 46,-4,5',c(60));ell(o.hx||51,o.hy||-3,5.4,4.6,skin)},{flip}));
 // i due di la' dal tavolo
 group(5,()=>{at(300,520,3,()=>{busto2({cloth:panno(.72),beard:'mous',look:9})});at(506,524,3,()=>{busto2({cloth:panno(.55),beard:'full',look:-9,hat:'cap'})})});
 // tavolo
 smudge(400,760,330,26,.8);group(4,()=>{flat('170,520 630,520 700,600 100,600',{t:.2,o:7,h:{a:1,gap:14,w:8,t:.2}});flat('100,600 700,600 694,646 106,646',{t:.6,o:6,h:{a:1,gap:12,w:7,t:.4}});for(const x of [118,646])flat(box(x,646,34,120),{t:.75,o:5})});
 flat('300,540 500,536 520,584 284,588',{t:.02,o:4});lines(['320,556 370,550 400,562 452,548 490,554','350,578 372,560 420,574 440,556','312,570 340,572'],3,.75,.8);ell(410,563,5,4,bk);
 // candela
 smudge(400,420,80,80,1,{rub:true});ell(400,528,34,9,{t:.6,o:4});flat(box(388,462,24,66),{t:.02,o:4});line('392,470 390,496',3,.5);seg(400,462,400,450,4);shape('400,454! 386,436 400,404! 414,436 400,454!',{t:0,o:4,ot:.6});
 uomoC(120,640,3.1,{t:.74,hat:'top',beard:'whisk',r:16});uomoC(684,644,3.1,{t:.6,beard:'none',r:18,sopra:()=>{}},true);
 return ['I comitati segreti','Quattro uomini chini su un tavolo, le imposte chiuse, una sola candela.']};
// busto di fronte chino in avanti, mani sul tavolo
function busto2(o){busto({...o,hat:undefined});if(o.hat)at(0,-59,1,()=>shape('-10,-16! -10.5,-25 -4,-30 6,-29 10.5,-23 10,-16! 0,-19',md(30)))}
R.c4_coccarda=()=>{
 flat(box(0,0,800,800),{t:.46,o:0,h:[{a:-2,gap:30,w:30,t:.18},{a:-1,gap:62,w:6,t:.45}]});
 // vano del cassetto visto dall'alto
 smudge(400,430,380,330,.6);flat('110,110 690,104 716,600 84,606',{t:.3,o:8,h:{a:1,gap:16,w:8,t:.4}});flat('142,140 660,135 682,574 118,580',{t:.7,o:7,h:{a:1,gap:22,w:14,t:.35}});smudge(400,170,290,60,.7);smudge(150,360,50,220,.6);
 // frontale con pomo
 flat('66,606 734,600 742,712 58,718',{t:.42,o:8,h:{a:0,gap:14,w:8,t:.42}});flat('92,630 708,625 712,688 90,694',{t:.36,o:4,h:{a:0,gap:12,w:6,t:.35}});smudge(406,672,46,20,.7);ell(400,658,26,24,{t:.7,o:6});ell(393,650,7,6,{t:.05,o:0});
 // foglio piegato sotto
 group(4,()=>at(330,330,1,()=>{flat('-170,-120 60,-132 72,110 -158,122',{t:.03,o:4.5});line('-164,2 66,-10',3,.5,.7);scritto(-140,-90,170,4,20,3);scritto(-136,28,160,3,20,3)},{rot:-7}));
 const nastri=(x,y,t,r)=>{for(const k of [-1,1])at(x,y,1,()=>flat([[-15,0],[15,0],[19,138],[0,120],[-19,138]],{t:t[k<0?0:1],o:4,h:{a:86,gap:12,w:6,t:.3}}),{rot:r+k*-13})};
 smudge(300,384,130,120,.75);group(5,()=>{nastri(290,400,[.5,.82],8);coccarda(290,360,106,[.5,.02,.82],26)});
 smudge(528,376,120,110,.75);group(5,()=>{nastri(516,390,[.84,.84],-10);coccarda(516,350,98,[.88,.82,.86],26)});for(let i=0;i<26;i++){const a=i/26*6.283;cut([[516+Math.cos(a)*36,350+Math.sin(a)*34],[516+Math.cos(a)*92,350+Math.sin(a)*86]],2.6,.38)}for(const r of [33,66])ell(516,350,r,r*.94,{o:3,ot:.2});
 return ['La coccarda','Due coccarde di nastro in un cassetto aperto, una a tre fasce e una di un colore solo.']};
R.c4_prodittatoriale=()=>{
 flat(box(0,0,800,800),{t:.26,o:0,h:[{a:4,gap:30,w:28,t:.13}]});for(let r=0;r<10;r++)for(let i=0;i<6;i++){const x=-30+i*150+(r%2)*74,y=20+r*80;shape([[x,y],[x+70,y-5],[x+136,y+2],[x+138,y+66],[x+66,y+72],[x+2,y+68]],{t:.2+rnd()*.2,o:4,ot:.6,h:{a:20,gap:16,w:10,t:.2}})}
 smudge(400,420,290,340,.45);
 // il vecchio, strappato
 group(4,()=>{flat('166,96 236,102 300,90 420,98 540,88 628,96 632,240 622,330 640,420 628,560 640,690 560,702 500,690 440,712 330,700 260,716 170,704 176,560 160,420 172,300 160,200',{t:.3,o:5,h:{a:80,gap:22,w:16,t:.16}})});
 scritto(200,130,390,1,30,9,.6);scritto(200,176,390,2,24,4,.5);scritto(196,640,400,2,24,4,.5);flat('160,420 220,452 196,500 170,520',{t:.28,o:3.5});shape('628,560! 590,590 604,640 640,690!',{t:.05,o:4});
 // il nuovo
 smudge(414,440,230,240,.55);group(4,()=>at(408,420,1,()=>{flat('-196,-216 200,-220 206,200 194,212 -192,222 -200,210',{t:.0,o:6});flat('-176,-196 180,-200 186,194 -174,202',{o:4,ot:.75});
  for(const [y,w,f] of [[-160,240,13],[-122,170,9]])scritto(-w/2,y,w,1,20,f,.92);seg(-60,-98,60,-100,4);for(let r=0;r<9;r++)for(const x of [-154,14])scritto(x,-70+r*21,144,1,16,4,.8);seg(-150,126,160,122,3.5);scritto(20,152,130,2,22,5,.85);ell(-104,162,22,22,{o:4});coccarda(-104,162,14,[.6,.1,.8],10);
  // angolo che ancora si stacca, colla che cola
  shape('200,-220! 150,-219! 164,-190 206,-168!',{t:.5,o:5});lines(['-120,222 -122,250','-40,219 -38,262','70,217 72,240'],6,.05,.8);smudge(-60,60,110,80,.09)},{rot:2.5}));
 // secchio della colla col pennello
 smudge(690,762,90,14,.8);group(5,()=>{line('676,640 726,560',11);flat('630,650 736,650 724,762 642,762',{t:.62,o:6,h:{a:86,gap:12,w:9,t:.4,r:[.5,1]}});ell(683,650,53,12,{t:.12,o:5});line('632,654 640,706 683,722 728,704 734,654',4)});
 return ['Il governo prodittatoriale','Un manifesto appena incollato sopra un altro più vecchio, su un muro di paese.']};
R.c4_volturno=()=>{
 wash('50,60 750,60 750,360 50,370',.13,-2,40);smudge(250,150,300,70,.3);
 shape('-20,330! 160,290 360,306 540,280 820,316! 820,400! -20,400!',{t:.24,o:0,h:{a:8,gap:18,w:14,t:.12}});smudge(420,330,420,60,.75,{rub:true});
 // ponte nella nebbia
 const arcata=()=>{flat('150,348 400,326 660,344 660,408 150,408',{t:.36,o:2.5,ot:.5});for(let i=0;i<5;i++){const x=166+i*98,k=[0,-9,-15,-9,0][i];shape([[x+8,408],[x+8,384+k*.6],[x+24,368+k],[x+45,362+k],[x+66,368+k],[x+82,384+k*.6],[x+82,408]].map((q,j)=>{if(!j||j===6)q.c=true;return q}),{t:.12,o:2,ot:.45})}line('146,344 400,320 664,340',5,.5,.6)};arcata();smudge(200,372,120,60,.75,{rub:true});smudge(640,366,120,60,.75,{rub:true});smudge(410,400,320,26,.6,{rub:true});
 // acqua
 flat('0,398 800,392 800,800 0,800',{t:.16,o:0,h:{a:0,gap:20,w:15,t:.2}});
 for(let i=0;i<40;i++){const y=410+Math.pow(rnd(),1.3)*340,x=100+rnd()*560,k=(y-380)/380;line([[x,y],[x+(30+rnd()*60)*(k+.3),y+2],[x+(80+rnd()*100)*(k+.3),y-1]],3+k*3,rnd()<.45?0:.7,.55)}
 smudge(410,500,250,60,.55,{rub:true});
 // rive e canneti
 shape('-20,410! 90,420 170,452 120,520 190,600 130,700 230,820! -20,820!',{t:.5,o:4,h:{a:-4,gap:18,w:14,t:.3}});shape('820,402! 720,420 660,450 716,510 640,600 700,700 610,820! 820,820!',{t:.46,o:4,h:{a:4,gap:18,w:14,t:.3}});
 const canna=(x,y,h,k)=>{const d=(rnd()-.4)*h*.22;line([[x,y],[x+d*.4,y-h*.5],[x+d,y-h]],k,.92,.95);if(rnd()<.55)limb([[x+d*.9,y-h*.9,k*.7],[x+d*1.06,y-h*1.08,k*1.4],[x+d*1.2,y-h*1.2,k*.5]],{t:.7,o:0});if(rnd()<.8){const q=rnd()<.5?-1:1;line([[x+d*.3,y-h*.4],[x+q*h*.12,y-h*.6],[x+q*h*.26,y-h*.56]],k*.8,.88,.9)}};
 for(let i=0;i<30;i++){const l=i%2,y=440+i*5,u=(y-430)/300;canna(l?60+rnd()*(90-u*20):690+rnd()*80,y,60+u*60,3)}
 for(let i=0;i<46;i++){const l=i%2,y=620+i*4;canna(l?30+rnd()*170:640+rnd()*140,y,130+rnd()*110,5)}
 return ['Il Volturno','Un fiume largo e lento tra i canneti, con un ponte lontano nella nebbia.']};
R.c4_cerignola=()=>{
 wash('50,50 750,50 750,430 50,440',.24,-3,42);smudge(240,140,320,80,.5);smudge(600,260,260,70,.45);smudge(440,390,360,50,.75,{rub:true});
 wash('0,482 800,478 800,800 0,800',.22,-1,28);line('20,484 400,480 790,482',4,.8,.7);
 const casa=(x,y,w,h,t,tetto)=>{flat(box(x,y-h,w,h),{t,o:4,h:{a:88,gap:13,w:11,t:.25,r:[.55,1]}});if(tetto)flat([[x-4,y-h],[x+w/2,y-h-14],[x+w+4,y-h]],{t:.6,o:3.5});else flat(box(x-3,y-h-5,w+6,6),{t:.4,o:2.5});rect(x+w*.38,y-h*.62,Math.max(6,w*.16),h*.26,bk)};
 smudge(400,486,290,14,.6);
 group(4,()=>{
  for(let i=0;i<11;i++)casa(150+i*46+rnd()*8,476,40+rnd()*12,38+rnd()*22,.22+rnd()*.14,i%3===0);
  // chiesa a capanna e campanile
  flat('352,476 352,384 410,346 468,384 468,476',{t:.16,o:5,h:{a:88,gap:13,w:12,t:.3,r:[.6,1]}});flat('342,388 410,342 478,388 468,392 410,354 352,392',{t:.6,o:3});ell(410,394,9,9,bk);seg(410,342,410,322,4);seg(403,329,417,329,3);
  flat(box(486,328,34,148),{t:.2,o:5,h:{a:88,gap:9,w:9,t:.35,r:[.5,1]}});rect(497,344,12,24,bk);flat('482,330 524,330 503,300',{t:.6,o:4});
  for(let i=0;i<13;i++)casa(110+i*45+rnd()*8,488,42+rnd()*12,28+rnd()*20,.08+rnd()*.2,i%4===1)});
 for(const [x,y] of [[232,430],[604,428],[318,436]]){soft(()=>line([[x,y],[x+8,y-26],[x+30,y-44],[x+62,y-56]],9,.45,.6))}
 // strada e solchi
 shape('392,492! 380,540 330,620 250,720 170,820! 440,820! 440,700 424,600 414,540 408,492!',{t:0,o:0});lines(['392,492 380,540 330,620 250,720 180,810','408,492 414,540 424,600 440,700 440,810'],6,.8,.6);
 for(let i=0;i<9;i++){line([[60+i*36,500],[-60+i*24-(8-i)*40,800]],5,.7,.4);line([[440+i*42,500],[500+i*74,800]],5,.7,.4)}
 for(const [x,y,a] of [[250,560,60],[560,600,80],[640,700,110],[110,680,70]])smudge(x,y,a,7,.8,{rub:true});
 lines(Array.from({length:26},()=>{const x=60+rnd()*680,y=620+rnd()*150;return `${x|0},${y|0} ${(x+6)|0},${(y-18-rnd()*12)|0}`}),4,.8,.65);
 lines(['560,190 572,182 584,190','596,210 606,203 616,210','530,214 540,208 550,214'],4,.9,.85);
 return ['Cerignola','Una città bassa in mezzo a una pianura senza alberi, sotto un cielo d’inverno.']};
