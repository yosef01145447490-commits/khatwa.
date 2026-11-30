/* ===== EDIT HERE ===== */
const IG_URL='https://www.instagram.com/khatwa__store_?fqnt=aTJzeDNhdnBycThq';   // put the real Instagram link here
const IG_HANDLE='@khatwa';
const CURRENCY='EGP';
const COLORS=[{n:'Black',c:'#151515',g:'#5a5a64'},{n:'Grey',c:'#a3a3a8',g:'#b4b4bc'},{n:'Burgundy',c:'#5a0c1e',g:'#b0284a'},{n:'Olive',c:'#1d4a35',g:'#3f9a6a'}];
const SIZES=['XS','S','M','L','XL','XXL'],FITS=['Regular','Oversized','Boxy'];
const FIT_INFO=['True to size, with clean classic proportions.','A roomier body and a dropped shoulder for a relaxed look.','Wide and slightly cropped for a structured, boxy shape.'];
/* Photos go in the photos folder: d1-black-front.jpg, d1-black-back.jpg, d1-grey-front.jpg ... (d1 = first design, d2 = second) */
const photo=(d,c,back)=>`photos/d${d+1}-${COLORS[c].n.toLowerCase()}-${back?'back':'front'}.jpg`;
const LOOK=['d1-black','d1-burgundy','d1-olive','d2-black','d2-grey','d2-burgundy'].map(n=>`photos/${n}-back.jpg`);
const DESIGNS=[
 {name:'Keep Going',desc:'A road, a big sky and a handwritten Khatwa with a small star. Keep going.',price:'',
  art:x=>{x.beginPath();x.moveTo(100,330);x.lineTo(190,330);x.lineTo(190,260);x.lineTo(280,260);x.lineTo(280,190);x.lineTo(370,190);x.lineTo(370,120);x.stroke()}},
 {name:'Every Day',desc:'A walker, a winding path and a trail of footsteps. Every day can be a beginning.',price:'',
  art:x=>{x.beginPath();x.arc(256,250,120,0,7);x.stroke();x.beginPath();x.arc(376,250,26,0,7);x.fill()}}
];
/* ====================== */
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let di=0,ci=0,si=3,fi=1,mode=0,busy=0,T3=null;
/* background: glow and waves in the chosen color */
const cv=$('#bg'),cx=cv.getContext('2d'),DPR=Math.min(devicePixelRatio||1,2);let W,H;
const rs=()=>{W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);if(RM)draw(0)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let cur=hex(COLORS[0].g),tg=cur;
function draw(t){
 cur=cur.map((v,i)=>v+(tg[i]-v)*.05);const [r,g,b]=cur.map(Math.round);
 cx.clearRect(0,0,W,H);
 const gx=W>900?W*.68:W*.5,gy=H*.45,gd=cx.createRadialGradient(gx,gy,0,gx,gy,Math.max(W,H)*.55);
 gd.addColorStop(0,`rgba(${r},${g},${b},.32)`);gd.addColorStop(1,`rgba(${r},${g},${b},0)`);
 cx.fillStyle=gd;cx.fillRect(0,0,W,H);
 for(let k=0;k<14;k++){cx.beginPath();
  for(let x=0;x<=W;x+=12){const u=x/W,y=H*.55+(k-7)*14*(1+u*.9)+Math.sin(u*5+t*.0004+k*.22)*(40+k*3)+Math.sin(u*9-t*.0003+k*.15)*18;x?cx.lineTo(x,y):cx.moveTo(x,y)}
  cx.strokeStyle=`rgba(${r},${g},${b},${.1+k*.018})`;cx.lineWidth=1;cx.stroke()}
 if(!RM)requestAnimationFrame(draw)}
