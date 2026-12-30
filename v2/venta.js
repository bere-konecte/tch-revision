/* segunda versión: piezas de venta. Corre después de app.js y usa sus atajos $ y $$ */
/* el jardín: la planta se dibuja al llegar y al cambiar de posición */
$$('.jd').forEach(j=>{new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();j.classList.add('ve')}},{threshold:.3}).observe($('svg',j));
 $$('[data-j]',j).forEach(b=>b.onclick=()=>{j.dataset.e=b.dataset.j;$$('[data-j]',j).forEach(x=>x.setAttribute('aria-pressed',x==b))})});
/* comparación: la prioridad cambia la recomendación */
$$('.cmp').forEach(c=>$$('button[data-c]',c).forEach(b=>b.onclick=()=>{$$('button[data-c]',c).forEach(x=>x.setAttribute('aria-pressed',x==b));$$('tbody tr',c).forEach((r,i)=>r.classList.toggle('on',i==b.dataset.r));$$('.cr p',c).forEach(p=>p.hidden=p.dataset.c!=b.dataset.c)}));
/* formulario: llega con el servicio elegido y prepara el correo */
const fv=$('.fv');if(fv){const r=new URLSearchParams(location.search).get('r');if(r&&$(`option[value="${CSS.escape(r)}"]`,fv.tipo))fv.tipo.value=r;
 const idi=()=>$$('option',fv).forEach(o=>o.textContent=o.dataset[D.lang]);idi();

 const loc=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname),url=fv.dataset.envio||(loc?fv.dataset.prueba:''),L=(a,b)=>D.lang=='en'?b:a,bt=$('button',fv),av=$('.av',fv),v=n=>fv.elements[n].value.trim();
 const correo=()=>{const o=fv.tipo.selectedOptions[0].textContent;return'mailto:hello@trevinochabrand.com?subject='+encodeURIComponent(`${o}, ${v('ciudad')}`)+'&body='+encodeURIComponent([[L('Necesito','I need'),o],[L('Ciudad','City'),v('ciudad')],[L('Decisión y fecha','Decision and date'),v('decision')],[L('Nombre','Name'),v('nombre')],[L('Contacto','Contact'),v('correo')]].filter(x=>x[1]).map(x=>x.join(': ')).join('\n'))};
 const txt=L('Enviar mi mensaje','Send my message');if(url){bt.textContent=txt;$('.nxt',fv).textContent=L('Usamos tus datos solo para responderte.','We only use your details to reply to you.')}
 const falta=n=>{const x=v(n);if(!x)return{nombre:L('Escribe tu nombre.','Please enter your name.'),correo:L('Escribe tu correo o tu WhatsApp.','Please enter your email or phone.'),ciudad:L('Dinos en qué ciudad está.','Tell us which city it is in.')}[n];
  if(n=='correo'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x)&&!(/^[+\d\s().-]+$/.test(x)&&x.replace(/\D/g,'').length>=10))return L('Revisa el correo, o escribe el número completo.','Check the email, or enter the full phone number.');return''};
 const marca=n=>{const m=falta(n),c=fv.elements[n],q=c.parentNode.querySelector('.er');q.textContent=m;q.hidden=!m;c.setAttribute('aria-invalid',!!m);return!m};
 const cs=['nombre','correo','ciudad'];cs.forEach(n=>fv.elements[n].addEventListener('input',()=>{if(fv.elements[n].getAttribute('aria-invalid')=='true')marca(n)}));
 fv.onsubmit=async e=>{e.preventDefault();const mal=cs.filter(n=>!marca(n));if(mal.length)return fv.elements[mal[0]].focus();
  if(!url){location.href=correo();return}
  if(bt.disabled)return;av.hidden=true;bt.disabled=true;bt.textContent=L('Enviando…','Sending…');const k=new AbortController,tm=setTimeout(()=>k.abort(),12000);
  try{const r=await fetch(url,{method:'POST',signal:k.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({nombre:v('nombre'),contacto:v('correo'),ciudad:v('ciudad'),necesita:fv.tipo.selectedOptions[0].textContent,decision:v('decision'),idioma:D.lang,pagina:location.pathname,sitio:v('sitio')})});if(!r.ok)throw 0;
   const g=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');g.className='gx fm';g.tabIndex=-1;g.setAttribute('role','status');h.textContent=L('Recibimos tu mensaje, ','We received your message, ')+v('nombre').split(' ')[0]+'.';p.textContent=L('Te respondemos a ','We will reply to ')+v('correo')+'.';g.append(h,p);fv.replaceWith(g);g.focus({preventScroll:true});const b=g.getBoundingClientRect();if(b.top<80||b.bottom>innerHeight)g.scrollIntoView({block:'center'})
  }catch(_){av.textContent=L('No pudimos enviarlo. Lo que escribiste sigue aquí: inténtalo otra vez o ','We couldn’t send it. What you wrote is still here: try again or ');const a=document.createElement('a');a.className='lk';a.href=correo();a.textContent=L('mándalo por correo','send it by email');av.append(a,'.');av.hidden=false;bt.disabled=false;bt.textContent=txt}
  clearTimeout(tm)}}
