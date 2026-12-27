// Бүх дүрслэлийг кодоор зурна. Гаднын зураг ашиглаагүй.
const INK='#1d1a2e', TAU=Math.PI*2, rad=d=>d*Math.PI/180;
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(s){return()=>{s=s*1664525+1013904223>>>0;return s/4294967296}}
function box(c,x,y,w,h,r,f,lw=3.5){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}}
function ell(c,x,y,a,b,f,lw=3.5){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}}
function poly(c,pts,f,lw=3.5,s=INK){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(f){c.closePath();c.fillStyle=f;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=s;c.stroke()}}
const shade=(c,x,y,a,b)=>ell(c,x,y,a,b,'#1d1a2e30',0);

// ---- Гэр ----
const GR=172, GK=.42, GH=84, GT=150, TR=36;     // радиус, хэтийн төлөв, ханын өндөр, тооны өндөр, тооны радиус
const gp=(a,r,z)=>[r*Math.cos(rad(a)), r*GK*Math.sin(rad(a))-z];
function arc(a0,a1,r,z){const o=[],n=Math.max(2,Math.ceil(Math.abs(a1-a0)/6));for(let i=0;i<=n;i++)o.push(gp(lerp(a0,a1,i/n),r,z));return o}
// [a0,a1] завсрын урд (0..180) эсвэл хойд хэсгийг таслана
function halves(a0,a1,front){const o=[];for(let k=-1;k<=2;k++){const lo=k*360+(front?0:180),s=Math.max(a0,lo),e=Math.min(a1,lo+180);if(e-s>.5)o.push([s,e])}return o}
function wall(c,a0,a1,z0,z1,f,front,r=GR,lw=3.5){for(const[s,e]of halves(a0,a1,front))poly(c,[...arc(s,e,r,z0),...arc(e,s,r,z1),gp(s,r,z0)],f,lw)}
function roof(c,a0,a1,f,front,x=0,lw=3.5){for(const[s,e]of halves(a0,a1,front))poly(c,[...arc(s,e,GR+x,GH-x*.5),...arc(e,s,TR,GT),gp(s,GR+x,GH-x*.5)],f,lw)}
function felt(c,a,b){const g=c.createLinearGradient(-GR,0,GR,0);g.addColorStop(0,b);g.addColorStop(.3,a);g.addColorStop(.62,a);g.addColorStop(1,b);return g}
const D0=107,DW=326;                               // хаалганаас хойших ханын эхлэл ба нийт өнцөг

