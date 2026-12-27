// Нээлт: хотод унтаад эртний Монголд сэрнэ. Бүгдийг кодоор зурна.
const PJ=()=>({...LOOK[who],hat:null,deel:'#7fa8e8',trim:'#ffffff',sash:'#6b93d6'});
const CITY=()=>({...LOOK[who],hat:null,plain:true,deel:who==='girl'?'#ff7fb0':'#ff7a45',trim:'#fff',sash:'#fff'});
const PALS=[{plain:true,deel:'#4fb3e8',trim:'#fff',sash:'#fff',hair:'#3a2a28',hat:'cap',hatc:'#1d2b52'},{plain:true,deel:'#ffc93c',trim:'#fff',sash:'#fff',hair:'#1f1a24',long:true}];
const SCENES=[
 {t:()=>`Багш: «${S.name}, монгол хэл 48 оноо.»`,d:(c,w,h,t)=>classScene(c,w,h,t)},
 {t:'«Bro! Чи монгол хэл дээрээ хэд авсан бэ?!»',d:(c,w,h,t)=>yardScene(c,w,h,t,1),b:'Ээ... би...'},
 {t:'«Монгол хэл надад хэрэггүй ээ. Би удахгүй Америк явна аа!»',d:(c,w,h,t)=>yardScene(c,w,h,t,0)},
 {t:()=>`Тэр шөнө ${S.name} унтаж байлаа.`,d:(c,w,h,t)=>bedroom(c,w,h,t,0)},
 {t:'Гэтэл өрөөний цаг ухарч, эд зүйлс нь агаарт хөөрч эхлэв...',d:(c,w,h,t)=>bedroom(c,w,h,t,clamp(t/1.6,0,1))},
 {t:'Ер бусын үзэгдэл болов!',d:boltScene},
 {t:'«What? Би хаана байна? Миний өрөө хаачсан бэ?»',d:wakeScene},
 {t:'Эртний Монгол улс. Тог цахилгаан ч үгүй, ухаалаг гар утас ч үгүй.',d:oldScene},
 {t:()=>`«Сэрчихсэн үү, миний ${who==='girl'?'охин':'хүү'}? Цай уучих.»`,d:ovooScene,b:'Өвөө...?'}
];
function grad(c,h,a){const g=c.createLinearGradient(0,0,0,h);a.forEach((k,i)=>g.addColorStop(i/(a.length-1),k));return g}
function stars(c,w,h,t,n=110){const r=rng(9);for(let i=0;i<n;i++){const x=r()*w,y=r()*h*.62,s=r()*1.7+.6;c.globalAlpha=.45+.5*Math.abs(Math.sin(t*1.4+i));c.fillStyle='#fff';c.fillRect(x,y,s*1.4,s*1.4)}c.globalAlpha=1}
function hills(c,w,h,y,a,f,seed,off=0){const r=rng(seed);c.beginPath();c.moveTo(-300,h+9);let x=-300-off,py=y;c.lineTo(x,y);while(x<w+300){const nx=x+150+r()*160,ny=y-a*r();c.quadraticCurveTo((x+nx)/2,Math.min(py,ny)-a*.4,nx,ny);x=nx;py=ny}c.lineTo(w+400,h+9);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke()}
function classScene(c,w,h,t){
  c.fillStyle='#f3dfb4';c.fillRect(0,0,w,h);const y=h*.6,s=Math.min(1.3,w/390),X=w/2;c.fillStyle='#c98f4e';c.fillRect(0,y-40,w,h);c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.moveTo(0,y-40);c.lineTo(w,y-40);c.stroke();
  c.save();c.translate(X,y);c.scale(s,s);
  box(c,-170,-330,340,170,6,'#8a5a30',5);box(c,-160,-320,320,150,3,'#2f6b57',4);c.textAlign='center';c.lineCap='round';c.strokeStyle='#ffffff14';c.lineWidth=20;c.beginPath();c.moveTo(-120,-270);c.quadraticCurveTo(-40,-296,40,-262);c.moveTo(-60,-212);c.quadraticCurveTo(30,-238,120,-206);c.stroke();box(c,60,-172,22,6,2,'#fff',2.5);box(c,92,-174,34,9,2,'#d8432f',2.5);
  // багш
  c.save();c.translate(-128,-22);c.scale(1.35,1.35);person(c,{plain:true,deel:'#3c5a99',trim:'#fff',sash:'#fff',hair:'#4a3a3a',long:true,dir:'r'});c.restore();
  // найзууд ар талд
  for(const[x,p]of[[42,0],[140,1]]){c.save();c.translate(x,2-Math.abs(Math.sin(t*5+x))*3);c.scale(1.05,1.05);person(c,{...PALS[p],dir:'d'});c.restore();box(c,x-38,-30,76,12,3,'#e0a860',4);box(c,x-30,-18,8,28,1,'#8a5a30',3);box(c,x+22,-18,8,28,1,'#8a5a30',3)}
  // гол дүр ширээндээ, дүнгийн хуудас
  c.save();c.translate(-22,58-Math.abs(Math.sin(t*4))*3);c.scale(1.6,1.6);person(c,{...CITY(),dir:'d'});c.restore();box(c,-92,24,144,17,4,'#e0a860',5);box(c,-80,41,11,38,1,'#8a5a30',4);box(c,30,41,11,38,1,'#8a5a30',4);
  const k=clamp(t*1.6-.4,0,1),z=k<1?2.4-1.4*k:1;if(k>0){c.save();c.translate(104,16);c.rotate(.12+Math.sin(t*2)*.03);box(c,-38,-52,76,96,4,'#fff',5);c.lineWidth=3;c.strokeStyle='#c4cbdc';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-26,12+i*10);c.lineTo(26,12+i*10);c.stroke()}c.scale(z,z);c.globalAlpha=k;c.font='900 42px Rubik,sans-serif';c.fillStyle='#d8232a';c.fillText('48',0,-6);c.restore()}
  c.textAlign='left';c.restore()}
