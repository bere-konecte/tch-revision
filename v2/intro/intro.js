/* Las Montañas se construye sola. Todo está en coordenadas del render (2500×1406) y se dibuja en vivo: nítido en cualquier pantalla */
(()=>{const B=document.body,s=document.querySelector('.i3'),v=s.querySelector('.i3v'),ch=s.querySelector('.ch'),cv=s.querySelector('canvas'),x=cv.getContext('2d',{alpha:false}),fr=[...s.querySelectorAll('.i3f p')],C=CASA,FIN=10.6,ABRE=8.8;
const PAPEL='#EEEDEB',NEGRO='#161616',MURO='#FAF9F7',LADO='#D5D2CC',GRIS='#DEDCD8';
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const u=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),e=(t,a,b)=>{const k=u(t,a,b);return k*k*k*(k*(k*6-15)+10)},sal=(t,a,b)=>{let k=1-Math.pow(1-u(t,a,b),2);return k*k*(3-2*k)},on=(t,a,b)=>.5-Math.cos(Math.PI*u(t,a,b))/2,mz=(a,b,k)=>a+(b-a)*k;
/* imágenes */
const mov=innerWidth<=700,IM={};/* cada foto es una capa propia: la tarjeta gráfica la mueve y la funde sin repintar */
const pide=(n,f,x0,w)=>{const i=new Image,q=IM[n]={i,ok:false,x0,w};i.alt='';i.decoding='async';i.className='i3l';i.src=B.dataset.m+f+'.webp?v='+B.dataset.v;v.insertBefore(i,v.querySelector('.i3n8c')||v.querySelector('.i3f'));const ya=()=>{q.ok=true};(i.decode?i.decode():new Promise((a,b)=>{i.onload=a;i.onerror=b})).then(ya,ya)};
let fin=false,W,H,D,F,Q0;
const largo=p=>{let l=0;p.l=[0];for(let i=1;i<p.length;i++)p.l.push(l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return l};
const SI=[[-700,470],[-260,452],...C.sierra,[2760,372],[3200,430]];SI.t=largo(SI);
/* la pendiente, en curva suave */
{const P=C.pendiente,o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let j=0;j<12;j++){const t=j/12,f=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);C.pendiente=o}
C.pendiente.t=largo(C.pendiente);
/* v3: hasta dónde baja cada texto y qué tan alto llega la sierra justo debajo de él */
const libra=(k,cx)=>{const g=Math.max(18,k*34),y=n=>{let q=0;while(n&&n!==ch.offsetParent){q+=n.offsetTop;n=n.offsetParent}return q};let r=-1e9;
 ch.querySelectorAll('h1,.cs2 p,.sv3,.svb3>a').forEach(n=>{if(!n.offsetHeight)return;const R=document.createRange();R.selectNodeContents(n);const c=n.matches('.sv3,a')?n.getBoundingClientRect():R.getBoundingClientRect(),a=(c.left-W/2)/k+cx-30,b=(c.right-W/2)/k+cx+30;let m=1e9;
  for(let i=1;i<SI.length;i++){const[p,q]=[SI[i-1],SI[i]];if(q[0]<a||p[0]>b)continue;const f=X=>p[1]+(q[1]-p[1])*Math.min(1,Math.max(0,(X-p[0])/((q[0]-p[0])||1)));m=Math.min(m,f(a),f(b))}
  r=Math.max(r,y(n)+n.offsetHeight+g-Math.max(m,NIEB)*k)});return r};
let VH=0;/* v3: la casa manda. CERCA = cuánto se acerca la cámara si hay lugar; NIEB = altura de la foto donde la neblina ya borró la montaña (la máscara está en inicio.css); PISO = lo que se ve debajo de la casa */
const CERCA=1.5,NIEB=446,PISO=1110;
function mide(){VH=document.documentElement.clientHeight;if(DI)s.style.removeProperty('--ih');W=v.clientWidth;H=v.clientHeight;
 const y0=ch.offsetTop+ch.offsetHeight+Math.max(14,H*.025);
 let k=Math.max(W/2500,(H-y0)/1121);if(mov&&s.dataset.directo!==undefined)k=Math.max(k,W/1236);let ty=Math.max(H-1406*k,Math.min(y0-285*k,H-1075*k)),m=W/k/2;const DM=mov&&s.dataset.directo!==undefined;
 let cx=DM?Math.max(560+m,Math.min(1800-m,1190)):Math.max(m,Math.min(2500-m,mov?1190:1250));
 /* si no caben texto y casa, la portada crece: el texto nunca queda sobre la montaña */
 if(DI&&!mov&&CERCA>1){const k0=k;for(let z=CERCA;z>1;z-=.02){const q=k0*z,n=W/q/2,x0=Math.max(n,Math.min(2500-n,1400)),y1=libra(q,x0);if(y1+PISO*q<=H||z<=1.02){k=q;cx=x0;ty=Math.max(H-1406*q,y1);break}}}
 if(DI){ty=Math.max(ty,libra(k,cx));const h=Math.ceil(ty+1062*k);if(h>H){s.style.setProperty('--ih',h+'px');H=v.clientHeight}ty=Math.max(ty,H-1406*k)}
 F={k,cx,ty};D=Math.min(devicePixelRatio||1,2.5,Math.sqrt(6.5e6/(W*H)));cv.width=W*D;cv.height=H*D;
 for(const n in IM)IM[n].i.style.width=IM[n].w*k+'px';
 Q0=W<700?.58:W<1100?.42:.32;
 const tz=s.querySelector('.i3n8');if(tz)tz.style.cssText+=`;left:${W/2-F.cx*k}px;top:${ty}px;width:${2500*k}px;height:${1406*k}px`}
/* un solo gesto: la hoja se abre hasta ser la pantalla y la cámara termina de asentarse sin detenerse */
const hoja=t=>mz(Q0,1,e(t,2.2,4.5));
function cam(t){const q=hoja(t),z=mz(1.15,1,on(t,2.6,10.2)),k=F.k*z,ty=F.ty+960*(F.k-k),h=(q-Q0)/(1-Q0);return{k:k*q,tx:(W/2-F.cx*k)*q+W*(1-q)/2,ty:ty*q+H*mz(.46,.5,h)-H*q/2,q,h}}
let c;const X=a=>a*c.k+c.tx,Y=a=>a*c.k+c.ty;
const ruta=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])))};
const linea=(p,k,a=1,g=1)=>{if(k<=0||a<=0)return;const L=p.t*k;x.globalAlpha=a;x.lineWidth=g;x.beginPath();for(let i=0;i<p.length;i++){if(p.l[i]<=L)i?x.lineTo(X(p[i][0]),Y(p[i][1])):x.moveTo(X(p[i][0]),Y(p[i][1]));else{const f=(L-p.l[i-1])/(p.l[i]-p.l[i-1]);x.lineTo(X(mz(p[i-1][0],p[i][0],f)),Y(mz(p[i-1][1],p[i][1],f)));break}}x.stroke();x.globalAlpha=1};
const poli=(p,f,b)=>{ruta(p);x.closePath();if(f){x.fillStyle=f;x.fill()}if(b)x.stroke()};
const caja=p=>{let a=1e9,b=1e9,d=-1e9,g=-1e9;p.forEach(([m,n])=>{a=Math.min(a,m);d=Math.max(d,m);b=Math.min(b,n);g=Math.max(g,n)});return[a,b,d,g]};
/* deja ver una pieza desde un lado: 'a' arriba→abajo, 's' de la base hacia arriba, 'i' de izquierda a derecha */
const desde=(ps,k,lado,f)=>{if(k<=0)return;if(k>=1)return f();const[a,b,d,g]=caja(ps),o=4;x.save();x.beginPath();const l=X(a)-o,r=X(d)+o,t=Y(b)-o,z=Y(g)+o;
 lado=='s'?x.rect(l,z-(z-t)*k,r-l,(z-t)*k):lado=='a'?x.rect(l,t,r-l,(z-t)*k):x.rect(l,t,(r-l)*k,z-t);x.clip();f();x.restore()};
