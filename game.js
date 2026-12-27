const $=i=>document.getElementById(i),cv=$('cv'),C=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=STEPS.length,KEY='nuudelchin-ger-3';
const DEF='Тэмүүлэн';
const fresh=who=>({b:[],who,stage:'build',rank:0,money:0,words:[],trust:10,anger:0,name:DEF,miss:0,min:420,day:1,night:0,site:'',care:0,done:false,season:'summer'});
let S=fresh('boy');   // хадгалагдах төлөв
let phase='title',prog=0,mini=null,held=false,T=0,W=0,H=0,Z=1,dpr=1,cam={x:GX,y:GY},bg=null,sound=true,ac=null;
const P={x:870,y:1010,dir:'d',ph:0,mv:false,vx:0,vy:0};
let smoke=[];
const near=(x,y,r)=>Math.hypot(P.x-x,P.y-y)<r;

// ---- Эд ангийн байрлал (холимог) ----
const spotOrder=['orkh','khana','gaduur','toono','shal','busluur','tuurga','dotorbus','deever','khaalga','zuukh','uni','dotuur'];
const parts=spotOrder.map((id,k)=>({id,ox:285+(k%4)*98+(k>11?98:0),oy:-110+(k/4|0)*92}));
let ZEL=[1130,470],OV=[-250,130],CT=[620,210],CM=[740,100];
function setSite(k){const s=SITES[k]||SITES.dry;GX=s.x;GY=s.y;OV=s.ov;CT=s.ct;CM=s.cm;for(const p of parts){p.x=GX+p.ox;p.y=GY+p.oy}
  const far=k==='dry';ZEL=far?[660,960]:[1130,470];for(const b of beasts)if(b.kind==='horse'){b.hx=far?720:1320;b.hy=far?1060:430;b.x=b.tx=b.hx+(Q()-.5)*300;b.y=b.ty=b.hy+(Q()-.5)*120}}

// ---- Орчны амьтад ----
const Q=rng(77),beasts=[];
const herd=(kind,n,lv,x,y,sp,o={})=>{for(let i=0;i<n;i++)beasts.push({kind,lv,hx:x,hy:y,sp,x:x+(Q()-.5)*sp*2,y:y+(Q()-.5)*sp,tx:x,ty:y,fl:Q()<.5?-1:1,s:1,ph:Q()*9,wait:Q()*4,eat:true,...(typeof o==='function'?o(i):o)})};
herd('dog',1,2,610,960,120,{s:.9});
herd('sheep',8,3,430,520,130,()=>({s:.95}));
herd('sheep',4,5,430,600,110,()=>({s:.58}));
herd('horse',4,6,1320,430,170,i=>({s:.95,col:['#8d4f2b','#c98f4e','#5a3a34','#e6dcc9'][i],mane:['#3a2430','#f3e3b8','#221a26','#9a8f86'][i]}));
herd('sheep',4,11,480,740,110,()=>({s:.95,goat:true}));
const trees=[[90,300,1.2],[170,330,1],[250,295,1.3],[1500,300,1.2],[1590,330,1],[1430,285,.9],[60,420,1],[1640,440,1.2],[1640,890,1.2],[1580,960,1],[1670,990,1.1]];
const flowers=(()=>{const r=rng(31),o=[];for(let i=0;i<120;i++){const x=r()*WW,y=280+r()*1180;if(!clearOf(x,y)&&!(Math.hypot((x-1090)/600,(y-615)/260)<1)&&!(x<900&&y>980))o.push([x,y,['#ff6fa3','#ffffff','#ffd93c','#8f6be8'][r()*4|0]])}return o})();
const wx=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),v:.5+Math.random()*.7}));

// ---- Туслах ----
function beep(f,d=.12,type='triangle',v=.12,at=0){if(!sound||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const good=()=>{beep(392,.12);beep(523,.22,'triangle',.12,.09)},bad=()=>beep(150,.22,'square',.06),thud=()=>beep(110,.12,'sine',.3),win=()=>[262,294,330,392,440,523].forEach((f,i)=>beep(f,.35,'triangle',.12,i*.11));
let toastT;function toast(s){$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),2100)}
let talkCb=null,back='',camGer=true;
const LOOK={ovoo:{deel:'#7b3f8c',trim:'#ffc93c',sash:'#ffc93c',hat:'toortsog',hatc:'#7b3f8c',old:true,skin:'#d99f78'},boy:{deel:'#1f5fae',trim:'#ffc93c',sash:'#f0762f',hat:'fur',hatc:'#d8432f',hair:'#2b2030'},girl:{deel:'#c8324a',trim:'#ffc93c',sash:'#2f9c8f',hat:'toortsog',hatc:'#2f9c8f',hair:'#2b2030',long:true},nomin:{deel:'#e2557f',trim:'#fff',sash:'#58b7dd',hat:'braid',hair:'#2b2030',s:.74}};
let who='boy';
// Ярилцлага: me = гол дүр, an = өвөөгийн түр зуурын уур
let nextSp='ov',curSp='ov',talkAn=0,nextAn=0,mine='';
function dlg(L,cb){const x=L.shift();if(!x)return cb();nextSp=x.me?'me':'ov';nextAn=x.an||0;talk(x.me?S.name:'Өвөө','«'+x.t+'»',()=>dlg(L,cb),x.b||'Цааш')}
function learn(id){if(S.words.includes(id)||!WORDS[id])return;S.words.push(id);coins.push({t:-.35,s:'+ '+WORDS[id][0],up:true,f:2})}
function choice(h,p,opts,cb){talk(h,p,null);$('talkB').hidden=true;$('opts').hidden=false;$('opts').replaceChildren(...opts.map(([t,v])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{endTalk();thud();cb(v)};return b}))}
function talk(h,p,cb,btn='Ойлголоо'){$('talkB').hidden=false;$('opts').hidden=true;back=phase;phase='talk';talkCb=cb;stopMove();$('talkH').textContent=h;$('talkP').textContent=p;$('talkB').textContent=btn;$('talk').hidden=false;$('act').hidden=true;$('mini').hidden=true;curSp=nextSp;nextSp='ov';talkAn=nextAn;nextAn=0;$('talkM').textContent=mine?S.name+': «'+mine+'»':'';$('talkM').hidden=!mine;mine='';$('talkQ').className=S.anger?'mad':'';$('talkQ').textContent=quote?'Өвөө: «'+quote+'»':'';$('talkQ').hidden=!quote;quote='';drawFace()}
function drawFace(){const f=$('face').getContext('2d');f.setTransform(1,0,0,1,0,0);f.fillStyle=angry(mood,'#bfe3ea');f.globalAlpha=1;f.fillStyle=mood>.4?mixc('#bfe3ea','#ffd0a0',Math.min(1,mood/2)):curSp==='me'?'#ffe08a':'#bfe3ea';f.fillRect(0,0,168,192);f.translate(84,262);f.scale(2.05,2.05);f.lineCap='round';person(f,curSp==='me'?{...LOOK[S.who]}:{...LOOK.ovoo,anger:mood,t:T})}
function endTalk(){if($('talk').hidden)return;$('talk').hidden=true;$('act').hidden=false;phase=back;camGer=true;const f=talkCb;talkCb=null;if(f)f();ui()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));return d&&d.b&&d.stage?d:null}catch(e){return null}}
function setSeason(s){S.season=s;bg=ground(s,Math.min(1.5,Math.max(1,Z*dpr)));drawMapBase();ui()}
function fade(t,s,cb){$('fadeT').textContent=t;$('fadeS').textContent=s;$('fade').classList.add('on');stopMove();const b=phase;phase='fade';setTimeout(()=>{phase=b;cb()},500);setTimeout(()=>$('fade').classList.remove('on'),1500)}
function stopMove(){joy=null;held=false;keys.clear();P.mv=false;$('act').classList.remove('dn')}