function yardScene(c,w,h,t,ask){
  c.fillStyle=grad(c,h,['#7cc4ec','#cfeefb','#cfeefb']);c.fillRect(0,0,w,h);const y=h*.6,s=Math.min(1.3,w/390),X=w/2,r=rng(12);
  for(let x=-20;x<w;){const bw=60+r()*50,bh=h*(.14+r()*.16);box(c,x,y-70-bh,bw,bh+60,3,['#e9b48a','#d9c8e8','#f1dca8'][r()*3|0],4);for(let a=y-58-bh;a<y-86;a+=24)for(let b=x+10;b<x+bw-14;b+=20){c.fillStyle='#5f86a8';c.fillRect(b,a,10,12)}x+=bw+6}
  c.fillStyle='#a9b0bd';c.fillRect(0,y-58,w,h);c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.moveTo(0,y-58);c.lineTo(w,y-58);c.stroke();c.strokeStyle='#ffffff88';c.beginPath();c.ellipse(X,y+16,180*s,46*s,0,0,TAU);c.stroke();
  c.save();c.translate(X,y);c.scale(s,s);
  const j=ask?0:Math.abs(Math.sin(t*5))*7;
  for(const[x,p,d]of[[-128,1,'r'],[122,0,'l']]){c.save();c.translate(x,16);c.scale(1.45,1.45);person(c,{...PALS[p],dir:d});c.restore()}
  c.save();c.translate(0,30-j);c.scale(1.65,1.65);person(c,{...CITY(),dir:'d',carry:!ask});c.restore();
  // бодлын бөмбөлөг: Америк эсвэл хоосон асуулт
  ell(c,30,-150,6,6,'#fff',4);ell(c,44,-172,10,10,'#fff',4);c.save();c.translate(20,-254+Math.sin(t*1.5)*4);c.beginPath();for(const[x,yy,q]of[[-62,8,40],[-22,-24,46],[34,-26,48],[74,6,38],[24,26,44],[-28,28,40]]){c.moveTo(x+q,yy);c.arc(x,yy,q,0,TAU)}c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.fillStyle='#fff';c.fill();
  if(ask){c.font='900 84px Rubik,sans-serif';c.textAlign='center';c.fillStyle='#d8432f';c.fillText('?',4,30);c.textAlign='left'}
  else{for(const[x,q]of[[-58,38],[-34,62],[-8,48],[16,78],[42,54]]){box(c,x,42-q,22,q,2,'#6f8fd0',3);c.fillStyle='#ffe08a';for(let a=50-q;a<36;a+=11){c.fillRect(x+5,a,4,5);c.fillRect(x+13,a,4,5)}}poly(c,[[25,-36],[27,-54],[29,-36]],'#6f8fd0',3);
    c.save();c.translate(-60+(t*26)%130,-36);c.rotate(-.12);box(c,-20,-6,40,11,6,'#fff',3);poly(c,[[-4,0],[-12,14],[4,2]],'#d8432f',2.5);poly(c,[[-19,-4],[-26,-15],[-12,-5]],'#d8432f',2.5);c.restore()}
  c.restore();c.restore()}
