// Capitolo 4, vignette 1600x900. Uso: node tools/vignette/c4_vignette.js [nome...]  -> img/vignette/c4_<nome>.svg
const path=require('path'),C=require('./c4_base');
const {L,F,wash,box,bk,dk,md,lt,skin,horse,shoes,terra,gun,cappellaccio,cappellaccioB,testaCrocco,barba30,fronte,albero,fuoco,uomo,cappelloPosato,zappa,scure,coccarda,gradino,scritto}=C;
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,soft,group,render}=L;
const panno=(t,a=78)=>()=>({t,o:4,h:[{a,gap:13,w:6,t:Math.min(.6,t*.6+.12)},{a,gap:11,w:12,t:Math.min(.6,t*.7+.15),r:[.5,1]}]});
const R={};
R.cucina=()=>{
 flat(box(0,0,1600,720),{t:.52,o:0,h:[{a:86,gap:26,w:28,t:.26},{a:4,gap:80,w:8,t:.3}]});
 flat(box(0,716,1600,190),{t:.6,o:0,h:{a:2,gap:24,w:18,t:.32}});line('0,718 800,714 1600,720',6);
 smudge(110,220,420,560,.75);smudge(1540,200,360,560,.75);smudge(800,20,900,130,.7);
 smudge(800,470,560,420,1,{rub:true});smudge(800,440,300,240,.7,{rub:true});
 // rami appesi alla stanga
 seg(430,120,1180,112,9);for(const x of [440,1168])seg(x,60,x,118,7);
 const ramo=(x,r,k)=>{seg(x,116,x,150,4);if(k==='p'){limb([[x,150,5],[x+2,214,6]],{t:.7,o:3});ell(x+2,214+r,r,r,{t:.5,o:6,h:{a:60,gap:11,w:9,t:.4,r:[.5,1]}});ell(x-r*.25,210+r*.8,r*.5,r*.55,{t:.28,o:0})}
  else if(k==='c'){shape([[x-r,176],[x-r*1.05,176+r*.9],[x-r*.6,176+r*1.5],[x+r*.6,176+r*1.5],[x+r*1.05,176+r*.9],[x+r,176]].map((q,i)=>{if(!i||i===5)q.c=true;return q}),{t:.55,o:6,h:{a:86,gap:12,w:10,t:.4,r:[.5,1]}});line([[x-r,178],[x,146],[x+r,178]],4)}
  else{limb([[x,150,3],[x,268,3]],bk);ell(x,282,15,18,{t:.6,o:4})}};
 ramo(500,40,'p');ramo(612,34,'p');ramo(708,0,'m');ramo(760,0,'m');ramo(1000,38,'c');ramo(1108,32,'p');
 // credenza con i piatti
 flat(box(1330,230,300,20),{t:.8,o:4});flat(box(1330,370,300,20),{t:.8,o:4});for(const x of [1370,1440,1510])ell(x,196,31,33,{t:.22,o:4});for(const x of [1366,1424,1482])shape([[x-20,370],[x-24,330],[x-12,312],[x+12,312],[x+24,330],[x+20,370]],{t:.4,o:4});
 smudge(860,822,560,46,.85);
 // Crocco sul bordo della sedia
 group(5,()=>at(410,655,3.3,()=>{for(const x of [-17,11])seg(x,6,x*1.05,46,14);flat('-22,2 17,2 17,9 -22,9',dk(5));flat('-22,4 -17,4 -21,-52 -26,-52',dk(80));seg(-23,-44,-23,-44,5);
  F.seated({beard:'none',cloth:panno(.6),legs:md,arm:'7,-48,7.4 12,-26,6.2 27,-16,4.6',look:-2,mid(){flat('6,-58 13,-56 15,-12 9,-6',{t:.12,o:2.5})}});
  at(6,-60,1,barba30);
  at(36,-14,1.12,cappelloPosato);ell(30,-17,4.6,4,skin)}));
 // don Placido in panciotto e maniche di camicia
 group(5,()=>at(1200,655,3.3,()=>{for(const x of [-16,14])seg(x,6,x*1.1,46,13);flat('-21,4 19,4 19,10 -21,10',dk(5));flat('-21,6 -16,6 -19,-54 -24,-54',dk(80));
  F.seated({beard:'whisk',look:13,cloth:lt,legs:dk,socks:false,arm2:'7,-49,6.5 22,-32,5.6 50,-31,4.4',mid(){shape('-1,-61! -10,-54 -14,-34 -13,-8 -9,6! 8,7 13,-6! 13,-30 14,-44 9,-59!',{t:.74,o:4,h:{a:78,gap:12,w:6,t:.45}});for(const y of [-44,-34,-24,-14])ell(10.5,y,1.2,1.2,{t:0,o:0})},arm:'5,-49,7.4 13,-27,6.2 41,-31,4.6'});
  at(6,-60,1,()=>{shape('-2,-23! 4,-25.6 7,-21! 2,-21',{t:.35,o:0})},{rot:13})},{flip:true}));
 // tavolo
 group(4,()=>{for(const x of [668,1068])flat([[x,640],[x+30,640],[x+26,812],[x+6,812]],{t:.72,o:5});
 flat('650,548 1102,548 1122,584 630,584',{t:.24,o:6,h:{a:1,gap:12,w:6,t:.3}});flat('642,584 1110,584 1106,646 646,646',{t:.6,o:6,h:{a:1,gap:13,w:7,t:.4}});
 // cassetto aperto
 flat('766,594 946,594 946,640 766,640',bk);flat('768,604 944,604 962,664 750,664',{t:.86,o:5});shape('812,640 830,622 852,634 872,620 890,640 868,652 838,654',{t:.42,o:3});line('884,640 906,634 922,650',5,.45);
 flat('744,662 968,662 966,722 746,722',{t:.46,o:7,h:{a:1,gap:12,w:6,t:.4}});ell(856,692,11,10,bk);
 // foglio, calamaio, penna
 flat('980,556 1062,556 1070,576 974,576',{t:0,o:3.5});shape('930,570! 928,548 938,540 938,530! 958,530! 958,540 968,548 966,570!',bk)});
 ell(1062,551,15,13,skin);line('1056,548 1066,506 1090,470',4);shape('1068,506! 1072,476 1098,446! 1096,478 1078,502',{t:0,o:3});
 // lucerna a olio
 smudge(760,436,130,120,1,{rub:true});group(3,()=>{ell(760,566,44,10,{t:.7,o:4});limb('760,562,8 760,470,5',{t:.6,o:3});shape('724,470! 730,494 760,500 790,494 800,466! 760,474',{t:.7,o:4});limb('760,474,4 760,414,3',bk);ell(760,404,9,9,{o:4});shape('798,468! 782,440 800,402! 820,440 806,468!',{t:0,o:4,ot:.55})});
 return ['La cucina di don Placido','In una cucina signorile, di notte, un galantuomo scrive su un foglio accanto a una lucerna; davanti a lui un uomo barbuto, seduto con il cappello sulle ginocchia. Il cassetto del tavolo è aperto.']};