// ---- Гэрийн одоогийн байдал ----
const has=id=>S.b.includes(id),step=id=>STEPS.find(s=>s.id===id),cur=()=>step(hand),want=()=>STEPS.find(s=>!has(s.id));
const building=()=>S.stage==='build',LV=()=>building()?Math.max(S.b.length,S.top||0):N;
let hand=null,fx=null,dust=[],fly=null;
function gerState(){
  const g={t:T};STEPS.forEach(s=>g[s.id]=has(s.id)?1:(mini&&!mini.care&&hand===s.id?prog:0));
  g.khana*=5;g.uni=has('uni')?2:hand==='uni'&&mini?(mini.fill?1+mini.fill:prog):0;
  if(!building()){const cs=mini&&mini.care?CARE[S.care].s:null,on=s=>cs===s?prog:(cs||(!S.done&&CARE[S.care]?.s===s)?0:(S.season===s?1:0));
    g.lift=on('summer');g.close=on('autumn');g.warm=on('winter');g.chagt=on('spring');g.snow=S.season==='winter'}
  if(hand==='toono'&&mini)g.inside=()=>{C.save();C.translate(0,14);person(C,{...LOOK.ovoo,dir:'d',carry:true,s:1.05});C.restore()};
  return g}
const warmth=()=>Object.entries({shal:5,dotuur:5,tuurga:30,deever:20,gaduur:10,busluur:5,orkh:5,zuukh:20}).reduce((n,[k,v])=>n+(has(k)?v:0),0);
const won=n=>Math.round(n/1000)+' зоос';
let coins=[];
// Орлого, зарлага. Зарлага халаасанд байгаагаас хэтрэхгүй, бодит өөрчлөлтийг буцаана.
function pay(n){n=Math.max(-S.money,n);S.money+=n;if(n)coins.push({t:0,s:(n>0?'+':'−')+won(Math.abs(n)),up:n>0});return Math.abs(n)}
// Өвөөгийн итгэл: шат ахих бүрд өвөө илүү том ажил даатгана
const STAGES=[['Зочин',0],['Туслах',40],['Түшиг',70],['Голомт залгагч',100]];
const stageOf=()=>STAGES.reduce((k,s,i)=>S.trust>=s[1]?i:k,0),nextAt=()=>(STAGES[stageOf()+1]||STAGES[3])[1];
let quote='',mood=0;                               // mood = дэлгэц дээрх уур, аажмаар S.anger руу шилжинэ
function faith(n){const top=nextAt()-1,o=S.trust;S.trust=clamp(o+n,0,Math.max(o,top));const d=S.trust-o;if(d)coins.push({t:0,s:(d>0?'+':'−')+Math.abs(d)+' итгэл',up:d>0,f:1})}
// Өвөө эхний хоёр алдаанд тайван. Гурав дараалан алдвал л бага зэрэг уурлана.
function rage(){S.bad=(S.bad||0)+1;S.anger=S.bad>=3?1:0;faith(-2);quote=S.bad===1?'Зүгээр ээ. Дахиад оролдоод үз.':S.bad===2?'Яарах хэрэггүй. Сайн хараарай.':'Хөөе, эхлээд сайн бод доо.'}
function calmDown(){if(S.bad)quote='За, одоо зөв боллоо.';faith(S.bad?5:3);S.bad=0;S.anger=0}
const lossText=(m,n)=>` (${m} минут${n?', '+won(n):''} алдлаа)`;
const spend=m=>{S.min+=m};

// ---- Явц ----
function pick(p){thud();hand=p.id;phase='carry';camGer=true;toast(step(p.id).name+' авлаа');ui()}
function puff(n=16){for(let i=0;i<n;i++)dust.push({x:GX+(Q()-.5)*GR*2,y:GY+(Q()-.5)*GR*.8,r:10+Q()*16,a:.9,vx:(Q()-.5)*2})}
// Эд ангиа гэрийн буурь дээр авчирлаа: тогтох уу, нурах уу?
function attempt(){
  const id=hand,f=(FAIL[id]||[]).find(r=>r.need?r.need.some(k=>!has(k)):!r.any.some(has));
  if(f){fx={id,t:0,big:!!f.lose};phase='fx';stopMove();bad();S.miss++;const cost=pay(f.lose?-8000:-4000);rage();spend(50);
    fx.end=()=>{fx=null;S.b=S.b.filter(k=>!(f.lose||[]).includes(k));hand=null;phase='find';save();talk(f.h,f.t+lossText(50,cost),late)};ui();return}
  const u=UNDO[id],off=u&&(!u.when||has(u.when))?u.off.filter(has):[];
  if(off.length){bad();puff();S.miss++;const cost=pay(-4000);rage();spend(40);S.b=S.b.filter(k=>!off.includes(k));save();
    phase='carry';talk('Буцааж задаллаа',u.t+lossText(40,cost),()=>startMini(cur(),false));return}
  startMini(cur(),false);
}
function startMini(def,care){mini={...def,care,k:0,t:0,dir:1,a:200};prog=0;phase='build';thud();ui()}
function hitOK(n){mini.k++;prog=mini.k/n;good();if(mini.k>=n)finish()}
function finish(){
  const care=mini.care;
  if(!care&&hand==='uni'&&mini.fill===undefined){mini.fill=.02;prog=1;$('mini').hidden=true;return}   // үлдсэн унь өөрөө дүүрнэ
  prog=1;const m=mini;
  if(care){mini=null;S.care++;pay(25000);faith(6);learn(m.s);S.done=S.care>=CARE.length;const fin=S.done;save();win();phase='care';
    talk(m.title.split(':')[0]+': сайн байна!',m.fact,()=>fin?finale():nextCare());return}
  const s=cur();S.b.push(s.id);hand=null;asked=false;mini=null;prog=0;pay(10000);calmDown();learn(s.id);{const y=SAY[s.id];mine=y[0];if(!quote)quote=typeof y[1]==='function'?y[1](S.b.length):y[1]}spend(35);phase='find';win();
  if(S.b.length>(S.top||0)){S.top=S.b.length;if(GROW[S.top])setTimeout(()=>toast(GROW[S.top]),350)}
  save();talk(s.name+' бэлэн!',s.fact,()=>{
    if(s.id==='uni'&&!S.cloud)return cloud();
    if(S.b.length>=N)return talk('Гэр минь босчихлоо!','Өнөө шөнө шуурга ирнэ. Чиний барьсан гэр тэсэж үлдэх эсэхийг харцгаая.',storm,'Шөнийг хүлээе');
    late()});
}
// 20:00 болоход шуурга хүлээхгүй
function late(){if(S.min>=1200)talk('Шуурга ирлээ!','Нар жаргаж, салхи ширүүслээ. Гэр одоо байгаагаараа шөнийг давна.',storm,'Дотогш орцгоо')}
// Эрсдэлтэй сонголт 1: буурь
let view=null;                                      // буурь сонгох үед камер гурван газрыг ээлжлэн үзүүлнэ
function chooseSite(){const K=['river','dry','old'];view={K,i:0,t:0};choice('Гэрээ хаана буулгах вэ?','Гурван газрыг сайн ажиглаад сонго. Үр дагавар нь шуургатай шөнө мэдэгдэнэ.',[
  ['Голын эрэг. Ус ойрхон','river'],['Хуурай, өндөрлөг тэгш газар. Ус хол','dry'],['Өмнөх айлын хуучин буурь. Бэлэн тэгш','old']],v=>{view=null;S.site=v;save();
  fade(SITES[v].name,'Энд бууна',()=>{setSite(v);P.x=GX+70;P.y=GY+140;P.dir='d';cam.x=GX;cam.y=GY;phase='find';ui();
   setTimeout(()=>talk('За, энд бууя','Улаан сум заасан газарт эд анги байна. Аль ч хэсгийг авч болно. Харин буруу дарааллаар барьвал юу болохыг өөрөө үзнэ. Мөнгөн зоосоор эд зүйл авна, итгэлээр шинэ ажил нээгдэнэ. Шуурга 20:00 цагт ирнэ.',null,'Эхэлье'),950)})})}
