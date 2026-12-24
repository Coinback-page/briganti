// Vignette del capitolo 5. Uso: node c5_vignette.js [nome...] -> img/vignette/c5_<nome>.svg
const K=require('./c5_lib'),path=require('path');
const {L,F,wash,box,bk,horse,shoes,terra,gun,hatW,beardP,man,back,axe,roncola,headF,sitF,rider,rear,mule,tuft,castello}=K;
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,soft,group,render}=L,{dk,md,lt,skin}=F;
const R={};
const blk=a=>({...dk(a),t:.8});
// giacca militare: grigio medio, colletto scuro, niente bottoni
const mil=a=>({...md(a),t:.3});
shoes.pezze=()=>{shape('-6,-13! 6,-13! 9,-7 18,-4 20,0 17,2.4! -6,2.4 -8,-4',{t:.04,o:3});lines(['-6,-9 7,-5','-7,-3 9,-8','6,-6 12,1','-5,-13 5,-10','12,-5 17,1'],2.2)};
R.cerchio=()=>{
 flat(box(0,0,1600,900),{t:.7,o:0,h:[{a:88,gap:34,w:30,t:.2},{a:4,gap:44,w:16,t:.2}]});
 smudge(840,560,760,340,.75,{rub:true});smudge(840,640,520,190,.9,{rub:true});
 for(const [x,w,t] of [[250,17,.8],[395,13,.74],[520,20,.82],[668,12,.7],[770,15,.74],[930,13,.7],[1030,20,.82],[1160,14,.74],[1290,22,.84],[1420,15,.78]])limb([[x+8,-20,w*.7],[x-3,250,w*.85],[x,520,w]],{t,o:3,h:{a:88,gap:12,w:6,t:.3}});
 // uomini in ombra, in piedi tra i tronchi
 for(const [x,y,s,f] of [[330,560,1.35,0],[455,545,1.25,0],[1105,548,1.25,1],[1225,560,1.35,1],[860,520,1.1,0]])at(x,y,s,()=>{const o={t:.66,o:2.5};shape('-10,-146! -23,-138 -25,-100 -23,-40! 23,-40! 25,-100 23,-138 10,-146!',o);for(const q of [-9,9])limb(`${q},-44,7 ${q},-2,5`,o);ell(0,-157,8.5,11,{t:.4,o:2.5});at(0,-146,1,()=>hatW(.85));line([[26,-60],[31,-190]],4)},{flip:!!f});
 // fuoco basso
 smudge(850,700,200,60,.5);smudge(850,640,150,100,1,{rub:true});
 for(const [x,s] of [[600,1.8],[735,1.82],[968,1.85],[1100,1.8]]);
 const S=(x,y,s,o)=>{smudge(x,y+4,52*s,9*s,.6);group(5,()=>at(x,y,s,()=>sitF(o)))};
 S(752,616,1.72,{hat:'cone',beard:'full',cloth:md,item:()=>line([[-52,-26],[44,-38]],7,.92,1)});
 S(905,606,1.68,{hat:'wide',beard:'mous',cloth:dk});
 S(1050,622,1.74,{beard:'grey',cloth:lt,legs:dk,item:()=>at(-44,-32,1,()=>axe(52),{rot:82})});
 group(4,()=>{limb('780,706,10 905,690,9',bk);limb('800,690,9 920,708,10',bk);limb('812,712,8 880,682,8',bk);shape('806,692! 796,664 814,640 820,610! 838,636 850,592! 866,640 880,618! 902,660 890,692!',{t:0,o:4});lines(['830,688 834,662 846,646','862,688 864,660 856,632','880,684 882,664'],4,.6,.7)});
 for(let i=0;i<14;i++)ell(770+rnd()*170,560-rnd()*170,2.5,2.5,{t:0,o:0});
 const G=(x,y,s,o,flip)=>{smudge(x+(flip?-28:28)*s,y+4,58*s,9*s,.65);group(6,()=>at(x,y,s,()=>terra(o),{flip}))};
 // Ninco Nanco, magro, fucile sulle ginocchia
 G(262,790,2.75,{cloth:dk,legs:md,girth:.86,beard:'dark',look:4,face:()=>hatW(),arm:'7,-59,6 16,-42,5.4 32,-47,4.4',handOver:()=>{at(-12,-46,.8,()=>gun(),{rot:-6});ell(35,-47,4.6,4.4,skin);L.under('7,-59,6 16,-42,5.4 32,-46,4.4',dk(65))}});
 // Arcangelo, giacca militare senza bottoni e pezze ai piedi
 G(1152,728,2.3,{cloth:mil,legs:lt,beard:'mous',shoe:'pezze',arm:'7,-60,6.5 22,-44,5.8 34,-50,4.4',face:()=>{shape('-9,2! -8,-4 -2,-2 4,-3 5,2! 0,5',bk)}},true);
 // Savino con la scure e Sabatino accanto
 G(1478,752,2.2,{cloth:lt,legs:md,hs:1.1,girth:.84,arm:'7,-58,5.6 20,-44,5 34,-46,4'},true);
 G(1362,826,2.7,{cloth:md,legs:dk,beard:'dark',hair:'white',lean:6,look:4,face:()=>{shape('0,-11! 4,-9.5 8.7,-10.4! 10,-7 8.5,-1 4,1 0,-4',{t:.4,o:2,h:{a:80,gap:5,w:2.4,t:.8}});F&&at(0,0,1,()=>{shape('-9,-19! -6.5,-32 0,-36 5.5,-32 9,-20! 0,-17',md(80));shape('-17,-19 -10,-21 0,-18.5 10,-21.5 16,-21 10,-16 0,-14 -11,-15',{t:.7,o:3})})},arm:'10,-58,6.6 20,-42,5.8 34,-46,4.4',handOver:()=>{at(12,-42,1,()=>axe(46),{rot:58});ell(36,-46,4.6,4.4,skin);L.under('10,-58,6.6 20,-42,5.8 33,-46,4.4',md(65))}},true);
 // Crocco di spalle
 smudge(610,866,170,26,.75);
 group(8,()=>at(610,862,2.95,()=>back({wide:1,cloth:blk,legs:dk,socks:false,over:()=>{limb('-19,-94,2.6 19,-94,2.6',{t:.3,o:3});}})));
 return ['Il cerchio nel bosco','Di notte, in un bosco, uomini seduti in cerchio intorno a un fuoco basso, col fucile o con la scure sulle ginocchia; un uomo col cappello largo sta in piedi, di spalle.']};