/* WhatsApp: con número real abre la conversación con el mensaje empezado; en prueba solo muestra el texto */
$$('.wa a').forEach(a=>{const en=D.lang=='en',m=()=>{const o=fv&&fv.isConnected?fv.tipo.selectedOptions[0].textContent.toLowerCase():'';return en?'Hi, I would like to talk about a project'+(o?': '+o:'')+'.':'Hola, quiero platicar de un proyecto'+(o?': '+o:'')+'.'};
 if('prueba' in a.dataset){if(!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return;a.parentNode.hidden=false;a.onclick=e=>{e.preventDefault();let n=a.parentNode.querySelector('small');if(!n){n=document.createElement('small');a.after(n)}n.textContent='Prueba, falta el número. Se abriría con: “'+m()+'”'}}
 else{const b=a.href;a.target='_blank';a.addEventListener('click',()=>{a.href=b+'?text='+encodeURIComponent(m())})}});
/* último renglón: mínimo tres palabras */
$$('p>[data-l],li>[data-l],dd>[data-l],summary>[data-l],h3>[data-l],.jx [data-l]').forEach(s=>{if(s.children.length)return;const w=s.textContent.trim().split(' ');if(w.length>3&&!/\u00a0\S+\u00a0\S+$/.test(s.textContent)){const q=w.splice(-3).join('\u00a0');s.textContent=w.join(' ')+' '+q}});
/* por dónde empezar: la foto acompaña a la opción */
$$('.en4 li').forEach((l,i,a)=>['mouseenter','focusin'].forEach(n=>l.addEventListener(n,()=>a.forEach(x=>x.classList.toggle('on',x==l)))));
// servicios: cambia solo cada 3 s mientras se ve; se detiene con el cursor o el teclado encima
{const u=document.querySelector('.svb ul');if(u&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const L=[...u.children];let v=0,h=0,f=0,t;
const go=()=>{clearInterval(t);if(v&&!h&&!f&&!document.hidden&&innerWidth>820)t=setInterval(()=>{const i=L.findIndex(x=>x.classList.contains('on')),n=(i+1)%L.length;L.forEach((x,j)=>x.classList.toggle('on',j==n))},3000)};
L.forEach(l=>{l.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'){h=1;go()}});l.addEventListener('pointerleave',()=>{h=0;go()})});
u.addEventListener('focusin',e=>{f=e.target.matches(':focus-visible');go()});u.addEventListener('focusout',()=>{f=0;go()});
new IntersectionObserver(e=>{v=e[0].isIntersecting;if(v)u.querySelectorAll('img').forEach(m=>m.loading='eager');go()},{threshold:.35}).observe(u);
document.addEventListener('visibilitychange',go);addEventListener('resize',go)}}
/* plano de Residencia PA: se dibuja solo una vez al llegar; los botones comparan plano y casa */
$$('.pz2').forEach(z=>{const L=$$('.dw path',z),B2=$$('.pzb button',z),im=$$('.co img',z),T=3700;let id=0,ts=[],ya=0;
 const li=p=>L.forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b,q=Math.min(1,Math.max(0,(p*(mx+.16)-a)/(b-a+.16))),k=q*q*(3-2*q);e.style.strokeDashoffset=1-k;e.style.opacity=k?1:0}),mx=Math.max(...L.map(e=>+e.dataset.b));
 const ve=v=>{z.classList.add('v1');z.classList.toggle('v2',!!v);B2.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))};
 const fin=()=>{ya=1;cancelAnimationFrame(id);ts.forEach(clearTimeout);li(1)};
 B2.forEach(b=>b.onclick=()=>{fin();ve(+b.dataset.v)});
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window)){fin();ve(1);return}
 li(0);B2.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==0));
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();im.forEach(i=>i.loading='eager')}},{rootMargin:'100% 0px'}).observe(z);
 new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting||ya)return;o.disconnect();let t0;const f=t=>{t0=t0||t;const p=Math.min(1,(t-t0)/T);li(.35*p+.65*(.5-Math.cos(Math.PI*p)/2));if(p<1)id=requestAnimationFrame(f)};id=requestAnimationFrame(f);
  ts=[setTimeout(()=>ve(0),T-350),setTimeout(()=>ve(1),T+950)]},{threshold:.5}).observe($('.dw',z))});
/* celular: el rótulo de la portada se aparta mientras pasan los textos de los socios */
{const f=$('.i3 .firma'),v=$('.i3v');if(f&&v&&'IntersectionObserver' in window)new IntersectionObserver(e=>v.classList.toggle('fv2',e[0].isIntersecting),{rootMargin:'0px 0px -5% 0px'}).observe(f)}
;(()=>{const h=document.querySelector('.hd');if(!h)return;const f=()=>{h.classList.toggle('hdf',scrollY>8);h.classList.toggle('hdb',scrollY>innerHeight*.8)};addEventListener('scroll',f,{passive:true});f()})();