// Хотын унтлагын өрөө. k: ер бусын үзэгдлийн хүч 0..1
function bedroom(c,w,h,t,k){
  c.fillStyle=grad(c,h,['#23264f','#34366b','#2a2b57']);c.fillRect(0,0,w,h);const y=h*.6,s=Math.min(1.25,w/400),X=w/2;
  c.fillStyle='#1c1d3f';c.fillRect(0,y,w,h);c.fillStyle='#272950';for(let i=0;i<9;i++)c.fillRect(0,y+i*i*5+8,w,3);
  c.save();c.translate(X,y);c.scale(s,s);
  // цонх, хот
  c.save();box(c,-88,-312,176,150,6,'#0f1534',6);c.beginPath();c.rect(-85,-309,170,144);c.clip();c.fillStyle='#1b2a5c';c.fillRect(-85,-309,170,144);ell(c,48,-276,17,17,'#fff3c4',0);
  const r=rng(8);for(let i=0;i<7;i++){const bx=-84+i*25,bh=40+r()*66;c.fillStyle=i%2?'#10132f':'#171b40';c.fillRect(bx,-165-bh,23,bh);for(let a=-160-bh;a<-172;a+=11)for(let q=4;q<20;q+=8)if(r()<.5){c.fillStyle='#ffd36a';c.fillRect(bx+q,a+4,4,5)}}
  if(k>0){c.fillStyle=`rgba(90,220,255,${.32*k*(.7+.3*Math.sin(t*9))})`;c.fillRect(-85,-309,170,144)}c.restore();
  c.lineWidth=5;c.strokeStyle='#0f1534';c.beginPath();c.moveTo(0,-312);c.lineTo(0,-162);c.moveTo(-88,-237);c.lineTo(88,-237);c.stroke();
  // ханын цаг: k>0 үед ухарна
  ell(c,-138,-262,25,25,'#f3efe2',5);const v=k?-t*9*k:.6+t*.1;for(const[l,q]of[[17,v*3],[11,v]]){c.beginPath();c.moveTo(-138,-262);c.lineTo(-138+l*Math.sin(q),-262-l*Math.cos(q));c.lineWidth=4;c.strokeStyle=INK;c.stroke()}
  const fl=(x,y0,i,f)=>{c.save();c.translate(x+Math.sin(t*1.3+i)*10*k,y0-k*(46+i*13)-Math.sin(t*1.7+i*2)*9*k);c.rotate(Math.sin(t*1.1+i)*.4*k);if(k>.05)ell(c,0,-14,36*k,32*k,'#6fe3ff26',0);f();c.restore()};
  // шүүгээ, утас, ном, бөмбөг
  box(c,112,-56,56,56,5,'#6a4a7c',4);c.fillStyle=INK;c.fillRect(134,-32,12,4);
  fl(130,-56,1,()=>{box(c,-11,-19,22,18,3,'#2b2736',3);box(c,-8,-16,16,12,1,'#8fe9ff',0)});
  fl(152,-56,3,()=>{box(c,-9,-26,18,8,2,'#e2557f',2.5);box(c,-11,-18,22,9,2,'#58b7dd',2.5);box(c,-10,-9,20,9,2,'#ffc93c',2.5)});
  fl(-150,2,2,()=>{ell(c,0,-15,15,15,'#f0762f',4);c.beginPath();c.moveTo(-14,-15);c.lineTo(14,-15);c.moveTo(0,-29);c.lineTo(0,-1);c.lineWidth=2.5;c.strokeStyle=INK;c.stroke()});
  // ор
  const lift=k*(20+Math.sin(t*1.4)*6);shade(c,-10,16,126,15);c.save();c.translate(-10,-lift);c.rotate(Math.sin(t*1.2)*.025*k);
  if(k>.05)ell(c,0,-24,150*k,56*k,'#6fe3ff30',0);
  box(c,-118,-74,14,86,4,'#8a5a30',4);box(c,104,-46,14,58,4,'#8a5a30',4);box(c,-110,-24,220,24,4,'#a86a38',4);box(c,-106,-42,212,22,8,'#eef1fb',4);box(c,-102,-58,58,22,10,'#ffffff',4);
  c.save();c.translate(-6,-52);c.rotate(-Math.PI/2);c.scale(.95,.95);person(c,{...PJ(),dir:'d',sleep:true});c.restore();
  const br=Math.sin(t*2)*2.5;c.beginPath();c.moveTo(-34,-22);c.quadraticCurveTo(-38,-76-br,-8,-78-br);c.quadraticCurveTo(50,-82-br,106,-54);c.lineTo(106,-20);c.closePath();c.fillStyle='#d8432f';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  for(const[x,yy]of[[0,-52],[38,-58],[74,-46],[20,-34],[58,-34]])ell(c,x,yy-br*.5,5,5,'#ffc93c',0);c.restore();
  if(k<.1){c.font='900 22px Rubik,sans-serif';c.fillStyle='#dfe6ff';for(let i=0;i<3;i++){const q=(t*.4+i/3)%1;c.globalAlpha=1-q;c.fillText('z',-74+q*26+i*4,-108-q*52)}c.globalAlpha=1}
  c.restore();
  if(k>0){for(let i=0;i<26;i++){const q=(t*.25+i*.0385)%1;c.globalAlpha=(1-q)*k;c.fillStyle='#8fe9ff';const px=(i*97%100)/100*w+Math.sin(t+i)*12;c.fillRect(px,y+30-q*h*.55,4,4)}c.globalAlpha=1}}