R.ripacandida=()=>{
 wash('60,50 1540,50 1540,330 60,340',.08,-5,40);
 // casa di fondo a destra, in salita
 const col=(p,t,g=22)=>flat(p,{t,o:5,h:[{a:88,gap:g,w:g*.9,t:.14}]});
 flat('1010,470 1010,180 1130,120 1250,180 1250,440',{t:.2,o:5,h:{a:88,gap:24,w:20,t:.14}});line('996,186 1130,114 1264,186',8);rect(1100,230,34,50,bk);
 // caserma
 col('470,610 470,170 1010,170 1010,560',.08,30);flat('452,172 1028,172 1028,140 452,140',{t:.5,o:5,h:{a:88,gap:12,w:5,t:.4}});line('470,352 1010,346',5,.8,.7);
 for(const x of [540,700,860,950]){rect(x,216,20,70,bk);rect(x,392,18,62,bk)}
 for(let i=0;i<14;i++){const x=490+rnd()*480,y=190+rnd()*380;line([[x,y],[x+34,y-3],[x+36,y+16]],3,.6,.4)}
 flat('742,592 742,404 850,404 850,584',{t:.16,o:6});flat('758,590 758,420 834,420 834,584',{t:.82,o:5,h:{a:88,gap:15,w:4,t:.95}});cut('796,424 796,584',3,.6);for(const y of [470,536])limb([[762,y,7],[832,y-2,7]],{t:.35,o:4});for(const x of [772,784,808,822])for(const y of [446,506,562])ell(x,y,2.5,2.5,{t:0,o:0});
 // terra in salita verso destra
 flat('0,690 470,612 1010,560 1600,470 1600,900 0,900',{t:.05,o:0,h:{a:-7,gap:34,w:20,t:.12}});line('0,692 470,612 1010,560 1600,472',5,.8,.7);
 lines(Array.from({length:44},()=>{const x=60+rnd()*1460,y=640-x*.08+rnd()*210;return `${x|0},${y|0} ${(x+14)|0},${(y-6)|0} ${(x+30)|0},${(y-1)|0}`}),3,.6,.45);
 // casa vicina a sinistra, muro in ombra
 flat('0,40 330,110 330,640 0,730',{t:.42,o:6,h:[{a:86,gap:22,w:20,t:.22},{a:8,gap:64,w:7,t:.3}]});flat('-10,-10 366,84 366,122 -10,46',{t:.75,o:5});flat('96,700 96,420 196,430 196,674',{t:.9,o:6});rect(230,230,46,70,bk);
 // casa vicina a destra
 flat('1370,60 1620,0 1620,620 1370,520',{t:.18,o:6,h:[{a:88,gap:26,w:22,t:.18}]});flat('1344,62 1620,-14 1620,24 1344,98',{t:.7,o:5});flat('1448,548 1448,330 1530,320 1530,580',{t:.9,o:6});rect(1420,170,40,64,bk);
 // ombra dura
 flat('330,640 470,612 600,640 520,730 200,820 0,850 0,730',{t:.4,o:0,h:{a:-14,gap:18,w:14,t:.3}});
 const G=(x,y,s,o,flip)=>{smudge(x+(flip?26:-26),y+3,44*s,7*s,.6);group(5,()=>at(x,y,s,()=>man(o),{flip}))};
 // addossati alla caserma, ai due lati della porta
 G(560,626,1.32,{hat:'cone',cloth:dk,beard:'dark',arm:'0,-134,7 6,-114,6 14,-104,4.6',over:()=>at(16,-102,1,()=>axe(46),{rot:8})});
 G(640,622,1.34,{cloth:lt,legs:dk,hat:'cap',arm:'0,-134,7 5,-112,6 15,-110,4.6',over:()=>at(17,-108,1,()=>roncola(44),{rot:4})});
 G(698,614,1.3,{wide:1,cloth:md,beard:'mous',arm:'0,-134,7 -4,-114,6 12,-104,4.6',over:()=>{at(8,-78,.95,()=>gun(),{rot:-84});ell(15,-104,4.6,4.4,skin)}});
 G(912,594,1.3,{hat:'cone',cloth:lt,legs:md,arm:'0,-134,7 6,-114,6 14,-104,4.6',over:()=>at(16,-102,1,()=>axe(46),{rot:6})},true);
 G(978,586,1.28,{cloth:dk,legs:md,beard:'dark',arm:'0,-134,7 6,-114,6 14,-106,4.6',over:()=>at(16,-104,1,()=>roncola(44),{rot:6})},true);
 // in primo piano, lungo il muro di sinistra
 G(262,806,2.35,{hat:'cone',cloth:md,legs:dk,beard:'dark',arm:'0,-134,7 5,-112,6 16,-102,4.6',over:()=>at(18,-100,1,()=>axe(56),{rot:10})});
 G(392,752,2.05,{cloth:lt,legs:md,hat:'cap',look:-4,arm:'0,-134,7 6,-113,6 17,-106,4.6',over:()=>at(19,-104,1,()=>axe(52),{rot:6})});
 // lungo il muro di destra
 G(1400,640,1.75,{wide:1,cloth:dk,legs:md,beard:'mous',arm:'0,-134,7 -4,-114,6 12,-104,4.6',over:()=>{at(8,-78,.95,()=>gun(),{rot:-84});ell(15,-104,4.6,4.4,skin)}},true);
 G(1510,694,1.95,{cloth:md,legs:lt,beard:'dark',arm:'0,-134,7 6,-113,6 17,-104,4.6',over:()=>at(19,-102,1,()=>axe(52),{rot:6})},true);
 // Crocco a cavallo
 smudge(1160,846,250,24,.8);group(7,()=>{horse(1160,840,2.02,{t:.42,flip:true});at(1160,840,2.02,()=>rider({cloth:blk,legs:dk,full:1}),{flip:true})});
 return ['Ripacandida, davanti alla caserma','Una piazza di paese in salita con una caserma dalla porta sprangata; uomini con scuri, roncole e pochi fucili si tengono addossati ai muri, un uomo barbuto a cavallo sta in mezzo.']};