function lattice(c,n,front){
  const seg=60,to=Math.floor(seg*n/5+.001);
  for(const[w,col]of[[6.5,INK],[3.2,'#e08a3c']]){c.beginPath();c.lineWidth=w;c.strokeStyle=col;
    for(let i=0;i<to;i++){const a=D0+DW*i/seg,b=D0+DW*Math.min(to,i+3)/seg,m=((a+b)/2)%360;if((m<180)!==front)continue;
      let p=gp(a,GR,0),q=gp(b,GR,GH);c.moveTo(...p);c.lineTo(...q);p=gp(a,GR,GH);q=gp(b,GR,0);c.moveTo(...p);c.lineTo(...q)}
    c.stroke()}
}
function unis(c,p,front){                          // p: 0..1 эхний 4, 1..2 үлдсэн нь
  const main=[45,225,135,315],nm=Math.round(Math.min(1,p)*4),all=clamp(p-1,0,1),L=[];
  main.slice(0,nm).forEach(a=>L.push(a));
  for(let i=0;i<44*all;i++)L.push(i*360/44+4);
  for(const[w,col]of[[6.5,INK],[3.4,'#e8622c']]){c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';
    for(const a of L){if((a%360<180)!==front)continue;c.moveTo(...gp(a,GR,GH));c.lineTo(...gp(a,TR,GT))}c.stroke()}
}
function toono(c){
  const y=-GT;ell(c,0,y+5,TR+3,TR*GK+3,'#a83c1c');ell(c,0,y,TR+3,TR*GK+3,'#e8622c');ell(c,0,y,TR-6,(TR-6)*GK,'#8fd0ea',3);
  c.lineWidth=4;c.strokeStyle='#c24a1f';c.beginPath();for(let a=0;a<180;a+=45){c.moveTo(...gp(a,TR-5,GT));c.lineTo(...gp(a+180,TR-5,GT))}c.stroke();
  ell(c,0,y,8,4,'#ffc93c',2);
}
function door(c){
  const y=GR*GK,w=62,h=GH+2;box(c,-w/2-5,y-h-3,w+10,h+5,4,'#b43a1d');box(c,-w/2+3,y-h+5,w-6,h-9,3,'#f0762f',3);
  c.strokeStyle='#ffd35c';c.lineWidth=3;c.strokeRect(-w/2+10,y-h+12,w-20,h-24);
  c.save();c.translate(0,y-h/2);c.strokeStyle='#1f5fae';c.lineWidth=4;for(const r of[0,Math.PI/2]){c.save();c.rotate(r+Math.PI/4);c.strokeRect(-12,-5.5,24,11);c.restore()}c.restore();
  ell(c,w/2-13,y-h/2+3,3.2,3.2,'#ffc93c',2);box(c,-w/2-7,y-4,w+14,8,3,'#8a4a22',3);
}
function meander(c,z,r,col,a0=6,a1=174){           // алхан хээ
  c.beginPath();c.lineWidth=2.6;c.strokeStyle=col;
  for(let a=a0;a<a1;a+=6){const P=(d,h)=>gp(a+d,r,z+h);c.moveTo(...P(0,0));c.lineTo(...P(0,9));c.lineTo(...P(4.2,9));c.lineTo(...P(4.2,3));c.lineTo(...P(2.1,3));c.moveTo(...P(0,0));c.lineTo(...P(6,0))}c.stroke();
}
// g: {shal,khaalga,khana,dotorbus,toono,uni,dotuur,tuurga,deever,gaduur,busluur,orkh,zuukh, lift,close,warm,chagt, snow, inside, t}
function drawGer(c,g){
  c.save();c.lineJoin='round';
  if(g.shal){shade(c,10,8,GR+22,GR*GK+18);
    c.save();ell(c,0,4,GR,GR*GK,'#8a5a30');c.beginPath();c.ellipse(0,0,GR,GR*GK,0,0,TAU);c.clip();
    const n=8,w=GR*2/n;for(let i=0;i<Math.ceil(n*g.shal);i++){c.fillStyle=i%2?'#cf9657':'#dba566';c.fillRect(-GR+i*w,-90,w+1,180);c.fillStyle='#8a5a30';c.fillRect(-GR+i*w,-90,2.5,180)}c.restore();
    if(g.shal>=1){ell(c,0,0,GR,GR*GK,null);ell(c,0,0,58,24,'#c9463a',3);ell(c,0,0,42,16,null,2.5)}}
  if(g.khana)lattice(c,g.khana,false);
  const tu=[[-7,73],[107,187],[270,353],[187,277]],tn=Math.round(g.tuurga*4);
  const cols=['#efe6d3','#cdbf9f'];
  tu.slice(0,tn).forEach(([a,b])=>wall(c,a,b,0,GH,'#d9ccb0',false));
  if(g.dotorbus)for(const z of[GH*.72])poly(c,arc(180,360,GR,z),null,5*g.dotorbus,'#f7f2e4');
  if(g.toono){c.save();if(g.toono<1)c.translate(Math.sin(g.t*3)*3,10-g.toono*10);
    for(const x of[-17,17]){box(c,x-4,-GT+8,8,GT+(x<0?-2:2),2,'#e8622c',3);box(c,x-9,-GT+14,18,8,3,'#ffc93c',2.5)}c.restore()}
  if(g.inside)g.inside();
  if(g.toono)unis(c,g.uni,false);
  if(g.khana)lattice(c,g.khana,true);
  if(g.dotorbus)poly(c,arc(0,180,GR,GH*.72),null,6*g.dotorbus,'#f7f2e4');
  const lw=g.lift?22*g.lift:0;
  tu.slice(0,tn).forEach(([a,b])=>wall(c,a,b,lw,GH,felt(c,...cols),true));
  if(g.toono){c.save();if(g.toono<1)c.translate(Math.sin(g.t*3)*3,10-g.toono*10);toono(c);c.restore();unis(c,g.uni,true)}
  const sweep=(p,f,x)=>{const d=180*p;roof(c,270-d,270+d,f,false,x);roof(c,270-d,270+d,f,true,x)};
  if(g.dotuur&&g.deever<1)sweep(g.dotuur,felt(c,'#ffffff','#dfe6ee'),0);
  if(g.deever>=.5&&g.gaduur<1){roof(c,0,180,felt(c,...cols),false,8);roof(c,0,180,felt(c,...cols),true,8)}
  if(g.deever>=1&&g.gaduur<1)roof(c,180,360,cols[0],false,8);
  if(g.gaduur){const d=163*g.gaduur,W=felt(c,'#ffffff','#cfd8e6');
    wall(c,270-d,270+d,lw,GH,W,true,GR+3);sweep(g.gaduur,W,10);
    if(g.gaduur>=1){meander(c,GH-19,GR+4,'#1f5fae');
      for(const a of[25,58,90,122,155])poly(c,[gp(a-9,GR+9,GH-3),gp(a,GR*.62,GH+26),gp(a+9,GR+9,GH-3)],'#1f5fae',0)}}
  if(g.warm){const n=Math.round(g.warm*4);[[0,73],[107,180]].slice(0,n).forEach(([a,b])=>{wall(c,a,b,0,30,'#b9a57f',true,GR+8);poly(c,arc(a,b,GR+9,17),null,3,'#7d6a48')})}
  if(g.khaalga)door(c);
  if(g.busluur){const rp=(a0,a1,z)=>{poly(c,arc(a0,a1,GR+5,z),null,7);poly(c,arc(a0,a1,GR+5,z),null,3.6,'#e6cf9a')};
    for(const z of g.busluur>=1?[30,58]:[30]){rp(0,72,z);rp(108,180,z)}
    if(g.busluur>=1)for(const[a,b]of[[40,150],[140,30],[62,20],[118,160]]){const p=gp(a,GR+9,GH-4),q=gp(b,TR+4,GT);poly(c,[p,q],null,6);poly(c,[p,q],null,3,'#e6cf9a')}}
  if(g.snow){c.globalAlpha=.95;for(const[a,r,w]of[[30,.7,30],[70,.5,26],[110,.75,38],[150,.6,24],[85,.85,30]]){const p=gp(a,GR*r,GH+(1-r)*66);ell(c,p[0],p[1],w,8,'#fff',0)}c.globalAlpha=1}
  if(g.orkh){const y=-GT,k=g.orkh,cl=g.close||0,back=lerp(0,1,k);
    // хагас нээлттэй өрх хойд талыг, хаасан үед бүхлийг хучна
    const s=TR+22,f=lerp(-2,s*GK+9,cl);
    poly(c,[[-s*back,y-3],[-s*.55*back,y-s*GK-5],[s*.55*back,y-s*GK-5],[s*back,y-3],[s*.62*back,y+f],[-s*.62*back,y+f]],'#f4f7fb');
    poly(c,[[-s*.5*back,y-s*GK+2],[s*.5*back,y-s*GK+2]],null,3,'#1f5fae');
    poly(c,[[s*back,y-3],gp(20,GR+8,GH)],null,2.5)}
  if(g.chagt){const p=gp(150,GR+42,0),q=gp(30,GR+42,0);for(const o of[p,q]){poly(c,[[o[0]*.16,-GT+4],o],null,6);poly(c,[[o[0]*.16,-GT+4],o],null,3,'#c9463a');ell(c,o[0],o[1]-6,16*g.chagt,12*g.chagt,'#8d8a97')}}
  c.restore();
}