// Эрсдэлтэй сонголт 2: бороо
function cloud(){S.cloud=1;save();choice('Хар үүл ойртож байна','Туурга, дээврийн эсгий ил хэвтэж байна. Бороо орох ч юм уу, өнгөрөх ч юм уу?',[
  ['Эсгийгээ эхлээд хучъя (25 минут)','safe'],['Эрсдэл хийгээд үргэлжлүүлье','risk']],v=>{
  if(v==='safe'){spend(25);pay(5000);faith(3);quote='Зөв бодлоо.';save();talk('Ухаалаг шийдлээ','Хэдэн дусал бороо дуслаад өнгөрлөө. Эсгий хуурай хэвээр. Нойтон эсгий хоёр дахин хүнд, дулаанаа ч барьдаггүй.',late)}
  else if(Math.random()<.6){spend(90);const cost=pay(-6000);rage();save();bad();talk('Эсгий норчихлоо','Бороо гэнэт цутгалаа. Нойтон эсгийг наранд дэлгэж хатаалаа.'+lossText(90,cost),late)}
  else{pay(3000);quote='Хмм. Энэ удаад л шүү.';save();talk('Аз таарлаа','Үүл хажуугаар өнгөрлөө. Цаг хожсон ч дараагийн удаа тийм азтай байхгүй шүү.',late)}})}
function askReady(){const m=STEPS.filter(s=>!has(s.id)).length;choice('Гэр чинь бэлэн үү?',`Чи ${m} эд ангийг хараахан тавиагүй байна. Шуургатай шөнийг ингээд давах уу?`,[['Бэлэн. Шөнийг давъя','y'],['Дахиад ажиллая','n']],v=>{if(v==='y')storm()})}
function storm(){
  fade('Шуургатай шөнө',S.night?'Дахин нэг сорилт':'Анхны сорилт',()=>{phase='storm';stopMove();P.x=GX+70;P.y=GY+150;P.dir='u';stormT=0;ui()})}
let stormT=0;
function dawn(){
  const L=[],full=has('uni');
  if(!full)L.push('Гэр босоогүй байхад шуурга ирлээ. Бүгд хөршийнд хонож, эд анги бороонд норов.');
  else{STEPS.forEach(s=>{if(!has(s.id))L.push(NIGHT[s.id]||s.name+' дутуу байв.')});
    if(has('tuurga')&&has('deever')&&S.b.indexOf('tuurga')>S.b.indexOf('deever')){L.push(NIGHT.order);S.b=S.b.filter(k=>k!=='deever')}
    if(!has('busluur'))S.b=S.b.filter(k=>k!=='gaduur')}
  if(!S.night&&S.site!=='dry'){pay(-8000);S.siteMsg=S.site==='river'?'Гол үерлэж, ус шалны доогуур нэвчлээ. Голын эрэгт ойрхон буувал ийм эрсдэлтэй.':'Өөр айлын буурин дээр гэр барихыг цээрлэдэг байжээ. Хөрш маань үүнийг зөөлөн сануулав.'}
  else if(!S.night){pay(15000);S.siteMsg='Өндөрлөг, хуурай газар сонгосон чинь зөв байлаа. Борооны ус доошоо урсаад өнгөрлөө.'}
  S.night=(S.night||0)+1;S.day++;S.min=420;fly=null;
  const site=S.siteMsg;S.siteMsg='';const ok=!L.length;if(ok){pay(50000);S.anger=0}else{pay(-6000*Math.min(4,L.length));faith(-3)}quote=ok?'Сайн унтлаа. Гэр чимээ ч гаргасангүй.':'Хэцүү шөнө боллоо. Зүгээр ээ, засчихъя.';save();
  fade(S.day+'-р өдөр',ok?'Гэр шуургыг давлаа':'Шөнийн дараа',()=>{phase='wait';ui();
    const run=()=>{if(L.length){const t=L.shift();bad();talk('Юу болсон бэ?',t,run,'Цааш')}else if(ok)rankUp();else{ui();talk('Алдаагаа засъя','Алдаа бүр нэг хичээл. Дутуугаа нөхөөд, дахин нэг шөнийг давцгаая.',null,'Засъя')}};
    setTimeout(()=>{phase='find';talk(ok?'Гэр хөдөлсөнгүй!':'Өглөө боллоо',site||'Салхи намдлаа. Гэрээ шалгацгаая.',run,'Цааш')},900)})}
function rankUp(){phase='find';S.stage='rank';S.rank=1;S.trust=Math.max(40,S.trust);S.anger=0;save();playScenes(PRAISE(),rankCard)}
function rankCard(){showEnd('Цол ахилаа: Туслах малчин',
  'Өвөөгийн итгэл «Туслах» шатанд хүрлээ. Гэр чинь шуургыг давж, голомтод чинь гал асаж байна. Одоо энэ гэрээрээ дөрвөн улирлыг давах болно.',
  true,'Дөрвөн улирлыг давах',()=>{S.stage='care';save();nextCare()})}
