/* portada v3: una animación de líneas por servicio, con el mismo dibujo del intro. Se dibujan en vivo en una axonometría de 1000×640 y solo corren cuando se ven.
   Cada escena: d = duración, p = segundo en que empieza cada paso de la lista, f(t) = dibujo */
(()=>{const E=[...document.querySelectorAll('.sv5 canvas')];if(!E.length)return;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,NEGRO='#161616',MURO='#FAF9F7',LADO='#D5D2CC',GRIS='#E4E1DC',PAPEL='#EEEDEB',VID='#B9BDBD',AG='#DDE3E3';
const on=(t,a,b)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k*k*k*(k*(k*6-15)+10)},mz=(a,b,k)=>a+(b-a)*k;
let x,u=20,ox=0,oy=0;const P=(a,b,c=0)=>[ox+(a-b)*.866*u,oy+(a+b)*.43*u-c*u];
const via=p=>{x.beginPath();p.forEach((q,i)=>{const[X,Y]=P(...q);i?x.lineTo(X,Y):x.moveTo(X,Y)})};
/* cara: relleno y contorno */
const F=(p,f,a=1,s='#000',w=1)=>{if(a<=0)return;x.globalAlpha=a;via(p);x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}x.globalAlpha=1};
/* línea que se traza de principio a fin */
const L=(p,k=1,{c='#000',w=1,d=0,a=1}={})=>{if(k<=0||a<=0)return;const q=p.map(v=>P(...v));let T=0;const l=[0];for(let i=1;i<q.length;i++)l.push(T+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const m=T*k;x.beginPath();x.moveTo(...q[0]);for(let i=1;i<q.length;i++){if(l[i]<=m)x.lineTo(...q[i]);else{const f=(m-l[i-1])/(l[i]-l[i-1]);x.lineTo(mz(q[i-1][0],q[i][0],f),mz(q[i-1][1],q[i][1],f));break}}x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=w;x.setLineDash(d?[d,d]:[]);x.stroke();x.setLineDash([]);x.globalAlpha=1};
const qy=(Y,a,b,c,d)=>[[a,Y,c],[b,Y,c],[b,Y,d],[a,Y,d]],qx=(X,a,b,c,d)=>[[X,a,c],[X,b,c],[X,b,d],[X,a,d]],qz=(Z,a,b,c,d)=>[[a,c,Z],[b,c,Z],[b,d,Z],[a,d,Z]];
const caja=(a,b,c,d,e,f,{t=MURO,l=MURO,r=LADO,al=1,s='#000',w=1}={})=>{if(f-c<.02||d-a<.02||al<=0)return;F(qy(e,a,d,c,f),l,al,s,w);F(qx(d,b,e,c,f),r,al,s,w);F(qz(f,a,d,b,e),t,al,s,w)};
const cerco=(a,b,c,d,e,f,k,o)=>{L([[a,e,c],[d,e,c],[d,b,c],[d,b,f],[a,b,f],[a,e,f],[a,e,c]],k,o);L([[a,e,f],[d,e,f],[d,b,f]],k,o);L([[d,e,c],[d,e,f]],k,o)};
const arbol=(a,b,h,r,k)=>{if(k<=0)return;L([[a,b,0],[a,b,h]],k);const[X,Y]=P(a,b,h);x.beginPath();x.arc(X,Y,r*u*on(k,.3,1),0,7);x.fillStyle=PAPEL;x.globalAlpha=.86;x.fill();x.globalAlpha=1;x.lineWidth=1;x.strokeStyle='#000';x.stroke()};
const disco=(X,Y,r,f,s,a=1,w=1)=>{if(a<=0||r<=0)return;x.globalAlpha=a;x.beginPath();x.arc(X,Y,r,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}x.globalAlpha=1};
const palomita=(X,Y,k)=>{if(k<=0)return;disco(X,Y,13*on(k,0,.6),NEGRO);const e=on(k,.4,1);if(e>0){x.beginPath();x.moveTo(X-5,Y);x.lineTo(X-5+3.6*Math.min(1,e*2),Y+3.6*Math.min(1,e*2));if(e>.5)x.lineTo(X-1.4+7*(e*2-1),Y+3.6-8*(e*2-1));x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}};
const vent=(Y,a,b,c,d,n,k,al=1)=>{if(k<=0)return;const e=mz(a,b,k);F(qy(Y,a,e,c,d),VID,al,'#000',.8);for(let i=1;i<n;i++){const q=a+(b-a)*i/n;if(q<e)L([[q,Y,c],[q,Y,d]],1,{w:.8,a:al})}};
const ventx=(X,a,b,c,d,n,k)=>{if(k<=0)return;F(qx(X,mz(b,a,k),b,c,d),'#9DA2A2',1,'#000',.8);for(let i=1;i<n;i++){const q=a+(b-a)*i/n;if(q>mz(b,a,k))L([[X,q,c],[X,q,d]],1,{w:.8})}};
/* la casa completa, por partes */
const casa=({g=1,s=1,p=1,r=1,w=1,b=w})=>{if(g>0)F([[4,14.4,0],[19,14.4,0],[19,7,0],[27,7,0],[29,15.6,0],[27,17,0],[6,17,0]],'rgba(0,0,0,.055)',g,null);
 caja(4,7,0,19,14.4,3.1*g,{r:'#BDB9B2'});if(g>.98){vent(14.4,5,11.6,.1,2.8,5,b);if(b>0)F(qy(14.4,13.4,14.8,0,2.5),NEGRO,b,null)}
 if(s>0){caja(24.6,13.4,0,25.1,13.9,3.1*s,{l:NEGRO,r:NEGRO,t:NEGRO});caja(3.4,6.4,3.1,mz(3.4,26.6,s),15.6,3.45,{t:'#2b2b2b',l:NEGRO,r:NEGRO})}
 if(p>0){caja(9,7,3.45,26,15,3.45+3*p);if(p>.98){vent(15,10.2,20.4,3.9,6.1,8,w);ventx(26,9,13.4,3.9,6.1,3,w)}}
 if(r>0)caja(8.5,6.5,6.45,mz(8.5,26.5,r),15.5,6.75,{t:GRIS,l:NEGRO,r:NEGRO})};
const lote=(k)=>{L([[0,21,0],[30,21,0],[30,1,0],[0,1,0],[0,21,0]],k,{c:'#000',a:.55})};
const alberca=k=>{if(k>0)F(qz(0,7,mz(7,20,k),17.6,19.8),AG,1,'#000',.8)};
const verde=(k,q)=>{const A=[[1.6,4,4.6,1.7],[5,2.6,5.6,2],[28,4,4.8,1.6],[2,18.6,3.6,1.3],[25.4,20.2,1.9,.85],[29,19.9,2.4,1.1]];(q?A.slice(3):A.slice(0,3)).forEach((a,i)=>arbol(...a,on(k,i*.15,.6+i*.15)))};
const R={};
/* 1. evaluar: el relieve, el acceso, el sol y las vistas, los vecinos y la elección */
const alto=(a,b)=>7.2*Math.exp(-((a-20)**2/150+(b-1)**2/70))+5.4*Math.exp(-((a-41)**2/70+(b-6)**2/80))+3.2*Math.exp(-((a-3)**2/60+(b-2)**2/60))+.12*(24-b);
const orilla=(a,b,c,d,n=14)=>{const o=[];const l=(p,q,r,s)=>{for(let i=0;i<n;i++){const f=i/n,X=mz(p,r,f),Y=mz(q,s,f);o.push([X,Y,alto(X,Y)])}};l(a,b,c,b);l(c,b,c,d);l(c,d,a,d);l(a,d,a,b);o.push(o[0]);return o};
const TA=[7,12,17,20],TB=[29,8,39,16];
R.terrenos={d:13.5,p:[0,2.9,5,7.9,10.2],f(t){u=15.4;ox=372;oy=128;const fin=on(t,10.3,11.6);
 for(let i=0;i<=20;i++){const b=i*1.2,k=on(t,.1+i*.06,1.5+i*.06);if(k<=0)continue;const p=[];for(let j=0;j<=66;j++){const a=j*.667*1;p.push([a,b,alto(a,b)])}x.globalAlpha=1;via([...p.slice(0,Math.ceil(66*k)+1),[44*k,b+1.2,-.6],[0,b+1.2,-.6]]);x.closePath();x.fillStyle=PAPEL;x.fill();L(p,k,{a:.34,w:.9});
  /* cada terreno se pinta con su renglón para que el relieve lo tape bien */}
 const lo=(T,a0,col,al)=>{const o=orilla(...T);F(o,col,al*on(t,a0+.5,a0+1.2),null);L(o,on(t,a0,a0+1.1),{w:1.5,a:mz(1,al<1?.35:1,fin)})};
 lo(TA,1.5,fin>0?`rgba(22,22,22,${.86*fin+.06})`:'rgba(22,22,22,.06)',1);lo(TB,1.8,'rgba(22,22,22,.06)',1-.7*fin);
 const nom=(T,n,k,a)=>{if(k<=0)return;const X=(T[0]+T[2])/2,Y=(T[1]+T[3])/2,z=alto(X,Y),[p,q]=P(X,Y,z),h=62*k;x.globalAlpha=k*a;x.beginPath();x.moveTo(p,q);x.lineTo(p,q-h);x.strokeStyle='#000';x.lineWidth=1;x.stroke();disco(p,q-h-14,14,fin>0&&n=='A'?NEGRO:PAPEL,'#000',k*a);x.globalAlpha=k*a;x.fillStyle=fin>.5&&n=='A'?'#fff':'#000';x.font='15px "Helvetica Neue",Helvetica,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,p,q-h-13.5);x.globalAlpha=1};
 /* pendiente: cuánto sube de la orilla de abajo a la de arriba */
 const pe=on(t,1.9,2.9)*(1-on(t,4.6,5.2));for(const T of[TA,TB]){const X=T[2],z0=alto(X,T[3]),z1=alto(X,T[1]);L([[X,T[3],z0],[X,T[1],z0]],pe,{d:4,a:pe});L([[X,T[1],z0],[X,T[1],z1]],pe,{w:2.4,a:pe})}
 /* acceso: la calle y la entrada de cada uno */
 const ca=on(t,3,4);L([[0,25.6,0],[44,25.6,0]],ca,{w:1});L([[0,28,0],[44,28,0]],ca,{w:1});L([[0,26.8,0],[44,26.8,0]],ca,{d:9,a:.5});
 const en=on(t,3.7,4.7),ea=mz(1,.55,on(t,5,5.6));const sub=(p)=>p.map(([a,b])=>[a,b,b>24?0:alto(a,b)]);L(sub([[12,26.8],[12,25],[12,23],[12,21.5],[12,20]]),en,{w:2.4,a:ea});L(sub([[27,26.8],[27,24.5],[27,22],[29.5,20.6],[34,20],[36,18.6],[35.5,17.2],[34,16]]),en,{w:2.4,a:ea*(1-.7*fin)});
 /* sol y vistas */
 const so=on(t,5,7.4),sa=on(t,5,5.4)*(1-on(t,10,10.8)*.75);if(sa>0){const arco=q=>[mz(120,900,q),218-Math.sin(q*Math.PI)*178];x.globalAlpha=sa*.5;x.setLineDash([2,6]);x.beginPath();for(let i=0;i<=60*so;i++){const[a,b]=arco(i/60*.86+.04);i?x.lineTo(a,b):x.moveTo(a,b)}x.strokeStyle='#000';x.lineWidth=1;x.stroke();x.setLineDash([]);const[a,b]=arco(so*.86+.04);disco(a,b,15,MURO,'#000',sa)}
 const vi=on(t,6.3,7.5)*(1-on(t,10,10.8)*.6);if(vi>0){const z=alto(12,14)+1.6,[p,q]=P(12,14,z),g=x.createRadialGradient(p,q,0,p,q,250);g.addColorStop(0,'rgba(22,22,22,.2)');g.addColorStop(1,'rgba(22,22,22,0)');x.beginPath();x.moveTo(p,q);x.arc(p,q,250*vi,-2.95,-2.15);x.closePath();x.fillStyle=g;x.fill()}
 /* la casa vecina que ve hacia B */
 const ve=on(t,7.9,8.8),va=ve*(1-.7*fin);if(ve>0){const z=alto(41.5,19)-.2;caja(39.8,17.6,z,43.4,20.6,z+4.4*ve,{al:va});if(ve>.9)F(qy(20.6,40.5,42.4,z+2.6,z+3.7),NEGRO,va,null);const k=on(t,8.7,9.7);[[31,10],[34,14],[37,11]].forEach(([a,b])=>L([[39.8,18.6,z+3.4],[a,b,alto(a,b)]],k,{d:4,a:va}))}
 nom(TA,'A',on(t,2.1,2.8),1);nom(TB,'B',on(t,2.4,3.1),1-.7*fin)}};
/* 2. diseñar: terreno, tres alternativas, espacios por dentro y casa lista con medidas */
const muros=(k,z=2.6)=>{const h=z*k,o={t:NEGRO,l:MURO,r:LADO,w:.9};[[4,7,19,7.3],[4,7,4.3,14.4],[9.4,7.3,9.7,11],[14,7.3,14.3,14.1],[14.3,10.6,18.7,10.9],[18.7,7,19,14.4],[4,14.1,8,14.4],[12,14.1,19,14.4]].forEach(m=>caja(m[0],m[1],0,m[2],m[3],h,o))};
const muebles=k=>{if(k<=0)return;const o={t:MURO,l:GRIS,r:LADO,w:.8,al:k};caja(5,8,0,8.2,9.2,.8*k,o);caja(5.4,11,0,8,12.6,.7*k,o);caja(10.6,8,0,13.2,8.8,.9*k,{...o,t:NEGRO});caja(10.4,10.6,0,13,11.8,.9*k,o);caja(15.2,7.8,0,17.8,9.8,.6*k,o);caja(15.2,11.8,0,17.6,13,.7*k,o)};
R.casas={d:13,p:[0,2.5,6.2,9.2],f(t){u=20.4;ox=425;oy=150;lote(on(t,.1,1.4));verde(on(t,.5,2.2),0);
 const op=(a,b)=>on(t,a,a+.6)*(1-on(t,b,b+.5)),o1=op(2.5,3.6),o2=op(3.7,4.8),el=on(t,4.9,5.5);
 const M=(k,l)=>l.forEach(b=>caja(b[0],b[1],b[2],b[3],b[4],b[2]+(b[5]-b[2])*k,{al:Math.min(1,k*1.4),t:MURO,l:MURO,r:GRIS}));
 M(o1,[[4,8,0,26,14,3.2]]);M(o2,[[4,5,0,11,17,3.2],[11,5,0,25,11,3.2]]);
 const de=on(t,6,6.8);if(el>0&&de<1){const a=1-de;x.save();caja(4,7,0,19,14.4,3.1*el,{al:a,r:GRIS});caja(9,7,3.45,26,15,3.45+3*el,{al:a,r:GRIS});x.restore()}
 const co=on(t,9.3,10.4);if(de>0&&co<1){F(qz(0,4,19,7,14.4),MURO,de*(1-co),'#000',.8);if(co<.6){muebles(on(t,7.6,8.6)*(1-on(t,9.2,9.6)));muros(de)}}
 if(co>0)casa({g:co,s:on(t,9.9,10.8),p:on(t,10.2,11.2),r:on(t,10.8,11.7),w:on(t,11,12)});
 alberca(on(t,10.8,11.8));verde(on(t,.8,2.4),1);
 const me=on(t,7,7.9)*(1-on(t,9.1,9.6))+on(t,11.4,12.3);if(me>0){const o={w:1,a:me};L([[4,16.2,0],[mz(4,19,me),16.2,0]],1,o);[4,9.7,14,19].forEach(a=>{if(a<=mz(4,19,me)+.01)L([[a,15.8,0],[a,16.6,0]],1,o)});}}};
/* 3. remodelar: la casa de hoy, se abre, cambia por dentro, crece y se cierra */
R.remodelar={d:13,p:[0,3.4,6.1,8.7],f(t){u=20.4;ox=425;oy=150;lote(on(t,.1,1.3));verde(on(t,.3,1.8),0);
 const g=on(t,.7,1.9),ab=on(t,2.2,3.2),ci=on(t,10.6,11.8),am=on(t,6.2,7.6),H=2.6*g,o={t:NEGRO,l:MURO,r:LADO,w:.9};
 F([[4,14.4,0],[19,14.4,0],[21,16.6,0],[6,16.6,0]],'rgba(0,0,0,.05)',g,null);F(qz(0,4,19,7,14.4),MURO,g,'#000',.8);
 /* interior */
 const q=1-on(t,3.5,4.5),nu=on(t,4.4,5.6);
 caja(4,7,0,19,7.3,H,o);caja(4,7,0,4.3,14.4,H,o);
 const viejo=(a,b,c,d)=>{if(q>0)caja(a,b,0,c,d,H*q,o);else L([[a,b,0],[c,d,0]],1,{d:4,a:.5*(1-nu)})};viejo(8,7.3,8.3,14.1);viejo(8.3,10.6,13,10.9);viejo(13,7.3,13.3,14.1);
 muebles(0);if(nu>0){caja(14,7.3,0,14.3,14.1,H*nu,o)}
 const mu=on(t,8.8,10.2);if(mu>0){const m={t:MURO,l:GRIS,r:LADO,w:.8,al:mu};caja(5,7.5,0,12.4,8.3,.95*mu,{...m,t:NEGRO});caja(6.4,9.8,0,11,11,.95*mu,m);caja(5.6,12.2,0,8.6,13.4,.7*mu,m);caja(15.4,8,0,17.8,10.4,.6*mu,m)}
 const pa=1-on(t,6,6.6);if(pa>0)caja(18.7,7,0,19,14.4,H,{...o,al:pa});
 caja(4,14.1,0,19,14.4,H,{...o});if(g>.98){[[5.4,7],[10,11.4],[15,16.4]].forEach(([a,b])=>vent(14.4,a,b,1,2.1,2,1-nu));vent(14.4,5.2,13.2,.15,2.35,6,nu)}
 /* ampliación */
 if(am>0){F(qz(0,19,mz(19,27,am),6,15.4),MURO,1,'#000',.8);const ha=3.1*on(t,6.7,7.9);caja(19,6,0,27,6.3,ha,o);if(mu>0){const m={t:MURO,l:GRIS,r:LADO,w:.8,al:mu};caja(20.6,9,0,25,11.4,.75*mu,m);caja(20.4,12.6,0,23.4,13.8,.6*mu,m)}caja(26.7,6,0,27,15.4,ha,o);if(ha>.1)F(qx(27,8,14,.15,Math.max(.2,ha-.35)),'#9DA2A2',on(t,7.7,8.3),'#000',.8);caja(19,15.1,0,27,15.4,ha,{...o,al:.98});if(ha>3)vent(15.4,19.8,26.2,.15,2.75,5,on(t,7.8,8.7))}
 /* techos: el de hoy se levanta y se va, el nuevo baja */
 const te=(a,b,c,d,z,al,f)=>caja(a,b,z,c,d,z+.35,{t:f?GRIS:MURO,l:f?NEGRO:LADO,r:f?NEGRO:LADO,al});
 if(g>.98&&ab<1)te(3.7,6.7,19.3,14.7,2.6+4.5*ab,(1-ab)*on(t,1.7,2.1));
 if(ci>0){te(3.6,6.6,19,14.8,2.6+3*(1-ci),ci,1);te(18.8,5.6,27.4,15.8,3.1+3*(1-ci),ci,1)}
 alberca(0);verde(on(t,.6,2),1)}};
/* 4. dirección: la obra sube, se compara con el plano, se corrige una ventana y todo queda anotado */
R.direccion={d:13,p:[0,3.3,6.2,9.3],f(t){u=20.4;ox=425;oy=150;lote(on(t,.1,1.2));verde(on(t,.3,1.6),0);const g=on(t,.7,1.9),s=on(t,1.5,2.5),p=on(t,2.1,3.2),mal=1-on(t,7,8.3),fi=on(t,9.4,10.6),A=on(t,1.2,2.6)*(1-on(t,9.1,10));
 casa({g,s,p,r:fi,w:0,b:fi});
 /* andamio */
 if(A>0){const o={w:.9,a:.6*A};for(let a=9;a<=26;a+=4.25)L([[a,16.4,0],[a,16.4,6.6]],A,o);[2.2,4.4,6.6].forEach(z=>L([[9,16.4,z],[26,16.4,z]],A,o))}
 /* el plano sobre la obra */
 const pl=on(t,3.4,4.6)*(1-on(t,8.6,9.3)),ro={d:5,a:pl,w:1.2};if(pl>0){cerco(9,7,3.45,26,15,6.75,pl,ro);L([[10.2,15,3.9],[18.7,15,3.9],[18.7,15,6.1],[10.2,15,6.1],[10.2,15,3.9]],on(t,4,5),ro)}
 const ba=on(t,4.2,5.9);if(ba>0&&ba<1){const z=mz(0,7.2,ba);F(qz(z,3,27.4,5.6,16.2),'rgba(22,22,22,.07)',1,'rgba(0,0,0,.6)',1)}
 /* la ventana estaba corrida: vuelve a su lugar */
 const w=on(t,2.9,3.5),dx=2.9*mal;if(w>0){vent(15,10.2+dx,18.7+dx,3.9-.0,6.1,7,w);ventx(26,9,13.4,3.9,6.1,3,fi);}
 alberca(on(t,10,11));verde(on(t,.6,1.9),1);
 /* registro */
 [[14,15,5,-70,-92,0],[26,11,5,86,-58,.5],[8,14.4,1.5,-96,34,1]].forEach(([a,b,c,dx2,dy,r])=>{const k=on(t,9.9+r*.7,10.9+r*.7);if(k<=0)return;const[X,Y]=P(a,b,c);disco(X,Y,3.2,NEGRO,null,k);x.beginPath();x.moveTo(X,Y);x.lineTo(X+dx2*k,Y+dy*k);x.strokeStyle='#000';x.lineWidth=1;x.stroke();palomita(X+dx2,Y+dy,on(k,.7,1))})}};
/* reproducción */
const C=E.map(cv=>{const s=cv.closest('.sv5'),r=R[cv.dataset.a],li=[...s.querySelectorAll('ol li')],c=cv.getContext('2d');let W=0,t=0,ant=0,raf=0,ve=false,ps=-1;
 const pinta=T=>{if(!W)return;x=c;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);const k=cv.width/1000;c.setTransform(k,0,0,k,0,0);c.lineJoin=c.lineCap='round';const sale=T>r.d+2.6?on(T,r.d+2.6,r.d+3.3):0;c.save();r.f(Math.min(T,r.d));c.restore();if(sale>0){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-out';c.fillStyle=`rgba(0,0,0,${sale})`;c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='source-over'}
  let p=0;r.p.forEach((a,i)=>{if(T>=a)p=i});if(p!=ps){ps=p;li.forEach((e,i)=>{e.classList.toggle('on',i==p);i==p?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current')})}};
 const mide=()=>{W=cv.clientWidth;const q=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*q);cv.height=Math.round(W*q*.64);pinta(t)};
 const paso=n=>{const d=Math.min(.05,(n-ant)/1000||0);ant=n;t+=d;if(t>r.d+3.4)t=0;pinta(t);raf=ve?requestAnimationFrame(paso):0};
 const anda=v=>{ve=v;if(v&&!raf){ant=performance.now();raf=requestAnimationFrame(paso)}};
 /* tocar un paso lleva a ese momento */
 li.forEach((e,i)=>{const b=e.querySelector('button');if(b)b.onclick=()=>{t=r.p[i]+.01;if(quieto){t=(r.p[i+1]||r.d)-.05;pinta(t)}}});
 if(quieto||!('IntersectionObserver' in window))t=r.d;mide();new ResizeObserver(()=>{if(cv.clientWidth!=W)mide()}).observe(cv);
 if(!quieto&&'IntersectionObserver' in window)new IntersectionObserver(e=>anda(e[0].isIntersecting),{threshold:.35}).observe(cv);
 return{ver:T=>{ve=false;cancelAnimationFrame(raf);raf=0;t=T;pinta(T)}}});
window.SV=C})();
