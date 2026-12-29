const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],D=document.documentElement,B=document.body;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (min-width:821px)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),st=(v,a,b)=>cl((v-a)/(b-a));
/* idioma */
function lang(l){D.lang=l;try{localStorage.tchl=l}catch(e){}$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==l));document.title=B.dataset[l]||document.title;fit()}
$$('.lang button').forEach(b=>b.onclick=()=>lang(b.dataset.v));
/* palabras que se encienden: se parten sin perder los espacios */
$$('[data-wr]').forEach(el=>$$('[data-l]',el).forEach(s=>{const q=s.textContent.trim().split(' '),z=q.length>5&&q.slice(-3).join(' ').length<27?q.length-3:q.length;s.innerHTML=q.map((w,i)=>`<span class="w">${w}</span>`+(i==q.length-1?'':i>=z?'\u00a0':' ')).join('');s.classList.add('wr')}));
/* detalles de materia: las fotos se relevan con un fundido, sin moverse */
$$('.sq').forEach((q,k)=>{const m=$$('img',q);m[0].classList.add('on');if(calm)return;let i=0,vis=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)m.forEach(x=>x.loading='eager')}).observe(q);setTimeout(()=>setInterval(()=>{const n=(i+1)%m.length;if(!vis||!m[n].complete)return;m[i].classList.remove('on');m[n].classList.add('on');i=n},3900),k*1300)});
/* videos reales: cargan y corren solo mientras se ven */
const hv=$('.hero video');
const vio=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{if(i){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'20% 0px'});
$$('video[data-src]').forEach(v=>vio.observe(v));
/* entradas */
// la foto se pide una pantalla antes y se descubre solo cuando ya cargó
const pre=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){pre.unobserve(e.target);$$('img',e.target).forEach(i=>i.loading='eager')}}),{rootMargin:'100% 0px'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const m=e.target,i=m.matches('.mk')&&$('img',m),go=()=>m.classList.add('in');io.unobserve(m);if(!i||i.complete&&i.naturalWidth)return go();i.addEventListener('load',go,{once:true});i.addEventListener('error',go,{once:true});i.loading='eager'}),{rootMargin:'0px 0px -8% 0px'});
if($('.rl'))new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$$('.rl img').forEach(i=>i.loading='eager')}},{rootMargin:'100% 0px'}).observe($('.rl'));
const ve=e=>{io.observe(e);if(e.matches('.mk'))pre.observe(e)};
$$('.rv,.mk').forEach(ve);
/* cada casa empieza en línea: el trazo se dibuja y la foto sube detrás. La textura trae tinta (R) y momento en que aparece (G) */
function traza(m){const c=$('canvas',m),foto=$('img',m),listo=()=>m.classList.add('ya'),gl=!calm&&c.getContext('webgl',{premultipliedAlpha:true,antialias:false});
 if(!gl)return listo();
 const t=new Image;t.onerror=listo;t.onload=()=>{const k=Math.min(devicePixelRatio||1,2);c.width=m.clientWidth*k;c.height=m.clientHeight*k;gl.viewport(0,0,c.width,c.height);
  const sh=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 u;uniform sampler2D s;uniform float q;void main(){vec4 t=texture2D(s,u);gl_FragColor=vec4(0,0,0,t.r*smoothstep(t.g-.02,t.g+.02,q));}'));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return listo();gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);for(const x of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,x,gl.CLAMP_TO_EDGE);for(const x of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,x,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,t);const Q=gl.getUniformLocation(p,'q');let t0=0;
  const paso=n=>{t0=t0||n;const x=Math.min((n-t0)/750,1),q=x*x*(3-2*x);gl.uniform1f(Q,-.03+q*1.06);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(x<1)requestAnimationFrame(paso);else{const s=()=>{listo();setTimeout(()=>{c.remove();const e=gl.getExtension('WEBGL_lose_context');e&&e.loseContext()},1100)};foto.complete&&foto.naturalWidth?s():foto.addEventListener('load',s,{once:true})}};requestAnimationFrame(paso)};t.src=c.dataset.li}
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lio.unobserve(e.target);traza(e.target)}}),{threshold:.3});$$('.lin').forEach(e=>lio.observe(e));
/* al entrar a una casa, su foto crece hasta ser la portada */
const pedidas=new Set;document.addEventListener('pointerover',e=>{const x=e.target.closest&&e.target.closest('a.ed,a.pj,a.nx');if(!x||pedidas.has(x.href))return;pedidas.add(x.href);fetch(x.href).then(r=>r.text()).then(h=>{const f=new DOMParser().parseFromString(h,'text/html').querySelector('.ph .bg img,.bajo .mk img');if(!f)return;const i=new Image;i.sizes=f.getAttribute('sizes');i.srcset=f.getAttribute('srcset')}).catch(()=>{})});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.ed,a.pj,a.nx');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;$$('.vtn').forEach(x=>x.classList.remove('vtn'));$$('.ph .bg,.bajo .mk').forEach(x=>x.style.viewTransitionName='none');const m=$('.cub',a)||$('.mk',a),r=m.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)m.classList.add('vtn')});
addEventListener('pageshow',e=>{if(e.persisted)setTimeout(()=>{$$('.vtn').forEach(x=>x.classList.remove('vtn'));$$('.ph .bg,.bajo .mk').forEach(x=>x.style.viewTransitionName='')},1200)});
/* relojes de las oficinas */
function tick(){$$('[data-tz]').forEach(e=>e.textContent=new Intl.DateTimeFormat('es-MX',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:e.dataset.tz}).format(new Date()))}tick();setInterval(tick,10000);
/* menú */
const mb=$('.mb');mb&&(mb.onclick=()=>{const o=B.classList.toggle('mo');mb.setAttribute('aria-expanded',o)});addEventListener('keydown',e=>{if(e.key=='Escape')B.classList.remove('mo')});
/* entrada: el plano se dibuja, se construye y queda la casa. Una vez por visita; al bajar se adelanta al final */
const hero=$('.hero');let open=1;
if(hero){let seen=0;try{seen=sessionStorage.tch}catch(e){}
 const fin=()=>{if(open)return;open=1;B.classList.remove('intro');upd()},quita=()=>{fin();hv.classList.add('fuera')};
 if(seen||calm||scrollY>40)hv.remove();
 else{open=0;B.classList.add('intro');hv.src=`vid/construye-${innerWidth<821?'v':'h'}.mp4?v=${hv.dataset.v}`;
  hv.ontimeupdate=()=>{if(hv.duration&&hv.currentTime>hv.duration-1.1)fin()};hv.onended=quita;hv.onerror=quita;hv.play().catch(quita);
  const llega=setTimeout(()=>{if(hv.readyState<2)quita()},7000);hv.onplaying=()=>{clearTimeout(llega);try{sessionStorage.tch=1}catch(e){}};
  const baja=()=>{if(scrollY>60){removeEventListener('scroll',baja);quita()}};addEventListener('scroll',baja,{passive:true})}}
