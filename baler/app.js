{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let les=LS[0],si=0,sel=null,dirty=true,go3d=()=>{},showSel=()=>{};
const nets=k=>NET[k];
function sheet(){}
$('#les').innerHTML=LS.map((l,i)=>`<button data-i="${i}">${l.n}</button>`).join('');
$('#les').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i,0)};
function pick(i,s){les=LS[i];si=s;sel=null;document.querySelectorAll('#les button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));sheet(les.sheet);step()}
function step(){const n=les.steps.length,s=les.steps[si];
 $('#step').innerHTML=`<small style="color:var(--mut)">${les.n}${n>1?`, step ${si+1} of ${n}`:''}</small><h2>${s.t}</h2><p>${s.d}</p>`+(n>1?`<div class="go"><button id="pv" ${si?'':'disabled'}>Back</button><button id="nx" class="pri">${si<n-1?'Next':'Start again'}</button></div>`:`<div class="go"><button id="nx" class="pri">See the PH baler check</button></div>`);
 if($('#pv'))$('#pv').onclick=()=>{si--;sel=null;step()};
 $('#nx').onclick=()=>{if(n<2)return pick(1,0);si=si<n-1?si+1:0;sel=null;step()};
 info();go3d(s)}
function info(){const el=$('#info');
 if(!sel){el.innerHTML='<h3>Tap a part or a wire</h3><p>You will see what it does, its wire number, and how to check it with power off.</p>';return}
 if(sel.w!=null){const w=W[sel.w],k=nets(w[3]);el.innerHTML=`<h3>Wire ${w[2]}</h3><small>${k.n}, ${k.s}</small><p>From ${P[w[0]][0]} to ${P[w[1]][0]}. ${w[5]?w[5]+'.':''}</p><p>Power off, measure both ends: it must conduct. ${w[3]=='e'?'':'To earth it must not conduct.'}</p>`;return}
 const p=P[sel.p],ws=W.filter(w=>w[0]==sel.p||w[1]==sel.p);
 el.innerHTML=`<h3>${p[0]}</h3><small>${p[1]}</small><p>${p[9]}</p>${p[10]?`<p><b>Check with power off: </b>${p[10]}</p>`:''}<ul>${ws.map(w=>`<li><i class="w" style="background:${nets(w[3]).c}"></i><b>${w[2]}</b><span>${w[0]==sel.p?'to '+P[w[1]][0]:'from '+P[w[0]][0]}</span></li>`).join('')}</ul>`}
pick(0,0);
if(!window.THREE||!THREE.OrbitControls)$('#load').innerHTML='<p>The 3D part did not load.<br>The drawings and notes below still work.</p>';
else try{build()}catch(e){console.error(e);$('#load').innerHTML='<p>This device cannot show 3D.<br>The drawings and notes below still work.</p>'}
function build(){
const T=THREE,box=$('#stage'),R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor('#eceee6');box.insertBefore(R.domElement,box.firstChild);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,120),oc=new T.OrbitControls(cam,R.domElement);oc.enableDamping=true;oc.maxPolarAngle=1.55;oc.minDistance=1.2;oc.maxDistance=45;oc.enableZoom=false;
R.domElement.addEventListener('pointerdown',()=>oc.enableZoom=true);box.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')oc.enableZoom=false});
sc.add(new T.HemisphereLight('#ffffff','#8f927e',.62));const sun=new T.DirectionalLight('#fff',.52);sun.position.set(-6,14,12);sc.add(sun);
const M=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.7,metalness:.08,transparent:o<1,opacity:o==null?1:o,depthWrite:!(o<1)});
const B=(w,h,d,m,x,y,z,g)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);(g||sc).add(b);return b};
const Cy=(r,l,m,x,y,z,ax,g,r2)=>{const c=new T.Mesh(new T.CylinderGeometry(r2||r,r,l,26),m);c.position.set(x,y,z);if(ax=='x')c.rotation.z=Math.PI/2;if(ax=='z')c.rotation.x=Math.PI/2;(g||sc).add(c);return c};
B(24,.06,14,M('#d5d8ca'),1.8,-.03,0);
const skin=[],G=o=>{const m=M('#a9c93a',o);skin.push(m);return m},gb=G(.26),dk=M('#4c5a22'),st=M('#8d9396');
B(9.2,1.5,.06,gb,-1.4,1.15,.8);B(9.2,1.5,.06,gb,-1.4,1.15,-.8);B(9.2,.06,1.6,dk,-1.4,.4,0);B(2.8,.06,1.6,gb,-4.6,1.9,0);B(4.2,.06,1.6,gb,1.1,1.9,0);
for(let x=-5.8;x<3.3;x+=1.1)[.86,-.86].forEach(z=>B(.12,1.5,.08,G(.55),x,1.15,z));B(9.3,.22,1.75,dk,-1.4,.2,0);
for(let i=0;i<5;i++)B(2.6,.05,.03,dk,-4.6,.65+i*.26,.85);
[.92,-.92].forEach(z=>{B(.35,3.7,.16,dk,-6.05,1.85,z);Cy(.09,1.5,st,-5.75,2.7,z)});B(.35,.2,2,dk,-6.05,3.7,0);
const door=B(.18,1.45,1.6,M('#7f9a24'),-6.05,1.15,0);
const ram=new T.Group();sc.add(ram);B(.9,1.35,1.5,M('#c9782a'),0,1.12,0,ram);const rod=Cy(.17,4.6,M('#dfe3e4'),2.7,1.12,0,'x',ram);const fol=B(.05,.05,.05,dk,4.9,1.95,.3,ram);fol.visible=false;
Cy(.36,3.6,M('#4c5a22',.5),5.05,1.12,0,'x');B(3.4,.07,.07,st,4.95,1.85,.45);
const hp=G(.35);[[-3.2,0,.06,1.6],[-1.1,0,.06,1.6],[-2.15,.8,2.1,.06]].forEach(a=>B(a[2],1.6,a[3],hp,a[0],2.7,a[1]));
const cv=new T.Group();cv.position.set(-2.15,2.05,-4.1);cv.rotation.x=-.55;sc.add(cv);B(1.7,.12,6.6,M('#6d7275'),0,0,0,cv);[-.9,.9].forEach(x=>B(.08,.5,6.6,M('#a9c93a'),x,.18,0,cv));for(let i=0;i<14;i++)B(1.6,.06,.06,dk,0,.09,-3.1+i*.47,cv);
B(2.1,1.25,1.4,M('#a9c93a'),1.2,2.6,0);B(1.6,.36,.95,M('#c3c8ca'),1,3.42,.15);B(2.1,.12,1.6,dk,3.3,2.12,0);
[.42,-.42].forEach(z=>{Cy(.13,.5,st,2.45,2.62,z,'x')});
Cy(.17,1.7,M('#6d7275'),1.2,3.42,-.52,'x');
[[.95,'#d8241b'],[-.75,'#d8241b']].forEach(([z,c])=>{const cu=new T.CatmullRomCurve3([[1.7,3.5,z*.4],[2.5,3.7,z*.5],[3.6,3.2,z*.75],[4,1.6,z*.45]].map(a=>new T.Vector3(...a)));sc.add(new T.Mesh(new T.TubeGeometry(cu,30,.055,8),M(c)))});
const cb=M('#f4f2ea');B(3.7,3.35,.06,cb,C+1.8,1.72,1.45);[C-.05,C+3.65].forEach(x=>B(.05,3.35,.5,cb,x,1.72,1.68));B(3.75,.05,.5,cb,C+1.8,3.4,1.68);B(3.75,.08,.5,M('#9a9c92'),C+1.8,.06,1.68);
const dr=B(1.8,3.3,.05,M('#f4f2ea',.55),C+4.35,1.72,2.45);dr.rotation.y=-1.05;
[2.53,1.87,1.32,.7].forEach(y=>B(3.5,.12,.06,M('#c7c9c0'),C+1.8,y,1.52));
B(1.6,1.1,.12,cb,5.5,1.62,2.92);B(.3,1.1,.2,M('#9a9c92'),5.5,.55,2.9);
const pm={},hit=[];
for(const id in P){const p=P[id],g=new T.Group();g.position.set(p[2],p[3],p[4]);const mt=M(p[8]);
 if(/^M\d/.test(id)){const s=id=='M3'?.6:1;Cy(.3*s,.95*s,mt,.05,0,0,'x',g);for(let i=0;i<7;i++)Cy(.325*s,.03,mt,(-.3+i*.11)*s,0,0,'x',g);B(.28*s,.16*s,.24*s,M('#2b4f80'),0,.34*s,.05,g);Cy(.24*s,.12,dk,.56*s,0,0,'x',g)}
 else if(id=='SB0'){Cy(.08,.08,mt,0,0,.05,'z',g);B(.18,.18,.03,M('#f2c500'),0,0,0,g)}
 else if(/^(SB|HL|JS)/.test(id))Cy(.05,.07,mt,0,0,.04,'z',g);
 else if(id=='S1'||id=='S2'){B(.13,.09,.07,M('#2fa84f'),0,-.05,.04,g);B(.13,.09,.07,M('#d8241b'),0,.05,.04,g)}
 else if(/^V\d/.test(id)){B(.13,.16,.13,mt,0,.02,0,g);B(.14,.1,.14,st,0,-.12,0,g);Cy(.03,.05,dk,0,.12,0,'y',g)}
 else{B(p[5],p[6],p[7],mt,0,0,0,g);
  if(/^KM/.test(id)){B(p[5]*.6,p[6]*.4,.05,M('#11161f'),0,0,p[7]/2+.02,g);[-1,0,1].forEach(i=>[-1,1].forEach(j=>B(.05,.05,.03,M('#d9b45a'),i*p[5]*.3,j*p[6]*.42,p[7]/2,g)))}
  if(id=='QF0')B(.1,.2,.1,M('#f4f4ee'),0,.03,.13,g);if(/^QF[15]/.test(id))B(p[5]*.7,.08,.05,M('#1a66c9'),0,0,.1,g);
  if(/^(PLC|GS)/.test(id)){for(let i=0;i<18;i++)[-1,1].forEach(j=>B(.03,.04,.03,M('#cfe3d2'),(-.46+i*.054)*p[5],j*p[6]*.43,p[7]/2,g));B(p[5]*.5,p[6]*.4,.02,M(id=='PLC'?'#59616b':'#143f2d'),0,0,p[7]/2+.01,g)}
  if(id=='TC')B(.3,.44,.27,M('#7a4a1c'),0,0,0,g);if(id=='FUS')for(let i=0;i<8;i++)B(.05,.12,.04,M('#d8241b'),-.25+i*.071,0,.08,g);
  if(id=='SCR')B(.44,.29,.02,M('#58b0ff'),0,0,.05,g);if(id=='JB')B(.27,.27,.02,M('#2b2d30'),0,0,.07,g)}
 g.traverse(o=>{if(o.isMesh){if(o.material==dk||o.material==st)o.material=o.material.clone();o.userData.p=id;hit.push(o)}});sc.add(g);pm[id]=g}