function bolt(c,x,y,l,seed,wd){const r=rng(seed),p=[[x,y]];for(let i=1;i<=7;i++)p.push([x+(r()-.5)*90,y+l*i/7]);for(const[q,col]of[[wd*2.6,'#7fd8ff55'],[wd,'#ffffff']])poly(c,p,null,q,col)}
function boltScene(c,w,h,t){
  const X=w/2,Y=h*.4;c.fillStyle='#120f36';c.fillRect(0,0,w,h);const M=Math.hypot(w,h)*.62;
  for(let i=0;i<13;i++){const q=1-((i/13+t*.16)%1),R=M*q*q;c.save();c.translate(X,Y);c.rotate(t*.9+i*.5);c.beginPath();c.ellipse(0,0,R,R*.72,0,0,TAU*.8);c.lineWidth=5+26*q;c.strokeStyle=['#3b2f86','#2f5fb8','#5a3a9c','#38a3d6'][i%4];c.globalAlpha=.75;c.stroke();c.restore()}c.globalAlpha=1;
  const g=c.createRadialGradient(X,Y,4,X,Y,M*.42);g.addColorStop(0,'#fff6cf');g.addColorStop(.25,'#ffce6e99');g.addColorStop(1,'#ffce6e00');c.fillStyle=g;c.fillRect(0,0,w,h);
  const n=calm?1:Math.floor(t*1.1);bolt(c,X-w*.24,-20,h*.62,n*7+3,7);bolt(c,X+w*.27,-20,h*.5,n*5+11,6);
  const z=Math.max(.75,1.75-t*.2);c.save();c.translate(X+Math.sin(t)*16,Y+60);c.rotate(calm?.4:t*.8);c.scale(z,z);c.translate(0,44);person(c,{...PJ(),dir:'d',carry:true});c.restore();
  for(const[i,col]of[[0,'#8fe9ff'],[1,'#ffc93c'],[2,'#e2557f'],[3,'#f0762f']]){const a=t*1.1+i*1.6;c.save();c.translate(X+Math.cos(a)*w*.31,Y+60+Math.sin(a)*h*.17);c.rotate(a*2);box(c,-10,-7,20,14,3,col,3);c.restore()}
  if(t<.8){c.fillStyle=`rgba(255,255,255,${(1-t/.8)*(calm?.4:.9)})`;c.fillRect(0,0,w,h)}}