const palazzo=(x,y,w,h,{n=3,t=.12,arco=1,o=5,piani=2}={})=>{flat(box(x,y-h,w,h),{t,o,h:{a:88,gap:24,w:20,t:.13}});flat(box(x-10,y-h-14,w+20,16),{t:.5,o:3});const u=w/n;
 for(let p=0;p<piani;p++)for(let i=0;i<n;i++){const X=x+u*(i+.32),Y=y-h+h*(.1+p*.36);flat(box(X,Y,u*.36,h*.2),{t:.72,o:3.5});seg(X+u*.18,Y,X+u*.18,Y+h*.2,2.5,0,.7)}
 for(let i=0;i<n;i++){const X=x+u*(i+.3);if(i%2===arco%2)shape([[X,y],[X,y-h*.18],[X+u*.2,y-h*.25],[X+u*.4,y-h*.18],[X+u*.4,y]].map((q,k)=>{if(!k||k===4)q.c=true;return q}),{t:.86,o:4})}};
R.piazza=()=>{
 wash('60,60 1540,60 1540,200 60,210',.07,-4,34);smudge(1240,120,280,40,.2);
 // case e chiesa
 group(3,()=>{palazzo(40,470,330,300,{n:3});palazzo(400,452,230,230,{n:2,t:.2});palazzo(1190,470,380,290,{n:4});palazzo(1000,446,170,180,{n:2,t:.24});
  flat('652,440 652,250 770,176 888,250 888,440',{t:.08,o:5,h:{a:88,gap:22,w:18,t:.12}});flat('640,254 770,166 900,254 888,262 770,184 652,262',{t:.5,o:3});ell(770,268,17,17,{t:.8,o:4});flat(box(736,340,68,100),{t:.86,o:4});flat(box(900,140,64,306),{t:.16,o:5,h:{a:88,gap:12,w:10,t:.3,r:[.5,1]}});shape('914,250! 914,214 932,200 950,214 950,250!',bk);flat('892,142 972,142 932,94',{t:.55,o:4});});
 wash('0,444 1600,444 1600,900 0,900',.09,-1,30);smudge(800,600,520,220,.7,{rub:true});
 const s=y=>(y-330)/268,om=(x,y)=>smudge(x+34*s(y),y+2,58*s(y),8*s(y),.6);
 // i galantuomini, undici, col cilindro in mano
 const cil=(x,y,r=0)=>at(x,y,.95,()=>{flat('-9,3 -10.5,-20 10.5,-20 9,3',bk);cut('-6,-16 -5,0',2,.4);shape('-16,2 -8,4 0,5 8,4 16,2 8,8 -8,8',bk)},{rot:r});
 const S=[[118,622],[196,614],[276,620],[352,612],[424,620],[88,700],[176,712],[262,698],[352,710],[438,700],[504,664]];
 S.map((q,i)=>[...q,i]).sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>{om(x,y);group(4,()=>at(x,y,s(y)*[1,.95,1.03,.98][i%4],()=>{const su=i%4===2;F.sideMan({hair:i%3===1?'white':'short',beard:['whisk','mous','none','whisk'][i%4],tails:1,socks:false,legs:i%2?lt:md,cloth:panno([.82,.7,.86][i%3]),arm:su?'0,-134,7 17,-140,6 25,-160,4.4':'0,-134,7 6,-112,6 21,-109,4.6'});su?cil(27,-170,14):cil(26,-101,i%2?-8:6)}))});
 // i contadini, col cappello in testa
 const K=[[1130,616],[1206,624],[1284,614],[1366,622],[1446,616],[1118,690],[1214,706],[1310,696],[1404,712],[1500,700]];
 K.map((q,i)=>[...q,i]).sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>{om(x-20,y);group(4,()=>at(x,y,s(y)*[1,1.03,.94,1][i%4],()=>{const h=['cone','cap',null,'cone'][i%4];if(i%3!==1)at(16,0,1,()=>zappa(138));
  uomo({hat:h,hair:i===6?'white':'short',beard:['none','dark','none','mous','white'][i%5],cloth:[lt,md,panno(.52)][i%3],legs:i%2?md:panno(.5),arm:i%3!==1?'0,-134,7 -2,-110,6 13,-100,4.6':'0,-134,7 -5,-111,6 2,-91,4.6'},h?null:cappellaccio)},{flip:true}))});
 // i volontari
 const V=[[1000,508],[948,514],[966,546],[906,552],[930,590],[862,598],[892,640],[816,650],[850,696],[768,712]];
 V.forEach(([x,y],i)=>{om(x,y);group(4,()=>at(x,y,s(y),()=>{fronte({hat:['wide','cap','wide','wide','cap'][i%5],beard:i%3===0,cloth:[lt,dk,md,panno(.8),lt][i%5],legs:i%2?md:dk,arms:i%4===3?'down':'uno',open:i%5!==3,walk:i%2?7:-7});
  if(i%4!==3){line([[21,-94],[13,-200]],Math.max(4,5*s(y)),.95,1);limb('20,-137,6.4 28,-114,5.8 21,-101,4.6',[lt,dk,md,panno(.8),lt][i%5](75));ell(20,-98,4.2,4.4,skin)}else limb([[14,-94,3],[20,-40,2.4]],bk)}))});
 // Crocco, subito dietro la bandiera
 om(652,790);group(5,()=>at(652,790,s(790),()=>{line([[-23,-96],[-12,-208]],8,.95,1);fronte({hat:'wide',beard:1,cloth:panno(.62),legs:dk,arms:'down',w:1.08,walk:-7});limb('-21,-137,6.8 -31,-114,6 -23,-101,4.8',panno(.62)(75));ell(-22,-98,4.4,4.6,skin);coccarda(13,-128,6,[.85,.02,.5],8)}));
 // portabandiera
 om(812,836);group(5,()=>at(812,836,s(836)*.98,()=>{fronte({hat:'cap',cloth:lt,legs:md,arms:'uno',giovane:1,walk:7})
  ;line([[13,-66],[24,-268]],8,.95,1);shape('24,-264! 60,-272 96,-258 134,-266! 131,-190! 96,-182 58,-196 20,-188!',{t:.02,o:4});
  shape('24,-264! 42,-269 60,-271! 57,-196! 38,-194 20,-188!',{t:.5,o:2,h:{a:84,gap:10,w:7,t:.3}});shape('98,-258! 116,-261 134,-266! 131,-190! 114,-186 95,-182!',{t:.78,o:2,h:{a:84,gap:10,w:7,t:.4}});
  limb('20,-137,6.4 28,-116,5.8 21,-106,4.6',lt(75));ell(19,-103,4.6,4.4,skin);ell(16,-84,4.4,4.4,skin)},{flip:true}));
 return ['Rionero, agosto 1860','Una fila di volontari armati attraversa la piazza di un paese dietro una bandiera; da un lato i signori si levano il cappello, dall’altro i contadini guardano fermi.']};