/* segunda versión del encabezado: a la izquierda el plano, a la derecha la casa; cada pieza (piedra, vidrio, teja) cambia sola al pasar el eje */
const cz=$('.cz');if(cz){const c=$('canvas',cz),rg=$('input',cz),gl=c.getContext('webgl',{premultipliedAlpha:true,antialias:false}),carga=s=>new Promise((o,n)=>{const i=new Image;i.onload=()=>o(i);i.onerror=n;i.src=s});
 if(gl)Promise.all([carga(c.dataset.f),carga(c.dataset.m)]).then(([F,M])=>{
  const sh=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;uniform vec4 v;void main(){u=v.xy+vec2(a.x,1.-a.y)*v.zw;gl_Position=vec4(a*2.-1.,0,1);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 u;uniform sampler2D f,m;uniform float q,x;void main(){vec4 t=texture2D(m,u),c=texture2D(f,u);float g=step(abs(t.b-u.x),.004),w=mix(smoothstep(x-.009,x+.009,t.b),smoothstep(x-.0006,x+.0006,u.x),g),k=t.r*.92*smoothstep(t.g-.02,t.g+.02,q);gl_FragColor=mix(vec4(0,0,0,k),c,w);}'));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  [[F,gl.RGBA,1,'f'],[M,gl.RGB,0,'m']].forEach(([im,fo,pm,n],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pm);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,fo,fo,gl.UNSIGNED_BYTE,im);gl.uniform1i(gl.getUniformLocation(p,n),i)});
  const Q=gl.getUniformLocation(p,'q'),X=gl.getUniformLocation(p,'x'),Vw=gl.getUniformLocation(p,'v'),AR=F.width/F.height,su=v=>v*v*(3-2*v);
  let ox=0,an=1,q=calm?1.1:-.03,now=calm?.5:1.04,to=.5,viva=0,t0=0,intro=!calm,vis=1;
  const pinta=()=>{gl.uniform1f(Q,q);gl.uniform1f(X,ox+now*an);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);cz.style.setProperty('--x',cl(now)*100+'%')};
  /* en celular se recorta el centro de la casa en lugar de encogerla */
  const talla=()=>{const k=Math.min(devicePixelRatio||1,2),W=cz.clientWidth,H=cz.clientHeight;c.width=W*k;c.height=H*k;gl.viewport(0,0,c.width,c.height);an=Math.min(1,W/H/AR);ox=(1-an)*.5;gl.uniform4f(Vw,ox,0,an,1);pinta()};
  const paso=n=>{if(intro){t0=t0||n;const e=n-t0;q=-.03+su(cl(e/1300))*1.1;now=1.04+(to-1.04)*su(st(e,850,2100));cz.style.setProperty('--s',su(cl(e/1100)));if(e>1500)cz.classList.add('listo');if(e>=2100)intro=0}
   else now+=(to-now)*(calm?1:.11);
   pinta();if(vis&&(intro||Math.abs(to-now)>.0004))requestAnimationFrame(paso);else viva=0};
  const anda=()=>{if(!viva){viva=1;requestAnimationFrame(paso)}},pon=v=>{to=cl(v,-.03,1.03);rg.value=to*100;anda()};
  const lee=e=>{const b=cz.getBoundingClientRect();pon((e.clientX-b.left)/b.width)};
  const zona=fine?$('.cab'):cz;
  zona.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||e.buttons)lee(e)});cz.addEventListener('pointerdown',lee);
  zona.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')pon(.5)});rg.oninput=()=>pon(rg.value/100);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)anda()}).observe(cz);
  c.addEventListener('webglcontextlost',()=>{cz.classList.remove('gl');c.remove()});
  new ResizeObserver(talla).observe(cz);talla();cz.classList.add('gl');if(calm)cz.classList.add('listo');else cz.style.setProperty('--s',0);anda()}).catch(()=>{})}