function wakeScene(c,w,h,t){
  c.fillStyle='#7a3f2a';c.fillRect(0,0,w,h);const X=w/2,Y=h*.17,R=Math.min(w*.2,h*.12),y=h*.6;
  c.lineWidth=9;for(let i=0;i<34;i++){const a=i/34*TAU;c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.moveTo(X+R*Math.cos(a),Y+R*.7*Math.sin(a));c.lineTo(X+w*1.1*Math.cos(a),Y+h*.9*Math.sin(a));c.stroke();c.lineWidth=6;c.strokeStyle='#e8622c';c.stroke()}
  ell(c,X,Y,R+12,R*.7+10,'#e8622c',5);ell(c,X,Y,R-2,R*.7-3,'#aee6fb',4);c.lineWidth=6;c.strokeStyle='#c24a1f';c.beginPath();for(let a=0;a<180;a+=45){c.moveTo(X+R*Math.cos(rad(a)),Y+R*.7*Math.sin(rad(a)));c.lineTo(X-R*Math.cos(rad(a)),Y-R*.7*Math.sin(rad(a)))}c.stroke();
  c.fillStyle='#b9713f';c.fillRect(0,y-20,w,h);c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.moveTo(0,y-20);c.lineTo(w,y-20);c.stroke();
  const g=c.createLinearGradient(0,Y,0,y+50);g.addColorStop(0,'#fff3bfcc');g.addColorStop(1,'#fff3bf22');c.fillStyle=g;c.beginPath();c.moveTo(X-R*.8,Y);c.lineTo(X+R*.8,Y);c.lineTo(X+R*2.1,y+46);c.lineTo(X-R*2.1,y+46);c.fill();
  const s=Math.min(1.5,w/330);c.save();c.translate(X,y+26);c.scale(s,s);box(c,-96,-18,192,30,8,'#e8622c',4);for(let x=-84;x<84;x+=28)box(c,x,-8,18,10,2,'#ffc93c',2);box(c,-90,-34,180,18,9,'#f4ecd8',4);
  c.save();c.translate(0,-22-Math.max(0,Math.sin(t*2))*2);person(c,{...LOOK[who],hat:null,dir:'d',carry:t>1.6&&t<3});c.restore();
  box(c,-62,-44,124,30,10,'#8a6a4a',4);box(c,-62,-44,124,9,5,'#f4ecd8',3);c.restore();
  if(t>1.6){c.font='900 '+(40*s|0)+'px Rubik,sans-serif';c.textAlign='center';c.lineWidth=8;c.strokeStyle=INK;c.strokeText('?!',X+58*s,y-92*s);c.fillStyle='#ffc93c';c.fillText('?!',X+58*s,y-92*s);c.textAlign='left'}
  // нүд нээгдэх
  const o=clamp(t/1.5,0,1),e=o*o*(3-2*o);if(e<1){c.fillStyle='#0c0a1c';c.beginPath();c.rect(0,0,w,h);c.ellipse(X,h*.42,w*1.3*e+1,h*.95*e+1,0,0,TAU,true);c.fill()}}