const stripe=(()=>{const c=document.createElement('canvas');c.width=16;c.height=8;const x=c.getContext('2d');x.fillStyle='#f0cf00';x.fillRect(0,0,16,8);x.fillStyle='#1f9a3a';x.fillRect(0,0,8,8);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const inC=p=>p[4]==F,duct=[2.53,1.87,1.32,.7,.17],cnt={},port={};
const total={};W.forEach(w=>{total[w[0]]=(total[w[0]]||0)+1;total[w[1]]=(total[w[1]]||0)+1});
const end=(id,up)=>{const p=P[id],k=port[id]=(port[id]||0)+1,n=total[id],wd=(p[5]||.24)*.86,x=p[2]+(n>1?(k-.5)/n-.5:0)*wd;return[x,p[3]+(up?1:-1)*(p[6]||.4)*.42,p[4]+(p[7]||0)/2+.01]};
const V3=a=>new T.Vector3(...a);
function path(w,i){const a=P[w[0]],b=P[w[1]],l=i%16,o=(l-8)*.011,zl=1.8+(i%23)*.009,ca=inC(a),cb=inC(b);let A,Bn,r;
 if(ca&&cb){const lo=Math.min(a[3],b[3]),hi=Math.max(a[3],b[3]);let y=duct.find(d=>d<hi-.02);A=end(w[0],false);Bn=end(w[1],b[3]<hi-.02);if(a[3]<hi-.02)A[1]+=(a[6]||.4)*.84;y+=o*.7;
  return[A,[A[0],A[1],zl],[A[0],y,zl],[Bn[0],y,zl],[Bn[0],Bn[1],zl],Bn]}
 if(w[0]=='IN')return(Bn=end('QF0',true),A=end('IN'),[A,[Bn[0],A[1]-.1,zl],[Bn[0],Bn[1],zl],Bn]);
 const fl=(id)=>{const p=P[id],e=end(id,false),cz=1.35+o*1.6,yy=.13+(i%9)*.014;
  if(p[4]==3)return[[C-.18-l*.008,yy,zl],[C-.18-l*.008,yy,2.8+o*.2],[e[0],yy,2.8+o*.2],[e[0],e[1]-.05,2.8+o*.2],[e[0],e[1]-.05,3.06],[e[0],e[1],3.05]];
  const h=[[C-.18-l*.008,yy,zl],[C-.18-l*.008,yy,cz]];
  if(id=='M3')return h.concat([[-.62+o,yy,cz],[-.62+o,yy,.98],[-.62+o,2.02,.98],[-.62+o,2.02,-1.4],[-.62+o,3.6,-1.45],[e[0],3.9,-1.7]]);
  if(id=='M1'||id=='M2')return h.concat([[4.3+o,yy,cz],[4.3+o,yy,.98],[4.3+o,2.3,.98],[4.3+o,2.3,p[4]+.3],[4.0,2.95,p[4]+.1+o],[3.15+o*1.4,2.99,p[4]+.06]]);
  if(id=='JB')return h.concat([[e[0],yy,cz],[e[0],yy,1],[e[0],e[1],1],e]);
  if(id=='PT')return h.concat([[2.36+o,yy,cz],[2.36+o,yy,1],[2.36+o,3.3,1],[.12,3.3,1],[.12+o*.3,3.5,.6],[.12+o*.3,3.55,.56]]);
  const zf=p[4]>.8?p[4]+.15:1;return h.concat([[e[0]+o*.3,yy,cz],[e[0]+o*.3,yy,zf],[e[0]+o*.3,e[1],zf],e])};
 if(w[0]=='JB'){A=end('JB',true);const v=b;Bn=[v[2]+(w[2]=='24H'?.03:-.03),v[3]+.02,v[4]+.07];return[A,[A[0],A[1],.98],[A[0],3.32+o*.5,.98],[Bn[0],3.32+o*.5,.98],[Bn[0],3.6,v[4]>.2?.75:.98],...(v[4]>.2?[]:[[Bn[0],4.02+o*.4,.6],[Bn[0],4.02+o*.4,.1]]),Bn]}
 if(ca){A=end(w[0],false);const f=fl(w[1]);return[A,[A[0],A[1],zl],[A[0],f[0][1],zl],...f]}
 Bn=end(w[1],false);const f=fl(w[0]).reverse();return[...f,[Bn[0],f[f.length-1][1],zl],[Bn[0],Bn[1],zl],Bn]}
function soft(p){const q=[V3(p[0])];for(let i=1;i<p.length-1;i++){const a=V3(p[i-1]),b=V3(p[i]),c=V3(p[i+1]),r=Math.min(.07,a.distanceTo(b)/2.2,b.distanceTo(c)/2.2);if(r<.002)continue;const s=b.clone().add(a.sub(b).setLength(r)),e=b.clone().add(c.sub(b).setLength(r));q.push(s,s.clone().add(e).multiplyScalar(.25).add(b.clone().multiplyScalar(.5)),e)}q.push(V3(p[p.length-1]));return q}
class Poly extends T.Curve{constructor(p){super();this.p=p;this.l=[0];for(let i=1;i<p.length;i++)this.l.push(this.l[i-1]+p[i].distanceTo(p[i-1]))}getPoint(t){const L=this.l,n=L.length-1,d=t*L[n];let i=1;while(i<n&&L[i]<d)i++;return this.p[i-1].clone().lerp(this.p[i],(d-L[i-1])/((L[i]-L[i-1])||1))}getPointAt(t){return this.getPoint(t)}}
const wires=W.map((w,i)=>{const pts=soft(path(w,i)),c=new Poly(pts),len=c.l[c.l.length-1],r=w[3]=='p'?.017:w[3]=='e'?.013:.0095,m=M(NET[w[3]].c);if(w[3]=='e'){m.color.set('#fff');m.map=stripe.clone();m.map.needsUpdate=true;m.map.repeat.set(len*7,1)}
 const h=new T.Mesh(new T.TubeGeometry(c,Math.min(260,Math.max(14,Math.round(len*20))),r,6),m);sc.add(h);const s=[];for(let k=0;k<=40;k++)s.push(c.getPoint(k/40));return{h,m,c,len,s,on:true}});
const dot=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:'#ff8a1e'}),900);dot.frustumCulled=false;dot.count=0;sc.add(dot);const mx=new T.Matrix4();
const tg={};for(const id in P){const b=document.createElement('b');b.textContent=/^V\d/.test(id)?P[id][0].split(' ')[0]:/^(KM|QF|FU|FR|KT|SQ|SR|SB|M\d|HL|JS|KA|TC)/.test(id)?P[id][0]:P[id][0];b.hidden=true;$('#tags').append(b);tg[id]=b}
const MAIN=['QF0','PLC','GS','SCR','SB0','M1','M2','M3','JB','SQ1','SQ2','SQ3','SQ4','SQ5','SR2','PT'];
const VW={all:[[-2.6,6,15.6],[2.3,1.7,0],1.95],cab:[[C+1.7,1.95,8.3],[C+1.75,1.72,1.6],1.02],desk:[[5.1,1.9,6.3],[5.5,1.58,3],1.1],front:[[6.7,2.3,10.4],[7.9,1.7,2],1.35],valve:[[2.4,5.1,5.4],[1.1,3.25,.3],1.05],side:[[-.5,5.6,14.6],[2.1,1.7,0],1.95],rear:[[7,5,8.5],[4.4,1.7,.3],1.3],door:[[-6.8,4.8,9.5],[-3.6,1.9,.3],1.2]};
let fly=null,act=new Set(),partOn=new Set(),mv={r:-0.2,d:1.15},cur={r:.7,d:1.15};
const RB=2.6,RF=-4.9;mv.r=cur.r=RB;
function view(k){const v=VW[k],f=Math.max(1,v[2]/cam.aspect),t=V3(v[1]),p=V3(v[0]).sub(t).multiplyScalar(f).add(t);if(still){cam.position.copy(p);oc.target.copy(t)}else fly={p0:cam.position.clone(),t0:oc.target.clone(),p,t,s:performance.now()};document.querySelectorAll('.bar [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==k));dirty=true}
function paint(){const all=!les.steps[si].g&&!sel;act.clear();partOn.clear();
 if(sel){if(sel.w!=null){act.add(sel.w);partOn.add(W[sel.w][0]).add(W[sel.w][1])}else{partOn.add(sel.p);W.forEach((w,i)=>{if(w[0]==sel.p||w[1]==sel.p)act.add(i)})}}
 else if(!all){const s=les.steps[si],g=new Set(s.g);W.forEach((w,i)=>{if(g.has(w[4])&&!(s.only=='cab'&&!(inC(P[w[0]])&&inC(P[w[1]]))))act.add(i)});s.p.forEach(p=>partOn.add(p))}
 wires.forEach((w,i)=>{const on=all||act.has(i);w.on=on;w.m.transparent=!on;w.m.opacity=on?1:.09;w.m.depthWrite=on;w.m.needsUpdate=true;w.h.renderOrder=on?2:0});
 for(const id in pm)pm[id].traverse(o=>{if(o.isMesh){o.material.emissive.set(partOn.has(id)?'#ff5a1e':'#000');o.material.emissiveIntensity=partOn.has(id)?.38:0}});
 let n=0;const s=.03;dots=[];if(!all)for(const i of act){const k=Math.max(2,Math.min(12,Math.round(wires[i].len/.7)));for(let j=0;j<k&&n<900;j++,n++)dots.push([i,j/k])}
 dot.count=dots.length;dirty=true}
let dots=[];
go3d=s=>{paint();view(s.v||les.view);if(s.mv){cur.r=s.mv=='back'?RF:s.mv=='fwd'?RB:cur.r;cur.d=s.mv=='open'?1.15:s.mv=='close'?2.75:s.mv=='fwd'||s.mv=='back'?1.15:cur.d;if(s.mv=='fwd')mv.r=RF;if(s.mv=='back')mv.r=RB;if(s.mv=='open')mv.d=2.75;if(s.mv=='close')mv.d=1.15;if(s.mv=='open'||s.mv=='close')cur.r=mv.r=RB}else{mv.r=cur.r=RB;mv.d=cur.d=1.15}if(still){cur.r=mv.r;cur.d=mv.d}};
document.querySelectorAll('.bar [data-v]').forEach(b=>b.onclick=()=>view(b.dataset.v));
$('#xr').onclick=e=>{const on=e.target.getAttribute('aria-pressed')!='true';e.target.setAttribute('aria-pressed',on);skin.forEach((m,i)=>{m.userData.o??=m.opacity;m.opacity=on?m.userData.o:1;m.transparent=on;m.depthWrite=!on;m.needsUpdate=true});dirty=true};
const zoom=k=>{fly=null;cam.position.sub(oc.target).multiplyScalar(k).add(oc.target);dirty=true};$('#zi').onclick=()=>zoom(.78);$('#zo').onclick=()=>zoom(1.28);
oc.addEventListener('change',()=>dirty=true);oc.addEventListener('start',()=>fly=null);
let dn=null;const rc=new T.Raycaster();
R.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
R.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const r=R.domElement.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 rc.setFromCamera({x:x/r.width*2-1,y:-(y/r.height)*2+1},cam);const h=rc.intersectObjects(hit)[0],wh=rc.intersectObjects(wires.filter(w=>w.on).map(w=>w.h))[0];let bi=-1;
 if(wh&&(!h||wh.distance<h.distance+.02))bi=wires.findIndex(w=>w.h==wh.object);
 else if(!h){let bd=11;const v=new T.Vector3();wires.forEach((w,i)=>{if(!w.on)return;for(let k=0;k<40;k++){v.copy(w.s[k]).project(cam);const ax=(v.x+1)/2*r.width,ay=(1-v.y)/2*r.height;v.copy(w.s[k+1]).project(cam);const bx=(v.x+1)/2*r.width,by=(1-v.y)/2*r.height,L=(bx-ax)**2+(by-ay)**2||1,t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/L)),d=Math.hypot(ax+t*(bx-ax)-x,ay+t*(by-ay)-y);if(d<bd){bd=d;bi=i}}})}
 sel=bi>=0?{w:bi}:h?{p:h.object.userData.p}:null;info();paint();if(sel&&innerWidth<1000)$('#info').scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})});
