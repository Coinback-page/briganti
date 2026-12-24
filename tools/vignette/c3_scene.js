// Vignette del capitolo 3 (1600x900). Uso: node c3_scene.js [nome...] -> img/vignette/c3_<nome>.svg
const {L,F,wash,box,bk,curve,chain,horse,shoes,terra,faces,gun}=require('./c3_lib');
const path=require('path');
const {rnd,at,shape,flat,limb,ell,rect,line,lines,seg,cut,smudge,soft,group,under}=L,{dk,md,lt,skin}=F;
const R={};
const erba=(n,x0,x1,y0,y1,h,w=4,t=.85,o=.8)=>lines(Array.from({length:n},()=>{const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0),k=h*(.6+rnd()*.7),b=(rnd()-.4)*h*.5;return `${x|0},${y|0} ${(x+b*.35)|0},${(y-k*.6)|0} ${(x+b)|0},${(y-k)|0}`}),w,t,o);
const tronco=(x,y,h,w,lean=0,t=.8)=>limb([[x-w*.25,y,w*1.35],[x+lean*.2,y-h*.12,w],[x+lean*.6,y-h*.55,w*.86],[x+lean,y-h,w*.7]],{t,o:5,h:[{a:86,gap:13,w:5,t:.5}]});
// ramo spoglio che si divide
function ramo(x,y,a,l,w,n,t=.93){const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l,m=(rnd()-.5)*l*.22;limb([[x,y,w],[(x+X)/2+m,(y+Y)/2+m*.4,w*.82],[X,Y,w*.62]],{t,o:0});if(n>0)for(const q of [-.5-rnd()*.25,.35+rnd()*.35])ramo(X,Y,a+q,l*(.66+rnd()*.14),w*.6,n-1,t);if(n>1)ramo((x+X)/2+m,(y+Y)/2,a+(rnd()<.5?-1:1)*(.7+rnd()*.3),l*.55,w*.42,n-2,t)}
R.macchia=()=>{
 flat(box(0,0,1600,620),{t:.44,o:0,h:[{a:86,gap:30,w:30,t:.2},{a:98,gap:80,w:12,t:.3}]});
 smudge(200,120,520,330,.7);smudge(1450,160,460,360,.7);smudge(800,40,700,150,.6);smudge(860,330,330,190,.95,{rub:true});smudge(1230,300,140,190,.6,{rub:true});
 // tronchi lontani e cespugli
 for(const [x,w] of [[90,16],[210,12],[560,14],[655,10],[790,12],[925,9],[1010,13],[1130,10],[1300,14],[1500,18]])tronco(x,600+rnd()*20,640,w,(rnd()-.5)*50,.62);
 const ces=(x,y,s,t)=>shape(Array.from({length:12},(_,i)=>{const q=Math.PI*(1+i/11);return [x+Math.cos(q)*s*(.9+rnd()*.35),y+Math.sin(q)*s*(.5+rnd()*.3)]}).concat([[x+s,y+s*.2],[x-s,y+s*.2]]),{t,o:2.5,ot:.8,h:[{a:40+rnd()*70,gap:17,w:9,t:.5}]});
 for(let i=0;i<11;i++)ces(i*160+rnd()*40,610+rnd()*24,95+rnd()*40,.52+rnd()*.14);
 flat('0,610 1600,600 1600,900 0,900',{t:.34,o:0,h:[{a:-3,gap:28,w:26,t:.22},{a:4,gap:60,w:9,t:.4}]});
 erba(70,20,1580,620,690,34,4,.8,.7);
 // fogliame in alto
 for(let i=0;i<13;i++){const x=i*135+rnd()*50,s=95+rnd()*50;shape(Array.from({length:11},(_,k)=>{const q=k/11*6.28;return [x+Math.cos(q)*s*(.8+rnd()*.45),20+Math.sin(q)*s*(.6+rnd()*.4)]}),{t:.72,o:0,h:{a:30+rnd()*90,gap:20,w:11,t:.5}})}
 // Cosimo, in disparte
 smudge(1395,676,130,24,.7);
 group(5,()=>at(1430,676,2.75,()=>terra({cloth:lt,legs:dk,hat:'cap',look:14,lean:8,arm:'7,-60,6.5 22,-42,5.6 40,-45,4.4',arm2:'7,-60,6.5 24,-40,5.6 42,-40,4.4',face:faces.corta(.2)}),{flip:true}));
 // grande albero di Canio
 tronco(200,800,900,72,-30,.7);limb('190,790,40 110,815,22 30,825,8',{t:.7,o:5});limb('240,800,34 320,818,14 370,826,6',{t:.7,o:5});
  group(5,()=>at(262,812,4.3,()=>gun(),{rot:-92}));
 smudge(420,806,230,34,.8);
 // Titta, ride
 smudge(700,742,190,26,.75);
 group(6,()=>at(660,742,3.35,()=>{terra({cloth:md,legs:dk,lean:-9,look:-9,hair:'short',k:[34,-40],f:[60,-5],arm:'6,-60,6.5 12,-36,5.6 32,-33,4.4',arm2:null,face:faces.ride,mid(){at(-22,-26,1,gun,{rot:-9})}})}));
 // Canio
 group(6,()=>at(350,806,3.7,()=>terra({cloth:dk,legs:md,hat:'cone',look:15,hair:'white',face:faces.corta(.3),lean:-5,k:[37,-43],f:[60,-5],k2:[30,-47],f2:[44,-5],arm:'6,-60,6.8 14,-38,6 35,-44,4.6'})));
 // Carmine
 smudge(850,790,190,95,.95,{rub:true});
 smudge(1050,838,330,40,.85);
 group(7,()=>at(1200,834,4.1,()=>terra({cloth:lt,legs:md,shoe:'soldato',lean:-10,look:6,k:[42,-22],f:[88,-7],k2:[34,-45],f2:[56,-6],arm2:'6,-60,6.6 26,-42,5.8 42,-44,4.6',arm:'4,-60,7 -14,-34,6 -21,-6,4.6',girth:1.12}),{flip:true}));
 
 erba(46,30,1570,850,895,46,5,.95,.85);erba(24,380,620,812,850,30,4,.9,.8);
 return ['Alla macchia','Quattro uomini seduti nel fitto di un bosco, senza fuoco; il più giovane ha ai piedi un paio di scarpe da soldato, e gli altri le guardano.']};