function sulde(c,t,col){poly(c,[[0,0],[0,-190]],null,10);poly(c,[[0,0],[0,-190]],null,5,'#8a4a22');poly(c,[[-7,-190],[0,-222],[7,-190]],'#dfe3ee',3);ell(c,0,-184,24,8,'#ffc93c',3);for(let i=-3;i<=3;i++){const q=Math.sin(t*3+i)*5;c.beginPath();c.moveTo(i*7,-180);c.quadraticCurveTo(i*8+q,-150,i*8+q*2,-116);c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.lineWidth=5;c.strokeStyle=col;c.stroke()}}
function oldScene(c,w,h,t){
  c.fillStyle=grad(c,h,['#6fb6e0','#ffd9a0','#ffe9c4']);c.fillRect(0,0,w,h);ell(c,w*.24,h*.24,42,42,'#fff6d6',0);
  hills(c,w,h,h*.36,90,'#8fa3c2',4);hills(c,w,h,h*.43,60,'#7fa66a',9);c.fillStyle='#93c768';c.fillRect(0,h*.44,w,h);
  c.strokeStyle='#5a9743';c.lineWidth=3;const r=rng(4);for(let i=0;i<60;i++){const x=r()*w,y=h*.48+r()*h*.5;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y-9);c.moveTo(x,y);c.lineTo(x+4,y-9);c.stroke()}
  const G={...FULL,t},at=(x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);f();c.restore()},u=Math.min(1.3,w/400);
  for(const[x,y,s]of[[.1,.465,.17],[.3,.455,.13],[.52,.46,.15],[.74,.455,.14],[.93,.47,.18]])at(w*x,h*y,s*u,()=>drawGer(c,G));
  at(w*.8,h*.545,.42*u,()=>drawGer(c,G));
  // тэргэн дээрх гэр, үхэр биш тэмээ хөтөлсөн нүүдэл
  const m=w*.42-((t*16)%(w*1.3))+w*.35;at(m,h*.52,.62*u,()=>{shade(c,0,4,110,16);c.save();c.translate(20,-34);c.scale(.46,.46);drawGer(c,{...G,shal:0});c.restore();box(c,-70,-34,180,14,3,'#a86a38',4);for(const x of[-30,70]){ell(c,x,-14,22,22,'#c98f4e',4);ell(c,x,-14,5,5,INK,0)}poly(c,[[-70,-28],[-118,-40]],null,6);c.save();c.translate(-170,2);camel(c,{fl:-1,s:1,ph:t*6});c.restore()});
  at(w*.13,h*.63,1*u,()=>sulde(c,t,'#2b2433'));at(w*.88,h*.68,.9*u,()=>horse(c,{fl:-1,s:1,ph:0,col:'#8d4f2b',mane:'#3a2430',eat:Math.sin(t)>0}));
  at(w*.5,h*.7,1.75*u,()=>person(c,{...LOOK[who],dir:'u'}));
  const bx=w*.6+Math.cos(t*.7)*w*.22,by=h*.17+Math.sin(t*1.1)*18;c.lineWidth=5;c.strokeStyle=INK;c.beginPath();const f=Math.sin(t*4)*7;c.moveTo(bx-28,by-f);c.quadraticCurveTo(bx-12,by-10,bx,by);c.quadraticCurveTo(bx+12,by-10,bx+28,by-f);c.stroke()}