R.potenza=()=>{
 flat(box(0,0,1600,740),{t:.26,o:0,h:[{a:88,gap:28,w:28,t:.13}]});flat(box(0,736,1600,170),{t:.42,o:0,h:{a:2,gap:24,w:17,t:.26}});line('0,738 1600,734',5);smudge(1560,300,240,560,.6);smudge(60,300,220,560,.6);
 // finestra alta
 smudge(1300,330,250,360,.9,{rub:true});flat(box(1200,70,210,440),{t:0,o:8});seg(1305,70,1305,510,8);for(const y of [180,290,400])seg(1200,y,1410,y,6);flat(box(1184,508,242,18),{t:.5,o:4});
 for(const f of [1,-1])at(1305,0,1,()=>shape('66,46! 152,46! 160,250 148,440 158,590! 112,594! 116,430 106,240',{t:.5,o:5,h:{a:88,gap:18,w:8,t:.45}}),{flip:f<0});
 // porta con chi entra e chi esce
 flat(box(560,170,270,568),{t:.5,o:8});flat(box(584,196,222,542),{t:.12,o:5});smudge(695,430,130,250,.4,{rub:true});
 const foglio=(x,y,r=0)=>at(x,y,1,()=>flat('-9,-12 9,-12 9,12 -9,12',{t:0,o:2.5}),{rot:r});
 group(3,()=>at(730,700,1.9,()=>{F.sideMan({beard:'whisk',tails:1,socks:false,legs:md,cloth:panno(.55),walk:8,arm:'0,-134,7 6,-114,6 22,-116,4.6'});foglio(31,-124,8)}));
 group(4,()=>at(640,732,2.1,()=>{F.sideMan({beard:'mous',socks:false,legs:lt,cloth:panno(.42),walk:9,arm:'0,-134,7 7,-114,6 23,-118,4.6'});foglio(32,-126,-8)},{flip:true}));
 // ritratto staccato: chiodo e segno chiaro sul muro
 smudge(1000,250,110,130,.6,{rub:true});flat(box(930,140,140,180),{t:.15,o:2,ot:.3});seg(1000,132,1000,138,6);
 smudge(330,812,340,30,.85);smudge(1150,820,430,34,.85);
 // D'Amato, Di Biase, Crocco
 const fango=()=>{for(const x of [-9,-3,4,10,15])ell(x,-5-rnd()*9,2.4,2,{t:.55,o:0});lines(['-10,1 18,2'],4,.7,.6)};
 group(6,()=>at(180,792,2.72,()=>{line([[-13,-70],[-20,-196]],8,.95,1);uomo({beard:'mous',cloth:lt,legs:dk,arm:'0,-134,7 -5,-111,6 2,-91,4.6'},cappellaccio);fango()}));
 group(6,()=>at(300,806,2.86,()=>{line([[-12,-72],[-17,-204]],8,.95,1);F.sideMan({hat:'cap',beard:'dark',hair:'short',cloth:panno(.45),legs:md,arm:'0,-134,7 9,-114,6 20,-124,4.6'});fango()}));
 group(7,()=>at(438,816,2.98,()=>{line([[-13,-72],[-20,-206]],9,.95,1);F.sideMan({beard:'none',cloth:panno(.64),legs:dk,arm:'0,-134,7.4 1,-111,6.4 15,-98,4.8',hs:1.02});at(1,-146,1.02,barba30);limb('-9,-139,2 10,-100,2',{t:.25,o:2.5});at(26,-89,1.05,cappelloPosato,{rot:72});ell(18,-96,4.8,4.8,skin);coccarda(7,-126,5.6,[.85,.02,.5],8);fango()}));
 // Boldoni in piedi, firma senza guardare
 group(6,()=>at(1130,812,2.95,()=>{F.sideMan({beard:'none',socks:false,legs:panno(.5),cloth:panno(.76),tails:1,look:-3,arm2:'0,-134,7 16,-112,6 34,-88,4.6',arm:null});
  at(1,-146,1,()=>{shape('-1,-14! 2,-10.5 8.7,-10.6! 10,-6 8,-1 3,1 -1,-3',{t:.6,o:2,h:{a:80,gap:5,w:2.4,t:.8}});limb('4,-9.6,1.2 8.8,-10.4,1.4',bk)},{rot:-3});
  flat('-7,-150 7,-149 7,-142 -8,-143',{t:.3,o:2.5});for(let i=0;i<6;i++)ell(10.4-i*.2,-136+i*7,1.3,1.3,{t:0,o:0});
  shape('-14,-98! 0,-94 13,-98! 13,-88 0,-84 -14,-88!',{t:.04,o:3});line('-12,-93 0,-89.5 12,-93',2.4,.7);limb('-7,-90,3 -12,-68,3.4 -10,-60,4',{t:.05,o:2.6});
  L.under('-1,-134,7.6 9,-110,6.4 31,-91,4.8',panno(.76)(60));shape('-9,-142! 5,-142! 7,-134 4,-130 -10,-131!',{t:.1,o:2.8});lines(['-8,-131 -9,-126','-4,-130 -5,-125','0,-130 0,-125','4,-131 4,-126'],2.4)},{flip:true}));
 // tavolo sepolto di fogli
 group(5,()=>{flat('770,572 1190,572 1226,622 730,622',{t:.3,o:6,h:{a:1,gap:13,w:7,t:.25}});flat('742,622 1214,622 1204,836 754,836',{t:.66,o:6,h:{a:87,gap:26,w:12,t:.4}});cut('750,632 1208,632',5,.5);
  const f=(x,y,w,r)=>at(x,y,1,()=>{flat([[-w*.44,-9],[w*.5,-10],[w*.56,11],[-w*.5,12]],{t:.02,o:3});lines([[[-w*.34,-3],[w*.36,-4]],[[-w*.36,4],[w*.3,3]]],2.2,.7,.7)},{rot:r});
  for(const [x,y,w,r] of [[800,596,70,4],[860,606,80,-7],[930,588,74,6],[1180,600,60,-4],[960,612,86,-3],[1110,612,80,5],[880,586,60,-12]])f(x,y,w,r);
  for(let i=0;i<7;i++)flat(box(782+(i*7)%9,570-i*9,96-(i*5)%8,9),{t:.03,o:3});for(let i=0;i<4;i++)flat(box(1130+(i*5)%8,574-i*9,72,9),{t:.03,o:3});
  flat('1000,584 1080,582 1090,608 994,610',{t:0,o:4});lines(['1008,592 1060,590','1006,600 1050,599'],2.6,.75);shape('900,578! 898,556 908,548 908,538! 928,538! 928,548 938,556 936,578!',bk);
  flat('744,640 830,630 836,690 760,700',{t:.02,o:3.5});lines(['758,652 820,645','761,664 824,657','764,676 800,672'],2.4,.7)});
 ell(1036,556,17,14,skin);line('1030,586 1024,548 1002,500',4.5);shape('1016,532! 988,506 980,462! 1006,484 1022,522',{t:0,o:3.5});
 return ['Potenza, davanti al colonnello','Un colonnello in piedi firma delle carte su un tavolo ingombro; davanti a lui tre uomini armati alla meglio, il primo con il cappello in mano.']};