function showEnd(h,p,ranks,btn,cb){stopMove();$('hud').hidden=true;$('act').hidden=true;$('end').hidden=false;$('endH').textContent=h;$('endP').textContent=p;$('endS').textContent=`Итгэл: ${STAGES[stageOf()][0]}, ${won(S.money)}, сурсан үг ${S.words.length}, алдаа ${S.miss}`;
  $('ranks').hidden=!ranks;$('ranks').replaceChildren(...RANKS.map(([a,b],i)=>{const l=document.createElement('li'),x=document.createElement('b'),y=document.createElement('span');x.textContent=a;y.textContent=b+(i>S.rank?' (түгжээтэй)':i===S.rank?' (дараагийн бүлэг)':'');l.className=i<=S.rank?'on':'';l.append(x,y);return l}));
  $('endB').textContent=btn;endCb=cb;win()}
let endCb=null;
function nextCare(){const c=CARE[S.care];fade(SEASONS[c.s].name,SEASONS[c.s].camp,()=>{setSeason(c.s);phase='care';P.x=GX+10;P.y=GY+190;P.dir='d';save();ui()})}
function finale(){phase='free';S.stage='free';save();showEnd('Нэг жил боллоо, гал унтарсангүй','Монгол хэл дээрээ 48 оноо авсан хүүхэд одоо '+S.words.length+' монгол үгийг гараараа хийж сурчихлаа. Дараагийн бүлэгт зоосоороо анхны малаа авч, уурга, шагай, морины уралдаан сурна.',false,'Чөлөөтэй тоглох',()=>{phase='free'})}

function ringSpot(){if(!mini||mini.mini!=='ring')return null;const a=mini.at[mini.k];if(a===undefined)return null;const p=gp(a,GR+36,0);return{x:GX+p[0],y:GY+p[1]}}
function target(){
  if(phase==='carry')return{x:GX,y:GY+GR*GK+30,r:0};
  if(phase==='build')return ringSpot();
  if(phase==='care')return{x:GX,y:GY+GR*GK+40};
  if(phase==='find'){if(asked&&want())return parts.find(p=>p.id===want().id);return near(GX+430,GY+30,260)?null:{x:GX+430,y:GY-40}}
  return null}
let asked=false,nearPart=null;
const atGer=()=>Math.hypot((P.x-GX),(P.y-GY)/.62)<GR+75,byOvoo=()=>near(GX+OV[0],GY+OV[1],85);

// ---- Үйлдлийн товч ----
function press(){
  if(phase==='talk')return $('opts').hidden?endTalk():undefined;
  held=true;
  if(phase==='find'){if(nearPart)return pick(nearPart);if(byOvoo()&&has('uni')){held=false;return askReady()}return}
  if(phase==='carry'){hand=null;phase='find';held=false;thud();return ui()}
  if(phase==='care'&&atGer())return startMini(CARE[S.care],true);
  if(phase!=='build'||mini.fill!==undefined)return;
  const m=mini;
  if(m.mini==='tap')hitOK(m.n);
  else if(m.mini==='hit'){if(Math.abs(m.t)<.24)hitOK(m.n);else{bad();toast('Жаахан хазайлаа. Дахиад!')}}
  else if(m.mini==='dial'){const d=Math.abs(((m.a-90+540)%360)-180);if(d<20)hitOK(1);else{bad();toast('Энэ урд зүг биш байна')}}
}
function release(){if(!held)return;held=false;
  if(phase==='build'&&mini.mini==='zone'&&mini.t>.05){const t=mini.t;mini.t=0;if(t>.66&&t<.88)hitOK(mini.n);else{bad();toast(t>=.88?'Хэт чангалчихлаа':'Сул байна, арай чанга тат')}}}

// ---- Дэлгэцийн мэдээлэл ----
function ui(){
  const n=S.b.length,w=warmth();
  [[n/N*100,n+'/'+N],[w,w],[S.trust/nextAt()*100,S.trust+'/'+nextAt()]].forEach(([v,t],i)=>{$('b'+i).style.setProperty('--v',v+'%');$('v'+i).textContent=t});
  const night=phase==='storm',m=night?1380:building()?Math.min(S.min,1200):1140,h=m/60|0;$('time').textContent=String(h).padStart(2,'0')+':'+String(m%60).padStart(2,'0');$('part').textContent=h<11?'Өглөө':h<17?'Өдөр':h<21?'Орой':'Шөнө';
  $('day').textContent=building()?S.day+'-р өдөр':SEASONS[S.season].camp;$('season').textContent=SEASONS[S.season].name;$('money').textContent=won(S.money);$('book').textContent=`Дэвтэр ${S.words.length}/${Object.keys(WORDS).length}`;$('trustL').textContent='Итгэл: '+STAGES[stageOf()][0];$('rank').textContent=RANKS[S.rank][0];
  let t='';if(phase==='find'&&building())t=!want()?'':asked?`Өвөө: «Одоо ${want().name} хэрэгтэй.»`:want().hint;
  else if(phase==='carry')t=`${cur().name} авлаа. Гэрийн буурь руу аваач.`;
  else if(phase==='build')t=mini.care?mini.title:cur().name;else if(phase==='storm')t='Гэр шуургыг давах болов уу?';
  else if(phase==='care')t=CARE[S.care].task;else if(phase==='free')t='Чөлөөтэй тоглоорой. Улирлын товчийг дарж улирлаа соль.';
  if(t)$('taskT').textContent=t;$('task').hidden=!t;$('ask').hidden=!(phase==='find'&&building()&&!asked);
  const b=phase==='build';$('mini').hidden=!b;if(b){$('miniT').textContent=mini.how;$('miniC').hidden=mini.mini==='ring'}
}
let lastA='';
function actLabel(){
  let t='Ойрт',on=false;nearPart=null;
  if(phase==='find'){let d=74;for(const p of parts)if(!has(p.id)){const e=Math.hypot(P.x-p.x,P.y-p.y+8);if(e<d){d=e;nearPart=p}}if(nearPart){t='Авах';on=true}else if(byOvoo()&&has('uni')){t='Гэр бэлэн';on=true}}
  else if(phase==='care'){if(atGer()){t=CARE[S.care].act;on=true}}
  else if(phase==='build'){if(mini.mini==='ring')t='Тойр';else{t=mini.act;on=mini.fill===undefined}}
  else if(phase==='carry'){t='Буцаах';on=true}else if(phase==='free')t='Алхаарай';else t='…';
  const k=t+on;if(k!==lastA){lastA=k;$('act').textContent=t;$('act').disabled=!on}
}