function size(){const w=box.clientWidth,h=box.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true}
const ro=new ResizeObserver(size);ro.observe(box);size();
const v=new T.Vector3();
function labels(){const w=box.clientWidth,h=box.clientHeight,used=[],d0=cam.position.distanceTo(oc.target),big=d0>13;
 const ids=[...partOn,...(partOn.size&&(sel||les.steps[si].g)?[]:big?MAIN:Object.keys(P))];const seen=new Set();for(const id in tg)if(!ids.includes(id))tg[id].hidden=true;
 for(const id of ids){if(seen.has(id))continue;seen.add(id);const b=tg[id],p=P[id];v.set(p[2],p[3]+(p[6]||.62)/2+.05,p[4]+(p[7]||0)/2).project(cam);
  if(v.z>1||Math.abs(v.x)>.98||Math.abs(v.y)>.98){b.hidden=true;continue}
  b.className=partOn.has(id)?'on':'';b.hidden=false;const tw=b._w||(b._w=b.offsetWidth),x=Math.max(4,Math.min(w-tw-4,(v.x+1)/2*w-tw/2));let y=(1-v.y)/2*h-22,ok=false;
  for(const dy of [0,-23,23,-46]){const yy=y+dy;if(yy>2&&yy<h-60&&!used.some(u=>x<u[0]+u[2]+3&&x+tw+3>u[0]&&Math.abs(yy-u[1])<22)){y=yy;ok=true;break}}
  if(!ok){b.hidden=true;continue}used.push([x,y,tw]);b.style.transform=`translate(${x|0}px,${y|0}px)`}}