/* scroll: un solo lector, todo lo demás se interpola */
/* obra: scroll lateral de verdad (trackpad, arrastre, flechas o teclado); el scroll vertical solo baja la página */
const rl=$('.rl'),tk=$('.tk');let movil=0;
const mide=()=>{if(!rl)return;movil=innerWidth<821;rl.classList.toggle('dedo',!!movil);if(movil)tk.removeAttribute('tabindex');else tk.tabIndex=0;avance()};
function avance(){if(movil)return;const m=tk.scrollWidth-tk.clientWidth,p=m>0?tk.scrollLeft/m:0,b=$('.pg',rl);$('i',b).style.transform=`translateX(${p*(b.clientWidth-60)}px)`;$('.an',rl).disabled=p<.002;$('.sg',rl).disabled=p>.998}
if(rl){const pag=d=>{const x0=parseFloat(getComputedStyle(tk).paddingLeft),X=$$('.ed',tk).map(e=>e.offsetLeft-x0),x=tk.scrollLeft,n=d>0?X.find(v=>v>x+8):X.filter(v=>v<x-8).pop();tk.scrollTo({left:n===undefined?(d>0?tk.scrollWidth:0):n,behavior:calm?'auto':'smooth'})};
 tk.addEventListener('scroll',avance,{passive:true});$('.an',rl).onclick=()=>pag(-1);$('.sg',rl).onclick=()=>pag(1);
 tk.addEventListener('keydown',e=>{if(!movil&&(e.key=='ArrowRight'||e.key=='ArrowLeft')){e.preventDefault();pag(e.key=='ArrowRight'?1:-1)}});
 let ini=null,mov=0,vel=0,ux=0,raf=0;
 tk.addEventListener('dragstart',e=>e.preventDefault());
 tk.addEventListener('pointerdown',e=>{if(movil||e.pointerType!='mouse'||e.button)return;cancelAnimationFrame(raf);ini=[e.clientX,tk.scrollLeft];mov=vel=0;ux=e.clientX});
 addEventListener('pointermove',e=>{if(!ini)return;const d=e.clientX-ini[0];if(Math.abs(d)>5){mov=1;tk.classList.add('ag')}if(mov){tk.scrollLeft=ini[1]-d;vel=vel*.6+(ux-e.clientX)*.4;ux=e.clientX}});
 const fin=()=>{if(!ini)return;ini=null;tk.classList.remove('ag');if(calm||!mov)return;vel=Math.max(-22,Math.min(22,vel));const f=()=>{if(Math.abs(vel)<.4)return;tk.scrollLeft+=vel;vel*=.94;raf=requestAnimationFrame(f)};f()};
 addEventListener('pointerup',fin);addEventListener('pointercancel',fin);tk.addEventListener('wheel',()=>cancelAnimationFrame(raf),{passive:true});
 tk.addEventListener('click',e=>{if(mov){e.preventDefault();e.stopPropagation();mov=0}},true)}