// ---- Хүмүүс ----
function mixc(a,b,t){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(lerp(v,y[i],t)).toString(16).padStart(2,'0')).join('')}
// уур: 0 тайван, 1 улайна, 2 час улаан, 3 хөхрөнө
function angry(k,s){return k<=0?s:k<1?mixc(s,'#ef8a5f',k):k<2?mixc('#ef8a5f','#e23a24',k-1):mixc('#e23a24','#a8246e',Math.min(1,k-2))}
function person(c,o){                              // хөлийн цэг (0,0)
  const w=Math.sin(o.ph||0)*(o.mv?1:0),s=o.s||1,f=o.dir||'d';c.save();c.scale(s*(f==='l'?-1:1),s);c.lineJoin='round';
  shade(c,0,0,20,7);const an=o.anger||0,face=angry(an,o.skin||'#e9b48a'),tt=o.t||0;if(an>1.4)c.translate(Math.sin(tt*38)*an*.7,0);const side=f==='l'||f==='r',up=f==='u';
  if(o.long)for(const k of[-1,1]){box(c,k*20-4.5,-66,9,36,4,o.hair,3);ell(c,k*20,-32,5,4,'#ffc93c',2.5)}
  for(const k of[-1,1]){const l=k*w*6;box(c,k*8-7,-13-Math.max(0,l),14,12,4,'#4a2f26',3);poly(c,[[k*8-1,-3-Math.max(0,l)],[k*8+6,-3-Math.max(0,l)]],null,2.5,'#d99a4e')}
  c.translate(0,-Math.abs(w)*2);
  const arm=k=>{c.save();c.translate(k*17,-40);c.rotate(o.carry?k*-2.5:k*-.18+w*.5*k);box(c,-6,-2,12,24,6,o.deel);ell(c,0,23,5.5,5.5,o.skin||'#e9b48a',3);c.restore()};
  arm(-1);if(!side)arm(1);
  poly(c,[[-14,-44],[14,-44],[20,-9],[-20,-9]],o.deel);
  if(o.plain){c.fillStyle='#34508c';c.beginPath();c.moveTo(-16.5,-18);c.lineTo(16.5,-18);c.lineTo(18.5,-10.5);c.lineTo(-18.5,-10.5);c.fill();poly(c,[[-17,-19],[17,-19]],null,3);if(!up){poly(c,[[-6,-43],[0,-37],[6,-43]],null,3,o.trim);ell(c,0,-29,4.5,4.5,o.trim,0)}}
  else{c.fillStyle=o.trim;c.fillRect(-18,-14,36,3.5);
  if(!up){poly(c,[[-1,-43],[11,-36],[12,-26]],null,4,o.trim)}
  box(c,-17.5,-29,35,8,3,o.sash,3);if(!up)box(c,6,-24,6,12,2,o.sash,2.5)}
  if(side)arm(.2);
  // толгой
  box(c,-19,-80,38,37,16,up?(o.hair||'#2b2030'):face);
  if(!up){const e=side?6:0;
    if(o.hair&&!o.old){c.fillStyle=o.hair;c.beginPath();c.roundRect(-17.5,-78,35,11,[14,14,2,2]);c.fill()}
    for(const k of[-1,1])if(!side||k>0||e<8){if(o.sleep)poly(c,[[e+k*7-4,-59],[e+k*7,-57],[e+k*7+4,-59]],null,2.6);else ell(c,e+k*7,-59,2.6,3.4,INK,0)}
    ell(c,e-11,-53,4,2.6,'#e2745a88',0);ell(c,e+11,-53,4,2.6,'#e2745a88',0);
    c.beginPath();c.lineWidth=2.5;c.strokeStyle=INK;c.arc(e,-54,4,.3,Math.PI-.3);c.stroke();
    if(o.old){c.beginPath();c.moveTo(e-8,-51);c.quadraticCurveTo(e,-56,e+8,-51);c.lineWidth=4;c.strokeStyle='#f1eee8';c.stroke();poly(c,[[e-5,-46],[e+5,-46],[e,-36]],'#f1eee8',2.5)}}
  if(an>.4&&!up){const e=side?6:0;for(const k of[-1,1])poly(c,[[e+k*13,-68-an*1.2],[e+k*4,-63]],null,4.5,'#f1eee8');
    if(an>1.2)for(const k of[-1,1])for(const d of[-5,0,5])poly(c,[[e+k*6,-56],[e+k*16,-57+d]],null,2.6,'#f1eee8');
    if(an>1.4){box(c,e-6,-55,12,6+an*1.4,3,'#5a1520',2.5)}
    if(an>1.4)for(const k of[-1,1])for(let i=0;i<Math.ceil(an)+1;i++){const q=(tt*1.5+i/(Math.ceil(an)+1))%1;c.globalAlpha=(1-q)*.95;ell(c,k*(23+q*22),-64-q*16,3+q*7,3+q*6,'#fff',2)}c.globalAlpha=1}
  if(an>1.5)c.translate(0,-Math.abs(Math.sin(tt*13))*(an-1)*5);
  if(o.hat==='toortsog'||o.hat==='fur'){
    if(o.hat==='fur')box(c,-22,-80,44,13,6.5,'#7a4a2c');else box(c,-20,-79,40,9,4,'#1d2b52');
    poly(c,[[-17,-79],[-10,-93],[0,-101],[10,-93],[17,-79]],o.hatc||'#1f5fae');ell(c,0,-103,4.5,4.5,'#d8432f',3)}
  if(o.hat==='cap'){box(c,-20,-84,40,15,[12,12,2,2],o.hatc);box(c,side?4:-14,-72,side?24:28,5,3,o.hatc,3)}
  if(o.hat==='braid'){for(const k of[-1,1]){box(c,k*20-4,-64,8,24,4,o.hair,3);ell(c,k*20,-42,5,4,'#d8432f',2.5)}box(c,-19,-80,38,10,6,o.hair,0)}
  c.restore();
}
// ---- Мал ----
function legs(c,xs,y,h,col,w,ph){xs.forEach((x,i)=>box(c,x-w/2,y,w,h-Math.max(0,Math.sin(ph+i*2))*3,2,col,2.6))}
function sheep(c,o){c.save();c.scale(o.fl*o.s,o.s);shade(c,0,0,24,7);legs(c,[-12,-5,7,13],-13,13,'#3a3140',5,o.ph);
  const wool=o.goat?'#b8a99a':'#fbf6ea';
  c.beginPath();for(const[x,y,r]of[[-14,-24,10],[-5,-31,11],[7,-30,11],[15,-23,10],[3,-19,12],[-8,-18,10]]){c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.fillStyle=wool;c.fill();
  const hy=o.eat?-13:-30;box(c,18,hy-8,17,15,7,o.goat?'#8d7a6b':'#3a3140',3);ell(c,29,hy-2,1.8,2.2,'#fff',0);poly(c,[[20,hy-5],[13,hy-1]],null,5);
  if(o.goat){poly(c,[[22,hy-8],[17,hy-20]],null,4.5);poly(c,[[27,hy-8],[23,hy-21]],null,4.5);poly(c,[[29,hy+7],[28,hy+14]],null,3)}c.restore()}
function horse(c,o){c.save();c.scale(o.fl*o.s,o.s);shade(c,0,0,40,9);legs(c,[-24,-15,15,23],-28,28,o.col,8,o.ph);
  poly(c,[[-31,-48],[-42,-40],[-40,-14],[-33,-24]],o.mane);
  box(c,-32,-56,62,32,15,o.col);const e=o.eat;
  if(e){poly(c,[[16,-52],[31,-46],[46,-14],[34,-10]],o.col);box(c,32,-16,24,14,6,o.col);poly(c,[[14,-54],[24,-54],[40,-20],[33,-18]],o.mane,3)}
  else{poly(c,[[12,-50],[30,-40],[45,-76],[32,-84]],o.col);box(c,31,-90,31,17,7,o.col);poly(c,[[34,-90],[37,-100],[42,-90]],o.col,3);poly(c,[[10,-54],[20,-53],[38,-84],[29,-88]],o.mane,3);ell(c,46,-83,2,2.6,INK,0)}
  c.restore()}
function dog(c,o){c.save();c.scale(o.fl*o.s,o.s);shade(c,0,0,24,7);legs(c,[-14,-8,8,14],-12,12,'#c98842',6,o.ph);
  c.save();c.translate(-18,-26);c.rotate(Math.sin(o.ph*2)*.25);poly(c,[[0,0],[-12,-14],[-4,-20],[6,-6]],'#2b2433');c.restore();
  box(c,-20,-33,40,23,11,'#2b2433');box(c,8,-49,27,24,10,'#2b2433');box(c,25,-38,15,11,5,'#c98842',3);ell(c,26,-41,2,2.4,'#fff',0);ell(c,25,-46,3,2,'#e09a48',0);poly(c,[[10,-47],[6,-33],[15,-37]],'#15121d',3);ell(c,39,-37,2.6,2.2,INK,0);c.restore()}
function camel(c,o){c.save();c.scale(o.fl*o.s,o.s);shade(c,0,0,48,11);const b='#c98f4e',d='#8a5a30';legs(c,[-28,-18,18,27],-38,38,b,9,o.ph);
  poly(c,[[-20,-74],[-13,-102],[-4,-76]],d);poly(c,[[6,-76],[14,-102],[22,-74]],d);box(c,-38,-80,74,44,20,b);
  box(c,-11,-86,19,42,4,'#c9463a',3);poly(c,[[24,-66],[36,-46],[56,-60],[60,-100],[49,-102],[44,-72]],b);poly(c,[[33,-50],[52,-58],[45,-44]],d,3);box(c,47,-114,32,18,8,b);ell(c,60,-107,2,2.6,INK,0);box(c,46,-119,14,8,4,d,2.5);c.restore()}

// ---- Орчны юмс ----
function larch(c,s,col,snow){c.save();c.scale(s,s);shade(c,4,0,24,8);box(c,-5,-22,10,22,2,'#6b4530');for(const[y,w,h]of[[-14,30,38],[-38,24,34],[-60,17,30]])poly(c,[[-w,y],[0,y-h],[w,y]],col);
  if(snow)for(const[y,w,h]of[[-14,30,38],[-38,24,34],[-60,17,30]])poly(c,[[-w*.55,y-h*.45],[0,y-h],[w*.55,y-h*.45],[w*.2,y-h*.38],[-w*.2,y-h*.48]],'#fff',0);c.restore()}
function ovoo(c,t){shade(c,4,0,62,18);const R=rng(5);for(let r=0;r<4;r++)for(let i=0;i<7-r*2;i++)ell(c,(i-(6-r*2)/2)*17+R()*4,-8-r*15,12,10,['#9a97a5','#b3b0bd','#84818f'][R()*3|0],3);
  box(c,-3,-118,6,62,2,'#6b4530',3);const w=Math.sin(t*2)*5;for(const[k,col]of[[1,'#2f7fd6'],[-1,'#2f7fd6'],[.6,'#ffc93c']])poly(c,[[0,-112],[k*26+w,-98+Math.abs(w)],[k*36+w,-74],[k*22+w,-88],[0,-98]],col,3)}
function cart(c){shade(c,0,4,66,14);box(c,-58,-38,104,13,3,'#a86a38');poly(c,[[46,-30],[96,-10]],null,9);poly(c,[[46,-30],[96,-10]],null,4,'#a86a38');for(const x of[-46,-22,2,26])box(c,x,-58,6,22,2,'#a86a38',3);
  ell(c,-8,-17,24,24,'#c98f4e');ell(c,-8,-17,15,15,'#6b4530',3);c.lineWidth=4;c.strokeStyle=INK;c.beginPath();for(let a=0;a<180;a+=45){c.moveTo(-8+22*Math.cos(rad(a)),-17+22*Math.sin(rad(a)));c.lineTo(-8-22*Math.cos(rad(a)),-17-22*Math.sin(rad(a)))}c.stroke();ell(c,-8,-17,5,5,'#c98f4e',3)}
// газар дээрх эд анги
function part(c,id){
  const roll=(col,s,y=0)=>{box(c,-34,-24+y,68,24,11,col);ell(c,28,-12+y,8,11,s,3);ell(c,28,-12+y,3,5,null,2);poly(c,[[-16,-24+y],[-16,y]],null,4);poly(c,[[8,-24+y],[8,y]],null,4)};
  if(id!=='held')shade(c,0,0,38,10);
  switch(id){
   case'shal':for(let i=0;i<3;i++)box(c,-36+i*3,-10-i*9,70,10,2,i%2?'#cf9657':'#dba566',3);break;
   case'khaalga':c.save();c.translate(0,GR*GK*-.62);c.scale(.62,.62);door(c);c.restore();break;
   case'khana':box(c,-32,-46,64,46,3,'#7a4a2c',3);c.save();c.beginPath();c.rect(-31,-45,62,44);c.clip();for(let i=-4;i<8;i++){poly(c,[[-60+i*13,0],[-14+i*13,-46]],null,4,'#e08a3c');poly(c,[[-14+i*13,0],[-60+i*13,-46]],null,4,'#e08a3c')}c.restore();break;
   case'dotorbus':ell(c,0,-13,25,13,'#f7f2e4');ell(c,0,-14,15,7,'#d8cdb0',3);ell(c,0,-14,6,3,INK,0);poly(c,[[22,-8],[36,-2]],null,6);poly(c,[[22,-8],[36,-2]],null,3,'#f7f2e4');break;
   case'toono':box(c,-34,-6,68,7,2,'#e8622c',3);c.save();c.translate(0,GT-26);toono(c);c.restore();break;
   case'uni':for(let i=0;i<5;i++){poly(c,[[-38,-4-i*5],[38,-9-i*5]],null,7);poly(c,[[-37,-4-i*5],[37,-9-i*5]],null,3.6,'#e8622c')}box(c,-6,-32,9,30,3,'#f7f2e4',3);break;
   case'dotuur':box(c,-28,-14,56,14,4,'#fff');box(c,-25,-26,50,13,4,'#eef3f8');poly(c,[[-25,-20],[25,-20]],null,2,'#aebad4');break;
   case'tuurga':roll('#e3d7bb','#cdbf9f');break;
   case'deever':poly(c,[[-36,0],[-22,-34],[22,-34],[36,0]],'#e3d7bb');poly(c,[[-14,-34],[0,-22],[14,-34]],'#a8d28a',3);break;
   case'gaduur':box(c,-32,-26,64,26,5,'#fff');c.save();c.translate(0,-9);c.strokeStyle='#1f5fae';c.lineWidth=3;c.strokeRect(-26,-6,52,7);c.restore();poly(c,[[-32,-14],[32,-14]],null,2.5);break;
   case'busluur':for(const x of[-15,15]){ell(c,x,-12,19,11,'#e6cf9a');ell(c,x,-12,10,5,'#9c8450',3)}break;
   case'orkh':poly(c,[[-34,-13],[0,-32],[34,-13],[0,3]],'#f4f7fb');poly(c,[[-22,-13],[0,-25],[22,-13],[0,-3]],null,3,'#1f5fae');break;
   case'zuukh':for(const x of[-22,0,22])poly(c,[[x,-34],[x*1.25,-1]],null,8),poly(c,[[x,-33],[x*1.25,-2]],null,4,'#6d7284');for(const y of[-12,-30]){ell(c,0,y,27,8,null,8);ell(c,0,y,27,8,null,4,'#6d7284');c.strokeStyle='#7d8296';c.lineWidth=4;c.beginPath();c.ellipse(0,y,27,8,0,0,TAU);c.stroke()}poly(c,[[-13,-3],[0,-26],[13,-3]],'#f0762f',3);break;
  }
}
// ---- Газар: улирал бүрд нэг удаа зурна ----
const WW=1700,WH=1500,SKY=230;
// Гурван буурь газрын зураг дээр өөр өөр газар байна. GX,GY = сонгосон буурь.
const SITES={river:{x:420,y:1000,name:'Голын эрэг',ov:[215,150],ct:[330,215],cm:[490,225]},dry:{x:900,y:575,name:'Хуурай өндөрлөг',ov:[-250,130],ct:[620,210],cm:[740,100]},old:{x:1060,y:1200,name:'Хуучин буурь',ov:[-250,110],ct:[330,205],cm:[480,215]}};
let GX=900,GY=575;
function mound(c,S,sk){                            // хуурай өндөрлөг: ирмэгтэй, дээрээ тэгш дэнж
  const x=SITES.dry.x+190,y=SITES.dry.y+20,A=560,B=215,edge=(d,k=1)=>{c.beginPath();for(let a=0;a<=360;a+=6){const w=1+.035*Math.sin(rad(a*5))+.02*Math.sin(rad(a*11));const px=x+A*k*w*Math.cos(rad(a)),py=y+d+B*k*w*Math.sin(rad(a));a?c.lineTo(px,py):c.moveTo(px,py)}c.closePath()};
  edge(62);c.fillStyle='#1d1a2e2b';c.fill();
  for(let d=46;d>=0;d-=2){edge(d);c.fillStyle=sk==='winter'?'#8f9bb8':'#a9854f';c.fill()}
  edge(46);c.lineWidth=3.5;c.strokeStyle=INK;c.stroke();for(let d=44;d>=2;d-=2){edge(d);c.fillStyle=d>30?(sk==='winter'?'#8793b1':'#96733f'):(sk==='winter'?'#a3aeca':'#b9945c');c.fill()}
  edge(0);c.fillStyle=sk==='winter'?'#eef2fa':sk==='autumn'?'#e6cb80':sk==='spring'?'#d2cf95':'#c3cf86';c.fill();c.lineWidth=3.5;c.strokeStyle=INK;c.stroke();
  c.fillStyle=sk==='winter'?'#dfe6f3':'#00000012';const q=rng(21);for(let i=0;i<14;i++){const a=q()*TAU,r=q()*.8;c.beginPath();c.ellipse(x+A*r*Math.cos(a),y+B*r*Math.sin(a),40+q()*60,8+q()*9,0,0,TAU);c.fill()}}
function oldCamp(c,sk){                            // өмнөх айлын буурь: талхлагдсан бор шороо
  const {x,y}=SITES.old,q=rng(44),blob=(A,B,f,s)=>{const r=rng(s);c.beginPath();const n=26,o=Array.from({length:n},()=>.86+r()*.24);const pt=i=>{const k=o[i%n],a=i/n*TAU;return[x+A*k*Math.cos(a),y+B*k*Math.sin(a)]};for(let i=0;i<=n;i++){const p=pt(i),q=pt(i+1);i?c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2):c.moveTo((p[0]+q[0])/2,(p[1]+q[1])/2)}c.closePath();c.fillStyle=f;c.fill()};
  const w=sk==='winter';blob(275,132,w?'#c9c3c4':'#a98a5a',1);blob(232,106,w?'#b3a59b':'#8f6b42',2);blob(150,64,w?'#a39184':'#7f5c38',3);
  for(let i=0;i<70;i++){const a=q()*TAU,r=Math.sqrt(q());c.fillStyle=q()<.5?'#6b4b2d':'#b08d5e';c.beginPath();c.ellipse(x+225*r*Math.cos(a),y+102*r*Math.sin(a),2+q()*5,1.5+q()*2.5,0,0,TAU);c.fill()}
  c.fillStyle='#4a4148';c.beginPath();c.ellipse(x+8,y+4,34,14,0,0,TAU);c.fill();c.fillStyle='#8d868c';c.beginPath();c.ellipse(x+10,y+3,20,7,0,0,TAU);c.fill();
  for(const[a,b]of[[-215,40],[190,-62],[232,30],[-150,88]])ell(c,x+a,y+b,9,6,'#a5a2b0',3);
  c.lineWidth=7;c.strokeStyle=w?'#b9adaa':'#987548';c.beginPath();for(const d of[0,26]){c.moveTo(x+190,y+60+d);c.quadraticCurveTo(x+330,y+120+d,x+480,y+150+d)}c.stroke()}