R.strada=()=>{
 wash('60,60 1540,60 1540,330 60,340',.12,-3,38);smudge(400,140,460,70,.35);smudge(1180,110,420,60,.35);
 shape('-20,372! 180,330 380,352 620,316 860,340 1120,322 1360,346 1620,318! 1620,430! -20,430!',{t:.26,o:3,ot:.6,h:{a:12,gap:18,w:14,t:.18}});
 wash('0,384 1600,376 1600,640 0,640',.17,-2,24);lines(['30,392 700,384 1580,380'],4,.7,.6);
 for(const [x,y,s] of [[250,400,26],[330,398,18],[1400,394,24],[1470,398,17],[930,388,14]]){shape([[x-s,y],[x-s*.9,y-s*.9],[x,y-s*1.5],[x+s*.9,y-s],[x+s,y]],{t:.66,o:2})}
 // strada bianca: dal fondo a destra passa davanti al fosso
 shape('1190,386! 1120,410 1060,440 900,476 640,512 300,556 -20,610! -20,740! 1620,740! 1620,640! 1500,560 1360,490 1290,440 1250,410 1236,386!',{t:0,o:0});
 lines(['1190,386 1120,410 1060,440 900,476','860,482 640,512 300,556 40,602','1236,386 1252,412 1290,440 1360,490','1390,506 1500,560 1590,624'],6,.8,.7);
 lines(['1180,420 1000,480 600,560 60,680','1230,430 1240,500 1100,620 860,720'],5,.4,.35);
 // viandanti piccoli, coi due cavalli per la briglia
 const via=(x,y,s,o,h)=>{smudge(x+50*s,y,120*s,9*s,.45);horse(x+86*s,y-2,s*.95,{flip:true,walk:9,saddle:1,...h});group(3,()=>at(x-32*s,y,s,()=>F.sideMan({arm:'0,-134,7 -8,-114,6 -18,-122,4.4',walk:8,...o}),{flip:true}));line([[x-10*s,y-122*s],[x-24*s,y-150*s]],2.5)};
 via(1172,470,.5,{hat:'cone',cloth:dk,legs:md},{t:.55});via(985,505,.6,{hat:'cone',cloth:md,legs:dk},{t:.25});
 // orlo del fosso
 shape('-20,690! 200,668 480,684 800,664 1100,682 1380,660 1620,676! 1620,920! -20,920!',{t:.6,o:5,h:[{a:-4,gap:26,w:24,t:.4},{a:60,gap:50,w:8,t:.4}]});
 erba(90,10,1590,668,700,80,5,.92,.9);
 // tre uomini di schiena, dentro il fosso
 const nuca=(x,y,s,{hat,c,lean=0,hair=.88})=>group(7,()=>at(x,y,s,()=>{
  shape('-14,-22! -40,-12 -62,10 -72,60 -74,130! 74,130! 72,60 62,10 40,-12 14,-22!',c);line('0,-14 2,40 -2,110',3.5,.8,.7);lines(['-40,-10 -46,30 -44,80','42,-8 48,30 46,80'],3,.7,.5);
  limb('0,-34,12 0,-14,15',{t:.28,o:0});
  shape('-22,-52 -24,-80 -14,-100 0,-105 14,-100 24,-80 22,-52 14,-34 0,-31 -14,-34',{t:hair,o:3});ell(-24,-64,4.5,8,F.skin);ell(24,-64,4.5,8,F.skin);
  if(hat){shape('-27,-74! -22,-116 0,-126 22,-116 27,-74! 0,-66',{t:.78,o:4,h:{a:82,gap:12,w:7,t:.4}});shape('-54,-68 -28,-80 0,-74 28,-80 54,-68 30,-56 0,-52 -30,-56',{t:.95,o:3})}
 },{rot:lean}));
 // fucile appoggiato all'orlo
 nuca(330,752,1.95,{hat:1,c:dk(80),lean:3});
 group(5,()=>at(400,746,3.95,gun,{rot:-25}));
 nuca(880,762,2.1,{c:{...lt(80),t:.1},lean:2});
 nuca(1300,768,1.9,{hat:1,c:md(80),lean:-5});
 erba(90,-10,1610,880,930,110,6,.95,.9);erba(16,480,640,870,920,230,7,.98,.9);erba(16,950,1110,870,920,230,7,.98,.9);
 erba(22,20,200,820,900,260,7,.96,.9);erba(22,1400,1590,820,900,270,7,.96,.9);
 return ['La strada vista dal fosso','Una strada di campagna vista da dentro un fosso: tra l’erba le spalle di tre uomini nascosti, e lontano due viandanti che arrivano con due cavalli.']};