mide();
const hvl=$('.hv'),hhl=$('.hh'),mt=$('.mt'),pz=$('.pz'),co=$('.pz .co'),ets=$$('.et li'),trz=$$('.dw path').map(e=>{e.a=+e.dataset.a;e.b=+e.dataset.b;return e});
const par=$$('[data-p]'),bgs=$$('.bd>.bg'),wrs=$$('[data-wr]:not(.step)'),hd=$('.hd'),dark=$$('[data-dark]');let last=scrollY,cur=scrollY;
const words=(el,k)=>{const w=$$(`[data-l=${D.lang}] .w`,el);w.forEach((x,i)=>x.classList.toggle('on',i<k*w.length))};
function upd(){const y=cur,vh=innerHeight;
 if(hero){const p=st(y,0,hero.offsetHeight-vh),S=hero.style;S.setProperty('--k',st(p,.16,.4)*.42);
  const a=$('.step',hero);if(open)a.style.opacity=1-st(p,.5,1)}
 if(hvl){const m=vh*.74,a=hvl.parentNode.getBoundingClientRect(),b=rl.getBoundingClientRect().top;hvl.style.setProperty('--k',st(m-a.top,0,a.height));hhl.style.setProperty('--k1',st(m-b,0,84));hhl.style.setProperty('--k2',st(m-b,84,vh*.62))}
 if(mt){const p=st(y,mt.offsetTop,mt.offsetTop+mt.offsetHeight-vh),S=mt.style;S.setProperty('--p',p);S.setProperty('--d',st(p,.1,.72));S.setProperty('--n',st(p,.74,1));const m=440+p*750;$('.sun b').textContent=String(m/60|0).padStart(2,'0')+':'+String(m%60|0).padStart(2,'0')}
 if(pz){const p=calm?1:st(y,pz.offsetTop-vh*.35,pz.offsetTop+pz.offsetHeight-vh*1.15);if(p!=pz.last){pz.last=p;trz.forEach(e=>{const k=st(p,e.a,e.b);if(k!=e.k){e.k=k;e.style.strokeDashoffset=1-k;e.style.opacity=k?1:0}});const c=st(p,.78,.95);co.style.clipPath=`inset(${(1-c)*100}% 0 0 0)`;const n=p<.17?0:p<.5?1:p<.78?2:3;ets.forEach((e,i)=>e.classList.toggle('on',i==n))}}
 if(!calm){if(fine)par.forEach(e=>{const r=e.parentNode.getBoundingClientRect(),q=e.getBoundingClientRect();if(q.bottom>-300&&q.top<vh+300){const c=e.offsetTop+e.offsetHeight/2+r.top;e.style.transform=`translate3d(0,${((c-vh/2)*e.dataset.p).toFixed(1)}px,0)`}});
  bgs.forEach(e=>{const r=e.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<vh)e.style.transform=`translate3d(0,${(-r.top*.09).toFixed(1)}px,0)`})}
 wrs.forEach(e=>{const r=e.getBoundingClientRect();words(e,st(vh*.86-r.top,0,vh*.42+r.height*.5))});
 hd.classList.toggle('wt',dark.some(e=>{const r=e.getBoundingClientRect();return r.top<36&&r.bottom>36})&&!B.classList.contains('intro'))}