// ---- Удирдлага ----
const keys=new Set();let joy=null;
const KM={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(phase==='intro'){if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)introNext()}return}if(KM[e.code]&&$('words').hidden){keys.add(KM[e.code]);e.preventDefault()}else if((e.code==='Space'||e.code==='Enter'||e.code==='KeyE')&&!e.repeat){if(!$('words').hidden){e.preventDefault();$('words').hidden=true;return}if(phase==='title'||!$('end').hidden||!$('menu').hidden)return;if(document.activeElement&&document.activeElement.tagName==='BUTTON')document.activeElement.blur();e.preventDefault();press()}});
addEventListener('keyup',e=>{if(e.target.tagName==='INPUT'||phase==='intro')return;if(KM[e.code])keys.delete(KM[e.code]);else if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){e.preventDefault();release()}});
addEventListener('blur',()=>{keys.clear();joy=null;held=false});
cv.addEventListener('pointerdown',e=>{if(phase==='intro')return introNext();if(phase==='title'||phase==='talk'||phase==='fade')return;$('menu').hidden=true;joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!joy||joy.id!==e.pointerId)return;let dx=e.clientX-joy.x,dy=e.clientY-joy.y;const l=Math.hypot(dx,dy),m=52;if(l>m){dx*=m/l;dy*=m/l}joy.dx=dx/m;joy.dy=dy/m});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(joy&&joy.id===e.pointerId)joy=null});
const A=$('act');A.addEventListener('pointerdown',e=>{e.preventDefault();if(A.disabled)return;try{A.setPointerCapture(e.pointerId)}catch(_){}A.classList.add('dn');press()});
for(const n of['pointerup','pointercancel'])A.addEventListener(n,()=>{A.classList.remove('dn');release()});
addEventListener('contextmenu',e=>e.preventDefault());
$('talkB').onclick=endTalk;$('introN').onclick=introNext;$('introS').onclick=introEnd;$('nm').onkeydown=e=>{if(e.key==='Enter')$('go').click()};
$('ask').onclick=()=>{asked=true;spend(10);save();ui()};
for(const w of['boy','girl']){const c=$('p_'+w).getContext('2d');c.translate(70,158);c.scale(1.4,1.4);person(c,LOOK[w]);$('c_'+w).onclick=()=>{who=w;for(const k of['boy','girl'])$('c_'+k).setAttribute('aria-pressed',k===w)}}
$('season').onclick=()=>{if(!((phase==='find'||phase==='carry'||phase==='free')))return toast('Энэ даалгаврын дараа улирлаа сольж болно');const k=Object.keys(SEASONS);setSeason(k[(k.indexOf(S.season)+1)%4]);toast(SEASONS[S.season].name+': '+SEASONS[S.season].camp)};
$('book').onclick=()=>{if(phase==='fade'||phase==='storm')return;stopMove();$('menu').hidden=true;$('wordsN').textContent=`${S.words.length} үг сурлаа`;$('wordsL').replaceChildren(...Object.entries(WORDS).map(([k,[a,b]])=>{const l=document.createElement('li'),x=document.createElement('b'),y=document.createElement('span'),on=S.words.includes(k);x.textContent=on?a:'? ? ?';y.textContent=on?b:'Хараахан сураагүй';l.className=on?'on':'';l.append(x,y);return l}));$('words').hidden=false};
$('wordsB').onclick=()=>$('words').hidden=true;
$('menuB').onclick=()=>$('menu').hidden=!$('menu').hidden;$('mClose').onclick=()=>$('menu').hidden=true;
$('mSound').onclick=()=>{sound=!sound;$('mSound').textContent='Дуу: '+(sound?'асаалттай':'унтраалттай')};
$('mReset').onclick=()=>{$('menu').hidden=true;try{localStorage.removeItem(KEY)}catch(e){}window.claude?.hot?.snapshot(()=>({}));phase='title';location.reload()};
$('endB').onclick=()=>{$('end').hidden=true;$('hud').hidden=false;$('act').hidden=false;const f=endCb;endCb=null;if(f)f();ui()};
function begin(){try{ac=ac||new(window.AudioContext||webkitAudioContext)()}catch(e){}
  $('title').hidden=true;$('hud').hidden=false;$('act').hidden=false;smoke=[];mini=null;prog=0;asked=false;setSite(S.site);P.x=GX+70;P.y=GY+140;setSeason(S.season);
  hand=null;fx=null;fly=null;dust=[];phase='find';
  if(S.stage==='free'||S.done){S.stage='free';phase='free'}else if(S.stage==='rank')rankUp();else if(S.stage==='care')nextCare();
  else if(!S.site)dlg([
    {me:1,t:'Өвөө, энд гэрэл ч алга, утас ч алга... Би яах болж байна аа?'},
    {t:'Орой шуурга ирэх нь. Би гэрээ барьж амжихгүй нь бололтой.'},
    {me:1,t:'(Өвөө ганцаараа яаж барих юм бэ... Би ч бас чадах болов уу?)'},
    {me:1,t:'Өвөө, би туслаад үзье!'},
    {t:'Тэгвэл хамтдаа барья. Эхлээд гэрээ буулгах газраа сонгоё.',b:'За, өвөө'}],chooseSite);
  else if(S.b.length>=N)storm();
  ui()}
$('go').onclick=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)()}catch(e){}S=fresh(who);S.name=$('nm').value.trim().slice(0,14)||DEF;$('nm').blur();save();startIntro()};
$('cont').onclick=()=>{S={...fresh('boy'),...(load()||{})};begin()};