addEventListener('resize',rs);rs();if(!RM)requestAnimationFrame(draw);
/* 3D hoodie */
function init3D(s){
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,60);cam.position.set(0,0,10.5);
 const rn=new THREE.WebGLRenderer({alpha:true,antialias:true});rn.setPixelRatio(Math.min(devicePixelRatio||1,2));s.append(rn.domElement);
 sc.add(new THREE.HemisphereLight(0xffffff,0x333338,1));
 const kl=new THREE.DirectionalLight(0xffffff,1.15);kl.position.set(3,4,7);sc.add(kl);
 const rl=new THREE.DirectionalLight(0xffffff,.8);rl.position.set(-6,2,-5);sc.add(rl);
 const mat=new THREE.MeshStandardMaterial({color:COLORS[ci].c,roughness:.95,metalness:0}),tgt=new THREE.Color(COLORS[ci].c);
 const P=(x,y)=>[(x-200)/100,(220-y)/100];
 const shape=p=>{const h=new THREE.Shape();p.forEach(([x,y],i)=>{const [a,b]=P(x,y);i?h.lineTo(a,b):h.moveTo(a,b)});return h};
 const ext=(h,d,bt,bs)=>{const g=new THREE.ExtrudeGeometry(h,{depth:d,bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelSegments:8});g.translate(0,0,-d/2);return g};
 const grp=new THREE.Group();
 grp.add(new THREE.Mesh(ext(shape([[122,92],[70,112],[18,302],[72,318],[106,214],[106,402],[294,402],[294,214],[328,318],[382,302],[330,112],[278,92],[240,130],[200,142],[160,130]]),.5,.2,.1),mat));
 const pk=new THREE.Mesh(ext(shape([[140,298],[260,298],[276,364],[124,364]]),.05,.03,.03),mat);pk.position.z=.47;grp.add(pk);
 const hd=new THREE.Mesh(new THREE.TorusGeometry(.56,.26,24,48),mat);hd.position.set(0,1.2,-.02);hd.scale.set(1.05,.9,1);grp.add(hd);
 const hb=new THREE.Mesh(new THREE.SphereGeometry(.9,32,24),mat);hb.scale.set(1,.85,.55);hb.position.set(0,1.1,-.42);grp.add(hb);
 const ho=new THREE.Mesh(new THREE.CircleGeometry(.58,40),new THREE.MeshBasicMaterial({color:0x040404}));ho.position.set(0,1.2,-.1);grp.add(ho);
 [-.16,.16].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.75,8),new THREE.MeshStandardMaterial({color:0xd9d6cc,roughness:.7}));c.position.set(x,.45,.53);grp.add(c)});
 const dm=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),new THREE.MeshBasicMaterial({transparent:true,color:0xe8e6df,depthWrite:false}));dm.position.set(0,-.12,.455);grp.add(dm);
 sc.add(grp);
 let ry=.5,vy=0,drag=0,lx=0;const dom=rn.domElement;
 dom.onpointerdown=e=>{drag=1;lx=e.clientX;dom.setPointerCapture(e.pointerId)};
 dom.onpointermove=e=>{if(drag){vy=(e.clientX-lx)*.01;ry+=vy;lx=e.clientX}};
 dom.onpointerup=dom.onpointercancel=()=>{drag=0};
 const o={dom,run:false,looping:0,
  size(){const w=s.clientWidth,h=s.clientHeight;if(!w||!h)return;rn.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()},
  color(h){tgt.set(h)},
  decal(i){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.strokeStyle=x.fillStyle='#fff';x.lineWidth=20;x.lineJoin=x.lineCap='round';DESIGNS[i].art(x);x.font='italic 500 70px "Bodoni Moda",Georgia,serif';x.textAlign='center';x.fillText('Khatwa',256,470);dm.material.map=new THREE.CanvasTexture(c);dm.material.needsUpdate=true},
  loop(){if(o.looping)return;o.looping=1;
   const f=t=>{if(!o.run){o.looping=0;return}
    if(!drag){vy*=.95;ry+=RM?0:.006+vy}
    grp.rotation.y=ry;grp.position.y=-.1+(RM?0:Math.sin(t*.0014)*.05);
    mat.color.lerp(tgt,.08);rn.render(sc,cam);requestAnimationFrame(f)};
   requestAnimationFrame(f)}};
 o.size();new ResizeObserver(()=>o.size()).observe(s);return o}