const clearOf=(x,y)=>Object.values(SITES).some(s=>Math.hypot(x-s.x,(y-s.y)*2)<(s===SITES.old?270:215));
const inLoad=(x,y)=>Object.values(SITES).some(s=>x>s.x+230&&x<s.x+700&&y>s.y-190&&y<s.y+190);
function riverPath(c){c.beginPath();c.moveTo(-40,1060);c.bezierCurveTo(200,1030,230,1220,430,1290);c.bezierCurveTo(620,1350,760,1330,900,1560)}
function ground(sk,k){const S=SEASONS[sk],cv=document.createElement('canvas');cv.width=WW*k;cv.height=WH*k;const c=cv.getContext('2d');c.scale(k,k);c.lineJoin='round';const R=rng(11);
  c.fillStyle=S.g;c.fillRect(0,0,WW,WH);
  c.fillStyle=S.p;for(let i=0;i<60;i++){c.beginPath();c.ellipse(R()*WW,SKY+R()*(WH-SKY),60+R()*130,18+R()*36,0,0,TAU);c.fill()}
  c.fillStyle=S.sky;c.fillRect(0,0,WW,SKY);
  const ridge=(y,a,f,seed,lw)=>{const q=rng(seed);c.beginPath();c.moveTo(-10,SKY+8);let x=-10,py=y;c.lineTo(x,y);while(x<WW+10){const nx=x+110+q()*130,ny=y-a*q();c.quadraticCurveTo((x+nx)/2,Math.min(py,ny)-a*.35,nx,ny);x=nx;py=ny}c.lineTo(WW+10,SKY+8);c.fillStyle=f;c.fill();c.lineWidth=lw;c.strokeStyle=INK;c.stroke()};
  ridge(150,80,S.far,3,3.5);
  if(sk==='winter'||sk==='spring'){c.fillStyle='#ffffffaa';for(let i=0;i<14;i++){c.beginPath();c.ellipse(i*125+30,118+R()*30,26,7,-.3,0,TAU);c.fill()}}
  ridge(205,46,S.hill,8,3.5);
  c.fillStyle=S.g;c.fillRect(0,SKY,WW,14);
  // зам
  c.lineCap='round';c.lineWidth=20;c.strokeStyle=S.path;for(const d of[-17,17]){c.beginPath();c.moveTo(1720,560+d);c.bezierCurveTo(1480,600+d,1430,760+d,1260,1040+d);c.bezierCurveTo(1180,1180+d,1240,1300+d,1200,1540);c.lineWidth=9;c.stroke()}
  // гол
  riverPath(c);c.lineWidth=118;c.strokeStyle=INK;c.stroke();riverPath(c);c.lineWidth=111;c.strokeStyle=sk==='winter'?'#f4f8ff':'#d8c48c';c.stroke();riverPath(c);c.lineWidth=88;c.strokeStyle=S.w;c.stroke();
  riverPath(c);c.lineWidth=5;c.setLineDash([46,70]);c.strokeStyle='#ffffff99';c.stroke();c.setLineDash([]);
  mound(c,S,sk);oldCamp(c,sk);
  // өвс, чулуу
  for(let i=0;i<520;i++){const x=R()*WW,y=SKY+24+R()*(WH-SKY-30);if(clearOf(x,y))continue;const onHill=Math.hypot((x-1090)/600,(y-615)/260)<1;if(onHill&&i%4)continue;if(x<900&&y>1000+x*.25-40&&y<1190+x*.42)continue;
    c.lineWidth=3;c.strokeStyle=S.t;c.beginPath();for(const d of[-5,0,5]){c.moveTo(x+d*.4,y);c.lineTo(x+d,y-9-(d?0:4))}c.stroke()}
  for(let i=0;i<26;i++){const x=R()*WW,y=SKY+60+R()*(WH-SKY-90);if(clearOf(x,y)||inLoad(x,y))continue;ell(c,x,y,9+R()*9,7+R()*4,'#a5a2b0',3)}
  if(sk==='winter')for(let i=0;i<50;i++){const x=R()*WW,y=SKY+30+R()*(WH-SKY);if(!clearOf(x,y))ell(c,x,y,30+R()*50,7+R()*7,'#ffffffcc',0)}
  if(sk==='spring')for(let i=0;i<16;i++){ell(c,R()*WW,SKY+30+R()*(WH-SKY),26+R()*46,8+R()*8,'#f6faffdd',0)}
  return cv}