R.partenza=()=>{
 flat(box(0,0,1600,900),{t:.6,o:0,h:[{a:-4,gap:34,w:30,t:.2},{a:-3,gap:70,w:22,t:.25}]});smudge(300,90,600,130,.5);smudge(1300,130,520,150,.55);smudge(720,250,700,130,.5,{rub:true});
 // colle e citta'
 shape('-20,560! 160,500 330,430 470,372 640,330 800,330 940,378 1080,440 1280,480 1620,450! 1620,680! -20,680!',{t:.74,o:4,h:{a:20,gap:24,w:18,t:.2}});
 group(4,()=>{castello(640,322,1.12,.72);
  const cs=[];for(const [y,x0,x1,n] of [[372,440,860,9],[404,400,930,11],[438,380,960,11]])for(let i=0;i<n;i++)cs.push([x0+(x1-x0)*(i+.5)/n+(rnd()-.5)*14,y+rnd()*8-Math.abs(i-n/2)*-1.6]);
  for(const [x,y] of cs){const w=38+rnd()*14,h=26+rnd()*14;flat([[x-w/2,y],[x-w/2,y-h],[x,y-h-13],[x+w/2,y-h],[x+w/2,y]],{t:.62+rnd()*.16,o:3.6});rect(x-4,y-h+5,7,9,bk)}
  flat('716,402 716,282 744,282 744,402',{t:.68,o:4});flat('711,284 749,284 730,254',{t:.85,o:4});rect(725,296,10,16,bk)});
 // terra e strada
 flat('0,600 1600,560 1600,900 0,900',{t:.62,o:0,h:{a:-3,gap:26,w:20,t:.25}});
 shape('560,452! 470,500 380,560 330,640 200,760 40,910! 1010,910! 1240,770 1400,660 1500,590 1560,540! 1500,560 1380,610 1180,680 900,700 640,660 520,600 520,540 580,470 600,452!',{t:.22,o:0,h:{a:-10,gap:20,w:14,t:.2}});
 tuft(26,1150,1540,790,870,30,5);tuft(10,60,300,650,700,20,4);
 // coda piccola che scende dalla citta'
 for(const [x,y,s] of [[520,540,.34],[486,562,.4],[452,592,.48]])group(2,()=>at(x,y,s,()=>man({wide:1,cloth:blk,legs:dk,cape:.8,walk:6})));
 const W=(x,y,s,fn,flip)=>{smudge(x,y+2,80*s,9*s,.7);group(5,()=>at(x,y,s,fn,{flip}))};
 // testa della colonna, gia' sulla salita
 W(1500,592,.42,()=>rear({t:.62,turn:1}));W(1440,626,.56,()=>rear({t:.5,turn:1}));W(1366,664,.72,()=>rear({t:.6,turn:1,cape:.8}));W(1282,650,.7,()=>rear({t:.45,turn:-1}));
 smudge(1150,762,150,16,.75);group(5,()=>mule(1150,756,1.2,{t:.5,walk:6}));
 W(1262,770,1.12,()=>man({hat:'cone',cloth:dk,legs:md,walk:5,arm:'0,-134,7 6,-112,6 -14,-118,4.6'}));
 smudge(850,812,200,20,.8);group(6,()=>mule(840,806,1.55,{t:.4,walk:-5}));
 W(1040,820,1.6,()=>man({cloth:md,legs:dk,wide:1,beard:'dark',walk:7,arm:'0,-134,7 -8,-114,6 -30,-116,4.6'}));line('992,634 966,628 954,602',4);
 W(560,852,1.8,()=>man({cloth:lt,legs:md,hat:'cap',walk:8,arm:'0,-134,7 6,-112,6 18,-104,4.6',over:()=>{shape('-24,-140 -8,-156 10,-146 6,-130 -14,-124 -26,-128',{t:.3,o:4,h:{a:20,gap:9,w:4,t:.45}})}}));
 smudge(265,874,230,22,.85);group(7,()=>at(265,868,2.15,()=>rear({t:.36,cape:.52,turn:1})));
 return ['Via da Melfi, di notte','Una colonna di uomini a cavallo e di muli carichi si allontana di notte da una città sulla collina, col castello e tutte le finestre spente.']};
module.exports=R;
try{require('./c5_vignette2')}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
if(require.main===module){const who=process.argv.slice(2),dir=path.join(__dirname,'../../img/vignette');
 for(const n of who.length?who:Object.keys(R)){L.reset(505+Object.keys(R).indexOf(n)*37);const [t,d]=R[n]();render('c5_'+n,t,d,{dir})}}