function show3D(s){
 if(typeof THREE=='undefined'){s.innerHTML='<div class="ph">3D needs an internet connection.</div>';return}
 try{if(!T3)T3=init3D(s);else{s.append(T3.dom);T3.size()}}catch(e){s.innerHTML='<div class="ph">3D is not supported on this device.</div>';return}
 T3.color(COLORS[ci].c);T3.decal(di);T3.run=true;T3.loop()}
/* viewer */
function screen(){
 const s=$('#screen'),d=DESIGNS[di],z=$('#zoom');z.classList.remove('show');s.replaceChildren();
 if(T3)T3.run=false;
 if(mode==2){show3D(s);return}
 const src=photo(di,ci,mode),im=new Image();im.alt=d.name+(mode?' back':' front');
 im.onclick=()=>{const o=document.createElement('div');o.className='lb';o.innerHTML='<img src="'+src+'" alt="">';o.onclick=()=>o.remove();document.body.append(o)};
 im.onload=()=>{z.classList.add('show');z.onclick=im.onclick};
 im.onerror=()=>{const p=document.createElement('div');p.className='ph';p.textContent='Add photo: '+src;im.replaceWith(p)};
 im.src=src;s.append(im)}
function paint(){
 const d=DESIGNS[di],c=COLORS[ci];
 tg=hex(c.g);if(RM){cur=tg;draw(0)}
 document.documentElement.style.setProperty('--glow',c.g);
 if(T3)T3.color(c.c);
 $('#dn').textContent=d.name;$('#dd').textContent=d.desc;$('#cn').textContent=c.n;$('#cn2').textContent=c.n;
 const p=CURRENCY+' '+(d.price||'—');$('#pr').textContent=p;$('#pr2').textContent=p;
 $('#sum').textContent=`${c.n}, size ${SIZES[si]}, ${FITS[fi]} fit. Edit`;
 [['#tabs button',di],['#sw button',ci],['#sw2 button',ci],['#sz button',si],['#ft button',fi]].forEach(([q,n])=>$$(q).forEach((b,i)=>{b.classList.toggle('on',i==n);b.setAttribute('aria-pressed',i==n)}));
 $$('#modes button').forEach(b=>b.classList.toggle('on',+b.dataset.m==mode));
 $$('.fc').forEach((b,i)=>b.classList.toggle('on',i==fi));
 const m=`Hi Khatwa, I’d like to order ${d.name} in ${c.n}, size ${SIZES[si]}, ${FITS[fi]} fit.`;
 $$('.ord').forEach(a=>{a.href=IG_URL;a.dataset.msg=m})}
function build(sel,list,label,set,style){
 const box=$(sel);
 list.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label(x));
  if(style)style(b,x);else b.textContent=label(x);
  b.onclick=()=>{set(i);paint()};box.append(b)})}