const foto=(n,a)=>{const q=IM[n];if(!q)return;const z=c.k/F.k,o=Math.max(a,.001).toFixed(4);q.i.style.transform=`translate3d(${X(q.x0)}px,${Y(0)}px,0) scale(${z})`;if(q.o!=o){q.o=o;q.i.style.opacity=o}};
const mezcla=k=>`rgb(${[250,249,247].map((a,i)=>Math.round(mz(a,[238,237,235][i],k)))})`;
function pinta(t){c=cam(t);x.setTransform(D,0,0,D,0,0);x.imageSmoothingQuality='high';x.fillStyle=PAPEL;x.fillRect(0,0,W,H);
 const cerca=c.q<1;x.save();if(cerca){const w=W*c.q,h=H*c.q,l=(W-w)/2,o=H*mz(.46,.5,c.h)-h/2;x.globalAlpha=on(t,.1,.9);x.fillStyle=mezcla(c.h);x.fillRect(l,o,w,h);x.globalAlpha=1;x.beginPath();x.rect(l,o,w,h);x.clip()}
 x.strokeStyle='#000';x.lineJoin='round';
 const pa=on(t,7.6,10);if(DI)cv.style.opacity=pa>0?1-on(t,7.6,8.7):'';
 if(pa<1){
 /* 1. el terreno */
 linea(SI,on(t,.5,2.7));linea(C.pendiente,on(t,1.1,3.2));
 x.lineWidth=.7;x.strokeStyle='rgba(0,0,0,.62)';
 /* 3. concreto y muros */
 const cn=[[4.2,5.8],[4,5.6],[4.2,5.8],[5,6.6],[5.6,6.8]];C.concreto.forEach((p,i)=>desde(p,sal(t,...cn[i]),i==0||i==3?'i':'a',()=>poli(p,GRIS,1)));
 desde(C.cochera,sal(t,4.4,5.9),'a',()=>poli(C.cochera,LADO,1));{const k=on(t,7,8.4);if(k>0){x.globalAlpha=k;poli(C.cochera,NEGRO);x.globalAlpha=1}}
 desde(C.alberca,sal(t,5.2,6.8),'i',()=>poli(C.alberca,'#E6EBEC',1));
 /* 4. ventanas */
 C.vidrio.forEach(([p,m],i)=>{const a=5.4+i*.05,k=sal(t,a,a+1.3);desde(p,k,'i',()=>{poli(p,'rgba(20,24,26,.09)',1);const[,b,,g]=caja(p);x.beginPath();m.forEach(q=>{let y=b;if(p.length>4||p[0][1]!=p[1][1])for(let j=1;j<p.length;j++){const A=p[j-1],Q=p[j];if(A[0]<=q&&Q[0]>=q&&Q[0]>A[0])y=mz(A[1],Q[1],(q-A[0])/(Q[0]-A[0]))}x.moveTo(X(q),Y(y));x.lineTo(X(q),Y(g))});x.stroke()})});
 {const k=sal(t,5.3,6.9);desde(C.celosia,k,'i',()=>{poli(C.celosia,GRIS,1);x.globalAlpha=.35;x.beginPath();for(let q=492;q<907;q+=8){x.moveTo(X(q),Y(973));x.lineTo(X(q),Y(996))}x.stroke();x.globalAlpha=1})}
 C.losas.forEach((p,i)=>desde(p,sal(t,4.4+i*.1,6+i*.1),'i',()=>poli(p,NEGRO)));desde(C.viga,sal(t,4.6,6.4),'i',()=>poli(C.viga,NEGRO));
 /* los techos se posan */
 C.teja.forEach((p,i)=>{const k=sal(t,5.2+i*.2,6.9+i*.2);if(k>0){x.save();x.globalAlpha=on(t,5.2+i*.2,6+i*.2);x.translate(0,(k-1)*26);poli(p,GRIS,1);poli(C.alero[i],NEGRO);x.restore()}});
 [2,3].forEach(i=>desde(C.alero[i],sal(t,5.5,6.9),'i',()=>poli(C.alero[i],NEGRO)));
 C.muros.forEach((m,i)=>{const a=3.9+i*.1,k=sal(t,a,a+1.6),q=m.l?m.f.concat(m.l):m.f;desde(q,k,'s',()=>{if(m.l)poli(m.l,LADO,1);poli(m.f,MURO,1)})});
 /* 2. una línea que toma cuerpo */
 {const k=on(t,2.8,4.5),g=on(t,3.9,5);if(k>0){const[a,b,d]=caja(C.losa),r=mz(a,d,k);x.fillStyle=NEGRO;x.beginPath();x.moveTo(X(a),Y(b));x.lineTo(X(r),Y(b));x.lineTo(X(r),Math.max(Y(b)+1.4,Y(mz(b,1031.5,g))));x.lineTo(X(a),Math.max(Y(b)+1.4,Y(mz(b,1034,g))));x.fill()}}
 /* 5. la materia */
 }
 /* 6. el lugar */
 x.restore();foto('previa',t>=FIN?1:0);foto('piedra',on(t,6.4,7.8));foto('casa',on(t,7,8.5));foto('p',pa)}