R.potenza=()=>{
 flat(box(0,0,1600,900),{t:.5,o:0,h:[{a:87,gap:30,w:30,t:.18},{a:92,gap:90,w:10,t:.3}]});
 smudge(1500,260,360,460,.85);smudge(110,300,260,520,.75);smudge(840,30,760,130,.65);smudge(800,250,460,210,.6,{rub:true});
 // finestra alta a sinistra, tagliata
 flat('150,60 320,60 320,330 150,330',{t:0,o:8});seg(235,60,235,330,8);seg(150,190,320,190,7);smudge(300,430,300,260,.55,{rub:true,rot:35});
 // crocifisso
 smudge(796,150,90,110,.75,{rub:true});seg(796,84,796,214,11,.95,1);seg(758,124,834,124,10,.95,1);
 // schienali e giudici: quelli a destra si perdono nel buio, non si contano
 const giud=(x,y,s,k,r=0)=>at(x,y,s,()=>{
  shape('-10,-50! -24,-44 -31,-30 -32,4! 32,4! 31,-30 24,-44 10,-50!',{t:.95,o:3});shape('-5,-49! 5,-49! 7,-30 0,-26 -7,-30',{t:k,o:0});
  at(0,-50,1,()=>{limb('0,-4,6 0,4,6',{t:.35+k,o:0});shape('-8,-10 -8.6,-19 0,-25 8.6,-19 8,-10 4.6,-2.4 0,-.6 -4.6,-2.4',{t:.16+k,o:2.5});soft(()=>{shape('-8,-19 0,-17 0,-1 -5,-3 -8,-10',{t:.42+k*.8,o:0});shape('-6,-16.5 6,-16.5 5,-13.5 -5,-13.5',{t:.55+k*.6,o:0});shape('-3,-7 3,-7 2,-5.4 -2,-5.4',{t:.5+k*.6,o:0})});
   shape('-9.6,-18! -10,-26 -6,-28.6 6,-28.6 10,-26 9.6,-18! 0,-21',{t:.95,o:2})},{rot:r})});
 group(4,()=>{giud(1380,372,3,.4,6);giud(1510,384,3,.55,-4)});smudge(1520,280,220,240,.8);
 group(4,()=>{giud(520,378,2.9,.12,8);giud(700,370,3.15,.03,10);giud(1085,370,3.1,.08,-12);giud(1235,374,3,.2,-6);giud(890,362,3.4,0,0)});
 // il banco alto
 flat('400,356 1640,356 1640,394 392,394',{t:.6,o:6,h:{a:2,gap:14,w:7,t:.4}});flat('420,394 1640,394 1640,690 420,690',{t:.84,o:6,h:{a:88,gap:36,w:14,t:.35}});
 for(let i=0;i<6;i++)flat(box(455+i*200,424,160,232),{o:5,ot:.98});cut('420,402 1560,402',4,.55);for(let i=0;i<5;i++)cut([[463+i*200,432],[608+i*200,432]],2.5,.3);
 flat('760,346 830,340 838,354 764,358',{t:0,o:3});flat('1010,342 1100,346 1096,358 1006,356',{t:.02,o:3});shape('640,358! 636,336 648,322 652,308! 664,308! 668,322 680,336 676,358!',bk);
 // pavimento
 flat('0,690 1600,690 1600,900 0,900',{t:.4,o:0,h:{a:2,gap:24,w:18,t:.28}});line('0,690 1600,690',6);smudge(520,840,430,90,.6,{rub:true});
 // cancelliere al tavolino, chino
 smudge(1130,868,360,34,.85);
 group(6,()=>{
  for(const [x,X] of [[1290,1282],[1380,1392]])seg(x,770,X,866,15);flat('1268,756 1402,756 1402,774 1268,774',dk(5));
  // gambe
  limb('1330,748,28 1250,752,24 1222,768,20',{t:.8,o:4});limb('1226,770,18 1232,820,14 1240,856,11',{t:.8,o:4});shape('1252,846! 1230,844 1190,862 1190,872! 1252,872!',bk);
  // schiena curva sul registro
  at(1272,566,2.75,()=>F.headP({hair:'white'}),{flip:true,rot:-34});
  shape('1376,760! 1392,690 1380,610 1330,556 1270,540! 1236,562! 1244,620 1270,680 1280,762!',{t:.8,o:5,h:[{a:70,gap:14,w:7,t:.5}]});
   // tavolino e registro
  flat('960,656 1236,656 1236,672 960,672',{t:.6,o:5});for(const x of [980,1204])flat(box(x,672,16,196),{t:.75,o:4});flat('986,672 1210,672 1210,696 986,696',{t:.8,o:3});
  shape('1000,654! 1010,632 1050,622 1092,636! 1092,656!',{t:0,o:4});shape('1092,656! 1092,636! 1130,620 1176,628 1190,654!',{t:0,o:4});lines(['1016,640 1046,632 1080,642','1104,640 1136,630 1174,638'],3,.8);
  under('1318,592,20 1276,652,17 1196,640,12',{t:.8,o:4,h:{a:60,gap:12,w:6,t:.5}});ell(1182,638,14,11,skin)});
 // Carmine di spalle, con le mani legate
 smudge(610,876,230,30,.9);
 group(8,()=>at(610,862,3.12,()=>F.backMan({arms:'behind',cloth:lt,legs:md,hs:1.04})));
 return ['La Gran Corte speciale','Un’aula di tribunale: in alto alcuni giudici vestiti di nero, in basso un cancelliere che legge un registro e, di spalle, un giovane in piedi con le mani legate.']};
module.exports={R,erba,tronco,ramo};
if(require.main===module){require('./c3_scene2');const who=process.argv.slice(2),dir=path.join(__dirname,'../../img/vignette'),all=Object.keys(R);
 for(const n of who.length?who:all){L.reset(17+all.indexOf(n)*41);const [t,d]=R[n]();L.render('c3_'+n,t,d,{dir})}}