/* design switch transition */
const TD=RM?1:560,EZ='cubic-bezier(.7,0,.2,1)';
const an=(el,kf,o={})=>el.animate(kf,{duration:TD,easing:EZ,fill:'both',...o}).finished;
const jump=()=>{const h=document.documentElement;h.style.scrollBehavior='auto';$('#stage').scrollIntoView();h.style.scrollBehavior=''};
async function go(n,sc){
 if(busy)return;
 if(n==di){if(sc)$('#stage').scrollIntoView({behavior:'smooth'});return}
 busy=1;
 const st=[...$$('#veil .strips i')],im=$('#veil .vc img'),sm=$('#vn'),dl=(i,b=0)=>RM?0:b+i*60;
 sm.textContent=DESIGNS[n].name;
 await Promise.all(st.map((s,i)=>an(s,[{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{delay:dl(i)})));
 await Promise.all([an(im,[{opacity:1,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:RM?1:650}),an(sm,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:RM?1:400,delay:RM?0:250})]);
 di=n;paint();screen();if(sc)jump();
 await new Promise(r=>setTimeout(r,RM?0:150));
 await Promise.all([an(im,[{opacity:1},{opacity:0}],{duration:RM?1:300}),an(sm,[{opacity:1},{opacity:0}],{duration:RM?1:300}),...st.map((s,i)=>an(s,[{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],{delay:dl(i,100)}))]);
 busy=0}
function toast(t){const e=$('#t');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),3200)}
build('#tabs',DESIGNS,x=>x.name,i=>go(i));
build('#sw',COLORS,x=>x.n,i=>{ci=i;if(mode<2)screen()},(b,x)=>{b.style.background=x.c});
build('#sw2',COLORS,x=>x.n,i=>{ci=i;if(mode<2)screen()},(b,x)=>{b.style.background=x.c});
build('#sz',SIZES,x=>x,i=>{si=i});
build('#ft',FITS,x=>x,i=>{fi=i});
$$('#modes button').forEach(b=>b.onclick=()=>{mode=+b.dataset.m;paint();screen()});
/* drawer */
const tog=o=>{document.body.classList.toggle('open',!!o);$('#open').setAttribute('aria-expanded',!!o);$('#drawer').setAttribute('aria-hidden',!o)};
$('#open').onclick=$('#sum').onclick=()=>tog(1);
$('#close').onclick=$('#scrim').onclick=()=>tog(0);
addEventListener('keydown',e=>{if(e.key=='Escape'){tog(0);$$('.lb').forEach(l=>l.remove())}});
$$('.ord').forEach(a=>a.onclick=()=>{try{navigator.clipboard?.writeText(a.dataset.msg)?.catch(()=>{})}catch(_){}toast('Order details copied. Paste them in our Instagram chat.')});
$$('.ig').forEach(a=>a.href=IG_URL);$('#cig').textContent=IG_HANDLE;
const cd=$('#cd');cd.onclick=()=>cd.classList.toggle('on');
cd.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();cd.click()}};
/* collection, fit guide, lookbook */
function zoomTo(src){const o=document.createElement('div');o.className='lb';o.innerHTML='<img src="'+src+'" alt="">';o.onclick=()=>o.remove();document.body.append(o)}
function pic(src,alt,big){const im=new Image();im.alt=alt;im.loading='lazy';im.onerror=()=>{const p=document.createElement('div');p.className='ph';p.textContent='Add photo: '+src;im.replaceWith(p)};if(big)im.onclick=()=>zoomTo(src);im.src=src;return im}
DESIGNS.forEach((d,i)=>{const a=document.createElement('article'),f=document.createElement('div'),h=document.createElement('div'),b=document.createElement('button');
 a.className='cc';f.className='cf';f.append(pic(photo(i,0,0),d.name));h.className='ci';h.innerHTML=`<h3>${d.name}</h3><p>${CURRENCY} ${d.price||'—'}</p>`;
 b.className='btn';b.textContent='View design';b.onclick=()=>go(i,1);h.append(b);a.append(f,h);$('#coll').append(a)});
FITS.forEach((f,i)=>{const b=document.createElement('button');b.className='fc';b.innerHTML=`<h3>${f}</h3><p>${FIT_INFO[i]}</p>`;b.onclick=()=>{fi=i;paint();toast(f+' fit selected')};$('#fits').append(b)});
LOOK.forEach((s,i)=>{const d=document.createElement('div');d.className='lk';d.append(pic(s,'Khatwa lookbook '+(i+1),1));$('#lookgrid').append(d)});
/* manifesto: words light up as you scroll */
const mn=$('#mani');mn.innerHTML=mn.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const mw=[...mn.children],lit=()=>{const r=mn.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.8-r.top)/(r.height+innerHeight*.3)));mw.forEach((s,i)=>s.classList.toggle('on',i<Math.round(p*mw.length)))};
addEventListener('scroll',lit,{passive:true});lit();
addEventListener('load',()=>COLORS.forEach((_,c)=>DESIGNS.forEach((_,d)=>[0,1].forEach(b=>{new Image().src=photo(d,c,b)}))));
paint();screen();