let t0=performance.now();
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-t0)/1000);t0=t;if(document.hidden)return;
 if(fly){let k=Math.min(1,(t-fly.s)/900);k=k*k*(3-2*k);cam.position.lerpVectors(fly.p0,fly.p,k);oc.target.lerpVectors(fly.t0,fly.t,k);if(k>=1)fly=null;dirty=true}
 oc.update();const mr=mv.r-cur.r,md=mv.d-cur.d;if(Math.abs(mr)>.001||Math.abs(md)>.001){cur.r+=Math.sign(mr)*Math.min(Math.abs(mr),dt*(les.id=='press'?1.3:2.8));cur.d+=Math.sign(md)*Math.min(Math.abs(md),dt*.8);dirty=true}
 if(!dirty&&(still||!dots.length))return;
 ram.position.x=cur.r;door.position.y=cur.d;
 const ds=.016+cam.position.distanceTo(oc.target)*.0012;dots.forEach((d,i)=>{const w=wires[d[0]],u=still?d[1]:(d[1]+t/1000*.55/w.len)%1,p=w.c.getPoint(u);mx.makeScale(ds,ds,ds);mx.setPosition(p);dot.setMatrixAt(i,mx)});dot.instanceMatrix.needsUpdate=true;
 R.render(sc,cam);if(dirty)labels();dirty=false}
const v0=VW.all,f0=Math.max(1,v0[2]/cam.aspect);oc.target.set(...v0[1]);cam.position.set(...v0[0]).sub(oc.target).multiplyScalar(f0).add(oc.target);
$('#load').remove();go3d(les.steps[si]);requestAnimationFrame(tick);
window.__t={pick,setSel:s=>{sel=s;info();paint()}};
}}