function loop(){const t=scrollY;if(Math.abs(t-cur)>.3){cur=calm?t:cur+(t-cur)*.16;upd()}else if(cur!=t){cur=t;upd()}requestAnimationFrame(loop)}
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('up',y>last&&y>innerHeight*.9&&!B.classList.contains('mo'));last=y},{passive:true});
addEventListener('resize',()=>{fit();mide();upd()});
/* arrastrar: trazo/casa y día/noche */
$$('.dg').forEach(d=>{const r=$('input',d);let to=50,now=50,live=0,used=0;const set=v=>{to=cl(v,0,100);if(!live){live=1;requestAnimationFrame(run)}};
 const run=()=>{now+=(to-now)*(calm?1:.14);d.style.setProperty('--x',now+'%');r.value=now;if(Math.abs(to-now)>.05)requestAnimationFrame(run);else live=0};
 const mv=e=>{used=1;const b=d.getBoundingClientRect();set((e.clientX-b.left)/b.width*100)};
 d.onpointerdown=e=>{d.setPointerCapture(e.pointerId);mv(e)};d.onpointermove=e=>{if(e.buttons||(fine&&e.pointerType=='mouse'))mv(e)};r.oninput=()=>{used=1;set(+r.value)};
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();if(!calm){now=100;d.style.setProperty('--x','100%');setTimeout(()=>used||set(46),350)}}},{threshold:.45}).observe(d)});
/* servicios: la foto acompaña al renglón */
$$('.sv li').forEach((l,i,a)=>{l.onmouseenter=()=>{a.forEach(x=>x.classList.toggle('on',x==l));$$('.si img').forEach((m,k)=>m.classList.toggle('on',k==i))}});
/* galerías largas: se abren completas al pedirlo */
$$('[data-mas]').forEach(b=>b.onclick=()=>{const w=b.closest('.gw');w.classList.add('todo');b.parentNode.remove();$$('.ex .mk',w).forEach(ve);upd()});
/* índice con imagen que acompaña al cursor */
const fl=$('.fl'),cu=$('.cur');if(fine&&fl){let x=0,y=0,X=0,Y=0,go=0;const f=()=>{X+=(x-X)*.13;Y+=(y-Y)*.13;if(fl)fl.style.transform=`translate3d(${X+34}px,${cl(Y-fl.offsetHeight/2,80,innerHeight-fl.offsetHeight-20)}px,0)`;if(cu)cu.style.transform=`translate3d(${X}px,${Y}px,0)`;if(Math.abs(x-X)+Math.abs(y-Y)>.4)requestAnimationFrame(f);else go=0};
 addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;if(!go){go=1;requestAnimationFrame(f)}},{passive:true});
 $$('.ix').forEach(ix=>{ix.onmouseleave=()=>{fl.classList.remove('on');ix.classList.remove('hv')};$$('a',ix).forEach(a=>a.onmouseenter=()=>{ix.classList.add('hv');let m=$(`img[data-i="${a.dataset.i}"]`,fl);if(!m){m=new Image;m.dataset.i=a.dataset.i;m.src=a.dataset.i;m.alt='';fl.append(m);m.offsetWidth}$$('img',fl).forEach(q=>q.classList.toggle('on',q==m));fl.classList.add('on')})});}