// ---- Тооцоолол ----
function update(dt){
  T+=dt;if(phase==='intro'){sceneT+=dt;return}
  if(view){view.t+=dt;if(view.t>2.6){view.t=0;view.i=(view.i+1)%3}[...$('opts').children].forEach((b,i)=>b.classList.toggle('on',i===view.i))}
  mood+=clamp((phase==='fx'?0:Math.max(S.anger,phase==='talk'?talkAn:0))-mood,-dt*1.6,dt*2.4);if(!$('talk').hidden)drawFace();
  for(const c of coins)c.t+=dt;coins=coins.filter(c=>c.t<1.7);let ax=0,ay=0;const can=phase==='find'||phase==='carry'||phase==='care'||phase==='free'||(phase==='build'&&mini.mini==='ring'&&mini.fill===undefined);
  if(can){if(joy){ax=joy.dx;ay=joy.dy}if(keys.has('l'))ax=-1;if(keys.has('r'))ax=1;if(keys.has('u'))ay=-1;if(keys.has('d'))ay=1;const l=Math.hypot(ax,ay);if(l>1){ax/=l;ay/=l}}
  const mv=Math.hypot(ax,ay)>.12;P.mv=mv;
  if(mv){const sp=265*dt;P.x+=ax*sp;P.y+=ay*sp*.86;P.ph+=dt*13;P.dir=Math.abs(ax)>Math.abs(ay)*1.1?(ax<0?'l':'r'):(ay<0?'u':'d');
    if((P.ph*2/TAU|0)!==((P.ph-dt*13)*2/TAU|0))beep(80,.05,'sine',.05)}
  P.x=clamp(P.x,40,WW-40);P.y=clamp(P.y,SKY+50,WH-30);
  if(P.x<860){const ry=P.x<430?lerp(1055,1290,clamp((P.x-60)/370,0,1)):lerp(1290,1480,(P.x-430)/430);if(P.y>ry-70)P.y=ry-70}
  if(has('khana')||(hand==='khana'&&mini)){const dx=P.x-GX,dy=(P.y-GY)/(GK+.03),d=Math.hypot(dx,dy),r=GR+22;if(d<r){const k=r/(d||1);P.x=GX+dx*k;P.y=GY+(dy*k||r)*(GK+.03)}}
  if(phase==='carry'&&atGer())attempt();
  if(fx){fx.t+=dt;if(fx.t>.55&&!fx.hit){fx.hit=1;thud();puff(fx.big?34:16)}if(fx.t>1.5)fx.end()}
  if(phase==='storm'){stormT+=dt;if(has('uni')&&!has('busluur')&&has('gaduur')&&stormT>1.6&&!fly){fly={x:GX,y:GY-120};S.b=S.b.filter(k=>k!=='gaduur');bad()}if(fly){fly.x+=dt*420;fly.y-=dt*90}if(stormT>4.2){if(fly)S.b.push('gaduur');phase='dawn';dawn()}}
  if(phase==='build'){const m=mini;
    if(m.fill!==undefined){m.fill+=dt*.8;if(m.fill>=1){m.fill=1;finish()}}
    else if(m.mini==='ring'){const s=ringSpot();if(s&&near(s.x,s.y,36)){thud();hitOK(m.at.length)}}
    else if(m.mini==='hit'){m.t+=m.dir*dt*1.35;if(Math.abs(m.t)>1){m.t=Math.sign(m.t);m.dir=-m.dir}}
    else if(m.mini==='dial')m.a=(m.a+dt*85)%360;
    else if(m.mini==='zone'){if(held){m.t+=dt*.55;if(m.t>=1)release()}}
    else if(m.mini==='hold'&&held){prog=Math.min(1,prog+dt/1.9);if(prog>=1){held=false;good();finish()}}}
  for(const b of beasts){if(LV()<b.lv)continue;b.wait-=dt;const d=Math.hypot(b.tx-b.x,b.ty-b.y);
    {const ex=b.x-GX,ey=(b.y-GY)/.5,q=Math.hypot(ex,ey);if(q<GR+34){const k=(GR+34)/(q||1);b.x=GX+ex*k;b.y=GY+(ey*k||GR)*.5}}
    if(d>6&&b.wait<0){b.eat=false;const v=(b.kind==='sheep'?26:b.kind==='dog'?90:42)*dt;b.x+=(b.tx-b.x)/d*v;b.y+=(b.ty-b.y)/d*v;b.fl=b.tx>b.x?1:-1;b.ph+=dt*9}
    else if(b.wait<-.1){b.eat=b.kind!=='dog';b.wait=2+Math.random()*6;b.tx=b.hx+(Math.random()-.5)*b.sp*2;b.ty=b.hy+(Math.random()-.5)*b.sp;if(b.kind==='dog'){b.tx=P.x+(Math.random()-.5)*160;b.ty=P.y+50+Math.random()*30;b.wait=1+Math.random()*2}}}
  const tx=clamp(P.x,W/Z/2,Math.max(W/Z/2,WW-W/Z/2)),ty=clamp(P.y-50,H/Z/2,Math.max(H/Z/2,WH-H/Z/2)),k=calm?1:1-Math.exp(-dt*6);
  let camX=tx,camY=ty;if(phase==='build'&&mini.mini!=='ring'||(phase==='talk'&&S.b.length>0&&camGer)||phase==='storm'||phase==='fx'||phase==='title'){camX=clamp(GX,W/Z/2,WW-W/Z/2);camY=clamp(GY-20+(phase==='talk'?70:phase==='title'&&W<700?155:0),H/Z/2,WH-H/Z/2)}
  if(phase==='title'&&W>=900)camX=Math.min(GX+W/Z*.17,WW-W/Z/2);
  if(view){const s=SITES[view.K[view.i]];camX=clamp(s.x,W/Z/2,Math.max(W/Z/2,WW-W/Z/2));camY=clamp(s.y+H/Z*.2,H/Z/2,WH+H/Z*.25)}
  cam.x+=(camX-cam.x)*k;cam.y+=(camY-cam.y)*k;actLabel();
}

// ---- Зурах ----