function ovooScene(c,w,h,t){
  c.fillStyle='#17101f';c.fillRect(0,0,w,h);const X=w/2,y=h*.7,f=.85+.15*Math.sin(t*7)*Math.sin(t*3.1),g=c.createRadialGradient(X,y,10,X,y,Math.min(h*.62,560)*f);g.addColorStop(0,'#ff9a3c');g.addColorStop(.4,'#8f3d2b');g.addColorStop(1,'#17101f00');c.fillStyle=g;c.fillRect(0,0,w,h);
  // хананд туссан сүүдэр
  c.save();c.globalAlpha=.5;c.translate(X+Math.sin(t*2)*6,h*.52);c.scale(1.25,1.25);c.fillStyle='#0d0814';c.beginPath();c.ellipse(0,-60,104,120,0,0,TAU);c.fill();c.beginPath();c.moveTo(-70,-140);c.lineTo(0,-250-Math.sin(t*2)*8);c.lineTo(70,-140);c.fill();c.restore();
  const s=Math.min(3.6,h/210,w/112);c.save();c.translate(X,y+30);c.scale(s,s);person(c,{...LOOK.ovoo,dir:'d'});c.restore();
  // нүүрний тал сүүдэрт, нүд нь гялалзана
  c.save();c.beginPath();c.roundRect(X-19*s,y+30-80*s,19*s,37*s,[14*s,0,0,14*s]);c.clip();c.fillStyle='#17101fa8';c.fillRect(0,0,w,h);c.restore();
  const k=Math.max(0,Math.sin(t*1.5));c.globalAlpha=k;for(const q of[-1,1]){const ex=X+q*7*s,ey=y+30-60.5*s;poly(c,[[ex-3.4*s*k,ey],[ex,ey-.7*s],[ex+3.4*s*k,ey],[ex,ey+.7*s]],'#8fe9ff',0);poly(c,[[ex,ey-3.4*s*k],[ex+.7*s,ey],[ex,ey+3.4*s*k],[ex-.7*s,ey]],'#8fe9ff',0)}c.globalAlpha=1;
  for(let i=0;i<14;i++){const q=(t*.3+i/14)%1;c.globalAlpha=1-q;c.fillStyle='#ffc93c';c.fillRect(X+Math.sin(i*5+t)*w*.36,y+30-q*h*.5,4,4)}c.globalAlpha=1;
  c.fillStyle=grad(c,h,['#17101f00','#17101f00','#17101f00','#17101fee','#17101f']);c.fillRect(0,0,w,h)}
let scene=0,sceneT=0,LIST=SCENES,sceneEnd=null;
function playScenes(list,end){LIST=list;sceneEnd=end;scene=0;sceneT=0;phase='intro';stopMove();$('hud').hidden=true;$('act').hidden=true;$('intro').hidden=false;introText();if(sound)beep(196,1.2,'sine',.12)}
function startIntro(){$('title').hidden=true;playScenes(SCENES,begin)}
function introText(){const x=LIST[scene].t;$('introT').textContent=typeof x==='function'?x():x;$('introN').textContent=LIST[scene].b||(scene===LIST.length-1?'Би чадна':'Цааш')}
function introNext(){if(phase!=='intro')return;scene++;sceneT=0;if(scene>=LIST.length)return introEnd();if(LIST[scene].d===boltScene){beep(48,1.8,'sawtooth',.2);beep(900,.12,'square',.07);beep(62,2.2,'triangle',.25,.1)}else beep([196,220,165,262,294,147][scene%6],1.3,'sine',.12);introText()}
function introEnd(){if(phase!=='intro')return;$('intro').hidden=true;scene=0;const f=sceneEnd;sceneEnd=null;phase='find';$('hud').hidden=false;$('act').hidden=false;f()}
function drawIntro(){C.setTransform(dpr,0,0,dpr,0,0);C.lineJoin='round';C.lineCap='round';LIST[scene].d(C,W,H,sceneT);if(sceneT<.6){C.fillStyle=`rgba(15,12,34,${1-sceneT/.6})`;C.fillRect(0,0,W,H)}}
// ---- Итгэл «Туслах» шатанд хүрэхэд өвөөгийн хэлэх үг ----
const PRAISE=()=>[
 {t:S.miss?'«Алдсан нь гайгүй ээ. Дахиад оролдсон чинь чухал. Чи одоо миний туслах боллоо.»':'«Ганц ч алдаа гаргасангүй! Сайн байна. Чи одоо миний туслах боллоо.»',d:ovooScene,b:'Баярлалаа, өвөө'}
];