/* portafolio: filtros y vista */
const gr=$('.gr'),il=$('#il');if(gr){let z=new URLSearchParams(location.search).get('z')||'all';const ap=()=>{$$('[data-z]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z==z));let n=0;$$('.pj',gr).forEach(p=>{p.hidden=z!='all'&&p.dataset.zone!=z;n+=!p.hidden});$$('a',il).forEach(p=>p.hidden=z!='all'&&p.dataset.zone!=z);gr.classList.toggle('fd',z!='all');$('#cnt').textContent=n;upd()};
 const tr=f=>document.startViewTransition&&!calm?document.startViewTransition(f):f();
 $$('[data-z]').forEach(b=>b.onclick=()=>{z=b.dataset.z;tr(ap)});$$('[data-vw]').forEach(b=>b.onclick=()=>tr(()=>{$$('[data-vw]').forEach(x=>x.setAttribute('aria-pressed',x==b));gr.hidden=b.dataset.vw!='g';il.hidden=!gr.hidden}));setTimeout(ap)}
/* pestañas de galería */
$$('[data-gt]').forEach(b=>b.onclick=()=>{$$('[data-gt]').forEach(x=>x.setAttribute('aria-selected',x==b));$$('.gw').forEach(g=>g.hidden=g.id!=b.dataset.gt);$$('.gw:not([hidden]) .mk').forEach(ve)});
/* visor */
const lx=$('.lx');if(lx){let L=[],i=0;const im=$('img',lx),sh=k=>{i=(k+L.length)%L.length;im.src=L[i].dataset.f;im.alt=$('img',L[i]).alt;$('.c',lx).textContent=`${i+1} / ${L.length}`;$$('.k [data-l]',lx).forEach(s=>s.textContent=L[i].dataset[s.dataset.l]);[1,-1].forEach(o=>{new Image().src=L[(i+o+L.length)%L.length].dataset.f})};
 $$('.ga button').forEach(b=>b.onclick=()=>{L=$$('.gw:not([hidden]) .ga button');sh(L.indexOf(b));lx.showModal()});$('.x',lx).onclick=()=>lx.close();$('.pv',lx).onclick=()=>sh(i-1);$('.nt',lx).onclick=()=>sh(i+1);im.onclick=()=>sh(i+1);
 lx.addEventListener('keydown',e=>{if(e.key=='ArrowRight')sh(i+1);if(e.key=='ArrowLeft')sh(i-1)});let sx;lx.ontouchstart=e=>sx=e.touches[0].clientX;lx.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)sh(i+(d<0?1:-1))}}
/* contacto: abre el correo del visitante con el mensaje listo */
$$('form.fm').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),en=D.lang=='en';location.href='mailto:hello@trevinochabrand.com?subject='+encodeURIComponent(d.get('subject'))+'&body='+encodeURIComponent(`${d.get('message')}\n\n${d.get('first')} ${d.get('last')}\n${d.get('email')}`+(d.get('news')?(en?'\n\nSign up for news and updates: yes':'\n\nQuiero recibir noticias y novedades: sí'):''))});
/* último renglón nunca con una sola palabra */
function fit(){}
$$('p [data-l],h1 [data-l],h2 [data-l],p[data-l]').forEach(s=>{if(s.children.length)return;const w=s.textContent.trim().split(' ');if(w.length>7){const t=w.splice(-3).join('\u00a0').replace(/-/g,'\u2011');s.textContent=w.join(' ')+' '+t}});
let l='es';try{l=localStorage.tchl||'es'}catch(e){}lang(new URLSearchParams(location.search).get('l')||l);upd();loop();