function draw(){
  if(phase==='intro')return drawIntro();
  C.setTransform(dpr,0,0,dpr,0,0);const S0=SEASONS[S.season];C.fillStyle=S0.sky;C.fillRect(0,0,W,H);
  C.save();C.translate(W/2,H/2);C.scale(Z,Z);C.translate(-cam.x,-cam.y);C.lineCap='round';C.lineJoin='round';
  C.fillStyle=S0.g;C.fillRect(-900,SKY,WW+1800,WH+900);C.drawImage(bg,0,0,WW,WH);
  const L=phase==='title'?N:LV(),vis=(x,y,m=130)=>Math.abs(x-cam.x)<W/Z/2+m&&Math.abs(y-cam.y)<H/Z/2+m+60;
  if(L>=1&&(S.season==='summer'||S.season==='spring'))for(const[x,y,c]of flowers)if(vis(x,y,10)){C.fillStyle=c;for(let a=0;a<5;a++){C.beginPath();C.arc(x+4*Math.cos(a*1.257),y+4*Math.sin(a*1.257),3,0,TAU);C.fill()}C.fillStyle='#e08a3c';C.beginPath();C.arc(x,y,2.4,0,TAU);C.fill()}
  const D=[],add=(y,f)=>D.push([y,f]),at=(x,y,f,m)=>vis(x,y,m)&&add(y,()=>{C.save();C.translate(x,y);f();C.restore()});
  trees.forEach(([x,y,s])=>at(x,y,()=>larch(C,s,S0.tree,S.season==='winter')));
  at(300,400,()=>ovoo(C,T));at(GX+CT[0],GY+CT[1],()=>cart(C));at(GX+CM[0],GY+CM[1],()=>camel(C,{fl:-1,s:1,ph:0}));
  if(L>=6)at(ZEL[0],ZEL[1],()=>{for(const x of[-90,90]){box(C,x-5,-86,10,86,2,'#8a5a30')}C.beginPath();C.moveTo(-90,-78);C.quadraticCurveTo(0,-62,90,-78);C.lineWidth=5;C.strokeStyle=INK;C.stroke()},200);
  if(L>=10)at(175,715,()=>{C.scale(.62,.62);drawGer(C,{...FULL,t:T,snow:S.season==='winter'});},260);
  for(const b of beasts)if(L>=b.lv)at(b.x,b.y,()=>({sheep,horse,dog})[b.kind](C,b));
  if(!(hand==='toono'&&mini)&&phase!=='title'&&!view)at(GX+OV[0],GY+OV[1],()=>person(C,{...LOOK.ovoo,dir:mood>.6?'d':P.x>GX+OV[0]?'r':'l',s:1.05,anger:mood,t:T}));
  if(L>=8)at(GX+330+Math.sin(T*.7)*50,GY+260,()=>person(C,{...LOOK.nomin,mv:true,ph:T*9,dir:Math.cos(T*.7)>0?'r':'l'}));
  if(phase!=='title')for(const p of parts){if(!building()||!S.site||has(p.id)||hand===p.id)continue;
    at(p.x,p.y,()=>{if(nearPart===p){C.lineWidth=5;C.strokeStyle='#fff';C.beginPath();C.ellipse(0,-6,50,24,0,0,TAU);C.stroke()}part(C,p.id)})}
  const G=phase==='title'?{...FULL,t:T}:gerState();
  add(GY+(phase==='title'||has('khana')?0:-GR*GK),()=>{C.save();C.translate(GX,GY);if(S.season==='spring'&&phase==='care')C.rotate(Math.sin(T*9)*.006);if(phase==='storm')C.transform(1,0,Math.sin(T*11)*(has('busluur')?.008:.03),1,0,0);if(fx&&fx.hit)C.scale(fx.big?1+Math.min(.14,(fx.t-.55)*.3):1,1-(fx.big?Math.min(.3,(fx.t-.55)*.6):Math.sin(fx.t*30)*.01));drawGer(C,G);C.restore()});
  const me=()=>{C.save();C.translate(P.x,P.y);person(C,{...LOOK[S.who],...P,carry:phase==='carry'});if(phase==='carry'){C.translate(0,-104);C.scale(.9,.9);part(C,cur().id)}C.restore()};
  if(phase!=='title'&&!view)add(P.y,me);
  D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
  if(phase!=='title'&&P.y<GY&&P.y>GY-260&&Math.abs(P.x-GX)<GR+10&&has('uni')){C.globalAlpha=.5;me();C.globalAlpha=1}
  // утаа
  if(L>=13||phase==='title'){if(Math.random()<.09)smoke.push({x:GX,y:GY-GT-8,r:7,a:.75});}
  smoke=smoke.filter(s=>s.a>0);for(const s of smoke){s.y-=.55;s.x+=S.season==='spring'?1.5:.22;s.r+=.09;s.a-=.0045;C.globalAlpha=Math.max(0,s.a);ell(C,s.x,s.y,s.r,s.r,'#f3f3f8',0)}C.globalAlpha=1;
  if(fx){const k=Math.min(1,fx.t/.55),b=fx.t>.55?Math.abs(Math.sin((fx.t-.55)*9))*22*Math.max(0,1.2-fx.t):0;C.save();C.translate(GX,GY+30-130*(1-k*k)-b);C.rotate(fx.t<.55?k*.5:.5-Math.min(.35,(fx.t-.55)));C.scale(1.5,1.5);part(C,fx.id);C.restore()}
  dust=dust.filter(d=>d.a>0);for(const d of dust){d.x+=d.vx;d.y-=.35;d.r+=.4;d.a-=.016;C.globalAlpha=Math.max(0,d.a);ell(C,d.x,d.y,d.r,d.r*.75,'#d9c79c',0)}C.globalAlpha=1;
  if(fly){C.save();C.translate(fly.x,fly.y);C.rotate(T*3);poly(C,[[-110,-34],[-20,-58],[100,-26],[120,30],[10,14],[-90,44]],'#fff');C.restore()}
  // нэр, заагч
  if(view){const s=SITES[view.K[view.i]];tag(s.x,s.y-10,s.name)}
  else if(phase!=='title'&&phase!=='build'&&phase!=='storm'&&phase!=='carry'&&!nearPart){C.save();C.translate(P.x,P.y-112);C.scale(1/Z,1/Z);C.font='700 15px Rubik,system-ui,sans-serif';C.textAlign='center';C.lineWidth=5;C.strokeStyle=INK;C.strokeText(S.name,0,0);C.fillStyle='#ffe08a';C.fillText(S.name,0,0);C.restore()}
  coins.forEach((c,i)=>{C.save();C.translate(clamp(P.x,cam.x-W/Z/2+120/Z,cam.x+W/Z/2-120/Z),P.y-125-c.t*46-i*34/Z);C.scale(1/Z,1/Z);C.globalAlpha=c.t<0?0:clamp((1.7-c.t)*2,0,1);C.font='900 22px Rubik,system-ui,sans-serif';C.textAlign='center';C.lineWidth=6;C.strokeStyle=INK;C.strokeText(c.s,0,0);C.fillStyle=c.up?(c.f===2?'#a9f08a':c.f?'#8fe0ff':'#ffc93c'):'#ff8d7a';C.fillText(c.s,0,0);C.restore()});
  if(nearPart)tag(nearPart.x,nearPart.y-74,STEPS.find(s=>s.id===nearPart.id).name);
  const tg=S.site?target():null;if(phase==='build'&&tg){const r=30+Math.sin(T*6)*4;C.setLineDash([12,9]);ell(C,tg.x,tg.y,r,r*.5,'#ffc93c88',4);C.setLineDash([])}
  if(tg){const b=calm?0:Math.sin(T*6)*6,mx=W/Z/2-46,top=H/Z/2-250/Z,bot=H/Z/2-170/Z,dx=tg.x-cam.x,dy=tg.y-cam.y;
    if(Math.abs(dx)<mx+20&&dy>-top-20&&dy<bot+60){C.save();C.translate(tg.x,tg.y-(phase==='find'?74:46)+b);poly(C,[[-15,-24],[15,-24],[0,0]],'#d8432f');C.restore()}
    else{const x=cam.x+clamp(dx,-mx,mx),y=cam.y+clamp(dy,-top,bot);C.save();C.translate(x,y);C.rotate(Math.atan2(tg.y-y,tg.x-x));poly(C,[[-16+b,-19],[-16+b,19],[20+b,0]],'#d8432f');C.restore()}}
  C.restore();
  // цаг, цаг агаар
  if(phase!=='title'){const e=building()?clamp((S.min-960)/240,0,1):S.season==='winter'?.5:.15;if(e){C.fillStyle=S.season==='winter'?`rgba(70,90,170,${e*.28})`:`rgba(255,120,40,${e*.11})`;C.fillRect(0,0,W,H)}}
  if(phase==='storm'||phase==='dawn'){C.fillStyle='#0f1440a8';C.fillRect(0,0,W,H);if(has('zuukh')){const x=W/2+(GX-cam.x)*Z,y=H/2+(GY-110-cam.y)*Z,q=C.createRadialGradient(x,y,5,x,y,190*Z);q.addColorStop(0,'#ffb347aa');q.addColorStop(1,'#ffb34700');C.fillStyle=q;C.fillRect(0,0,W,H)}
    C.strokeStyle='#cfe4ff';C.lineWidth=2;C.beginPath();for(const p of wx){const y=(p.y+T*1.7*p.v)%1*H,x=(p.x+1-T*.5*p.v%1)%1*W;C.moveTo(x,y);C.lineTo(x+15,y+20)}C.stroke();if(!calm&&stormT>.9&&stormT<1.02||stormT>2.6&&stormT<2.7){C.fillStyle='#ffffff55';C.fillRect(0,0,W,H)}}
  const s=S.season,storm=phase==='care'||(phase==='build'&&mini.care);
  if(s==='winter'){C.fillStyle='#fff';wx.forEach((p,i)=>{const y=(p.y+T*.06*p.v)%1,x=(p.x+Math.sin(T+i)*.012+1)%1;C.beginPath();C.arc(x*W,y*H,1.5+p.v*2,0,TAU);C.fill()})}
  if(s==='autumn'&&storm){C.fillStyle='#28406035';C.fillRect(0,0,W,H);C.strokeStyle='#e3f2ff';C.lineWidth=2;C.beginPath();for(const p of wx){const y=(p.y+T*1.3*p.v)%1*H,x=p.x*W;C.moveTo(x,y);C.lineTo(x-4,y+16)}C.stroke()}
  else if(s==='autumn')wx.slice(0,22).forEach((p,i)=>{const y=(p.y+T*.05*p.v)%1*H,x=(p.x+T*.03)%1*W;C.save();C.translate(x,y);C.rotate(T*2+i);C.fillStyle=i%2?'#e8622c':'#ffc93c';C.fillRect(-5,-2.5,10,5);C.restore()});
  if(s==='spring'){if(storm){C.fillStyle='#b98b4540';C.fillRect(0,0,W,H)}C.strokeStyle=storm?'#fff3d6cc':'#ffffff88';C.lineWidth=2.5;C.beginPath();for(const p of wx.slice(0,storm?46:9)){const x=(p.x+T*(storm?.9:.25)*p.v)%1.2*W-W*.1,y=p.y*H;C.moveTo(x,y);C.quadraticCurveTo(x+26,y-7,x+54,y+2)}C.stroke()}
  // жойстик
  if(phase!=='title'&&phase!=='talk'&&phase!=='fade'&&phase!=='storm'&&phase!=='fx'&&phase!=='dawn'&&phase!=='wait'&&$('end').hidden){const j=joy||{x:86,y:H-90,dx:0,dy:0};if(joy||matchMedia('(pointer:coarse)').matches||W<700){C.globalAlpha=joy?.9:.65;ell(C,j.x,j.y,56,56,'#1d1a2e55',4);ell(C,j.x+j.dx*40,j.y+j.dy*40,27,27,'#fff',4);C.globalAlpha=1}}
  if(phase==='build'&&mini.mini!=='ring')drawMini();if(phase!=='title')drawMap();
}
const FULL=Object.fromEntries(STEPS.map(s=>[s.id,1]));FULL.khana=5;FULL.uni=2;
function tag(x,y,t){C.save();C.translate(x,y);C.scale(1/Z,1/Z);C.font='700 16px Rubik,system-ui,sans-serif';C.textAlign='center';C.textBaseline='middle';const w=C.measureText(t).width+22;box(C,-w/2,-15,w,30,10,'#fffaf0',3);C.fillStyle=INK;C.fillText(t,0,1);C.restore()}
function drawMini(){const c=$('miniC').getContext('2d'),m=mini;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,640,150);c.lineJoin='round';
  if(m.mini==='dial'){c.translate(320,76);ell(c,0,0,68,68,'#bfe3ea',6);c.font='900 28px Rubik,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;for(const[t,a]of[['Х',-90],['З',0],['Ө',90],['Б',180]]){c.fillStyle=t==='Ө'?'#d8432f':INK;c.fillText(t,Math.cos(rad(a))*50,Math.sin(rad(a))*50)}
    c.rotate(rad(m.a));poly(c,[[-26,-8],[14,-8],[14,-18],[38,0],[14,18],[14,8],[-26,8]],'#f0762f',5);return}
  box(c,12,42,616,54,27,'#e9e2d2',6);
  if(m.mini==='hit'){box(c,320-.24*280,45,.48*280,48,8,'#7ed07a',0);const x=320+m.t*280;box(c,x-9,24,18,90,9,'#d8432f',6)}
  else if(m.mini==='zone'){box(c,15+.66*610,45,.22*610,48,4,'#7ed07a',0);if(m.t>.03)box(c,15,45,m.t*610,48,24,'#e6cf9a',0);const x=15+m.t*610;box(c,clamp(x-9,12,610),24,18,90,9,'#d8432f',6)}
  else if(prog>.02)box(c,15,45,Math.max(48,prog*610),48,24,'#ffc93c',0);
  if(m.n>1)for(let i=0;i<m.n;i++)ell(c,320+(i-(m.n-1)/2)*30,132,9,9,i<m.k?'#ffc93c':'#fff',4)}