R.campo=()=>{
 flat(box(0,0,1600,430),{t:.56,o:0,h:{a:-3,gap:34,w:36,t:.24}});smudge(400,120,420,90,.5);smudge(1300,90,420,100,.55);smudge(1130,230,300,60,.45,{rub:true});
 shape('-20,372! 260,330 560,350 860,318 1200,346 1620,310! 1620,440! -20,440!',{t:.72,o:0,h:{a:10,gap:20,w:16,t:.2}});
 // il fiume
 flat('0,404 1600,396 1600,520 0,528',{t:.4,o:0,h:{a:0,gap:15,w:12,t:.36}});ell(1130,206,30,30,{t:0,o:0});smudge(1130,206,110,90,.55,{rub:true});for(let i=0;i<26;i++){const x=120+rnd()*1340,y=414+rnd()*92;cut([[x,y],[x+60+rnd()*120,y-1]],4,.5)}for(let i=0;i<11;i++){const w=20+i*5+rnd()*40,c=1130+(rnd()-.5)*50;cut([[c-w,410+i*9],[c+w*(.5+rnd()*.6),409+i*9]],3+rnd()*4,.75)}smudge(1130,450,260,50,.7,{rub:true});
 flat('0,512 420,500 900,516 1600,498 1600,900 0,900',{t:.62,o:0,h:{a:1,gap:26,w:22,t:.3}});
 lines(Array.from({length:34},(_,i)=>{const x=40+i*47+rnd()*20,h=40+rnd()*50;return `${x|0},${(520+rnd()*10)|0} ${(x+6)|0},${(520-h*.6)|0} ${(x+16)|0},${(520-h)|0}`}),4,.92,.85);
 smudge(800,640,620,250,1,{rub:true});smudge(800,560,240,220,.75,{rub:true});
 // fucili a fascio
 smudge(1470,560,90,150,.55,{rub:true});for(const [a,b] of [[-74,18],[-28,-10],[34,10],[76,-18]]){line([[1475+a,690],[1475+b,428]],9,0,.35);line([[1475+a,690],[1475+b,428]],6,.95,1);line([[1475+a,690],[1475+a*.8+b*.2,640]],14,.95,1)}line("1455,462 1475,470 1495,460",5,.95);
 const uno=(x,y,s,o,flip,sopra)=>group(4,()=>at(x,y,s,()=>{terra(o);if(sopra)at(6,-70,1.05,sopra,{rot:o.look||0})},{flip}));
 at(-150,-112,1.19,()=>{smudge(800,760,560,60,.35);
 // dall'altra parte del fuoco, sfumati
 group(3,()=>{at(640,650,1.9,()=>gradinoBasso({hat:'wide',beard:'full',cloth:md}));at(790,636,1.8,()=>gradinoBasso({hat:'none',cloth:lt}));at(946,650,1.9,()=>gradinoBasso({hat:'cap',beard:'mous',cloth:panno(.75)}))});
 smudge(640,600,80,80,.22,{rub:true});smudge(790,590,100,90,.3,{rub:true});smudge(946,600,80,80,.22,{rub:true});
 // intorno
 uno(400,760,2.5,{cloth:panno(.6),legs:dk,look:0,lean:6,girth:1.05},false,testaCrocco());
 uno(262,700,2.1,{hat:'cap',beard:'white',hair:'white',cloth:lt,legs:md,lean:8,look:10},false);
 uno(1180,764,2.5,{cloth:panno(.78),legs:md,lean:5,look:-4,shoe:'soldato',arm:'7,-60,6.5 20,-44,5.8 40,-58,4.4'},true,()=>{ell(6.6,-15.8,3.1,3.1,{o:3});line('3.6,-16 -3,-16.4',2.4)});
 uno(1330,700,2.05,{beard:'mous',cloth:md,legs:dk,lean:14,look:12},true,cappellaccio);
 for(const x of [0,1])fuoco(800,772,1.35-x*.0);
 });soft(()=>{smudge(800,450,70,150,.35,{rub:true})});for(let i=0;i<14;i++){const x=750+rnd()*110,y=460+rnd()*150;seg(x,y,x+2,y-6,4,0,.9)}
 return ['Vicino a Capua','Un campo di notte: uomini vestiti ognuno a modo suo seduti intorno a un fuoco, i fucili appoggiati insieme, un fiume scuro sullo sfondo.']};
