(async()=>{ /* Samsung FE performance build */
'use strict';
const __BOOT=document.querySelector('#boot');let __yT=performance.now();const __bootP=f=>{const b=__BOOT.querySelector('b');if(b)b.style.width=(f*100).toFixed(1)+'%';};const __bootDone=()=>{__BOOT.classList.add('done');setTimeout(()=>__BOOT.remove(),700);};function __Y(i,n){const t=performance.now();if(t-__yT<40)return null;__yT=t;__bootP(0.82*i/n);return new Promise(r=>setTimeout(r,0));}

const HEAD_BUF=await fetch('assets/head.8bc5454af4.bin',{cache:'force-cache'}).then(r=>{if(!r.ok)throw new Error('Head mesh '+r.status);return r.arrayBuffer();});
const HEAD_DV=new DataView(HEAD_BUF),HEAD_V=HEAD_DV.getUint32(0,true),HEAD_NI=HEAD_DV.getUint32(4,true),HEAD_PB=HEAD_DV.getUint32(8,true),HEAD_IB=HEAD_DV.getUint32(12,true),HEAD_C=[HEAD_DV.getFloat32(16,true),HEAD_DV.getFloat32(20,true),HEAD_DV.getFloat32(24,true)],HEAD_H=[HEAD_DV.getFloat32(28,true),HEAD_DV.getFloat32(32,true),HEAD_DV.getFloat32(36,true)];;

const T=window.THREE,$=s=>document.querySelector(s);;
const stage=$('#stage'),labelsEl=$('#labels'),leaders=$('#leaders'),capEl=$('#cap'),legendEl=$('#legend'),fadeEl=$('#fade'),zfx=$('#zfx');;
const gaugeEl=$('#gauge'),gfill=$('#gfill'),gstate=$('#gstate');;
const SVGNS='http://www.w3.org/2000/svg';;
const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;;
if(!T){stage.insertAdjacentHTML('beforeend','<div id="err">3D engine failed to load.</div>');return;};

/* ---------- helpers ---------- */
let seed=1;;
function rand(){seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
const rr=(a,b)=>a+rand()*(b-a);;
const clamp=(x,a,b)=>x<a?a:x>b?b:x;;
const ease=x=>{x=clamp(x,0,1);return x*x*x*(x*(6*x-15)+10);};;
const V=(x,y,z)=>new T.Vector3(x,y,z);;
const VA=a=>new T.Vector3(a[0],a[1],a[2]);;
const lin=h=>new T.Color(h).convertSRGBToLinear();;
const YAX=V(0,1,0),XAX=V(1,0,0),ZAX=V(0,0,1),tmp=V(),tmp2=V(),dum=new T.Object3D();;
const lathe=(pts,seg)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||48);;

/* ---------- renderer ---------- */
const DPR=window.devicePixelRatio||1;
const TOUCH=(navigator.maxTouchPoints||0)>0&&!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
const MOBILE=TOUCH||Math.min(innerWidth,innerHeight)<768;
/* Samsung Tab S9 FE / FE+ tablets have a high-DPI display paired with a mid-range GPU.
   A lighter renderer profile avoids Android resetting the WebGL context under load. */
let DEVICE_MODEL=navigator.userAgent||'';try{if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues){const d=await navigator.userAgentData.getHighEntropyValues(['model']);DEVICE_MODEL+=' '+(d.model||'');}}catch(e){}
let SAFE_GPU=false;try{SAFE_GPU=localStorage.getItem('exc-safe-gpu')==='1';}catch(e){}
const PERF_TAB=SAFE_GPU||/SM-X(?:51[016]|61[016])/i.test(DEVICE_MODEL)||new URLSearchParams(location.search).get('perf')==='1';
let renderer;try{renderer=new T.WebGLRenderer({antialias:!MOBILE,alpha:true,powerPreference:'high-performance',precision:PERF_TAB?'mediump':'highp'});}catch(e){stage.insertAdjacentHTML('beforeend','<div id="err">WebGL is not available in this browser.</div>');return;};
/* ULTRA HD (Sudhir, 2026-11-05: no blur): the picture is never drawn below the screen's own resolution. Above it the engine
   supersamples up to 3x while frames stay fast, and steps back toward (never below) screen resolution when they get slow.
   HD button locks the sharpest level. */
const QS={hd:false,min:PERF_TAB?0.58:(MOBILE?0.8:Math.min(DPR,1.5)),budget:PERF_TAB?1.1e6:(MOBILE?3.2e6:12e6),acc:0,n:0,t:0,good:0,fail:99,failT:-1e9,chk:null,capped:false,capT:0};;
try{QS.hd=!PERF_TAB&&localStorage.getItem('exc-hd')==='1';}catch(e){};
/* TABLET (2026-11-05): on touch screens the picture is drawn at exactly the screen's own pixels (never below = no blur); supersampling above that only with HD on */
function qMax(){return QS.hd&&!PERF_TAB?Math.min(DPR,MOBILE?1.25:2.5):(PERF_TAB?Math.min(DPR,0.7):(MOBILE?Math.min(DPR,1.15):Math.min(DPR,2)));};
function qCap(v){const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);return Math.max(QS.min,Math.round(Math.min(v,qMax(),Math.sqrt(QS.budget/(w*h)))*100)/100);};
let PR=qCap(qMax());;renderer.setPixelRatio(PR);;
function setPR(v){v=qCap(Math.max(QS.min,v));if(Math.abs(v-PR)<0.01)return;PR=v;renderer.setPixelRatio(v);W0=0;};
function qTick(ms,now){
  if(QS.hd||(trans&&trans.type==='dive')||ms>250){QS.acc=0;QS.n=0;return;}
  QS.acc+=ms;QS.n++;if(QS.n<24)return;const avg=QS.acc/QS.n;QS.acc=0;QS.n=0;
  if(now-QS.t<1000)return;
  if(QS.chk){const c=QS.chk;QS.chk=null;if(avg>c.avg*0.9){QS.capped=true;QS.capT=now;setPR(c.pr);QS.t=now;}return;}
  if(QS.capped&&now-QS.capT>30000)QS.capped=false;
  if(avg>24&&!QS.capped&&PR>QS.min+0.01){QS.chk={avg,pr:PR};QS.fail=PR;QS.failT=now;QS.good=0;setPR(PR*0.85);QS.t=now;return;}
  if(avg<18.5){if(++QS.good>=3){QS.good=0;const lim=now-QS.failT<60000?QS.fail*0.92:99,nv=Math.min(PR*1.12,lim);if(nv>PR+0.01){setPR(nv);QS.t=now;}}}else QS.good=0;};
renderer.outputEncoding=T.sRGBEncoding;;
renderer.toneMapping=T.ACESFilmicToneMapping;;renderer.toneMappingExposure=1.15;;
renderer.setClearColor(0x000000,0);;
renderer.localClippingEnabled=true;;
stage.insertBefore(renderer.domElement,stage.firstChild);;
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();window.__ctxLost=(window.__ctxLost||0)+1;try{localStorage.setItem('exc-safe-gpu','1');}catch(x){}if(!document.getElementById('err'))stage.insertAdjacentHTML('beforeend','<div id="err">The graphics chip was reset by the device. Safe mode will be used after reload. <button type="button" onclick="location.reload()">Reload</button></div>');},false);renderer.domElement.addEventListener('webglcontextrestored',()=>{const e=document.getElementById('err');if(e&&/graphics chip/.test(e.textContent))e.remove();},false);;
const camera=new T.PerspectiveCamera(30,1.8,0.01,80);;
const camera2=new T.PerspectiveCamera(30,1.8,0.01,80),camU=new T.PerspectiveCamera(30,1.8,0.5,3000);;
/* cross-fade between two zoom levels: each world is drawn to its own target, then mixed (keeps zoom continuous, no cut) */
const RTO={format:T.RGBAFormat,encoding:T.sRGBEncoding};;let rtA=null,rtB=null;;
const compM=new T.ShaderMaterial({uniforms:{tA:{value:null},tB:{value:null},k:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D tA;uniform sampler2D tB;uniform float k;varying vec2 vU;void main(){gl_FragColor=mix(texture2D(tA,vU),texture2D(tB,vU),k);}',depthTest:false,depthWrite:false,blending:T.NoBlending});;
const compS=new T.Scene(),compC=new T.OrthographicCamera(-1,1,1,-1,0,1);;{const m=new T.Mesh(new T.PlaneGeometry(2,2),compM);m.frustumCulled=false;compS.add(m);};
const RTS=1,_bs=new T.Vector2(),RTM=renderer.capabilities.isWebGL2&&!!T.WebGLMultisampleRenderTarget;;/* zoom cross-fade at full resolution with anti-aliasing */
/* a world can be drawn over another one (its 'under' world, mapped by scale and offset), e.g. the lobe in the cut kidney */
let FRAMEN=0;
function drawW(W,cam){const U=W.under;if(!U){if(W.preDraw)W.preDraw(cam);renderer.render(W.scene,cam);return;}
  camU.fov=cam.fov;camU.aspect=cam.aspect;camU.position.copy(cam.position).sub(U.n).multiplyScalar(1/U.k).add(U.c);camU.quaternion.copy(cam.quaternion);
  camU.near=clamp(Math.abs(camU.position.z)*0.25,0.01,U.w.near);camU.far=U.w.far;camU.updateProjectionMatrix();
  if(U.pre)U.pre();if(U.w.preDraw)U.w.preDraw(camU);renderer.render(U.w.scene,camU);if(U.post)U.post();const ac=renderer.autoClear;renderer.autoClear=false;renderer.state.buffers.depth.setMask(true);renderer.clearDepth();if(W.preDraw)W.preDraw(cam);renderer.render(W.scene,cam);renderer.autoClear=ac;};await __Y(50,1179);
/* TABLET (2026-11-05): one full-resolution anti-aliased buffer, made when a zoom starts and freed when it ends (was two, kept for ever).
   The new world is drawn straight to the screen, then: screen x k + old world x (1 - k) = exactly the same mix as before. */
const mulM=new T.ShaderMaterial({uniforms:{k:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float k;void main(){gl_FragColor=vec4(0.,0.,0.,k);}',
  depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.ZeroFactor,blendDst:T.SrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.SrcAlphaFactor});
const addM=new T.ShaderMaterial({uniforms:{tA:{value:null},k:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D tA;uniform float k;varying vec2 vU;void main(){gl_FragColor=texture2D(tA,vU)*k;}',
  depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor});
const mulS=new T.Scene(),mixAddS=new T.Scene();{const q=new T.PlaneGeometry(2,2),a=new T.Mesh(q,mulM),b=new T.Mesh(q,addM);a.frustumCulled=b.frustumCulled=false;mulS.add(a);mixAddS.add(b);};
let rtIdle=0;
function rtNeed(){const sz=renderer.getDrawingBufferSize(_bs),w=Math.max(2,Math.round(sz.x*RTS)),h=Math.max(2,Math.round(sz.y*RTS));rtIdle=0;
  if(!rtA||rtA.width!==w||rtA.height!==h){if(rtA)rtA.dispose();const C=RTM?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget;rtA=new C(w,h,RTO);}};
function rtFree(){if(rtA&&++rtIdle>3){rtA.dispose();rtA=null;}};
function mixRender(sA,cA,sB,cB,k){rtNeed();renderer.setRenderTarget(rtA);renderer.clear();drawW(sA,cA);renderer.setRenderTarget(null);
  renderer.clear();drawW(sB,cB);const ac=renderer.autoClear;renderer.autoClear=false;mulM.uniforms.k.value=k;renderer.render(mulS,compC);
  addM.uniforms.tA.value=rtA.texture;addM.uniforms.k.value=1-k;renderer.render(mixAddS,compC);renderer.autoClear=ac;};

/* dark studio environment with soft boxes (gives wet, glossy highlights to organs) */
const ENV=(()=>{const pm=new T.PMREMGenerator(renderer),es=new T.Scene(),g=new T.SphereGeometry(20,32,16),p=g.attributes.position,col=[];
  const lo=new T.Color(0x05080b),hi=new T.Color(0x2a3540),c=new T.Color();
  for(let i=0;i<p.count;i++){c.copy(lo).lerp(hi,clamp(p.getY(i)/30+0.5,0,1));col.push(c.r,c.g,c.b);}
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  es.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
  [[-8,10,10,9,6,0xffffff],[10,4,-4,6,4,0xcfe9ff],[-10,-2,-6,5,8,0x3ef0ff],[9,-3,8,4,4,0xff7ad9]].forEach(a=>{const m=new T.Mesh(new T.PlaneGeometry(a[3],a[4]),new T.MeshBasicMaterial({color:a[5],side:T.DoubleSide}));m.position.set(a[0],a[1],a[2]);m.lookAt(0,0,0);es.add(m);});
  const t=pm.fromScene(es,0.04).texture;pm.dispose();return t;})();;
function mkScene(){const s=new T.Scene();s.environment=ENV;return s;};
function addLights(s,k){k=k||1;
  s.add(new T.HemisphereLight(0xdfefff,0x20140f,0.45*k));
  const key=new T.DirectionalLight(0xfff4e8,1.25*k);key.position.set(-2.5,4,5);s.add(key);
  const c=new T.DirectionalLight(0x5fe8ff,0.55*k);c.position.set(5,1.5,-3);s.add(c);
  const m=new T.DirectionalLight(0xff8ae0,0.35*k);m.position.set(-5,-2,-2);s.add(m);
  const f=new T.DirectionalLight(0xffffff,0.35*k);f.position.set(3,-1,6);s.add(f);};

/* ---------- materials ---------- */
const RIM_VS='varying vec3 vN;varying vec3 vV;\n#include <clipping_planes_pars_vertex>\nvoid main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mvPosition.xyz);gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}';;
const RIM_FS='uniform vec3 uCol;uniform vec3 uRim;uniform float uA;uniform float uB;uniform float uOp;varying vec3 vN;varying vec3 vV;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\nfloat f=1.0-abs(dot(normalize(vN),normalize(vV)));f=pow(f,1.7);gl_FragColor=vec4(mix(uCol,uRim,f),(uA+uB*f)*uOp);}';;
function rimMat(c,r,a,b,o){return new T.ShaderMaterial(Object.assign({uniforms:{uCol:{value:new T.Color(c)},uRim:{value:new T.Color(r)},uA:{value:a},uB:{value:b},uOp:{value:1}},vertexShader:RIM_VS,fragmentShader:RIM_FS,transparent:true,depthWrite:false,clipping:true},o||{}));};
function phys(hex,o){return new T.MeshPhysicalMaterial(Object.assign({color:lin(hex),roughness:0.45,metalness:0,clearcoat:0.4,clearcoatRoughness:0.3,envMapIntensity:0.9},o||{}));};
function std(hex,o){return new T.MeshStandardMaterial(Object.assign({color:lin(hex),roughness:0.5,metalness:0,envMapIntensity:0.7},o||{}));};
function basic(hex,o){return new T.MeshBasicMaterial(Object.assign({color:lin(hex)},o||{}));};

/* procedural textures: tileable fractal noise drawn on a canvas */
function noiseCanvas(N,base,oct,fn){const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),d=im.data,grids=[];
  for(let o=0;o<oct;o++){const n=base<<o,a=new Float32Array((n+1)*(n+1));for(let i=0;i<n;i++)for(let j=0;j<n;j++)a[i*(n+1)+j]=rand();
    for(let i=0;i<=n;i++){a[i*(n+1)+n]=a[i*(n+1)];a[n*(n+1)+i]=a[i];}grids.push([n,a]);}
  const sm=t=>t*t*(3-2*t);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0,amp=0.5,tot=0;
    for(const[n,a]of grids){const fx=x/N*n,fy=y/N*n,ix=fx|0,iy=fy|0,sx=sm(fx-ix),sy=sm(fy-iy),i0=iy*(n+1)+ix;
      const v0=a[i0]+(a[i0+1]-a[i0])*sx,v1=a[i0+n+1]+(a[i0+n+2]-a[i0+n+1])*sx;v+=amp*(v0+(v1-v0)*sy);tot+=amp;amp*=0.55;}
    const c3=fn(v/tot,x,y),k=(y*N+x)*4;d[k]=c3[0];d[k+1]=c3[1];d[k+2]=c3[2];d[k+3]=255;}
  g.putImageData(im,0,0);return c;};
function tex(c,rx,ry,srgb){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||rx||1);if(srgb!==false)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t;};
const gray=(v)=>{const g=Math.round(clamp(v,0,1)*255);return[g,g,g];};;
seed=31;;
const NZ_ORGAN=noiseCanvas(256,8,5,(v)=>gray(0.93+0.16*(v-0.5)));;
const NZ_FINE=noiseCanvas(256,32,3,(v)=>gray(0.55+0.9*(v-0.5)));;
const NZ_SPONGE=noiseCanvas(256,24,3,(v)=>gray(v<0.47?0.62:0.98));;
const NZ_GRAN=noiseCanvas(256,40,2,(v)=>gray(v>0.62?0.62:0.95+0.1*(v-0.5)));;

/* ---------- worlds ---------- */
const WORLDS={};;let CW=null;;
function world(name,o){const w=Object.assign({name,scene:mkScene(),unit:1,near:0.01,far:80,update(){},reset(){}},o);WORLDS[name]=w;return w;};

/* ---------- molecules (ball-and-stick, CPK colours, drawn enlarged) ---------- */
const AG=new T.SphereGeometry(1,20,14),BGe=new T.CylinderGeometry(1,1,1,10),GLOWT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.25,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();;
const AMt={};;[['C',0x3a3e44],['O',0xe0402f],['H',0xf4f4f0],['N',0x3a63e0],['P',0xf39c12]].forEach(([e,h])=>{AMt[e]=phys(h,{roughness:0.28,clearcoat:0.7,emissive:lin(h),emissiveIntensity:0.18});});;
const bondM=std(0xc9d0d8,{roughness:0.35,emissive:lin(0x404850),emissiveIntensity:0.3}),AR={C:1,O:0.94,H:0.62,N:0.98,P:1.1};;
const AAC=[0x5ad1c0,0xe8b84a,0xa985e6,0x5ea8ef,0xe07a6a,0x8fd16a].map(h=>phys(h,{roughness:0.35,clearcoat:0.6,emissive:lin(h),emissiveIntensity:0.15}));;
const blobM={aden:phys(0x7f6fe0,{emissive:lin(0x3a2f90),emissiveIntensity:0.5}),ribo:phys(0xe8e0c8,{emissive:lin(0x504a38),emissiveIntensity:0.4})};;
function spriteGlow(hex,s){const m=new T.Sprite(new T.SpriteMaterial({map:GLOWT,color:hex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.scale.setScalar(s);return m;};
function makeMol(type){const g=new T.Group();
  const A=(el,x,y,z,r,mat)=>{const m=new T.Mesh(AG,mat||AMt[el]);m.scale.setScalar(r||AR[el]);m.position.set(x,y,z);g.add(m);return m.position;};
  const B=(a,b)=>{const d=b.clone().sub(a),L=d.length(),m=new T.Mesh(BGe,bondM);m.scale.set(0.24,L,0.24);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(YAX,d.normalize());g.add(m);};
  if(type==='co2'){const c=A('C',0,0,0);B(c,A('O',-2.24,0,0));B(c,A('O',2.24,0,0));}
  else if(type==='h2o'){const o=A('O',0,0.3,0);B(o,A('H',1.24,-0.66,0));B(o,A('H',-1.24,-0.66,0));}
  else if(type==='o2'){B(A('O',-1.16,0,0),A('O',1.16,0,0));}
  else if(type==='nh3'){const n=A('N',0,0.44,0);for(let k=0;k<3;k++){const a=k*2.094;B(n,A('H',Math.cos(a)*1.36,-0.52,Math.sin(a)*1.36));}g.add(spriteGlow(0x7c7cff,6));}
  else if(type==='glc'){const P=[];for(let k=0;k<6;k++){const a=k*Math.PI/3;P.push(A(k===0?'O':'C',Math.cos(a)*1.76,k%2?0.44:-0.44,Math.sin(a)*1.76));}
    for(let k=0;k<6;k++)B(P[k],P[(k+1)%6]);
    [[1,-1.2],[2,1.2],[3,-1.2],[4,1.2]].forEach(([k,y])=>{const a=k*Math.PI/3;B(P[k],A('O',Math.cos(a)*3.2,P[k].y+y,Math.sin(a)*3.2,0.8));});
    const a5=5*Math.PI/3,c6=A('C',Math.cos(a5)*3.4,1.2,Math.sin(a5)*3.4);B(P[5],c6);B(c6,A('O',Math.cos(a5)*4.4,2.6,Math.sin(a5)*4.4,0.8));}
  else if(type==='pyr'){const c1=A('C',-2,0,0),c2=A('C',0,0.6,0),c3=A('C',2,0,0);B(c1,c2);B(c2,c3);B(c1,A('O',-2.9,1.6,0,0.85));B(c1,A('O',-3,-1.4,0,0.85));B(c2,A('O',0,2.6,0,0.85));}
  else if(type==='atp'){const a=A(null,-3.2,0,0,1.5,blobM.aden),r=A(null,-1,-0.4,0,1.05,blobM.ribo);B(a,r);let q=r;for(let k=0;k<3;k++){const p=A('P',1+k*1.9,(k%2?0.4:-0.4),0);B(q,p);q=p;}g.add(spriteGlow(0xffe14d,9));}
  else if(type==='hp'){A(null,0,0,0,0.9,phys(0xff4fd8,{emissive:lin(0xff4fd8),emissiveIntensity:1}));g.add(spriteGlow(0xff4fd8,6));}
  else if(type==='e'){A(null,0,0,0,0.7,phys(0x3ef0ff,{emissive:lin(0x3ef0ff),emissiveIntensity:1.2}));g.add(spriteGlow(0x3ef0ff,6));}
  else if(type==='prot'){const P=[];for(let k=0;k<7;k++)P.push(A(null,(k-3)*2.2,k%2?0.7:-0.7,Math.sin(k*1.3)*0.8,1.05,AAC[k%6]));for(let k=0;k<6;k++)B(P[k],P[k+1]);}
  else if(type.indexOf('aa')===0){A(null,0,0,0,1.05,AAC[+type.slice(2)%6]);}
  return g;};
class MolSys{
  constructor(scene,r){this.sc=scene;this.r=r;this.pool={};this.mv_=[];this.tm=[];this.time=0;this.first={};}
  get(type){const a=this.pool[type]||(this.pool[type]=[]);let g=a.find(o=>!o.userData.used);
    if(!g){g=makeMol(type);g.userData.gen=0;g.userData.type=type;a.push(g);this.sc.add(g);}
    g.userData.used=true;g.userData.gen++;g.visible=true;g.scale.setScalar(0.0001);g.rotation.set(rr(0,6),rr(0,6),rr(0,6));return g;}
  free(g){g.userData.used=false;g.visible=false;}
  mv(obj,pts,speed,o){const c=new T.CatmullRomCurve3(pts),m=Object.assign({obj,c,t:0,alive:true,grow:0.35,shrink:0.25,spin:rr(0.4,1.1),k:1},o||{});
    if(!m.dur)m.dur=Math.max(0.4,c.getLength()/speed);this.mv_.push(m);return m;}
  after(d,fn){this.tm.push({at:this.time+d,fn});}
  rec(key,g){if(!this.first[key])this.first[key]={o:g,gen:g.userData.gen,type:g.userData.type};}
  update(dt){this.time+=dt;
    if(this.tm.length){const due=this.tm.filter(x=>this.time>=x.at);if(due.length){this.tm=this.tm.filter(x=>this.time<x.at);due.forEach(x=>x.fn());}}
    for(const m of this.mv_){if(!m.alive)continue;m.t+=dt;const u=clamp(m.t/m.dur,0,1),uu=m.lin?u:ease(u)*0.35+u*0.65;m.c.getPointAt(uu,m.obj.position);
      let s=1;if(m.grow)s=Math.min(s,clamp(m.t/m.grow,0,1));if(m.shrink)s=Math.min(s,clamp((m.dur-m.t)/m.shrink,0,1));m.obj.scale.setScalar(Math.max(0.0001,s*this.r*m.k));
      if(!m.still){m.obj.rotation.y+=dt*m.spin;m.obj.rotation.x+=dt*m.spin*0.6;}
      if(u>=1){m.alive=false;if(m.end)m.end(m);else this.free(m.obj);}}
    this.mv_=this.mv_.filter(m=>m.alive);}
  clear(){this.mv_=[];this.tm=[];this.first={};Object.values(this.pool).forEach(a=>a.forEach(g=>this.free(g)));}
  anchor(key){return()=>{const f=this.first[key];if(!f)return undefined;if(f.o.userData.used&&f.o.userData.gen===f.gen)return f.o.position;
    /* the labelled molecule has gone: hand the label on to the youngest molecule of the same kind */
    let b=null;for(const m of this.mv_)if(m.alive&&m.obj.userData.type===f.type&&m.t/m.dur<0.9&&(!b||m.t<b.t))b=m;
    if(b){f.o=b.obj;f.gen=b.obj.userData.gen;return f.o.position;}return undefined;};}
};

/* ---------- labels (HTML, projected from 3D, neon leader lines) ---------- */
const labels=[];;let W0=0,H0=0;;
function label(html,anchors,dx,dy,cls){const el=document.createElement('div');el.className='lb'+(cls?' '+cls:'');el.innerHTML=html;labelsEl.appendChild(el);
  const arr=Array.isArray(anchors)?anchors:[anchors];
  const ln=arr.map(()=>{const g=document.createElementNS(SVGNS,'line'),l=document.createElementNS(SVGNS,'line'),c=document.createElementNS(SVGNS,'circle');g.setAttribute('class','g');c.setAttribute('r','3');leaders.appendChild(g);leaders.appendChild(l);leaders.appendChild(c);return{g,l,c,on:false};});
  const L={el,arr,ln,dx,dy,seen:false,dead:false,vis:false,bw:0,bh:0};labels.push(L);return L;};
function clearLabels(){labels.length=0;labelsEl.textContent='';leaders.textContent='';};
const pv=V();;
let lbN=0;;const lbQ=[],LBOBS=[],lbVis=[];;
function placeLabels(){const w=W0,h=H0,sc=clamp(w/1100,0.55,1.1),hideAll=trans&&trans.type==='dive';lbN++;lbQ.length=0;
  /* pass 1: maths only (no DOM writes) */
  for(const L of labels){if(L.dead)continue;
    const pts=[];let sx=0,sy=0,n=0,gone=false;
    for(const a of L.arr){const p=typeof a==='function'?a():a;if(p===undefined){pts.push(null);continue;}if(!p){gone=true;pts.push(null);continue;}
      pv.copy(p).project(camera);const x=(pv.x*0.5+0.5)*w,y=(0.5-pv.y*0.5)*h;
      if(pv.z>1||x<0||x>w||y<0||y>h){pts.push(null);continue;}pts.push([x,y]);sx+=x;sy+=y;n++;}
    if(gone&&L.seen)L.dead=true;
    const vis=n>0&&!L.dead&&!hideAll;lbQ.push(L,vis,pts,sx,sy,n);}
  /* pass 2: reads only (label sizes, and the boxes labels must keep clear of), so the page is laid out once per frame */
  for(let i=0;i<lbQ.length;i+=6){const L=lbQ[i];if(lbQ[i+1]&&(!L.bw||!L.vis||lbN%45===0)){L.bw=L.el.offsetWidth;L.bh=L.el.offsetHeight;}}
  if(lbN%12===1){LBOBS.length=0;const sr=stage.getBoundingClientRect();['#cap','#legend','#gauge','#quiz','#sort','#nums'].forEach(id=>{const e=document.querySelector(id);if(!e||e.hidden)return;const r=e.getBoundingClientRect();
    if(r.width<2||r.height<2||+getComputedStyle(e).opacity<0.05)return;LBOBS.push({x:r.left-sr.left+r.width/2,y:r.top-sr.top+r.height/2,w:r.width,h:r.height});});}
  /* labels that would overlap each other or the caption/legend are pushed apart (smoothly, so they do not jump) */
  lbVis.length=0;for(let i=0;i<lbQ.length;i+=6){const L=lbQ[i];if(!lbQ[i+1])continue;const n=lbQ[i+5];
    L.tx=clamp(lbQ[i+3]/n+L.dx*sc,L.bw/2+8,w-L.bw/2-8);L.ty=clamp(lbQ[i+4]/n+L.dy*sc,L.bh/2+8,h-L.bh/2-8);const fresh=!L.vis||L.ox==null;if(fresh){L.ox=0;L.oy=0;}L.sx=L.tx+L.ox;L.sy=L.ty+L.oy;L.fr=fresh;lbVis.push(L);}
  for(let it=0;it<12;it++){let moved=false;
    for(let a=0;a<lbVis.length;a++){const A=lbVis[a];
      for(let b=a+1;b<lbVis.length;b++){const B=lbVis[b],ox=(A.bw+B.bw)/2+6-Math.abs(A.sx-B.sx),oy=(A.bh+B.bh)/2+4-Math.abs(A.sy-B.sy);
        if(ox>0&&oy>0){moved=true;if(oy<=ox*1.5){const s=(A.sy<B.sy||(A.sy===B.sy&&a<b)?-1:1)*oy/2;A.sy+=s;B.sy-=s;}else{const s=(A.sx<B.sx?-1:1)*ox/2;A.sx+=s;B.sx-=s;}}}
      for(const R of LBOBS){const ox=(A.bw+R.w)/2+6-Math.abs(A.sx-R.x),oy=(A.bh+R.h)/2+6-Math.abs(A.sy-R.y);if(ox>0&&oy>0){moved=true;if(oy<=ox)A.sy+=(A.sy<R.y?-1:1)*oy;else A.sx+=(A.sx<R.x?-1:1)*ox;}}
      A.sx=clamp(A.sx,A.bw/2+8,w-A.bw/2-8);A.sy=clamp(A.sy,A.bh/2+8,h-A.bh/2-8);}
    if(!moved)break;}
  for(const L of lbVis){const k=L.fr?1:0.4;L.ox+=(L.sx-L.tx-L.ox)*k;L.oy+=(L.sy-L.ty-L.oy)*k;}
  /* pass 3: writes */
  for(let i=0;i<lbQ.length;i+=6){const L=lbQ[i],vis=lbQ[i+1],pts=lbQ[i+2];
    if(L.vis!==vis){L.vis=vis;L.el.classList.toggle('on',vis);if(!vis){L.ox=null;}}
    L.ln.forEach((o,j)=>{const on=vis&&!!pts[j];if(o.on!==on){o.on=on;o.l.classList.toggle('on',on);o.g.classList.toggle('on',on);o.c.classList.toggle('on',on);}});
    if(!vis)continue;L.seen=true;
    const bw=L.bw,bh=L.bh,cx=clamp(L.tx+L.ox,bw/2+8,w-bw/2-8),cy=clamp(L.ty+L.oy,bh/2+8,h-bh/2-8);
    L.el.style.transform='translate('+(cx-bw/2).toFixed(1)+'px,'+(cy-bh/2).toFixed(1)+'px)';
    pts.forEach((p,j)=>{if(!p)return;const o=L.ln[j],ex=clamp(p[0],cx-bw/2,cx+bw/2),ey=clamp(p[1],cy-bh/2,cy+bh/2);
      const x1=p[0].toFixed(1),y1=p[1].toFixed(1),x2=ex.toFixed(1),y2=ey.toFixed(1);
      o.l.setAttribute('x1',x1);o.l.setAttribute('y1',y1);o.l.setAttribute('x2',x2);o.l.setAttribute('y2',y2);
      o.g.setAttribute('x1',x1);o.g.setAttribute('y1',y1);o.g.setAttribute('x2',x2);o.g.setAttribute('y2',y2);
      o.c.setAttribute('cx',x1);o.c.setAttribute('cy',y1);});}};
function hl(keys){keys=[].concat(keys);document.querySelectorAll('#sbody .k.on').forEach(e=>{e.classList.remove('on');e.classList.add('done');});
  keys.forEach(k=>document.querySelectorAll('#sbody .k[data-k="'+k+'"]').forEach(e=>{e.classList.remove('done');e.classList.add('on');}));};
function cap(t){capEl.innerHTML=t;capEl.style.opacity=1;};

/* ---------- camera: scripted shots + zoom dives + user orbit/zoom ---------- */
let trans=null;;const camB={p:V(0,1,4),t:V(0,1,0)};;const user={yaw:0,pitch:0,zoom:1},userS={yaw:0,pitch:0,zoom:1};;
function setWorld(name){CW=WORLDS[name];camera.near=CW.near;camera.far=CW.far;camera.updateProjectionMatrix();};
function aspectFix(p,t){const asp=camera.aspect;if(asp<1.7)p.sub(t).multiplyScalar(Math.pow(1.7/asp,0.8)).add(t);return p;};

/* =========================================================
   WORLD 1: BODY (1 unit = 1 m). Glass figure faces +z; patient's right = -x.
   ========================================================= */
const WB=world('body',{unit:1,near:0.005,far:40});;
addLights(WB.scene,1);;
const human=new T.Group();;WB.scene.add(human);;
const shell=new T.Group();;await __Y(100,1179);human.add(shell);;
const bodyMat=rimMat(0x0a2230,0x46d9ff,0.035,0.5);;
const preMat=new T.MeshBasicMaterial({colorWrite:false,transparent:true});;
function part(geo,pos,rot,scl){[preMat,bodyMat].forEach((m,i)=>{const o=new T.Mesh(geo,m);o.position.set(pos[0],pos[1],pos[2]);if(rot)o.rotation.set(rot[0],rot[1],rot[2]);if(scl)o.scale.set(scl[0],scl[1],scl[2]);o.renderOrder=998+i;shell.add(o);});};
const TORSO=[[0,0.828],[0.06,0.832],[0.115,0.85],[0.152,0.88],[0.168,0.92],[0.172,0.96],[0.165,1.0],[0.152,1.045],[0.144,1.09],[0.147,1.14],[0.158,1.2],[0.171,1.27],[0.179,1.33],[0.181,1.38],[0.175,1.425],[0.152,1.462],[0.11,1.488],[0.068,1.502],[0.052,1.515]];;
const NECK=[[0,1.47],[0.05,1.475],[0.049,1.53],[0.047,1.56],[0,1.566]];;
const ARM=[[0,-0.585],[0.024,-0.575],[0.027,-0.545],[0.033,-0.47],[0.037,-0.39],[0.035,-0.33],[0.034,-0.3],[0.038,-0.27],[0.044,-0.17],[0.049,-0.07],[0.05,-0.02],[0.038,0.015],[0,0.03]];;
const LEG=[[0,0.055],[0.033,0.06],[0.035,0.1],[0.042,0.18],[0.052,0.28],[0.054,0.34],[0.048,0.43],[0.047,0.48],[0.054,0.53],[0.066,0.62],[0.078,0.72],[0.087,0.8],[0.09,0.86],[0.084,0.91],[0,0.94]];;
function torsoR(y){for(let i=1;i<TORSO.length;i++){if(y<=TORSO[i][1]){const a=TORSO[i-1],b=TORSO[i];return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);}}return 0.05;};
{const sph=new T.SphereGeometry(1,48,32),arm=lathe(ARM,32),leg=lathe(LEG,40);
  part(lathe(TORSO,64),[0,0,0],null,[1,1,0.62]);part(lathe(NECK,32),[0,0,0],null,[1,1,0.92]);
  /* realistic face: head scan (Lee Perry-Smith, Infinite-Realities, CC BY 3.0) + skull cap and back of head */
  {const po=40,io=po+HEAD_PB,no=io+HEAD_IB,q=new Int16Array(HEAD_BUF,po,HEAD_V*3),pos=new Float32Array(q.length),ix=new Uint16Array(HEAD_BUF,io,HEAD_NI),norm=new Int8Array(HEAD_BUF,no,HEAD_V*3);for(let i=0;i<q.length;i++){const k=i%3;pos[i]=HEAD_C[k]+q[i]/32767*HEAD_H[k];}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(norm,3,true));g.setIndex(new T.BufferAttribute(ix,1));
part(g,[0,1.613,0.016],null,[0.0395,0.0395,0.0395]);}
  for(const s of[-1,1]){part(sph,[s*0.178,1.418,-0.005],null,[0.063,0.051,0.054]);part(arm,[s*0.198,1.425,-0.005],[0,0,s*0.09],[1,1,0.95]);
    part(leg,[s*0.074,0,0],[0,0,-s*0.035],[1,1,0.92]);part(sph,[s*0.08,0.032,0.045],null,[0.036,0.03,0.105]);}
  /* neon floor rings */
  const rm=new T.MeshBasicMaterial({color:0x3ef0ff,transparent:true,opacity:0.35,depthWrite:false,blending:T.AdditiveBlending});
  [0.18,0.26,0.34].forEach((r,i)=>{const m=new T.Mesh(new T.RingGeometry(r,r+0.003,96),rm);m.rotation.x=-Math.PI/2;m.position.y=0.001;m.material=rm.clone();m.material.opacity=0.35-i*0.1;human.add(m);});};

/* organ materials: wet, glossy, mottled */
const tOrg=tex(NZ_ORGAN,3,3),tOrgB=tex(NZ_ORGAN,3,3,false),tFine=tex(NZ_FINE,6,6,false),tSponge=tex(NZ_SPONGE,5,5,false);;
function organ(hex,o){return phys(hex,Object.assign({map:tOrg,bumpMap:tOrgB,bumpScale:0.16,roughness:0.36,clearcoat:0.85,clearcoatRoughness:0.22,transparent:true},o||{}));};
const M={
  kidney:organ(0x8a2f26,{emissive:lin(0xff6a2a),emissiveIntensity:0}),
  adrenal:organ(0xd9a03a,{roughness:0.5}),
  tube:organ(0xead2b8,{bumpMap:tFine,bumpScale:0.2}),
  bladder:organ(0xd99a86,{opacity:0.55,depthWrite:false,clearcoat:0.9}),
  urineIn:std(0xf2cf34,{roughness:0.2,transparent:true,emissive:lin(0x7a5c00),emissiveIntensity:0.5}),
  lung:organ(0xdc9a92,{bumpMap:tSponge,bumpScale:0.9,roughness:0.6,clearcoat:0.35}),
  airway:organ(0xe8a49c,{bumpMap:tFine,bumpScale:0.15,opacity:0.75,depthWrite:false}),
  colon:organ(0xd3a088,{opacity:0.75,depthWrite:false}),
  small:organ(0xe0ab98,{opacity:0.75,depthWrite:false}),
  liver:organ(0x6e261f,{roughness:0.3,clearcoat:1,emissive:lin(0xff5a20),emissiveIntensity:0}),
  heart:organ(0x95302c),
  artery:organ(0xc42a2f,{bumpMap:tFine,bumpScale:0.15}),
  vein:organ(0x46479a,{bumpMap:tFine,bumpScale:0.15}),
  urea:std(0xff8a10,{roughness:0.3,emissive:lin(0xff5a00),emissiveIntensity:0.7}),
  nh3:std(0x8a8aff,{roughness:0.3,emissive:lin(0x5050ff),emissiveIntensity:1.1}),
  drop:std(0xf6d53e,{roughness:0.2,emissive:lin(0xb08a00),emissiveIntensity:1}),
  co2:std(0xb4bcc4,{roughness:0.5,emissive:lin(0x606870),emissiveIntensity:0.6}),
  faeces:std(0x7a5030,{roughness:0.75})
};;
Object.values(M).forEach(m=>{m.userData.base=m.opacity;});;
const G={abd:new T.Group(),dia:new T.Group(),brain:new T.Group(),head:new T.Group(),bone:new T.Group(),mus:new T.Group(),uri:new T.Group(),ves:new T.Group(),lung:new T.Group(),gut:new T.Group(),liver:new T.Group(),heart:new T.Group()};;
Object.values(G).forEach(g=>human.add(g));;

function kidneyGeo(){const g=new T.SphereGeometry(1,72,54),p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i);const y=p.getY(i),z=p.getZ(i);const tp=1+0.06*y;
    x+=Math.exp(-(y*y)/0.1)*Math.pow(Math.max(0,-x),1.6)*0.52;p.setXYZ(i,x*0.52*tp,y,z*0.3*tp);}
  g.computeVertexNormals();return g;};
function deform(g,f){const p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;};
const bladderGeo=()=>deform(new T.SphereGeometry(1,48,36),v=>{const f=v.y<0?1+0.3*v.y:1-0.06*v.y;v.set(v.x*f,v.y*0.9,v.z*f*0.92);});;
const lungGeo=()=>deform(new T.SphereGeometry(1,64,48),v=>{const w=0.6+0.4*Math.sqrt(clamp((1-v.y)/2,0,1));v.x*=w;v.z*=w;if(v.x<0)v.x*=0.5;if(v.y<-0.72)v.y=-0.72+(v.y+0.72)*0.35;
  /* oblique fissure groove */ const fz=v.y+0.55*v.z-0.05;v.multiplyScalar(1-0.05*Math.exp(-fz*fz/0.004));});;
/* ===== smooth tubes + smooth organic surfaces =====
   stube: a tube whose radius flares where it enters an organ or a parent vessel (a fillet, so no hard joint is seen);
   its ends are closed (round) or shown as a cut end (wall ring + lumen). sdfMesh: one smooth surface from a distance
   function, so branching ducts, cups and tubes merge with no seams (surface nets). */
function mergeRaw(geos){const keys=['position','normal','uv','color'].filter(k=>geos.every(g=>g.attributes[k])),arr={},idx=[];let off=0;keys.forEach(k=>{arr[k]=[];});
  geos.forEach(g=>{keys.forEach(k=>{const a=g.attributes[k].array;for(let i=0;i<a.length;i++)arr[k].push(a[i]);});const ix=g.index.array;for(let i=0;i<ix.length;i++)idx.push(ix[i]+off);off+=g.attributes.position.count;});
  const G=new T.BufferGeometry();keys.forEach(k=>G.setAttribute(k,new T.Float32BufferAttribute(arr[k],geos[0].attributes[k].itemSize)));G.setIndex(idx);return G;};
const CUTC=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'#3a3a3a');gr.addColorStop(0.58,'#4a4a4a');gr.addColorStop(0.64,'#f0f0f0');gr.addColorStop(0.9,'#d8d8d8');gr.addColorStop(1,'#bdbdbd');g.fillStyle=gr;g.fillRect(0,0,128,128);return c;})();;
const tCut=(()=>{const t=new T.CanvasTexture(CUTC);t.encoding=T.sRGBEncoding;return t;})(),cutMs=new Map();;
function cutEndMat(m){let c=cutMs.get(m);if(!c){c=new T.MeshPhysicalMaterial({map:tCut,color:m.color?m.color.clone():new T.Color(1,1,1),roughness:0.4,clearcoat:0.8,side:T.DoubleSide});cutMs.set(m,c);}return c;};
/* o: f0/f1 flare at start/end (0.5-1), l0/l1 flare length in radii, mid:[[u,flare,len]], c0/c1 'round'|'cut'|'open', rad radial segments, geo:true to return the geometry only */
function stube(pts,r,mat,grp,o){o=o||{};const c=pts.getPointAt?pts:new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:VA(p)),false,'centripetal');
  const L=c.getLength(),n=o.seg||Math.min(400,Math.max(24,Math.ceil(L/r*1.4))),rad=o.rad||16,f0=o.f0||0,f1=o.f1||0,l0=(o.l0||2.4)*r,l1=(o.l1||2.4)*r,r1=o.r1==null?r:o.r1,mid=o.mid||[];
  const R=u=>{const s=u*L,e=(1-u)*L;const q=(a)=>Math.exp(-a*a);let k=1+f0*q(s/l0)+f1*q(e/l1);for(const m of mid)k+=m[1]*q(((u-m[0])*L)/((m[2]||2.4)*r));return (r+(r1-r)*u)*k;};
  const g=new T.TubeGeometry(c,n,1,rad,false),p=g.attributes.position,nm=g.attributes.normal,P=V(),Tg=V(),v=V(),w=V(),du=1/n;
  for(let i=0;i<=n;i++){const u=i/n,ri=R(u),dr=(R(Math.min(1,u+du*0.5))-R(Math.max(0,u-du*0.5)))/(L*du);c.getPointAt(u,P);c.getTangentAt(u,Tg);
    for(let k=0;k<=rad;k++){const q=i*(rad+1)+k;v.fromBufferAttribute(p,q).sub(P);w.copy(v).normalize();v.copy(w).multiplyScalar(ri).add(P);p.setXYZ(q,v.x,v.y,v.z);w.addScaledVector(Tg,-dr).normalize();nm.setXYZ(q,w.x,w.y,w.z);}}
  const parts=[g];
  [[0,o.c0||'round'],[1,o.c1||'round']].forEach(([u,t])=>{if(t==='open')return;const P0=c.getPointAt(u),T0=c.getTangentAt(u).multiplyScalar(u?1:-1),re=R(u);
    if(t==='round'){const h=new T.SphereGeometry(1,rad,Math.max(6,rad>>1),0,Math.PI*2,0,Math.PI/2);h.applyMatrix4(new T.Matrix4().compose(P0,new T.Quaternion().setFromUnitVectors(YAX,T0),V(re,re,re)));parts.push(h);}
    else if(t==='cut'&&grp&&!o.geo){const d=new T.Mesh(new T.CircleGeometry(re,rad*2),cutEndMat(mat));d.position.copy(P0).addScaledVector(T0,-re*0.02);d.quaternion.setFromUnitVectors(ZAX,T0);grp.add(d);}});
  const G=parts.length>1?mergeRaw(parts):g;if(o.geo)return G;const m=new T.Mesh(G,mat);if(grp)grp.add(m);return m;};
/* distance-function helpers (any units) */
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*0.25;};;
const smax=(a,b,k)=>-smin(-a,-b,k);;
function sdCone(px,py,pz,a,b,ra,rb){const bx=b.x-a.x,by=b.y-a.y,bz=b.z-a.z,qx=px-a.x,qy=py-a.y,qz=pz-a.z,ll=bx*bx+by*by+bz*bz,t=Math.max(0,Math.min(1,(qx*bx+qy*by+qz*bz)/ll)),dx=qx-bx*t,dy=qy-by*t,dz=qz-bz*t;return Math.sqrt(dx*dx+dy*dy+dz*dz)-(ra+(rb-ra)*t);};
/* surface nets: one vertex per grid cell that the surface crosses, quads across every crossing edge; normals from the gradient */
function sdfMesh(f,b0,b1,h,colF){const nx=Math.ceil((b1.x-b0.x)/h)+1,ny=Math.ceil((b1.y-b0.y)/h)+1,nz=Math.ceil((b1.z-b0.z)/h)+1,F=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[id(i,j,k)]=f(b0.x+i*h,b0.y+j*h,b0.z+k*h);
  const cx=nx-1,cy=ny-1,cz=nz-1,vid=new Int32Array(cx*cy*cz).fill(-1),pos=[],nor=[],col=[],idx=[],cid=(i,j,k)=>i+cx*(j+cy*k),E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],C=new Float32Array(8),cl=new T.Color(),e=h*0.5;
  for(let k=0;k<cz;k++)for(let j=0;j<cy;j++)for(let i=0;i<cx;i++){let m=0;for(let c=0;c<8;c++){C[c]=F[id(i+(c&1),j+((c>>1)&1),k+((c>>2)&1))];if(C[c]<0)m|=1<<c;}if(m===0||m===255)continue;
    let sx=0,sy=0,sz=0,n=0;for(const[a,b]of E){const va=C[a],vb=C[b];if((va<0)===(vb<0))continue;const t=va/(va-vb);sx+=(a&1)+((b&1)-(a&1))*t;sy+=((a>>1)&1)+(((b>>1)&1)-((a>>1)&1))*t;sz+=((a>>2)&1)+(((b>>2)&1)-((a>>2)&1))*t;n++;}
    const x=b0.x+(i+sx/n)*h,y=b0.y+(j+sy/n)*h,z=b0.z+(k+sz/n)*h;vid[cid(i,j,k)]=pos.length/3;pos.push(x,y,z);
    const gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e),gl=Math.hypot(gx,gy,gz)||1;nor.push(gx/gl,gy/gl,gz/gl);if(colF){colF(x,y,z,cl);col.push(cl.r,cl.g,cl.b);}}
  const quad=(a,b,c,d)=>{if(a<0||b<0||c<0||d<0)return;const P=i=>V(pos[i*3],pos[i*3+1],pos[i*3+2]),pa=P(a),pc=P(c),nn=P(b).sub(P(d)).cross(pc.clone().sub(pa));
    const N=V(nor[a*3]+nor[c*3],nor[a*3+1]+nor[c*3+1],nor[a*3+2]+nor[c*3+2]);if(nn.dot(N)>0)idx.push(a,b,c,a,c,d);else idx.push(a,d,c,a,c,b);};
  for(let k=1;k<cz;k++)for(let j=1;j<cy;j++)for(let i=0;i<cx;i++)if((F[id(i,j,k)]<0)!==(F[id(i+1,j,k)]<0))quad(vid[cid(i,j-1,k-1)],vid[cid(i,j,k-1)],vid[cid(i,j,k)],vid[cid(i,j-1,k)]);
  for(let k=1;k<cz;k++)for(let j=0;j<cy;j++)for(let i=1;i<cx;i++)if((F[id(i,j,k)]<0)!==(F[id(i,j+1,k)]<0))quad(vid[cid(i-1,j,k-1)],vid[cid(i,j,k-1)],vid[cid(i,j,k)],vid[cid(i-1,j,k)]);
  for(let k=0;k<cz;k++)for(let j=1;j<cy;j++)for(let i=1;i<cx;i++)if((F[id(i,j,k)]<0)!==(F[id(i,j,k+1)]<0))quad(vid[cid(i-1,j-1,k)],vid[cid(i,j-1,k)],vid[cid(i,j,k)],vid[cid(i-1,j,k)]);
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));if(colF)G.setAttribute('color',new T.Float32BufferAttribute(col,3));G.setIndex(idx);return G;};

function tubeGeo(curve,segs,r,radial,bump){const g=new T.TubeGeometry(curve,segs,r,radial,false);
  if(bump){const p=g.attributes.position,P=V(),v=V();
    for(let i=0;i<=segs;i++){const u=i/segs;curve.getPointAt(u,P);const f=u<bump.end?1+0.16*Math.pow(Math.abs(Math.sin(u*Math.PI*bump.n)),0.6):1;
      for(let j=0;j<=radial;j++){const k=i*(radial+1)+j;v.fromBufferAttribute(p,k).sub(P).multiplyScalar(f).add(P);p.setXYZ(k,v.x,v.y,v.z);}}
    g.computeVertexNormals();}
  return g;};
const tube=(pts,r,mat,grp,seg)=>{const c=new T.CatmullRomCurve3(pts.map(VA));stube(c,r,mat,grp,{seg:seg||48,rad:12});return c;};;

/* kidneys: [0] patient's left (+x), [1] patient's right (-x, lower) */
const KG=kidneyGeo(),kid=[];;
[[1,0.072,1.135],[-1,-0.072,1.115]].forEach(([s,x,y])=>{const m=new T.Mesh(KG,M.kidney);m.scale.setScalar(0.055);m.position.set(x,y,-0.045);m.rotation.set(0,s>0?0.35:Math.PI-0.35,0.16);G.uri.add(m);kid.push({m,s});});;
human.updateMatrixWorld(true);;
const BC=V(0,0.895,0.012),ureter=[];;
/* 2026-11-05 (Sudhir: the ureter must not come out of the bottom of the kidney): it is the pelvis drawn out. It leaves the pelvis
   through the notch (hilum) beside the renal artery and vein, then turns down along the inner border to the bladder. */
kid.forEach(k=>{const s=k.s,KL=(x,y)=>k.m.localToWorld(V(x,y,0));
  const pts=[KL(-0.2,-0.05),KL(-0.34,-0.12),KL(-0.52,-0.32),KL(-0.57,-0.7),KL(-0.55,-1.05),V(s*0.05,0.99,-0.048),V(s*0.046,0.94,-0.034),V(s*0.023,0.906,-0.008)];
  k.upts=pts.slice(0,5);const uc=new T.CatmullRomCurve3(pts.concat([V(s*0.012,0.9,0)]),false,'centripetal');stube(uc,0.0042,M.tube,G.uri,{f1:0.9,l1:3,mid:[[kidCross(uc,k),0.7,2.6]],rad:14});
  ureter.push(new T.CatmullRomCurve3([k.m.localToWorld(V(0,0.15,0))].concat(pts,[V(0,0.9,0.012)])));
  k.mid=uc.getPointAt(0.42);
  /* adrenal gland cap on the upper pole */
  const ad=new T.Mesh(deform(new T.SphereGeometry(1,24,16),v=>{v.y=v.y>0?v.y*1.4:v.y*0.4;v.x*=1-0.3*v.y;}),M.adrenal);ad.scale.set(0.016,0.012,0.007);ad.position.copy(k.m.position).add(V(-s*0.008,0.052,0));ad.rotation.z=s*0.3;G.uri.add(ad);
  k.ha=k.m.localToWorld(V(-0.06,0.08,0.03));k.hv=k.m.localToWorld(V(-0.06,0.02,0.08));});;
/* where a vessel or duct passes through the kidney surface (u along the curve): a fillet goes there */
function kidCross(c,k){const p=V();let last=-1;for(let i=0;i<=200;i++){const u=i/200;k.m.worldToLocal(c.getPointAt(u,p));const ins=p.x>-0.25&&(p.x/0.52)*(p.x/0.52)+p.y*p.y+(p.z/0.3)*(p.z/0.3)<1;if(i&&ins!==last)return u;last=ins;}return 0.5;};
const BG=bladderGeo();;
const bladder=new T.Mesh(BG,M.bladder);;bladder.position.copy(BC);;bladder.renderOrder=2;;G.uri.add(bladder);;
const urineIn=new T.Mesh(BG,M.urineIn);;urineIn.renderOrder=1;;G.uri.add(urineIn);;
function setBladder(f){const s=0.032*(0.8+0.36*f),u=s*clamp(0.55+0.4*f,0,0.93);bladder.scale.setScalar(s);urineIn.scale.set(u,u*0.95,u);urineIn.position.set(BC.x,BC.y-(s-u)*0.7,BC.z);};
const urethraC=new T.CatmullRomCurve3([V(0,0.874,0.013),V(0,0.857,0.017),V(0,0.844,0.02),V(0,0.83,0.021)]);;
stube(urethraC,0.0036,M.tube,G.uri,{f0:0.8,l0:3,rad:14});;
const outC=new T.CatmullRomCurve3([V(0,0.893,0.012),V(0,0.872,0.013),V(0,0.857,0.017),V(0,0.844,0.02),V(0,0.83,0.021),V(0,0.795,0.023),V(0,0.76,0.024)]);;

/* lungs + airway, heart, liver */
const LG=lungGeo(),lungs=[];;await __Y(150,1179);
[1,-1].forEach(s=>{const m=new T.Mesh(LG,M.lung);m.position.set(s*0.077,1.315,-0.008);m.scale.set(0.068,0.118,0.072);if(s<0)m.rotation.y=Math.PI;m.userData.s0=m.scale.clone();G.lung.add(m);lungs.push(m);});;
/* airway: bronchi -> trachea (rings) -> larynx -> pharynx -> nasal cavity -> nostrils, or -> mouth over the tongue -> lips */
G.lung.add(new T.Mesh(tubeGeo(new T.CatmullRomCurve3([V(0,1.41,0.008),V(0,1.48,0.02),V(0,1.54,0.026)]),40,0.0085,14,{end:1,n:12}),M.airway));;
[1,-1].forEach(s=>stube([V(0,1.412,0.009),V(s*0.03,1.385,0),V(s*0.052,1.355,-0.004)],0.0058,M.airway,G.lung,{f0:0.55,f1:0.8,l1:3,rad:16}));;
const AIRB=[V(0,1.41,0.008),V(0,1.48,0.02),V(0,1.54,0.026),V(0,1.565,0.022),V(0,1.585,0.016),V(0,1.61,0.012)];;
const AIRN=sd=>[V(0,1.635,0.016),V(0,1.65,0.028),V(sd*0.005,1.645,0.05),V(sd*0.006,1.64,0.085),V(sd*0.012,1.633,0.106),V(sd*0.017,1.626,0.118),V(sd*0.02,1.61,0.15)];;
const AIRM=[V(0,1.6,0.02),V(0,1.611,0.04),V(0,1.6115,0.07),V(0,1.612,0.095),V(0,1.612,0.108),V(0,1.606,0.15)];;
const co2Path=[[1,AIRN(1)],[-1,AIRN(-1)],[1,AIRM],[-1,AIRN(1)]].map(([s,P])=>new T.CatmullRomCurve3([V(s*0.085,1.29,-0.01),V(s*0.052,1.355,-0.004),V(s*0.03,1.385,0)].concat(AIRB,P)));;
/* liver: tall right lobe whose top follows the right dome of the diaphragm, thin left lobe reaching over the stomach */
const liverM=new T.Mesh(deform(new T.SphereGeometry(1,80,56),v=>{const t=(v.x+1)/2;v.y*=1-0.62*t;if(v.y<0)v.y*=0.62;v.z*=1-0.3*t;v.y+=0.1*v.x*v.x;if(v.y<0)v.y+=0.25*t*Math.max(0,-v.y);}),M.liver);;
liverM.position.set(-0.03,1.157,0.03);;liverM.scale.set(0.115,0.064,0.062);;liverM.rotation.z=-0.1;;G.liver.add(liverM);;

/* large intestine (haustra) + small intestine coils */
const colonC=new T.CatmullRomCurve3([V(-0.085,0.95,0.045),V(-0.092,1.02,0.05),V(-0.086,1.085,0.056),V(-0.04,1.062,0.072),V(0.03,1.067,0.07),V(0.086,1.1,0.05),V(0.095,1.03,0.045),V(0.09,0.965,0.042),V(0.06,0.95,0.05),V(0.03,0.965,0.022),V(0.01,0.945,-0.04),V(0.004,0.905,-0.056),V(0,0.87,-0.054),V(0,0.845,-0.043),V(0,0.83,-0.03)]);;
G.gut.add(new T.Mesh(tubeGeo(colonC,220,0.017,14,{end:0.8,n:46}),M.colon));;
{const cp=new T.Mesh(new T.SphereGeometry(0.019,20,14),M.colon);cp.position.copy(colonC.getPointAt(0));G.gut.add(cp);
  seed=77;const pts=[];let a=0;for(let i=0;i<44;i++){a+=rr(0.9,1.6);const r=0.045+0.02*Math.sin(i*0.7);pts.push(V(Math.cos(a)*r*1.15,0.995+Math.sin(a)*r*0.75+(i/44-0.5)*0.03,0.035+0.018*Math.sin(i*1.9)));}
  stube(new T.CatmullRomCurve3(pts),0.0072,M.small,G.gut,{seg:400,rad:12});};

const A={mouth:V(0,1.612,0.112),nasal:V(0,1.662,0.07),pharynx:V(0,1.62,0.011),tongue:V(0.012,1.607,0.07),teeth:V(0.016,1.616,0.088),larynx:V(0,1.557,0.034),brain:V(0.045,1.735,0.04),hand:V(0.27,0.72,0.01),kid:[kid[0].m.position.clone().add(V(0.01,0,0.02)),kid[1].m.position.clone().add(V(-0.01,0,0.02))],ure:[kid[0].mid,kid[1].mid],
  bladder:BC.clone().add(V(-0.022,0.006,0.03)),urethra:V(0,0.842,0.02),urineOut:V(0,0.8,0.023),anus:V(0,0.815,-0.03),colon:V(0.06,1.075,0.07),
  lung:V(0.125,1.33,0.01),nose:V(0.016,1.62,0.15),liver:V(-0.085,1.18,0.075),heart:V(0.03,1.28,0.072),dia:V(-0.1,1.2,0.045),stomach:V(0.078,1.14,0.05),spleen:V(0.124,1.18,-0.04),panc:V(0.03,1.082,-0.002),gall:V(-0.056,1.122,0.085),oes:V(0.004,1.27,-0.02),aorta:V(0.013,1.02,-0.035),ivc:V(-0.022,1.02,-0.033),adrenal:kid[0].m.position.clone().add(V(-0.008,0.06,0)),
  thigh:V(-0.1,0.68,0.035)};;
const KC=kid.map(k=>k.m.position.clone()),LIV=liverM.position.clone().add(V(-0.02,0,0.01));;

/* urine drops */
const DN=80,dropI=new T.InstancedMesh(new T.SphereGeometry(1,12,10),M.drop,DN);;dropI.frustumCulled=false;;G.uri.add(dropI);;
const DR=[];;for(let i=0;i<DN;i++)DR.push({on:false,c:null,u:0,v:0,len:1,kind:0});;
const U={fill:0.45,prod:0,acc:0,side:0,allowVoid:true,voiding:false,vacc:0};;
const urLen=ureter.map(c=>c.getLength()),outLen=outC.getLength();;
function spawnDrop(side){const d=DR.find(x=>!x.on);if(!d)return;d.on=true;d.u=0;
  if(side===2){d.c=outC;d.len=outLen;d.v=0.075;d.kind=2;}else{d.c=ureter[side];d.len=urLen[side];d.v=0.1;d.kind=side;}};
function updUri(dt){
  if(U.prod>0){U.acc+=U.prod*dt;while(U.acc>=1){U.acc--;spawnDrop(U.side);U.side^=1;}}
  if(U.allowVoid&&!U.voiding&&U.fill>=1)U.voiding=true;
  if(U.voiding){U.vacc+=dt*7;while(U.vacc>=1){U.vacc--;spawnDrop(2);}U.fill-=dt*0.14;if(U.fill<=0.3)U.voiding=false;}
  DR.forEach((d,i)=>{let s=0;
    if(d.on){d.u+=d.v*dt/d.len;
      if(d.u>=1){d.on=false;if(d.kind<2)U.fill=Math.min(1.06,U.fill+0.02);}
      else{d.c.getPointAt(d.u,tmp);s=0.0052*clamp(d.u/0.04,0,1);if(d.kind===2)s*=clamp((1-d.u)/0.25,0,1);}}
    dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(Math.max(s,1e-5));dum.updateMatrix();dropI.setMatrixAt(i,dum.matrix);});
  dropI.instanceMatrix.needsUpdate=true;setBladder(U.fill);};

/* ===== blood vessels: arteries (red) and veins (blue). The same lines are the paths that blood particles follow ===== */
const HR=V(-0.004,1.318,0.042),HL=V(0.028,1.308,0.036);;
const legX=(s,y)=>s*(0.074+0.035*y),armX=(s,y)=>s*(0.198+0.0902*(1.425-y));;
const VS={aorta:[HL,V(0.02,1.36,0.03),V(0.008,1.405,0.01),V(0.012,1.405,-0.03),V(0.014,1.36,-0.045),V(0.013,1.25,-0.046),V(0.012,1.12,-0.042),V(0.011,1.0,-0.036),V(0.01,0.957,-0.035)],
  svc:[V(-0.012,1.43,0.02),V(-0.01,1.37,0.036),HR],ivc:[V(-0.022,0.957,-0.036),V(-0.022,1.1,-0.035),V(-0.021,1.245,-0.022),V(-0.012,1.29,0.004),HR],
  hepA:[V(0.012,1.2,-0.044),V(0,1.205,-0.012),V(-0.035,1.212,0.012)],hepV:[V(-0.045,1.23,0),V(-0.021,1.245,-0.022)]};;
const off=(a,d)=>a.map(p=>p.clone().add(d));;
[1,-1].forEach(s=>{
  VS['legA'+s]=[V(0.01,0.957,-0.035),V(s*0.035,0.92,-0.025),V(s*0.058,0.87,-0.012),V(legX(s,0.8)-s*0.012,0.8,0.022),V(legX(s,0.62)-s*0.016,0.62,0.014),V(legX(s,0.48),0.48,-0.02),V(legX(s,0.3),0.3,-0.012),V(legX(s,0.1),0.1,0),V(legX(s,0.04)+s*0.004,0.04,0.035)];
  VS['legV'+s]=off(VS['legA'+s].slice(3),V(-s*0.009,0,-0.006)).reverse().concat([V(s*0.05,0.87,-0.016),V(s*0.026-0.006,0.926,-0.03),VS.ivc[0]]);
  VS['armA'+s]=[V(s*0.01,1.405,0),V(s*0.06,1.43,0),V(s*0.14,1.43,-0.004),V(armX(s,1.38)-s*0.01,1.38,0.006),V(armX(s,1.2)-s*0.012,1.2,0.012),V(armX(s,1.0)-s*0.01,1.0,0.012),V(armX(s,0.88),0.88,0.008)];
  VS['armV'+s]=off(VS['armA'+s].slice(2),V(s*0.004,0,0.009)).reverse().concat([V(s*0.05,1.44,0.014),VS.svc[0]]);
  VS['car'+s]=[V(s*0.008,1.41,0),V(s*0.022,1.5,0.012),V(s*0.026,1.58,0.012),V(s*0.03,1.64,0)];
  VS['jug'+s]=[V(s*0.042,1.64,-0.004),V(s*0.036,1.58,0.008),V(s*0.032,1.5,0.014),V(s*0.02,1.44,0.02),VS.svc[0]];
  VS['pa'+s]=[HR,V(0.004,1.35,0.04),V(s*0.03,1.352,0.012),V(s*0.075,1.33,-0.004)];
  VS['pv'+s]=[V(s*0.075,1.3,-0.008),V(s*0.04,1.305,0.006),HL];});;
kid.forEach(k=>{const s=k.s;VS['renA'+s]=[V(0.013,k.ha.y+0.008,-0.042),V((0.013+k.ha.x)/2,k.ha.y+0.004,-0.04),k.ha];VS['renV'+s]=[k.hv,V((-0.022+k.hv.x)/2,k.hv.y+0.002,-0.018),V(-0.021,k.hv.y,-0.032)];});;
const VR={aorta:0.0085,svc:0.0075,ivc:0.0095,hepA:0.0028,hepV:0.0042,legA:0.0042,legV:0.005,armA:0.003,armV:0.0036,car:0.0032,jug:0.004,pa:0.0058,pv:0.005,renA:0.0032,renV:0.0038};;
const ART=/^(aorta|hepA|legA|armA|car|pv|renA)/;;
const VF={aorta:[0.6,0],svc:[0.3,0.5],ivc:[0.3,0.5],hepA:[0.9,0.7],hepV:[0.7,0.9],legA:[0.4,0],legV:[0,0.45],armA:[0.7,0],armV:[0,0.45],car:[0.7,0],jug:[0,0.45],pa:[0.5,0.7],pv:[0.7,0.5],renA:[0.9,0.8],renV:[0.8,0.9]};;
for(const k in VS){const b=k.replace(/-?1$/,''),fl=VF[b]||[0.5,0.5],c=new T.CatmullRomCurve3(VS[k],false,'centripetal'),kk=(b==='renA'||b==='renV')?kid.find(q=>b+q.s===k):null,o={f0:fl[0],f1:fl[1],l0:3,l1:3,rad:16};
  if(kk){if(b==='renA')o.f1=0;else o.f0=0;o.mid=[[kidCross(c,kk),0.7,2.6]];}{const hp=b==='hepA'||b==='hepV';if(hp&&!G.hep){M.hpa=M.artery.clone();M.hpv=M.vein.clone();G.hep=new T.Group();human.add(G.hep);}stube(c,VR[b],ART.test(k)?(hp?M.hpa:M.artery):(hp?M.hpv:M.vein),hp?G.hep:G.ves,o);}};
class Route{constructor(pts){const c=new T.CatmullRomCurve3(pts,false,'centripetal');this.L=c.getLength();this.n=Math.max(8,Math.ceil(this.L/0.006));this.P=c.getSpacedPoints(this.n);}
  at(d,o){const f=clamp(d/this.L,0,1)*this.n,i=Math.min(this.n-1,Math.floor(f));return o.copy(this.P[i]).lerp(this.P[i+1],f-i);}
  near(p){let b=0,bd=1e9;for(let i=0;i<=this.n;i++){const d=this.P[i].distanceToSquared(p);if(d<bd){bd=d;b=i;}}return b/this.n*this.L;}};
const cat=(...a)=>a.reduce((r,x)=>r.length?r.concat(x.slice(1)):x.slice(),[]);;
const R={tor:new Route(VS.ivc),hep:new Route(cat(VS.hepV,VS.ivc.slice(2))),aLiv:new Route(VS.aorta.slice(0,6).concat(VS.hepA,[LIV])),aTor:new Route(VS.aorta)};;
[1,-1].forEach(s=>{R['leg'+s]=new Route(cat(VS['legV'+s],VS.ivc));R['arm'+s]=new Route(cat(VS['armV'+s],VS.svc));R['head'+s]=new Route(cat(VS['jug'+s],VS.svc));
  R['pul'+s]=new Route(VS['pa'+s].concat([V(s*0.088,1.31,-0.008)],VS['pv'+s]));
  R['aLeg'+s]=new Route(cat(VS.aorta,VS['legA'+s]));R['aArm'+s]=new Route(cat(VS.aorta.slice(0,3),VS['armA'+s]));R['aHead'+s]=new Route(cat(VS.aorta.slice(0,3),VS['car'+s]));
  R['aRen'+s]=new Route(VS.aorta.slice(0,6).concat(VS['renA'+s],[KC[s>0?0:1]]));});;
/* skeletal muscles (striated, see-through so the vessels inside show) */
const striC=(()=>{const c=document.createElement('canvas');c.width=128;c.height=8;const g=c.getContext('2d');g.fillStyle='#dba39c';g.fillRect(0,0,128,8);g.fillStyle='#8e3a36';for(let i=0;i<16;i++)g.fillRect(i*8+rand()*2,0,2.5,8);return c;})();;
M.mus=organ(0xb8423c,{map:tex(striC,3,1),bumpMap:tex(striC,3,1,false),bumpScale:0.5,opacity:0.5,depthWrite:false,roughness:0.5,clearcoat:0.5});;M.mus.userData.base=0.5;;
function muscle(a,b,r,fz){const L=a.distanceTo(b),pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push([Math.max(0.0001,r*(0.14+0.86*Math.pow(Math.sin(Math.PI*t),0.6))),(t-0.5)*L]);}
  const g=lathe(pts,24);g.scale(1,1,fz||1);const m=new T.Mesh(g,M.mus);m.position.copy(a).lerp(b,0.5);m.quaternion.setFromUnitVectors(YAX,b.clone().sub(a).normalize());G.mus.add(m);};
[1,-1].forEach(s=>{const lx=y=>legX(s,y),ax=y=>armX(s,y);
  muscle(V(lx(0.84),0.84,0.03),V(lx(0.5),0.5,0.034),0.033,0.8);muscle(V(lx(0.84),0.84,-0.026),V(lx(0.52),0.52,-0.026),0.03,0.85);
  muscle(V(s*0.035,0.86,0.004),V(lx(0.58)-s*0.026,0.58,0),0.02);muscle(V(lx(0.46),0.46,-0.024),V(lx(0.2),0.2,-0.02),0.027,0.9);
  muscle(V(lx(0.44)+s*0.012,0.44,0.022),V(lx(0.12)+s*0.006,0.12,0.02),0.013);muscle(V(s*0.165,1.46,0),V(ax(1.32)+s*0.012,1.32,0),0.03,0.9);
  muscle(V(ax(1.34),1.34,0.016),V(ax(1.03),1.03,0.015),0.019);muscle(V(ax(1.36),1.36,-0.018),V(ax(1.04),1.04,-0.016),0.021);
  muscle(V(ax(1.0),1.0,0.004),V(ax(0.87),0.87,0),0.019);muscle(V(s*0.035,1.37,0.085),V(s*0.15,1.405,0.035),0.042,0.35);
  muscle(V(s*0.012,1.505,0.03),V(s*0.038,1.6,-0.01),0.009);muscle(V(s*0.07,0.96,-0.075),V(s*0.1,0.84,-0.05),0.045,0.7);});;
/* ===== more anatomy: hands with fingers, brain, mouth + nose interior, skeleton (shown in X-ray) ===== */
Object.assign(M,{brain:organ(0xd8a9a4,{bumpMap:tFine,bumpScale:0.35,roughness:0.4,clearcoat:0.75}),cortex:organ(0xffffff,{vertexColors:true,map:null,bumpMap:tFine,bumpScale:0.08,roughness:0.4,clearcoat:0.75}),
  nasal:phys(0xff8a3d,{transparent:true,opacity:0.42,depthWrite:false,emissive:lin(0xff6a1a),emissiveIntensity:0.35,roughness:0.3}),
  mucosa:organ(0xe48b88,{opacity:0.85}),air:phys(0xf2a8a6,{transparent:true,opacity:0.28,depthWrite:false,roughness:0.3}),
  tongue:organ(0xc65a63,{bumpMap:tSponge,bumpScale:0.5,roughness:0.45}),tooth:phys(0xf4eedf,{roughness:0.18,clearcoat:1,transparent:true}),
  gum:organ(0xe07e7f),cart:organ(0xe9dcc6,{opacity:0.7}),bone:organ(0xeee6d4,{roughness:0.55,clearcoat:0.3})});;
['nasal','mucosa','air','tooth','cart'].forEach(k=>{M[k].userData.base=M[k].opacity;});;
[M.bladder,M.colon,M.small,M.mus,M.airway,M.nasal,M.air,M.cart].forEach(m=>{m.userData.noDW=true;});;
function capG(r,L){const pts=[];for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;pts.push([Math.max(1e-4,r*Math.cos(a)),r*Math.sin(a)]);}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;pts.push([Math.max(1e-4,r*Math.cos(a)),L+r*Math.sin(a)]);}return lathe(pts,18);};
function seg(a,b,r,mat,grp){const m=new T.Mesh(capG(r,a.distanceTo(b)),mat);m.position.copy(a);m.quaternion.setFromUnitVectors(YAX,b.clone().sub(a).normalize());grp.add(m);return m;};await __Y(200,1179);
function partSeg(a,b,r){const g=capG(r,a.distanceTo(b)),q=new T.Quaternion().setFromUnitVectors(YAX,b.clone().sub(a).normalize());[preMat,bodyMat].forEach((m,i)=>{const o=new T.Mesh(g,m);o.position.copy(a);o.quaternion.copy(q);o.renderOrder=998+i;shell.add(o);});};
function ell(c,sc,mat,grp,rot){const m=new T.Mesh(SPH,mat);m.position.copy(c);m.scale.set(sc[0],sc[1],sc[2]);if(rot)m.rotation.set(rot[0],rot[1],rot[2]);grp.add(m);return m;};
const SPH=new T.SphereGeometry(1,32,24);;
/* hands (relaxed: palms face the thighs, thumbs forward), with digital arteries and veins to every finger tip */
const FING=[[0.027,0.07,0.0078],[0.009,0.078,0.0082],[-0.009,0.073,0.0078],[-0.025,0.058,0.0068]];;
[1,-1].forEach(s=>{const W=V(s*0.2503,0.848,0);
  {const o=[preMat,bodyMat].map((m,i)=>{const e=new T.Mesh(SPH,m);e.position.set(s*0.2545,0.8,0.002);e.scale.set(0.0145,0.05,0.04);e.rotation.z=s*0.09;e.renderOrder=998+i;shell.add(e);});}
  const tips=[];
  FING.forEach(([z,L,r])=>{const B=V(s*0.258,0.758,z),Md=B.clone().add(V(s*0.003,-L*0.55,0)),Tp=Md.clone().add(V(-s*0.006,-L*0.45,0));partSeg(B,Md,r);partSeg(Md,Tp,r*0.93);tips.push([B,Md,Tp,r]);});
  {const B=V(s*0.249,0.822,0.03),Md=V(s*0.251,0.792,0.045),Tp=V(s*0.247,0.767,0.053);partSeg(B,Md,0.0098);partSeg(Md,Tp,0.0088);tips.push([B,Md,Tp,0.0095]);}
  const PA=V(s*0.243,0.8,0.002),DV=V(s*0.262,0.81,0.002),aEnd=VS['armA'+s][VS['armA'+s].length-1],vEnd=VS['armV'+s][0];
  tube([[aEnd.x,aEnd.y,aEnd.z],[s*0.246,0.84,0.006],[PA.x,PA.y,PA.z]],0.0018,M.artery,G.ves,12);
  tube([[DV.x,DV.y,DV.z],[s*0.258,0.845,0.01],[vEnd.x,vEnd.y,vEnd.z]],0.002,M.vein,G.ves,12);
  tips.forEach(([B,Md,Tp])=>{const a=V(-s*0.0045,0,0),v=V(s*0.0045,0,0);
    tube([[PA.x,PA.y,PA.z],[B.x-s*0.004,B.y,B.z],[Md.x-s*0.0045,Md.y,Md.z],[Tp.x-s*0.004,Tp.y+0.006,Tp.z]],0.0011,M.artery,G.ves,20);
    tube([[DV.x,DV.y,DV.z],[B.x+s*0.004,B.y,B.z],[Md.x+s*0.0045,Md.y,Md.z],[Tp.x+s*0.004,Tp.y+0.007,Tp.z]],0.0012,M.vein,G.ves,20);
    /* finger bones: metacarpal + phalanges */
    seg(V(s*0.252,0.828,B.z*0.6),B,0.0028,M.bone,G.bone);seg(B.clone().add(V(0,-0.004,0)),Md,0.0025,M.bone,G.bone);seg(Md.clone().add(V(0,-0.003,0)),Tp.clone().add(V(0,0.006,0)),0.0022,M.bone,G.bone);});
  for(let k=0;k<8;k++)ell(V(s*(0.2505+(k%2?0.004:-0.003)),0.84-Math.floor(k/4)*0.009,0.014-(k%4)*0.009),[0.0045,0.0042,0.0045],M.bone,G.bone);});;
/* brain: two folded cerebral hemispheres, cerebellum, brain stem and spinal cord */
{seed=901;const GD=[];for(let i=0;i<7;i++)GD.push(V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize());const PH=GD.map(()=>rr(0,6.28));
  /* gyri and sulci: a network of narrow grooves (darker) between smooth rounded folds */
  [1,-1].forEach(s=>{const g=new T.SphereGeometry(1,256,180),p=g.attributes.position,col=new Float32Array(p.count*3),v=V(),n=V(),cg=new T.Color(0xe3b2aa).convertSRGBToLinear(),cs=new T.Color(0x6e3c44).convertSRGBToLinear(),c=new T.Color();
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);n.copy(v).normalize();let d=0;GD.forEach((q,k)=>{const x=Math.sin(12*n.dot(q)+PH[k])/0.42;d+=Math.exp(-x*x);});d=Math.min(1,d);
      v.multiplyScalar(1-0.05*d+0.012*Math.sin(5*n.x+3*n.y));if(v.x*s<0)v.x*=0.32;if(v.y<0&&v.z>-0.3)v.y*=1.18;p.setXYZ(i,v.x,v.y,v.z);c.copy(cg).lerp(cs,d*0.85);col.set([c.r,c.g,c.b],i*3);}
    g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();
    const m=new T.Mesh(g,M.cortex);m.position.set(s*0.028,1.702,0.017);m.scale.set(0.028,0.046,0.068);G.brain.add(m);});
  const cb=new T.Mesh(deform(new T.SphereGeometry(1,96,64),v=>{v.multiplyScalar(1+0.05*Math.abs(Math.sin(v.y*34)));if(Math.abs(v.x)<0.12)v.multiplyScalar(0.93);}),M.brain);cb.position.set(0,1.65,-0.027);cb.scale.set(0.046,0.023,0.026);G.brain.add(cb);
  tube([[0,1.675,0.0],[0,1.645,-0.008],[0,1.615,-0.022],[0,1.59,-0.03]],0.0085,M.brain,G.brain,24);
  tube([[0,1.59,-0.03],[0,1.5,-0.045],[0,1.3,-0.072],[0,1.1,-0.075]],0.0045,M.brain,G.brain,60);};
/* nose and mouth interior: nasal cavity with septum and conchae, hard + soft palate, tongue, teeth, pharynx, larynx with epiglottis, oesophagus */
{const sh=new T.Shape(),NP=[[0.112,1.632],[0.104,1.628],[0.07,1.627],[0.034,1.628],[0.028,1.64],[0.03,1.66],[0.04,1.668],[0.06,1.673],[0.08,1.669],[0.095,1.658],[0.106,1.645]];
  NP.forEach((p,i)=>i?sh.lineTo(-p[0],p[1]):sh.moveTo(-p[0],p[1]));
  const g=new T.ExtrudeGeometry(sh,{depth:0.02,bevelEnabled:true,bevelThickness:0.003,bevelSize:0.002,bevelSegments:3,curveSegments:8});g.rotateY(Math.PI/2);g.translate(-0.01,0,0);
  G.head.add(new T.Mesh(g,M.nasal));
  [1,-1].forEach(s=>{[[1.635,0.046,0.1,0.0027],[1.647,0.05,0.092,0.0023],[1.658,0.046,0.075,0.0018]].forEach(([y,z0,z1,r])=>{const c=seg(V(s*0.0095,y,z0),V(s*0.0095,y,z1),r,M.mucosa,G.head);c.scale.set(1,1,1);});});
  const pal=new T.Mesh(deform(new T.BoxGeometry(0.036,0.004,0.06,12,1,8),v=>{v.y+=0.004*(1-Math.pow(v.x/0.018,2));}),M.mucosa);pal.position.set(0,1.6235,0.062);G.head.add(pal);
  seg(V(0,1.6225,0.033),V(0,1.607,0.022),0.0035,M.mucosa,G.head);ell(V(0,1.6055,0.021),[0.0022,0.004,0.0022],M.mucosa,G.head);
  const tg=new T.Mesh(deform(new T.SphereGeometry(1,64,48),v=>{v.x*=1-0.35*Math.max(0,v.z);if(v.y>0)v.y*=0.75;if(v.z<0)v.y-=1.7*v.z*v.z;}),M.tongue);tg.position.set(0,1.6,0.06);tg.scale.set(0.023,0.011,0.038);G.head.add(tg);
  const archP=(sd,f)=>{const a=f*1.45;return[sd*0.0245*Math.pow(Math.sin(a),0.8),0.05+0.047*Math.cos(a),a];};
  const TS=[[0.0042,0.0095,0.0025],[0.004,0.009,0.0026],[0.0038,0.011,0.0038],[0.0035,0.008,0.0042],[0.0036,0.008,0.0044],[0.0048,0.0075,0.0052],[0.0047,0.0072,0.005],[0.0044,0.0068,0.0048]];
  [[1.6145,1],[1.6085,-1]].forEach(([y0,up])=>{[1,-1].forEach(sd=>{for(let i=0;i<8;i++){const[x,z,a]=archP(sd,(i+0.5)/8),t=TS[i],m=new T.Mesh(SPH,M.tooth);
      m.position.set(x,y0+up*t[1]/2,z);m.scale.set(t[0],t[1]/2,t[2]);m.rotation.y=sd*a;G.head.add(m);
      seg(V(x,y0+up*t[1]*0.4,z),V(x,y0+up*(t[1]+0.006),z),Math.min(t[0],t[2])*0.55,M.bone,G.bone);}});
    const gp=[];for(let i=0;i<=16;i++){const[x,z]=archP(i<8?-1:1,Math.abs(i-8)/8);gp.push([x,y0+up*0.0095,z]);}tube(gp,0.0028,M.gum,G.head,48);});
  tube([[0,1.662,0.03],[0,1.648,0.016],[0,1.62,0.011],[0,1.595,0.014],[0,1.578,0.02]],0.0085,M.air,G.head,32);
  tube([[0,1.54,0.026],[0,1.56,0.025],[0,1.576,0.022]],0.0105,M.cart,G.head,12);
  ell(V(0,1.584,0.015),[0.008,0.011,0.0018],M.cart,G.head,[-0.45,0,0]);
  tube([[0,1.567,0.004],[0,1.5,-0.004],[0,1.42,-0.012],[0,1.33,-0.018]],0.0055,M.mucosa,G.head,24);};
/* skeleton (visible in X-ray mode) */
{const B=M.bone,K=G.bone,sk=(a,b,r)=>seg(a,b,r,B,K),bl=(c,s3,rot)=>ell(c,s3,B,K,rot);
  bl(V(0,1.697,0.012),[0.06,0.07,0.08]);bl(V(0,1.632,0.072),[0.034,0.019,0.03]);
  [1,-1].forEach(s=>{const o=new T.Mesh(new T.TorusGeometry(0.016,0.003,8,32),B);o.position.set(s*0.031,1.676,0.084);K.add(o);sk(V(s*0.05,1.655,0.06),V(s*0.062,1.65,0.01),0.0035);});
  tube([[-0.058,1.645,0],[-0.052,1.592,0.01],[-0.035,1.584,0.06],[0,1.581,0.095],[0.035,1.584,0.06],[0.052,1.592,0.01],[0.058,1.645,0]],0.0045,B,K,48);
  const SPN=new T.CatmullRomCurve3([V(0,1.6,-0.02),V(0,1.5,-0.03),V(0,1.44,-0.05),V(0,1.3,-0.062),V(0,1.15,-0.058),V(0,1.05,-0.048),V(0,0.98,-0.052)]),CY=new T.CylinderGeometry(1,1,1,16);
  for(let k=0;k<24;k++){const u=(k+0.5)/24,p=SPN.getPointAt(u),tg=SPN.getTangentAt(u),r=k<7?0.009:k<19?0.0135+0.0035*(k-7)/12:0.02,m=new T.Mesh(CY,B);
    m.position.copy(p);m.quaternion.setFromUnitVectors(YAX,tg);m.scale.set(r,0.6*SPN.getLength()/24,r*0.85);K.add(m);sk(p.clone().add(V(0,0,-r)),p.clone().add(V(0,-0.01,-r-0.022)),0.003);
    if(k>=7){sk(p.clone().add(V(-r,0,-r*0.6)),p.clone().add(V(r,0,-r*0.6)).add(V(0.018,0,-0.006)),0.0025);sk(p.clone().add(V(r,0,-r*0.6)),p.clone().add(V(-r-0.018,0,-r*0.6-0.006)),0.0025);}}
  bl(V(0,0.925,-0.062),[0.033,0.05,0.014],[0.5,0,0]);
  for(let i=1;i<=12;i++){const yb=1.445-(i-1)*0.0265,a=torsoR(yb-0.03)*0.9,b=a*0.6,yf=yb-0.055-0.003*i,te=i<=7?2.85:i<=10?2.55-(i-8)*0.12:(i===11?1.75:1.45);
    [1,-1].forEach(s=>{const pts=[];for(let k=0;k<=14;k++){const th=0.22+(te-0.22)*k/14;pts.push([s*a*Math.sin(th),yb+(yf-yb)*th/Math.PI,-b*Math.cos(th)]);}tube(pts,0.0042,B,K,40);
      if(i<=10){const e=pts[14];tube([e,[s*(i<=7?0.012:0.05),i<=7?1.43-(i-1)*0.025:1.27-(i-8)*0.02,i<=7?0.1:0.095]],0.003,M.cart,K,8);}});}
  const st=new T.Mesh(new T.BoxGeometry(0.026,0.18,0.008),B);st.position.set(0,1.35,0.102);K.add(st);
  [1,-1].forEach(s=>{const ax=y=>armX(s,y),lx=y=>legX(s,y);
    tube([[s*0.012,1.445,0.088],[s*0.07,1.452,0.075],[s*0.13,1.458,0.03],[s*0.165,1.46,0]],0.004,B,K,24);bl(V(s*0.1,1.37,-0.085),[0.045,0.065,0.006],[0,s*0.35,0]);
    bl(V(s*0.168,1.425,0),[0.018,0.018,0.018]);sk(V(s*0.172,1.42,0),V(ax(1.005),1.005,0),0.0075);bl(V(ax(1.0),1.0,0),[0.02,0.01,0.012]);
    sk(V(ax(0.995),0.995,0.006),V(s*0.2503,0.857,0.008),0.0045);sk(V(ax(0.995),0.995,-0.006),V(s*0.2503,0.857,-0.008),0.004);
    bl(V(s*0.085,0.955,-0.025),[0.05,0.055,0.01],[0.2,s*0.6,-s*0.35]);
    tube([[s*0.085,0.88,0.02],[s*0.055,0.855,0.045],[s*0.01,0.85,0.055]],0.0055,B,K,16);tube([[s*0.08,0.875,-0.01],[s*0.065,0.838,0],[s*0.045,0.835,0.03],[s*0.01,0.85,0.055]],0.005,B,K,16);
    bl(V(s*0.085,0.875,0.005),[0.018,0.018,0.018]);sk(V(s*0.085,0.875,0.005),V(s*0.11,0.858,0),0.009);bl(V(s*0.118,0.865,-0.005),[0.012,0.012,0.012]);
    sk(V(s*0.11,0.85,0),V(lx(0.5),0.5,0),0.009);bl(V(lx(0.49),0.49,-0.002),[0.03,0.016,0.024]);bl(V(lx(0.49),0.495,0.032),[0.014,0.018,0.006]);
    bl(V(lx(0.465),0.465,0),[0.028,0.008,0.022]);sk(V(lx(0.46),0.46,0.004),V(lx(0.07),0.07,0.008),0.0075);sk(V(lx(0.45)+s*0.016,0.45,-0.008),V(lx(0.06)+s*0.018,0.055,-0.004),0.0035);
    bl(V(s*0.081,0.035,0.01),[0.022,0.016,0.035]);bl(V(s*0.08,0.025,-0.035),[0.014,0.016,0.022]);
    for(let j=0;j<5;j++)sk(V(s*(0.07+j*0.006),0.03,0.04),V(s*(0.062+j*0.01),0.012,0.12),0.003);});};
/* ===== diaphragm, heart, lower oesophagus, stomach, duodenum, pancreas, spleen, gall bladder ===== */
Object.assign(M,{dia:organ(0xffffff,{vertexColors:true,map:null,opacity:0.62,side:T.DoubleSide,roughness:0.5}),stom:organ(0xdba08a,{opacity:0.92}),spleen:organ(0x70293d,{roughness:0.32}),
  panc:organ(0xe8c48e,{bumpMap:tSponge,bumpScale:0.7,roughness:0.55}),gall:organ(0x5f8f3a,{opacity:0.88,roughness:0.25}),fat:organ(0xe9cf84,{roughness:0.5,opacity:0.7})});;
['dia','stom','gall','fat'].forEach(k=>{M[k].userData.base=M[k].opacity;});;M.dia.userData.noDW=true;;
/* tube whose radius changes along its length (radius list sampled evenly) */
function vtube(pts,rs,mat,grp,seg){const c=new T.CatmullRomCurve3(pts),n=seg||120,g=new T.TubeGeometry(c,n,1,28,false),p=g.attributes.position,P=V(),v=V();
  for(let i=0;i<=n;i++){const u=i/n,f=u*(rs.length-1),j=Math.min(rs.length-2,Math.floor(f)),r=rs[j]+(rs[j+1]-rs[j])*(f-j);c.getPointAt(u,P);
    for(let k=0;k<=28;k++){const q=i*29+k;v.fromBufferAttribute(p,q).sub(P).multiplyScalar(r).add(P);p.setXYZ(q,v.x,v.y,v.z);}}
  g.computeVertexNormals();const cap=(u,re)=>{const h=new T.SphereGeometry(1,28,10,0,Math.PI*2,0,Math.PI/2);h.applyMatrix4(new T.Matrix4().compose(c.getPointAt(u),new T.Quaternion().setFromUnitVectors(YAX,c.getTangentAt(u).multiplyScalar(u?1:-1)),V(re,re,re)));return h;};
  const m=new T.Mesh(mergeRaw([g,cap(0,rs[0]),cap(1,rs[rs.length-1])]),mat);grp.add(m);return m;};
/* diaphragm: two domes (right higher) with a pale central tendon on which the heart rests */
{const g=new T.RingGeometry(0.001,1,80,30),p=g.attributes.position,col=[],cm=new T.Color(0xa8463f).convertSRGBToLinear(),ct=new T.Color(0xe0d6c6).convertSRGBToLinear(),c=new T.Color();
  for(let i=0;i<p.count;i++){const u=p.getX(i),w=p.getY(i),r2=u*u+w*w,x=u*0.142,z=w*0.088,
      d=Math.max(0.118*Math.exp(-(((x+0.052)/0.05)**2+(z/0.06)**2)),0.106*Math.exp(-(((x-0.056)/0.05)**2+(z/0.06)**2)),0.1*Math.exp(-((x/0.05)**2+((z-0.015)/0.05)**2))),
      y=1.12+0.03*w+d*(1-r2*r2),te=Math.exp(-((x/0.04)**2+((z-0.012)/0.045)**2));p.setXYZ(i,x,y,z);c.copy(cm).lerp(ct,te);col.push(c.r,c.g,c.b);}
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();G.dia.add(new T.Mesh(g,M.dia));};
/* heart: ventricles (apex to the left, down, forward), two atria with auricles, coronary vessels in fat */
const heartG=new T.Group();;heartG.position.set(0.012,1.287,0.036);;heartG.rotation.set(-0.35,-0.2,0.6);;G.heart.add(heartG);;
{const ve=new T.Mesh(deform(new T.SphereGeometry(1,72,54),v=>{const k=v.y<0?1-0.55*Math.pow(-v.y,1.4):1;v.x*=k;v.z*=k;if(v.y<0)v.y*=1.35;v.multiplyScalar(1-0.05*Math.exp(-Math.pow((v.x*0.8-v.z*0.6)/0.12,2)));}),M.heart);
  ve.scale.set(0.038,0.042,0.032);heartG.add(ve);
  ell(V(-0.021,0.034,0.004),[0.024,0.02,0.022],M.heart,heartG);ell(V(0.016,0.036,-0.012),[0.022,0.018,0.02],M.heart,heartG);
  ell(V(-0.03,0.028,0.022),[0.012,0.008,0.006],M.heart,heartG,[0,0,0.6]);ell(V(0.03,0.03,0.016),[0.011,0.007,0.006],M.heart,heartG,[0,0,-0.5]);
  const ring=[];for(let k=0;k<=20;k++){const a=-0.4+k/20*4.2;ring.push([Math.cos(a)*0.039,0.017,Math.sin(a)*0.033]);}tube(ring.slice(0,11),0.0016,M.fat,heartG,40);tube(ring.slice(0,11),0.001,M.artery,heartG,40);
  const lad=[[0.006,0.02,0.031],[0.004,-0.005,0.029],[0.002,-0.03,0.022],[0,-0.052,0.008]];tube(lad,0.0016,M.fat,heartG,30);tube(lad,0.001,M.artery,heartG,30);
  tube([[0.006,0.02,-0.031],[0.004,-0.01,-0.028],[0,-0.045,-0.012]],0.0012,M.vein,heartG,20);};
/* lower oesophagus through the diaphragm into the stomach; stomach (fundus, body, antrum, pylorus); duodenum C-loop */
tube([[0,1.33,-0.018],[0.004,1.26,-0.02],[0.014,1.215,-0.012],[0.028,1.192,0]],0.0055,M.stom,G.abd,24);;
vtube([V(0.028,1.19,0),V(0.05,1.197,-0.002),V(0.072,1.19,0.008),V(0.078,1.15,0.028),V(0.065,1.112,0.042),V(0.04,1.092,0.05),V(0.012,1.088,0.048),V(-0.012,1.082,0.04)],[0.0065,0.022,0.03,0.029,0.025,0.018,0.012,0.0085],M.stom,G.abd);;
tube([[-0.012,1.082,0.04],[-0.035,1.075,0.03],[-0.042,1.045,0.012],[-0.032,1.015,0],[0,1.008,-0.006],[0.022,1.028,-0.01],[0.03,1.045,0]],0.0075,M.stom,G.abd,48);;
/* pancreas: head in the duodenal loop, body behind the stomach, tail touching the spleen */
vtube([V(-0.03,1.035,0.008),V(-0.01,1.06,0),V(0.025,1.085,-0.008),V(0.06,1.12,-0.009),V(0.092,1.178,-0.024)],[0.014,0.011,0.01,0.008,0.006],M.panc,G.abd,80);;
ell(V(0.106,1.196,-0.043),[0.017,0.05,0.03],M.spleen,G.abd,[0,0.6,0.35]);;
{const gb=ell(V(-0.056,1.128,0.072),[0.011,0.02,0.011],M.gall,G.abd,[0.6,0,0.2]);};
/* X-ray view: every organ drawn as a radiograph (dense = bright), bones brightest, air-filled lungs dark */
const XR_VS='varying float vF;void main(){vec4 p=vec4(position,1.0);vec3 nn=normal;\n#ifdef USE_INSTANCING\np=instanceMatrix*p;nn=mat3(instanceMatrix)*nn;\n#endif\nvec4 mv=modelViewMatrix*p;vF=abs(dot(normalize(normalMatrix*nn),normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}';;
const XR_FS='uniform vec3 uC;uniform float uD;uniform float uE;varying float vF;void main(){float a=uD*(mix(0.3,1.0,vF)+uE*pow(1.0-vF,2.0));gl_FragColor=vec4(uC*a,1.0);}';;
const xrMat=(d,e)=>new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(0.8,0.9,1.0)},uD:{value:d},uE:{value:e||0}},vertexShader:XR_VS,fragmentShader:XR_FS,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,side:T.DoubleSide});;
const XRM=new Map([[bodyMat,xrMat(0.012,1.6)],[M.bone,xrMat(0.32,0.9)],[M.tooth,xrMat(0.5,0.6)],[M.cart,xrMat(0.08,0.5)],[M.kidney,xrMat(0.07,0.4)],[M.liver,xrMat(0.07,0.4)],[M.heart,xrMat(0.08,0.4)],
  [M.brain,xrMat(0.04,0.4)],[M.dia,xrMat(0.025,0.5)],[M.stom,xrMat(0.035,0.4)],[M.spleen,xrMat(0.06,0.4)],[M.panc,xrMat(0.05,0.3)],[M.gall,xrMat(0.04,0.3)],[M.fat,xrMat(0.02,0.2)],[M.cortex,xrMat(0.04,0.4)],[M.mus,xrMat(0.025,0.3)],[M.artery,xrMat(0.05,0.3)],[M.vein,xrMat(0.05,0.3)],[M.lung,xrMat(0.012,0.6)],[M.colon,xrMat(0.03,0.4)],[M.small,xrMat(0.03,0.4)],
  [M.bladder,xrMat(0.05,0.4)],[M.urineIn,xrMat(0.04,0.2)],[M.tube,xrMat(0.04,0.3)],[M.adrenal,xrMat(0.05,0.3)],[M.airway,xrMat(0.03,0.6)],[M.tongue,xrMat(0.05,0.3)],[M.mucosa,xrMat(0.03,0.3)],[M.gum,xrMat(0.04,0.3)],[M.nasal,xrMat(0.008,0.8)],[M.air,xrMat(0.006,0.8)]]);;
let XRAY=false;;
function setXray(on){XRAY=on;WB.scene.traverse(o=>{if(!o.isMesh)return;if(on){const m=XRM.get(o.material);if(m){o.userData.m0=o.material;o.material=m;}}else if(o.userData.m0){o.material=o.userData.m0;o.userData.m0=null;}});
  G.bone.visible=on;stage.classList.toggle('xray',on);};
/* blood-borne particles: rest in a tissue, or travel along a chain of vessels */
let REG='tor';;
function bodyPoint(o){const r=rand();
  if(r<0.5){const y=rr(0.93,1.44),R0=torsoR(y)*0.82,a=rr(0,6.283),d=Math.sqrt(rand())*R0;REG='tor';return o.set(Math.cos(a)*d,y,Math.sin(a)*d*0.6);}
  if(r<0.8){const s=rand()<0.5?-1:1,y=rr(0.12,0.86);REG='leg'+s;return o.set(legX(s,y)+rr(-0.025,0.025),y,rr(-0.025,0.025));}
  if(r<0.95){const s=rand()<0.5?-1:1,y=rr(0.9,1.38);REG='arm'+s;return o.set(armX(s,y)+rr(-0.012,0.012),y,rr(-0.012,0.012));}
  const s=rand()<0.5?-1:1;REG='head'+s;return o.set(rr(-0.04,0.04),rr(1.6,1.72),rr(-0.03,0.04));};
const SPD=0.42,HOP=0.12,full=r=>({r,d0:0,d1:r.L});;
function veinLegs(p,reg){const r=R[reg]||R.tor,d=r.near(p);return[{a:p.clone(),b:r.at(d,V())},{r,d0:d,d1:r.L}];};
function artLegs(reg,p){const r=R[reg==='tor'?'aTor':'a'+reg[0].toUpperCase()+reg.slice(1)],d=r.near(p);return[{r,d0:0,d1:d},{a:r.at(d,V()),b:p.clone()}];};
const pul=()=>full(R['pul'+(rand()<0.5?1:-1)]);;
class RFlow{constructor(n,mat,size){this.I=new T.InstancedMesh(new T.SphereGeometry(1,10,8),mat,n);this.I.frustumCulled=false;human.add(this.I);this.size=size;
    this.P=[];for(let i=0;i<n;i++)this.P.push({st:0,p:V(),legs:null,li:0,d:0,end:null,ph:0,s:0,w:0,reg:'tor'});}
  free(){return this.P.find(x=>x.st===0);}
  count(st){let n=0;for(const q of this.P)if(q.st===st)n++;return n;}
  rest(p,w){const q=this.free();if(!q)return null;q.st=1;q.p.copy(p);q.s=0;q.ph=rr(0,6.28);q.w=w;q.reg=REG;return q;}
  go(q,legs,end){q.st=2;q.legs=legs;q.li=0;q.d=0;q.end=end||null;}
  clear(){this.P.forEach(q=>{q.st=0;});}
  update(dt,t,onRest){this.P.forEach((q,i)=>{let s=0;
      if(q.st===1){q.s=Math.min(1,q.s+dt*2.5);s=q.s;tmp.copy(q.p);tmp.x+=Math.sin(t*2+q.ph)*0.002;tmp.y+=Math.cos(t*1.7+q.ph)*0.002;q.w-=dt;if(q.w<=0&&onRest)onRest(q);}
      else if(q.st===2){q.s=Math.min(1,q.s+dt*2.5);q.d+=dt*(q.legs[q.li].r?SPD:HOP);
        while(q.st===2){const L=q.legs[q.li],len=L.r?L.d1-L.d0:L.a.distanceTo(L.b);if(q.d<len)break;q.d-=len;q.li++;if(q.li>=q.legs.length){q.st=0;if(q.end)q.end(q);}}
        if(q.st===2){const L=q.legs[q.li];if(L.r)L.r.at(L.d0+q.d,tmp);else tmp.copy(L.a).lerp(L.b,q.d/Math.max(1e-6,L.a.distanceTo(L.b)));s=q.s;}else if(q.st===1){tmp.copy(q.p);s=q.s;}}
      dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(Math.max(this.size*s,1e-5));dum.updateMatrix();this.I.setMatrixAt(i,dum.matrix);});
    this.I.instanceMatrix.needsUpdate=true;}};
const FU=new RFlow(170,M.urea,0.0078),FN=new RFlow(70,M.nh3,0.0075);;
const W={prod:0,acc:0,remove:false,level:0,arr:[0,0],nh3:0,nacc:0,circ:true};;
let liverGlow=0;;
function kidArrive(side){if(++W.arr[side]>=4){W.arr[side]=0;spawnDrop(side);}};
/* tissue -> vein -> heart -> lungs -> heart -> aorta -> (renal artery -> kidney) or (artery -> another tissue) */
function circulate(q){const lg=veinLegs(q.p,q.reg).concat([pul()]);
  if(W.remove&&rand()<0.9){const s=rand()<0.5?1:-1;FU.go(q,lg.concat([full(R['aRen'+s])]),()=>kidArrive(s>0?0:1));}
  else{const p=bodyPoint(V()),reg=REG;FU.go(q,lg.concat(artLegs(reg,p)),qq=>{qq.st=1;qq.p.copy(p);qq.reg=reg;qq.w=rr(2,5);});}};
function updW(dt,t){
  if(W.prod>0){W.acc+=W.prod*dt;while(W.acc>=1){W.acc--;FU.rest(bodyPoint(tmp2),W.remove?rr(0.3,1.2):rr(1,4));}}
  if(W.nh3>0){W.nacc+=W.nh3*dt;while(W.nacc>=1){W.nacc--;const p=bodyPoint(V()),reg=REG,q=FN.free();if(!q)break;q.p.copy(p);
    /* ammonia: tissue -> veins -> heart -> lungs -> heart -> aorta -> liver; urea: liver -> hepatic vein -> heart -> lungs -> heart -> renal artery -> kidney */
    FN.go(q,veinLegs(p,reg).concat([pul(),full(R.aLiv)]),()=>{liverGlow=1;const u=FU.free();if(u&&rand()<0.85){const s=rand()<0.5?1:-1;u.p.copy(LIV);FU.go(u,[full(R.hep),pul(),full(R['aRen'+s])],()=>kidArrive(s>0?0:1));}});}}
  FU.update(dt,t,q=>{if(W.circ)circulate(q);else q.w=1;});FN.update(dt,t);
  W.level+=((FU.count(1)+FU.count(2))/120-W.level)*Math.min(1,dt*2.5);};

/* faeces */
const PN=6,pel=new T.InstancedMesh(new T.SphereGeometry(1,14,10),M.faeces,PN);;pel.frustumCulled=false;;G.gut.add(pel);;
const PE=[];;for(let i=0;i<PN;i++)PE.push({on:false,u:0});;
let pelRate=0,pelAcc=0;;const DOWN=V(0,-1,0);;await __Y(250,1179);
function updPel(dt){
  if(pelRate>0){pelAcc+=pelRate*dt;while(pelAcc>=1){pelAcc--;const p=PE.find(x=>!x.on);if(p){p.on=true;p.u=0.6;}}}
  PE.forEach((p,i)=>{let s=0,tg=DOWN;
    if(p.on){p.u+=dt*0.075;if(p.u>1.12)p.on=false;else{
      if(p.u<=1){colonC.getPointAt(p.u,tmp);tg=colonC.getTangentAt(p.u);}else{colonC.getPointAt(1,tmp);tmp.y-=(p.u-1)*0.35;}
      s=0.0105*clamp((p.u-0.6)/0.03,0,1)*(p.u>1?clamp(1-(p.u-1)/0.12,0,1):1);}}
    dum.position.copy(tmp);dum.quaternion.setFromUnitVectors(YAX,tg);dum.scale.set(Math.max(s,1e-5),Math.max(s*1.7,1e-5),Math.max(s,1e-5));dum.updateMatrix();pel.setMatrixAt(i,dum.matrix);});
  pel.instanceMatrix.needsUpdate=true;};

/* breathing + CO2 out */
const CN=40,co2I=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M.co2,CN);;co2I.frustumCulled=false;;G.lung.add(co2I);;
const CP=[];;for(let i=0;i<CN;i++)CP.push({on:false,u:0,side:0});;
let co2On=false,co2Acc=0,breathT=0,co2Side=0;;
function updLung(dt){
  breathT+=dt;const ph=(breathT%4.6)/4.6,inf=ph<0.42?ease(ph/0.42):1-ease((ph-0.42)/0.58);
  lungs.forEach(m=>{const s0=m.userData.s0,k=1+0.05*inf;m.scale.set(s0.x*k,s0.y*(1+0.035*inf),s0.z*k);});
  if(co2On&&ph>0.42){co2Acc+=dt*9;while(co2Acc>=1){co2Acc--;const c=CP.find(x=>!x.on);if(c){c.on=true;c.u=0;c.side=co2Side;co2Side^=1;}}}
  CP.forEach((c,i)=>{let s=0;if(c.on){c.u+=dt*0.33;if(c.u>=1)c.on=false;else{co2Path[c.side].getPointAt(c.u,tmp);s=0.0065*clamp(c.u/0.05,0,1)*clamp((1-c.u)/0.12,0,1);}}
    dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(Math.max(s,1e-5));dum.updateMatrix();co2I.setMatrixAt(i,dum.matrix);});
  co2I.instanceMatrix.needsUpdate=true;};

/* zoom-target marker (pulsing neon ring that faces the camera) */
const ring=new T.Mesh(new T.RingGeometry(0.02,0.0235,64),new T.MeshBasicMaterial({color:0x3ef0ff,transparent:true,opacity:0,depthTest:false,blending:T.AdditiveBlending}));;ring.renderOrder=1000;;WB.scene.add(ring);;
let ringOn=0;;
/* organ focus: dim what is not being taught */
G.mus.visible=true;;G.bone.visible=false;;const FO={abd:{g:G.abd,mats:[M.stom,M.spleen,M.panc,M.gall]},dia:{g:G.dia,mats:[M.dia]},brain:{g:G.brain,mats:[M.brain,M.cortex]},head:{g:G.head,mats:[M.nasal,M.mucosa,M.air,M.tongue,M.tooth,M.gum,M.cart]},mus:{g:G.mus,mats:[M.mus]},uri:{g:G.uri,mats:[M.kidney,M.tube,M.bladder,M.urineIn,M.adrenal]},ves:{g:G.ves,mats:[M.artery,M.vein]},lung:{g:G.lung,mats:[M.lung,M.airway]},gut:{g:G.gut,mats:[M.colon,M.small,M.faeces]},liver:{g:G.liver,mats:[M.liver]},heart:{g:G.heart,mats:[M.heart,M.fat]}};;
if(G.hep){XRM.set(M.hpa,XRM.get(M.artery));XRM.set(M.hpv,XRM.get(M.vein));FO.hep={g:G.hep,mats:[M.hpa,M.hpv]};};
for(const k in FO){FO[k].cur=FO[k].tgt=0;};
function showOrgans(o,instant){for(const k in FO){FO[k].tgt=o[k]!=null?o[k]:0;if(instant)FO[k].cur=FO[k].tgt;}if(FO.hep&&o.hep==null){const l=FO.liver.tgt;FO.hep.tgt=l*clamp((l-0.15)/0.2,0,1);if(instant)FO.hep.cur=FO.hep.tgt;}if(FO.por&&o.por==null){FO.por.tgt=Math.max(FO.gut.tgt,FO.liver.tgt,FO.abd.tgt);if(instant)FO.por.cur=FO.por.tgt;}};
function updFocus(dt){for(const k in FO){const f=FO[k];f.cur+=(f.tgt-f.cur)*Math.min(1,dt*3);f.g.visible=f.cur>0.02;f.mats.forEach(m=>{m.opacity=(m.userData.base==null?1:m.userData.base)*f.cur;m.depthWrite=f.cur>0.9&&!m.userData.noDW;});}};
let kGlow=0;;
WB.reset=()=>{FU.clear();FN.clear();Object.assign(W,{prod:0,acc:0,remove:false,level:0,arr:[0,0],nh3:0,nacc:0,circ:true});
  Object.assign(U,{prod:0,acc:0,voiding:false,vacc:0,allowVoid:true,fill:0.45,side:0});DR.forEach(d=>{d.on=false;});
  pelRate=0;pelAcc=0;PE.forEach(p=>{p.on=false;});co2On=false;co2Acc=0;breathT=0;CP.forEach(c=>{c.on=false;});
  kGlow=0;liverGlow=0;M.kidney.emissiveIntensity=0;M.liver.emissiveIntensity=0;ringOn=0;showOrgans({},true);};;
WB.update=(dt,t)=>{updW(dt,t);updUri(dt);if(FO.gut.cur>0.02)updPel(dt);if(FO.lung.cur>0.02)updLung(dt);updFocus(dt);
  M.kidney.emissiveIntensity+=(kGlow*(0.8+0.2*Math.sin(t*3))-M.kidney.emissiveIntensity)*Math.min(1,dt*3);
  {const ph=(t%0.86)/0.86,b=ph<0.15?Math.sin(ph/0.15*Math.PI):ph>0.3&&ph<0.42?0.45*Math.sin((ph-0.3)/0.12*Math.PI):0;heartG.scale.setScalar(1-0.045*b);}liverGlow=Math.max(0,liverGlow-dt*0.8);M.liver.emissiveIntensity+=(liverGlow*0.35-M.liver.emissiveIntensity)*Math.min(1,dt*4);
  ring.material.opacity+=((ringOn?0.55+0.35*Math.sin(t*5):0)-ring.material.opacity)*Math.min(1,dt*5);ring.quaternion.copy(camera.quaternion);
  if(ringOn)ring.scale.setScalar(1+0.12*Math.sin(t*5));};;
WB.reset();;

/* =========================================================
   WORLD 2: TISSUE (1 unit = 10 micrometres)
   A block of body cells cut open at z = 0. One blood capillary runs through it;
   the capillary wall is cut lengthwise, so the red blood cells inside show.
   The cells press right against the capillary wall (contact, not a gap).
   ========================================================= */
seed=-255763887;/* lean: unused world code removed */
const CLIP=[new T.Plane(V(0,0,-1),0)];;
seed=199072415;/* lean: unused world code removed */


/* =========================================================
   MODULE 2 ADDITIONS TO THE BODY WORLD
   new molecules, hepatic portal + splenic veins, bile ducts, coloured blood-borne particles,
   and ORGAN FOCUS: an organ slides out of the glass body, grows, turns, and later goes back.
   ========================================================= */
[['Na',0xab5cf2],['Cl',0x2fd84a],['Fe',0xc8642a]].forEach(([e,h])=>{AMt[e]=phys(h,{roughness:0.28,clearcoat:0.7,emissive:lin(h),emissiveIntensity:0.25});});;
Object.assign(AR,{Na:1.3,Cl:1.75,Fe:1.2});;
const HBM={a:phys(0xd24a3c,{roughness:0.5,clearcoat:0.4,bumpMap:tFine,bumpScale:0.3}),b:phys(0x9a2b3c,{roughness:0.5,clearcoat:0.4,bumpMap:tFine,bumpScale:0.3}),h:phys(0xff3020,{emissive:lin(0xff2010),emissiveIntensity:0.6})};;
makeMol=(base=>type=>{const g=new T.Group();
  const A=(el,x,y,z,r,mat)=>{const m=new T.Mesh(AG,mat||AMt[el]);m.scale.setScalar(r||AR[el]);m.position.set(x,y,z);g.add(m);return m.position;};
  const B=(a,b)=>{const d=b.clone().sub(a),L=d.length(),m=new T.Mesh(BGe,bondM);m.scale.set(0.24,L,0.24);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(YAX,d.normalize());g.add(m);};
  const ring=(cx,cy,n,r,els,a0)=>{const P=[];for(let k=0;k<n;k++){const a=a0+k*2*Math.PI/n;P.push(A(els[k],cx+Math.cos(a)*r,cy+Math.sin(a)*r,0));}for(let k=0;k<n;k++)B(P[k],P[(k+1)%n]);return P;};
  const out=(p,cx,cy,d,el,h)=>{const v=V(p.x-cx,p.y-cy,0).normalize(),q=A(el,p.x+v.x*d,p.y+v.y*d,0);B(p,q);if(h)B(q,A('H',q.x+v.x*0.95+v.y*0.5,q.y+v.y*0.95-v.x*0.5,0));return q;};
  /* tetrapyrrole chain (biliverdin green / bilirubin yellow) or ring round iron (haem) */
  const pyr4=(glow,closed)=>{const C=[],N=[];
    for(let k=0;k<4;k++){let cx,cy,a0;if(closed){const a=k*Math.PI/2;cx=Math.cos(a)*2.95;cy=Math.sin(a)*2.95;a0=a+Math.PI;}else{cx=-5.4+k*3.6;cy=k%2?0.85:-0.85;a0=k%2?Math.PI/2:-Math.PI/2;}
      const P=ring(cx,cy,5,1.2,['N','C','C','C','C'],a0);N.push(P[0]);C.push([P[1],P[4],cx,cy]);
      out(P[2],cx,cy,1.5,'C');out(P[3],cx,cy,1.5,'C');}
    for(let k=0;k<(closed?4:3);k++){const a=C[k][0],b=C[(k+1)%4][1],m=A('C',(a.x+b.x)/2+(closed?Math.cos((k+0.5)*Math.PI/2)*0.7:0),(a.y+b.y)/2+(closed?Math.sin((k+0.5)*Math.PI/2)*0.7:(k%2?-0.9:0.9)),0);B(a,m);B(m,b);}
    if(closed){const fe=A('Fe',0,0,0);N.forEach(n=>B(n,fe));}else{out(C[0][1],C[0][2],C[0][3],1.3,'O');out(C[3][0],C[3][2],C[3][3],1.3,'O');}
    if(glow)g.add(spriteGlow(glow,closed?13:15));};
  if(type==='urea'){const c=A('C',0,0,0);B(c,A('O',0,1.95,0));[-1,1].forEach(s=>{const n=A('N',s*1.75,-1.0,0);B(c,n);B(n,A('H',s*2.75,-0.45,0));B(n,A('H',s*1.85,-2.25,0));});g.add(spriteGlow(0xff8a10,7));}
  else if(type==='na'){A('Na',0,0,0);g.add(spriteGlow(0xab5cf2,5));}
  else if(type==='cl'){A('Cl',0,0,0);g.add(spriteGlow(0x2fd84a,6));}
  else if(type==='fe'){A('Fe',0,0,0);g.add(spriteGlow(0xc8642a,5));}
  else if(type==='vitc'){const P=ring(0,0,5,1.2,['O','C','C','C','C'],Math.PI/2);out(P[1],0,0,1.3,'O');out(P[2],0,0,1.4,'O',1);out(P[3],0,0,1.4,'O',1);
    const c5=out(P[4],0,0,1.5,'C'),c6=A('C',c5.x+0.4,c5.y+1.5,0);B(c5,c6);const o5=A('O',c5.x+1.4,c5.y-0.5,0);B(c5,o5);B(o5,A('H',o5.x+0.9,o5.y-0.4,0));const o6=A('O',c6.x+1.3,c6.y+0.6,0);B(c6,o6);B(o6,A('H',o6.x+0.95,o6.y-0.3,0));g.add(spriteGlow(0x7ff0c8,9));}
  else if(type==='vitb'){const P=ring(0,0,6,1.4,['N','C','C','C','C','C'],Math.PI/2);const c=out(P[2],0,0,1.5,'C'),o=A('O',c.x-0.2,c.y-1.35,0),n=A('N',c.x+1.35,c.y+0.5,0);B(c,o);B(c,n);B(n,A('H',n.x+0.9,n.y-0.45,0));B(n,A('H',n.x+0.3,n.y+0.95,0));g.add(spriteGlow(0xff6fa8,9));}
  else if(type==='bv')pyr4(0x3cdc5a,false);
  else if(type==='br')pyr4(0xffd21f,false);
  else if(type==='heme')pyr4(0xff3020,true);
  else if(type==='hb'){[[1.6,1.3,1.1,'a'],[-1.6,-1.3,1.1,'a'],[1.6,-1.3,-1.1,'b'],[-1.6,1.3,-1.1,'b']].forEach(([x,y,z,k])=>{const m=new T.Mesh(AG,HBM[k]);m.position.set(x,y,z);m.scale.set(2.3,2.0,2.1);g.add(m);
      const h=new T.Mesh(BGe,HBM.h);h.position.set(x*1.75,y*1.7,z*1.8);h.scale.set(0.9,0.18,0.9);h.lookAt(x*4,y*4,z*4);h.rotateX(Math.PI/2);g.add(h);});g.add(spriteGlow(0xff4040,14));}
  else return base(type);
  return g;})(makeMol);;

/* ---------- new vessels: hepatic portal vein (from the intestines and spleen to the liver) ---------- */
const PORT=[V(0.004,0.985,0.03),V(0.004,1.012,0.014),V(0.0,1.04,-0.004),V(-0.004,1.06,-0.016),V(-0.02,1.088,-0.004),V(-0.034,1.112,0.016),V(-0.046,1.134,0.032),V(-0.05,1.15,0.04)];;
const SPLV=[V(0.094,1.186,-0.032),V(0.08,1.165,-0.015),V(0.055,1.128,-0.0145),V(0.028,1.095,-0.015),V(-0.004,1.06,-0.016)];;
const vesC=(pts,r,mat,grp,o)=>stube(pts,r,mat,grp,Object.assign({rad:14,l0:3,l1:3},o||{}));;
M.pvn=M.vein.clone();;M.pvn.userData.base=M.vein.userData.base==null?1:M.vein.userData.base;;XRM.set(M.pvn,XRM.get(M.vein));;G.por=new T.Group();;G.ves.parent.add(G.por);;FO.por={g:G.por,mats:[M.pvn],cur:0,tgt:0};;
vesC(PORT,0.0042,M.pvn,G.por,{f1:0.8});;vesC(SPLV,0.003,M.pvn,G.por,{f0:0.8,f1:0.8});;/* portal system: fades with the gut, liver and spleen */
/* mesenteric veins: small branches collecting from the coils of small intestine */

/* bile ducts (green): right + left hepatic ducts -> common hepatic duct -> (cystic duct <-> gall bladder) -> common bile duct -> duodenum */
M.bile=organ(0x6f9a32,{roughness:0.3,opacity:1});;M.bile.userData.base=1;;FO.liver.mats.push(M.bile);;XRM.set(M.bile,xrMat(0.04,0.3));;
const BD={rh:[V(-0.075,1.165,0.032),V(-0.06,1.146,0.034),V(-0.046,1.132,0.035)],lh:[V(0.01,1.165,0.03),V(-0.016,1.146,0.034),V(-0.046,1.132,0.035)],
  chd:[V(-0.046,1.132,0.035),V(-0.046,1.124,0.036),V(-0.046,1.117,0.036)],cy:[V(-0.055,1.118,0.066),V(-0.051,1.113,0.05),V(-0.047,1.116,0.04),V(-0.046,1.117,0.036)],
  cbd:[V(-0.046,1.117,0.036),V(-0.045,1.1,0.03),V(-0.044,1.08,0.02),V(-0.042,1.062,0.015),V(-0.04,1.048,0.012)]};;
const bileMeshes=[vesC(BD.rh,0.0018,M.bile,G.liver,{f1:0.6}),vesC(BD.lh,0.0018,M.bile,G.liver,{f1:0.6}),vesC(BD.chd,0.0021,M.bile,G.liver),vesC(BD.cy,0.0017,M.bile,G.liver,{f0:0.9,f1:0.6}),vesC(BD.cbd,0.0024,M.bile,G.liver,{f1:0.9})];;
const GBC=V(-0.056,1.128,0.072);;
/* routes for the new particles */
seed=77;;const SIP=[];;{let a=0;for(let i=0;i<44;i++){a+=rr(0.9,1.6);const r=0.045+0.02*Math.sin(i*0.7);SIP.push(V(Math.cos(a)*r*1.15,0.995+Math.sin(a)*r*0.75+(i/44-0.5)*0.03,0.035+0.018*Math.sin(i*1.9)));}};await __Y(450,1179);
[6,14,24,34].forEach(i=>{const p=SIP[i];vesC([p,V((p.x+0.004)/2,(p.y+0.985)/2,(p.z+0.03)/2+0.004),PORT[0]],0.0018,M.vein,G.ves,{f0:0.9,f1:0.7});});;
const DUO=[V(-0.036,1.05,0.012),V(-0.042,1.04,0.01),V(-0.032,1.015,0),V(0,1.008,-0.006),V(0.022,1.028,-0.01),V(0.03,1.045,0)];;
const MOUTHG=[V(0,1.612,0.17),V(0,1.612,0.1),V(0,1.604,0.06),V(0,1.595,0.022),V(0,1.572,0.0),V(0,1.53,-0.006),V(0,1.45,-0.012),V(0,1.33,-0.018),V(0.004,1.26,-0.02),V(0.014,1.215,-0.012),V(0.028,1.192,0),
  V(0.05,1.197,-0.002),V(0.072,1.19,0.008),V(0.078,1.15,0.028),V(0.065,1.112,0.042),V(0.04,1.092,0.05),V(0.012,1.088,0.048),V(-0.012,1.082,0.04),V(-0.035,1.075,0.03)].concat(DUO.slice(1),SIP.slice(0,12));;
const GUT=DUO.concat(SIP.filter((p,i)=>i%2===0),colonC.points);;
Object.assign(R,{portal:new Route(PORT.concat([LIV])),splen:new Route(SPLV.concat(PORT.slice(4),[LIV])),mouth:new Route(MOUTHG),gut:new Route(GUT),
  bileL:new Route(cat(BD.rh,BD.chd,BD.cbd)),bileLl:new Route(cat(BD.lh,BD.chd,BD.cbd)),bileGB:new Route(cat(BD.rh,BD.chd,BD.cy.slice().reverse(),[GBC])),gbOut:new Route(cat([GBC],BD.cy,BD.cbd))});;
[1,-1].forEach(s=>{R['co2L'+s]=new Route(VS['pa'+s].concat([V(s*0.088,1.31,-0.008),V(s*0.1,1.28,-0.01)]));});;
/* coloured blood-borne particles (glow in their own colour) */
const SPH8=new T.SphereGeometry(1,10,8);;
const pMat=std(0xffffff,{roughness:0.35});;pMat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_INSTANCING_COLOR\ntotalEmissiveRadiance+=vColor*0.6;\n#endif');};;
class PFlow{constructor(n,size,grp){this.I=new T.InstancedMesh(SPH8,pMat,n);this.I.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3);this.I.frustumCulled=false;(grp||human).add(this.I);this.size=size;
    this.P=[];for(let i=0;i<n;i++)this.P.push({on:0,legs:null,li:0,d:0,c:new T.Color(),s:0,k:1,end:null,p:V(),w:0});}
  add(legs,hex,end,k){const q=this.P.find(x=>!x.on);if(!q)return null;Object.assign(q,{on:2,legs,li:0,d:0,s:0,end:end||null,k:k||1});q.c.set(hex).convertSRGBToLinear();return q;}
  rest(q,p,w){q.on=1;q.p.copy(p);q.w=w;}
  count(){let n=0;for(const q of this.P)if(q.on)n++;return n;}
  clear(){this.P.forEach(q=>{q.on=0;});}
  update(dt,t){this.P.forEach((q,i)=>{let s=0;
      if(q.on===2){q.s=Math.min(1,q.s+dt*3);q.d+=dt*(q.legs[q.li].sp||(q.legs[q.li].r?SPD:HOP));
        while(q.on===2){const L=q.legs[q.li],len=L.r?Math.abs(L.d1-L.d0):L.a.distanceTo(L.b);if(q.d<len)break;q.d-=len;q.li++;if(q.li>=q.legs.length){q.on=0;if(q.end)q.end(q);}}
        if(q.on===2){const L=q.legs[q.li];if(L.r)L.r.at(L.d0+Math.sign(L.d1-L.d0)*q.d,tmp);else tmp.copy(L.a).lerp(L.b,q.d/Math.max(1e-6,L.a.distanceTo(L.b)));s=q.s;}}
      if(q.on===1){q.w-=dt;tmp.copy(q.p);tmp.y+=Math.sin(t*2+i)*0.0012;s=q.w>0?q.s:Math.max(0,q.s+q.w*2.5);if(s<=0){q.on=0;}}
      dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(Math.max(this.size*s*q.k,1e-5));dum.updateMatrix();this.I.setMatrixAt(i,dum.matrix);this.I.setColorAt(i,q.c);});
    this.I.instanceMatrix.needsUpdate=true;this.I.instanceColor.needsUpdate=true;}};
const PF=new PFlow(260,0.0062),COL={co2:0xb4bcc4,h2o:0x4fb6ff,na:0xab5cf2,cl:0x2fd84a,vb:0xff6fa8,vc:0x7ff0c8,aa:0x5ad1c0,glc:0x47e07a,br:0xffd21f,bile:0x9cc13a,st:0x8a5a2b,ub:0xf4d43a};;
const legR=(r,sp,d0,d1)=>({r,d0:d0==null?0:d0,d1:d1==null?r.L:d1,sp});;
const hop=(a,b,sp)=>({a:a.clone(),b:b.clone(),sp});;
/* the forearm skin patch used for sweat (patient's left forearm, front surface) */
const SKP=V(0.232,1.05,0.032),SKN=V(0,0,1);;
const skinArmD=R.aArm1.near(SKP);;
/* ---------- feeds: what each step sends round the body ---------- */
const FD={co2:0,sweat:0,aaG:0,aaT:0,salt:0,vit:0,drink:0,bili:0,bile:0,ub:0,acc:{}};;
function feed(k,dt,fn){if(FD[k]>0){FD.acc[k]=(FD.acc[k]||0)+FD[k]*dt;while(FD.acc[k]>=1){FD.acc[k]--;fn();}}};
let liverMake=0,ureaRate=0;;
function liverOut(){liverGlow=1;
  /* urea leaves the liver in the blood (hepatic vein) and goes round to the kidneys, or stays in the blood if they are not working */
  if(ureaRate>0){const q=FU.free();if(q){q.p.copy(LIV);const lg=[full(R.hep),pul()];if(W.remove&&rand()<0.9){const s=rand()<0.5?1:-1;FU.go(q,lg.concat([full(R['aRen'+s])]),()=>kidArrive(s>0?0:1));}
      else{const p=bodyPoint(V()),reg=REG;FU.go(q,lg.concat(artLegs(reg,p)),qq=>{qq.st=1;qq.p.copy(p);qq.reg=reg;qq.w=rr(2,5);});}}}
  if(rand()<0.55){const p=bodyPoint(V()),reg=REG;PF.add([legR(R.hep),pul()].concat(artLegs(reg,p)),COL.glc);}};
function updFeeds(dt){
  feed('co2',dt,()=>{const p=bodyPoint(V()),s=rand()<0.5?1:-1;PF.add(veinLegs(p,REG).concat([legR(R['co2L'+s])]),COL.co2);});
  feed('sweat',dt,()=>{const p=bodyPoint(V());const tip=SKP.clone().add(V(rr(-0.012,0.012),rr(-0.014,0.014),0.004));
    PF.add(veinLegs(p,REG).concat([pul(),legR(R.aArm1,undefined,0,skinArmD),hop(R.aArm1.at(skinArmD,V()),tip,0.05)]),COL.h2o,q=>PF.rest(q,tip,1.6),0.8);});
  feed('aaG',dt,()=>{const a=SIP[(rand()*40|0)];PF.add([hop(a,PORT[0],0.08),legR(R.portal)],COL.aa,()=>{liverMake++;});});
  feed('aaT',dt,()=>{const p=bodyPoint(V());PF.add(veinLegs(p,REG).concat([pul(),full(R.aLiv)]),COL.aa,()=>{liverMake++;});});
  while(liverMake>0){liverMake--;liverOut();}
  const gutIn=(hex,then)=>{const a=SIP[4+(rand()*8|0)];PF.add([legR(R.mouth,0.26),hop(a,PORT[0],0.08),legR(R.portal)],hex,then);};
  const toK=hex=>()=>{const s=rand()<0.5?1:-1;PF.add([legR(R.hep),pul(),full(R['aRen'+s])],hex,()=>kidArrive(s>0?0:1));};
  feed('salt',dt,()=>{const h=rand()<0.5?COL.na:COL.cl;gutIn(h,toK(h));});
  feed('vit',dt,()=>{const h=rand()<0.5?COL.vb:COL.vc;gutIn(h,toK(h));});
  feed('drink',dt,()=>{gutIn(COL.h2o,toK(COL.h2o));});
  /* bilirubin: spleen -> splenic vein -> portal vein -> liver; bile: liver -> ducts -> duodenum -> intestine (brown) -> faeces; a little reabsorbed -> kidneys -> urine */
  feed('bili',dt,()=>{PF.add([legR(R.splen)],COL.br,()=>{liverGlow=0.6;});});
  feed('bile',dt,()=>{const r=rand();
    if(r<0.25)PF.add([legR(R.bileGB,0.12)],COL.bile);
    else PF.add([legR(rand()<0.5?R.bileL:R.bileLl,0.12)],COL.bile,()=>{PF.add([legR(R.gut,0.3)],COL.st,()=>{pelRate=Math.max(pelRate,0.3);});});});
  feed('ub',dt,()=>{const a=SIP[20+(rand()*20|0)];PF.add([hop(a,PORT[0],0.08),legR(R.portal)],COL.ub,toK(COL.ub));});
  PF.update(dt,WB.t||0);};
/* ---------- ORGAN FOCUS: lift an organ out of the glass body ---------- */
const EX={};;let EXK=null;;
const cloneM=m=>{const c=m.clone();c.transparent=false;c.opacity=1;c.depthWrite=true;if(c.emissiveIntensity!==undefined)c.emissiveIntensity=0;if(c.bumpScale)c.bumpScale*=0.08;
  if(m===M.artery||m===M.vein||m===M.tube||m===M.bile||m===M.airway){c.bumpMap=null;c.map=null;c.roughness=0.28;c.clearcoat=0.9;}return c;};;
function exDef(key,piv,P1,k,tilt,srcs,build){human.updateMatrixWorld(true);
  const g=new T.Group(),inner=new T.Group();g.rotation.order='YXZ';g.add(inner);inner.position.copy(piv).negate();g.visible=false;WB.scene.add(g);
  const mm=new Map();srcs.forEach(m=>{let c=mm.get(m.material);if(!c){c=cloneM(m.material);mm.set(m.material,c);}const o=new T.Mesh(m.geometry,c);o.applyMatrix4(m.matrixWorld);inner.add(o);});
  if(build)build(inner,mm);
  EX[key]={g,inner,piv:piv.clone(),P1:P1.clone(),k,tilt:tilt||0,srcs,u:0,tg:0,spin:0};};
function exOut(key,instant){for(const k in EX)if(k!==key){EX[k].tg=0;if(instant)EX[k].u=0;}const e=EX[key];EXK=key;e.tg=1;e.hold=false;if(instant)e.u=1;};
function exIn(key,instant){const e=EX[key];e.tg=0;if(instant)e.u=0;};
const exP=(key,x,y,z)=>{const p=V(x,y,z);return()=>{const e=EX[key];if(!e.g.visible||e.u<0.6)return undefined;return e.inner.localToWorld(tmp2.copy(p)).clone();};};;
const exPt=(key,p)=>{const e=EX[key];e.g.updateMatrixWorld(true);return e.inner.localToWorld(p.clone());};;
function updEx(dt){let bf=0;
  for(const k in EX){const e=EX[k];if(e.u!==e.tg)e.u=e.tg>e.u?Math.min(1,e.u+dt/2.8):Math.max(0,e.u-dt/2.6);
    if(e.u>0&&!e.g.visible){e.g.visible=true;e.srcs.forEach(m=>{m.visible=false;});}
    if(e.u<=0&&e.g.visible){e.g.visible=false;e.srcs.forEach(m=>{m.visible=true;});e.spin=0;}
    if(e.tg>0&&e.u>0.85&&!e.hold)e.spin+=dt*0.22;else if(e.tg===0||e.hold)e.spin+=(Math.round(e.spin/6.2832)*6.2832-e.spin)*Math.min(1,dt*1.8);
    const w1=ease(Math.min(1,e.u/0.7)),w2=ease(clamp((e.u-0.2)/0.8,0,1));
    e.g.position.copy(e.piv).lerp(e.P1,w1);e.g.scale.setScalar(1+(e.k-1)*w2);e.g.rotation.set(e.tilt*w2,e.spin,0);bf=Math.max(bf,w1);}
  bodyMat.uniforms.uOp.value=1-0.8*bf;};
const findM=(grp,mat)=>{const a=[];grp.traverse(o=>{if(o.isMesh&&o.material===mat)a.push(o);});return a;};;
/* lungs with trachea, bronchi and the pulmonary vessels */
exDef('lung',V(0,1.33,-0.005),V(0,1.31,0.5),1.75,0,lungs.concat(findM(G.lung,M.airway)),(inner,mm)=>{
  const ma=cloneM(M.artery),mv=cloneM(M.vein);vesC([V(0.006,1.374,0.058),V(0.005,1.362,0.05),V(0.004,1.35,0.04)],0.0068,mv,inner,{c0:'cut'});[1,-1].forEach(s=>{vesC(VS['pa'+s].slice(1),0.0058,mv,inner,{f0:0.3,f1:0.7});vesC(VS['pv'+s].slice(0,2).concat([V(s*0.02,1.31,0.012)]),0.005,ma,inner,{f0:0.7,c1:'cut'});});});;
/* liver with gall bladder, bile ducts, portal vein, hepatic artery and veins */
exDef('liver',V(-0.03,1.15,0.035),V(-0.02,1.19,0.5),2.1,0,[liverM].concat(findM(G.abd,M.gall),bileMeshes),(inner)=>{
  const ma=cloneM(M.artery),mv=cloneM(M.vein);vesC(PORT.slice(4),0.0042,mv,inner,{c0:'cut',f1:0.8});vesC(VS.hepA.slice(1),0.0028,ma,inner,{c0:'cut',f1:0.8});vesC(VS.hepV,0.0042,mv,inner,{f0:0.8,c1:'cut'});});;
/* left kidney with adrenal gland, renal artery + vein and the top of the ureter */
{const k0=kid[0],ad=findM(G.uri,M.adrenal).sort((a,b)=>b.position.x-a.position.x)[0];
  exDef('kid',k0.m.position.clone(),V(0.05,1.15,0.5),3.2,0,[k0.m,ad],(inner)=>{const ma=cloneM(M.artery),mv=cloneM(M.vein),mt=cloneM(M.tube);
    {const ca=new T.CatmullRomCurve3(VS.renA1.slice(1)),cv=new T.CatmullRomCurve3(VS.renV1.slice(0,2));vesC(ca,0.0032,ma,inner,{c0:'cut',mid:[[kidCross(ca,k0),0.7,2.6]]});vesC(cv,0.0038,mv,inner,{c1:'cut',mid:[[kidCross(cv,k0),0.7,2.6]]});}
    const cu=new T.CatmullRomCurve3(k0.upts,false,'centripetal');vesC(cu,0.0042,mt,inner,{c1:'cut',mid:[[kidCross(cu,k0),0.7,2.6]]});});};
/* spleen with splenic artery and vein */
{const sp=findM(G.abd,M.spleen);exDef('spleen',V(0.106,1.196,-0.043),V(0.07,1.18,0.5),3.6,0,sp,(inner)=>{const ma=cloneM(M.artery),mv=cloneM(M.vein);
  vesC([V(0.095,1.194,-0.033),V(0.078,1.19,-0.022),V(0.058,1.176,-0.018)],0.0024,ma,inner,{f0:0.8,c1:'cut'});vesC(SPLV.slice(0,3),0.003,mv,inner,{f0:0.8,c1:'cut'});});};
/* forearm skin patch: epidermis, dermis, fat; lifted out to show its layers */
const SKT=(()=>{const top=noiseCanvas(256,24,3,(v)=>{const k=0.86+0.3*(v-0.5);return[Math.round(184*k),Math.round(124*k),Math.round(92*k)];}),g=top.getContext('2d');
  g.strokeStyle='rgba(90,50,35,.35)';g.lineWidth=0.8;for(let i=0;i<40;i++){g.beginPath();const x=rand()*256,y=rand()*256,a=rand()*3;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*60,y+Math.sin(a)*60);g.stroke();}
  g.fillStyle='rgba(60,30,20,.55)';for(let i=0;i<70;i++){g.beginPath();g.arc(rand()*256,rand()*256,1.1,0,7);g.fill();}return top;})();;
const SKM={top:phys(0xffffff,{map:tex(SKT,1,1),bumpMap:tex(SKT,1,1,false),bumpScale:0.6,roughness:0.55,clearcoat:0.25}),epi:phys(0xb07452,{roughness:0.6,bumpMap:tFine,bumpScale:0.3}),
  der:phys(0xeab9ad,{roughness:0.6,bumpMap:tFine,bumpScale:0.5,map:tex(NZ_FINE,4,4)}),fat:phys(0xf0cc6a,{roughness:0.45,clearcoat:0.5,bumpMap:tSponge,bumpScale:1.2}),hair:std(0x2a1a12,{roughness:0.5})};;
exDef('skin',SKP,V(0.12,1.17,0.5),7,-1.05,[],(inner)=>{const L=0.036,blk=(z0,z1,mat,top)=>{const m=new T.Mesh(new T.BoxGeometry(L,L,z1-z0),top?[mat,mat,mat,mat,top,mat]:mat);m.position.set(SKP.x,SKP.y,SKP.z-(z0+z1)/2);inner.add(m);};
  blk(0,0.0009,SKM.epi,SKM.top);blk(0.0009,0.005,SKM.der);blk(0.005,0.0085,SKM.fat);
  for(let i=0;i<9;i++){const x=SKP.x+rr(-0.016,0.016),y=SKP.y+rr(-0.016,0.016),h=new T.Mesh(new T.CylinderGeometry(0.00012,0.0002,0.006,5),SKM.hair);h.position.set(x,y,SKP.z+0.0025);h.rotation.set(Math.PI/2-0.9,0,rr(-0.5,0.5));inner.add(h);}});;
const _wbReset=WB.reset,_wbUpd=WB.update;;
WB.reset=()=>{_wbReset();PF.clear();for(const k in FD)if(k!=='acc')FD[k]=0;FD.acc={};liverMake=0;ureaRate=0;EXK=null;for(const k in EX){const e=EX[k];e.u=e.tg=0;e.spin=0;e.hold=false;}updEx(0);};;
WB.update=(dt,t)=>{WB.t=t;_wbUpd(dt,t);updFeeds(dt);updEx(dt);};;
WB.reset();;
Object.assign(A,{portal:V(-0.02,1.088,-0.004),splenicV:V(0.06,1.105,-0.034),cbd:V(-0.044,1.085,0.022),bileD:V(-0.046,1.125,0.036),duo:V(-0.042,1.045,0.012),skinP:SKP.clone(),forearm:V(0.235,1.0,0.03),small:V(0.0,0.99,0.06)});;

/* =========================================================
   MODULE 2 ZOOM WORLDS (inside an organ that has been lifted out of the body)
   ========================================================= */
const rbcMk=(N,S)=>{const pts=[],h=r=>0.5*Math.sqrt(Math.max(0,1-r*r))*(0.2072+2.0026*r*r-1.1228*r*r*r*r);
  for(let i=0;i<=N;i++){const r=Math.sin(i/N*Math.PI/2);pts.push([r,-h(r)]);}for(let i=N-1;i>=0;i--){const r=Math.sin(i/N*Math.PI/2);pts.push([Math.max(r,0.0001),h(r)]);}return lathe(pts,S);};;const rbcGeoD=rbcMk(12,28),rbcGeoHi=rbcMk(20,40);;/* crowds use the lighter cell, the swallowed close-up keeps full detail */
function mergeG(parts){const pos=[],nor=[],col=[],idx=[];let off=0;
  parts.forEach(([g0,m,h])=>{const g=g0.clone().applyMatrix4(m),p=g.attributes.position,n=g.attributes.normal,c=new T.Color(h).convertSRGBToLinear();
    for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));col.push(c.r,c.g,c.b);}
    const ix=g.index;for(let i=0;i<ix.count;i++)idx.push(ix.getX(i)+off);off+=p.count;});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));G.setAttribute('color',new T.Float32BufferAttribute(col,3));G.setIndex(idx);return G;};
const segM=(a,b,r)=>{const d=b.clone().sub(a),m=new T.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5),new T.Quaternion().setFromUnitVectors(YAX,d.clone().normalize()),V(r,d.length(),r));return m;};;
const ptM=(p,r)=>new T.Matrix4().compose(p,new T.Quaternion(),V(r,r,r));;
/* coloured tube: colour runs from blue (blood low in O2) to red (blood rich in O2) as k goes 0 -> 1 */
function vcTube(curve,r,seg,kf,mat,o){const g=stube(curve,r,null,null,Object.assign({geo:true,seg,rad:10},curve.closed?{c0:'open',c1:'open'}:{},o||{})),p=g.attributes.position,col=[],cb=new T.Color(0x5a5fd0).convertSRGBToLinear(),cr=new T.Color(0xd8343a).convertSRGBToLinear(),c=new T.Color();
  for(let i=0;i<p.count;i++){c.copy(cb).lerp(cr,clamp(kf(p.getX(i),p.getY(i),p.getZ(i)),0,1));col.push(c.r,c.g,c.b);}g.setAttribute('color',new T.Float32BufferAttribute(col,3));return new T.Mesh(g,mat);};
const vcMat=(o)=>phys(0xffffff,Object.assign({vertexColors:true,roughness:0.35,clearcoat:0.7,bumpMap:tFine,bumpScale:0.3},o||{}));;
const OFF=new T.MeshBasicMaterial({visible:false});;await __Y(500,1179);


/* =========================================================
   WORLD A: AIR SACS of the lung (1 unit = 10 µm)
   A cluster of alveoli at the end of a bronchiole, each wrapped in a net of capillaries.
   The front alveolus is cut open at z = 0; one capillary runs round its cut rim.
   ========================================================= */
seed=-1603172169;/* lean: unused world code removed */

/* =========================================================
   WORLD K: KIDNEY cut lengthwise (1 unit = 1 mm). Back half of the same kidney shape as in the body.
   Cut face: dark granular cortex, lighter striped pyramids, renal columns, papillae, sinus fat (painted, with relief).
   Hollow parts are real 3D cavities made from one smooth surface: minor calyces cupping each papilla ->
   major calyces -> pelvis -> ureter. Renal artery and vein branch smoothly: segmental -> interlobar (in the columns)
   -> arcuate (along the pyramid bases) -> interlobular (into the cortex).
   ========================================================= */
const WK=world('ksec',{unit:1e-3,near:0.5,far:3000});;addLights(WK.scene,1.05);;seed=701;;
const KS=55,kOut=th=>{const x=Math.cos(th),y=Math.sin(th);return V((x+Math.exp(-(y*y)/0.1)*Math.pow(Math.max(0,-x),1.6)*0.52)*0.52*(1+0.06*y)*KS,y*KS,0);};;
const KOL=Array.from({length:360},(_,i)=>kOut(i/360*Math.PI*2));;
const kHit=(o,d)=>{let b=null,bd=1e9;for(const p of KOL){const v=p.clone().sub(o),t=v.dot(d);if(t<=0)continue;const perp=v.clone().addScaledVector(d,-t).length();if(perp<bd){bd=perp;b=p;}}return b;};;
const SC=V(-6.5,0,0),SRX=11,SRY=26,sEll=b=>V(SC.x+Math.cos(b)*SRX,SC.y+Math.sin(b)*SRY,0);;
/* MODULE 5: one renal lobe at 1:8 (WORLD lobe) sits in the cut kidney as its top-pole pyramid (no. 7): the section paints the very same lobe,
   so zooming from the kidney into the lobe and back out is one continuous picture. FLM maps lobe units to kidney-section mm. */
const FLK=8,FLP=V(0,44.5,0),FLM=(x,y,z)=>V(FLP.x+x/FLK,FLP.y+y/FLK,(z||0)/FLK);;
const LW=y=>{const t=clamp((-5-y)/167,0,1);return 62*Math.pow(1-t,0.6);};;   /* pyramid radius at height y (base -5, papilla tip -172) */
const LYB=r=>r>=62?-5-(r-62)*0.25:-5+9*(1-(r/62)*(r/62));;                 /* pyramid base (cortex / medulla border) */
const LYC=r=>84-r*r/254;;                                                   /* follows the kidney's outline at its top pole */                                                   /* outer surface (renal capsule) */
const LRO=y=>60+35*Math.pow(clamp((y+110)/181,0,1),0.8);;                    /* outer edge of the block (middle of the next column) */
const inPyr=(r,y)=>y<-5?r<LW(y):(y<4&&r<62*Math.sqrt(Math.max(0,1-(y+5)/9)));;
const LSC=y=>y>-5?1:LW(y)/62;;                                              /* tubules in the pyramid converge on the papilla */
const cyl=(r,ph,y)=>V(r*Math.sin(ph),y,r*Math.cos(ph));;                    /* ph in [pi/2, 3pi/2] = back half (z <= 0) */
/* outline of the block (r, y): capsule -> outer edge -> sinus floor -> papilla */
const LPROF=(()=>{const P=[];for(let i=0;i<=24;i++){const r=i/24*95;P.push([r,LYC(r)]);}
  for(let i=1;i<=36;i++){const y=LYC(95)-(LYC(95)+110)*i/36;P.push([LRO(y),y]);}
  [[54,-111.2],[47,-112.4],[41,-113],[37,-113.3]].forEach(p=>P.push(p));
  for(let i=0;i<=40;i++){const y=-113.6-(172-113.6)*Math.pow(i/40,0.85);P.push([i===40?0:LW(y),y]);}return P;})();;
/* painted cut face: cortex dark and dotted, pyramid paler with fine stripes, papilla pale; fades to see-through */
/* v4: the pyramid outline (lobe units) with its corners rounded; shared by the lobe's painted face and every pyramid of the cut kidney */
const CXN=[[38,-126],[36,-134],[32.5,-143],[28.5,-152],[24,-161],[18.5,-170],[13.5,-177],[10.8,-184],[10.2,-200],[10.2,-262]];/* cup (minor calyx) round the papilla */
const smoothPoly=(P,step,n)=>{const L=[0];for(let i=1;i<=P.length;i++)L.push(L[i-1]+P[i%P.length].distanceTo(P[i-1]));const tot=L[P.length],m=Math.max(8,Math.round(tot/step));let Q=[];
  for(let k=0,i=0;k<m;k++){const s=k*tot/m;while(i<P.length-1&&L[i+1]<s)i++;const u=(s-L[i])/Math.max(1e-9,L[i+1]-L[i]);Q.push(P[i].clone().lerp(P[(i+1)%P.length],u));}
  for(let it=0;it<n;it++){const R=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];R.push(a.clone().lerp(b,0.25),a.clone().lerp(b,0.75));}Q=R;}return Q;};
const LPFR=(()=>{const R=[];for(let i=0;i<=50;i++){const y=-171.5+166.5*i/50;R.push(V(LW(y),y,0));}const B=[];for(let i=1;i<40;i++){const r=62-124*i/40;B.push(V(r,LYB(Math.abs(r)),0));}
  return smoothPoly(R.concat(B,R.slice().reverse().map(q=>V(-q.x,q.y,0))),8.5,4);})();;
const LPX=5,LCW=1000,LCH=1325,lx=x=>(x+100)*LPX,ly=y=>(90-y)*LPX;;
const lCan=(()=>{const c=document.createElement('canvas');c.width=LCW;c.height=LCH;const g=c.getContext('2d');seed=903;
  const outline=()=>{g.beginPath();LPROF.forEach((p,i)=>i?g.lineTo(lx(p[0]),ly(p[1])):g.moveTo(lx(p[0]),ly(p[1])));for(let i=LPROF.length-1;i>=0;i--)g.lineTo(lx(-LPROF[i][0]),ly(LPROF[i][1]));g.closePath();};
  const pyr=()=>{g.beginPath();LPFR.forEach((q,k)=>k?g.lineTo(lx(q.x),ly(q.y)):g.moveTo(lx(q.x),ly(q.y)));g.closePath();};

  outline();g.fillStyle='#6a1f1a';g.fill();g.strokeStyle='#6a1f1a';g.lineWidth=14;g.stroke();g.save();g.clip();
  for(let i=0;i<300;i++){const x=rand()*LCW,y=rand()*LCH,r=rr(40,128),gr=g.createRadialGradient(x,y,0,x,y,r),lt=rand()<0.5;gr.addColorStop(0,lt?'rgba(150,58,46,.22)':'rgba(42,8,6,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
  for(let i=0;i<4000;i++){const x=rand()*LCW,y=rand()*LCH,r=rr(2.8,5.2);g.fillStyle='rgba(70,12,10,.4)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(200,110,96,.16)';g.beginPath();g.arc(x-r*0.35,y-r*0.35,r*0.4,0,7);g.fill();}
  for(let i=0;i<30;i++){const x=-84+168*i/29+rr(-2,2),y0=LYB(Math.abs(x)),y1=y0+(LYC(Math.abs(x))-y0)*rr(0.55,0.72);g.strokeStyle='rgba(176,92,78,.28)';g.lineWidth=8;g.beginPath();g.moveTo(lx(x),ly(y0));g.lineTo(lx(x),ly(y1));g.stroke();}
  for(let i=0;i<1500;i++){const x=rr(-92,92),y=rr(-100,82);if(inPyr(Math.abs(x),y)||y>LYC(Math.abs(x))-3||Math.abs(x)>LRO(y)-2)continue;if(y<LYB(Math.abs(x))&&rand()<0.7)continue;
    const R=rr(0.75,0.95)*LPX;g.fillStyle='rgba(196,120,104,.3)';g.beginPath();g.arc(lx(x),ly(y),R*1.35,0,7);g.fill();g.fillStyle='rgba(96,16,14,.85)';g.beginPath();g.arc(lx(x),ly(y),R,0,7);g.fill();g.fillStyle='rgba(230,140,120,.35)';g.beginPath();g.arc(lx(x)-R*0.3,ly(y)-R*0.3,R*0.35,0,7);g.fill();}
  pyr();const gr=g.createLinearGradient(0,ly(4),0,ly(-172));gr.addColorStop(0,'#8f3a2f');gr.addColorStop(0.2,'#a84d3f');gr.addColorStop(0.55,'#c37462');gr.addColorStop(0.86,'#dc9886');gr.addColorStop(1,'#f0bfae');g.fillStyle=gr;g.fill();g.save();g.clip();
  for(let k=0;k<=260;k++){const u=-1+2*k/260;{const w=rand();g.strokeStyle=k%2?'rgba(96,22,16,'+(0.4+0.25*w)+')':'rgba(246,200,184,'+(0.1+0.12*w)+')';}g.lineWidth=rr(2.4,4.4);g.beginPath();
    for(let i=0;i<=40;i++){const y=LYB(Math.abs(u)*62)-(LYB(Math.abs(u)*62)+168)*i/40;const x=u*62*LSC(y);i?g.lineTo(lx(x),ly(y)):g.moveTo(lx(x),ly(y));}g.stroke();}
  {const gb=g.createLinearGradient(0,ly(4),0,ly(-172));gb.addColorStop(0,'rgba(40,6,6,.35)');gb.addColorStop(0.25,'rgba(40,6,6,0)');g.fillStyle=gb;g.fillRect(0,0,LCW,LCH);}
  g.restore();pyr();g.strokeStyle='rgba(70,16,12,.55)';g.lineWidth=9;g.stroke();g.restore();
  {const cap=()=>{g.beginPath();for(let i=0;i<=40;i++){const r=-95+190*i/40;i?g.lineTo(lx(r),ly(LYC(Math.abs(r)))):g.moveTo(lx(r),ly(LYC(95)));}};cap();g.strokeStyle='#efe2da';g.lineWidth=20;g.stroke();cap();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=6;g.stroke();}
  return c;})();;
seed=701;;
/* v4 layout (2026-11-05, Sudhir: every pyramid like no. 7, more pyramids up top, smooth shapes, each papilla in its own cup, a clean pelvis):
   9 pyramids, each the lobe's own pyramid (same rounded outline, same painting) in its own frame (tip T, axis d, length sr, width st);
   each papilla sits in its own cup (minor calyx); cups -> short necks -> 3 major calyces -> funnel-shaped pelvis -> out through the
   hilum as the ureter. The ureter is cut open lengthwise like the rest, so pelvis and ureter are one continuous tube. */
const PSPEC=[[-10.2,-16.2,-120,0.7,2],[-4.4,-21,-88,0.9,2],[1.8,-17.6,-57,0.82,2],[4.8,-10.4,-27,0.834,1],[5.6,-2.2,-2,0.809,1],[5.2,6.2,22,0.834,1],[4.4,15,56,0.76,0],[0,0,90,1,0,1],[-9,19.5,120,0.78,0]];
const kDist=p=>{let b=1e9;for(const q of KOL){const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<b)b=d;}return b;};
const PYR=PSPEC.map(([tx,ty,ang,st,g,lobe],j)=>{const d=V(Math.cos(ang*Math.PI/180),Math.sin(ang*Math.PI/180),0);let T,sr;
  if(lobe){T=FLM(0,-172);sr=1;d.set(0,1,0);}else{T=V(tx,ty,0);let k=0;while(k<600&&kDist(T.clone().addScaledVector(d,k*0.1))>=8)k++;sr=k*0.1/22;}
  const t=V(d.y,-d.x,0),O=lobe?FLP.clone():T.clone().addScaledVector(d,21.5*sr),M=(r,y)=>O.clone().addScaledVector(t,r*st/8).addScaledVector(d,y*sr/8);
  const p={j,lobe:!!lobe,d,t,O,M,sr,st,g,apex:M(0,-113.6),base:[M(62,-5),M(0,4),M(-62,-5)],tip:M(0,-171),cc:M(0,-150),pb:M(0,-60),neck:M(0,lobe?-255:-188),cr:39*st/8};
  p.poly=LPFR.map(q=>M(q.x,q.y));const pp=[];for(let i=0;i<=24;i++){const y=-171.5+67.5*i/24;pp.push(M(LW(y),y));}
  p.ppoly=pp.concat(pp.slice().reverse().map((q,i)=>{const y=-171.5+67.5*(24-i)/24;return M(-LW(y),y);}));
  const m=p.base[1].clone().lerp(p.apex,0.5);p.b=Math.atan2((m.y-SC.y)/SRY,(m.x-SC.x)/SRX);return p;});;
const LI=PYR.findIndex(p=>p.lobe);
{const p=PYR[LI];p.outl=LPROF.map(q=>FLM(q[0],q[1])).concat(LPROF.slice().reverse().map(q=>FLM(-q[0],q[1])));p.cr=5;};
const P0=V(-8.5,-2,0),MJ=[{a:V(-6.6,3,0),b:V(-3.6,12.8,0),ra:2.6,rb:1.8},{a:V(-4,-1.4,0),b:V(1.6,-1.9,0),ra:2.6,rb:1.7},{a:V(-7.2,-6.8,0),b:V(-4.6,-15,0),ra:2.6,rb:1.8}],MAJ=MJ.map(m=>m.b),grpOf=j=>PYR[j].g;;
const PELV=[[P0,4.2],[V(-12,-3.2,0),3.4],[V(-14.8,-4.4,0),3.05],[V(-18.7,-6.6,0),2.95],[V(-24.5,-11.5,0),2.9],[V(-28.6,-17.6,0),2.9],[V(-31.4,-38.5,0),2.9],[V(-30.25,-57.75,0),2.9],[V(-29.9,-70,0),2.9]];;
/* the cup round a papilla, in lobe units, revolved round the pyramid's axis: one table for every pyramid (scaled by its st/sr) */
const CUPT=(()=>{const P=CXN,C=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
    for(let k=0;k<6;k++){const t=k/6,t2=t*t,t3=t2*t;C.push([0,1].map(q=>0.5*(2*p1[q]+(-p0[q]+p2[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t2+(-p0[q]+3*p1[q]-3*p2[q]+p3[q])*t3)));}}C.push(P[P.length-1]);
  const Ci=C.map((q,k)=>{const a=C[Math.max(0,k-1)],b=C[Math.min(C.length-1,k+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;return[Math.max(0.5,q[0]+ty*1.4),q[1]-tx*1.4];});
  const cup=Ci.concat(Ci.slice().reverse().map(q=>[-q[0],q[1]])),pap=[];for(let y=-172;y<=-80;y+=2)pap.push([LW(y),y]);const papP=[[0,-172.6]].concat(pap,pap.slice().reverse().map(q=>[-q[0],q[1]]));
  const sd=(Q,x,y)=>{let d=1e18,s=1;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const ax=Q[i][0],ay=Q[i][1],ex=Q[j][0]-ax,ey=Q[j][1]-ay,wx=x-ax,wy=y-ay,h=clamp((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1),dx=wx-ex*h,dy=wy-ey*h;d=Math.min(d,dx*dx+dy*dy);
    const c1=y>=ay,c2=y<Q[j][1],c3=ex*wy>ey*wx;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s;}return s*Math.sqrt(d);};
  const T=new Float32Array(141*441);for(let j=0;j<441;j++){const y=-300+j*0.5;for(let i=0;i<141;i++){const x=i*0.5;let v=sd(cup,x,y);v=smax(v,y+128,8);v=smax(v,-sd(papP,x,y),4);T[i+141*j]=v;}}return T;})();;
const cupT=(r,y)=>{const fr=r*2,fy=(y+300)*2;if(fr>=140||fy<0||fy>=440)return 99;const i=fr|0,j=fy|0,u=fr-i,v=fy-j,a=CUPT[i+141*j],b=CUPT[i+1+141*j],c=CUPT[i+141*(j+1)],d=CUPT[i+1+141*(j+1)];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};
/* distance to the inside of the urine spaces (negative inside); primitives skip quickly when far away */
const KPR=[];const addP=(a,b,ra,rb,k,j)=>{const m=Math.max(ra,rb)+k+1;KPR.push({a,b,ra,rb,k,j,x0:Math.min(a.x,b.x)-m,x1:Math.max(a.x,b.x)+m,y0:Math.min(a.y,b.y)-m,y1:Math.max(a.y,b.y)+m,z0:Math.min(a.z,b.z)-m,z1:Math.max(a.z,b.z)+m});};;
for(let i=0;i<PELV.length-1;i++)addP(PELV[i][0],PELV[i+1][0],PELV[i][1],PELV[i+1][1],1.4,-1);;
MJ.forEach(m=>addP(m.a,m.b,m.ra,m.rb,1.4,-1));;
PYR.forEach(p=>{const m=MJ[p.g],ab=m.b.clone().sub(m.a),q=m.a.clone().addScaledVector(ab,clamp(p.neck.clone().sub(m.a).dot(ab)/ab.lengthSq(),0,1));addP(p.neck,q,1.25,m.rb,1.0,p.j);});;
const PAP=PYR.map(p=>({a:p.tip,b:p.pb,ra:0.6*p.st,rb:4*p.st}));;
function kLumen(x,y,z){let d=1e9;
  for(const p of PYR){const qx=x-p.O.x,qy=y-p.O.y,yl=(qx*p.d.x+qy*p.d.y)*8/p.sr;if(yl<-300||yl>-82)continue;const rx=(qx*p.t.x+qy*p.t.y)*8/p.st,rz=z*8/p.st,r=Math.sqrt(rx*rx+rz*rz);if(r>69)continue;
    const v=smax(cupT(r,yl)*Math.min(p.sr,p.st)/8,-(yl-(p.lobe?-262:-192))*p.sr/8,0.3);if(v<d)d=v;}
  for(const q of KPR){if(x<q.x0||x>q.x1||y<q.y0||y>q.y1||z<q.z0||z>q.z1)continue;d=smin(d,sdCone(x,y,z,q.a,q.b,q.ra,q.rb),q.k);}
  return d;};
const kPap=(x,y,z)=>{let b=1e9;for(const p of PYR){const qx=x-p.O.x,qy=y-p.O.y,yl=(qx*p.d.x+qy*p.d.y)*8/p.sr;if(yl<-185||yl>-95)continue;const rx=(qx*p.t.x+qy*p.t.y)*8/p.st,rz=z*8/p.st,r=Math.sqrt(rx*rx+rz*rz);
  b=Math.min(b,Math.max(r-LW(Math.max(yl,-171.5)),-(yl+171.5))*Math.min(p.sr,p.st)/8);}return b;};;
/* the hollow system: one surface, front half cut away (z > 0) everywhere, including the ureter outside the hilum */
const KCLIP=[new T.Plane(V(0,0,-1),0)];;
const UWALL={};
{const cM=new T.Color(0xd2ac96).convertSRGBToLinear(),cP=new T.Color(0xd8907c).convertSRGBToLinear(),cU=new T.Color(0xe2c8b2).convertSRGBToLinear();
  const g=sdfMesh(kLumen,V(-36.5,-58.4,-8.2),V(12,34,5.6),0.42,(x,y,z,c)=>{const pp=kPap(x,y,z);if(x<-15.5)c.copy(cU);else if(pp<0.7)c.copy(cP).lerp(cM,clamp(pp/0.7,0,1));else c.copy(cM);const n=0.94+0.12*Math.sin(x*1.7+y*2.3)*Math.sin(y*1.1-z*2.9);c.multiplyScalar(n*(0.7+0.3*clamp((z+7)/7,0,1)));});
  /* outer wall of the ureter (back half) + its cut edges, so the cut-open ureter shows a real wall round the urine channel */
  const um=phys(0xe6d4b8,{roughness:0.42,clearcoat:0.6,clearcoatRoughness:0.3,bumpMap:tFine,bumpScale:0.02,clippingPlanes:KCLIP,clipIntersection:true});
  const uc=new T.CatmullRomCurve3(PELV.slice(1,8).map(q=>q[0].clone()),false,'centripetal'),uIn=u=>{const p=uc.getPointAt(u).divideScalar(KS);return p.x>-0.25&&(p.x/0.52)*(p.x/0.52)+p.y*p.y<1;};
  let uk=0;for(let i=0;i<=400;i++)if(uIn(i/400))uk=i/400;
  UWALL.tube=stube(uc,4.3,um,WK.scene,{r1:4.15,c0:'round',c1:'cut',rad:30,mid:[[uk,0.45,2]]});{const ce=cutEndMat(um);WK.scene.children.forEach(o=>{if(o.material===ce){o.material=ce.clone();o.material.clippingPlanes=KCLIP;o.material.clipIntersection=true;}});}
  const P=[],C=[],I=[],ci=new T.Color(0xf2e0cc).convertSRGBToLinear(),co=new T.Color(0xcf927c).convertSRGBToLinear(),N=120;
  for(let i=0;i<=N;i++){const u=uk+(1-uk)*i/N,c=uc.getPointAt(u),t=uc.getTangentAt(u),n=V(-t.y,t.x,0).normalize(),ri=u<uk+0.04?3.0:2.82,ro=4.18;
    [[n,1],[n,-1]].forEach(([nn,s])=>{[ri,ro].forEach((r,k)=>{const q=c.clone().addScaledVector(nn,s*r);P.push(q.x,q.y,0.03);const cc=k?co:ci;C.push(cc.r,cc.g,cc.b);});});
    if(i){const b=(i-1)*4,e=i*4;I.push(b,b+1,e,e,b+1,e+1,b+2,b+3,e+2,e+2,b+3,e+3);}}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(P,3));sg.setAttribute('color',new T.Float32BufferAttribute(C,3));sg.setIndex(I);sg.computeVertexNormals();
  UWALL.strip=new T.Mesh(sg,phys(0xffffff,{vertexColors:true,roughness:0.55,clearcoat:0.3,side:T.DoubleSide,bumpMap:tFine,bumpScale:0.02}));WK.scene.add(UWALL.strip);
  WK.scene.add(new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:0.36,clearcoat:0.6,clearcoatRoughness:0.3,side:T.DoubleSide,clippingPlanes:KCLIP,clipIntersection:true,envMapIntensity:0.6})));};
/* lumen at the cut plane, sampled every 0.25 mm (used to open the cavities in the painted face) */
const KG0={x0:-21,y0:-34,h:0.25,nx:129,ny:273},KGV=new Float32Array(129*273);;for(let j=0;j<273;j++)for(let i=0;i<129;i++)KGV[i+129*j]=kLumen(KG0.x0+i*0.25,KG0.y0+j*0.25,0);;
const kL0=(x,y)=>{const fx=(x-KG0.x0)/KG0.h,fy=(y-KG0.y0)/KG0.h;if(fx<0||fy<0||fx>=KG0.nx-1||fy>=KG0.ny-1)return 9;const i=fx|0,j=fy|0,u=fx-i,v=fy-j,a=KGV[i+129*j],b=KGV[i+1+129*j],c=KGV[i+129*(j+1)],d=KGV[i+1+129*(j+1)];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};;
const KREC={x:-0.8,y:27.2,rx:7.6,ry:5.4};;/* fat in the sinus recess round the lobe's calyx */
/* painted cut face v3 (2026-11-05, Sudhir: the cut kidney must show cortex, pyramids, columns, papillae, calyces, pelvis, hilum clearly).
   Sharper (26 px per mm). Dark granular cortex with glomeruli and medullary rays; lighter striped pyramids; renal columns of cortex
   between them; pale papillae in their cups; yellow sinus fat; renal artery (red) and vein (blue) cut lengthwise in the face:
   segmental (sinus) -> interlobar (columns) -> arcuate (along pyramid bases) -> interlobular (into the cortex). No 3D stubs on the face. */
const KPX=26,KSW=Math.round(60*KPX),KSH=Math.round(112*KPX),kx=x=>(x+30)*KPX,ky=y=>(56-y)*KPX;;
const COLS=[];;for(let j=0;j<PYR.length-1;j++){const a=PYR[j],b=PYR[j+1],E=a.M(-46,-128).lerp(b.M(46,-128),0.5),B=a.base[2].clone().lerp(b.base[0],0.5),dir=B.clone().sub(E).normalize();COLS.push({j,E,B,dir,o:kHit(SC,dir),C:a.M(-(LW(-80)+14),-80).lerp(b.M(LW(-80)+14,-80),0.5)});};
/* the two columns beside the lobe: their vessels run just outside the lobe's edge */
[[LI-1,V(9.0,28.6,0),V(12.3,43.6,0)],[LI,V(-9.3,28.6,0),V(-12.5,43.6,0)]].forEach(([j,E,B])=>{const c=COLS[j];c.E=E;c.B=B;c.C=E.clone().lerp(B,0.5);c.dir=B.clone().sub(E).normalize();c.o=kHit(SC,c.dir);});;
/* the vessel tree, in mm on the face */
seed=711;;const KVES=[];;const perpOf=d=>V(-d.y,d.x,0);;
const clearOf=p=>{p=p.clone();for(let k=0;k<30&&kL0(p.x,p.y)<1.7;k++)p.sub(SC).multiplyScalar(1.035).add(SC);return p;};;
const HILA={a:V(-17.2,10,0),v:V(-17.6,6.2,0)};;
/* two segmental branches (upper and lower) go round the pelvis; each column's interlobar vessel starts from the nearer one */
['a','v'].forEach((k,ki)=>{const H=HILA[k],dv=ki?V(0.9,0,0):V(-0.9,0,0),S={up:clearOf(SC.clone().add(V(-2,0.6*SRY,0))).add(dv),low:clearOf(SC.clone().add(V(-2,-0.6*SRY,0))).add(dv)};
  ['up','low'].forEach(w=>{const m=clearOf(H.clone().lerp(S[w],0.5).add(V(0,0,0)));KVES.push({pts:[H.clone().add(V(-0.6,0,0)),H.clone().lerp(m,0.4),m,S[w]],w0:k==='a'?3.6:4.4,w:k==='a'?1.5:1.8,k});});
  COLS.forEach(c=>{const lq=(c.j===LI-1||c.j===LI)?0.55:1,n=perpOf(c.dir),off=n.clone().multiplyScalar((ki?0.8:-0.8)*lq),E=c.E.clone().add(off),B=c.B.clone().add(off),src=E.y>=0?S.up:S.low;
    KVES.push({pts:[src,clearOf(src.clone().lerp(E,0.5)),E],w:(k==='a'?1.05:1.25)*lq,k});
    KVES.push({pts:[E,c.C.clone().add(off),B],w:(k==='a'?0.85:1.0)*lq,k});
    [PYR[c.j],PYR[c.j+1]].forEach(p=>{if(p.lobe)return;const tgt=p.base[1].clone().lerp(SC,-0.03).add(off.clone().multiplyScalar(0.6)),q=B.clone().lerp(tgt,0.5).lerp(SC,-0.045),arc=[B.clone(),q,tgt];
      KVES.push({pts:arc,w:k==='a'?0.6:0.72,k});const ac=new T.CatmullRomCurve3(arc);
      for(let i=1;i<=3;i++){const s0=ac.getPointAt(i/4),o=kHit(SC,s0.clone().sub(SC).normalize()),e=s0.clone().lerp(o,rr(0.6,0.78));
        if(i!==2)KVES.push({pts:[s0,s0.clone().lerp(e,0.5).add(V(rr(-0.3,0.3),rr(-0.3,0.3),0)),e],w:k==='a'?0.16:0.18,k,tip:true});}});});});;
const kPaint=(g,height)=>{const H=(c,h)=>height?'rgb('+h+','+h+','+h+')':c;
  const path=(pts)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(kx(p.x),ky(p.y)):g.moveTo(kx(p.x),ky(p.y)));g.closePath();};
  const dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();};
  g.fillStyle=height?'#000':'rgba(0,0,0,0)';g.fillRect(0,0,KSW,KSH);
  path(KOL);g.fillStyle=H('#6a1f1a',118);g.fill();g.save();g.clip();
  seed=703;
  /* cortex: soft mottling, then glomeruli (tiny dark red knots with a glint) */
  for(let i=0;i<2200;i++){const x=rand()*KSW,y=rand()*KSH,r=rr(1,3.2)*KPX,gr=g.createRadialGradient(x,y,0,x,y,r),lt=rand()<0.5;
    gr.addColorStop(0,height?(lt?'rgba(140,140,140,.25)':'rgba(96,96,96,.25)'):(lt?'rgba(150,58,46,.22)':'rgba(42,8,6,.2)'));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;dot(x,y,r);}
  for(let i=0;i<30000;i++){const x=rand()*KSW,y=rand()*KSH,r=rr(0.07,0.13)*KPX;
    if(height){g.fillStyle='rgba(160,160,160,.55)';dot(x,y,r);}else{g.fillStyle='rgba(70,12,10,.4)';dot(x,y,r);g.fillStyle='rgba(200,110,96,.16)';dot(x-r*0.35,y-r*0.35,r*0.4);}}
  /* renal sinus: lobulated fat, with a small pad of fat round every cup */
  const fatE=(cx,cy,rx,ry,n)=>{g.save();g.beginPath();g.ellipse(kx(cx),ky(cy),rx*KPX,ry*KPX,0,0,7);g.clip();g.fillStyle=H('#d8ad4e',150);g.fillRect(0,0,KSW,KSH);
    for(let i=0;i<n;i++){const a=rand()*6.3,r=Math.sqrt(rand()),x=kx(cx+Math.cos(a)*rx*r),y=ky(cy+Math.sin(a)*ry*r),R=rr(0.45,0.95)*KPX;
      if(height){const gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(215,215,215,.9)');gr.addColorStop(1,'rgba(120,120,120,0)');g.fillStyle=gr;}
      else{const gr=g.createRadialGradient(x-R*0.3,y-R*0.3,0,x,y,R);gr.addColorStop(0,'rgba(255,240,170,.8)');gr.addColorStop(0.75,'rgba(226,184,84,.35)');gr.addColorStop(1,'rgba(150,100,30,.55)');g.fillStyle=gr;}dot(x,y,R);}g.restore();};
  fatE(SC.x,SC.y,SRX*0.97,SRY*0.97,900);fatE(KREC.x,KREC.y,KREC.rx,KREC.ry,140);PYR.forEach(p=>{if(p.lobe)return;const c=p.M(0,-150);fatE(c.x,c.y,p.cr+1.8,p.cr+1.8,70);});
  /* medullary rays: pale streaks running from each pyramid base out into the cortex */
  PYR.forEach(p=>{if(p.lobe)return;for(let k=0;k<26;k++){const f=k/25,q=p.base[0].clone().lerp(p.base[2],f).lerp(p.base[1],0.2*Math.sin(f*Math.PI)),o=kHit(SC,q.clone().sub(SC).normalize()),e=q.clone().lerp(o,rr(0.55,0.72));
    g.strokeStyle=height?'rgba(140,140,140,.3)':'rgba(176,92,78,.28)';g.lineWidth=0.2*KPX;g.beginPath();g.moveTo(kx(q.x),ky(q.y));g.lineTo(kx(e.x),ky(e.y));g.stroke();}});
  /* pyramids (medulla): every one is the lobe's own pyramid (no. 7) painting, placed in its frame; corners rounded */
  PYR.forEach(p=>{if(p.lobe)return;const path=()=>{g.beginPath();p.poly.forEach((q,i)=>i?g.lineTo(kx(q.x),ky(q.y)):g.moveTo(kx(q.x),ky(q.y)));g.closePath();};
    g.save();path();g.clip();if(height){g.fillStyle='rgb(134,134,134)';g.fillRect(0,0,KSW,KSH);}
    else{const O=p.O,t=p.t,d=p.d,st=p.st,sr=p.sr;g.setTransform(t.x*st/40*KPX,-t.y*st/40*KPX,-d.x*sr/40*KPX,d.y*sr/40*KPX,(O.x-t.x*100*st/8+d.x*90*sr/8+30)*KPX,(56-O.y+t.y*100*st/8-d.y*90*sr/8)*KPX);g.drawImage(lCan,0,0);}
    g.restore();if(height){path();g.strokeStyle='rgba(150,150,150,.6)';g.lineWidth=0.18*KPX;g.stroke();}});
  /* blood vessels cut lengthwise: shaded like tubes (dark rim, body, highlight) */
  KVES.forEach(v=>{const c=new T.CatmullRomCurve3(v.pts,false,'centripetal'),N=Math.max(10,Math.ceil(c.getLength()*4)),P=c.getSpacedPoints(N),W=u=>(v.w0||v.w)+(v.w-(v.w0||v.w))*Math.min(1,u*2.2)*(v.tip?1:1);
    const run=(k,col,dx,dy)=>{g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';for(let i=0;i<P.length-1;i++){const u=i/(P.length-1),w=W(u)*k*(v.tip?(1-0.55*u):1);g.lineWidth=Math.max(0.6,w*KPX);g.beginPath();g.moveTo(kx(P[i].x)+dx,ky(P[i].y)+dy);g.lineTo(kx(P[i+1].x)+dx,ky(P[i+1].y)+dy);g.stroke();}};
    if(height){run(1.15,'rgb(150,150,150)',0,0);run(0.75,'rgb(205,205,205)',0,0);run(0.35,'rgb(240,240,240)',0,0);return;}
    const C=v.k==='a'?['#4e0b0e','#a3212a','rgba(255,150,150,.55)']:['#191a46','#383c8c','rgba(150,158,240,.5)'];
    run(1.15,C[0],0,0);run(0.82,C[1],0,0);const o=-0.16*(v.w0||v.w)*KPX;run(0.26,C[2],o,o);});
  g.restore();
  /* fibrous capsule: thin, pale and glossy */
  path(KOL);g.strokeStyle=H('#efe2da',195);g.lineWidth=0.5*KPX;g.stroke();path(KOL);g.strokeStyle=H('rgba(255,255,255,.6)',230);g.lineWidth=0.15*KPX;g.stroke();};;
const kCan=document.createElement('canvas');;await __Y(650,1179);kCan.width=KSW;;kCan.height=KSH;;kPaint(kCan.getContext('2d'),false);;
const kHgt=document.createElement('canvas');;kHgt.width=KSW;;kHgt.height=KSH;;kPaint(kHgt.getContext('2d'),true);;
/* open the cavities: transparent where the cut passes through urine space, a pale wall (urothelium) round each opening */
{const g=kCan.getContext('2d'),im=g.getImageData(0,0,KSW,KSH),D=im.data,hg=kHgt.getContext('2d'),hm=hg.getImageData(0,0,KSW,KSH),HD=hm.data;
  const x0=Math.floor(kx(-21)),x1=Math.ceil(kx(11)),y0=Math.floor(ky(34)),y1=Math.ceil(ky(-34));
  for(let py=y0;py<y1;py++)for(let px=x0;px<x1;px++){const x=px/KPX-30,y=56-py/KPX,L=kL0(x,y),k=(py*KSW+px)*4;if(D[k+3]===0)continue;
    if(L<-0.22){D[k+3]=0;}else if(L<0.42){const w=clamp((L+0.22)/0.64,0,1),c=[224,194,178];for(let q=0;q<3;q++)D[k+q]=Math.round(c[q]*(1-0.25*w*w)+D[k+q]*0.25*w*w);HD[k]=HD[k+1]=HD[k+2]=Math.round(200-40*w);}}
  g.putImageData(im,0,0);hg.putImageData(hm,0,0);
  {const P=PYR[LI],s=KPX/(FLK*LPX),clip=c=>{c.beginPath();P.outl.forEach((q,i)=>i?c.lineTo(kx(q.x),ky(q.y)):c.moveTo(kx(q.x),ky(q.y)));c.closePath();};
    g.save();clip(g);g.clip();g.drawImage(lCan,kx(FLP.x-100/FLK),ky(FLP.y+90/FLK),LCW*s,LCH*s);g.restore();
    hg.save();clip(hg);hg.fillStyle='rgb(122,122,122)';hg.fill();hg.beginPath();P.poly.forEach((q,i)=>i?hg.lineTo(kx(q.x),ky(q.y)):hg.moveTo(kx(q.x),ky(q.y)));hg.closePath();hg.fillStyle='rgb(134,134,134)';hg.fill();
    clip(hg);hg.clip();hg.beginPath();KOL.forEach((q,i)=>i?hg.lineTo(kx(q.x),ky(q.y)):hg.moveTo(kx(q.x),ky(q.y)));hg.closePath();hg.strokeStyle='rgb(195,195,195)';hg.lineWidth=0.5*KPX;hg.stroke();hg.restore();}};
/* relief: normal map from the height canvas */
const kNrm=(()=>{const c=document.createElement('canvas');c.width=KSW;c.height=KSH;const src=kHgt.getContext('2d').getImageData(0,0,KSW,KSH).data,out=c.getContext('2d').createImageData(KSW,KSH),O=out.data,s=3.1;
  for(let y=0;y<KSH;y++){const r0=Math.max(0,y-1)*KSW,r1=y*KSW,r2=Math.min(KSH-1,y+1)*KSW;for(let x=0;x<KSW;x++){const xl=Math.max(0,x-1),xr=Math.min(KSW-1,x+1);
    const dx=(src[(r1+xr)*4]-src[(r1+xl)*4])/255*s,dy=(src[(r2+x)*4]-src[(r0+x)*4])/255*s,l=Math.hypot(dx,dy,1),k=(r1+x)*4;O[k]=Math.round((-dx/l*0.5+0.5)*255);O[k+1]=Math.round((dy/l*0.5+0.5)*255);O[k+2]=Math.round((1/l*0.5+0.5)*255);O[k+3]=255;}}
  c.getContext('2d').putImageData(out,0,0);const t=new T.CanvasTexture(c);t.anisotropy=8;return t;})();;
const kCut=(()=>{const sh=new T.Shape(KOL.map(p=>new T.Vector2(p.x,p.y))),g=new T.ShapeGeometry(sh,6),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+30)/60,(p.getY(i)+56)/112);return g;})();;
{const t=new T.CanvasTexture(kCan);t.encoding=T.sRGBEncoding;t.anisotropy=8;
  WK.scene.add(new T.Mesh(kCut,phys(0xffffff,{map:t,alphaTest:0.5,normalMap:kNrm,normalScale:new T.Vector2(0.8,0.8),roughness:0.5,clearcoat:0.35,clearcoatRoughness:0.4,envMapIntensity:0.55,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0.05})));
  const back=new T.Mesh(kidneyGeo(),phys(0x7e2a23,{map:tOrg,bumpMap:tOrgB,bumpScale:0.05,roughness:0.3,clearcoat:0.9,clearcoatRoughness:0.2,clippingPlanes:CLIP,side:T.DoubleSide}));back.scale.setScalar(KS);WK.scene.add(back);};
/* renal artery and vein outside the kidney: they reach the hilum and continue in the face as the painted vessels */
const kArt=phys(0xc42a2f,{roughness:0.3,clearcoat:0.85,clearcoatRoughness:0.2,bumpMap:tFine,bumpScale:0.04}),kVein=phys(0x3c409c,{roughness:0.3,clearcoat:0.85,clearcoatRoughness:0.2,bumpMap:tFine,bumpScale:0.04});;
{const hx=c=>{let bu=0.5,bd=1e9;for(let i=0;i<=200;i++){const u=i/200,d=Math.abs(c.getPointAt(u).x+17.4);if(d<bd){bd=d;bu=u;}}return bu;};
  const ca=new T.CatmullRomCurve3([V(-64,15,-13),V(-42,11,-8),V(-27,10.6,-4.4),V(-19.5,10,-2.7),V(-16.4,10,-2.9)],false,'centripetal'),cv=new T.CatmullRomCurve3([V(-66,1,-14),V(-44,2,-9.5),V(-28,5,-5.4),V(-20,6.2,-3.2),V(-16.8,6.2,-3.4)],false,'centripetal');
  stube(ca,2.3,kArt,WK.scene,{c0:'cut',c1:'round',rad:24,mid:[[hx(ca),0.35,2]]});stube(cv,2.9,kVein,WK.scene,{c0:'cut',c1:'round',rad:24,mid:[[hx(cv),0.35,2]]});};

/* urine drops: from each papilla through its calyces to the pelvis and down the ureter */
const KDP=PYR.map(p=>{const m=MJ[p.g];return new T.CatmullRomCurve3([p.tip.clone().addScaledVector(p.d,-0.6),p.neck.clone(),m.b.clone(),m.a.clone(),P0.clone()].concat(PELV.slice(1,8).map(q=>q[0].clone())).map(q=>q.setZ(-1.2)));});;
const KDN=70,kdrop=new T.InstancedMesh(new T.SphereGeometry(1,14,10),std(0xf6d53e,{roughness:0.15,emissive:lin(0xb08a00),emissiveIntensity:0.9}),KDN);;kdrop.frustumCulled=false;;WK.scene.add(kdrop);;
const kd=[];;for(let i=0;i<KDN;i++)kd.push({u:(i*0.618)%1,c:KDP[i%KDP.length]});;let kRun=false;;
WK.reset=()=>{kRun=false;};;
WK.update=(dt)=>{kd.forEach((d,i)=>{if(kRun)d.u=(d.u+dt*0.05)%1;d.c.getPointAt(d.u,tmp);dum.position.copy(tmp);dum.scale.setScalar(kRun?0.6*clamp(d.u/0.04,0,1):1e-5);dum.updateMatrix();kdrop.setMatrixAt(i,dum.matrix);});kdrop.instanceMatrix.needsUpdate=true;};;
const AK={cor:kOut(0.45).lerp(SC,0.07).setZ(0.2),med:PYR[4].base[1].clone().lerp(PYR[4].apex,0.45),col:COLS[LI-1].B.clone().lerp(COLS[LI-1].E,0.4).setZ(0.2),pap:PYR[LI].tip.clone().addScaledVector(PYR[LI].d,0.8),
  minor:PYR[LI].M(-18,-162).setZ(-1),major:MJ[0].a.clone().lerp(MJ[0].b,0.55).setZ(-1),pel:P0.clone().setZ(-1.5),ure:PELV[4][0].clone().setZ(-1),
  art:V(-30,8,-5),vein:V(-34,1.8,-7),cap:kOut(-0.9).setZ(0.1),fat:V(-2.2,-7.2,0.2),arc:PYR[4].base[1].clone().lerp(SC,-0.02).setZ(0.4)};;

/* =========================================================
   WORLD U: URINE, a few nanometres of it (1 unit = 1 nm)
   water molecules with dissolved urea, Na+ and Cl- ions and vitamins; each ion wears a shell of water
   ========================================================= */
seed=791525410;/* lean: unused world code removed */

/* =========================================================
   MODULE 3 ADDITIONS: new molecules (lactic acid; alcohol -> acetaldehyde -> acetate; nicotine -> cotinine),
   sweat that carries salt ions, a little urea and lactic acid, water vapour in the breath and in the air sacs,
   liver "detox" mode, body-temperature gauge, quiz panel
   ========================================================= */
makeMol=(base=>type=>{if(['lac','eth','ach','act','nic','cot'].indexOf(type)<0)return base(type);const g=new T.Group();
  const at=(el,x,y,z)=>{const m=new T.Mesh(AG,AMt[el]);m.scale.setScalar(AR[el]);m.position.set(x,y,z||0);g.add(m);return m.position;};
  const B=(a,b)=>{const d=b.clone().sub(a),L=d.length(),m=new T.Mesh(BGe,bondM);m.scale.set(0.24,L,0.24);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(YAX,d.normalize());g.add(m);};
  const H=(p,dx,dy,dz)=>B(p,at('H',p.x+dx,p.y+dy,p.z+(dz||0)));
  const me=c=>{H(c,-0.95,-0.7,0.6);H(c,-1.0,0.35,-0.7);H(c,-0.1,-0.95,-0.95);};
  if(type==='lac'){const c1=at('C',-2.1,-0.7),c2=at('C',0,0.4),c3=at('C',2.1,-0.7);B(c1,c2);B(c2,c3);me(c1);H(c2,0.2,0.5,1.2);
    const o1=at('O',0,2.4);B(c2,o1);H(o1,0.95,0.5);const o2=at('O',2.1,-2.6);B(c3,o2);const o3=at('O',3.9,0.3);B(c3,o3);H(o3,0.95,-0.45);g.add(spriteGlow(0xd6f56a,9));}
  else if(type==='eth'||type==='ach'||type==='act'){const c1=at('C',-1.9,-0.4),c2=at('C',0,0.5);B(c1,c2);me(c1);
    if(type==='eth'){const o=at('O',1.9,-0.4);B(c2,o);H(o,1.0,0.6);H(c2,0,0.9,0.9);H(c2,0,0.9,-0.9);g.add(spriteGlow(0xe4a6ff,8));}
    else if(type==='ach'){B(c2,at('O',1.75,-0.55));H(c2,0.2,1.25,0);g.add(spriteGlow(0xff7f6a,8));}
    else{B(c2,at('O',1.8,-0.45));B(c2,at('O',0.2,2.45));g.add(spriteGlow(0xb6f0a0,8));}}
  else{/* nicotine: pyridine ring + N-methyl pyrrolidine ring; cotinine has an extra C=O next to the ring N */
    const ring=(cx,cy,n,r,a0,els)=>{const P=[];for(let k=0;k<n;k++){const a=a0+k*2*Math.PI/n;P.push(at(els[k],cx+Math.cos(a)*r,cy+Math.sin(a)*r));}for(let k=0;k<n;k++)B(P[k],P[(k+1)%n]);return P;};
    const py=ring(-2.3,0,6,1.45,0,['C','C','N','C','C','C']),pr=ring(1.65,0.3,5,1.25,Math.PI,['C','N','C','C','C']);B(py[0],pr[0]);
    const n1=pr[1],dv=V(n1.x-1.65,n1.y-0.3,0).normalize();B(n1,at('C',n1.x+dv.x*1.55,n1.y+dv.y*1.55));
    if(type==='cot'){const c5=pr[2],d5=V(c5.x-1.65,c5.y-0.3,0).normalize();B(c5,at('O',c5.x+d5.x*1.5,c5.y+d5.y*1.5));}
    g.add(spriteGlow(type==='nic'?0xd9a35b:0xf0d9a0,12));}
  return g;})(makeMol);;

/* sweat: mostly water, with Na+, Cl-, a little urea and lactic acid (one of each in every 12 molecules) */
let SWMIX=false,swN=0;;
function swType(){swN=(swN+1)%12;return swN===2?'na':swN===5?'cl':swN===8?'urea':swN===11?'lac':'h2o';};
/* sweat drop solution: lactic acid molecules (shown only in 'sweat' mode) */
seed=95748543;/* lean: unused world code removed */
/* air sacs: water vapour leaves with the CO2 */
let alvW=false,alvWA=0.3;;
function alvH2O(){const a=rr(1.42,1.74),z=rr(-0.24,-0.06),g=MA.get('h2o');
  MA.mv(g,[angP(a,FR+0.05,z),angP(a,AR_+0.05,z),angP(a+0.02,AR_-0.15,z-0.05),angP(a+0.06,AR_-1.3,z-0.4),angP(a+0.12,AR_-3,z-1.4)],0.5,{shrink:0.6});MA.rec('h2o',g);};
seed=95748543;/* lean: unused world code removed */
/* liver cell, detox: alcohol -> acetaldehyde -> acetate (out to the blood); nicotine -> cotinine (out to the blood, then urine) */
let detN=0;;
function livDetox(){detN++;const sIn=dx=>loc(2.4+dx,fpw/2+0.6,-0.85);
  if(detN%2){const g=ML.get('eth'),p1=loc(0.7,fpw/4+0.1,-0.9);
    ML.mv(g,[sIn(0),loc(0.9,fpw/2+0.55,-0.9),loc(0.6,fpw/2-0.05,-0.9),p1],1,{dur:2.2,shrink:0.12,end:m=>{ML.free(m.obj);
      const a=ML.get('ach'),p2=loc(-0.1,fpw/4-0.05,-0.95);ML.mv(a,[p1,loc(0.3,fpw/4-0.1,-0.95),p2],1,{dur:1.8,grow:0.25,shrink:0.12,end:mm=>{ML.free(mm.obj);
        const c=ML.get('act');ML.mv(c,[p2,loc(-0.4,fpw/4+0.1,-0.92),loc(-0.6,fpw/2-0.05,-0.9),loc(-1.0,fpw/2+0.6,-0.85),loc(-5,fpw/2+0.6,-0.85)],1,{dur:3.4,grow:0.25});ML.rec('act',c);}});ML.rec('ach',a);}});ML.rec('eth',g);}
  else{const g=ML.get('nic'),p1=loc(1.0,fpw/4-0.15,-0.88);
    ML.mv(g,[sIn(-0.3),loc(1.4,fpw/2+0.5,-0.9),loc(1.1,fpw/2-0.05,-0.9),p1],1,{dur:2.2,shrink:0.12,end:m=>{ML.free(m.obj);
      const c=ML.get('cot');ML.mv(c,[p1,loc(0.6,fpw/4-0.05,-0.9),loc(0.2,fpw/2-0.05,-0.9),loc(-0.2,fpw/2+0.6,-0.85),loc(-4.5,fpw/2+0.6,-0.85)],1,{dur:3.6,grow:0.25});ML.rec('cot',c);}});ML.rec('nic',g);}};
seed=95748543;/* lean: unused world code removed */
/* breath: water vapour (blue) leaves with the CO2 on every breath out, through nose and mouth */
const VN=36,vapI=new T.InstancedMesh(new T.SphereGeometry(1,10,8),phys(0x4fb6ff,{emissive:lin(0x2a7cc4),emissiveIntensity:0.9,roughness:0.3,transparent:true,opacity:0.85}),VN);;vapI.frustumCulled=false;;G.lung.add(vapI);;
const VP=[];;for(let i=0;i<VN;i++)VP.push({on:false,u:0,side:0,j:V()});;let vapOn=false,vapAcc=0,vapSide=0;;
/* body-temperature gauge (skin step) */
const G3={mode:'urea',T:0.45,tgt:0.45,auto:false},ghi=$('#ghi'),glo=$('#glo');;
function gaugeMode(m){G3.mode=m;gaugeTitle(m==='temp'?'Body temperature':'Urea in blood');ghi.textContent=m==='temp'?'Too hot':'Harmful';glo.textContent='Normal';gaugeEl.hidden=false;};
{const r0=WB.reset,u0=WB.update;
  WB.reset=()=>{r0();SWMIX=false;swN=0;vapOn=false;vapAcc=0;VP.forEach(c=>{c.on=false;});Object.assign(G3,{mode:'urea',T:0.45,tgt:0.45,auto:false});ghi.textContent='Harmful';glo.textContent='Normal';gaugeTitle('Urea in blood');quizHide();};
  WB.update=(dt,t)=>{u0(dt,t);
    if(G3.mode==='temp'){G3.T+=(G3.tgt-G3.T)*Math.min(1,dt*0.32);if(G3.auto)FD.sweat=G3.T>0.53?Math.min(7,(G3.T-0.5)*24):0;}
    const ph=(breathT%4.6)/4.6;if(vapOn&&ph>0.42){vapAcc+=dt*3.5;while(vapAcc>=1){vapAcc--;const c=VP.find(x=>!x.on);if(c){c.on=true;c.u=0;c.side=vapSide;vapSide^=1;c.j.set(rr(-1,1),rr(-1,1),rr(-1,1));}}}
    VP.forEach((c,i)=>{let s=0;if(c.on){c.u+=dt*0.3;if(c.u>=1)c.on=false;else{co2Path[c.side].getPointAt(c.u,tmp);tmp.addScaledVector(c.j,0.004);s=0.0045*clamp(c.u/0.05,0,1)*clamp((1-c.u)/0.12,0,1);}}
      dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(Math.max(s,1e-5));dum.updateMatrix();vapI.setMatrixAt(i,dum.matrix);});vapI.instanceMatrix.needsUpdate=true;};};await __Y(750,1179);
/* quiz panel: question + 4 options; tap an option (or keys 1-4), or wait for the timed reveal */
const quizEl=$('#quiz'),qqEl=$('#qq'),qoEl=$('#qo'),qnEl=$('#qn');;let QZ=null;;
function quizHide(){QZ=null;quizEl.hidden=true;};
function quiz(n,q,opts,ans,onRev){QZ={ans,rev:false,onRev};quizEl.hidden=false;qnEl.textContent=n+' / '+QN;qqEl.textContent=q;qoEl.className='';
  qoEl.innerHTML=opts.map((o,i)=>'<button type="button" data-i="'+i+'"><b>'+'ABCD'[i]+'</b>'+o+'</button>').join('');};
function quizReveal(pick){if(!QZ||QZ.rev)return;QZ.rev=true;qoEl.classList.add('done');[...qoEl.children].forEach((b,i)=>{if(i===QZ.ans)b.classList.add('right');else if(i===pick)b.classList.add('wrong');});if(QZ.onRev)QZ.onRev();};
qoEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&QZ&&!QZ.rev)quizReveal(+b.dataset.i);});;
document.addEventListener('keydown',e=>{if(QZ&&!QZ.rev&&!quizEl.hidden&&/^[1-4]$/.test(e.key))quizReveal(+e.key-1);});;
const QN=6;;
/* label anchor that stays on one young molecule of a type while it is in the first part of its path (in view), then moves to the next */
const stick=(sys,type,maxU)=>{let cur=null,gen=0;return()=>{if(cur&&cur.alive&&cur.obj.userData.gen===gen&&cur.t/cur.dur<maxU)return cur.obj.position;cur=null;
  for(const m of sys.mv_)if(m.alive&&m.obj.userData.type===type&&m.t/m.dur<maxU&&(!cur||m.t<cur.t))cur=m;if(cur){gen=cur.obj.userData.gen;return cur.obj.position;}return undefined;};};;

/* =========================================================
   MODULE 4 ADDITIONS: bones in the normal view, sphincter rings, nerve to the bladder (brain -> spinal cord -> bladder),
   tear + salivary glands, kidney size lines, lifted-out bladder,
   WORLD B: BLADDER cut open (1 unit = 1 mm), WORLD V: URETER OPENING in section (1 unit = 1 mm), sort board
   ========================================================= */
const ssm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};;
/* bones shown without X-ray (step 1: backbone and ribs behind the kidneys) */
let boneK=0,boneT=0;;const showBones=k=>{boneT=k;};;
const ribPt=(i,s,th)=>{const yb=1.445-(i-1)*0.0265,a=torsoR(yb-0.03)*0.9,b=a*0.6,yf=yb-0.055-0.003*i;return V(s*a*Math.sin(th),yb+(yf-yb)*th/Math.PI,-b*Math.cos(th));};;
/* sphincters: rings of circular muscle round the start of the urethra (inner, at the bladder neck) and lower down (outer) */
M.sph=organ(0xc8463f,{bumpMap:tFine,bumpScale:0.3,emissive:lin(0xff3020),emissiveIntensity:0});;M.sph.userData.base=1;;FO.uri.mats.push(M.sph);;XRM.set(M.sph,xrMat(0.05,0.3));;
const SPH_B=[];;[[V(0,0.869,0.0138),0.0043,0.0015],[V(0,0.851,0.0179),0.0047,0.0021]].forEach(([p,R0,r])=>{const m=new T.Mesh(new T.TorusGeometry(R0,r,14,40),M.sph);m.position.copy(p);m.rotation.x=Math.PI/2-0.15;G.uri.add(m);SPH_B.push(m);});;
let sphGlow=0;;
/* nerve: spinal cord -> down the back of the pelvis -> bladder wall, with a branch to the sphincter */
M.nerve=organ(0xf3e6a8,{bumpMap:tFine,bumpScale:0.2,emissive:lin(0xffe070),emissiveIntensity:0.35,roughness:0.4});;M.nerve.userData.base=1;;XRM.set(M.nerve,xrMat(0.03,0.3));;
G.nrv=new T.Group();;human.add(G.nrv);;FO.nrv={g:G.nrv,mats:[M.nerve],cur:0,tgt:0};;
const NRV=[V(0,1.1,-0.075),V(0,1.03,-0.074),V(0,0.97,-0.073),V(0.006,0.93,-0.066),V(0.014,0.908,-0.046),V(0.017,0.899,-0.026),V(0.016,0.897,-0.015)];;
const NSP=[V(0.006,0.93,-0.066),V(0.019,0.89,-0.04),V(0.013,0.865,-0.006),V(0.006,0.854,0.009)];;
vesC(NRV,0.0019,M.nerve,G.nrv,{f0:0.8,f1:0.9});;vesC(NSP,0.0013,M.nerve,G.nrv,{f0:0.9,f1:0.9});;
const NBR=[V(0.03,1.735,0.035),V(0.012,1.7,0.012),V(0,1.675,0),V(0,1.645,-0.008),V(0,1.615,-0.022),V(0,1.59,-0.03),V(0,1.5,-0.045),V(0,1.3,-0.072)];;
Object.assign(R,{nUp:new Route(NRV.slice().reverse().concat(NBR.slice().reverse())),nDn:new Route(NBR.concat(NRV)),nSp:new Route(NBR.concat(NRV.slice(0,4),NSP.slice(1)))});;
const NI=new PFlow(60,0.0052);;const NS={up:0,dn:0,acc:0,accD:0};;let brainGlow=0;;
M.cortex.emissive=lin(0x3ef0ff);;M.cortex.emissiveIntensity=0;;
/* glands that make secretions: tear (lacrimal) glands and salivary glands (parotid, submandibular, sublingual) with their ducts */
M.gland=organ(0xc98a6c,{bumpMap:tSponge,bumpScale:0.6,roughness:0.5,emissive:lin(0xff9a70),emissiveIntensity:0});;M.gland.userData.base=1;;XRM.set(M.gland,xrMat(0.04,0.3));;
G.gl=new T.Group();;human.add(G.gl);;FO.gl={g:G.gl,mats:[M.gland],cur:0,tgt:0};;
const lobGeo=(()=>{seed=1401;const c=[];for(let i=0;i<5;i++)c.push([V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),rr(0,6)]);
  return deform(new T.SphereGeometry(1,40,28),v=>{const n=v.clone().normalize();let d=0;c.forEach(([q,p])=>{d+=Math.sin(9*n.dot(q)+p);});v.multiplyScalar(1+0.06*d/5+0.05*Math.abs(Math.sin(n.x*11)*Math.sin(n.y*13)));});})();;
const GLD={};;
[1,-1].forEach(s=>{const e=(k,p,sc,rot)=>{const m=new T.Mesh(lobGeo,M.gland);m.position.copy(p);m.scale.set(sc[0],sc[1],sc[2]);if(rot)m.rotation.set(rot[0],rot[1],rot[2]);G.gl.add(m);GLD[k+s]=p.clone();};
  e('lac',V(s*0.043,1.688,0.074),[0.0075,0.0042,0.0055],[0,s*0.5,s*0.3]);
  e('par',V(s*0.057,1.612,0.018),[0.008,0.016,0.009],[0.15,0,0]);e('smd',V(s*0.034,1.578,0.046),[0.009,0.006,0.008]);e('sbl',V(s*0.013,1.594,0.077),[0.008,0.0028,0.004],[0,s*0.6,0]);
  vesC([V(s*0.054,1.617,0.03),V(s*0.05,1.62,0.055),V(s*0.038,1.619,0.075),V(s*0.031,1.618,0.083)],0.0011,M.gland,G.gl,{f0:0.9,c1:'round'});
  vesC([V(s*0.031,1.581,0.054),V(s*0.022,1.588,0.07),V(s*0.01,1.594,0.088),V(s*0.004,1.597,0.094)],0.001,M.gland,G.gl,{f0:0.9});
  vesC([V(s*0.04,1.684,0.08),V(s*0.034,1.682,0.088),V(s*0.028,1.68,0.092)],0.0007,M.gland,G.gl,{f0:0.9});});;
/* face surface (for tears running down the cheek): ray onto the head scan */
const faceMesh=(()=>{let b=null;shell.children.forEach(o=>{if(o.material===bodyMat&&o.geometry.attributes.position.count>(b?b.geometry.attributes.position.count:5000))b=o;});return b;})();;
const faceZ=(x,y)=>{const rc=new T.Raycaster(V(x,y,0.4),V(0,0,-1));human.updateMatrixWorld(true);const h=faceMesh?rc.intersectObject(faceMesh):[];return h.length?h[0].point.z:0.1;};;
const TEARP=[1,-1].map(s=>[[0.04,1.684],[0.034,1.673],[0.03,1.663],[0.033,1.652],[0.038,1.638],[0.041,1.622],[0.042,1.606]].map(([x,y],i)=>V(s*x,y,(i<2?faceZ(s*x,y)-0.004:faceZ(s*x,y)+0.0015))));;
const SALP=[1,-1].map(s=>[V(s*0.031,1.581,0.054),V(s*0.022,1.588,0.07),V(s*0.01,1.594,0.088),V(s*0.005,1.6,0.095),V(s*0.004,1.606,0.098)]).concat([1,-1].map(s=>[V(s*0.054,1.617,0.03),V(s*0.05,1.62,0.055),V(s*0.038,1.619,0.075),V(s*0.028,1.616,0.084),V(s*0.02,1.612,0.09)]));;await __Y(800,1179);
const TR=TEARP.map(p=>new Route(p)),SR=SALP.map(p=>new Route(p));;
const MR=[],NIP={};;seed=1451;;
[1,-1].forEach(s=>{const zc=x=>{const r=torsoR(1.3)*0.99;return 0.62*Math.sqrt(Math.max(0,r*r-x*x));},nx=s*0.085,nip=V(nx,1.3,zc(nx)-0.001);NIP[s]=nip;
  const ar=new T.Mesh(new T.CircleGeometry(0.008,32),M.gland);ar.position.copy(nip).add(V(0,0,0.0015));ar.lookAt(nip.clone().add(V(s*0.35,0,1)));G.gl.add(ar);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2+0.2,R0=rr(0.026,0.038),x=nx+Math.cos(a)*R0*(s*Math.cos(a)>0?1.15:0.9),y=1.3+Math.sin(a)*R0*0.95,p=V(x,y,zc(x)-0.012);
    const m=new T.Mesh(lobGeo,M.gland);m.position.copy(p);m.scale.set(0.0065,0.0045,0.0035);m.rotation.z=a;G.gl.add(m);
    const pts=[p.clone().lerp(nip,0.12),p.clone().lerp(nip,0.55).add(V(0,0,0.003)),nip.clone().add(V(0,0,-0.004))];vesC(pts,0.0008,M.gland,G.gl,{f0:0.9,f1:0.6});MR.push(new Route([p].concat(pts,[nip])));}});;
const SECR={tear:0,sal:0,ins:0,milk:0,acc:{}};;
const COL4={tear:0xa9dcff,sal:0xd6eeff,ins:0xd7b3ff,nup:0x3ef0ff,ndn:0xff4fd8,blood:0xd8343a,vein:0x6a6fe0};;
/* kidney size lines on the lifted kidney (fade in/out with dimK) */
const dimMat=new T.MeshBasicMaterial({color:0x3ef0ff,transparent:true,opacity:0,depthTest:false,blending:T.AdditiveBlending});;let dimK=0,dimT=0;;
const dimLine=(grp,a,b,tk)=>{const d=b.clone().sub(a),L=d.length(),m=new T.Mesh(new T.CylinderGeometry(0.0006,0.0006,L,8),dimMat);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(YAX,d.clone().normalize());m.renderOrder=1001;grp.add(m);
  [a,b].forEach(p=>{const t=new T.Mesh(new T.CylinderGeometry(0.0006,0.0006,0.012,8),dimMat);t.position.copy(p);t.quaternion.setFromUnitVectors(YAX,tk.clone().normalize());t.renderOrder=1001;grp.add(t);});};;
const KDIM={};;
{const k0=kid[0];k0.m.updateMatrixWorld(true);const p=KG.attributes.position;let x0=1e9,x1=-1e9;for(let i=0;i<p.count;i++)if(Math.abs(p.getY(i)-0.32)<0.04){x0=Math.min(x0,p.getX(i));x1=Math.max(x1,p.getX(i));}
  const W_=(x,y)=>k0.m.localToWorld(V(x,y,0.36));KDIM.top=W_(0.58,1);KDIM.bot=W_(0.58,-1);KDIM.l=W_(x0,0.32);KDIM.r=W_(x1,0.32);KDIM.lenMid=KDIM.top.clone().lerp(KDIM.bot,0.5);KDIM.widMid=KDIM.l.clone().lerp(KDIM.r,0.5);
  KDIM.top0=k0.m.localToWorld(V(0.58,1,0.36));};
/* level lines at the top of each kidney (right kidney lower) */
const lvlMat=new T.MeshBasicMaterial({color:0xffd84a,transparent:true,opacity:0,depthTest:false,blending:T.AdditiveBlending});;let lvlK=0,lvlT=0;;
const KTOP=kid.map(k=>{k.m.updateMatrixWorld(true);let b=null;const p=KG.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);k.m.localToWorld(v);if(!b||v.y>b.y)b=v.clone();}return b;});;
KTOP.forEach((t,i)=>{const m=new T.Mesh(new T.CylinderGeometry(0.0007,0.0007,0.1,8),lvlMat);m.rotation.z=Math.PI/2;m.position.set(t.x,t.y,t.z+0.035);m.renderOrder=1001;human.add(m);});;
const _wbReset4=WB.reset,_wbUpd4=WB.update;;
WB.reset=()=>{_wbReset4();boneK=boneT=0;M.bone.opacity=0;sphGlow=0;NI.clear();NS.up=NS.dn=0;brainGlow=0;SECR.tear=SECR.sal=SECR.ins=SECR.milk=0;SECR.acc={};dimK=dimT=0;lvlK=lvlT=0;sortHide();
  SPH_B.forEach(m=>m.scale.setScalar(1));};;
WB.update=(dt,t)=>{_wbUpd4(dt,t);
  boneK+=(boneT-boneK)*Math.min(1,dt*2.5);if(!XRAY){G.bone.visible=boneK>0.02;M.bone.opacity=boneK;M.bone.depthWrite=boneK>0.9;}
  sphGlow=Math.max(0,sphGlow-dt*0.5);M.sph.emissiveIntensity=sphGlow*0.6;
  const vo=U.voiding?1:0;SPH_B.forEach(m=>{const k=m.scale.x+((vo?1.35:1)-m.scale.x)*Math.min(1,dt*3);m.scale.set(k,k,vo?0.75:1);});
  if(NS.up>0){NS.acc+=NS.up*dt;while(NS.acc>=1){NS.acc--;NI.add([legR(R.nUp,0.32)],COL4.nup,()=>{brainGlow=1;});}}
  if(NS.dn>0){NS.accD+=NS.dn*dt;while(NS.accD>=1){NS.accD--;const sp_=rand()<0.45;NI.add([legR(sp_?R.nSp:R.nDn,0.32)],COL4.ndn,()=>{sphGlow=1;});}}
  NI.update(dt,t);brainGlow=Math.max(0,brainGlow-dt*0.7);M.cortex.emissiveIntensity=brainGlow*0.5;
  const fs=(k,fn)=>{if(SECR[k]>0){SECR.acc[k]=(SECR.acc[k]||0)+SECR[k]*dt;while(SECR.acc[k]>=1){SECR.acc[k]--;fn();}}};
  fs('tear',()=>{const r=TR[rand()<0.5?0:1];PF.add([legR(r,0.03)],COL4.tear,null,0.28);M.gland.emissiveIntensity=0.3;});
  fs('sal',()=>{const r=SR[(rand()*4)|0];PF.add([legR(r,0.04)],COL4.sal,null,0.3);M.gland.emissiveIntensity=0.3;});
  fs('milk',()=>{const r=MR[(rand()*MR.length)|0];PF.add([legR(r,0.02)],0xf7f3e6,null,0.32);M.gland.emissiveIntensity=0.3;});
  fs('ins',()=>{const d0=R.splen.near(SPLV[3]);PF.add([hop(A.panc,SPLV[3],0.06),legR(R.splen,undefined,d0)],COL4.ins,()=>{const p=bodyPoint(V()),reg=REG;PF.add([legR(R.hep),pul()].concat(artLegs(reg,p)),COL4.ins);});});
  M.gland.emissiveIntensity=Math.max(0,M.gland.emissiveIntensity-dt*0.4);
  dimK+=(dimT-dimK)*Math.min(1,dt*3);dimMat.opacity=dimK*0.95;lvlK+=(lvlT-lvlK)*Math.min(1,dt*3);lvlMat.opacity=lvlK*0.95;};;
/* kidney size lines go on the lifted-out kidney */
{const k0=kid[0],ax=k0.m.localToWorld(V(1,0,0)).sub(k0.m.position),ay=k0.m.localToWorld(V(0,1,0)).sub(k0.m.position);dimLine(EX.kid.inner,KDIM.top,KDIM.bot,ax);dimLine(EX.kid.inner,KDIM.l,KDIM.r,ay);};

/* =========================================================
   BLADDER SHAPE (1 unit = 1 mm, centre of the bladder at the origin; same axes as the body: y up, z to the front, x = patient's left)
   one distance function gives: muscular wall with folded lining (rugae), smooth triangle (trigone) at the back of the floor,
   two ureters that run slantwise through the wall and open on small raised mounds, the neck with the inner sphincter,
   the urethra with the outer sphincter. Used for the lifted-out bladder (outside) and the cut-open bladder (inside).
   ========================================================= */
const BLa=31,BLb=27,BLw=3.6;;
const sdEll=(x,y,z,a,b)=>{const k0=Math.sqrt(x*x/(a*a)+y*y/(b*b)+z*z/(a*a)),k1=Math.sqrt(x*x/(a*a*a*a)+y*y/(b*b*b*b)+z*z/(a*a*a*a));return k1>1e-9?k0*(k0-1)/k1:-Math.min(a,b);};;
const NA=V(0,-14,0),NB=V(0,-31,0),UA=V(0,-29,0),UB=V(0,-92,0),CA=V(0,-12,0),CB=V(0,-31,0),ULA=V(0,-27,0),ULB=V(0,-95,0);;
const bOuter0=(x,y,z)=>{let d=smin(sdEll(x,y,z,BLa,BLb),sdCone(x,y,z,NA,NB,15,5.2),7);d=smin(d,sdCone(x,y,z,UA,UB,4.3,4.1),3);
  const rho=Math.hypot(x,z);d=smin(d,Math.hypot(rho-5.4,(y+29.2)*0.95)-2.3,1.4);d=smin(d,Math.hypot(rho-4.6,(y+50)*0.62)-2.1,1.4);return d;};;
const bCav0=(x,y,z)=>smin(sdEll(x,y,z,BLa-BLw,BLb-BLw),sdCone(x,y,z,CA,CB,10.5,2.6),6);;
const rugW=(x,y,z)=>{const tr=ssm(-4,-10,y)*ssm(-6,-12,z)*ssm(19,13,Math.abs(x));return(1-tr)*(1-ssm(-15,-21,y));};;
const rug=(x,y,z)=>Math.abs(Math.sin(0.42*y+2.0*Math.sin(0.15*x+0.1*z)))+0.7*Math.abs(Math.sin(0.36*x-0.28*z+1.6*Math.sin(0.17*y)))-0.95;;
const bCav=(x,y,z)=>bCav0(x,y,z)+0.95*rug(x,y,z)*rugW(x,y,z);;
/* surface points along a direction from the centre (bisection on a distance function) */
const bHit=(f,d)=>{let a=0,b=60;for(let i=0;i<40;i++){const m=(a+b)/2;if(f(d.x*m,d.y*m,d.z*m)<0)a=m;else b=m;}return d.clone().multiplyScalar(a);};;
/* ureters: outside the bladder (from above, behind and to the side) -> slant through the wall -> open on a mound inside */
const URT=[1,-1].map(s=>{const dO=V(s*0.42,-0.5,-0.76).normalize(),dE=V(s*0.7,-0.25,-0.67).normalize(),O=bHit(bCav0,dO),E=bHit(bOuter0,dE);
  const mid=t=>{const d=dE.clone().lerp(dO,t).normalize(),ro=bHit(bOuter0,d).length(),ri=bHit(bCav0,d).length();return d.multiplyScalar(ro+(ri-ro)*(0.15+0.62*t));};
  const out=[E.clone().addScaledVector(dE,22).add(V(s*6,26,-6)),E.clone().addScaledVector(dE,13).add(V(s*2,12,-3)),E.clone().addScaledVector(dE,5).add(V(0,2.5,0)),E.clone().addScaledVector(dE,1.5)];
  const tun=[mid(0.3),mid(0.62),O.clone().addScaledVector(dO,-0.4)],tip=O.clone().addScaledVector(dO,-2.2);
  return{s,O,E,dO,dE,out,tun,tip,mound:O.clone().addScaledVector(dO,-0.2),cutN:out[0].clone().sub(out[1]).normalize(),end:out[0]};});;
const UPR=[];;URT.forEach(u=>{const P=u.out.concat(u.tun);for(let i=0;i<P.length-1;i++){const k=i/(P.length-2);UPR.push({first:i===0,a:P[i],b:P[i+1],ro:i<u.out.length-1?2.3:2.0,rl:1.05-0.35*Math.max(0,(i-(u.out.length-2))/(u.tun.length)),u});}
  UPR.push({a:u.tun[u.tun.length-1],b:u.tip,ro:0,rl:0.62,u,lumOnly:true});});;
UPR.forEach(q=>{const m=Math.max(q.ro,q.rl)+3;q.x0=Math.min(q.a.x,q.b.x)-m;q.x1=Math.max(q.a.x,q.b.x)+m;q.y0=Math.min(q.a.y,q.b.y)-m;q.y1=Math.max(q.a.y,q.b.y)+m;q.z0=Math.min(q.a.z,q.b.z)-m;q.z1=Math.max(q.a.z,q.b.z)+m;});;
const inB=(q,x,y,z)=>x>q.x0&&x<q.x1&&y>q.y0&&y<q.y1&&z>q.z0&&z<q.z1;;
function urW(x,y,z){let d=1e9;for(const q of UPR){if(q.lumOnly||!inB(q,x,y,z))continue;let v=sdCone(x,y,z,q.a,q.b,q.ro,q.ro);if(q.first)v=Math.max(v,q.u.cutN.x*(x-q.u.end.x)+q.u.cutN.y*(y-q.u.end.y)+q.u.cutN.z*(z-q.u.end.z));d=Math.min(d,v);}return d;};
function urL(x,y,z){let d=1e9;for(const q of UPR){if(!inB(q,x,y,z))continue;d=Math.min(d,sdCone(x,y,z,q.a,q.b,q.rl,q.rl));}return d;};
const mounds=(x,y,z)=>{let d=1e9;for(const u of URT){const dx=x-u.mound.x,dy=y-u.mound.y,dz=z-u.mound.z;if(Math.abs(dx)>8||Math.abs(dy)>8||Math.abs(dz)>8)continue;d=Math.min(d,Math.hypot(dx,dy,dz)-2.5);}return d;};;
const uLum=(x,y,z)=>Math.min(urL(x,y,z),sdCone(x,y,z,ULA,ULB,2.6,2.6));;
/* whole bladder from outside (lifted out): solid, cut ends show the lumen */
const bOut=(x,y,z)=>{let d=smin(bOuter0(x,y,z),urW(x,y,z),2);d=smax(d,-uLum(x,y,z),0.3);return Math.max(d,-(y+78));};;
/* cut open (front half removed): wall only */
const bWall=(x,y,z)=>{let d=smin(bOuter0(x,y,z),urW(x,y,z),2);d=smax(d,-bCav(x,y,z),0.5);d=smin(d,mounds(x,y,z),1.3);d=smax(d,-uLum(x,y,z),0.35);return Math.max(d,-(y+78),z);};;
/* colours: lining pink with folds, trigone smooth, muscle bundles, sphincter rings, ureter tan */
const BC4={uro:new T.Color(0xe6a39b),lp:new T.Color(0xf0c3b4),mus:new T.Color(0xa84a40),mus2:new T.Color(0x7c2f2a),adv:new T.Color(0xe9d2b4),tri:new T.Color(0xd9857a),sph:new T.Color(0xd23c32),ure:new T.Color(0xc99a7e),ureL:new T.Color(0xe7c1ae),out:new T.Color(0xc4675b)};;
Object.values(BC4).forEach(c=>c.convertSRGBToLinear());;
const bFib=(x,y,z)=>0.5+0.5*Math.sin(0.95*(0.62*x+0.78*y)+1.8*Math.sin(0.19*z+0.13*x-0.07*y))*(0.7+0.3*Math.sin(0.6*(0.78*x-0.62*y)+1.3*Math.sin(0.23*z)));;
function bCol(x,y,z,c,cut){const rho=Math.hypot(x,z),dI=Math.hypot(rho-5.4,(y+29.2)*0.95),dE=Math.hypot(rho-4.6,(y+50)*0.62),uw=urW(x,y,z),ul=urL(x,y,z),dl=Math.min(bCav(x,y,z),uLum(x,y,z)),dO=-bOuter0(x,y,z),fib=bFib(x,y,z);
  const ks=Math.max(1-ssm(2.1,2.8,dI),1-ssm(1.9,2.6,dE));
  if(cut&&z>-0.45){c.copy(BC4.mus).lerp(BC4.mus2,fib*0.55);c.lerp(BC4.sph,ks*0.9);if(ks>0.3)c.multiplyScalar(0.88+0.14*Math.abs(Math.sin(rho*5.5)));
    c.lerp(BC4.adv,(1-ssm(0.3,0.75,dO))*ssm(0.2,0.6,uw));c.lerp(BC4.lp,1-ssm(0.9,1.55,dl));c.lerp(BC4.uro,1-ssm(0.28,0.62,dl));
    const kw=1-ssm(-0.05,0.35,uw);c.lerp(BC4.ure,kw);c.lerp(BC4.ureL,kw*(1-ssm(0.2,0.55,ul)));return;}
  if(uw<0.3&&dl>0.2){c.copy(BC4.ure).multiplyScalar(0.92+0.1*Math.sin(y*2.5));return;}
  if(dl<0.5&&dO>0.8){const r=rug(x,y,z)*rugW(x,y,z),tr=1-rugW(x,y,z),mk=1-ssm(0.2,1.2,mounds(x,y,z));c.copy(BC4.uro).lerp(BC4.tri,tr*0.7).multiplyScalar(0.86+0.22*clamp(r+0.5,0,1));c.lerp(BC4.lp,mk*0.75);
    if(mk>0)c.lerp(BC4.mus2,(1-ssm(0.15,0.6,ul))*mk*0.85);return;}
  c.copy(BC4.out).lerp(BC4.mus2,fib*0.3).lerp(BC4.sph,ks*0.6).multiplyScalar(0.94+0.06*fib);};
seed=1501;;
const blaGeoOut=sdfMesh(bOut,V(-47,-79,-46),V(47,30,33),1.0,(x,y,z,c)=>bCol(x,y,z,c,false));;
const blaMat=()=>phys(0xffffff,{vertexColors:true,roughness:0.36,clearcoat:0.85,clearcoatRoughness:0.2,bumpMap:tFine,bumpScale:0.05,side:T.DoubleSide});;
/* lifted-out bladder: grows, turns, then is cut open (registered zoom into the bladder world) */
exDef('bla',BC.clone(),V(0,0.95,0.5),3.0,0,[],(inner)=>{const m=new T.Mesh(blaGeoOut,blaMat());m.position.copy(BC);m.scale.setScalar(0.001);inner.add(m);});;
EX.bla.srcs=[bladder,urineIn].concat(SPH_B);;
const CAMB=[[0.13,0.9,1.47],[0.0,0.875,0.5]];;
const blaP=(x,y,z)=>exP('bla',BC.x+x*0.001,BC.y+y*0.001,BC.z+z*0.001);;await __Y(850,1179);
const regBla=()=>{const e=EX.bla;e.g.updateMatrixWorld(true);const q=new T.Quaternion();e.g.getWorldQuaternion(q);return{c:exPt('bla',BC),n:V(0,0,0),k:1/(0.001*e.g.scale.x),q:q.invert()};};;

/* =========================================================
   WORLD B: BLADDER cut open (1 unit = 1 mm). Front half removed: we look at the inside of the back wall.
   Urine fills it to a level; ureters squirt urine in from their openings; on passing urine the wall contracts,
   the sphincters relax and urine runs down the urethra.
   ========================================================= */
seed=1601;/* lean: unused world code removed */

/* =========================================================
   SORT BOARD (step 6): secretion or excretion?
   ========================================================= */
const sortEl=$('#sort');;
function sortHide(){if(sortEl){sortEl.hidden=true;sortEl.querySelectorAll('.items').forEach(e=>{e.textContent='';});}};
function sortShow(){if(sortEl)sortEl.hidden=false;};
const SORTI=[['Tears','sec','keep the eye moist and wash away dust'],['Saliva','sec','wets food and starts digesting starch'],['Sweat','sec','cools the body; carries only a little waste'],
  ['Milk','sec','food for the baby'],['Insulin','sec','a hormone that controls blood sugar'],['Urine','exc','carries away urea, extra salts and water']];;
function sortTo(n){if(!sortEl)return;sortShow();for(let i=0;i<n;i++){if(sortEl.querySelector('.it[data-i="'+i+'"]'))continue;const[name,kind,why]=SORTI[i],d=document.createElement('div');d.className='it '+kind;d.dataset.i=i;d.innerHTML='<b>'+name+'</b><small>'+why+'</small>';
  sortEl.querySelector('.col.'+kind+' .items').appendChild(d);void d.offsetWidth;d.classList.add('on');}};
/* blood flow for step 5: arteries (red), veins (blue), urea (orange) */
const BF={a:0,v:0,u:0,acc:{}};;
[1,-1].forEach(s=>{R['rv'+s]=new Route(VS['renV'+s].concat(VS.ivc.slice(2)));});;
const _wbUpd4b=WB.update,_wbReset4b=WB.reset;;
WB.reset=()=>{_wbReset4b();BF.a=BF.v=BF.u=0;BF.acc={};if(typeof BD4!=='undefined')BD4.vmode=0;};;
WB.update=(dt,t)=>{_wbUpd4b(dt,t);const fb=(k,fn)=>{if(BF[k]>0){BF.acc[k]=(BF.acc[k]||0)+BF[k]*dt;while(BF.acc[k]>=1){BF.acc[k]--;fn();}}};
  fb('a',()=>{const s=rand()<0.5?1:-1;if(rand()<0.7)PF.add([legR(R['aRen'+s])],COL4.blood,()=>{if(BF.v>0)PF.add([legR(R['rv'+s])],COL4.vein);},0.8);else PF.add([legR(R.aTor)],COL4.blood,null,0.8);});
  fb('v',()=>{const s=rand()<0.5?1:-1;if(rand()<0.6)PF.add([legR(R['rv'+s])],COL4.vein,null,0.8);else{const r=R['leg'+s];PF.add([legR(r,undefined,r.near(V(s*0.05,0.87,-0.016)))],COL4.vein,null,0.8);}});
  fb('u',()=>{const s=rand()<0.5?1:-1;PF.add([legR(R['aRen'+s])],0xff8a10,()=>{kGlow=Math.max(kGlow,0.5);});});};;
/* =========================================================
   MODULE 5 ADDITIONS (1): the cut kidney (WORLD ksec)
   - region glow over the cut face: cortex (cyan), pyramids = medulla (magenta, can be counted one by one),
     renal columns (yellow, light flows in from the cortex down between the pyramids), papillae (green)
   - the front half of the kidney: in place when the registered zoom lands (so it matches the lifted kidney),
     then it opens like a book along the outer edge (KO.t=1) or opens and is set aside (KO.t=2)
   ========================================================= */
const KM={c:0,m:0,col:0,p:0,n:0,r:0,sl:0,s:-1,tc:0,tm:0,tcol:0,tp:0,tn:0,tr:0,tsl:0,nr:1.6,t:0};;
const KMT=(()=>{const W=512,H=1024,X=x=>(x+30)*W/60,Y=y=>(56-y)*H/112;
  const draw=fn=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';fn(g);const d=g.getImageData(0,0,W,H).data,o=new Float32Array(W*H);for(let i=0;i<W*H;i++)o[i]=d[i*4+3]/255;return o;};
  const poly=(g,pts)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y)));g.closePath();};
  const pyrPath=(g,p)=>{poly(g,p.poly);};

  const papPath=(g,p)=>{poly(g,PYR[PAP.indexOf(p)].ppoly);};




  const O=draw(g=>{poly(g,KOL);g.fill();}),P=draw(g=>PYR.forEach(p=>{pyrPath(g,p);g.fill();})),PA=draw(g=>PAP.forEach(p=>{papPath(g,p);g.fill();}));
  const SI=draw(g=>{g.beginPath();g.ellipse(X(SC.x),Y(SC.y),SRX*0.96*W/60,SRY*0.96*H/112,0,0,7);g.fill();g.beginPath();g.ellipse(X(KREC.x),Y(KREC.y),KREC.rx*W/60,KREC.ry*H/112,0,0,7);g.fill();PYR.forEach(p=>{if(p.lobe)return;const c=p.M(0,-150),r=p.cr+1.8;g.beginPath();g.ellipse(X(c.x),Y(c.y),r*W/60,r*H/112,0,0,7);g.fill();});});
  const CQ=draw(g=>{for(let j=0;j<PYR.length-1;j++){const a=PYR[j],b=PYR[j+1];poly(g,[a.base[2],b.base[0],b.apex,a.apex]);g.fill();}});
  const D=new Float32Array(W*H*4);
  for(let r=0;r<H;r++)for(let c=0;c<W;c++){const i=r*W+c,x=(c+0.5)*60/W-30,y=56-(r+0.5)*112/H,L=kL0(x,y),keep=1-clamp((-L-0.05)/0.35,0,1);
    const o=O[i],p=Math.max(P[i],PA[i]),si=SI[i],col=CQ[i]*(1-p)*(1-si)*o,cor=o*(1-p)*(1-si)*(1-col),k=((H-1-r)*W+c)*4;
    D[k]=cor*keep;D[k+1]=p*o*keep;D[k+2]=col*keep;D[k+3]=PA[i]*o*keep;}
  /* soften the borders (two box blurs each way, radius 5 texels ~0.6 mm): gives the neon edge a width that stays even at every zoom */
  const tmpA=new Float32Array(Math.max(W,H)),blur=(horiz)=>{const n=horiz?W:H,m=horiz?H:W,R=5;for(let q=0;q<4;q++)for(let l=0;l<m;l++){const at=i=>(horiz?(l*W+i):(i*W+l))*4+q;
      for(let i=0;i<n;i++)tmpA[i]=D[at(i)];let acc=0;for(let i=-R;i<=R;i++)acc+=tmpA[clamp(i,0,n-1)];for(let i=0;i<n;i++){D[at(i)]=acc/(2*R+1);acc+=tmpA[Math.min(n-1,i+R+1)]-tmpA[Math.max(0,i-R)];}}};
  blur(true);blur(false);blur(true);blur(false);
  const U8=new Uint8Array(D.length);for(let i=0;i<D.length;i++)U8[i]=Math.round(clamp(D[i],0,1)*255);
  const t=new T.DataTexture(U8,W,H,T.RGBAFormat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;})();;
const KGM=new T.ShaderMaterial({uniforms:{tM:{value:KMT},uC:{value:0},uM:{value:0},uCol:{value:0},uP:{value:0},uN:{value:0},uR:{value:0},uT:{value:0},uS:{value:-1},uSl:{value:0},uBd:{value:COLS.map(c=>{const m=c.E.clone().lerp(c.B,0.5);return Math.atan2((m.y-SC.y)/SRY,(m.x-SC.x)/SRX);})}},
  vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tM;uniform float uC,uM,uCol,uP,uN,uR,uT,uS,uSl;uniform float uBd['+COLS.length+'];varying vec2 vU;\n'+
    'float ed(float v){float w=fwidth(v)*2.2+1e-3,d=(v-.5)/w;return exp(-d*d*2.);}\n'+
    'void main(){vec4 m=texture2D(tM,vU);float x=vU.x*60.-30.,y=vU.y*112.-56.;vec2 q=vec2((x+'+(-SC.x).toFixed(2)+')/'+SRX.toFixed(2)+',y/'+SRY.toFixed(2)+');float e=length(q),b=atan(q.y,q.x);\n'+
    'float id=0.;for(int j=0;j<'+COLS.length+';j++)id+=step(uBd[j],b);\n'+
    'float on=step(id+.5,uN),fr=on*clamp(1.-(uN-id-1.),0.,1.);float mOn=max(max(uM,on),(1.-step(.5,abs(id-uS)))*uSl);\n'+
    'float rv=smoothstep(-.12,.12,e-mix(2.7,.85,uR));float pu=.86+.14*sin(uT*3.),fp=.3+.7*(.5+.5*sin(uT*2.2));\n'+
    'float M=smoothstep(.35,.65,m.r),G=smoothstep(.35,.65,m.g),B=smoothstep(.35,.65,m.b),A=smoothstep(.35,.65,m.a);\n'+
    'vec3 c=vec3(.1,.8,1.)*(M*.14*fp+ed(m.r)*.95)*uC+vec3(1.,.2,.8)*(G*(.2*fp+.3*fr)+ed(m.g)*.95)*mOn+vec3(1.,.78,.15)*(B*.42*(.5+.5*fp)+ed(m.b)*1.)*uCol*rv+vec3(.35,1.,.55)*(A*.3*fp+ed(m.a)*.9)*uP;\n'+
    'gl_FragColor=vec4(c,1.);}',
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,extensions:{derivatives:true}});;
{const m=new T.Mesh(kCut,KGM);m.position.z=0.08;m.renderOrder=5;WK.scene.add(m);};
/* the front half (mirror image of the cut face on its inner side) hinged on the outer edge of the kidney */
const KFC=[new T.Plane(V(0,0,1),0)],KO={u:0,t:0,off:0,l:0,lt:0,fast:false};;
const kFP=new T.Group(),kFront=new T.Group();;kFP.position.set(30.7,0,0);;kFront.position.set(-30.7,0,0);;kFP.add(kFront);;WK.scene.add(kFP);;
{const back=WK.scene.children.find(o=>o.material&&o.material.clippingPlanes===CLIP),face=WK.scene.children.find(o=>o.geometry===kCut&&o.material!==KGM);
  const fm=back.material.clone();fm.clippingPlanes=KFC;const fr=new T.Mesh(back.geometry,fm);fr.scale.copy(back.scale);kFront.add(fr);
  const cm=face.material.clone();cm.side=T.BackSide;kFront.add(new T.Mesh(kCut,cm));
  const lm=WK.scene.children.find(o=>o.isMesh&&o.material.clippingPlanes===KCLIP&&o.material.vertexColors);if(lm){const m2=lm.material.clone();m2.clippingPlanes=KFC;m2.clipIntersection=false;kFront.add(new T.Mesh(lm.geometry,m2));}{const m3=UWALL.tube.material.clone();m3.clippingPlanes=KFC;m3.clipIntersection=false;kFront.add(new T.Mesh(UWALL.tube.geometry,m3));kFront.add(new T.Mesh(UWALL.strip.geometry,UWALL.strip.material));}};
/* glowing cut line round the edge, shown just before the kidney is opened */
const kLine=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(KOL.filter((p,i)=>i%3===0).map(p=>p.clone()),true),240,0.32,8,true),new T.MeshBasicMaterial({color:0x3ef0ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));;await __Y(950,1179);
kLine.position.z=0.05;;WK.scene.add(kLine);;
/* extra anchors on the cut face */
const PYC=PYR.map(p=>p.base[1].clone().lerp(p.apex,0.42).setZ(0.2)),COLC=COLS.map(c=>c.B.clone().lerp(c.E,0.45).setZ(0.2)),PAPT=PYR.map(p=>p.tip.clone().addScaledVector(p.d,0.9).setZ(0.2));;
const PBASE=PYR.map(p=>p.base[1].clone().lerp(p.apex,0.06).setZ(0.2));;
{const _u=WK.update,_r=WK.reset;
  WK.reset=()=>{_r();Object.assign(KM,{c:0,m:0,col:0,p:0,n:0,r:0,sl:0,s:-1,tc:0,tm:0,tcol:0,tp:0,tn:0,tr:0,tsl:0,nr:1.6});KO.u=0;KO.t=0;KO.off=0;KO.l=0;KO.lt=0;KO.fast=false;};
  WK.update=(dt,t)=>{_u(dt,t);const f=Math.min(1,dt*3);KM.c+=(KM.tc-KM.c)*f;KM.m+=(KM.tm-KM.m)*f;KM.col+=(KM.tcol-KM.col)*f;KM.p+=(KM.tp-KM.p)*f;KM.sl+=(KM.tsl-KM.sl)*f;KM.t+=dt;
    KM.n=KM.n<KM.tn?Math.min(KM.tn,KM.n+dt*KM.nr):KM.tn;KM.r=KM.r<KM.tr?Math.min(KM.tr,KM.r+dt/2.8):KM.tr;
    const U=KGM.uniforms;U.uC.value=KM.c;U.uM.value=KM.m;U.uCol.value=KM.col;U.uP.value=KM.p;U.uN.value=KM.n;U.uR.value=KM.r;U.uS.value=KM.s;U.uSl.value=KM.sl;U.uT.value=KM.t;
    if(KO.t===3){if(KO.off>0)KO.off=Math.max(0,KO.off-dt/1.2);else KO.u=Math.max(0,KO.u-dt/1.8);}else{const go=KO.t>=1?1:0;KO.u=go>KO.u?Math.min(1,KO.u+dt/(KO.fast?1.6:2.6)):Math.max(0,KO.u-dt/2);KO.off=KO.t===2&&KO.u>0.98?Math.min(1,KO.off+dt/1.3):(KO.t===2?KO.off:0);}
    KO.l+=((KO.lt&&KO.u<0.05?1:0)-KO.l)*Math.min(1,dt*4);kLine.material.opacity=0.9*KO.l;kLine.visible=KO.l>0.01;
    kFP.rotation.y=Math.PI*ease(KO.u);kFP.position.set(30.7+150*ease(KO.off),0,0);kFP.visible=KO.off<0.999;
    if(kFP.visible){kFP.updateMatrixWorld(true);KFC[0].set(ZAX,0).applyMatrix4(kFront.matrixWorld);}};};
/* =========================================================
   WORLD N: ONE KIDNEY LOBE (1 unit = 0.1 mm). One renal pyramid with its cap of cortex and the renal columns round it,
   cut through the middle like the kidney section (front half removed). The cut face can be made see-through:
   inside are nephrons at true size: renal corpuscles (Bowman's capsule + glomerulus), coiled tubules, loops of Henle,
   collecting ducts in medullary rays that join and open on the tip of the papilla, and the artery tree
   (interlobar in the columns -> arcuate along the pyramid base -> interlobular -> afferent arteriole to each glomerulus).
   A minor calyx (cut in half) cups the papilla.
   ========================================================= */
const WN=world('lobe',{unit:1.25e-4,near:0.05,far:7000,dyn:true});;addLights(WN.scene,1.05);;seed=901;;/* same light as the kidney section, so the lobe and the section match */

/* tube with radius and colour along its length; rings only where it bends (keeps crowds light). Writes into an accumulator */
const GA=()=>({p:[],n:[],c:[],i:[]});;
function ptube(A,c,Rf,Cf,rad,step,cap0,cap1){const L=c.getLength(),N=Math.max(8,Math.ceil(L/0.12)),us=[0];let acc=0,lt=c.getTangentAt(0),lp=c.getPointAt(0),lr=Rf(0);
  for(let i=1;i<=N;i++){const u=i/N,t=c.getTangentAt(u),p=c.getPointAt(u),r=Rf(u);acc+=Math.acos(clamp(t.dot(lt),-1,1));lt=t;
    if(acc>0.2||p.distanceTo(lp)>step||Math.abs(r-lr)>0.18*Math.max(r,lr)||i===N){us.push(u);acc=0;lp=p;lr=r;}}
  const t0=c.getTangentAt(0),nn=Math.abs(t0.y)<0.9?V(0,1,0).cross(t0).normalize():V(1,0,0).cross(t0).normalize(),bb=V(),P=V(),Tg=V(),d=V(),col=new T.Color();
  const ring=(Pc,Tc,r,cc)=>{const base=A.p.length/3;bb.crossVectors(Tc,nn).normalize();for(let k=0;k<=rad;k++){const a=k/rad*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);d.set(nn.x*ca+bb.x*sa,nn.y*ca+bb.y*sa,nn.z*ca+bb.z*sa);
      A.p.push(Pc.x+d.x*r,Pc.y+d.y*r,Pc.z+d.z*r);A.n.push(d.x,d.y,d.z);A.c.push(cc.r,cc.g,cc.b);}return base;};
  const join=(b0,b1)=>{for(let k=0;k<rad;k++){A.i.push(b0+k,b1+k,b0+k+1,b0+k+1,b1+k,b1+k+1);}};
  const capF=(Pc,Tc,r,cc,dir)=>{let prev=null;for(let j=0;j<=3;j++){const a=j/3*Math.PI/2,rr2=Math.max(r*Math.cos(a),r*0.02),Q=Pc.clone().addScaledVector(Tc,dir*r*Math.sin(a));const b=ring(Q,Tc,rr2,cc);
      for(let k=0;k<=rad;k++){const q=(b+k)*3;const nx=A.p[q]-Q.x,ny=A.p[q+1]-Q.y,nz=A.p[q+2]-Q.z,l=Math.hypot(nx,ny,nz)||1;const w=Math.sin(a);A.n[q]=nx/l*(1-w)+Tc.x*dir*w;A.n[q+1]=ny/l*(1-w)+Tc.y*dir*w;A.n[q+2]=nz/l*(1-w)+Tc.z*dir*w;}
      if(prev!==null){if(dir<0)join(b,prev);else join(prev,b);}prev=b;}};
  let prev=null;us.forEach((u,j)=>{c.getPointAt(u,P);c.getTangentAt(u,Tg);nn.addScaledVector(Tg,-nn.dot(Tg)).normalize();const r=Rf(u);Cf(u,col);
    if(j===0&&cap0)capF(P,Tg,r,col,-1);const b=ring(P,Tg,r,col);if(prev!==null)join(prev,b);prev=b;if(j===us.length-1&&cap1)capF(P,Tg,r,col,1);});};
function gaGeo(A){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(A.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.n,3));g.setAttribute('color',new T.Float32BufferAttribute(A.c,3));g.setIndex(A.i.length>65535?new T.Uint32BufferAttribute(A.i,1):new T.Uint16BufferAttribute(A.i,1));return g;};
const crv=pts=>new T.CatmullRomCurve3(pts,false,'centripetal');;
const uAt=(c,k,n)=>{const ls=c.getLengths((n-1)*16);return ls[k*16]/ls[ls.length-1];};;
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};;
/* ---- the block: outer surface (half, z<=0), renal capsule, see-through cut face ---- */
const LB={face:1,ft:1,dim:0,dt:0,glow:0,gt:0,all:0,at:0,share:0,st:0,halo:0,ht:0,flow:false,pee:false,t:0};;
{const pts=LPROF.map(p=>new T.Vector2(p[0],p[1])),g=new T.LatheGeometry(pts,72,Math.PI/2,Math.PI),pp=g.attributes.position,cc=[],cl=new T.Color(),cD=lin(0x5e1a16),cP=lin(0xd8907c),cT=lin(0x7a2a22);
  for(let i=0;i<pp.count;i++){const y=pp.getY(i),r=Math.hypot(pp.getX(i),pp.getZ(i));cl.copy(cD);if(y<-113)cl.copy(cP).lerp(cD,clamp((y+160)/-60,0,0)+clamp((y+125)/12,0,1)*0.4);else if(y>LYC(r)-1.5)cl.copy(cT);cc.push(cl.r,cl.g,cl.b);}
  g.setAttribute('color',new T.Float32BufferAttribute(cc,3));
  {const sm=new T.Mesh(g,phys(0xffffff,{vertexColors:true,map:tOrg,bumpMap:tOrgB,bumpScale:0.04,roughness:0.6,clearcoat:0.2,clearcoatRoughness:0.5,envMapIntensity:0.45,side:T.DoubleSide}));sm.scale.set(0.975,1,0.975);WN.scene.add(sm);}/* kept just inside the cut edge: no seam line against the section round it */
  const cp=[];for(let i=0;i<=30;i++){const r=i/30*95;cp.push(new T.Vector2(r,LYC(r)+0.9));}
  WN.scene.add(new T.Mesh(new T.LatheGeometry(cp,72,Math.PI/2,Math.PI),phys(0xeadbd2,{transparent:true,opacity:0.55,roughness:0.3,clearcoat:1,side:T.DoubleSide,depthWrite:false})));};
const lFace=(()=>{const sh=new T.Shape();LPROF.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));for(let i=LPROF.length-1;i>=1;i--)sh.lineTo(-LPROF[i][0],LPROF[i][1]);
  const g=new T.ShapeGeometry(sh),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+100)/200,(p.getY(i)+175)/265);
  const t=new T.CanvasTexture(lCan);t.encoding=T.sRGBEncoding;t.anisotropy=8;
  const m=new T.Mesh(g,phys(0xffffff,{map:t,transparent:true,opacity:1,depthWrite:false,roughness:0.5,clearcoat:0.35,clearcoatRoughness:0.4,envMapIntensity:0.55,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0.05,bumpMap:tFine,bumpScale:0.02}));m.position.z=0.02;m.renderOrder=10;WN.scene.add(m);return m;})();;
/* ---- artery tree: interlobar (in the columns) -> arcuate (along the base) -> interlobular (up into the cortex) ---- */
const LA_=GA(),LV_=GA(),aCol=new T.Color(0xc42a2f).convertSRGBToLinear(),lvCol=new T.Color(0x3c409c).convertSRGBToLinear(),cA=(u,c)=>c.copy(aCol),cV=(u,c)=>c.copy(lvCol);;
const ROWS=[-5,-16,-28,-41],ILB=[],ILT=[],LVC=[];;
ROWS.forEach((z0,ri)=>{[-1,1].forEach(sd=>{if(ri%2&&sd>0&&z0<-30)return;
  const xc=y=>sd*Math.sqrt(Math.max(1,Math.pow((LW(y)+LRO(y))/2,2)-z0*z0)),pts=[];
  for(let i=0;i<=6;i++){const y=-112+i/6*100;pts.push(V(xc(y),y,z0));}
  for(let i=1;i<=7;i++){const x=xc(-12)*(1-i/7.6);const r=Math.hypot(x,z0);pts.push(V(x,LYB(r)-1.8,z0));}
  const c=crv(pts);ptube(LA_,c,u=>1.6-0.7*u,cA,12,6,true,true);ILT.push({c,z0,sd,ua:uAt(c,6,14)});
  const vp=pts.map(p=>p.clone().add(V(0,0,z0>-10?-2.4:2.4)));const cv=crv(vp.slice(0,9));ptube(LV_,cv,u=>1.95-0.6*u,cV,12,6,true,true);LVC.push({c:cv,z0,sd});});});;
/* interlobular arteries rise from the arcuate arteries; glomeruli hang on them like grapes */
const FIX=23.2,FIZ=-5;;seed=905;;
const ilbAdd=(P)=>{const r=Math.hypot(P.x,P.z),top=LYC(r)-3.5,pts=[P.clone(),P.clone().add(V(0,6,0))];for(let y=P.y+14;y<top;y+=12)pts.push(V(P.x+rr(-0.6,0.6),y,P.z+rr(-0.6,0.6)));pts.push(V(P.x,top,P.z));
  const ic=crv(pts);ptube(LA_,ic,u=>0.42-0.2*u+0.38*Math.exp(-Math.pow(u*ic.getLength()/1.4,2)),cA,8,10,false,true);const o={c:ic,P,top,r};ILB.push(o);return o;};;
const FIL=(()=>{const a=ILT.find(q=>q.z0===FIZ&&q.sd>0);let bu=a.ua,bd=1e9;for(let i=0;i<=200;i++){const u=a.ua+(1-a.ua)*i/200,p=a.c.getPointAt(u);if(Math.abs(p.x-FIX)<bd){bd=Math.abs(p.x-FIX);bu=u;}}return ilbAdd(a.c.getPointAt(bu));})();;
ILT.forEach(a=>{const c=a.c;for(let k=0;k<8;k++){const u=a.ua+(0.985-a.ua)*k/7.4;const P=c.getPointAt(u),r=Math.hypot(P.x,P.z);if(r>86||P.distanceTo(FIL.P)<6)continue;
  ilbAdd(P);}});;
/* ---- medullary rays (one collecting duct each) ---- */
const RAYS=[];;[-10,-22,-34].forEach((z0,ri)=>{for(let x=-56+(ri%2)*7;x<=56;x+=14){const r=Math.hypot(x,z0);if(r<57)RAYS.push({x,z:z0,r,ph:Math.atan2(x,z0)<0?Math.atan2(x,z0)+Math.PI*2:Math.atan2(x,z0),n:[]});}});;
const rayAt=(R,y)=>{const s=LSC(y);return V(R.x*s,y,R.z*s);};;
/* openings of the papillary ducts on the tip of the papilla */
const OPEN=[Math.PI/2+0.3,Math.PI/2+0.85,Math.PI-0.32,Math.PI+0.32,Math.PI*1.5-0.85,Math.PI*1.5-0.3].map((ph,k)=>{const y=-169.4-(k%2)*1.1,r=LW(y);const dw=(LW(y+0.5)-LW(y-0.5));return{ph,y,r,P:cyl(r-0.35,ph,y),N:cyl(1,ph,0).setY(-dw).normalize(),m:[]};});;
RAYS.forEach(R=>{let b=0,bd=9;OPEN.forEach((o,k)=>{const d=Math.abs(o.ph-R.ph);if(d<bd){bd=d;b=k;}});R.o=b;OPEN[b].m.push(R);});;
/* ---- nephrons ---- */
const NEPH=[];;const cTis={pct:lin(0xe0a088),thin:lin(0xf0d2c4),thick:lin(0xd99a86),dct:lin(0xdba08c),ct:lin(0xe6c487)};;
const cFeat={pct:lin(0xff7a1a),thin:lin(0xb98cff),thick:lin(0xb98cff),dct:lin(0xff6fa8),ct:lin(0xf4d43a)};;
function buildNeph(C,vp,R,long,fe){/* returns control points + segment boundaries */
  const side=V(vp.z,0,-vp.x).normalize();if(side.lengthSq()<0.5)side.set(1,0,0);const N0=C.clone().addScaledVector(vp,-1.5),pts=[N0,C.clone().addScaledVector(vp,-2.4)],seg={};
  const cc=C.clone().addScaledVector(vp,-4.2);let th=rr(0,6.28),ph=rr(0.6,1.2);
  for(let k=0;k<11;k++){th+=rr(1.0,1.7);ph=clamp(ph+rr(-0.7,0.7),0.35,2.8);const rad=rr(1.9,3.0),p=cc.clone().add(V(Math.sin(ph)*Math.cos(th)*rad,Math.cos(ph)*rad*0.85,Math.sin(ph)*Math.sin(th)*rad));
    if(p.distanceTo(C)<2.3)p.add(p.clone().sub(C).setLength(1.4));p.z=Math.min(p.z,-0.9);pts.push(p);}
  const off=V(rr(-1,1),0,rr(-1,1)).setLength(rr(1.2,2.2)),y0=Math.min(C.y-6,LYC(R.r)-8),yb=LYB(R.r);if(fe)side.set(Math.sign(off.x)||1,0,0);
  const D=y=>rayAt(R,y).add(off.clone().multiplyScalar(y>-5?1:Math.max(0.35,LSC(y)))),A2=y=>D(y).add(side.clone().multiplyScalar((fe?1.8:0.95)*(y>-5?1:Math.max(0.5,LSC(y)))));
  pts.push(D(y0));seg.pr=pts.length-1;pts.push(D(yb+1));seg.thin0=pts.length-1;
  const bend=long?rr(-150,-95):rr(-58,-14);for(let y=yb-18;y>bend+4;y-=22)pts.push(D(y));
  const Db=D(bend),Ab=A2(bend);pts.push(Db.clone().add(V(0,1.5,0)));pts.push(Db.clone().lerp(Ab,0.5).add(V(0,-0.4,0)));seg.bend=pts.length-1;pts.push(Ab.clone().add(V(0,1.5,0)));
  seg.thick=long?null:pts.length-1;for(let y=bend+22;y<yb-4;y+=22){pts.push(A2(y));if(long&&seg.thick===null&&y>-60)seg.thick=pts.length-1;}if(seg.thick===null)seg.thick=pts.length-1;
  pts.push(A2(yb+2));pts.push(A2(Math.min(C.y-3,y0)));const md=C.clone().addScaledVector(vp,1.3).addScaledVector(side,1.25);pts.push(md.clone().addScaledVector(side,0.6).add(V(0,-1.2,0)));pts.push(md);seg.md=pts.length-1;
  const dc=C.clone().addScaledVector(side,3.4).addScaledVector(vp,0.6);th=rr(0,6.28);for(let k=0;k<6;k++){th+=rr(1.1,1.7);const p=dc.clone().add(V(Math.cos(th)*rr(1.3,2),rr(-1.2,1.2),Math.sin(th)*rr(1.3,2)));if(p.distanceTo(C)<2.2)p.add(p.clone().sub(C).setLength(1.2));p.z=Math.min(p.z,-0.9);pts.push(p);}
  seg.dct1=pts.length-1;const yj=clamp(C.y+rr(2,8),yb+6,LYC(R.r)-9),J=rayAt(R,yj);const last=pts[pts.length-1];pts.push(last.clone().lerp(J,0.55).add(V(0,1,0)));pts.push(J.clone().add(last.clone().sub(J).setY(0).setLength(0.6)));pts.push(J.clone());
  return{pts,seg,C,vp,R,long,N0,J,side};};
function nephTube(A,n,fe){const c=crv(n.pts),k=n.pts.length,u=i=>uAt(c,i,k),s=n.seg,uPR=u(s.pr),uT0=u(s.thin0),uB=u(s.bend),uTK=u(s.thick),uMD=u(s.md),uD1=u(s.dct1),L=c.getLength();
  const w=0.9/L,Rf=x=>{let r=0.28;r+=(0.11-0.28)*sstep(uT0-w,uT0+w,x);r+=(0.2-0.11)*sstep(uTK-w,uTK+w,x);r+=(0.22-0.2)*sstep(uMD-w,uMD+w,x);r+=(0.18-0.22)*sstep(uD1-w,uD1+w,x);r*=1+0.9*Math.exp(-Math.pow((1-x)*L/0.7,2));return fe?r*1.12:r;};
  const P=fe?cFeat:cTis,Cf=(x,o)=>{if(x<uT0)o.copy(P.pct);else if(x<uTK)o.copy(P.thin);else if(x<uMD)o.copy(P.thick);else if(x<uD1)o.copy(P.dct);else o.copy(P.ct);
    if(!fe&&x>=uT0&&x<uTK)o.lerp(P.pct,0.2);};
  ptube(A,c,Rf,Cf,fe?12:6,fe?2.5:9,false,false);n.curve=c;n.u={pr:uPR,t0:uT0,b:uB,tk:uTK,md:uMD,d1:uD1};return c;};
/* corpuscles along the interlobular arteries */
seed=907;;
ILB.forEach(I=>{if(I===FIL)return;const n=I.r<40?4:3;for(let k=0;k<n;k++){const y=LYB(I.r)+5+(I.top-LYB(I.r)-12)*(k+rr(0.15,0.85))/n;const a=rr(0,6.28),o=V(Math.cos(a),0,Math.sin(a)).multiplyScalar(rr(2.9,3.8));
  const P=I.c.getPointAt(clamp((y-I.P.y)/(I.top-I.P.y),0,1)),C=V(P.x+o.x,y,Math.min(P.z+o.z,-1.9)),r=Math.hypot(C.x,C.z);if(r>LRO(y)-3||C.y>LYC(r)-4||inPyr(r,C.y))continue;
  let R=null,bd=1e9;RAYS.forEach(q=>{const d=Math.hypot(q.x-C.x,(q.z-C.z)*1.2);if(d<bd){bd=d;R=q;}});if(bd>34)continue;
  const vp=V(P.x-C.x,0.35,P.z-C.z).normalize();NEPH.push({C,vp,R,P:P.clone().setY(y+1.2),long:C.y<LYB(r)+16&&rand()<0.75});}});;
/* the featured nephron: near the front, a long loop, joins a front-row duct */
const FRAY=RAYS.filter(q=>q.z===-10).sort((a,b)=>Math.abs(a.x-14)-Math.abs(b.x-14))[0];;
const FNE=(()=>{const y=LYB(Math.hypot(FIX,FIZ))+13.5,P=FIL.c.getPointAt(clamp((y+1.5-FIL.P.y)/(FIL.top-FIL.P.y),0,1)),C=V(P.x-3.1,y,P.z+0.6);return{C,vp:V(P.x-C.x,0.35,P.z-C.z).normalize(),R:FRAY,P:P.clone(),long:true};})();;
seed=911;;const AN_=GA(),AS_=GA(),AF_=GA();;
NEPH.forEach(n=>{n.R.n.push(n);Object.assign(n,buildNeph(n.C,n.vp,n.R,n.long,false));n.share=n.R===FRAY&&n.C.distanceTo(FNE.C)>6;nephTube(n.share?AS_:AN_,n,false);
  ptube(LA_,crv([n.P,n.P.clone().lerp(n.C,0.5).add(V(0,0.4,0)),n.C.clone().addScaledVector(n.vp,0.6)]),u=>0.13+0.12*Math.exp(-Math.pow(u*3.2/0.5,2)),cA,6,3,false,false);});;
seed=913;;Object.assign(FNE,buildNeph(FNE.C,FNE.vp,FNE.R,true,true));;nephTube(AF_,FNE,true);;
/* afferent (wide) and efferent (narrow) arterioles of the featured corpuscle */
const NV6=ZAX.clone().addScaledVector(FNE.vp,-FNE.vp.z).normalize(),MV6=V().crossVectors(FNE.vp,NV6).normalize();/* in the cut plane: MV6 across the capsule axis */
const prN6=p=>p.addScaledVector(NV6,-p.clone().sub(FNE.C).dot(NV6));/* a point moved onto the cut plane of the corpuscle */
const FAF=crv([prN6(FNE.P.clone()),prN6(FNE.P.clone().lerp(FNE.C,0.45).add(V(0,0.5,0.3))),FNE.C.clone().addScaledVector(FNE.vp,1.1).addScaledVector(MV6,-0.3),FNE.C.clone().addScaledVector(FNE.vp,0.55).addScaledVector(MV6,-0.2)]);;
const FEF=(()=>{const s=FNE.side.clone().multiplyScalar(-1.3),bend=FNE.curve.getPointAt(FNE.u.b).y,R=FNE.R,yb=LYB(R.r),vr=y=>rayAt(R,y).add(s.clone().multiplyScalar(y>-5?1:Math.max(0.4,LSC(y)))).add(V(0,0,-1.2));
  const C=FNE.C,v=FNE.vp,pts=[C.clone().addScaledVector(v,0.55).addScaledVector(MV6,0.2),C.clone().addScaledVector(v,1.05).addScaledVector(MV6,0.45),C.clone().addScaledVector(v,1.6).addScaledVector(MV6,0.95),C.clone().addScaledVector(v,1.9).addScaledVector(MV6,1.7).addScaledVector(NV6,-0.6),C.clone().addScaledVector(v,1.2).addScaledVector(MV6,2.8).addScaledVector(NV6,-1.9),vr(FNE.C.y-4),vr(yb)];
  for(let y=yb-24;y>bend+10;y-=24)pts.push(vr(y));const q=vr(bend+6);pts.push(q,q.clone().add(V(0,-2.2,0)).addScaledVector(FNE.side,1),q.clone().addScaledVector(FNE.side,2.4));
  const up=y=>vr(y).addScaledVector(FNE.side,2.6);for(let y=bend+30;y<yb-6;y+=24)pts.push(up(y));const vs=LVC.find(v=>v.z0===-5&&v.sd>0).c,E=vs.getPointAt(0.985);
  const B=up(yb-3);pts.push(B,B.clone().lerp(E,0.35).setY(LYB(30)-2.5),B.clone().lerp(E,0.7).setY(LYB(46)-3),E);return crv(pts);})();;
{const g=GA();ptube(g,FAF,u=>0.205+0.11*Math.exp(-Math.pow(u*FAF.getLength()/0.6,2)),cA,12,1,false,false);ptube(g,FEF,u=>0.135+0.22*Math.exp(-Math.pow((1-u)*FEF.getLength()/0.8,2)),(u,c)=>c.copy(lin(0xb02a3a)).lerp(lvCol,sstep(0.2,0.7,u)),10,3,false,false);
  WN.scene.add(new T.Mesh(gaGeo(g),phys(0xffffff,{vertexColors:true,roughness:0.3,clearcoat:0.8})));};
/* ---- collecting ducts: one per ray, joining into papillary ducts that open on the papilla ---- */
const DU_=GA(),DF_=GA(),cDu=lin(0xecd28e),cDuF=lin(0xf4d43a);;let FDUCT=null;;await __Y(1000,1179);
OPEN.forEach((O,k)=>{if(!O.m.length)return;const ys=-62-k%3*6,mx=O.m.reduce((a,R)=>a+R.x,0)/O.m.length,mz=O.m.reduce((a,R)=>a+R.z,0)/O.m.length,M={x:mx,z:mz};
  const tp=[];for(let y=ys;y>-150;y-=18)tp.push(rayAt(M,y));tp.push(O.P.clone().addScaledVector(O.N,-4).setY(O.y+3));tp.push(O.P.clone());const tc=crv(tp);O.trunk=tc;
  const isF=O.m.includes(FRAY);ptube(isF?DF_:DU_,tc,u=>0.42+0.32*u,(u,c)=>c.copy(isF?cDuF:cDu),isF?14:8,8,false,false);
  O.m.forEach((R,j)=>{const yt=LYC(R.r)-7,ym=ys-6-(j%4)*9,pts=[];for(let y=yt;y>ym+12;y-=16)pts.push(rayAt(R,y));const tm=tc.getPointAt(clamp((ys-ym)/(ys+150)*0.9,0.05,0.6));pts.push(rayAt(R,ym+12).lerp(tm,0.4));pts.push(tm);
    const c=crv(pts),L=c.getLength();R.duct=c;R.yt=yt;ptube(R===FRAY?DF_:DU_,c,u=>(0.2+0.16*u)*(1+0.8*Math.exp(-Math.pow((1-u)*L/1.1,2))),(u,cc)=>cc.copy(R===FRAY?cDuF:cDu),R===FRAY?12:6,10,true,false);if(R===FRAY)FDUCT={c,tc,O};});});;
/* ---- calyx: a cup round the papilla, cut in half like the rest ---- */
const CXP=CXN;;
{const outer=crv(CXP.map(p=>V(p[0],p[1],0))),O=[],I=[];for(let i=0;i<=80;i++){const u=i/80,p=outer.getPointAt(u),t=outer.getTangentAt(u),n=V(t.y,-t.x,0).normalize();O.push(new T.Vector2(p.x,p.y));I.push(new T.Vector2(Math.max(0.5,p.x-n.x*1.4),p.y-n.y*1.4));}
  const prof=O.concat(I.slice().reverse()),prof2=prof.concat([prof[0]]),cm=phys(0xc99a8c,{roughness:0.55,clearcoat:0.45,clearcoatRoughness:0.4,envMapIntensity:0.45,side:T.DoubleSide,bumpMap:tFine,bumpScale:0.015});
  WN.scene.add(new T.Mesh(new T.LatheGeometry(prof2,72,Math.PI/2,Math.PI),cm));
  [1,-1].forEach(s=>{const sh=new T.Shape(prof.map(p=>new T.Vector2(p.x*s,p.y)));const m=new T.Mesh(new T.ShapeGeometry(sh),phys(0xb4806f,{roughness:0.6,envMapIntensity:0.4,side:T.DoubleSide}));m.position.z=0.01;WN.scene.add(m);});};
/* pores on the tip of the papilla */
OPEN.forEach(O=>{const m=new T.Mesh(new T.CircleGeometry(0.8,24),new T.MeshStandardMaterial({map:tCut,color:lin(0xe0a090),roughness:0.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.copy(O.P).addScaledVector(O.N,0.32);m.quaternion.setFromUnitVectors(ZAX,O.N);WN.scene.add(m);});;
/* ---- meshes ---- */
const lTisM=std(0xffffff,{vertexColors:true,roughness:0.5,emissive:lin(0x2a0c08),emissiveIntensity:1}),lShM=std(0xffffff,{vertexColors:true,roughness:0.45,emissive:lin(0xf4d43a),emissiveIntensity:0});;
const lFeM=phys(0xffffff,{vertexColors:true,roughness:0.3,clearcoat:0.9}),lDuM=phys(0xffffff,{vertexColors:true,roughness:0.35,clearcoat:0.8,emissive:lin(0x3a2c06),emissiveIntensity:1});;
const lDuFM=phys(0xffffff,{vertexColors:true,roughness:0.3,clearcoat:0.9});;
WN.scene.add(new T.Mesh(gaGeo(AN_),lTisM));;const lShare=new T.Mesh(gaGeo(AS_),lShM);;WN.scene.add(lShare);;WN.scene.add(new T.Mesh(gaGeo(AF_),lFeM));;
WN.scene.add(new T.Mesh(gaGeo(DU_),lDuM));;WN.scene.add(new T.Mesh(gaGeo(DF_),lDuFM));;
const lArtM=phys(0xffffff,{vertexColors:true,roughness:0.32,clearcoat:0.85,clearcoatRoughness:0.2}),lVeM=phys(0xffffff,{vertexColors:true,roughness:0.32,clearcoat:0.85});;WN.scene.add(new T.Mesh(gaGeo(LA_),lArtM));;WN.scene.add(new T.Mesh(gaGeo(LV_),lVeM));;
/* renal corpuscles (instanced): glomerulus = lobed knot of capillaries; Bowman's capsule = thin cup with a neck into the tubule */
const glomGeo=(()=>{const g=new T.SphereGeometry(0.8,34,24),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();
    const k=1+0.13*Math.sin(n.x*9.1+n.y*3.3)*Math.sin(n.y*8.2-n.z*5.1)+0.09*Math.sin(n.z*13+n.x*7)*Math.cos(n.y*11.5);v.copy(n).multiplyScalar(0.8*k);if(n.y>0.82)v.multiplyScalar(0.92);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;})();;
const capGeo=(()=>{const pts=[];for(let i=0;i<=26;i++){const a=0.42+(Math.PI-0.95)*i/26;pts.push(new T.Vector2(Math.sin(a)*1.08,Math.cos(a)*1.08));}pts.push(new T.Vector2(0.4,-1.12));pts.push(new T.Vector2(0.3,-1.3));pts.push(new T.Vector2(0.28,-1.5));return new T.LatheGeometry(pts,28);})();;
const NC=NEPH.length+1,glomI=new T.InstancedMesh(glomGeo,phys(0xb4232b,{roughness:0.28,clearcoat:0.9,bumpMap:tFine,bumpScale:0.02,emissive:lin(0x400808),emissiveIntensity:0.6}),NC);;
const lCapM=phys(0xf3e3c3,{transparent:true,opacity:0.42,roughness:0.25,clearcoat:1,side:T.DoubleSide,depthWrite:false}),capI=new T.InstancedMesh(capGeo,lCapM,NC);;
[...NEPH,FNE].forEach((n,i)=>{dum.position.copy(n.C);dum.quaternion.setFromUnitVectors(YAX,n.vp);dum.scale.setScalar(1);dum.updateMatrix();capI.setMatrixAt(i,dum.matrix);dum.position.copy(n.C).addScaledVector(n.vp,0.05);dum.updateMatrix();glomI.setMatrixAt(i,dum.matrix);});;
WN.scene.add(glomI);;WN.scene.add(capI);;
/* featured capsule drawn a little brighter on top, so it reads clearly in close-ups */
const fCapM=phys(0xfff0cc,{transparent:true,opacity:0.5,roughness:0.2,clearcoat:1,side:T.DoubleSide,depthWrite:false,emissive:lin(0xfff0cc),emissiveIntensity:0.05});;
{const m=new T.Mesh(capGeo,fCapM);m.position.copy(FNE.C);m.quaternion.setFromUnitVectors(YAX,FNE.vp);m.scale.setScalar(1.02);m.renderOrder=2;WN.scene.add(m);};
/* neon sleeve along the featured nephron and its collecting duct (makes one nephron easy to follow in wide views) */
const haloM=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),haloG=(()=>{const A=GA(),u=FNE.u;
  ptube(A,FNE.curve,x=>1.05,(x,o)=>o.copy(x<u.t0?cFeat.pct:x<u.md?cFeat.thin:x<u.d1?cFeat.dct:cFeat.ct),8,4,true,true);
  ptube(A,FDUCT.c,x=>1,(x,o)=>o.copy(cFeat.ct),8,6,true,true);ptube(A,FDUCT.tc,x=>1.2,(x,o)=>o.copy(cFeat.ct),8,6,true,true);
  const m=new T.Mesh(gaGeo(A),haloM);m.renderOrder=3;m.visible=false;WN.scene.add(m);return m;})();;
/* ---- moving things: blood in the featured arterioles, filtrate along the featured tubule, urine out of the pores ---- */
const FPATH=(()=>{const P=[FNE.C.clone().addScaledVector(FNE.vp,-0.4),FNE.C.clone().addScaledVector(FNE.vp,-0.95).add(FNE.side.clone().multiplyScalar(0.4))];
  for(let i=0;i<=120;i++)P.push(FNE.curve.getPointAt(i/120));const dc=FDUCT.c,tc=FDUCT.tc,L=dc.getLength();let u0=0,bd=1e9;for(let i=0;i<=200;i++){const d=dc.getPointAt(i/200).distanceTo(FNE.J);if(d<bd){bd=d;u0=i/200;}}
  for(let i=1;i<=40;i++)P.push(dc.getPointAt(u0+(1-u0)*i/40));for(let i=1;i<=40;i++){const p=tc.getPointAt(i/40);if(p.y<dc.getPointAt(1).y)P.push(p);}P.push(FDUCT.O.P.clone().addScaledVector(FDUCT.O.N,2.5));return crv(P);})();;
const FLN=90,fl=new T.InstancedMesh(new T.SphereGeometry(1,10,8),std(0xf4d43a,{roughness:0.2,emissive:lin(0xd0a800),emissiveIntensity:1.1}),FLN);;fl.frustumCulled=false;;WN.scene.add(fl);;
const BLN=36,bl=new T.InstancedMesh(new T.SphereGeometry(1,10,8),std(0xd02a30,{roughness:0.3,emissive:lin(0x700008),emissiveIntensity:0.9}),BLN);;bl.frustumCulled=false;;WN.scene.add(bl);;
const PEN=70,pe=new T.InstancedMesh(new T.SphereGeometry(1,10,8),std(0xf6d53e,{roughness:0.15,emissive:lin(0xb08a00),emissiveIntensity:0.9}),PEN);;pe.frustumCulled=false;;WN.scene.add(pe);;
const fls=[],bls=[],pes=[];;for(let i=0;i<FLN;i++)fls.push({u:(i*0.618)%1});;for(let i=0;i<BLN;i++)bls.push({u:(i*0.381)%1,e:i%2});;for(let i=0;i<PEN;i++)pes.push({u:(i*0.618)%1,o:OPEN[i%OPEN.length],j:V(rr(-1,1),0,rr(-1,1))});;
const GLC=lin(0xb4232b),CXD=crv([V(0,-176,-6),V(0,-190,-7),V(0,-205,-6.5),V(0,-235,-6)]);;
WN.reset=()=>{Object.assign(LB,{face:1,ft:1,dim:0,dt:0,glow:0,gt:0,all:0,at:0,share:0,st:0,halo:0,ht:0,flow:false,pee:false});};;
WN.update=(dt)=>{const f=Math.min(1,dt*2.2);LB.face+=(LB.ft-LB.face)*f;LB.dim+=(LB.dt-LB.dim)*f;LB.glow+=(LB.gt-LB.glow)*f;LB.all+=(LB.at-LB.all)*f;LB.share+=(LB.st-LB.share)*f;LB.t+=dt;
  lFace.material.opacity=LB.face;lFace.visible=LB.face>0.01;
  const pu=0.75+0.25*Math.sin(LB.t*3);lFeM.color.setScalar(1+0.3*LB.glow*pu);lDuFM.color.setScalar(1+0.25*LB.glow*pu);fCapM.emissiveIntensity=0.05+0.3*LB.glow*pu;lArtM.color.setScalar(1-0.6*LB.dim*(1-LB.all));lVeM.color.setScalar(1-0.6*LB.dim*(1-LB.all));LB.halo+=(LB.ht-LB.halo)*f;haloM.opacity=0.55*LB.halo*pu;haloG.visible=LB.halo>0.01;
  lTisM.color.setScalar(1-0.72*LB.dim*(1-LB.all));lTisM.emissive.setRGB(0.02+0.42*LB.all*pu,0.005+0.27*LB.all*pu,0.003+0.05*LB.all*pu);
  lShM.color.setScalar(1-0.72*LB.dim*(1-LB.share));lShM.emissiveIntensity=0.35*LB.share*pu;lDuM.color.setScalar(1-0.5*LB.dim);
  glomI.material.color.copy(GLC).multiplyScalar(1-0.6*LB.dim*(1-LB.all));lCapM.opacity=0.42*(1-0.6*LB.dim);
  fls.forEach((p,i)=>{if(LB.flow)p.u=(p.u+dt*0.03)%1;FPATH.getPointAt(p.u,tmp);dum.position.copy(tmp);dum.scale.setScalar(LB.flow?0.17*clamp(p.u/0.02,0,1):1e-5);dum.updateMatrix();fl.setMatrixAt(i,dum.matrix);});fl.instanceMatrix.needsUpdate=true;
  bls.forEach((p,i)=>{if(LB.flow)p.u=(p.u+dt*(p.e?0.016:0.32))%1;const c=p.e?FEF:FAF;c.getPointAt(p.u,tmp);dum.position.copy(tmp);dum.scale.setScalar(LB.flow?0.09:1e-5);dum.updateMatrix();bl.setMatrixAt(i,dum.matrix);});bl.instanceMatrix.needsUpdate=true;
  pes.forEach((p,i)=>{if(LB.pee)p.u=(p.u+dt*0.11)%1;const o=p.o;if(p.u<0.25){tmp.copy(o.P).addScaledVector(o.N,0.4+p.u*14);}else{const w=(p.u-0.25)/0.75;CXD.getPointAt(w,tmp2);tmp.copy(o.P).addScaledVector(o.N,3.9).lerp(tmp2.add(p.j),Math.min(1,w*2.2));}
    dum.position.copy(tmp);dum.scale.setScalar(LB.pee?0.42*clamp(p.u/0.04,0,1):1e-5);dum.updateMatrix();pe.setMatrixAt(i,dum.matrix);});pe.instanceMatrix.needsUpdate=true;};;
/* anchors */
const fU=u=>FNE.curve.getPointAt(u);;
const AN={cor:V(-30,52,-2),med:V(-8,-62,-3),col:V(63,-58,-2),colL:V(-63,-58,-2),pap:V(0,-160,-2),calyx:V(49,-140,-1),cap:V(30,LYC(30)+1,-3),base:V(-40,LYB(40),-2),
  ray:rayAt(RAYS.find(q=>q.z===-10&&q.x<-20)||RAYS[0],40),ilb:ILT[0].c.getPointAt(0.2),arc:ILT[0].c.getPointAt(0.62),ila:ILB[2].c.getPointAt(0.55),
  bc:FNE.C.clone().add(V(0,0.4,0)),glo:FNE.C.clone(),pct:fU(FNE.u.pr*0.55),loop:fU(FNE.u.b),desc:fU((FNE.u.t0+FNE.u.b)/2),asc:fU((FNE.u.b+FNE.u.tk)/2+0.02),dct:fU((FNE.u.md+FNE.u.d1)/2),
  cd:FDUCT.c.getPointAt(0.55),cdT:FDUCT.tc.getPointAt(0.6),pore:OPEN[0].P.clone(),pores:OPEN.map(o=>o.P.clone()),aff:FAF.getPointAt(0.4),eff:FEF.getPointAt(0.6),join:FNE.J.clone(),
  shr:NEPH.filter(n=>n.share).map(n=>n.C.clone()).slice(0,3)};;
const cAtY=(c,y,u0,u1)=>{let bu=u0,bd=1e9;for(let i=0;i<=300;i++){const u=u0+(u1-u0)*i/300,d=Math.abs(c.getPointAt(u).y-y);if(d<bd){bd=d;bu=u;}}return c.getPointAt(bu);};;
Object.assign(AN,{pct2:fU(FNE.u.pr*0.95),desc:cAtY(FNE.curve,-50,FNE.u.t0,FNE.u.b),asc:cAtY(FNE.curve,-50,FNE.u.b,FNE.u.md),cd:cAtY(FDUCT.c,-45,0,1),cd2:cAtY(FDUCT.c,-20,0,1),cdT:cAtY(FDUCT.tc,-128,0,1),
  ilb2:ILT.find(q=>q.z0===-5&&q.sd>0).c.getPointAt(0.25),vein2:LVC.find(q=>q.z0===-5&&q.sd>0).c.getPointAt(0.3)});;
/* =========================================================
   MODULE 3 STEPS: The excretory organs (text in own words; book concepts and numbers only)
   Each step is a row of shots (zoom levels). An organ in focus is first lifted out of the body (exOut),
   then the zoom continues inside it, and at the end it is put back (exIn).
   ========================================================= */
let gOK=false;;
const MOL=(sys,html,key,dx,dy)=>label(html,sys.anchor(key),dx,dy,'mol');;
const bodyCtx={mus:0.45,uri:0.45,ves:0.9,lung:0.25,gut:0.12,liver:0.25,heart:0.8,brain:0.55,head:0.6,abd:0.45,dia:0.35};;await __Y(1050,1179);
const LOW={mus:0.05,ves:0.12,lung:0.06,heart:0.1,dia:0.05,abd:0.06,liver:0.06,gut:0.05,uri:0.08,brain:0.08,head:0.08};;
const low=o=>Object.assign({},LOW,o||{});;
const camAt=(p,off)=>[p.clone().add(off).toArray(),p.toArray()];;
const CAM={lung:[[0.15,1.45,1.75],[0,1.4,0.5]],liver:[[-0.05,1.24,1.5],[-0.02,1.18,0.5]],kid:[[0.12,1.14,1.45],[0.05,1.1,0.5]],spleen:[[0.13,1.22,1.32],[0.07,1.18,0.5]],skin:[[0.16,1.27,1.05],[0.12,1.17,0.5]]};;
const kidP=(p)=>exP('kid',p.x,p.y,p.z),KC0=KC[0];;
/* registered zoom: the lifted-out kidney and the cut kidney are the same object, so both pictures line up during the cross-fade */
const regKid=()=>{const e=EX.kid;e.g.updateMatrixWorld(true);const q=new T.Quaternion();e.inner.children[0].getWorldQuaternion(q);return{c:exPt('kid',KC0),n:V(0,0,0),k:KS/(0.055*e.g.scale.x),q:q.invert()};};;
const gaugeTitle=t=>{const g=gaugeEl.querySelector('.gt');if(g)g.textContent=t;};;
const QCAM=(y,d)=>[[-0.32,y+0.03,d],[-0.32,y,0]];;
/* =========================================================
   MODULE 4 STEPS: The urinary system (text in own words; book concepts and numbers only)
   An organ in focus is first lifted out of the body (exOut), then the zoom continues inside it; at the end it goes back (exIn).
   ========================================================= */
const HIL=kid[0].m.localToWorld(V(-0.2,0.02,0.05)),UBJ=[ureter[0].points[7].clone(),ureter[1].points[7].clone()];;
const KCAMH=[[-0.45,1.17,1.3],[0.05,1.13,0.5]];;
const ADR=findM(G.uri,M.adrenal).sort((a,b)=>b.position.x-a.position.x)[0].position.clone();;
const uriCtx={mus:0.12,uri:1,ves:0.5,gut:0.06,liver:0.12,lung:0.08,heart:0.12,abd:0.1};;
const pelvCtx={mus:0.08,uri:1,ves:0.3,gut:0.08,abd:0.05};;
const BACK=V(0,1.12,-0.056),NMID=NRV[2].clone();;
WN.under={w:WK,c:FLP.clone(),n:V(0,0,0),k:FLK,prep(){KOPEN();Object.assign(KM,{tc:0,tm:0,tcol:0,tp:0,tn:0,tr:0,tsl:0,s:-1});kRun=false;}};;
const K2L={c:FLP.clone(),n:V(0,0,0),k:FLK,q:new T.Quaternion()},L2K={c:V(0,0,0),n:FLP.clone(),k:1/FLK,q:new T.Quaternion()};;/* kidney section <-> lobe, one camera path */
/* =========================================================
   MODULE 5 STEPS: Inside the kidney, longitudinal section (text in own words; book concepts and numbers only)
   Every step lifts the left kidney out of the body first (exOut), zooms into the cut kidney (registered),
   then further into one lobe at true scale (WORLD lobe), and zooms straight back out to the lifted kidney (exIn).
   ========================================================= */
const KTOP5=kOut(1.35).lerp(SC,0.1).setZ(0.2),COLV=COLS[LI-1].E.clone().lerp(COLS[LI-1].B,0.62).setZ(0.25);;
const liftShot=(at,len,txt)=>({name:'Kidney lifted out',world:'body',at,cam:CAM.kid,
  enter(){exOut('kid');showOrgans(low());kGlow=0;},
  beats:[[0.3,()=>cap(txt||'The left kidney is lifted out of the body.')],[1.6,()=>label('Left kidney',kidP(KC0),170,-60,'main')],[len-3.6,()=>{EX.kid.hold=true;}]]});;
const insideShot=(at,beats)=>({name:'Inside the kidney',world:'ksec',at,get reg(){return regKid();},cam:[[10,-4,232],[-2,0,0]],
  enter(){kRun=false;KO.fast=true;},beats:[[2.3,()=>{KO.t=2;}]].concat(beats||[])});;
/* zoom out, registered all the way: lobe -> whole cut kidney (front half put back, closed) -> the same kidney held beside the body -> back in place */
const kidLift=()=>{exOut('kid',true);const e=EX.kid;e.hold=true;e.spin=0;updEx(0);};;
const backShot=at=>({name:'Kidney goes back',world:'body',at,get reg(){kidLift();const r=regKid();return{c:V(0,0,0),n:r.c,k:1/r.k,q:r.q.clone().invert()};},cam:CAM.kid,
  enter(){kidLift();showOrgans(low());kGlow=0;},
  beats:[[4.4,()=>{exIn('kid');showOrgans(pelvCtx);cap('The kidney goes back into its place.');}]]});;
const wholeShot=(at,fromLobe)=>({name:'Whole kidney again',world:'ksec',at,reg:fromLobe?L2K:null,ddur:fromLobe?4.6:0,cam:[[10,-4,232],[-2,0,0]],
  enter(){KOPEN();Object.assign(KM,{tc:0,tm:0,tcol:0,tp:0,tn:0,tr:0,tsl:0,s:-1});kRun=false;},
  beats:[[fromLobe?4.8:2.4,()=>{KO.t=3;cap('Zooming back out: the front half goes back on and the kidney is whole again.');}]]});;
const KOPEN=()=>{KO.t=2;KO.u=1;KO.off=1;};;
const NCF2=[[FNE.C.x+9,FNE.C.y+1,25],[FNE.C.x+0.5,FNE.C.y-2.5,-5]],NCAM=[[90,-45,560],[0,-55,-20]],NCF=[[FNE.C.x+12,FNE.C.y+2,32],[FNE.C.x+0.5,FNE.C.y-3,-5]],NPAP=[[28,-160,112],[3,-150,-8]];;

/* =========================================================
   ORGAN ENTRY (2026-11-05). Sudhir: a zoom from a lifted organ must go INTO the organ continuously
   (organ -> many units with their blood vessels -> the one unit we study), never jump to a separate object.
   Each organ zoom world gets a large field of the same tissue around the studied unit, and (lung, liver, spleen)
   the organ's outer coat as a sheet the camera passes through. orgEntry() adds an "Inside the …" shot that dives
   into the far view of the field; the old first shot then glides in (same world = continuous), and the zoom-out
   at "… goes back" travels back out through the field and the coat (shot.outK).
   ========================================================= */
const FLD={};;
const sm01=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};;
const llog=(a,b,u)=>a*Math.pow(b/a,u);;
function coatSheet(W,z,size,mat,zIn,zOut){mat.transparent=true;mat.depthWrite=false;
  const m=new T.Mesh(new T.PlaneGeometry(size,size),mat);m.position.z=z;m.onBeforeRender=(r,s,c)=>{mat.opacity=sm01(zIn,zOut,c.position.z);};W.scene.add(m);return m;};
/* camera paths that must stay clear: the glide from the "Inside" view to the first close view (also for narrow screens, f 2.3) and the zoom-out ray */
function camLine(P0,Q0,P1,Q1,fs){const out=[],n0=P0.clone().sub(Q0),n1=P1.clone().sub(Q1),d0=n0.length(),d1=n1.length();n0.normalize();n1.normalize();
  for(const f of fs){const L=[];for(let i=0;i<=80;i++){const w=i/80,t=Q0.clone().lerp(Q1,w),n=n0.clone().lerp(n1,w).normalize();L.push(t.add(n.multiplyScalar(llog(d0,d1,w)*f)));}out.push(L);}return out;};
function rayLine(Q,P,k){const n=P.clone().sub(Q),d=n.length();n.normalize();const L=[];for(let i=0;i<=50;i++)L.push(Q.clone().addScaledVector(n,llog(d,d*k,i/50)));return[L];};
const _ld=V(),_lp=V();;
function dLines(p,lines){let b=1e9;for(const L of lines)for(let i=0;i<L.length-1;i++){const a=L[i];_ld.subVectors(L[i+1],a);const l2=_ld.lengthSq();const t=l2>0?clamp(_lp.subVectors(p,a).dot(_ld)/l2,0,1):0;_lp.copy(a).addScaledVector(_ld,t);const d=_lp.distanceTo(p);if(d<b)b=d;}return b;};
/* anchor for a label: the candidate whose picture lands nearest a chosen spot of the "Inside" view */
function pickNear(pts,camv,ndc){const c=new T.PerspectiveCamera(30,2.2,1,1e6);c.position.copy(VA(camv[0]));c.lookAt(VA(camv[1]));c.updateMatrixWorld();c.updateProjectionMatrix();
  let b=pts[0],bd=1e9;const v=V();for(const p of pts){v.copy(p).project(c);if(v.z>1||Math.abs(v.x)>0.85||Math.abs(v.y)>0.8)continue;const d=Math.hypot(v.x-ndc[0],v.y-ndc[1]);if(d<bd){bd=d;b=p;}}return b.clone();};
/* a merged flat mesh with vertex colours (used for the liver cut face) */
function flatBuilder(){const P=[],C=[],U=[],I=[],col=new T.Color();let n=0;
  const vtx=(x,y,z,h,k)=>{P.push(x,y,z);col.set(h).convertSRGBToLinear().multiplyScalar(k||1);C.push(col.r,col.g,col.b);U.push(x/24,y/24);return n++;};
  return{fan(cx,cy,z,r,seg,h,k,a0){const c=vtx(cx,cy,z,h,k),s=[];for(let i=0;i<=seg;i++){const a=(a0||0)+i/seg*Math.PI*2;s.push(vtx(cx+Math.cos(a)*r,cy+Math.sin(a)*r,z,h,k));}for(let i=0;i<seg;i++)I.push(c,s[i],s[i+1]);},
    quad(a,b,c,d,z,h,k){const i0=vtx(a[0],a[1],z,h,k),i1=vtx(b[0],b[1],z,h,k),i2=vtx(c[0],c[1],z,h,k),i3=vtx(d[0],d[1],z,h,k);I.push(i0,i1,i2,i0,i2,i3);},
    ring(cx,cy,z,r0,r1,seg,h,k){for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2;this.quad([cx+Math.cos(a)*r0,cy+Math.sin(a)*r0],[cx+Math.cos(a)*r1,cy+Math.sin(a)*r1],[cx+Math.cos(b)*r1,cy+Math.sin(b)*r1],[cx+Math.cos(b)*r0,cy+Math.sin(b)*r0],z,h,k);}},
    geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
      const N=new Float32Array(P.length);for(let i=2;i<N.length;i+=3)N[i]=1;g.setAttribute('normal',new T.BufferAttribute(N,3));g.setIndex(I);return g;}};};
const grainC=noiseCanvas(256,40,3,(v)=>gray(0.84+0.3*(v-0.5)));;

/* ---------- LUNG: a dense sponge of air-sac bunches round branching bronchioles, with arteries, veins and capillary nets ---------- */
seed=-166229758;/* lean: unused world code removed */

/* add the "Inside …" shot before every first zoom into an organ world, and make the zoom-out travel back through the field */
function orgEntry(){const isEntry=(x,pv)=>FLD[x.world]&&pv&&pv.world==='body'&&!!Object.getOwnPropertyDescriptor(x,'dive');
  STEPS.forEach(s=>s.shots.forEach((x,i)=>{if(isEntry(x,s.shots[i-1])){const F=FLD[x.world];if(!F.built){F.build();F.built=true;}WORLDS[x.world].dyn=true;}}));
  STEPS.forEach(s=>{for(let i=1;i<s.shots.length;i++){const x=s.shots[i],pv=s.shots[i-1];
    if(isEntry(x,pv)){const F=FLD[x.world],dd=Object.getOwnPropertyDescriptor(x,'dive'),ns={name:F.name,world:x.world,at:x.at,ddur:4.2,dz:F.dz||0.07,cam:F.cam,enter(){},beats:F.beats()};
      Object.defineProperty(ns,'dive',dd);delete x.dive;for(let j=i;j<s.shots.length;j++)s.shots[j].at+=F.dt;s.shots.splice(i,0,ns);continue;}
    if(x.out&&x.world==='body'&&FLD[pv.world]&&FLD[pv.world].built)x.outK=FLD[pv.world].outK;}});};
/* worlds with a far field get near/far planes that follow the camera distance (keeps depth sharp at every zoom level) */
function fitClip(cam,W,d){if(!W||!W.dyn)return;const n=Math.max(W.near,d*0.012),f=Math.max(W.far,d*90);if(Math.abs(cam.near-n)>1e-6||Math.abs(cam.far-f)>1e-3){cam.near=n;cam.far=f;cam.updateProjectionMatrix();}};

/* =========================================================
   MODULE 6: WORLD corp = the featured renal corpuscle of WORLD lobe, 100x finer (1 unit = 1.25 µm, drawn 1.25x like the lobe).
   Same object as in the lobe (same capsule outline, same lumpy glomerulus outline, same tubule and arteriole paths);
   the lobe is drawn round it (world.under) with its own copy of the featured parts clipped away inside a box,
   so lobe <-> corpuscle is one registered zoom both ways.
   ========================================================= */
const K6=100,C6=FNE.C.clone(),VP6=FNE.vp.clone(),Q6=new T.Quaternion().setFromUnitVectors(YAX,VP6),Q6i=Q6.clone().invert();
const N6=ZAX.clone().addScaledVector(VP6,-VP6.z).normalize(),M6=V().crossVectors(VP6,N6).normalize();/* cut plane: contains the capsule axis, faces the viewer */
const toC=p=>p.clone().sub(C6).multiplyScalar(K6),wl=p=>p.clone().applyQuaternion(Q6);/* lobe -> corp; capsule-local -> corp */
const W6=world('corp',{unit:1.25e-6,near:0.5,far:9e4,dyn:true});W6.drawing=false;addLights(W6.scene,1.05);
const BX6={a0:-880,a1:390,w:640,n0:-820,n1:820};/* corp units: box round the corpuscle and its first coils (vp, m, n) */
/* box planes: removes what is inside ALL planes (clipIntersection); off() moves them away (same shader, no recompiles) */
function mkBox(C,E,lo,hi){const P=[];E.forEach(()=>{P.push(new T.Plane(),new T.Plane());});const o={planes:P,
  on(off){E.forEach((e,i)=>{const c=e.dot(C)+(off?e.dot(off):0);P[2*i].set(e.clone().negate(),c+lo[i]);P[2*i+1].set(e.clone(),-(c+hi[i]));});},
  off(){E.forEach((e,i)=>{P[2*i].set(e.clone().negate(),1e7);P[2*i+1].set(e.clone(),1e7);});}};o.off();return o;};
const BXF=mkBox(C6,[VP6,M6,N6],[BX6.a0/K6,-BX6.w/K6,BX6.n0/K6],[BX6.a1/K6,BX6.w/K6,BX6.n1/K6]);/* lobe: featured parts redrawn by corp */
const BXN=mkBox(C6,[VP6,M6,N6],[BX6.a0/K6-0.5,-BX6.w/K6-0.5,0.05],[BX6.a1/K6+0.5,BX6.w/K6+0.5,9]);/* lobe: anything in front of the corpuscle */
const CLIP6=[new T.Plane(N6.clone().negate(),0),new T.Plane(VP6.clone(),-BX6.a1),new T.Plane(VP6.clone().negate(),BX6.a0),new T.Plane(M6.clone(),-BX6.w),new T.Plane(M6.clone().negate(),-BX6.w)];
let LFAM=null;WN.scene.traverse(o=>{if(o.isMesh&&o.material&&o.material.vertexColors&&o.material.clearcoat===0.8&&o.material.roughness===0.3)LFAM=o;});
const lFeMesh=WN.scene.children.find(o=>o.material===lFeM),fCapMesh=WN.scene.children.find(o=>o.material===fCapM);
[lFeM,LFAM&&LFAM.material,haloM,fl.material,bl.material].forEach(m=>{if(m){m.clippingPlanes=BXF.planes;m.clipIntersection=true;}});
[lTisM,lShM,lArtM,lVeM,lDuM,lDuFM,glomI.material,lCapM].forEach(m=>{m.clippingPlanes=BXN.planes;m.clipIntersection=true;});
/* ---- cut-face material: back faces seen through the cut are coloured as the cut surface (cells, nuclei, brush border) ---- */
function cutMat6(o){const m=std(o.lum,{side:o.side||T.BackSide,vertexColors:!!o.vc,roughness:0.6,clippingPlanes:CLIP6,clipIntersection:true,transparent:!!o.tr});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCN:{value:N6},uCy:{value:lin(o.cyto)},uNu:{value:lin(o.nuc)},uBr:{value:lin(o.br||0xf6e2d0)},uPa:{value:new T.Vector4(o.cs||9,o.nl||0.32,o.nw||0.2,o.nc||0.5)},uBw:{value:o.bw||0}});
    s.vertexShader='attribute vec3 aC;attribute vec3 aT;attribute vec3 aR;attribute vec3 aN;varying vec3 vC6,vT6,vR6,vN6,vW6;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvC6=aC;vT6=aT;vR6=aR;vN6=aN;vW6=(modelMatrix*vec4(transformed,1.0)).xyz;');
    s.fragmentShader='uniform vec3 uCN,uCy,uNu,uBr;uniform vec4 uPa;uniform float uBw;varying vec3 vC6,vT6,vR6,vN6,vW6;float cut6=0.;\nvec2 h6(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}\n'+s.fragmentShader
     .replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 dr=normalize(vW6-cameraPosition);float dn=dot(uCN,dr);float tt=-dot(uCN,cameraPosition)/(abs(dn)>1e-4?dn:1e-4);vec3 X=cameraPosition+dr*tt;
       vec3 T6=normalize(vT6),d=X-vC6;float al=dot(d,T6);vec3 rd=d-T6*al;float rho=length(rd),w=(rho-vR6.x)/max(vR6.y-vR6.x,1e-3);
       {cut6=1.;w=clamp(w,0.,1.);vec3 b6=cross(T6,vN6);float an=atan(dot(rd,b6),dot(rd,vN6));vec2 q=vec2(vR6.z+al,an*mix(vR6.x,vR6.y,0.5))/uPa.x;
        vec2 ip=floor(q),fp=fract(q),cc=vec2(0.),ci=vec2(0.);float f1=8.,f2=8.;
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),r=g+h6(ip+g)*0.7+0.15-fp;float e=dot(r,r);if(e<f1){f2=f1;f1=e;cc=r;ci=ip+g;}else if(e<f2)f2=e;}
        f1=sqrt(f1);f2=sqrt(f2);float hc=h6(ci).x;vec3 col=mix(uCy,diffuseColor.rgb*0.9,0.3)*(0.86+0.24*hc);
        col=mix(col,col*0.45,smoothstep(0.07,0.,f2-f1));
        float nu=pow(length(cc)/uPa.y,2.)+pow((w-uPa.w)/uPa.z,2.);col=mix(col,uNu*(0.8+0.4*fract(sin(dot(X.xy,vec2(12.9,78.2)))*437.5)),smoothstep(1.,0.75,nu));
        if(w<uBw){float st=0.5+0.5*sin((q.x+q.y)*uPa.x*5.);col=mix(uBr,uBr*0.72,st*0.6);}
        col*=mix(1.,0.55,smoothstep(0.93,1.,w));diffuseColor.rgb=col;}}`)
     .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(cut6>0.5)normal=normalize((viewMatrix*vec4(uCN,0.)).xyz);');};
  m.customProgramCacheKey=()=>'cut6'+(o.vc?1:0)+(o.tr?1:0)+(o.side||1);return m;};
/* tube with the attributes the cut shader needs (ring centre, tangent, inner/outer radius + arc length, ring frame) */
function tube6(c,Ro,Ri,Cf,rad,step,u0,u1){u0=u0||0;u1=u1===undefined?1:u1;const L=c.getLength()*(u1-u0),N=Math.max(2,Math.ceil(L/step)),SP=Math.max(1,Math.round(14/(L/N)));
  const G=[0,1,2].map(()=>({p:[],n:[],c:[],C:[],T:[],R:[],F:[],i:[]}));let nn=null;const P=V(),Tg=V(),d=V(),b=V(),col=new T.Color();
  const put=(A,x,nr,cc)=>{A.p.push(x.x,x.y,x.z);A.n.push(nr.x,nr.y,nr.z);A.c.push(cc.r,cc.g,cc.b);A.C.push(P.x,P.y,P.z);A.T.push(Tg.x,Tg.y,Tg.z);A.F.push(nn.x,nn.y,nn.z);};
  for(let i=0;i<=N;i++){const u=Math.min(1,u0+(u1-u0)*i/N);c.getPointAt(u,P);c.getTangentAt(u,Tg);if(!nn)nn=Math.abs(Tg.y)<0.9?V(0,1,0).cross(Tg).normalize():V(1,0,0).cross(Tg).normalize();nn.addScaledVector(Tg,-nn.dot(Tg)).normalize();b.crossVectors(Tg,nn);
    const ro=Ro(u),ri=Ri(u),s=L*i/N;Cf(u,col);const sep=i%SP===0&&i>0&&i<N;
    for(let k=0;k<=rad;k++){const a=k/rad*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);d.set(nn.x*ca+b.x*sa,nn.y*ca+b.y*sa,nn.z*ca+b.z*sa);
      put(G[0],P.clone().addScaledVector(d,ro),d,col);G[0].R.push(ri,ro,s);put(G[1],P.clone().addScaledVector(d,ri),d.clone().negate(),col);G[1].R.push(ri,ro,s);
      if(sep){put(G[2],P.clone().addScaledVector(d,ri),Tg,col);G[2].R.push(ri,ro,s);put(G[2],P.clone().addScaledVector(d,ro),Tg,col);G[2].R.push(ri,ro,s);}}
    if(i>0){const B=(i-1)*(rad+1),E=i*(rad+1);for(let k=0;k<rad;k++){G[0].i.push(B+k,E+k,B+k+1,B+k+1,E+k,E+k+1);G[1].i.push(B+k,B+k+1,E+k,B+k+1,E+k+1,E+k);}}
    if(sep){const B=G[2].p.length/3-2*(rad+1);for(let k=0;k<rad;k++){const q=B+2*k;G[2].i.push(q,q+1,q+2,q+2,q+1,q+3);}}}
  return G.map(A=>{const g=new T.BufferGeometry();[['position',A.p],['normal',A.n],['color',A.c],['aC',A.C],['aT',A.T],['aR',A.R],['aN',A.F]].forEach(([k,a])=>g.setAttribute(k,new T.Float32BufferAttribute(a,3)));g.setIndex(A.i);return g;});};
const addTube6=(G,mo,mc,ml,ms)=>{W6.scene.add(new T.Mesh(G[0],mo),new T.Mesh(G[0],mc),new T.Mesh(G[1],ml),new T.Mesh(G[1],mc),new T.Mesh(G[2],ms));};
/* curve pieces of a lobe curve that lie inside the box (+ a margin), mapped to corp units */
function boxPieces(c,mrg){const n=600,ins=[];for(let i=0;i<=n;i++){const p=toC(c.getPointAt(i/n)),a=p.dot(VP6),m=p.dot(M6),z=p.dot(N6);ins.push(a>BX6.a0-mrg&&a<BX6.a1+mrg&&Math.abs(m)<BX6.w+mrg&&z>BX6.n0-mrg&&z<BX6.n1+mrg);}
  const R=[];let s=-1;for(let i=0;i<=n;i++){if(ins[i]&&s<0)s=i;if((!ins[i]||i===n)&&s>=0){R.push([Math.max(0,s-1)/n,Math.min(n,ins[i]?i:i)/n]);s=-1;}}return R;};
const C6c=(()=>{const P=[];for(let i=0;i<=200;i++)P.push(toC(FNE.curve.getPointAt(i/200)));return crv(P);})();/* featured tubule in corp units */
const C6a=crv(Array.from({length:61},(_,i)=>toC(FAF.getPointAt(i/60)))),C6e=crv(Array.from({length:241},(_,i)=>toC(FEF.getPointAt(i/240))));
/* featured nephron radius (same as the lobe's featured tube, x100) and wall */
const fu=FNE.u,fL=C6c.getLength(),fw=0.9*K6/fL;
const fRo=x=>{let r=0.28;r+=(0.11-0.28)*sstep(fu.t0-fw,fu.t0+fw,x);r+=(0.2-0.11)*sstep(fu.tk-fw,fu.tk+fw,x);r+=(0.22-0.2)*sstep(fu.md-fw,fu.md+fw,x);r+=(0.18-0.22)*sstep(fu.d1-fw,fu.d1+fw,x);r*=1+0.9*Math.exp(-Math.pow((1-x)*fL/K6/0.7,2));return r*1.12*K6;};
const fRi=x=>{const k=x<fu.t0?0.46:x<fu.tk?0.74:x<fu.d1?0.56:0.62;return fRo(x)*k+Math.max(0,24-fRo(x)*k)*Math.exp(-Math.pow(x*fL/30,2));};
const fCo=(x,o)=>o.copy(x<fu.t0?cFeat.pct:x<fu.md?cFeat.thin:x<fu.d1?cFeat.dct:cFeat.ct);
const tubeM6=phys(0xffffff,{vertexColors:true,roughness:0.36,clearcoat:0.7,bumpMap:tFine,bumpScale:0.6,clippingPlanes:CLIP6,clipIntersection:true});
const tubeC6=cutMat6({lum:0xf2c9a8,vc:true,cyto:0xe58f78,nuc:0x4a2a6a,br:0xf8e4d2,cs:11,nl:0.3,nw:0.17,nc:0.52,bw:0.17});
const tubeL6=phys(0xffffff,{vertexColors:true,roughness:0.6,clearcoat:0.2,bumpMap:tFine,bumpScale:1.4,clippingPlanes:CLIP6,clipIntersection:true,color:lin(0xfff0e4)}),tubeS6=cutMat6({lum:0xf2c9a8,vc:true,cyto:0xe58f78,nuc:0x4a2a6a,br:0xf8e4d2,cs:11,nl:0.3,nw:0.17,nc:0.52,bw:0.17,side:T.DoubleSide});
boxPieces(FNE.curve,40).forEach(([a,b])=>addTube6(tube6(C6c,fRo,fRi,fCo,40,4,a,b),tubeM6,tubeC6,tubeL6,tubeS6));
/* arterioles: afferent wide, efferent narrow (walls of smooth muscle, blood inside) */
const artM6=phys(0xffffff,{vertexColors:true,roughness:0.3,clearcoat:0.85,bumpMap:tFine,bumpScale:0.4,clippingPlanes:CLIP6,clipIntersection:true,transparent:true});
const artC6=cutMat6({lum:0x7a1820,vc:true,cyto:0xc8606a,nuc:0x5a2a6a,cs:5,nl:0.42,nw:0.12,nc:0.55,tr:true}),artS6=cutMat6({lum:0x7a1820,vc:true,cyto:0xc8606a,nuc:0x5a2a6a,cs:5,nl:0.42,nw:0.12,nc:0.55,tr:true,side:T.DoubleSide}),artL6=phys(0xd88a90,{roughness:0.5,clearcoat:0.3,clippingPlanes:CLIP6,clipIntersection:true,transparent:true});
const aLen=C6a.getLength(),eLen=C6e.getLength(),cAf=lin(0xd13a40),cEf=lin(0xb02a3a);
{const ga=tube6(C6a,u=>(0.205+0.11*Math.exp(-Math.pow(u*aLen/K6/0.6,2)))*K6,u=>(0.205+0.11*Math.exp(-Math.pow(u*aLen/K6/0.6,2)))*K6*0.66,(u,c)=>c.copy(cAf),40,4);
  addTube6(ga,artM6,artC6,artL6,artS6);
  boxPieces(FEF,40).forEach(([a,b])=>{const ge=tube6(C6e,u=>(0.135+0.22*Math.exp(-Math.pow((1-u)*eLen/K6/0.8,2)))*K6,u=>(0.135+0.22*Math.exp(-Math.pow((1-u)*eLen/K6/0.8,2)))*K6*0.6,(u,c)=>c.copy(cEf).lerp(lvCol,sstep(0.2,0.7,u)),32,4,a,b);
    addTube6(ge,artM6,artC6,artL6,artS6);});}
/* ---- Bowman's capsule: outer (parietal) wall = the lobe capsule outline x100, one cell thick, cut in half ---- */
const nlc=N6.clone().applyQuaternion(Q6i),BE6=Math.atan2(nlc.x,nlc.z),PH0=BE6+Math.PI/2;/* lathe half that stays (behind the cut) */
const sqTex=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=64;const x=c.getContext('2d');x.fillStyle='#e6b8a8';x.fillRect(0,0,1024,64);
  let r=7;const R=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<8;i++){const x0=i*128+R()*20;x.fillStyle='rgba(120,60,70,.75)';x.fillRect(x0,0,3,64);
    x.fillStyle='#5b2f6e';x.beginPath();x.ellipse(x0+50+R()*30,30+R()*6,24,8,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(x0+6,4,110,5);}
  x.fillStyle='rgba(110,40,50,.6)';x.fillRect(0,60,1024,4);const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.anisotropy=8;t.encoding=T.sRGBEncoding;return t;})();
const capOutP=(()=>{const P=[];for(let i=0;i<=44;i++){const a=0.42+(Math.PI-0.95)*i/44;P.push([Math.sin(a)*108,Math.cos(a)*108]);}[[40,-112],[31,-128],[29,-140],[31.4,-150]].forEach(q=>P.push(q));return P;})();
function bandOf(L,th){/* L: outer line [[r,y]..] -> {o,i,s} inner offset to the right-hand side */const o=[],ii=[],s=[0];
  for(let k=0;k<L.length;k++){const a=L[Math.max(0,k-1)],b=L[Math.min(L.length-1,k+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;
    o.push(L[k]);ii.push([Math.max(0,L[k][0]+ty*th),L[k][1]-tx*th]);if(k)s.push(s[k-1]+Math.hypot(L[k][0]-L[k-1][0],L[k][1]-L[k-1][1]));}return{o,i:ii,s};};
function bandGeo(B,seg){const prof=B.o.concat(B.i.slice().reverse());prof.push(B.o[0]);const g=new T.LatheGeometry(prof.map(q=>new T.Vector2(Math.max(q[0],0.001),q[1])),seg,PH0,Math.PI);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(Q6));return g;};
function stripGeo(B,ph){const p=[],uv=[],ix=[],e=V(Math.sin(ph),0,Math.cos(ph)),n=B.o.length;
  for(let k=0;k<n;k++){[B.o[k],B.i[k]].forEach((q,j)=>{const v=e.clone().multiplyScalar(q[0]).setY(q[1]).applyQuaternion(Q6);p.push(v.x,v.y,v.z);uv.push(B.s[k]/128,j);});
    if(k){const a=2*(k-1);ix.push(a,a+1,a+2,a+2,a+1,a+3);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;};
const wallM6=phys(0xd9ad9c,{roughness:0.55,clearcoat:0.3,side:T.DoubleSide,bumpMap:tFine,bumpScale:1.6,envMapIntensity:0.5,transparent:true,emissive:lin(0xfff0cc),emissiveIntensity:0});
const stripM6=std(0xffffff,{map:sqTex,roughness:0.55,side:T.DoubleSide,transparent:true,emissive:lin(0xfff0cc),emissiveIntensity:0});
const CW6=new T.Group();W6.scene.add(CW6);{const B=bandOf(capOutP,4.2);CW6.add(new T.Mesh(bandGeo(B,72),wallM6),new T.Mesh(stripGeo(B,PH0),stripM6),new T.Mesh(stripGeo(B,PH0+Math.PI),stripM6));}
/* ---- "a hollow ball pressed in from one side": teaching model of the same capsule (rebuilt while it changes) ---- */
const MOD6=new T.Group();MOD6.visible=false;W6.scene.add(MOD6);const modM=phys(0xe2b8a4,{roughness:0.5,clearcoat:0.4,envMapIntensity:0.55,side:T.DoubleSide,transparent:true,emissive:lin(0xffe6c0),emissiveIntensity:0.08});
const modS=std(0xffffff,{map:sqTex,roughness:0.55,side:T.DoubleSide,transparent:true});
const AR6=0.42,PO6=[Math.sin(AR6)*108,Math.cos(AR6)*108],RIN6=84;
const bowlL=(()=>{const P=[];for(let i=0;i<=40;i++){const b=Math.PI-(Math.PI-AR6)*i/40;P.push([Math.max(0,Math.sin(b)*RIN6),Math.cos(b)*RIN6]);}
  const u=[Math.sin(AR6),Math.cos(AR6)],w=[Math.cos(AR6),-Math.sin(AR6)],Mm=[(PO6[0]+P[40][0])/2,(PO6[1]+P[40][1])/2],h=(108-RIN6)/2;
  for(let i=1;i<=12;i++){const g=Math.PI*i/12;P.push([Mm[0]+h*(-Math.cos(g)*u[0]-Math.sin(g)*w[0]),Mm[1]+h*(-Math.cos(g)*u[1]-Math.sin(g)*w[1])]);}
  const s=[0];for(let k=1;k<P.length;k++)s.push(s[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));const Lt=s[s.length-1];
  return f=>{const x=f*Lt;let k=1;while(k<s.length-1&&s[k]<x)k++;const t=(x-s[k-1])/(s[k]-s[k-1]||1);return[P[k-1][0]+(P[k][0]-P[k-1][0])*t,P[k-1][1]+(P[k][1]-P[k-1][1])*t];};})();
function morphLine(t){const e=t*t*(3-2*t),L=[];for(let i=0;i<=50;i++){const f=i/50,c=[Math.sin(f*AR6)*108,Math.cos(f*AR6)*108],b=bowlL(f);L.push([c[0]+(b[0]-c[0])*e,c[1]+(b[1]-c[1])*e]);}
  return L.concat(capOutP.slice(1));};
let modT=-1;function modBuild(t){if(Math.abs(t-modT)<0.004)return;modT=t;MOD6.children.forEach(o=>o.geometry.dispose());MOD6.clear();const B=bandOf(morphLine(t),4.2);
  MOD6.add(new T.Mesh(bandGeo(B,64),modM),new T.Mesh(stripGeo(B,PH0),modS),new T.Mesh(stripGeo(B,PH0+Math.PI),modS));};
const pushA=new T.Mesh(new T.ConeGeometry(9,26,24),new T.MeshBasicMaterial({color:0xff4fd8,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));pushA.quaternion.copy(Q6).multiply(new T.Quaternion().setFromAxisAngle(XAX,Math.PI));W6.scene.add(pushA);
/* ---- glomerulus: lobules of looped capillaries from the afferent arteriole back to the efferent, inside the lobe glomerulus outline ---- */
const G06=V(0,5,0),envR=n=>{const k=1+0.13*Math.sin(n.x*9.1+n.y*3.3)*Math.sin(n.y*8.2-n.z*5.1)+0.09*Math.sin(n.z*13+n.x*7)*Math.cos(n.y*11.5);return 80*k*(n.y>0.82?0.92:1);};
const AEnd=C6a.getPointAt(1).applyQuaternion(Q6i),EBeg=C6e.getPointAt(0).applyQuaternion(Q6i);/* capsule-local */
const LOOPS6=[];seed=941;{const used=[],ok=(p,own)=>{const q=p.clone().sub(G06),r=q.length();if(r>envR(q.clone().normalize())-6.5)return false;if(p.distanceTo(AEnd)<24||p.distanceTo(EBeg)<20)return true;for(let i=0;i<used.length;i++)if(used[i].distanceToSquared(p)<74)return false;for(let i=0;i<own.length-2;i++)if(own[i].distanceToSquared(p)<74)return false;return true;};
  for(let j=0;j<6;j++){const ph=j*Math.PI/3+0.5,th=(j%2?2.05:1.2)+rr(-0.15,0.15),cj=V(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph)).multiplyScalar(40).add(G06);
    for(let l=0;l<5;l++){let best=null;for(let at=0;at<4;at++){const S=AEnd.clone().add(V(rr(-5,5),-4,rr(-5,5))),E=EBeg.clone().add(V(rr(-4,4),-4,rr(-4,4))),pts=[S];let p=S.clone().lerp(cj,0.45).add(V(rr(-8,8),rr(-8,8),rr(-8,8)));pts.push(p.clone());
      let dir=cj.clone().sub(p).normalize();const own=[];for(let k=0;k<46;k++){let got=null;for(let tr=0;tr<26&&!got;tr++){const nd=dir.clone().add(V(rr(-1,1),rr(-1,1),rr(-1,1)).multiplyScalar(0.8+tr*0.05)).add(cj.clone().sub(p).multiplyScalar(0.011*(k<36?1:0)).add(k>=36?E.clone().sub(p).normalize().multiplyScalar(1.3):V())).normalize();
          const c=p.clone().addScaledVector(nd,6.2);if(ok(c,own)){got=c;dir=nd;}}if(!got)break;own.push(got);p=got;pts.push(got);}
      pts.push(p.clone().lerp(E,0.5),E);if(!best||own.length>best.own.length)best={pts,own};if(own.length>30)break;}
      best.own.forEach(q=>{if(q.distanceTo(AEnd)>=24&&q.distanceTo(EBeg)>=20)used.push(q);});LOOPS6.push(best.pts.map(q=>q.clone()));}}}
LOOPS6.splice(0,LOOPS6.length,...LOOPS6.filter(l=>l.length>=12));const loopC6=LOOPS6.map(P=>crv(P.map(wl)));
const capiM=phys(0xc8303c,{roughness:0.25,clearcoat:0.9,transparent:true,opacity:0.55,depthWrite:false,emissive:lin(0x400808),emissiveIntensity:0.6});
const podM=phys(0xf4e2cf,{roughness:0.5,clearcoat:0.5,transparent:true,opacity:0.22,depthWrite:false,bumpMap:tFine,bumpScale:0.8,emissive:lin(0xfff0cc),emissiveIntensity:0});
const KN6=new T.Group();W6.scene.add(KN6);{const A=GA(),B=GA(),cr=lin(0xffffff);loopC6.forEach(c=>{ptube(A,c,()=>4.2,(u,o)=>o.copy(cr),10,2.4,true,true);ptube(B,c,()=>5.9,(u,o)=>o.copy(cr),10,2.4,true,true);});
  const mc=new T.Mesh(gaGeo(A),capiM);mc.renderOrder=1;const mp=new T.Mesh(gaGeo(B),podM);mp.renderOrder=2;KN6.add(mc,mp);}
/* ---- blood: RBCs from the afferent through one capillary loop and out of the efferent ---- */
const eCut=(()=>{let u=0;for(let i=0;i<=200;i++){const p=C6e.getPointAt(i/200);if(p.length()<620)u=i/200;}return u;})();
const RBP=loopC6.map(c=>{const P=[];for(let i=0;i<=24;i++)P.push(C6a.getPointAt(0.25+0.75*i/24));const lp=c.getSpacedPoints(Math.ceil(c.getLength()/5));P.push(...lp.slice(2,-1));for(let i=1;i<=24;i++)P.push(C6e.getPointAt(eCut*i/24));
  const cv=crv(P),L=cv.getLength(),la=C6a.getLength()*0.75,le=C6e.getLength()*eCut;return{c:cv,L,ua:la/L,ue:1-le/L};});
const RBN=260,rbc6=new T.InstancedMesh(rbcGeoD,phys(0xb3202a,{roughness:0.35,clearcoat:0.6,emissive:lin(0x300404),emissiveIntensity:0.5}),RBN);rbc6.frustumCulled=false;W6.scene.add(rbc6);
const RB6=[];seed=947;for(let i=0;i<RBN;i++)RB6.push({p:RBP[i%RBP.length],u:rr(0,1),o:V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize().multiplyScalar(rr(0,1)),r:rr(0,6.28)});
/* ---- filtrate: out of the capillaries, through the capsular space, down into the tubule ---- */
const FIL6=(()=>{const out=[];seed=951;const uE=(()=>{let u=0;for(let i=0;i<=400;i++){const p=C6c.getPointAt(i/400),a=p.dot(VP6);if(Math.abs(p.dot(M6))<BX6.w&&a>BX6.a0&&a<BX6.a1)u=i/400;else if(i>40)break;}return u;})();
  for(let k=0;k<44;k++){const L=LOOPS6[k%LOOPS6.length],p0=L[Math.floor(rr(0.3,0.8)*L.length)].clone(),n=p0.clone().sub(G06).normalize(),rs=Math.min(102,(envR(n)+6+103)/2);
    const P=[p0,G06.clone().addScaledVector(n,envR(n)+3)];let v=n.clone();for(let s=1;s<=10;s++){v.lerp(V(0,-1,0),0.3).normalize();if(v.y<-0.985)break;P.push(G06.clone().addScaledVector(v,rs));}
    P.push(V(rr(-4,4),-104,rr(-4,4)),V(0,-128,0));const W=P.map(wl);for(let i=1;i<=30;i++)W.push(C6c.getPointAt(uE*i/30));out.push(crv(W));}return{c:out,uE};})();
const FLN6=170,fil6=new T.InstancedMesh(new T.SphereGeometry(1,10,8),std(0xf4d43a,{roughness:0.2,emissive:lin(0xd0a800),emissiveIntensity:1.2}),FLN6);fil6.frustumCulled=false;W6.scene.add(fil6);
const FI6=[];for(let i=0;i<FLN6;i++)FI6.push({c:FIL6.c[i%FIL6.c.length],u:rr(0,1)});
/* ---- state, update ---- */
const C6S={mt:0,m:0,mo:0,mod:0,rt:1,real:1,kt:1,kn:1,flow:true,fil:false,hw:0,hwt:0,hk:0,hkt:0,ht:0,t:0};
W6.reset=()=>{Object.assign(C6S,{mt:0,m:0,mo:0,mod:0,rt:1,real:1,kt:1,kn:1,flow:true,fil:false,hw:0,hwt:0,hk:0,hkt:0});modT=-1;};
W6.update=(dt)=>{const S=C6S,f=Math.min(1,dt*2.2);S.t+=dt;S.mod+=(S.mo-S.mod)*f;S.real+=(S.rt-S.real)*f;S.kn+=(S.kt-S.kn)*f;S.hw+=(S.hwt-S.hw)*f;S.hk+=(S.hkt-S.hk)*f;
  S.m+=clamp(S.mt-S.m,-dt*0.32,dt*0.32);const pu=0.7+0.3*Math.sin(S.t*3);
  MOD6.visible=S.mod>0.01;if(MOD6.visible){modBuild(S.m);modM.opacity=modS.opacity=S.mod;}
  const pole=wl(V(0,(1-S.m*S.m*(3-2*S.m))*108+(S.m*S.m*(3-2*S.m))*-RIN6+30,0));pushA.position.copy(pole);pushA.material.opacity=S.mod*(S.m>0.02&&S.m<0.98?0.9:0);
  wallM6.opacity=stripM6.opacity=S.real;CW6.visible=S.real>0.01;wallM6.emissiveIntensity=stripM6.emissiveIntensity=0.35*S.hw*pu;
  capiM.opacity=0.55*S.kn;podM.opacity=0.22*S.kn;podM.emissiveIntensity=0.3*S.hk*pu;capiM.emissiveIntensity=0.6+1.2*S.hk*pu;KN6.visible=S.kn>0.01;artM6.opacity=artC6.opacity=artS6.opacity=artL6.opacity=S.kn;
  RB6.forEach((r,i)=>{if(S.flow)r.u+=dt*46/r.p.L;if(r.u>1)r.u-=1;const p=r.p;p.c.getPointAt(r.u,tmp);p.c.getTangentAt(r.u,tmp2);const lat=r.u<p.ua?1-sstep(p.ua-0.04,p.ua,r.u):sstep(p.ue,p.ue+0.04,r.u)*0.5;
    dum.position.copy(tmp).addScaledVector(r.o,lat*9);dum.quaternion.setFromUnitVectors(YAX,tmp2);dum.scale.setScalar(S.kn>0.4?3.4:1e-5);dum.updateMatrix();rbc6.setMatrixAt(i,dum.matrix);});rbc6.instanceMatrix.needsUpdate=true;
  FI6.forEach((q,i)=>{if(S.fil)q.u=(q.u+dt*0.05)%1;q.c.getPointAt(q.u,tmp);dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(S.fil&&S.kn>0.4?2.1*clamp(q.u/0.03,0,1):1e-5);dum.updateMatrix();fil6.setMatrixAt(i,dum.matrix);});fil6.instanceMatrix.needsUpdate=true;};
W6.under={w:WN,c:C6.clone().add(V(0,0,46)),n:V(0,0,0),k:K6,prep(){Object.assign(LB,{ft:0.06,face:0.06,dt:1,dim:1,gt:0,ht:0,halo:0,at:0,st:0,flow:false,pee:false});NLin();},
  pre(){BXF.on(NLT);if(fCapMesh)fCapMesh.visible=false;glomF.visible=capF.visible=false;},post(){BXF.off();if(fCapMesh)fCapMesh.visible=true;glomF.visible=capF.visible=NL.k>0.002;}};
const L2C={c:C6.clone().add(V(0,0,46)),n:V(0,0,0),k:K6,q:new T.Quaternion()},C2L={c:V(0,0,0),n:C6.clone().add(V(0,0,46)),k:1/K6,q:new T.Quaternion()};
/* anchors + cameras in corp (origin = corpuscle centre) */
const cutP=(a,r,s)=>M6.clone().multiplyScalar(r*Math.sin(a)*(s||1)).addScaledVector(VP6,r*Math.cos(a));
const AC6=(()=>{let gf=null,bd=-1e9;loopC6.forEach(c=>{for(let i=0;i<=40;i++){const p=c.getPointAt(i/40);const d=p.dot(N6)-0.3*Math.abs(p.dot(M6));if(d>bd){bd=d;gf=p;}}});
  const pc=(u0,u1,want)=>{let b=null,bs=1e9;for(let i=0;i<=400;i++){const u=u0+(u1-u0)*i/400,p=C6c.getPointAt(u),t=C6c.getTangentAt(u),a=p.dot(VP6);if(a<BX6.a0+60||a>BX6.a1-40||Math.abs(p.dot(M6))>BX6.w-60)continue;const s=Math.abs(p.dot(N6))*3+Math.abs(t.dot(N6))*80+want(p);if(s<bs){bs=s;b={u,p,t};}}return b;};
  const pw=pc(0.012,fu.t0*0.5,p=>0.15*p.distanceTo(V(0,0,0))),pq=pc(fu.t0*0.15,fu.t0*0.9,p=>-0.05*p.distanceTo(V(0,0,0)));
  return{wall:cutP(2.05,106),wall2:cutP(1.55,106,-1),space:cutP(2.5,97),glo:gf,pod:gf.clone().addScaledVector(gf.clone().normalize(),6),aff:C6a.getPointAt(0.62),eff:C6e.getPointAt(Math.min(eCut,170/C6e.getLength())),
    neck:VP6.clone().multiplyScalar(-136),vpole:VP6.clone().multiplyScalar(96),upole:VP6.clone().multiplyScalar(-112),pw,pq,
    ball:cutP(0.9,108),cup:cutP(2.3,85),hollow:cutP(1.3,96)};})();
const CA6=c=>[c[0].toArray(),c[1].toArray()];const CC1=CA6([N6.clone().multiplyScalar(620).addScaledVector(VP6,40).addScaledVector(M6,30),VP6.clone().multiplyScalar(30)]);
const CC2=CA6([AC6.wall.clone().addScaledVector(N6,95).addScaledVector(M6,10),AC6.wall.clone().addScaledVector(M6,-8)]);
const CCM=CA6([N6.clone().multiplyScalar(560).addScaledVector(VP6,-20).addScaledVector(M6,10),VP6.clone().multiplyScalar(-10)]);
const pctCam=(b,d)=>{const s=V().crossVectors(N6,b.t).normalize();return CA6([b.p.clone().addScaledVector(N6,d).addScaledVector(s,d*0.12),b.p.clone()]);};
const CC3=(()=>{const c=C6c.getPointAt(fu.t0*0.25);return CA6([c.clone().addScaledVector(N6,900).addScaledVector(VP6,120),c.clone().addScaledVector(VP6,120)]);})();
const CC4=pctCam(AC6.pw,120),CC5=pctCam(AC6.pq,150);
Object.assign(AC6,{pLum:AC6.pw.p,pBr:AC6.pw.p.clone().addScaledVector(V().crossVectors(N6,AC6.pw.t).normalize(),fRi(AC6.pw.u)+2.5),pCell:AC6.pw.p.clone().addScaledVector(V().crossVectors(N6,AC6.pw.t).normalize(),-(fRi(AC6.pw.u)+(fRo(AC6.pw.u)-fRi(AC6.pw.u))*0.55)),
  pct1:C6c.getPointAt(fu.t0*0.06),pct2:AC6.pq.p});
/* ---- lobe extras: one glowing segment at a time, and a bead that runs the whole length of the tubule ---- */
const LB6={sg:{pct:0,loop:0,dct:0,cd:0},st:{pct:0,loop:0,dct:0,cd:0},bead:false,bu:0};
const SGH={};{const segs={pct:[0,fu.t0,0xff9a3c],loop:[fu.t0,fu.md,0xb98cff],dct:[fu.md,fu.d1,0xff6fa8],cd:[fu.d1,1,0xf4d43a]};
  for(const k in segs){const[a,b,h]=segs[k],P=[];for(let i=0;i<=90;i++)P.push(FNE.curve.getPointAt(Math.min(1,a+(b-a)*i/90)));const A=GA(),col=lin(h);ptube(A,crv(P),()=>0.62,(x,o)=>o.copy(col),10,3,true,true);
    if(k==='cd'){let u0=0,bd=1e9;for(let i=0;i<=200;i++){const d=FDUCT.c.getPointAt(i/200).distanceTo(FNE.J);if(d<bd){bd=d;u0=i/200;}}const Q=[];for(let i=0;i<=60;i++)Q.push(FDUCT.c.getPointAt(Math.min(1,u0+(1-u0)*i/60)));ptube(A,crv(Q),()=>0.9,(x,o)=>o.copy(col),10,4,true,true);ptube(A,FDUCT.tc,()=>1.1,(x,o)=>o.copy(col),10,6,true,true);}
    const m=new T.Mesh(gaGeo(A),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,clippingPlanes:BXF.planes,clipIntersection:true}));m.renderOrder=3;m.visible=false;WN.scene.add(m);SGH[k]=m;}}
const bead6=new T.Group(),beadM=new T.MeshBasicMaterial({color:0xfff6c0}),beadH=new T.MeshBasicMaterial({color:0xffd84a,transparent:true,opacity:0.45,blending:T.AdditiveBlending,depthWrite:false});
bead6.add(new T.Mesh(new T.SphereGeometry(0.75,16,12),beadM),new T.Mesh(new T.SphereGeometry(2.1,16,12),beadH));bead6.visible=false;WN.scene.add(bead6);
const _wnU6=WN.update,_wnR6=WN.reset;
WN.update=(dt)=>{_wnU6(dt);const f=Math.min(1,dt*2.2),pu=0.7+0.3*Math.sin(LB.t*3);for(const k in SGH){LB6.sg[k]+=(LB6.st[k]-LB6.sg[k])*f;SGH[k].material.opacity=0.62*LB6.sg[k]*pu;SGH[k].visible=LB6.sg[k]>0.01;}
  bead6.visible=LB6.bead;if(LB6.bead){LB6.bu=Math.min(1,LB6.bu+dt/9);FNE.curve.getPointAt(LB6.bu,bead6.position);}};
WN.reset=()=>{_wnR6();Object.assign(LB6,{bead:false,bu:0});for(const k in LB6.st){LB6.st[k]=0;LB6.sg[k]=0;}};
const segOn=(...ks)=>{for(const k in LB6.st)LB6.st[k]=ks.includes(k)?1:0;};
/* ---- NEPHRON LIFT-OUT (2026-11-05, Sudhir: before showing anything inside a nephron, take that one nephron out of the crowd first).
   The featured nephron, with its own afferent/efferent arterioles and its collecting duct, slides forward out of the lobe while a dark
   veil dims everything behind it; it swings slowly so its sides are seen, turns back to the front, and only then do we zoom into it.
   It goes back into its place the same way. NL.t = 0 in place / 1 lifted; NL.sw = swing on. ---- */
const NLZ=46,NLT=V(0,0,NLZ),NL={t:0,k:0,sw:false,a:0,ph:0};
const LGo=new T.Group(),LGi=new T.Group();LGo.add(LGi);WN.scene.add(LGo);
const NLP=(()=>{const b=new T.Box3();for(let i=0;i<=60;i++)b.expandByPoint(FNE.curve.getPointAt(i/60));return b.getCenter(V());})();
LGo.position.copy(NLP);LGi.position.copy(NLP).negate();
const lDuFMesh=WN.scene.children.find(o=>o.material===lDuFM);
const NLM=[lFeMesh,LFAM,lDuFMesh,fCapMesh,haloG,fl,bl,bead6,...Object.values(SGH)].filter(Boolean);NLM.forEach(m=>{WN.scene.remove(m);LGi.add(m);});
const glomF=(()=>{const m=new T.Mesh(glomI.geometry,glomI.material.clone()),M4=new T.Matrix4();glomI.getMatrixAt(NC-1,M4);m.applyMatrix4(M4);m.material.clippingPlanes=BXF.planes;m.material.clipIntersection=true;m.material.color.copy(GLC);m.visible=false;LGi.add(m);return m;})();
const capF=(()=>{const m=new T.Mesh(capGeo,lCapM.clone()),M4=new T.Matrix4();capI.getMatrixAt(NC-1,M4);m.applyMatrix4(M4);m.material.clippingPlanes=BXF.planes;m.material.clipIntersection=true;m.material.opacity=0.42;m.visible=false;LGi.add(m);return m;})();
const veilM=new T.MeshBasicMaterial({color:0x02060a,transparent:true,opacity:0,depthWrite:false}),veil=new T.Mesh(new T.PlaneGeometry(9000,9000),veilM);
veil.position.set(NLP.x,NLP.y,FNE.C.z+NLZ*0.25);veil.visible=false;WN.scene.add(veil);
function nlApply(){const e=ease(NL.k);LGo.position.copy(NLP).addScaledVector(NLT,e);LGo.rotation.y=NL.a;const on=NL.k>0.002;
  veilM.opacity=0.86*sm01(0,0.7,NL.k);veil.visible=on;glomF.visible=capF.visible=on;if(!W6.drawing){glomI.count=capI.count=on?NC-1:NC;}};
const _wnU7=WN.update,_wnR7=WN.reset;
WN.update=(dt)=>{_wnU7(dt);NL.k=NL.t>NL.k?Math.min(NL.t,NL.k+dt/2.8):Math.max(NL.t,NL.k-dt/2.8);
  if(NL.sw){NL.ph+=dt;NL.a=0.85*Math.sin(NL.ph*0.7)*sm01(0,1.2,NL.ph);}else{NL.ph=0;NL.a*=Math.max(0,1-dt*2.2);if(Math.abs(NL.a)<1e-3)NL.a=0;}nlApply();};
WN.reset=()=>{_wnR7();Object.assign(NL,{t:0,k:0,sw:false,a:0,ph:0});nlApply();};
const NLin=()=>{Object.assign(NL,{t:1,k:1,sw:false,a:0,ph:0});nlApply();};/* lifted, still, front-facing (corp shots start from this) */
const LL=p=>Array.isArray(p)?p.map(LL):p.clone().add(NLT);/* lobe anchor -> the same point on the lifted nephron */
const LC=c=>[[c[0][0],c[0][1],c[0][2]+NLZ],[c[1][0],c[1][1],c[1][2]+NLZ]];/* lobe camera -> the same view of the lifted nephron */
const NLF=[[NLP.x+70,NLP.y+18,NLP.z+NLZ+300],[NLP.x+4,NLP.y,NLP.z+NLZ]];/* the whole lifted nephron */
/* ---- numbers board (top-left of the stage) ---- */
const numsEl=$('#nums');const NUMS=[['2 million','tubules in the two kidneys'],['4–5 cm','length of one tubule, stretched out'],['over 60 km','all tubules joined end to end'],
  ['1 litre','blood through the kidneys every minute'],['160 litres','filtrate made in 24 hours'],['1.2 litres','urine left per day after reabsorption']];
function numsHide(){if(numsEl){numsEl.hidden=true;numsEl.querySelector('.rows').textContent='';}};
function numsTo(list){if(!numsEl)return;numsEl.hidden=false;const R=numsEl.querySelector('.rows');list.forEach(i=>{if(R.querySelector('[data-i="'+i+'"]'))return;const d=document.createElement('div');d.className='nr';d.dataset.i=i;
  d.innerHTML='<b>'+NUMS[i][0]+'</b><small>'+NUMS[i][1]+'</small>'+(i>=4?'<i class="bar"><s style="width:'+(i===4?100:0.75)+'%"></s></i>':'');let at=null;R.querySelectorAll('.nr').forEach(e=>{if(!at&&+e.dataset.i>i)at=e;});R.insertBefore(d,at);void d.offsetWidth;d.classList.add('on');});};
const _wbR6=WB.reset;WB.reset=()=>{_wbR6();numsHide();};

/* =========================================================
   MODULE 6 STEPS: The nephron (book p123; text in own words). Every step: kidney lifted out -> cut kidney (registered)
   -> one lobe (registered) -> the part of the tubule we study (lobe, or the renal corpuscle WORLD corp, registered) -> back out the same way.
   ========================================================= */
const LBN=o=>Object.assign(LB,{ft:0.06,face:0.06,dt:1,gt:1,ht:0,halo:0,at:0,st:0,flow:false,pee:false},o||{});
const C6D=o=>Object.assign(C6S,{mo:0,mod:0,mt:0,m:0,rt:1,real:1,kt:1,kn:1,flow:true,fil:false,hwt:0,hkt:0},o||{});
const lcam=(p,d,dx,dy)=>[[p.x+(dx||0),p.y+(dy||0),p.z+d],[p.x,p.y,p.z]];
const BENDP=FNE.curve.getPointAt(fu.b),DCTP=(()=>{const P=V();for(let i=0;i<=20;i++)P.add(FNE.curve.getPointAt(fu.md+(fu.d1-fu.md)*i/20));return P.multiplyScalar(1/21);})();
const DESC=lcam(AN.desc,72,6,4),BEND=lcam(BENDP.clone().add(V(0,5,0)),60,5,4),ASC=lcam(AN.asc,72,-6,4),DCTC=lcam(DCTP.clone().lerp(C6,0.4),40,6,3),JCAM=lcam(FNE.J,48,6,-4),
  CORC=[[-25,50,135],[-25,46,0]],MEDC=[[-5,-72,190],[-5,-72,0]],NNEP=[[66,-52,410],[16,-55,-5]],SHRC=[[40,-12,300],[14,-32,-10]];
const JD6=(()=>{let u0=0,bd=1e9;for(let i=0;i<=300;i++){const d=FDUCT.c.getPointAt(i/300).distanceTo(FNE.J);if(d<bd){bd=d;u0=i/300;}}return FDUCT.c.getPointAt(Math.min(1,u0+9/FDUCT.c.getLength()));})();
const lobeIn=(at,beats,lb,sg)=>({name:'One lobe',world:'lobe',at,reg:K2L,cam:NCAM,enter(){LBN(lb);segOn(...(sg||[]));},beats});
const corpIn=(at,name,cam,en,beats)=>({name,world:'corp',at,reg:L2C,ddur:4.6,cam,enter(){C6D();if(en)en();},beats});
const corpOut=(at,beats,lb)=>({name:'Back to the tubule',world:'lobe',at,reg:C2L,ddur:4.6,cam:LC(NCF2),enter(){LBN(lb);NLin();},beats:beats||[]});
const liftN=(at,beats,sg)=>({name:'Nephron lifted out',world:'lobe',at,cam:NLF,enter(){LBN({ht:1});segOn(...(sg||[]));NL.t=1;NL.sw=true;},
  beats:[[0.4,()=>cap('This one kidney tubule is taken out of the lobe, with its own blood vessels and its collecting duct, so we can look inside it.')],...(beats||[])]});
const toCap=(at,beats,sg)=>({name:'Its capsule',world:'lobe',at,cam:LC(NCF),enter(){LBN();segOn(...(sg||[]));NL.t=1;NL.sw=false;if(NL.k<0.99)NLin();},beats:beats||[]});
const nGoBack=(at,cam,beats,lb)=>({name:'Nephron goes back',world:'lobe',at,cam:cam||NCAM,enter(){LBN(lb);segOn();NL.t=1;NL.sw=false;if(NL.k<0.99)NLin();},beats:[[0.6,()=>{NL.t=0;cap('The tubule goes back into its place in the lobe.');}],...(beats||[])]});
const withN=(s,l)=>{const e=s.enter;s.enter=function(){if(e)e.call(this);numsTo(l);};return s;};
const ALLN=[0,1,2,3,4,5];
/* =========================================================
   MODULE 7 ADDITIONS: blood supply of the kidney (book p123).
   The arteries light up and blood runs along them as moving neon pulses. One small shader, no work for the processor
   each frame. Every branch carries the same flow coordinate (distance travelled from the aorta side), so the pulses run on
   without a break where a vessel divides, and a "reveal" front can spread branch after branch.
   ========================================================= */
function flowMat(col,wave,speed,o){o=o||{};
  const m=new T.ShaderMaterial({uniforms:{uT:{value:0},uC:{value:new T.Color(col)},uO:{value:0},uR:{value:1e9},uF:{value:o.fe||wave},uL:{value:wave},uV:{value:speed},uB:{value:o.base!=null?o.base:0.3},uFr:{value:o.fr!=null?o.fr:0.7}},
    vertexShader:(o.vc?'#define VC\n':'')+'attribute float aD;attribute float aS;varying float vD;varying float vS;varying vec3 vN;varying vec3 vV;\n#ifdef VC\nattribute vec3 aC;varying vec3 vC;\n#endif\nvoid main(){\n#ifdef VC\nvC=aC;\n#endif\nvD=aD;vS=aS;vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*mv;}',
    fragmentShader:(o.vc?'#define VC\n':'')+'uniform float uT;uniform float uO;uniform float uR;uniform float uF;uniform float uL;uniform float uV;uniform float uB;uniform float uFr;uniform vec3 uC;varying float vD;varying float vS;varying vec3 vN;varying vec3 vV;\n#ifdef VC\nvarying vec3 vC;\n#endif\n'+
      'void main(){float p=fract(vD/uL-uT*uV/uL);float pu=smoothstep(0.,.42,p)*(1.-smoothstep(.5,.66,p));float rv=1.-smoothstep(uR-uF,uR,vD);float f=abs(dot(normalize(vN),normalize(vV)));'+
      'float a=uO*rv*(uB+(1.-uB)*pu)*(1.-vS*vS)*mix(1.,f*f,uFr);if(a<.004)discard;\n#ifdef VC\ngl_FragColor=vec4(vC,a);\n#else\ngl_FragColor=vec4(uC,a);\n#endif\n}',
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:o.front?T.FrontSide:T.DoubleSide});return m;}
function f7geo(P,N,D,S,I,C){const g=new T.BufferGeometry();if(C&&C.length)g.setAttribute('aC',new T.Float32BufferAttribute(C,3));g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));
  g.setAttribute('aD',new T.Float32BufferAttribute(D,1));g.setAttribute('aS',new T.Float32BufferAttribute(S,1));g.setIndex(P.length/3>65535?new T.Uint32BufferAttribute(I,1):new T.Uint16BufferAttribute(I,1));g.computeBoundingSphere();return g;}
/* round sleeves round 3D vessels */
function flowTubeGeo(list){const P=[],N=[],D=[],S=[],I=[],C=[],cc=new T.Color();let base=0;
  list.forEach(o=>{const c=o.c,L=c.getLength(),n=Math.max(3,Math.ceil(L/o.step)),fr=c.computeFrenetFrames(n,false),rad=o.rad||8;
    for(let i=0;i<=n;i++){const u=i/n,p=c.getPointAt(u),r=o.r(u),nn=fr.normals[i],bb=fr.binormals[i];
      for(let j=0;j<rad;j++){const a=j/rad*6.2832,cs=Math.cos(a),sn=Math.sin(a),nx=nn.x*cs+bb.x*sn,ny=nn.y*cs+bb.y*sn,nz=nn.z*cs+bb.z*sn;P.push(p.x+nx*r,p.y+ny*r,p.z+nz*r);N.push(nx,ny,nz);D.push(o.d0+u*L);S.push(0);if(o.col){o.col(u,cc);C.push(cc.r,cc.g,cc.b);}}}
    for(let i=0;i<n;i++)for(let j=0;j<rad;j++){const a=base+i*rad+j,b=base+i*rad+(j+1)%rad;I.push(a,a+rad,b,b,a+rad,b+rad);}base+=(n+1)*rad;});
  return f7geo(P,N,D,S,I,C);}
/* flat bands lying on a cut face (for the vessels painted in the face of the cut kidney) */
function flowRibbonGeo(list,z){const P=[],N=[],D=[],S=[],I=[];let base=0;
  list.forEach(o=>{const c=o.c,L=c.getLength(),n=Math.max(3,Math.ceil(L/o.step));
    for(let i=0;i<=n;i++){const u=i/n,p=c.getPointAt(u),t=c.getTangentAt(u),w=o.w(u),l=Math.hypot(t.x,t.y)||1,nx=-t.y/l,ny=t.x/l;
      [-1,1].forEach(s=>{P.push(p.x+s*nx*w,p.y+s*ny*w,z);N.push(0,0,1);D.push(o.d0+u*L);S.push(s);});}
    for(let i=0;i<n;i++){const a=base+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}base+=(n+1)*2;});
  return f7geo(P,N,D,S,I);}
/* each branch starts at the flow distance of the nearest point already placed (its parent vessel) */
function f7chain(items){const smp=[];
  items.forEach(o=>{const L=o.c.getLength();if(o.d0==null){const p0=o.c.getPointAt(0);let bd=1e18,dd=0;for(let i=0;i<smp.length;i++){const d=smp[i].p.distanceToSquared(p0);if(d<bd){bd=d;dd=smp[i].d;}}o.d0=dd;}
    const n=Math.max(8,Math.ceil(L/(o.step*2)));for(let i=0;i<=n;i++)smp.push({p:o.c.getPointAt(i/n),d:o.d0+L*i/n});o.d1=o.d0+L;});
  return items.reduce((m,o)=>Math.max(m,o.d1),0);}
/* a glowing flow set: opacity and reveal ease towards their targets; time runs only while its world updates */
function flowSet(mats,max){const s={mats,max,o:0,ot:0,r:max,rt:max,rs:0,t:0,
  run(dt){s.t+=dt;s.o+=(s.ot-s.o)*Math.min(1,dt*2.2);if(s.rs>0)s.r=Math.min(s.rt,s.r+s.rs*dt);else s.r=s.rt;
    s.mats.forEach(m=>{m.uniforms.uT.value=s.t;m.uniforms.uO.value=s.o;m.uniforms.uR.value=s.r;});s.meshes.forEach(x=>x.visible=s.o>0.005);},
  show(k){s.ot=k==null?1:k;},grow(sp){s.r=0;s.rt=s.max+s.mats[0].uniforms.uF.value+1;s.rs=sp;},full(){s.r=s.rt=s.max+s.mats[0].uniforms.uF.value+1;s.rs=0;},
  zero(){s.r=s.rt=0;s.rs=0;},reset(){s.o=s.ot=0;s.full();s.t=0;s.run(0);},meshes:[]};return s;}
const ART7=0xff4a5a;

/* ---- body: aorta (from the heart down) and the two renal arteries; the same glow on the artery of the lifted kidney ---- */
const B7=(()=>{const items=[{c:new T.CatmullRomCurve3(VS.aorta,false,'centripetal'),r:()=>0.0104,step:0.004,d0:0,rad:12}];
  [1,-1].forEach(s=>items.push({c:new T.CatmullRomCurve3(VS['renA'+s],false,'centripetal'),r:()=>0.0044,step:0.002,rad:10}));
  const lk={c:new T.CatmullRomCurve3(VS.renA1.slice(1)),r:()=>0.0044,step:0.002,rad:10};
  const max=f7chain(items.concat([lk]));const mB=flowMat(ART7,0.055,0.11,{base:0.32}),mL=flowMat(ART7,0.055,0.11,{base:0.32});
  const s=flowSet([mB,mL],max);const mb=new T.Mesh(flowTubeGeo(items),mB);mb.renderOrder=6;WB.scene.add(mb);
  const ml=new T.Mesh(flowTubeGeo([lk]),mL);ml.renderOrder=6;EX.kid.inner.add(ml);s.meshes=[mb,ml];s.mb=mb;s.ml=ml;s.reset();return s;})();
{const _u=WB.update,_r=WB.reset;WB.update=(dt,t)=>{_u(dt,t);B7.run(dt);};WB.reset=()=>{_r();B7.reset();B7.ml.visible=false;};}

/* ---- cut kidney: renal artery outside the hilum (3D) + every artery painted in the face (flat bands on the face) ---- */
const K7=(()=>{const ca=new T.CatmullRomCurve3([V(-64,15,-13),V(-42,11,-8),V(-27,10.6,-4.4),V(-19.5,10,-2.7),V(-16.4,10,-2.9)],false,'centripetal');
  const ra={c:ca,r:()=>2.62,step:1,d0:0,rad:16},pieces=KVES.filter(v=>v.k==='a').map(v=>{const W=u=>((v.w0||v.w)+(v.w-(v.w0||v.w))*Math.min(1,u*2.2))*(v.tip?(1-0.55*u):1);
    return{c:new T.CatmullRomCurve3(v.pts,false,'centripetal'),w:u=>Math.max(0.26,0.7*W(u)),step:0.35,tip:!!v.tip,v};});
  const max=f7chain([ra].concat(pieces));const m3=flowMat(ART7,9,13,{base:0.36}),mF=flowMat(ART7,9,13,{base:0.42,fr:0});[m3,mF].forEach(m=>m.uniforms.uF.value=7);
  const s=flowSet([m3,mF],max);const a=new T.Mesh(flowTubeGeo([ra]),m3),f=new T.Mesh(flowRibbonGeo(pieces,0.14),mF);a.renderOrder=f.renderOrder=6;WK.scene.add(a);WK.scene.add(f);s.meshes=[a,f];s.reset();
  /* label points: one interlobar artery (column), one arcuate artery (base), one interlobular artery (cortex) */
  const mid=(p,u)=>p.c.getPointAt(u).setZ(0.3);s.pieces=pieces;s.ra=ra;return s;})();
{const _u=WK.update,_r=WK.reset;WK.update=(dt)=>{_u(dt);K7.run(dt);};WK.reset=()=>{_r();K7.reset();};}

/* ---- one lobe: interlobar -> arcuate -> interlobular arteries -> an afferent arteriole to every glomerulus ---- */
const N7=(()=>{const items=[];ILT.forEach(a=>items.push({c:a.c,r:u=>(1.6-0.7*u)*1.1+0.12,step:1.6,d0:0,rad:10}));
  ILB.forEach(o=>items.push({c:o.c,r:u=>0.52-0.22*u,step:1.2,rad:8,ilb:o}));
  NEPH.forEach(n=>items.push({c:crv([n.P,n.P.clone().lerp(n.C,0.5).add(V(0,0.4,0)),n.C.clone().addScaledVector(n.vp,0.6)]),r:()=>0.21,step:0.45,rad:6,n}));
  const fa={c:FAF,r:u=>0.27,step:0.25,rad:10};items.push(fa);
  const max=f7chain(items);
  /* the featured interlobular artery (the one that feeds the featured capsule) and the arterioles that leave it */
  /* FIL feeds only the featured capsule; its two nearest neighbours carry the other arterioles seen beside it */
  const dC=o=>{let m=1e9;for(let i=0;i<=40;i++)m=Math.min(m,o.c.getPointAt(i/40).distanceTo(FNE.C));return m;};
  const nb=ILB.filter(o=>o!==FIL).map(o=>({o,d:dC(o)})).sort((x,y)=>x.d-y.d).slice(0,2).map(x=>x.o),FI=[FIL,...nb];
  const fs=[];FI.forEach(o=>{for(let i=0;i<=80;i++)fs.push(o.c.getPointAt(i/80));});const onF=p=>fs.some(q=>q.distanceTo(p)<0.9);
  const feat=items.filter(o=>FI.includes(o.ilb)||(o.n&&onF(o.n.P))),rest=items.filter(o=>o!==fa&&!feat.includes(o));
  const mk=b=>{const q=flowMat(ART7,26,40,{base:b});q.uniforms.uF.value=14;return q;};const m=mk(0.22),mH=mk(0.3),mF=mk(0.3);
  const s=flowSet([m],max),sf=flowSet([mH,mF],max);
  const g=new T.Mesh(flowTubeGeo(rest),m),gH=new T.Mesh(flowTubeGeo(feat),mH),gf=new T.Mesh(flowTubeGeo([fa]),mF);g.renderOrder=gH.renderOrder=gf.renderOrder=6;
  WN.scene.add(g);WN.scene.add(gH);LGi.add(gf);s.meshes=[g];sf.meshes=[gH,gf];s.reset();sf.reset();s.blood=false;s.f=sf;
  s.featN=feat.filter(o=>o.n).map(o=>o.n);return s;})();
const N7f=N7.f;
{const _u=WN.update,_r=WN.reset;WN.update=(dt)=>{_u(dt);N7.run(dt);N7f.run(dt);
    if(N7.blood&&!LB.flow){bls.forEach((p,i)=>{p.u=(p.u+dt*(p.e?0.016:0.32))%1;(p.e?FEF:FAF).getPointAt(p.u,tmp);dum.position.copy(tmp);dum.scale.setScalar(0.09);dum.updateMatrix();bl.setMatrixAt(i,dum.matrix);});bl.instanceMatrix.needsUpdate=true;}
    if(N7.o>0.5)lArtM.color.setScalar(1);};/* whole tree lit: arteries at full colour; close-ups: only the lit branches stand out */
  WN.reset=()=>{_r();N7.reset();N7f.reset();N7.blood=false;};}

/* label anchors and cameras for the blood-supply shots */
const AB7={aorta:V(0.013,1.075,-0.039),ren:[VS.renA1[1].clone(),VS['renA-1'][1].clone()],kid:KC[0].clone().add(V(0.02,0.02,0.03)),
  lkA:exP('kid',...VS.renA1[1].clone().lerp(VS.renA1[2],0.45).toArray())};
const pick7=(test,u)=>{const p=K7.pieces.find(test);return p?p.c.getPointAt(u).setZ(0.3):V(0,0,0.3);};
const AK7={art:V(-34,12.4,-6),
  ilob:pick7(p=>!p.tip&&p.v.w>0.8&&p.v.w<0.9&&p.v.pts[0].x>8&&p.v.pts[0].y>-10&&p.v.pts[0].y<0,0.5),
  arc:pick7(p=>!p.tip&&p.v.w<0.65&&p.v.w>0.55&&p.v.pts[0].x>18&&p.v.pts[0].y<-8&&p.v.pts[0].y>-12,0.55),
  ilul:pick7(p=>p.tip&&p.v.pts[0].x>20&&p.v.pts[0].y>-14&&p.v.pts[0].y<-11,0.6),
  seg:pick7(p=>!p.tip&&p.v.w>1.4&&p.v.pts[p.v.pts.length-1].y>0,0.55)};
const AN7={ilb:ILT[0].c.getPointAt(0.25),arc:ILT[0].c.getPointAt(0.66),ila:ILB[2].c.getPointAt(0.55),
  fil:FIL.c.getPointAt(0.52),aff:FAF.getPointAt(0.45),aff2:(()=>{const L=N7.featN.slice().sort((a,b)=>a.C.distanceTo(FNE.C)-b.C.distanceTo(FNE.C));const n=L.find(q=>q.C.distanceTo(FNE.C)>3)||L[0];return n?n.P.clone().lerp(n.C,0.5):FAF.getPointAt(0.3);})(),
  arts:(()=>{const L=N7.featN.filter(n=>n.C.x>FNE.C.x).sort((a,b)=>a.C.distanceTo(FNE.C)-b.C.distanceTo(FNE.C)).slice(0,2);return L.map(n=>n.P.clone().lerp(n.C,0.5));})(),glo:FNE.C.clone().addScaledVector(FNE.vp,0.05),bc:FNE.C.clone().addScaledVector(MV6,1.02).addScaledVector(FNE.vp,-0.35)};
const KCU7=[[22,-8,96],[15,-10,0]],NART=[[34,30,112],[20,30,-5]];
const wrapE=(s,f)=>{const e=s.enter;s.enter=function(){if(e)e.call(this);f();};return s;};
const ARTL=(t,a,dx,dy)=>label(t,a,dx,dy,'c-art');

/* =========================================================
   MODULE 7 STEPS: Blood supply of the kidney (book p123; text in own words)
   Every step: body -> kidney lifted out -> cut kidney (registered) -> one lobe (registered) -> back out the same way.
   ========================================================= */
const STEPS=[];

/* =========================================================
   LITE (2026-11-05, Sudhir: Module 7 must also run on his Samsung Galaxy M30s phone and the Tab S9 FE+, with no loss of quality).
   Crowds of identical small parts (glomeruli and capsules in the lobe, red cells in the corpuscle) draw the detailed shape only
   for members that are big on the screen; members smaller than ~11 px use a lighter copy of the same shape.
   ========================================================= */
function lodCrowd(hi,loGeo,R,PX,dyn,want){const N=hi.instanceMatrix.count,lo=new T.InstancedMesh(loGeo,hi.material,N);lo.count=0;lo.frustumCulled=false;lo.renderOrder=hi.renderOrder;hi.parent.add(lo);
  const H=hi.instanceMatrix.array,L=lo.instanceMatrix.array,src=new Float32Array(H),wp=V(),mw=new T.Matrix4();let ver=-1;
  return{lo,run(cam){lo.visible=hi.visible;if(!hi.visible)return;
    if(dyn&&hi.instanceMatrix.version!==ver)src.set(H);/* the update code rewrote the members this frame */
    const n=want?want():N,hp=Math.max(1,renderer.getDrawingBufferSize(_bs).y),k=2*Math.tan(cam.fov*Math.PI/360)/hp;
    hi.updateMatrixWorld();mw.copy(hi.matrixWorld);const sc=Math.cbrt(Math.abs(mw.determinant()))||1;let a=0,b=0;
    for(let i=0;i<n;i++){const j=i*16,s=Math.hypot(src[j],src[j+1],src[j+2])*sc;if(s<1e-4)continue;wp.set(src[j+12],src[j+13],src[j+14]).applyMatrix4(mw);
      const px=R*s/(Math.max(1e-6,wp.distanceTo(cam.position))*k),blk=src.subarray(j,j+16);if(px>=PX){H.set(blk,a*16);a++;}else{L.set(blk,b*16);b++;}}
    hi.count=a;lo.count=b;hi.instanceMatrix.needsUpdate=true;lo.instanceMatrix.needsUpdate=true;ver=hi.instanceMatrix.version;}};}
const glomLo=(()=>{const g=new T.SphereGeometry(0.8,18,12),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();
    const k=1+0.13*Math.sin(n.x*9.1+n.y*3.3)*Math.sin(n.y*8.2-n.z*5.1)+0.09*Math.sin(n.z*13+n.x*7)*Math.cos(n.y*11.5);v.copy(n).multiplyScalar(0.8*k);if(n.y>0.82)v.multiplyScalar(0.92);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;})();
const capLo=(()=>{const pts=[];for(let i=0;i<=26;i+=2){const a=0.42+(Math.PI-0.95)*i/26;pts.push(new T.Vector2(Math.sin(a)*1.08,Math.cos(a)*1.08));}pts.push(new T.Vector2(0.4,-1.12),new T.Vector2(0.3,-1.3),new T.Vector2(0.28,-1.5));return new T.LatheGeometry(pts,14);})();
const LODG=lodCrowd(glomI,glomLo,1.0,11,false,()=>NL.k>0.002?NC-1:NC),LODC=lodCrowd(capI,capLo,1.3,11,false,()=>NL.k>0.002?NC-1:NC),LODR=lodCrowd(rbc6,rbcMk(6,14),1,8,true);
WN.preDraw=cam=>{LODG.run(cam);LODC.run(cam);};W6.preDraw=cam=>{LODR.run(cam);};

/* DIAGNOSTICS (key I, or tap the step title three times): pictures per second, picture size, triangles and the graphics chip,
   so a phone or tablet problem can be read off one screenshot. */
const DG={on:false,el:null,f0:0,t0:performance.now(),gpu:''};
try{const gl=renderer.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info');DG.gpu=String(x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)).slice(0,60);}catch(e){}
function dgToggle(){DG.on=!DG.on;if(!DG.el){DG.el=document.createElement('div');DG.el.id='diag';DG.el.style.cssText='position:absolute;left:8px;top:8px;z-index:40;max-width:calc(100% - 16px);font:600 11px/1.4 var(--f-util);color:var(--tube);background:rgba(6,13,19,.9);border:1px solid var(--tube);border-radius:6px;padding:4px 8px;pointer-events:none;white-space:pre-wrap';stage.appendChild(DG.el);}DG.el.hidden=!DG.on;DG.f0=FRAMEN;DG.t0=performance.now();}
setInterval(()=>{if(!DG.on||!DG.el)return;try{const t=performance.now(),fps=(FRAMEN-DG.f0)*1000/Math.max(1,t-DG.t0);DG.f0=FRAMEN;DG.t0=t;const c=renderer.domElement,i=renderer.info.render;
  let mem='';try{if(performance.memory)mem=' · JS '+(performance.memory.usedJSHeapSize/1e6).toFixed(0)+' MB';}catch(e){}
  DG.el.textContent=fps.toFixed(0)+' fps'+(FP.on?' (steady 30)':'')+' · '+c.width+'×'+c.height+' px · PR '+PR.toFixed(2)+' (screen '+DPR.toFixed(2)+')'+(QS.hd?' · HD':'')+'\n'+(i.triangles/1e6).toFixed(2)+' M triangles · '+(rtA?'zoom buffer on':'zoom buffer off')+mem+'\n'+DG.gpu;}catch(e){}},500);
document.addEventListener('keydown',e=>{if((e.key==='i'||e.key==='I')&&!e.ctrlKey&&!e.metaKey)dgToggle();});
{let n=0,t=0;const st=$('#stitle');if(st)st.addEventListener('click',()=>{const now=performance.now();n=now-t<650?n+1:1;t=now;if(n>=3){n=0;dgToggle();}});}

/* =========================================================
   MODULE 7 (steps 2–6): glomerulus, efferent arteriole and the capillaries round the tubule, veins, blood in/out, quick check
   ========================================================= */
const VEIN7=0x5a7dff,cRed=new T.Color(ART7),cBlue=new T.Color(VEIN7);
const mixC=(a,b)=>(k,o)=>o.copy(cRed).lerp(cBlue,clamp(k,0,1));
/* hide the lobe-scale glows while the lobe is drawn round the corpuscle (the corpuscle has its own detailed vessels there) */
const LOBG7=[];{const U=W6.under,p0=U.pre,p1=U.post;U.pre=()=>{if(p0)p0();LOBG7.forEach(m=>{m.userData.v7=m.visible;m.visible=false;});};U.post=()=>{if(p1)p1();LOBG7.forEach(m=>{m.visible=!!m.userData.v7;});};}

/* capillaries of the second network, wound round the featured tubule (its first and its second coiled part); they leave the efferent
   arteriole and end in its venous end near the base of the pyramid. Red -> blue: the blood gives oxygen to the tubule cells. */
const PT7=(()=>{const c=FNE.curve,n=360,fr=c.computeFrenetFrames(n,false),A=GA(),caps=[];seed=7101;
  const near=(p,u0,u1)=>{let bu=u0,bd=1e9;for(let i=0;i<=160;i++){const u=u0+(u1-u0)*i/160,d=FEF.getPointAt(u).distanceToSquared(p);if(d<bd){bd=d;bu=u;}}return bu;};
  [[0.012,fu.t0-0.006,3],[fu.md+0.004,fu.d1-0.004,2]].forEach(([u0,u1,K],ri)=>{for(let k=0;k<K;k++){const ph=k*6.2832/K+ri*0.9,len=c.getLength()*(u1-u0),turns=Math.max(1.2,len/9),m=Math.max(24,Math.ceil(len*1.6)),H=[];
    for(let j=0;j<=m;j++){const u=u0+(u1-u0)*j/m,i=Math.round(u*n),th=ph+turns*6.2832*j/m,off=fRo(u)/K6+0.3,N=fr.normals[i],B=fr.binormals[i];H.push(c.getPointAt(u).addScaledVector(N,Math.cos(th)*off).addScaledVector(B,Math.sin(th)*off));}
    const us=near(H[0],0.004,0.06),ue=near(H[H.length-1],0.6,0.985),S=FEF.getPointAt(us),E=FEF.getPointAt(ue);
    const P=[S,S.clone().lerp(H[0],0.5).addScaledVector(FNE.vp,0.25),...H,H[H.length-1].clone().lerp(E,0.5),E];const cv=crv(P);
    ptube(A,cv,()=>0.085,(u,o)=>o.copy(lin(0xc42a2f)).lerp(lin(0x3c409c),sstep(0.3,0.85,u)),8,0.9,true,true);caps.push(cv);}});
  const mat=phys(0xffffff,{vertexColors:true,roughness:0.3,clearcoat:0.8,clippingPlanes:BXF.planes,clipIntersection:true});const m=new T.Mesh(gaGeo(A),mat);m.visible=false;LGi.add(m);return{m,caps};})();
/* glow: efferent arteriole -> capillaries round the tubule -> venous end (lobe; lifts with the nephron) */
const E7=(()=>{const items=[{c:FEF,r:u=>(0.135+0.22*Math.exp(-Math.pow((1-u)*FEF.getLength()/0.8,2)))*1.15+0.1,step:0.4,d0:0,rad:8,col:mixC(0,1)}];
  items[0].col=(u,o)=>o.copy(cRed).lerp(cBlue,sstep(0.2,0.7,u));PT7.caps.forEach(cv=>items.push({c:cv,r:()=>0.17,step:0.35,rad:6,col:(u,o)=>o.copy(cRed).lerp(cBlue,sstep(0.3,0.85,u))}));
  const max=f7chain(items),m=flowMat(0xffffff,26,40,{base:0.26,vc:true});m.uniforms.uF.value=14;const s=flowSet([m],max),g=new T.Mesh(flowTubeGeo(items),m);g.renderOrder=6;LGi.add(g);s.meshes=[g];s.reset();LOBG7.push(g);return s;})();
/* glow on the lobe's veins (arcuate -> interlobar, towards the sinus) */
const NV7=(()=>{const items=LVC.map(v=>({c:v.c,r:u=>(1.95-0.6*u)*1.08+0.14,step:1.6,d0:0,rad:10}));const max=f7chain(items),m=flowMat(VEIN7,26,-40,{base:0.26});m.uniforms.uF.value=14;
  const s=flowSet([m],max),g=new T.Mesh(flowTubeGeo(items),m);g.renderOrder=6;WN.scene.add(g);s.meshes=[g];s.reset();LOBG7.push(g);return s;})();
LOBG7.push(...N7.meshes,...N7f.meshes);
{const _u=WN.update,_r=WN.reset;WN.update=(dt)=>{_u(dt);E7.run(dt);NV7.run(dt);};WN.reset=()=>{_r();E7.reset();NV7.reset();PT7.m.visible=false;};}
/* glow on the capillary loops of the glomerulus (corpuscle world): blood runs from the afferent side round each loop to the efferent side */
const G7=(()=>{const items=loopC6.map(c=>({c,r:()=>4.7,step:3,rad:8,d0:0}));const max=Math.max(...items.map(o=>o.c.getLength()));
  const m=flowMat(0xff6a78,46,62,{base:0.05,front:true,fr:1});m.uniforms.uF.value=26;const s=flowSet([m],max),g=new T.Mesh(flowTubeGeo(items),m);g.renderOrder=6;KN6.add(g);s.meshes=[g];s.reset();return s;})();
{const _u=W6.update,_r=W6.reset;W6.update=(dt)=>{_u(dt);G7.run(dt);};W6.reset=()=>{_r();G7.reset();};}
/* veins of the cut kidney (painted vessels + the renal vein outside the hilum): blood runs towards the hilum */
const KV7=(()=>{const cv=new T.CatmullRomCurve3([V(-66,1,-14),V(-44,2,-9.5),V(-28,5,-5.4),V(-20,6.2,-3.2),V(-16.8,6.2,-3.4)],false,'centripetal');
  const rv={c:cv,r:()=>3.25,step:1,d0:0,rad:16},pieces=KVES.filter(v=>v.k==='v').map(v=>{const W=u=>((v.w0||v.w)+(v.w-(v.w0||v.w))*Math.min(1,u*2.2))*(v.tip?(1-0.55*u):1);
    return{c:new T.CatmullRomCurve3(v.pts,false,'centripetal'),w:u=>Math.max(0.26,0.7*W(u)),step:0.35,v};});
  const max=f7chain([rv].concat(pieces)),m3=flowMat(VEIN7,9,-13,{base:0.36}),mF=flowMat(VEIN7,9,-13,{base:0.42,fr:0});[m3,mF].forEach(m=>m.uniforms.uF.value=7);
  const s=flowSet([m3,mF],max),a=new T.Mesh(flowTubeGeo([rv]),m3),f=new T.Mesh(flowRibbonGeo(pieces,0.15),mF);a.renderOrder=f.renderOrder=6;WK.scene.add(a);WK.scene.add(f);s.meshes=[a,f];s.reset();s.pieces=pieces;return s;})();
{const _u=WK.update,_r=WK.reset;WK.update=(dt)=>{_u(dt);KV7.run(dt);};WK.reset=()=>{_r();KV7.reset();};}
/* veins of the body: renal veins -> posterior (inferior) vena cava -> heart; the same glow on the lifted kidney's renal vein */
const BV7=(()=>{const rv=[1,-1].map(s=>({c:new T.CatmullRomCurve3(VS['renV'+s],false,'centripetal'),r:()=>0.0051,step:0.002,rad:10,d0:0}));
  const ic=new T.CatmullRomCurve3(VS.ivc,false,'centripetal'),Li=ic.getLength(),J=VS.renV1[2];let uj=0,bd=1e9;for(let i=0;i<=400;i++){const d=ic.getPointAt(i/400).distanceTo(J);if(d<bd){bd=d;uj=i/400;}}
  const iv={c:ic,r:()=>0.0119,step:0.004,rad:12,d0:rv[0].c.getLength()-uj*Li},lk={c:new T.CatmullRomCurve3(VS.renV1.slice(0,2)),r:()=>0.0051,step:0.002,rad:10,d0:0};
  const max=Math.max(rv[0].c.getLength(),iv.d0+Li),mB=flowMat(VEIN7,0.055,0.11,{base:0.32}),mL=flowMat(VEIN7,0.055,0.11,{base:0.32});
  const s=flowSet([mB,mL],max),mb=new T.Mesh(flowTubeGeo([...rv,iv]),mB),ml=new T.Mesh(flowTubeGeo([lk]),mL);mb.renderOrder=ml.renderOrder=6;WB.scene.add(mb);EX.kid.inner.add(ml);s.meshes=[mb,ml];s.ml=ml;s.reset();return s;})();
const U7={v:0,acc:0};
{const _u=WB.update,_r=WB.reset;WB.update=(dt,t)=>{_u(dt,t);BV7.run(dt);if(U7.v>0){U7.acc+=U7.v*dt;while(U7.acc>=1){U7.acc--;const s=rand()<0.5?1:-1;PF.add([legR(R['rv'+s])],0xff8a10,null,0.8);}}};
  WB.reset=()=>{_r();BV7.reset();BV7.ml.visible=false;U7.v=0;U7.acc=0;quizHide();n7Hide();};}
/* numbers board for this module (same panel as Module 6, no bars) */
const N7S=[['1–2 litres','of blood flow through the two kidneys every minute'],['about 5 litres','of blood in an adult’s body'],['350–400 times','all the blood passes through the kidneys in a day']];
function n7Hide(){if(numsEl){numsEl.hidden=true;numsEl.querySelector('.rows').textContent='';}};
function n7To(list){if(!numsEl)return;numsEl.hidden=false;{const h=numsEl.querySelector('.sh');if(h)h.textContent='Blood through the kidneys';}const R_=numsEl.querySelector('.rows');list.forEach(i=>{if(R_.querySelector('[data-j="'+i+'"]'))return;const d=document.createElement('div');d.className='nr';d.dataset.j=i;
  d.innerHTML='<b>'+N7S[i][0]+'</b><small>'+N7S[i][1]+'</small>';R_.appendChild(d);void d.offsetWidth;d.classList.add('on');});};

/* anchors and cameras */
const CA7=c=>CA6(c),KNP=p=>()=>KN6.localToWorld(p.clone());
const CCG=CA7([AC6.glo.clone().addScaledVector(N6,340).addScaledVector(VP6,40).addScaledVector(M6,30),AC6.glo.clone()]);
const CCP=CA7([N6.clone().multiplyScalar(560).addScaledVector(VP6,95).addScaledVector(M6,70),VP6.clone().multiplyScalar(70).addScaledVector(M6,20)]);
const AG7={loop:KNP(loopC6[Math.min(3,loopC6.length-1)].getPointAt(0.5)),loop2:KNP(loopC6[Math.min(11,loopC6.length-1)].getPointAt(0.45))};
const LP7={eff:FEF.getPointAt(0.05),cap:(()=>{const pc=FNE.curve.getPointAt(fu.t0*0.5);let best=null,bd=-1;PT7.caps.slice(0,3).forEach(c=>{for(let i=6;i<=14;i++){const q=c.getPointAt(i/20),d=q.distanceTo(pc);if(d>bd){bd=d;best=q;}}});return best;})(),cap2:PT7.caps[3]?PT7.caps[3].getPointAt(0.5):PT7.caps[1].getPointAt(0.5),vr:cAtY(FEF,-60,0.08,0.45),vr2:cAtY(FEF,-60,0.55,0.95),ven:FEF.getPointAt(0.975),
  pct:FNE.curve.getPointAt(fu.t0*0.5),dct:FNE.curve.getPointAt((fu.md+fu.d1)/2),vb:LVC.find(v=>v.z0===-5&&v.sd>0).c.getPointAt(0.93),vbL:LVC.find(v=>v.z0===-5&&v.sd<0).c.getPointAt(0.85),vcL:LVC.find(v=>v.z0===-5&&v.sd<0).c.getPointAt(0.3)};
const NCAP7=LC([[FNE.C.x+16,FNE.C.y+5,58],[FNE.C.x+1,FNE.C.y-3,-5]]),NVR7=LC([[LP7.vr.x+10,LP7.vr.y+6,70],[LP7.vr.x,LP7.vr.y,LP7.vr.z]]);
const NVEN7=[[LP7.ven.x+14,LP7.ven.y+10,66],[LP7.ven.x,LP7.ven.y+2,LP7.ven.z]],KHIL7=[[-12,14,78],[-24,6,0]];
const AKV7={rv:V(-36,4.2,-8),ilob:(()=>{const p=KV7.pieces.find(q=>!q.v.tip&&q.v.w>0.95&&q.v.w<1.05&&q.v.pts[0].x>8&&q.v.pts[0].y>-10&&q.v.pts[0].y<1);return p?p.c.getPointAt(0.5).setZ(0.3):V(14,-8,0.3);})(),
  hil:V(-17.4,6.2,0.3)};
const AB7v={rv:[VS.renV1[1].clone(),VS['renV-1'][1].clone()],ivc:VS.ivc[0].clone().lerp(VS.ivc[1],0.6),heart:VS.ivc[3].clone(),lkV:exP('kid',...VS.renV1[0].clone().lerp(VS.renV1[1],0.4).toArray()),
  lkU:exP('kid',...ureter[0].points[3].toArray())};
const BODYV7=[[0.11,1.16,0.86],[0.0,1.13,-0.04]],BODYW7=[[0.05,1.2,1.6],[0.0,1.12,0]];
const vesCtx=o=>Object.assign({mus:0.06,ves:1,uri:0.75,gut:0.04,liver:0.06,lung:0.05,heart:0.35,dia:0.04,abd:0.05,brain:0.05,head:0.05},o||{});
const VENL=(t,a,dx,dy)=>label(t,a,dx,dy,'c-vein');
const lobeA=(at,beats,en)=>({name:'One lobe',world:'lobe',at,reg:K2L,cam:NCAM,enter(){LBN({gt:0,dt:0.75});segOn();if(en)en();},beats});
const inside7=(at,beats,en)=>wrapE(insideShot(at,beats),()=>{if(en)en();});


/* =========================================================
   MODULE 8 (part 1): URINE FORMATION — the three steps, why the pressure in the glomerulus is so high, what passes
   the filter and what stays behind, and the Malpighian capsule with the glomerular filtrate (book p124; text in own words).
   Every "inside the nephron" view starts from the lifted nephron (NEPHRON FOCUS RULE).
   ========================================================= */
const KP8=0xb6ff3a,DRUG8=0xff6ad5,PROT8=0xe8dcb8;
/* ---- boards (the numbers panel, top-left) with any heading and rows [big, small, bar %, class] ---- */
function boardTo(title,rows,list){if(!numsEl)return;numsEl.hidden=false;const h=numsEl.querySelector('.sh');if(h)h.textContent=title;const R_=numsEl.querySelector('.rows');
  if(R_.dataset.t!==title){R_.textContent='';R_.dataset.t=title;}
  list.forEach(i=>{if(R_.querySelector('[data-j="'+i+'"]'))return;const r=rows[i],d=document.createElement('div');d.className='nr'+(r[3]?' '+r[3]:'');d.dataset.j=i;
    d.innerHTML='<b>'+r[0]+'</b><small>'+r[1]+'</small>'+(r[2]!=null?'<i class="bar"><s style="width:'+r[2]+'%"></s></i>':'');
    let at=null;R_.querySelectorAll('.nr').forEach(e=>{if(!at&&+e.dataset.j>i)at=e;});R_.insertBefore(d,at);void d.offsetWidth;d.classList.add('on');});};
const B8S=[['I','Ultrafiltration – in the glomerulus'],['II','Reabsorption – along the tubule'],['III','Tubular secretion – mainly in the DCT'],['Urine','what is left, into the collecting duct',null,'ur']];
const B8P=[['≈ 55 mm Hg','blood pressure in the glomerulus',100,'pr'],['≈ 30 mm Hg','at the start of most other capillaries',55,'pr2']];
const B8F=[['Water','most of the filtrate'],['Urea','the main nitrogenous waste'],['Salts','sodium, chloride, potassium …'],['Glucose','useful: taken back later'],['Amino acids','useful: taken back later'],['No cells, no proteins','they stay in the blood',null,'no']];
const board8=l=>boardTo('Urine is made in three steps',B8S,l),bar8p=l=>boardTo('Pressure in the capillaries',B8P,l),fil8=l=>boardTo('Glomerular filtrate holds',B8F,l);
/* sort board: what passes the filter / what stays in the blood */
const SORT8=[['Water','passes','most of the filtrate'],['Urea','passes','the main waste'],['Glucose','passes','useful sugar'],['Amino acids','passes','useful, from proteins of food'],['Salts','passes','Na⁺, Cl⁻, K⁺ …'],
  ['Proteins','stays','e.g. albumin: too big'],['Blood cells','stays','red, white cells and platelets']];
function sort8(n){if(!sortEl)return;sortEl.classList.add('m8');const sh=sortEl.querySelector('.sh');if(sh)sh.textContent='Through the filter?';
  const a=sortEl.querySelector('.col.sec'),b=sortEl.querySelector('.col.exc');if(a){a.querySelector('b').textContent='✓ Passes';a.querySelector('small').textContent='into Bowman’s capsule';}
  if(b){b.querySelector('b').textContent='✗ Stays';b.querySelector('small').textContent='in the blood';}
  SORTI.splice(0,SORTI.length,...SORT8.map(r=>[r[0],r[1]==='passes'?'sec':'exc',r[2]]));if(n>0)sortTo(n);else sortShow();};

/* ---- lobe (lifted nephron): reabsorption = small particles from the tubule out to the capillaries round it;
   secretion = particles from the capillaries round the DCT into it. One instanced mesh, lifted with the nephron. ---- */
const R8=(()=>{const N=120,m=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshBasicMaterial({color:0xffffff}),N);m.frustumCulled=false;m.renderOrder=7;
  m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3).fill(1),3);LGi.add(m);LOBG7.push(m);
  const capS=[];PT7.caps.forEach((c,ci)=>{for(let i=0;i<=140;i++)capS.push({p:c.getPointAt(i/140),c,u:i/140,ci});});
  const vrS=[];for(let i=0;i<=260;i++){const u=0.03+0.94*i/260;vrS.push({p:FEF.getPointAt(u),c:FEF,u});}
  const nearS=(p,S)=>{let b=null,bd=1e9;for(const s of S){const d=s.p.distanceToSquared(p);if(d<bd){bd=d;b=s;}}return b;};
  const pairs={pct:[],loop:[],dct:[]};
  const add=(k,u0,u1,S,lim)=>{for(let i=0;i<=90;i++){const u=u0+(u1-u0)*i/90,p=FNE.curve.getPointAt(u),s=nearS(p,S);if(s&&s.p.distanceTo(p)<lim)pairs[k].push({u,p,s});}};
  add('pct',0.015,fu.t0*0.97,capS.filter(s=>s.ci<3),1.6);add('loop',fu.t0+0.03,fu.md-0.03,vrS,4.5);add('dct',fu.md+0.02,fu.d1-0.02,capS.filter(s=>s.ci>=3),1.6);
  const P=[];for(let i=0;i<N;i++)P.push({on:false,t:0,d:1,k:'',sec:false,a:V(),b:V(),c:null,cu:0,tu:0,w:V()});
  const COL={w:lin(0x4fb6ff),g:lin(0x47e07a),na:lin(0xab5cf2),aa:lin(0x5ad1c0),k:lin(KP8),dr:lin(DRUG8)};
  const pick=L=>L[Math.floor(rand()*L.length)];
  const s={ra:0,se:0,acc:0,acc2:0,m,pairs,cur:{re:null,se:null},
    spawn(sec){const i=P.findIndex(p=>!p.on);if(i<0)return;const q=P[i];let pr,kk;
      if(sec){if(!pairs.dct.length)return;pr=pick(pairs.dct);kk=rand()<0.6?'k':'dr';}
      else{const r=rand(),k=r<0.62?'pct':r<0.8?'loop':'dct',L=pairs[k].length?pairs[k]:pairs.pct;if(!L.length)return;pr=pick(L);const r2=rand();
        kk=k==='loop'?(r2<0.7?'w':'na'):k==='dct'?(r2<0.55?'na':'w'):(r2<0.35?'w':r2<0.62?'g':r2<0.82?'na':'aa');}
      Object.assign(q,{on:true,t:0,d:rr(2.4,3.4),k:kk,sec,cu:pr.s.u,c:pr.s.c,tu:pr.u});q.a.copy(pr.p).add(V(rr(-0.05,0.05),rr(-0.05,0.05),rr(-0.05,0.05)));q.b.copy(pr.s.p);
      m.setColorAt(i,COL[kk]);m.instanceColor.needsUpdate=true;},
    run(dt){if(s.ra>0){s.acc+=s.ra*dt;while(s.acc>=1){s.acc-=1;s.spawn(false);}}if(s.se>0){s.acc2+=s.se*dt;while(s.acc2>=1){s.acc2-=1;s.spawn(true);}}
      P.forEach((q,i)=>{if(q.on){q.t+=dt;if(q.t>=q.d)q.on=false;}let sc=1e-5;
        if(q.on){const u=q.t/q.d;
          if(!q.sec){if(u<0.55)tmp.copy(q.a).lerp(q.b,sstep(0,0.55,u));else q.c.getPointAt(Math.min(1,q.cu+(u-0.55)*0.12),tmp);}
          else{if(u<0.5)q.c.getPointAt(Math.max(0,q.cu-(0.5-u)*0.06),tmp);else if(u<0.85)tmp.copy(q.b).lerp(q.a,sstep(0.5,0.85,u));else FNE.curve.getPointAt(Math.min(1,q.tu+(u-0.85)*0.15),tmp);}
          q.w.copy(tmp);sc=0.085*Math.min(1,q.t/0.25,(q.d-q.t)/0.3);}
        dum.position.copy(tmp);dum.quaternion.identity();dum.scale.setScalar(Math.max(1e-5,sc));dum.updateMatrix();m.setMatrixAt(i,dum.matrix);});m.instanceMatrix.needsUpdate=true;},
    /* label anchor: stays on one particle while it travels, then hands over to a young one of the same kind */
    anc(kind,avoid){const o=V();return()=>{const sec=kind==='se';let c=s.cur[kind];if(!c||!c.on||c.t/c.d>0.9){c=null;let bt=1e9;for(const q of P)if(q.on&&q.sec===sec&&q.t/q.d<0.45&&q.t<bt&&!(avoid&&q.w.distanceTo(avoid)<2)){bt=q.t;c=q;}s.cur[kind]=c;}
      if(!c)return undefined;LGi.updateMatrixWorld();return LGi.localToWorld(o.copy(c.w));};},
    reset(){s.ra=s.se=0;s.acc=s.acc2=0;s.cur.re=s.cur.se=null;P.forEach(q=>{q.on=false;});s.run(0);}};
  return s;})();
{const _u=WN.update,_r=WN.reset;WN.update=(dt)=>{_u(dt);R8.run(dt);};WN.reset=()=>{_r();R8.reset();};}
/* a point on the collecting duct of the featured tubule, a bit below the place where the tubule opens into it */
const CDP8=(()=>{let u0=0,bd=1e9;for(let i=0;i<=300;i++){const d=FDUCT.c.getPointAt(i/300).distanceTo(FNE.J);if(d<bd){bd=d;u0=i/300;}}return FDUCT.c.getPointAt(Math.min(1,u0+0.1));})();
const CDC8=lcam(CDP8,64,10,6);

/* ---- corpuscle: pressure arrows round the knot (pointing outwards, pulsing) ---- */
const PA8=(()=>{const g=new T.ConeGeometry(3,11,12);g.translate(0,5.5,0);
  const mt=new T.MeshBasicMaterial({color:0xe62fc0,transparent:true,opacity:0.95,depthWrite:false}),B=[];const ga=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<240&&B.length<34;i++){const y=1-2*(i+0.5)/240,r=Math.sqrt(1-y*y),a=i*ga,n=V(Math.cos(a)*r,y,Math.sin(a)*r);if(n.y>0.5||i%5)continue;
    const p=G06.clone().addScaledVector(n,envR(n)+4);B.push({p:wl(p),d:wl(n.clone()).normalize(),ph:(i*0.37)%1});}
  const m=new T.InstancedMesh(g,mt,B.length);m.frustumCulled=false;m.renderOrder=5;m.visible=false;W6.scene.add(m);
  let bi=0,bs=-1e9;B.forEach((b,i)=>{const s=b.d.dot(N6)+0.8*b.d.dot(M6)-0.3*Math.abs(b.d.dot(VP6));if(s>bs){bs=s;bi=i;}});
  const s={o:0,ot:0,t:0,anc:B[bi].p.clone().addScaledVector(B[bi].d,10),
    run(dt){s.t+=dt;s.o+=(s.ot-s.o)*Math.min(1,dt*2.5);m.visible=s.o>0.01;if(!m.visible)return;
      B.forEach((b,i)=>{const f=(s.t*0.55+b.ph)%1;dum.position.copy(b.p).addScaledVector(b.d,f*12);dum.quaternion.setFromUnitVectors(YAX,b.d);dum.scale.setScalar(Math.max(1e-5,s.o*Math.sin(f*Math.PI)));dum.updateMatrix();m.setMatrixAt(i,dum.matrix);});
      m.instanceMatrix.needsUpdate=true;},
    reset(){s.o=s.ot=0;s.t=0;m.visible=false;}};return s;})();
/* ---- corpuscle: the glomerular filtrate runs from the space of the capsule down its funnel into the tubule (moving yellow glow) ---- */
const FA8=(()=>{const P=[V(0,-82,0),V(0,-100,0),V(0,-117,0),V(0,-131,0)].map(wl);for(let i=1;i<=26;i++)P.push(C6c.getPointAt(FIL6.uE*0.75*i/26));
  const c=crv(P),items=[{c,r:()=>6,step:2.5,rad:12,d0:0}],max=f7chain(items),mt=flowMat(0xf4d43a,40,46,{base:0.28});mt.uniforms.uF.value=20;
  const s=flowSet([mt],max),g=new T.Mesh(flowTubeGeo(items),mt);g.renderOrder=6;W6.scene.add(g);s.meshes=[g];s.reset();s.anc=c.getPointAt(0.16);s.c=c;return s;})();
{const _u=W6.update,_r=W6.reset;W6.update=(dt)=>{_u(dt);PA8.run(dt);FA8.run(dt);};W6.reset=()=>{_r();PA8.reset();FA8.reset();};}
/* anchors/cams in the corpuscle for this module */
const FIA8=AC6.space.clone();/* filtrate label: in the space of the capsule, in the cut plane */
FA8.fun=FA8.c.getPointAt(0.05);const CCN8=(()=>{const T=FA8.fun.clone().add(FA8.anc).add(AC6.pct1).multiplyScalar(1/3);return CA6([T.clone().addScaledVector(N6,470).addScaledVector(VP6,40).addScaledVector(M6,40),T]);})();
const CCS8=CA6([N6.clone().multiplyScalar(470).addScaledVector(VP6,20).addScaledVector(M6,25),VP6.clone().multiplyScalar(10)]);/* whole capsule, a little closer than CC1 */
const CCE8=CA6([AC6.eff.clone().addScaledVector(N6,300).addScaledVector(VP6,20).addScaledVector(M6,-20),AC6.eff.clone().addScaledVector(M6,-30).addScaledVector(VP6,-20)]);

;

/* =========================================================
   MODULE 8: WORLD filt = the wall of one glomerular capillary loop, where blood is filtered (1 unit = 10 nm, true size;
   molecules are drawn much bigger, "not to scale").
   Built flat (x along the capillary, y = height above the inner face of the basement membrane, z = distance round the capillary,
   z = 0 is the cut) and then bent round the capillary axis (radius 5.25 µm, the corpuscle's capillary x 125), so the front half of
   the capillary is cut away and its back half is a trough we look into. The corpuscle -> filt zoom is registered on the top edge
   (silhouette) of one capillary loop: the edge of the tube becomes the cut wall.
   Layers (real sizes): fenestrated endothelium ~70 nm with pores ~80 nm wide; basement membrane ~320 nm, a fine fibre meshwork;
   podocyte foot processes ~240 nm high and ~250 nm wide with filtration slits ~50 nm, each closed by a zipper-like slit diaphragm.
   ========================================================= */
const WF=world('filt',{unit:1e-8,near:1,far:8e4,dyn:true});addLights(WF.scene,1.05);
const FR=525,FXL=1100,FPI=29,ZCUT=new T.Plane(V(0,0,-1),0);
const fB=(x,y,z,o)=>{const t=z/FR,r=FR+y;return(o||V()).set(x,-FR+r*Math.cos(t),r*Math.sin(t));};
function fBend(A){for(let i=0;i<A.p.length;i+=3){const y=A.p[i+1],z=A.p[i+2],t=z/FR,c=Math.cos(t),s=Math.sin(t),r=FR+y;A.p[i+1]=-FR+r*c;A.p[i+2]=r*s;
  const ny=A.n[i+1],nz=A.n[i+2];A.n[i+1]=ny*c-nz*s;A.n[i+2]=ny*s+nz*c;}return A;}
function geoOf(A,uv){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(A.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.n,3));
  if(A.c&&A.c.length)g.setAttribute('color',new T.Float32BufferAttribute(A.c,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(A.i);return g;}
/* a surface at height y over x,z, bent round the capillary */
function fGrid(x0,x1,nx,z0,z1,nz,y,uvf){const A={p:[],n:[],i:[]},uv=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz;A.p.push(x,y,z);A.n.push(0,1,0);const q=uvf(x,z);uv.push(q[0],q[1]);}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;A.i.push(a,b,c,b,d,c);}fBend(A);return geoOf(A,uv);}
function cvTex(w,h,draw,srgb){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.encoding=T.sRGBEncoding;return t;}
const lcg=s=>{let r=s;return()=>(r=(r*9301+49297)%233280)/233280;};
/* ptube in big units: built 1/s smaller (so the ring spacing of ptube suits it) and scaled back up */
function ptubeS(A,pts,Rf,Cf,rad,step,s){const B=GA();ptube(B,crv(pts.map(p=>p.clone().multiplyScalar(1/s))),u=>Rf(u)/s,Cf,rad,step/s,true,true);const b0=A.p.length/3;
  for(let i=0;i<B.p.length;i++){A.p.push(B.p[i]*s);A.n.push(B.n[i]);A.c.push(B.c[i]);}for(let i=0;i<B.i.length;i++)A.i.push(B.i[i]+b0);};
/* ---- fenestrated endothelium: the inner lining of the capillary, full of round pores (hex pattern, 160 nm apart) ---- */
const hexT=cvTex(64,111,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#000';[[0,0],[64,0],[0,111],[64,111],[32,55.5]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,16.4,0,7);g.fill();});});
const endoM=phys(0xb9655d,{alphaMap:hexT,alphaTest:0.5,side:T.DoubleSide,roughness:0.55,clearcoat:0.25,envMapIntensity:0.6});
WF.scene.add(new T.Mesh(fGrid(-FXL,FXL,220,0,-FR*Math.PI,150,-7,(x,z)=>[x/16,-z/27.713]),endoM));
const FHO=[];for(let j=0;j<=43;j++){const z=-13.8564*j;for(let x=-576+(j%2?8:0);x<=576;x+=16)FHO.push([x,z]);}
const rimI=new T.InstancedMesh(new T.CylinderGeometry(4,4,7,14,1,true),phys(0xa8564f,{side:T.DoubleSide,roughness:0.55,clearcoat:0.25,envMapIntensity:0.6,clippingPlanes:[ZCUT]}),FHO.length);
FHO.forEach(([x,z],i)=>{fB(x,-3.5,z,dum.position);dum.quaternion.setFromAxisAngle(XAX,z/FR);dum.scale.set(1,1,1);dum.updateMatrix();rimI.setMatrixAt(i,dum.matrix);});WF.scene.add(rimI);
{const fb=flatBuilder();for(let x=-FXL;x<FXL;x+=16)fb.quad([x+4,-7],[x+12,-7],[x+12,0],[x+4,0],0.02,0x9a4f49,1);WF.scene.add(new T.Mesh(fb.geo(),std(0xffffff,{vertexColors:true,roughness:0.6})));}
/* ---- basement membrane: inner and outer faces (bent), and at the cut a fibre meshwork in depth (molecules can be seen inside it) ---- */
const gbmT=cvTex(256,256,(g,w,h)=>{g.fillStyle='#4c586b';g.fillRect(0,0,w,h);const R=lcg(811);g.lineCap='round';
  for(let k=0;k<1500;k++){let x=R()*w,y=R()*h,a=R()*6.28;g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++){a+=R()*1.2-0.6;x+=Math.cos(a)*7;y+=Math.sin(a)*7;g.lineTo(x,y);}
    const v=88+R()*70|0;g.strokeStyle='rgba('+(v-8)+','+(v+4)+','+(v+24)+',0.7)';g.lineWidth=1+R()*1.4;g.stroke();}},true);
const gbmM=phys(0xffffff,{map:gbmT,side:T.DoubleSide,roughness:0.8,clearcoat:0.1,envMapIntensity:0.6});
WF.scene.add(new T.Mesh(fGrid(-FXL,FXL,220,0,-FR*Math.PI,150,0,(x,z)=>[x/70,z/70]),gbmM));
WF.scene.add(new T.Mesh(fGrid(-FXL,FXL,220,0,-FR*0.9,70,32,(x,z)=>[x/70,z/70]),gbmM));
const fibT=[1907,2203].map(sd=>cvTex(1024,128,(g,w,h)=>{const R=lcg(sd);g.clearRect(0,0,w,h);g.lineCap='round';
  for(let k=0;k<1250;k++){const yy=R()*32,dn=yy<5||yy>27?0.4:1;if(R()>dn)continue;let x=R()*w,y=(32-yy)*4,a=R()*6.28;g.beginPath();g.moveTo(x,y);
    for(let j=0;j<4;j++){a+=R()*1.4-0.7;x+=Math.cos(a)*5;y+=Math.sin(a)*5;g.lineTo(x,y);}const v=100+R()*45|0;g.strokeStyle='rgb('+(v-14)+','+v+','+(v+22)+')';g.lineWidth=1.7+R()*1.6;g.stroke();}},true));
{const bk=new T.Mesh(new T.PlaneGeometry(2*FXL,32),std(0x283244,{roughness:0.9,emissive:lin(0x0a0f16),emissiveIntensity:1}));bk.position.set(0,16,-9.5);WF.scene.add(bk);
  [0,-2.7,-5.3,-7.8].forEach((z,k)=>{const g=new T.PlaneGeometry(2*FXL,32),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*2*FXL/250+k*0.37);
    const mt=std(0xffffff,{map:fibT[k%2],alphaTest:0.45,side:T.DoubleSide,roughness:0.7,emissive:lin(0x141a22),emissiveIntensity:0.6});mt.color.setScalar(1-k*0.15);const m=new T.Mesh(g,mt);m.position.set(0,16,z);WF.scene.add(m);});}
/* ---- podocytes: foot processes (ridges running round the capillary, two cells interlocking), slit diaphragms, primary processes, cell bodies ---- */
const podA=GA();seed=8131;
const FOOT=(()=>{const h=[[12,32],[10.6,33.6],[10.5,35],[11.8,38],[12.2,44],[11.5,50],[9,53.9],[5,55.9],[0,56.5]],P=h.slice();for(let k=h.length-2;k>=0;k--)P.push([-h[k][0],h[k][1]]);return P;})();
function extrudeZ(A,prof,x0,L,colS,colC){const n=prof.length,nr=[];/* smooth outward normals of the closed outline */
  for(let k=0;k<n;k++){const a=prof[(k-1+n)%n],b=prof[k],c=prof[(k+1)%n];let x1=b[1]-a[1],y1=-(b[0]-a[0]),x2=c[1]-b[1],y2=-(c[0]-b[0]);const l1=Math.hypot(x1,y1)||1,l2=Math.hypot(x2,y2)||1;let nx=x1/l1+x2/l2,ny=y1/l1+y2/l2;const l=Math.hypot(nx,ny)||1;nr.push([nx/l,ny/l]);}
  const S=Math.max(2,Math.ceil(L/12)),base=A.p.length/3,cs=lin(colS),cc=lin(colC);
  for(let j=0;j<=S;j++){const z=-L*j/S;for(let k=0;k<n;k++){A.p.push(x0+prof[k][0],prof[k][1],z);A.n.push(nr[k][0],nr[k][1],0);A.c.push(cs.r,cs.g,cs.b);}}
  for(let j=0;j<S;j++)for(let k=0;k<n;k++){const a=base+j*n+k,b=base+j*n+(k+1)%n,c=a+n,d=b+n;A.i.push(a,c,b,b,c,d);}
  const tri=T.ShapeUtils.triangulateShape(prof.map(q=>new T.Vector2(q[0],q[1])),[]);
  [[0,1,cc],[-L,-1,cs]].forEach(([z,s,col])=>{const b0=A.p.length/3;prof.forEach(q=>{A.p.push(x0+q[0],q[1],z);A.n.push(0,0,s);A.c.push(col.r,col.g,col.b);});tri.forEach(t=>A.i.push(b0+t[0],b0+t[1],b0+t[2]));});};
const FTL=[];for(let i=-38;i<38;i++){const a=(i&1)===0,L=a?rr(168,196):rr(300,330);FTL.push({x:FPI*i+FPI/2,a,L});extrudeZ(podA,FOOT,FPI*i+FPI/2,L,a?0xcf957d:0xc48a73,a?0xb4735f:0xaa6a57);}
/* primary processes running along the capillary on top of the feet, short stalks into their own feet, and two cell bodies above */
const PZ=[-142,-282],cP=(u,o)=>o.copy(lin(0xc9907a));
PZ.forEach((z,k)=>{ptubeS(podA,[V(-FXL,82,z),V(0,82+(k?3:-2),z),V(FXL,82,z)],()=>19,cP,18,10,50);
  FTL.forEach(f=>{if(f.a===(k===0))ptubeS(podA,[V(f.x,46,z),V(f.x,58,z),V(f.x,70,z)],()=>7.5,cP,10,4,10);});});
const PBODY=[{x:-230,y:330,z:-340,r:150,z0:PZ[0]},{x:390,y:300,z:-520,r:135,z0:PZ[1]}];
PBODY.forEach((b,k)=>{const g=new T.SphereGeometry(1,40,28),p=g.attributes.position,nm=g.attributes.normal,ix=g.index.array,v=V(),b0=podA.p.length/3,col=lin(0xc58b75);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const s=1+0.08*Math.sin(v.x*4.1+k)*Math.sin(v.y*3.3)+0.05*Math.sin(v.z*7.7+v.x*2.9);podA.p.push(b.x+v.x*b.r*s,b.y+v.y*b.r*s*0.92,b.z+v.z*b.r*s);podA.n.push(nm.getX(i),nm.getY(i),nm.getZ(i));podA.c.push(col.r,col.g,col.b);}
  for(let i=0;i<ix.length;i++)podA.i.push(b0+ix[i]);
  ptubeS(podA,[V(b.x,82,b.z0),V(b.x+10,150,(b.z0+b.z)/2),V(b.x,b.y-b.r*0.5,b.z)],u=>30+34*u*u,cP,20,8,20);});
fBend(podA);const footM=phys(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:0.5,clearcoat:0.3,clearcoatRoughness:0.4,envMapIntensity:0.55});
WF.scene.add(new T.Mesh(gaGeo(podA),footM));
/* slit diaphragms: thin zipper-like sheets across the slits, at the narrow waist of the feet */
const zipT=cvTex(32,32,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(16,0);g.lineTo(16,32);g.stroke();g.lineWidth=2;
  g.beginPath();g.moveTo(0,4);g.lineTo(16,12);g.lineTo(32,4);g.moveTo(0,20);g.lineTo(16,28);g.lineTo(32,20);g.stroke();});
{const A={p:[],n:[],i:[]},uv=[];for(let i=0;i<FTL.length-1;i++){const xs=(FTL[i].x+FTL[i+1].x)/2,L=Math.min(FTL[i].L,FTL[i+1].L)-2,S=Math.ceil(L/10),b0=A.p.length/3;
    for(let j=0;j<=S;j++){const z=-L*j/S;[-4.6,4.6].forEach((dx,s)=>{A.p.push(xs+dx,34.3,z);A.n.push(0,1,0);uv.push(s,-z/3);});if(j){const a=b0+(j-1)*2;A.i.push(a,a+1,a+2,a+1,a+3,a+2);}}}
  fBend(A);WF.scene.add(new T.Mesh(geoOf(A,uv),std(0xbfe4f5,{alphaMap:zipT,alphaTest:0.5,side:T.DoubleSide,roughness:0.4,emissive:lin(0x5fc8ff),emissiveIntensity:0.2})));}
/* ---- neighbouring capillary loops of the glomerulus, in the distance (covered by podocytes) ---- */
{const A=GA(),cN=(u,o)=>o.copy(lin(0x6a4842));[[V(-3200,-760,-1600),V(3200,-560,-1700)],[V(-2600,-2600,-2700),V(1800,1200,-3300)],[V(-3000,700,-3600),V(3000,1300,-3200)]].forEach(([a,b])=>ptubeS(A,[a,a.clone().lerp(b,0.5).add(V(0,120,0)),b],()=>560,cN,40,70,100));
  WF.scene.add(new T.Mesh(gaGeo(A),phys(0xffffff,{vertexColors:true,roughness:0.8,clearcoat:0.15,envMapIntensity:0.5})));}
/* ---- blood in the lumen: red cells (bent like parachutes, single file), a platelet, a white cell; all cut at the plane z = 0 ---- */
const FCL=(()=>{const g=new T.Group();WF.scene.add(g);
  const rbG=(()=>{const q=rbcMk(18,40),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,p.getY(i)+0.42*(x*x+z*z));}q.computeVertexNormals();return q;})();
  const rbM=phys(0xb3202a,{roughness:0.35,clearcoat:0.6,side:T.DoubleSide,clippingPlanes:[ZCUT],emissive:lin(0x300404),emissiveIntensity:0.4});
  const rbIn=new T.MeshBasicMaterial({color:lin(0x6e0d14),side:T.BackSide,clippingPlanes:[ZCUT]});rbM.side=T.FrontSide;
  const R=[0,1].map(()=>{const m=new T.Mesh(rbG,rbM);m.add(new T.Mesh(rbG,rbIn));m.scale.setScalar(318);m.quaternion.setFromUnitVectors(YAX,V(-1,0.06,0.42).normalize());g.add(m);return m;});
  const plG=new T.SphereGeometry(1,28,18),pp=plG.attributes.position,v=V();for(let i=0;i<pp.count;i++){v.fromBufferAttribute(pp,i);const k=1+0.07*Math.sin(v.x*9)*Math.sin(v.z*8+1);pp.setXYZ(i,v.x*k,v.y*k,v.z*k);}plG.computeVertexNormals();
  const plt=new T.Mesh(plG,phys(0xa98ab4,{roughness:0.5,clearcoat:0.4,side:T.DoubleSide,clippingPlanes:[ZCUT],bumpMap:tFine,bumpScale:0.6}));plt.scale.set(118,30,84);plt.rotation.set(0.5,0.3,0.25);g.add(plt);
  const wG=new T.SphereGeometry(1,64,44),wp=wG.attributes.position;for(let i=0;i<wp.count;i++){v.fromBufferAttribute(wp,i);const k=1+0.035*Math.sin(v.x*23+v.y*7)*Math.sin(v.y*19-v.z*11)+0.02*Math.sin(v.z*31+v.x*13);wp.setXYZ(i,v.x*k,v.y*k,v.z*k);}wG.computeVertexNormals();
  const WR=440,WC=V(-760,-500,-60),wbc=new T.Mesh(wG,phys(0xb7a6cc,{roughness:0.6,clearcoat:0.3,side:T.DoubleSide,clippingPlanes:[ZCUT],bumpMap:tFine,bumpScale:1.2}));wbc.scale.setScalar(WR);wbc.position.copy(WC);g.add(wbc);
  const wT=cvTex(512,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#e3d7ef';c.beginPath();c.arc(256,256,254,0,7);c.fill();const R=lcg(4441);for(let k=0;k<900;k++){const a=R()*6.28,r=Math.sqrt(R())*240;c.fillStyle='rgba(190,120,200,'+(0.25+R()*0.4)+')';c.beginPath();c.arc(256+Math.cos(a)*r,256+Math.sin(a)*r,1.2+R()*1.8,0,7);c.fill();}
    [[200,215,62,44,0.4],[292,196,58,42,-0.5],[300,300,64,46,0.3],[215,312,52,40,-0.2]].forEach(([x,y,a,b,r])=>{const gr=c.createRadialGradient(x,y,4,x,y,a);gr.addColorStop(0,'#7b4fae');gr.addColorStop(1,'#4f2c7c');c.fillStyle=gr;c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill();});
    c.strokeStyle='#4f2c7c';c.lineWidth=14;c.beginPath();c.moveTo(210,230);c.lineTo(285,205);c.lineTo(296,290);c.lineTo(222,305);c.stroke();
    for(let k=0;k<260;k++){const x=180+R()*150,y=180+R()*150;c.fillStyle='rgba(40,16,70,'+(R()*0.35)+')';c.fillRect(x,y,3,3);}},true);
  const rc=Math.sqrt(WR*WR-WC.z*WC.z)*0.995,wcut=new T.Mesh(new T.CircleGeometry(rc,72),std(0xffffff,{map:wT,alphaTest:0.5,roughness:0.6}));wcut.position.set(WC.x,WC.y,0.15);g.add(wcut);
  const s={x:[0,0],t:0,R,plt,wbc,
    run(dt){s.t+=dt;R.forEach((m,i)=>{s.x[i]+=dt*7;if(s.x[i]>950)s.x[i]-=1900;m.position.set(s.x[i],i?-585:-470+6*Math.sin(s.t*0.8),i?-120:-40);});
      plt.position.set(-250+((3*s.t)%300),-215+5*Math.sin(s.t*0.6),-180);},
    reset(){s.x=[-200,560];s.t=0;s.run(0);}};s.reset();return s;})();

;

/* ---- molecules (ball-and-stick, CPK colours, with a faint halo in the module's colour code; NOT to scale).
   One instanced mesh per kind (one draw call each). Paths are written in the flat frame and bent every frame.
   "pass": lumen -> a pore -> through the meshwork -> a slit -> the space of the capsule.  "stay": a protein reaches the
   meshwork through a pore and turns back into the blood.  "drift": proteins carried along in the blood.
   Two "featured" molecules of each kind run just behind the cut (z ~ -2), so they can be seen all the way and labelled. ---- */
const MF=(()=>{const LOWS=new T.SphereGeometry(1,12,9);
  const geoOfMol=g=>{g.updateMatrixWorld(true);const gs=[];g.traverse(o=>{if(!o.isMesh)return;const geo=(o.geometry===AG?LOWS:o.geometry).clone();geo.applyMatrix4(o.matrixWorld);
    const n=geo.attributes.position.count,c=new Float32Array(n*3),col=o.material.color;for(let i=0;i<n;i++){c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b;}geo.setAttribute('color',new T.BufferAttribute(c,3));gs.push(geo);});return mergeRaw(gs);};
  const gly=()=>{const g=new T.Group(),A=(el,x,y,z)=>{const m=new T.Mesh(AG,AMt[el]);m.scale.setScalar(AR[el]);m.position.set(x,y,z);g.add(m);return m.position;},
      B=(a,b)=>{const d=b.clone().sub(a),L=d.length(),m=new T.Mesh(BGe,bondM);m.scale.set(0.24,L,0.24);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(YAX,d.normalize());g.add(m);};
    const n=A('N',-2.4,0.3,0),ca=A('C',-1,-0.3,0),c=A('C',0.4,0.3,0);B(n,ca);B(ca,c);B(c,A('O',0.5,1.65,0));const o=A('O',1.55,-0.4,0);B(c,o);B(o,A('H',2.35,0.1,0));
    B(n,A('H',-2.6,1.3,0.4));B(n,A('H',-3.2,-0.2,0.3));B(ca,A('H',-1,-0.9,0.9));B(ca,A('H',-1.1,-0.9,-0.9));return g;};
  const protG=(()=>{const g=new T.SphereGeometry(1,22,16),p=g.attributes.position,v=V(),c=new Float32Array(p.count*3),a=lin(0xc9b98a),b=lin(0x8f7444);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+0.16*Math.sin(v.x*5.1+v.y*2.2)*Math.sin(v.y*4.3-v.z*3.7)+0.1*Math.sin(v.z*7.9+v.x*3.1);const w=0.5+0.5*Math.sin(v.x*9+v.z*6)*Math.sin(v.y*8);
      p.setXYZ(i,v.x*k,v.y*k*0.74,v.z*k);const q=a.clone().lerp(b,w*0.6);c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b;}g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();return g;})();
  const TY={w:{g:geoOfMol(makeMol('h2o')),s:0.6,h:1.9,col:0x4fb6ff,n:44},u:{g:geoOfMol(makeMol('urea')),s:0.54,h:2.1,col:0xff8a10,n:14},gl:{g:geoOfMol(makeMol('glc')),s:0.44,h:2.5,col:0x47e07a,n:12},
    aa:{g:geoOfMol(gly()),s:0.54,h:2.2,col:0x5ad1c0,n:10},na:{g:geoOfMol(makeMol('na')),s:0.75,h:1.6,col:0xab5cf2,n:14},cl:{g:geoOfMol(makeMol('cl')),s:0.68,h:1.7,col:0x2fd84a,n:14},
    pr:{g:protG,s:3.3,h:4.2,col:PROT8,n:26}};
  const mm=phys(0xffffff,{vertexColors:true,roughness:0.3,clearcoat:0.6,emissive:lin(0x202020),emissiveIntensity:0.3});
  const K=Object.keys(TY);let tot=0;K.forEach(k=>{const t=TY[k];t.N=t.n+2;t.m=new T.InstancedMesh(t.g,mm,t.N);t.m.frustumCulled=false;WF.scene.add(t.m);t.o=tot;tot+=t.N;t.P=[];
    for(let i=0;i<t.N;i++)t.P.push({on:false,t:0,d:1,c:null,feat:i>=t.n,q:new T.Quaternion(),ax:V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),sp:rr(0.4,1.2),fp:V(),wp:V(),k});});
  const hm=new T.InstancedMesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.2,blending:T.AdditiveBlending,depthWrite:false}),tot);hm.frustumCulled=false;hm.renderOrder=4;
  hm.instanceColor=new T.InstancedBufferAttribute(new Float32Array(tot*3),3);K.forEach(k=>{const t=TY[k],c=lin(t.col);for(let i=0;i<t.N;i++)hm.setColorAt(t.o+i,c);});WF.scene.add(hm);
  /* nearest pore centre (hex pattern) and nearest slit to a flat point */
  const HX=(x,z)=>{const j=Math.max(0,Math.round(-z/13.8564)),o=j%2?8:0;return[Math.round((x-o)/16)*16+o,-13.8564*j];},SL=x=>Math.round(x/FPI)*FPI;
  /* featured molecules of each kind use their own pore (lane), so two kinds never run on top of each other */
  const LANE={w:-48,u:-32,gl:-16,aa:0,na:-64,cl:16};
  function passPath(feat,k){const z=feat?-2.2:rr(-300,-12),x0=feat?LANE[k]-60+rr(-8,8):rr(-520,400),h=feat?[LANE[k],0]:HX(x0+60,z),xf=h[0],zz=feat?-2.2:h[1]+rr(-1.5,1.5),xs=feat?SL(xf):SL(xf+rr(-6,6));
    return crv([V(x0,rr(-150,-95),zz+(feat?0:rr(-18,18))),V(xf-34,-44,zz),V(xf-7,-15,zz),V(xf,-3.5,zz),V(xf+rr(-3,3),8,zz),V((xf+xs)/2+rr(-3,3),19,zz),V(xs,29,zz),
      V(xs,38,zz),V(xs,50,zz),V(xs+rr(-4,8),68,zz),V(xs+rr(10,40),110,zz+(feat?0:rr(-10,10))),V(xs+rr(40,110),178,zz+(feat?rr(-1,1):rr(-30,30)))]);}
  function stayPath(feat){const z=feat?-2.8:rr(-260,-14),x0=feat?rr(-150,-136):rr(-520,380),h=feat?[-80,0]:HX(x0+64,z),xf=h[0],zz=feat?-2.8:h[1];
    return crv([V(x0,rr(-130,-85),zz+(feat?0:rr(-15,15))),V(xf-26,-40,zz),V(xf-6,-14,zz),V(xf,-2,zz),V(xf+2.5,3.2,zz),V(xf+7,-5,zz),V(xf+22,-27,zz),V(xf+80,-68,zz),V(xf+170,rr(-118,-92),zz+(feat?0:rr(-16,16)))]);}
  function driftPath(){const z=rr(-330,-8),x0=rr(-600,320),y=rr(-280,-40);return crv([V(x0,y,z),V(x0+150,y+rr(-20,20),z+rr(-12,12)),V(x0+300,y+rr(-25,25),z+rr(-18,18))]);}
  const S={on:false,K,TY,
    spawn(t,q,ph){const pr=q.k==='pr';q.c=pr?(q.feat||rand()<0.55?stayPath(q.feat):driftPath()):passPath(q.feat,q.k);q.d=q.feat?(pr?10:12.5):pr?rr(9,14):rr(7.5,12);q.t=(ph||0)*q.d;q.on=true;q.q.setFromAxisAngle(q.ax,rr(0,6.28));},
    start(){if(S.on)return;S.on=true;K.forEach(k=>{const t=TY[k];t.P.forEach((q,i)=>{if(q.feat)S.spawn(t,q,(i-t.n)*0.5+0.12);else S.spawn(t,q,rand());});});S.run(0);},
    run(dt){K.forEach(k=>{const t=TY[k];t.P.forEach((q,i)=>{let sc=1e-5;
        if(S.on&&q.on){q.t+=dt;if(q.t>=q.d){S.spawn(t,q,0);}const u=clamp(q.t/q.d,0,1);q.c.getPoint(u,q.fp);fB(q.fp.x,q.fp.y,q.fp.z,q.wp);q.q.multiply(tq.setFromAxisAngle(q.ax,dt*q.sp));
          sc=t.s*Math.min(1,q.t/0.6,(q.d-q.t)/0.8);}
        dum.position.copy(q.wp);dum.quaternion.copy(q.q);dum.scale.setScalar(Math.max(1e-5,sc));dum.updateMatrix();t.m.setMatrixAt(i,dum.matrix);
        dum.quaternion.identity();dum.scale.setScalar(Math.max(1e-5,sc/t.s*t.h*(t.k==='pr'?1:1)));dum.updateMatrix();hm.setMatrixAt(t.o+i,dum.matrix);});t.m.instanceMatrix.needsUpdate=true;});hm.instanceMatrix.needsUpdate=true;},
    /* label anchor: one of the two featured molecules of a kind, held while it is on its way (where: 'pass' anywhere, 'space' only once it is out in the capsule space) */
    anc(k,where){let cur=null;return()=>{const t=TY[k];const ok=q=>q&&q.on&&q.t/q.d<0.93&&(where!=='space'||q.fp.y>64)&&(where!=='wall'||(q.fp.y>-30&&q.fp.y<75));
      if(!ok(cur)){cur=null;let b=-1;t.P.forEach(q=>{if(q.feat&&ok(q)){const f=q.t/q.d;const sc=where==='space'?f:1-f;if(sc>b){b=sc;cur=q;}}});}return cur?cur.wp:undefined;};},
    reset(){S.on=false;K.forEach(k=>TY[k].P.forEach(q=>{q.on=false;}));S.run(0);}};
  const tq=new T.Quaternion();return S;})();
WF.update=(dt)=>{MF.run(dt);FCL.run(dt);};WF.reset=()=>{MF.reset();FCL.reset();};
/* anchors and cameras (world = bent frame; origin = top edge of the capillary wall at the cut) */
const FA={pore:fB(-80,-3.5,0.4),bm:fB(-152,16,0.5),feet:fB(-FPI*3+FPI/2,54,0.5),space:fB(-40,128,-14),fil:fB(60,150,-10),pod:fB(-230,330+120,-340),
  blood:(()=>{const o=V();return()=>o.copy(FCL.R[0].position).add(V(-40,170,0));})(),rbc:(()=>{const o=V();return()=>o.copy(FCL.R[0].position).add(V(0,250,0));})(),
  wbc:V(-420,-280,1),plt:(()=>{const o=V();return()=>o.copy(FCL.plt.position);})()};
const FCAM0=[[-40,90,1000],[-60,-60,-60]],FCAM1=[[-48,38,178],[-50,16,-6]],FCAM2=[[-150,-60,700],[-160,-110,-40]],FCAM3=[[0,150,430],[-10,70,-20]];
/* the edge of one capillary loop in the corpuscle, seen from the front, with the knot below it: the registered zoom lands here */
const LOOP8=(()=>{const d=N6.clone().negate(),up=YAX.clone().addScaledVector(d,-d.y).normalize(),side=V().crossVectors(up,d).normalize(),Gc=wl(G06.clone());let best=null,bs=-1e9;
  loopC6.forEach((c,ci)=>{for(let i=6;i<=54;i++){const u=i/60,p=c.getPointAt(u),t=c.getTangentAt(u);if(Math.abs(t.dot(d))>0.2)continue;const n=V().crossVectors(d,t).normalize();if(n.dot(up)<0)n.negate();if(n.dot(up)<0.9)continue;
    const s=p.clone().sub(Gc),sc=s.dot(up)+0.6*s.dot(N6)-0.5*Math.abs(s.dot(side));if(sc>bs){bs=sc;best={ci,u,p,t,n};}}});
  const E=best.p.clone().addScaledVector(best.n,4.2),ez=d.clone().negate(),ey=best.n.clone(),ex=V().crossVectors(ey,ez).normalize();ey.crossVectors(ez,ex).normalize();
  const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(ex,ey,ez)).invert();
  return Object.assign(best,{E,d,q,cam:[E.clone().addScaledVector(d,-110).addScaledVector(ey,4).toArray(),E.clone().addScaledVector(ey,-3).toArray()]});})();
const C2F={c:LOOP8.E.clone(),n:V(0,0,0),k:125,q:LOOP8.q.clone()},F2C={c:V(0,0,0),n:LOOP8.E.clone(),k:1/125,q:LOOP8.q.clone().invert()};

;

/* =========================================================
   MODULE 8 STEPS (part 1): urine formation (book p124; text in own words)
   ========================================================= */
const FILL=(t,a,dx,dy)=>label(t,a,dx,dy,'c-fil');
/* take one label away again (leader line and dot too) */
const lbOff=L=>{if(!L)return;L.dead=true;L.el.classList.remove('on');L.ln.forEach(o=>{o.l.classList.remove('on');o.g.classList.remove('on');o.c.classList.remove('on');});};
const SL8={};
/* where the secreted K⁺ and drugs come from: the point of the capillaries round the DCT farthest from the DCT label */
const KPA8=(()=>{let b=LP7.cap2,bd=-1;R8.pairs.dct.forEach(q=>{const d=q.s.p.distanceTo(LP7.dct);if(d>bd){bd=d;b=q.s.p;}});return b.clone();})();
const DCTA8=(()=>{let b=LP7.dct,bd=-1;for(let i=0;i<=40;i++){const p=FNE.curve.getPointAt(fu.md+(fu.d1-fu.md)*i/40),d=p.distanceTo(KPA8);if(d>bd){bd=d;b=p;}}return b;})();
const lobe8=(name,at,cam,en,beats)=>({name,world:'lobe',at,cam,enter(){LBN({flow:true});NLin();PT7.m.visible=false;E7.show(0);R8.ra=0;R8.se=0;if(en)en();},beats});
const off8=s=>wrapE(s,()=>{PT7.m.visible=false;E7.show(0);R8.ra=R8.se=0;});
const corpOut8=(at)=>wrapE(corpOut(at,[[4.8,()=>cap('Zooming back out to the whole tubule.')]]),()=>{n7Hide();});
const whole8=at=>(()=>{const s=wholeShot(at,true);s.beats.push([4.6,()=>K7.show(0)]);return wrapE(s,()=>{K7.show();});})();
const start8=(lobeTxt)=>[liftShot(0,5.5),
  inside7(5.5,[[3,()=>cap('Inside the kidney: the renal artery branches out towards the cortex.')]],()=>{K7.show();}),
  off8(lobeA(11.5,[[2.6,()=>cap(lobeTxt||'One lobe. We follow one tubule and its blood vessels.')]],()=>{N7.show(0.3);N7.full();N7f.show();N7f.full();K7.show();}))];
STEPS.push(
{title:'Urine is made in three steps',
  html:'Each kidney tubule makes urine in <b class="k" data-k="three">three steps</b>. <b class="k" data-k="uf">I · Ultrafiltration</b>: in the glomerulus the blood is under high pressure, and its liquid part is pressed out into Bowman’s capsule. <b class="k" data-k="re">II · Reabsorption</b>: as this fluid flows along the tubule, the useful substances and much of the water go back into the blood. <b class="k" data-k="se">III · Tubular secretion</b>: the tubule cells add some more unwanted substances to it. What is left is <b class="k" data-k="ur">urine</b>.',
  legend:[['--cd','Filtrate → urine'],['--glc','Taken back into the blood'],['--kp','Added by the tubule (K⁺, drugs)'],['--glo','Glomerulus']],
  shots:[...start8('One lobe. One tubule lights up.').map((s,i)=>i===2?wrapE(s,()=>{LB.gt=1;}):s),
  off8(wrapE(liftN(19,[[3.6,()=>{hl('three');cap('Urine is made in three steps, one after another, as the fluid moves along this tubule.');board8([]);}]]),()=>{LB.flow=true;N7f.show();N7f.full();N7.blood=true;})),
  lobe8('I · Ultrafiltration',27,(()=>{const f=FNE.curve.getPointAt(0.012),T=FNE.C.clone().lerp(f,0.4);return LC([[T.x+2.9,T.y+1.3,T.z+9.5],[T.x,T.y,T.z]]);})(),()=>{N7f.show();N7f.full();N7.blood=true;board8([0]);},
    [[0.4,()=>{hl('uf');cap('Step I, ultrafiltration: in the glomerulus the blood is under high pressure, and its liquid part is pressed out into Bowman’s capsule.');label('Glomerulus',LL(AN7.glo),-150,-70,'c-glo');label('Bowman’s capsule',LL(AN.bc),160,-60,'c-bc');}],
     [4.6,()=>FILL('Filtrate<small>into the tubule</small>',LL(FNE.curve.getPointAt(0.012)),-150,80)]]),
  lobe8('II · Reabsorption',36,NCAP7,()=>{PT7.m.visible=true;E7.show(0.6);E7.full();R8.ra=8;segOn('pct');board8([0,1]);},
    [[0.4,()=>{hl('re');cap('Step II, reabsorption: as the fluid runs along the tubule, glucose, amino acids, salts and much of the water go back into the blood of the capillaries wound round it.');label('PCT',LL(LP7.pct),-170,-60,'c-pct');ARTL('Capillaries round the tubule',LL(LP7.cap),170,70);}],
     [4.8,()=>label('Back into the blood',R8.anc('re'),170,-60,'c-glc')]]),
  lobe8('III · Tubular secretion',45,LC(DCTC),()=>{PT7.m.visible=true;E7.show(0.6);E7.full();R8.ra=2;R8.se=6;segOn('dct');board8([0,1,2]);},
    [[0.4,()=>{hl('se');cap('Step III, tubular secretion: the cells of the tubule wall take some more unwanted substances from the blood, such as potassium ions and drugs like penicillin, and add them to the fluid.');label('DCT',LL(DCTA8),-170,-60,'c-dct');}],
     [4.6,()=>label('K⁺ and drugs<small>from the blood into the tubule</small>',LL(KPA8),170,60,'c-kp')]]),
  lobe8('What is left: urine',54,LC(CDC8),()=>{segOn('cd');board8([0,1,2,3]);},
    [[0.4,()=>{hl('ur');cap('What is left after the three steps is urine. It runs on into a collecting duct, which carries it down to the pelvis.');label('Collecting duct',LL(CDP8),170,-50,'c-cd');}]]),
  off8(nGoBack(62,NCAM,[[2.4,()=>cap('The tubule goes back into its place among thousands of others.')]],{flow:false})),
  wrapE(wholeShot(69,true),()=>{n7Hide();}),backShot(77.4)]},

{title:'Why the pressure is so high',
  html:'Blood flows through the glomerulus under <b class="k" data-k="hp">great pressure</b>, much higher than in the capillaries elsewhere in the body. The reason: blood comes in through the <b class="k" data-k="wide">wider afferent arteriole</b>, but can leave only through the <b class="k" data-k="narrow">narrower efferent arteriole</b>, so it is held back in the knot. This pressure forces the liquid part of the blood out into Bowman’s capsule. Filtering under such great force is called <b class="k" data-k="uf">ultrafiltration</b>.',
  legend:[['--art','Blood'],['--pres','Pressure pushing outwards'],['--cd','Filtrate']],
  shots:[...start8('One lobe. Blood reaches every glomerulus through an afferent arteriole.'),
  off8(wrapE(liftN(19,[[3.6,()=>ARTL('Afferent arteriole',LL(AN7.aff),170,-60)]]),()=>{N7f.show();N7f.full();N7.show(0.12);N7.blood=true;})),
  off8(wrapE(toCap(27,[[0.4,()=>{cap('Its capsule, with the two arterioles side by side.');label('Bowman’s capsule',LL(AN.bc),-190,-30,'c-bc');}]]),()=>{N7f.show();N7f.full();N7.blood=true;})),
  corpIn(32,'Wide in, narrow out',CCP,()=>{G7.show();G7.full();},[[4.8,()=>{hl('wide');cap('Blood comes in through the wide afferent arteriole…');ARTL('Afferent arteriole<small>wide · brings blood in</small>',AC6.aff,-170,-60);}],
    [7.6,()=>{hl('narrow');cap('…but can leave only through the narrow efferent arteriole.');ARTL('Efferent arteriole<small>narrow · takes blood away</small>',AC6.eff,170,60);}]]),
  {name:'Pressure builds up',world:'corp',at:44,cam:CC1,enter(){C6D({hkt:1});G7.show();G7.full();PA8.ot=1;bar8p([0]);},
    beats:[[0.4,()=>{hl('hp');cap('So the blood is held back in the knot, and its pressure rises — much higher than in capillaries elsewhere in the body.');label('Glomerulus<small>blood under high pressure</small>',AC6.glo,-180,-60,'c-glo');}],
      [3.4,()=>bar8p([0,1])],[5.4,()=>label('Pressure pushes outwards',PA8.anc,180,-60,'c-pres')]]},
  {name:'Squeezed out',world:'corp',at:53,cam:CCS8,enter(){C6D({hkt:1,fil:true});G7.show();G7.full();PA8.ot=1;bar8p([0,1]);},
    beats:[[0.4,()=>{hl('uf');cap('The pressure squeezes water and the small substances dissolved in it out of the capillaries into the space of the capsule. Filtering under such great force is called ultrafiltration.');FILL('Filtrate',FIA8,-150,40);}],
      [4.8,()=>label('Glomerulus',AC6.glo,160,-70,'c-glo')]]},
  corpOut8(63),off8(nGoBack(69)),whole8(76),backShot(84.4)]},

{title:'What passes the filter, what stays',
  html:'The wall of every capillary of the glomerulus is a filter with three thin layers: the capillary lining full of <b class="k" data-k="pore">tiny pores</b>, a <b class="k" data-k="bm">basement membrane</b> (a fine meshwork), and the <b class="k" data-k="feet">feet of the capsule cells</b> with narrow slits between them. <b class="k" data-k="pass">Water and small molecules</b> — urea, glucose, amino acids, salts — pass through. <b class="k" data-k="stay">Blood cells and proteins</b> are too big: they stay in the blood. The fluid that comes through is the <b class="k" data-k="fil">glomerular filtrate</b>.',
  legend:[['--h2o','Water'],['--urea','Urea'],['--glc','Glucose'],['--aa','Amino acid'],['--na','Salts (Na⁺, Cl⁻)'],['--prot','Protein'],[null,'molecules not to scale']],
  shots:[...start8('One lobe.'),
  off8(wrapE(liftN(19,[]),()=>{N7f.show();N7f.full();N7.blood=true;})),
  off8(wrapE(toCap(27,[[0.4,()=>{cap('Its capsule.');label('Bowman’s capsule',LL(AN.bc),-190,-30,'c-bc');}]]),()=>{N7.blood=true;})),
  corpIn(32,'Cut open',CC1,()=>{G7.show();G7.full();},[[4.8,()=>{cap('Inside the capsule: the knot of capillaries. The walls of these capillaries are the filter.');label('Glomerulus',AC6.glo,-180,-60,'c-glo');}]]),
  {name:'One capillary loop',world:'corp',at:41,cam:LOOP8.cam,enter(){C6D();G7.show(0.25);G7.full();},
    beats:[[0.4,()=>{cap('We zoom into the wall of one capillary loop, where it faces the space of the capsule.');label('One capillary loop<small>its wall is the filter</small>',LOOP8.E,160,-70,'c-glo');}]]},
  {name:'The filter',world:'filt',at:48,reg:C2F,ddur:4.6,cam:FCAM0,enter(){MF.start();},
    beats:[[4.8,()=>{cap('The wall cut through: three thin layers lie between the blood and the space of the capsule.');label('Blood in the capillary',FA.blood,-220,-40,'c-art');}],
      [6.2,()=>{hl('pore');label('Capillary lining<small>full of tiny pores</small>',FA.pore,-210,0,'c-art');}],[7.6,()=>{hl('bm');label('Basement membrane<small>a fine meshwork</small>',FA.bm,-230,-50,'c-bm');}],
      [9,()=>{hl('feet');label('Feet of the capsule cells<small>narrow slits between</small>',FA.feet,200,-60,'c-bc');}],[10.4,()=>FILL('Space of Bowman’s capsule',FA.space,190,-40)]]},
  {name:'Small things pass',world:'filt',at:62,cam:FCAM1,enter(){MF.start();sort8(0);},
    beats:[[0.4,()=>{hl('pass');cap('Water and small molecules slip through the pores, the meshwork and the slits.');sortTo(1);SL8.a=label('Water',MF.anc('w','wall'),150,10,'c-h2o');}],
      [2.6,()=>{sortTo(2);SL8.b=label('Urea',MF.anc('u','wall'),170,60,'c-urea');}],[4.8,()=>{sortTo(3);lbOff(SL8.a);SL8.c=label('Glucose',MF.anc('gl','wall'),150,10,'c-glc');}],
      [7,()=>{sortTo(4);lbOff(SL8.b);SL8.d=label('Amino acid',MF.anc('aa','wall'),170,60,'c-aa');}],[9.2,()=>{sortTo(5);lbOff(SL8.c);label('Salts<small>Na⁺, Cl⁻</small>',MF.anc('na','wall'),150,10,'c-na');}]]},
  {name:'Big things stay',world:'filt',at:76,cam:FCAM2,enter(){MF.start();sort8(5);},
    beats:[[0.4,()=>{hl('stay');cap('Proteins of the plasma, such as albumin, are held back by the meshwork and the slits; they turn back into the blood.');sortTo(6);label('Protein<small>too big – turns back</small>',MF.anc('pr','wall'),170,-10,'c-prot');}],
      [5,()=>{sortTo(7);cap('Blood cells are far too big even for the pores. Red cells, white cells and platelets all stay in the blood.');label('Red blood cell',FA.rbc,190,-60,'c-art');label('White blood cell',FA.wbc,-120,-60,'c-wbc');label('Platelet',FA.plt,110,-90,'c-wbc');}]]},
  {name:'Glomerular filtrate',world:'filt',at:89,cam:FCAM3,enter(){MF.start();sort8(7);},
    beats:[[0.4,()=>{hl('fil');cap('What comes through is the glomerular filtrate: water with urea, salts, glucose and amino acids — like the liquid part of blood without its proteins.');FILL('Glomerular filtrate',MF.anc('u','space'),190,-50);}]]},
  {name:'Back to the knot',world:'corp',at:98,reg:F2C,ddur:4.6,cam:CC1,enter(){C6D({fil:true});G7.show();G7.full();sortHide();},
    beats:[[4.8,()=>{cap('Back out to the whole knot: the filtrate collects in the space of the capsule.');label('Glomerulus',AC6.glo,-180,-60,'c-glo');FILL('Filtrate',FIA8,180,60);}]]},
  corpOut8(106),off8(nGoBack(112)),whole8(119),backShot(127.4)]},

{title:'The Malpighian capsule',
  html:'The glomerulus and Bowman’s capsule together are the <b class="k" data-k="mc">Malpighian capsule</b> (renal capsule). The fluid filtered out of the glomerulus collects in the space of the capsule and runs down its <b class="k" data-k="fun">funnel-shaped cavity</b> into the tubule. This fluid is the <b class="k" data-k="gf">glomerular filtrate</b>: water with urea, salts, glucose, amino acids and other small dissolved substances. Blood cells, proteins and other large molecules go on through the efferent arteriole, so the blood leaving the glomerulus is <b class="k" data-k="thick">relatively thick</b>.',
  legend:[['--art','Blood'],['--glo','Glomerulus'],['--bc','Bowman’s capsule'],['--cd','Glomerular filtrate']],
  shots:[...start8(),
  off8(wrapE(liftN(19,[[3.6,()=>cap('Every tubule starts with a Malpighian capsule.')]]),()=>{N7f.show();N7f.full();N7.blood=true;})),
  off8(wrapE(toCap(27,[[0.4,()=>{cap('Its capsule.');label('Bowman’s capsule',LL(AN.bc),-190,-30,'c-bc');}]]),()=>{N7f.show();N7f.full();N7.blood=true;})),
  corpIn(32,'Malpighian capsule',CC1,()=>{G7.show();G7.full();},[[4.8,()=>{hl('mc');cap('Glomerulus + Bowman’s capsule = the Malpighian capsule, also called the renal capsule.');label('Glomerulus',AC6.glo,-180,-60,'c-glo');label('Bowman’s capsule',AC6.wall,175,-14,'c-bc');}],
    [7.8,()=>{ARTL('Afferent arteriole',AC6.aff,-170,60);ARTL('Efferent arteriole',AC6.eff,190,-30);}]]),
  {name:'Into the tubule',world:'corp',at:44,cam:CCN8,enter(){C6D({fil:true});G7.show(0.4);G7.full();FA8.show();FA8.full();},
    beats:[[0.4,()=>{hl('fun');cap('The filtrate collects in the space of the capsule and runs down its funnel-shaped cavity into the tubule.');label('Funnel-shaped cavity',FA8.fun,120,-70,'c-bc');}],
      [3.6,()=>FILL('Flow of the filtrate',FA8.anc,60,-80)],[6.4,()=>label('Into the PCT',AC6.pct1,40,80,'c-pct')]]},
  {name:'What the filtrate holds',world:'corp',at:54,cam:CC1,enter(){C6D({fil:true});G7.show();G7.full();FA8.show();FA8.full();fil8([0]);},
    beats:[[0.4,()=>{hl('gf');cap('This fluid is the glomerular filtrate: water, urea, salts, glucose, amino acids and other small dissolved substances.');fil8([0,1]);FILL('Glomerular filtrate',FIA8,180,60);}],
      [1.8,()=>fil8([0,1,2])],[3.2,()=>fil8([0,1,2,3])],[4.6,()=>fil8([0,1,2,3,4])],[6.4,()=>fil8([0,1,2,3,4,5])]]},
  {name:'Thicker blood leaves',world:'corp',at:64,cam:CCE8,enter(){C6D();G7.show();G7.full();FA8.show(0.35);FA8.full();fil8([0,1,2,3,4,5]);},
    beats:[[0.4,()=>{hl('thick');cap('Blood cells, proteins and other large molecules go on through the efferent arteriole. The blood leaving the glomerulus has lost much of its liquid part, so it is relatively thick.');ARTL('Efferent arteriole<small>thicker blood out</small>',AC6.eff,170,60);}]]},
  corpOut8(73),off8(nGoBack(79)),whole8(86),backShot(94.4)]}
);



/* =========================================================
   STEP + SHOT ENGINE: time line per step, continuous zoom between worlds
   ========================================================= */
let S=0,st=0,K=-1,paused=false,speed=1,drag=false,dragT=0,fadeT=0,mixK=1;;const fired=new Set();;
const dotsEl=$('#dots'),segsEl=$('#tlsegs'),tl=$('#tl'),tlfill=$('#tlfill'),tlhead=$('#tlhead'),tltime=$('#tltime');;
orgEntry();;
STEPS.forEach(s=>{const l=s.shots[s.shots.length-1];s.dur=l.at+Math.max(...l.beats.map(b=>b[0]))+8;});;
STEPS.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='dot';b.textContent=i+1;b.setAttribute('aria-label','Step '+(i+1)+': '+s.title);b.onclick=()=>{go(i);setPause(false);};dotsEl.appendChild(b);});;
function fmtLen(m){const u=[[1,'m'],[1e-2,'cm'],[1e-3,'mm'],[1e-6,'µm'],[1e-9,'nm']];for(const[k,n]of u)if(m>=k*0.999){const v=m/k;return(v>=10?Math.round(v):Math.round(v*10)/10)+' '+n;}return Math.round(m/1e-9*10)/10+' nm';};
const fmtT=t=>{t=Math.max(0,t);return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');};;await __Y(1100,1179);
function viewWidth(p,t,unit){const P=aspectFix(p.clone(),t);return 2*P.distanceTo(t)*Math.tan(camera.fov*Math.PI/360)*camera.aspect*unit;};
function buildTL(){const s=STEPS[S];segsEl.textContent='';s.shots.forEach((x,i)=>{const d=document.createElement('div'),e=i<s.shots.length-1?s.shots[i+1].at:s.dur;d.className='seg';
  d.style.left=(x.at/s.dur*100)+'%';d.style.width=((e-x.at)/s.dur*100)+'%';d.textContent=x.name;segsEl.appendChild(d);});requestAnimationFrame(fitTL);};
function fitTL(){segsEl.querySelectorAll('.seg').forEach(e=>{e.classList.remove('nar');if(e.scrollWidth>e.clientWidth+1)e.classList.add('nar');});};
window.addEventListener('resize',()=>requestAnimationFrame(fitTL));;
function updTL(){const s=STEPS[S],t=drag?dragT:Math.min(st,s.dur),f=t/s.dur*100;tlfill.style.width=f.toFixed(2)+'%';tlhead.style.left='calc('+f.toFixed(2)+'% - 1px)';
  const tx=fmtT(t)+' / '+fmtT(s.dur);if(tltime.textContent!==tx){tltime.textContent=tx;tl.setAttribute('aria-valuenow',Math.round(t));}
  segsEl.querySelectorAll('.seg').forEach((d,i)=>d.classList.toggle('cur',i===K));};
function resetWorlds(){clearLabels();capEl.style.opacity=0;gaugeEl.hidden=true;trans=null;gOK=false;Object.values(WORLDS).forEach(w=>w.reset());};
function go(i,instant){
  S=clamp(i,0,STEPS.length-1);st=0;K=-1;fired.clear();seed=101+S*17;resetWorlds();
  const s=STEPS[S];
  $('#stitle').innerHTML='<span class="sn">Step '+(S+1)+' of '+STEPS.length+'</span>'+s.title;
  $('#sbody').innerHTML=s.html;
  legendEl.innerHTML=s.legend.map(l=>l[0]?'<span class="lg" style="color:var('+l[0]+')"><i class="sw" style="background:var('+l[0]+')"></i><span style="color:var(--ink-2)">'+l[1]+'</span></span>':'<span class="lg note">'+l[1]+'</span>').join('');
  dotsEl.querySelectorAll('.dot').forEach((d,j)=>{d.classList.toggle('cur',j===S);d.setAttribute('aria-current',j===S?'step':'false');});
  $('#prev').disabled=S===0;$('#next').disabled=S===STEPS.length-1;tl.setAttribute('aria-valuemax',Math.round(s.dur));
  buildTL();enterShot(0,'instant');
  if(!instant){fadeEl.style.opacity=1;fadeT=0.6;}};
function enterShot(k,mode){const sh=STEPS[S].shots[k],prev=CW;K=k;fired.clear();clearLabels();capEl.style.opacity=0;user.yaw=user.pitch=0;user.zoom=1;
  const rest={p:VA(sh.cam[0]),t:VA(sh.cam[1])};
  if(mode==='instant'||!prev){setWorld(sh.world);camB.p.copy(rest.p);camB.t.copy(rest.t);userS.yaw=userS.pitch=0;userS.zoom=1;trans=null;}
  else if(prev.name!==sh.world){trans={type:'dive',t0:st,dur:sh.ddur||(sh.reg?4.2:3.4),ok:sh.outK||30,dz:sh.dz||0.015,reg:sh.reg||null,out:!!sh.out,p0:camB.p.clone(),q0:camB.t.clone(),dv:sh.dive?sh.dive.clone():camB.t.clone(),from:prev,cA:camB.t.clone()};
    setWorld(sh.world);camera2.near=prev.near;camera2.far=prev.far;camera2.updateProjectionMatrix();
    zfx.querySelector('b').textContent=sh.name;zfx.querySelector('span').textContent='view ≈ '+fmtLen(viewWidth(rest.p,rest.t,CW.unit));}
  else trans={type:'tween',t0:st,dur:2.2,p0:camB.p.clone(),q0:camB.t.clone()};
  if(sh.world!=='body')gaugeEl.hidden=true;
  if(CW.under&&CW.under.prep){CW.under.prep();if(mode==='instant')CW.under.w.update(0,st);}
  if(sh.enter)sh.enter();};
function seekShot(k){if(k<0||k>=STEPS[S].shots.length)return;st=STEPS[S].shots[k].at;enterShot(k,'auto');setPause(false);};
function seekTime(t){const s=STEPS[S];t=clamp(t,0,s.dur-0.05);let k=0;while(k<s.shots.length-1&&t>=s.shots[k+1].at)k++;
  resetWorlds();seed=101+S*17+k*7;st=s.shots[k].at;K=-1;document.querySelectorAll('#sbody .k').forEach(e=>e.classList.remove('on','done'));
  enterShot(k,'instant');const h=1/30;while(st<t-1e-6)tick(h);};
function tick(dt){
  st+=dt;const sh=STEPS[S].shots;let k=0;while(k<sh.length-1&&st>=sh[k+1].at)k++;
  if(k>K)enterShot(k,'auto');
  const cur=sh[K],ts=st-cur.at;
  cur.beats.forEach((b,i)=>{if(!fired.has(i)&&ts>=b[0]){fired.add(i);b[1]();}});
  CW.update(dt,st);if(trans&&trans.type==='dive')trans.from.update(dt,st);if(CW.under&&!(trans&&trans.type==='dive'&&trans.from===CW.under.w))CW.under.w.update(dt,st);
  if(fadeT>0)fadeT-=dt;};
const lerpLog=(a,b,u)=>a*Math.pow(b/a,u);;
function camPose(p,t,cam,ts){aspectFix(p,t);const d=p.sub(t),drift=reduced?0:Math.sin(ts*0.13)*0.06;
  d.applyAxisAngle(YAX,userS.yaw+drift);const ax=tmp.copy(d).cross(YAX).normalize();if(ax.lengthSq()>0.5)d.applyAxisAngle(ax,userS.pitch);d.multiplyScalar(userS.zoom);
  cam.position.copy(t).add(d);cam.lookAt(t);};
function camUpdate(){const sh=STEPS[S].shots[K],rest={p:VA(sh.cam[0]),t:VA(sh.cam[1])},ts=st-sh.at;let p=rest.p.clone(),t=rest.t.clone();mixK=1;
  const sp=0.18;userS.yaw+=(user.yaw-userS.yaw)*sp;userS.pitch+=(user.pitch-userS.pitch)*sp;userS.zoom+=(user.zoom-userS.zoom)*sp;
  if(trans){const e=st-trans.t0,u=clamp(e/trans.dur,0,1);
    if(trans.type==='tween'){/* same world: glide, zooming at a steady rate */
      const w=ease(u),d0=trans.p0.distanceTo(trans.q0),d1=rest.p.distanceTo(rest.t),n0=trans.p0.clone().sub(trans.q0).normalize(),n1=rest.p.clone().sub(rest.t).normalize();
      t=trans.q0.clone().lerp(rest.t,w);p=t.clone().add(n0.lerp(n1,w).normalize().multiplyScalar(lerpLog(d0,d1,w)));}
    else if(trans.reg){/* the same object exists in both worlds: one camera path, mapped into both, so the two pictures sit exactly on top of each other */
      const g=trans.reg;if(!trans.P0){trans.P0=g.n.clone().add(trans.p0.clone().sub(g.c).applyQuaternion(g.q).multiplyScalar(g.k));trans.Q0=g.n.clone().add(trans.q0.clone().sub(g.c).applyQuaternion(g.q).multiplyScalar(g.k));trans.qi=g.q.clone().invert();}
      const w=ease(u),d0=trans.P0.distanceTo(trans.Q0),d1=rest.p.distanceTo(rest.t),dd=lerpLog(d0,d1,w),f=d0>d1?(dd-d1)/(d0-d1):1-w;
      t=rest.t.clone().add(trans.Q0.clone().sub(rest.t).multiplyScalar(f));p=t.clone().add(trans.P0.clone().sub(trans.Q0).normalize().lerp(rest.p.clone().sub(rest.t).normalize(),w).normalize().multiplyScalar(dd));
      mixK=clamp((u-0.5)/0.3,0,1);mixK=mixK*mixK*(3-2*mixK);}
    else{/* new world: the old view keeps zooming into the dive point while the new view zooms in to rest; the two pictures cross-fade */
      const n0=trans.p0.clone().sub(trans.q0),d0=n0.length();n0.normalize();
      const tA=trans.out?trans.q0.clone():trans.q0.clone().lerp(trans.dv,ease(Math.min(1,u/0.4))),ua=Math.min(1,u/0.75);
      const dA=lerpLog(d0,d0*(trans.out?trans.ok:trans.dz),ua*ua*(3-2*ua)*0.5+ua*0.5);trans.cA.copy(tA);
      camPose(tA.clone().add(n0.multiplyScalar(dA)),tA.clone(),camera2,ts);
      const ub=clamp((u-0.25)/0.75,0,1),n1=rest.p.clone().sub(rest.t),d1=n1.length();n1.normalize();
      p=rest.t.clone().add(n1.multiplyScalar(lerpLog(d1*(trans.out?0.08:12),d1,1-Math.pow(1-ub,3))));
      mixK=clamp((u-0.32)/0.32,0,1);mixK=mixK*mixK*(3-2*mixK);}
    if(e>=trans.dur)trans=null;}
  camB.p.copy(p);camB.t.copy(t);camPose(p,t,camera,ts);
  if(trans&&trans.reg){const g=trans.reg;camera2.position.copy(camera.position).sub(g.n).applyQuaternion(trans.qi).divideScalar(g.k).add(g.c);camera2.quaternion.copy(trans.qi).multiply(camera.quaternion);trans.cA.copy(g.c);}
  fitClip(camera,CW,camera.position.distanceTo(t));if(trans&&trans.type==='dive')fitClip(camera2,trans.from,camera2.position.distanceTo(trans.cA));
  fadeEl.style.opacity=(fadeT>0?fadeT/0.6:0).toFixed(3);
  zfx.style.opacity=(trans&&trans.type==='dive'?0.9*Math.sin(clamp((st-trans.t0)/trans.dur,0,1)*Math.PI):0).toFixed(3);};
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(w===W0&&h===H0)return;W0=w;H0=h;{const c=qCap(PR);if(c<PR-0.01){PR=c;renderer.setPixelRatio(c);}}renderer.setSize(w,h,false);
  [camera,camera2].forEach(c=>{c.aspect=w/Math.max(1,h);c.updateProjectionMatrix();});leaders.setAttribute('viewBox','0 0 '+w+' '+h);};
const sbar=$('#sbar'),slab=$('#slab'),sview=$('#sview');;let lastScale='';;
function updScale(){const old=trans&&trans.type==='dive'&&mixK<0.5,cam=old?camera2:camera,tg=old?trans.cA:camB.t,unit=old?trans.from.unit:CW.unit;
  const wu=2*cam.position.distanceTo(tg)*Math.tan(cam.fov*Math.PI/360)*cam.aspect,mpp=wu*unit/Math.max(1,W0);
  const tgt=90*mpp,e=Math.pow(10,Math.floor(Math.log10(tgt))),n=tgt/e,nice=(n<1.5?1:n<3.5?2:n<7.5?5:10)*e,px=nice/mpp;
  const s=fmtLen(nice)+'|'+fmtLen(wu*unit);if(s!==lastScale){lastScale=s;slab.textContent=fmtLen(nice);sview.textContent='view ≈ '+fmtLen(wu*unit);}sbar.style.width=px.toFixed(0)+'px';};
function updGauge(){if(gaugeEl.hidden)return;if(G3.mode==='temp'){const L=clamp(G3.T,0,1);gfill.style.height=(L*100).toFixed(1)+'%';const s=L>0.75?'Too hot':L>0.52?(G3.tgt>G3.T?'Rising':'Cooling down'):'Normal';if(gstate.textContent!==s)gstate.textContent=s;gaugeEl.dataset.s=L>0.75?'harm':L<=0.52?'ok':'';return;}const L=clamp(W.level,0,1);gfill.style.height=(L*100).toFixed(1)+'%';let s='',c='';
  if(!W.remove){if(L>0.75){s='Harmful level';c='harm';}else if(L>0.5)s='Rising';else s='Normal';}
  else{const ok=gOK&&L>=0.2&&L<=0.55;s=ok?'Steady: homeostasis':(L>0.75?'Harmful level':'Falling');c=ok?'ok':(L>0.75?'harm':'');}
  if(gstate.textContent!==s)gstate.textContent=s;gaugeEl.dataset.s=c;};
function render(){FRAMEN++;resize();camUpdate();
  if(trans&&trans.type==='dive'&&mixK<0.999){rtNeed();if(mixK<=0.001)drawW(trans.from,camera2);else mixRender(trans.from,camera2,CW,camera,mixK);}
  else{rtFree();drawW(CW,camera);}
  /* DOM labels are kept at half cadence on the tablet profile, leaving the main thread
     available for the 3D renderer and touch input. */
  if(!PERF_TAB||(FRAMEN&1)===0){placeLabels();updGauge();updScale();updTL();}};
let last=performance.now();;
let fAcc=0,fN=0;;
let STOP=false;;
/* TABLET (2026-11-05): when a touch screen cannot keep 60 pictures a second, show a steady 30 instead of an uneven 35-55
   (same pictures, smoother motion, cooler tablet). */
const FP={on:TOUCH,target:PERF_TAB?24:30,draw:0,acc:0,n:0,t0:performance.now()};let hidden=document.hidden,lastPausedFrame=0;document.addEventListener('visibilitychange',()=>{hidden=document.hidden;last=performance.now();FP.draw=0;});
function fpTick(ms,now){if(FP.on||!TOUCH||QS.hd||ms>250||now-FP.t0<3000)return;FP.acc+=ms;FP.n++;if(FP.n<90)return;const a=FP.acc/FP.n;FP.acc=0;FP.n=0;if(a>19.5)FP.on=true;};
function frame(now){if(STOP)return;requestAnimationFrame(frame);if(hidden)return;if(paused&&!drag&&!trans&&now-lastPausedFrame<120)return;if(paused)lastPausedFrame=now;if(FP.on){const iv=1000/FP.target;if(FP.draw&&now-FP.draw<iv-1)return;FP.draw=now-((now-FP.draw)%iv);}
  const ms=now-last,dt=Math.min(0.05,ms/1000);last=now;fpTick(ms,now);qTick(FP.on?ms/2:ms,now);if(!paused&&!drag)tick(dt*speed);render();};
function setPause(p){paused=p;const b=$('#pause');b.innerHTML=p?'&#9654;':'&#10073;&#10073;';b.setAttribute('aria-label',p?'Play':'Pause');b.title=p?'Play (Space)':'Pause (Space)';};
$('#prev').onclick=()=>go(S-1);;$('#next').onclick=()=>go(S+1);;$('#replay').onclick=()=>{go(S);setPause(false);};;$('#pause').onclick=()=>setPause(!paused);;
$('#speed').onclick=()=>{const L=[0.5,1,1.5,2];speed=L[(L.indexOf(speed)+1)%L.length];$('#speed').textContent=speed+'×';};;
const zoomBy=f=>{user.zoom=clamp(user.zoom*f,0.25,3);};;
$('#zin').onclick=()=>zoomBy(1/1.3);;$('#zout').onclick=()=>zoomBy(1.3);;$('#zreset').onclick=()=>{user.yaw=user.pitch=0;user.zoom=1;};;
function toggleFS(){const d=document,el=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);
  else{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.catch)r.catch(()=>{});}}catch(e){}};
$('#fs').onclick=toggleFS;;
const lbB=$('#lbl');;lbB.onclick=()=>{const on=stage.classList.toggle('nolab');lbB.setAttribute('aria-pressed',on?'false':'true');};;
const hdB=$('#hd');;if(hdB){hdB.setAttribute('aria-pressed',QS.hd?'true':'false');if(PERF_TAB){hdB.disabled=true;hdB.title='HD is disabled on this tablet to prevent graphics resets';}else hdB.onclick=()=>{QS.hd=!QS.hd;try{localStorage.setItem('exc-hd',QS.hd?'1':'0');}catch(e){}hdB.setAttribute('aria-pressed',QS.hd?'true':'false');QS.capped=false;QS.fail=99;QS.chk=null;setPR(QS.hd||TOUCH?qMax():PR);};};
const xrB=$('#xr');;xrB.onclick=()=>{setXray(!XRAY);xrB.setAttribute('aria-pressed',XRAY?'true':'false');};;
const tFromX=e=>{const r=tl.getBoundingClientRect();return clamp((e.clientX-r.left)/r.width,0,1)*STEPS[S].dur;};;
tl.addEventListener('pointerdown',e=>{drag=true;tl.setPointerCapture(e.pointerId);dragT=tFromX(e);});;
tl.addEventListener('pointermove',e=>{if(drag)dragT=tFromX(e);});;
const tlUp=()=>{if(drag){drag=false;seekTime(dragT);}};;tl.addEventListener('pointerup',tlUp);;tl.addEventListener('pointercancel',tlUp);;
document.addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;
  if(e.key==='ArrowRight')go(S+1);else if(e.key==='ArrowLeft')go(S-1);else if(e.key===' '){e.preventDefault();setPause(!paused);}else if(e.key==='r'||e.key==='R'){go(S);setPause(false);}
  else if(e.key==='+'||e.key==='=')zoomBy(1/1.3);else if(e.key==='-')zoomBy(1.3);else if(e.key==='0'){user.yaw=user.pitch=0;user.zoom=1;}else if(e.key==='f'||e.key==='F')toggleFS();else if(e.key==='x'||e.key==='X')xrB.click();else if(e.key==='l'||e.key==='L')lbB.click();else if((e.key==='h'||e.key==='H')&&hdB)hdB.click();
  else if(e.key==='ArrowDown'){e.preventDefault();seekShot(K+1);}else if(e.key==='ArrowUp'){e.preventDefault();seekShot(K-1);}});;
/* drag to turn, pinch / wheel to zoom (finger, mouse or S-Pen) */
const cv=renderer.domElement,ptr=new Map();;await __Y(1150,1179);let pinch0=0,zoom0=1;;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const a=[...ptr.values()];pinch0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);zoom0=user.zoom;}});;
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);
  if(ptr.size===1){user.yaw-=(e.clientX-o[0])*0.006;user.pitch=clamp(user.pitch-(e.clientY-o[1])*0.005,-0.9,0.9);}
  ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===2&&pinch0>0){const a=[...ptr.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);user.zoom=clamp(zoom0*pinch0/Math.max(d,1),0.25,3);}});;
const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch0=0;};;cv.addEventListener('pointerup',up);;cv.addEventListener('pointercancel',up);;
cv.addEventListener('dblclick',()=>{user.yaw=user.pitch=0;user.zoom=1;});;
stage.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(e.deltaY*0.0012));},{passive:false});;
window.__m1={seek(i,t){go(i,true);fadeT=0;seekTime(t);render();},play(i,t){go(i,true);fadeT=0;const h=1/30;while(st<t-1e-6)tick(h);render();},
  proj(w,x,y,z){const c=w?camera2:camera;const v=V(x,y,z).project(c);return[Math.round((v.x*0.5+0.5)*W0),Math.round((0.5-v.y*0.5)*H0)];},xray:on=>{setXray(on);},state:()=>({S,st,K,world:CW.name,level:W.level,fill:U.fill,dur:STEPS[S].dur,mix:mixK,trans:trans&&trans.type})};;
window.__m1.shots=()=>{const s=STEPS[S];return s.shots.map((x,i)=>({name:x.name,at:x.at,dive:!!(x.dive||x.out||x.reg),last:Math.max(...x.beats.map(b=>b[0])),end:i<s.shots.length-1?s.shots[i+1].at:s.dur}));};;
window.__initMs=performance.now();;
window.__m1.stop=()=>{STOP=true;};;window.__m1.rt=()=>{const t=performance.now();render();return performance.now()-t;};;
window.__m1.pr=v=>{PR=v;renderer.setPixelRatio(v);W0=0;};;window.__m1.q=()=>({PR,hd:QS.hd,max:qMax(),capped:QS.capped});;
window.__m2=window.__m1;;window.__m3=window.__m1;;window.__m4=window.__m1;;window.__m5=window.__m1;window.__m6=window.__m1;window.__m7=window.__m1;window.__m8=window.__m1;window.__m1.fp=()=>({lock30:FP.on,rt:!!rtA,PR,touch:TOUCH});;window.__m1.info=()=>({tri:renderer.info.render.triangles,calls:renderer.info.render.calls,progs:renderer.info.programs.length,tex:renderer.info.memory.textures,geo:renderer.info.memory.geometries});;

/* WARM-UP: draw every world once (everything visible) into a tiny target, so shaders compile and models upload now
   and not in the middle of the animation (that was the cause of the pauses at every zoom into a new world). */
async function warmUp(names){const wrt=new T.WebGLRenderTarget(64,64,RTO),wc=new T.PerspectiveCamera(30,1,0.01,1e5);
  const pass=s=>{const sv=[];s.traverse(o=>{sv.push(o,o.visible,o.frustumCulled);o.visible=true;o.frustumCulled=false;});
    try{renderer.setRenderTarget(wrt);renderer.render(s,wc);}finally{renderer.setRenderTarget(null);for(let j=0;j<sv.length;j+=3){sv[j].visible=sv[j+1];sv[j].frustumCulled=sv[j+2];}}};
  for(let i=0;i<names.length;i++){const k=names[i];try{pass(WORLDS[k].scene);if(k==='body'){setXray(true);pass(WORLDS[k].scene);setXray(false);}}catch(e){console.warn('warm',k,e);}
    await new Promise(r=>setTimeout(r,0));}
  try{renderer.setRenderTarget(wrt);const ac=renderer.autoClear;renderer.autoClear=false;addM.uniforms.tA.value=wrt.texture;renderer.render(mulS,compC);addM.uniforms.tA.value=null;renderer.render(mixAddS,compC);renderer.autoClear=ac;}finally{renderer.setRenderTarget(null);}wrt.dispose();};
const hm=/step(\d)/.exec(location.hash||'');
go(hm?(+hm[1]-1):0,true);render();__bootP(1);__bootDone();last=performance.now();requestAnimationFrame(frame);window.__ready=true;
/* Do not upload every lesson world into GPU memory on the Samsung FE profile. Worlds are
   uploaded only when visited, preventing WebGL context loss on Android. */
const warmQueue=PERF_TAB?[]:Object.keys(WORLDS),idle=window.requestIdleCallback||((fn)=>setTimeout(()=>fn({timeRemaining:()=>8}),120));
const warmNext=()=>{const name=warmQueue.shift();if(!name)return;warmUp([name]).finally(()=>idle(warmNext,{timeout:1200}));};idle(warmNext,{timeout:1200});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}),{once:true});;
})().catch(e=>{console.error('start failed',e);const s=document.querySelector('#stage');if(s)s.insertAdjacentHTML('beforeend','<div id="err">Could not start: '+String(e&&e.message||e).replace(/</g,'&lt;')+'</div>');});