let mapB=null;function drawMapBase(){mapB=document.createElement('canvas');mapB.width=224;mapB.height=196;mapB.getContext('2d').drawImage(bg,0,0,224,196)}
function drawMap(){const c=$('map').getContext('2d'),q=(x,y)=>[x*224/WW,y*196/WH];c.drawImage(mapB,0,0);const g=q(GX,GY);ell(c,g[0],g[1],13,9,has('gaduur')?'#fff':'#cf9657',4);if(building()){const l=q(GX+430,GY+30);box(c,l[0]-20,l[1]-15,42,34,6,'#ffc93c99',4)}
  for(const b of beasts)if(LV()>=b.lv&&b.kind!=='dog'){const p=q(b.x,b.y);ell(c,p[0],p[1],3.5,3.5,b.kind==='horse'?'#8d4f2b':'#fff',2)}const p=q(P.x,P.y);ell(c,p[0],p[1],8,8,'#d8432f',4)}

function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;Z=clamp(Math.min(W/560,H/700),.62,1.35);Z=Math.max(Z,W/WW,H/WH);bg=null}
addEventListener('resize',()=>{size();setSeason(S.season)});
setSite('dry');size();setSeason('summer');
if(load()?.site)$('cont').hidden=false;
// Шинэ хувилбар гарахад явцыг хадгална
window.claude?.hot?.snapshot(()=>({S,playing:phase!=='title'&&phase!=='intro'}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing&&d.S&&d.S.b){S={...fresh('boy'),...d.S};begin()}});
let last=performance.now();
function frame(t){const dt=Math.min(.05,(t-last)/1000);last=t;update(dt);draw();if(!window.__stop)requestAnimationFrame(frame)}
requestAnimationFrame(frame);