// seduto per terra di fronte, gambe incrociate: come gradino() ma basso
function gradinoBasso(o){at(0,-14,1,()=>{const f=o;flat('-30,2 30,2 34,14 -34,14',{t:.7,o:3});limb('-24,8,9 10,10,7',dk(5));limb('24,8,9 -10,12,7',md(5));busto(f)})}
function busto({hat,beard,cloth=dk}){shape('-8,-60! -19,-55 -23,-45 -20,-22 -19,4! 19,4! 20,-22 23,-45 19,-55 8,-60! 0,-57',cloth(80));flat('-5,-59 5,-59 6,-10 -6,-10',{t:.06,o:2.2});
 for(const s of [-1,1]){limb(`${s*20},-50,6.2 ${s*27},-26,5.6 ${s*8},-8,4.4`,cloth(75));ell(s*5,-6,4.6,4,skin)}
 at(0,-59,1,()=>{ell(0,-12,8.6,13,{t:.1,o:3});shape('-9,-14! -9.8,-20 -5,-26.5 5,-27 9.8,-20 9,-14! 7.8,-19! 3,-21.5 -4,-20 -7.6,-18!',bk);for(const s of [-1,1])seg(s*5,-14.4,s*2.6,-14.1,2.6);line('.3,-13 1.4,-9.8 -.6,-9.4',2,.8);
  if(beard==='full')shape('-8.6,-12 -7.5,-2 0,4 7.5,-2 8.6,-12 5,-7.5 0,-8.6 -5,-7.5',bk);else if(beard==='mous')limb('-4.5,-7,1.2 0,-8.3,1.7 4.5,-7,1.2',bk);
  if(hat==='wide')cappellaccioB();if(hat==='cap')shape('-10,-16! -10.5,-25 -4,-30 6,-29 10.5,-23 10,-16! 0,-19',md(30))})}
module.exports={R,panno,palazzo,busto};
require('./c4_vignette2');
if(require.main===module){const who=process.argv.slice(2),k=Object.keys(R);for(const n of who.length?who:k){L.reset(541+k.indexOf(n)*43);const [t,d]=R[n]();render('c4_'+n,t,d,{dir:path.join(__dirname,'../../img/vignette')})}}