const FR=[[.5,2.3]];
let t=0,ant=0,raf=0,t00=0;
function paso(n){const d=Math.min(.05,(n-ant)/1000||0);ant=n;const listas=IM.piedra.ok&&IM.casa.ok&&IM.p.ok,falta=(t<=.05&&!listas&&n-t00<1500)||(t>6.2&&!(IM.piedra.ok&&IM.casa.ok))||(t>7.5&&!IM.p.ok);if(!falta)t+=d;pinta(Math.min(t,FIN));
 fr.forEach((p,i)=>p.classList.toggle('on',t>FR[i][0]&&t<FR[i][1]));if(t>ABRE&&B.classList.contains('i3on'))abre();if(t<FIN)raf=requestAnimationFrame(paso);else fin=true}
/* la foto de la tarde se pide cuando el intro ya terminó */
const tarde=()=>{const i=s.querySelector('.i3n8');if(i&&i.dataset.src){i.src=i.dataset.src;delete i.dataset.src}};
function abre(){setTimeout(tarde,fin?0:FIN*1000-ABRE*1000+200);B.classList.remove('i3on');try{sessionStorage.i3=1}catch(_){}}
function salta(){if(!B.classList.contains('i3on'))return;cancelAnimationFrame(raf);fr.forEach(p=>p.classList.remove('on'));v.classList.add('va');setTimeout(()=>{t=FIN;fin=true;pinta(FIN);v.classList.remove('va');abre()},420)}
function corre(){fin=false;t=0;t00=ant=performance.now();B.classList.add('i3on');cancelAnimationFrame(raf);raf=requestAnimationFrame(paso)}
/* v3: una versión ligera de la foto aparece al instante mientras llega la grande */
const DI=s.dataset.directo!==undefined;if(DI)pide('previa','previa',0,2500);pide('piedra','piedra',0,2500);pide('casa','casa',0,2500);mov?pide('p','paisaje-m',560,1240):pide('p','paisaje',0,2500);
mide();addEventListener('resize',()=>{const a=W,b=H;if(v.clientWidth==a&&v.clientHeight==b&&(!DI||document.documentElement.clientHeight==VH))return;mide();pinta(Math.min(t,FIN))});document.fonts&&document.fonts.ready.then(()=>{mide();if(fin)pinta(FIN)});
s.querySelector('.i3s').onclick=salta;s.querySelector('.i3r').onclick=()=>{scrollTo(0,0);corre()};addEventListener('keydown',k=>{if(k.key=='Escape')salta()});
let visto=false;try{visto=sessionStorage.i3&&(performance.getEntriesByType('navigation')[0]||{}).type!='reload'}catch(_){}
if(quieto||visto||location.hash||(DI&&s.dataset.directo!='auto')){t=FIN;fin=true;pinta(FIN);abre()}else{scrollTo(0,0);corre()}
/* al bajar: la casa se queda, el título se va, cae la tarde y los textos pasan encima */
const no=s.querySelector('.i3n8c'),hd=document.querySelector('.hd'),pies=s.querySelectorAll('.i3c,.i3r');let pend=0;
const baja=()=>{pend=0;const y=scrollY,b=ch.offsetTop+ch.offsetHeight;if(y>s.offsetHeight)return;const ex=DI?Math.max(0,H-VH):0,k=on(y,ex+b*.45,ex+b*.45+H*.5);no.style.opacity=k;no.style.visibility=k?'visible':'hidden';if(B.classList.contains('i3on'))return;ch.style.opacity=y>4?1-u(y,b*.2,b*.75):'';
 /* el texto se desvanece justo antes de tocar el menú */
 if(DI){const c=y+hd.offsetHeight*.86-ch.offsetTop,g=y>1&&c>-16?`linear-gradient(transparent ${c}px,#000 ${c+16}px)`:'';ch.style.webkitMaskImage=g;ch.style.maskImage=g}pies.forEach(p=>{p.style.opacity=y>4?1-(DI?u(y,ex+H*.02,ex+H*.18):u(y,H*.1,H*.4)):'';p.style.pointerEvents=y>ex+H*.3?'none':''})};
if(no){addEventListener('scroll',()=>{pend=pend||requestAnimationFrame(baja)},{passive:true});baja()}
window.I3={ver:q=>{cancelAnimationFrame(raf);t=q;pinta(q);fr.forEach((p,i)=>p.classList.toggle('on',q>FR[i][0]&&q<FR[i][1]));B.classList.toggle('i3on',q<=ABRE)}};
})();
