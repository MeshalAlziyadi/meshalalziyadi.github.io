/* Procedural office building for the facility viewer.
   Z11 = ground floor, Z12 = first floor (both 60 x 30 m), plus the yard facade patch for Z10.
   Furniture and light are prepared ahead and unpacked here. Plan coordinates: x east, y north, z up (metres). */
(function(){
const W=60,DP=30,HC=3.2,X0=.3,X1=59.7,Y0=.3,Y1=29.7,FLH=4.2;
const C=h=>[((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255];
const rng=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const SF=(r,m,e)=>[r,m||0,e||0];

function Batch(){this.p=[];this.n=[];this.c=[];this.a=[];this.s=[];this.i=[]}
Batch.prototype.q=function(v,n,col,ao,sf){
 const ax=v[1][0]-v[0][0],ay=v[1][1]-v[0][1],az=v[1][2]-v[0][2],bx=v[2][0]-v[0][0],by=v[2][1]-v[0][1],bz=v[2][2]-v[0][2];
 const cx=ay*bz-az*by,cy=az*bx-ax*bz,cz=ax*by-ay*bx;
 if(cx*n[0]+cy*n[1]+cz*n[2]<0){v=[v[0],v[3],v[2],v[1]];if(Array.isArray(ao))ao=[ao[0],ao[3],ao[2],ao[1]]}
 const k=this.p.length/3;
 for(let j=0;j<4;j++){this.p.push(v[j][0],v[j][1],v[j][2]);this.n.push(n[0],n[1],n[2]);this.c.push(col[0],col[1],col[2]);this.a.push(Array.isArray(ao)?ao[j]:ao);this.s.push(sf[0],sf[1],sf[2])}
 this.i.push(k,k+1,k+2,k,k+2,k+3)};
Batch.prototype.box=function(x0,y0,z0,x1,y1,z1,col,sf,o){
 o=o||{};if(x1<x0)[x0,x1]=[x1,x0];if(y1<y0)[y0,y1]=[y1,y0];if(z1<z0)[z0,z1]=[z1,z0];
 const ab=o.ab==null?.55:o.ab,at=o.at==null?1:o.at;
 this.q([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],[1,0,0],col,[ab,ab,at,at],sf);
 this.q([[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],[-1,0,0],col,[ab,ab,at,at],sf);
 this.q([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],[0,1,0],col,[ab,ab,at,at],sf);
 this.q([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[0,-1,0],col,[ab,ab,at,at],sf);
 this.q([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],[0,0,1],o.top||col,at,sf);
 if(o.bot)this.q([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],[0,0,-1],col,ab,sf)};
Batch.prototype.cyl=function(cx,cy,z0,z1,r,col,sf,seg,o){
 seg=seg||10;o=o||{};const ab=o.ab==null?.6:o.ab;
 for(let k=0;k<seg;k++){const a0=k/seg*Math.PI*2,a1=(k+1)/seg*Math.PI*2,am=(a0+a1)/2,n=[Math.cos(am),Math.sin(am),0];
  this.q([[cx+r*Math.cos(a0),cy+r*Math.sin(a0),z0],[cx+r*Math.cos(a1),cy+r*Math.sin(a1),z0],[cx+r*Math.cos(a1),cy+r*Math.sin(a1),z1],[cx+r*Math.cos(a0),cy+r*Math.sin(a0),z1]],n,col,[ab,ab,1,1],sf);
  const t=this.p.length/3;this.p.push(cx,cy,z1,cx+r*Math.cos(a0),cy+r*Math.sin(a0),z1,cx+r*Math.cos(a1),cy+r*Math.sin(a1),z1,cx,cy,z1);
  for(let j=0;j<4;j++){this.n.push(0,0,1);this.c.push(...col);this.a.push(1);this.s.push(...sf)}this.i.push(t,t+1,t+2,t,t+2,t+3)}};
Batch.prototype.sph=function(cx,cy,cz,r,col,sf,rnd,o){
 o=o||{};const U=8,V=6,pt=[];
 for(let j=0;j<=V;j++){const th=j/V*Math.PI,row=[];for(let i=0;i<=U;i++){const ph=i/U*Math.PI*2,k=1+(rnd?(rnd()-.5)*.28:0);row.push([cx+r*k*(o.sx||1)*Math.sin(th)*Math.cos(ph),cy+r*k*(o.sx||1)*Math.sin(th)*Math.sin(ph),cz+r*k*(o.sz||1)*Math.cos(th)])}pt.push(row)}
 for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=pt[j][i],b=pt[j][i+1],c=pt[j+1][i+1],d=pt[j+1][i];
  const m=[(a[0]+c[0])/2-cx,(a[1]+c[1])/2-cy,(a[2]+c[2])/2-cz],l=Math.hypot(...m)||1;
  const sh=o.shade?o.shade:.0,t=.78+.22*(m[2]/l);this.q([a,b,c,d],[m[0]/l,m[1]/l,m[2]/l],col,[t,t,t,t].map(v=>Math.min(1,v+sh)),sf)}};
Batch.prototype.mesh=function(THREE,mat,cast,recv){
 const g=new THREE.BufferGeometry;
 g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.p),3));
 g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(this.n),3));
 g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(this.c),3));
 g.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(this.a),1));
 g.setAttribute('sf',new THREE.BufferAttribute(new Float32Array(this.s),3));
 g.setIndex(new THREE.BufferAttribute(this.p.length/3>65000?new Uint32Array(this.i):new Uint16Array(this.i),1));
 g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.castShadow=!!cast;m.receiveShadow=recv!==false;return m};

/* ------------------------------------------------------------------ palette */
const K={wall:C(0xe8e5de),wallD:C(0xcfcbc3),wood:C(0xc7a074),woodD:C(0x8b6a47),steel:C(0xb9bdc0),steelD:C(0x3a3f44),black:C(0x1c1f22),
 white:C(0xf2f1ee),fabric:C(0x353a42),fabricB:C(0x4a6b86),fabricR:C(0x9a4a3f),fabricG:C(0x5d7b62),carpet:C(0x676c74),carpetB:C(0x5b6672),
 stone:C(0x2a2c2f),tile:C(0xdad7d0),tileD:C(0xb7b4ad),marble:C(0xd2cec6),hpl:C(0x5f7f82),green:C(0x3f6b47),green2:C(0x5a8a50),pot:C(0xd8d5ce),
 screenOn:C(0x3a6fb0),screenW:C(0xdfe6ee),screenD:C(0x16202c),brass:C(0xa8895a),lift:C(0xaeb2b6),amber:C(0xffb347),ceil:C(0xf3f2ef),panel:C(0xffffff)};
const SR=SF(.62),SG=SF(.35),SM=SF(.28,.85),SF_=SF(.9),SP=SF(.2),SGl=SF(.1,.1),SE=(e)=>SF(.5,0,e);

/* ------------------------------------------------------------------ the building: modelled furniture, light computed ahead, unpacked here */
const AGX=`vec3 agx(vec3 v){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=a*v;v=clamp(log2(max(v,1e-9)),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
 float l;v=pow(max(v,0.),vec3(1.22));l=dot(v,vec3(.2126,.7152,.0722));v=l+1.18*(v-l);const mat3 b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=b*v;return pow(max(v,0.),vec3(2.2));}`;
const EXPO=1.6,EXPS=1.45,TX={};
const TP={};const album=k=>TP[k]||(TP[k]=fetch(k==='S'?'f/TS.bin?v=1228a':'../tour/f/T.bin?v=1227c').then(r=>{if(!r.ok)throw Error('T');return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true);return{b,o:4+n,x:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))}}).catch(e=>{delete TP[k];throw e}));
async function bitmap(u,k='T'){const a=await album(k),e=a.x[u.slice(2)];if(!e)throw Error(u);return createImageBitmap(new Blob([new Uint8Array(a.b,a.o+e[0],e[1])],{type:'image/webp'}))}
const pic=(THREE,f,srgb,k='T')=>TX[k+f+srgb]||(TX[k+f+srgb]=bitmap('t/'+f,k).then(im=>{const t=new THREE.Texture(im);t.encoding=srgb?THREE.sRGBEncoding:THREE.LinearEncoding;t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.y=-1;t.offset.y=1;t.anisotropy=8;t.needsUpdate=true;t.keep=1;return t}).catch(e=>{delete TX[k+f+srgb];throw e}));
const HAZE='vec3 hz=vec3(.617,.701,.760);float hd=distance(cameraPosition,vWp);gl_FragColor.rgb=mix(gl_FragColor.rgb,hz,clamp(smoothstep(270.,900.,hd)*.92+smoothstep(700.,900.,hd)*.08,0.,1.));';
function patch(THREE,M,mode,U,hole,far){ // mode L lightmap, T light per vertex, P plain colours per vertex, E screens and lamps, G glass
 const env=THREE.ShaderChunk.envmap_physical_pars_fragment.replace(/(vec3 getIBLRadiance[\s\S]*?inverseTransformDirection\( reflectVec, viewMatrix \);)/,'$1\nreflectVec=normalize(par(reflectVec,vWp));'),lit=mode==='L'||mode==='T'||mode==='P';
 M.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 l2;attribute vec4 irr;attribute vec4 pc;varying vec2 vL2;varying vec4 vIr;varying vec4 vC;varying vec3 vWp;').replace('#include <project_vertex>',`#include <project_vertex>
   ${mode==='L'?'vL2=vec2(l2.x,1.-l2.y);':''}${mode==='T'||mode==='P'?'vIr=irr;':''}${mode==='P'?'vC=pc;':''}vec4 wq=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
   #endif
   vWp=(modelMatrix*wq).xyz;`);
  s.fragmentShader=s.fragmentShader.replace('#include <envmap_physical_pars_fragment>',env).replace('#include <common>','#include <common>\nvarying vec2 vL2;varying vec4 vIr;varying vec4 vC;varying vec3 vWp;uniform sampler2D lm;uniform float K,ex,bo;uniform vec3 bn,bx,bp;vec3 par(vec3 d,vec3 p){if(bo<.5)return d;vec3 a=(bx-p)/d,b=(bn-p)/d,m=max(a,b);float t=min(min(m.x,m.y),m.z);return p+d*max(t,0.)-bp;}'+AGX)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>'+(hole?`\nif(vWp.x>${hole[0].toFixed(3)}&&vWp.x<${hole[3].toFixed(3)}&&-vWp.z>${hole[1].toFixed(3)}&&-vWp.z<${hole[4].toFixed(3)}&&vWp.y<${hole[5].toFixed(3)})discard;`:'')+(mode==='P'?'\nroughnessFactor=vC.a;diffuseColor.rgb*=pow(vC.rgb,vec3(2.2));':''))
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>'+(mode==='P'?'\nmetalnessFactor=vIr.a;':''))
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
   reflectedLight.directDiffuse=vec3(0.);reflectedLight.directSpecular=vec3(0.);${lit?`vec3 E=${mode==='L'?'texture2D(lm,vL2).rgb':'vIr.rgb'};E=(exp(E*K)-1.)/8.;reflectedLight.indirectDiffuse=E*material.diffuseColor;reflectedLight.indirectSpecular*=max(step(roughnessFactor,.12),clamp(dot(E,vec3(.33))*1.5,.05,1.));`:'reflectedLight.indirectDiffuse=vec3(0.);'}`)
   .replace('#include <output_fragment>',`${mode==='G'?'float fr=.05+.5*pow(1.-abs(dot(normalize(vViewPosition),normal)),4.);outgoingLight=reflectedLight.indirectSpecular*(fr/.06)*.45;diffuseColor.a=clamp(fr+.02,0.,1.);outgoingLight/=max(diffuseColor.a,.05);':''}gl_FragColor=vec4(agx(outgoingLight*ex),${mode==='G'?'diffuseColor.a':'1.'});${far&&mode!=='G'?HAZE:''}`)};
 M.customProgramCacheKey=()=>'mz'+mode+(hole||'')+(far?'s':'');return M}
const keepClear=[[3,9],[12,18],[20.2,24.6],[35.4,39.8],[42,48],[51,57]].map(([a,b])=>[a,-9.6,b,-8.5]).concat([[18.4,-9,20,-8.4],[40,-9,41.6,-8.4],[26.5,-6.85,27.8,-6.45],[25.8,-6.8,26.1,-6.4],[33.9,-6.8,34.2,-6.4],[63.1,-9.4,63.9,-8.6],[24.1,-7.1,24.3,-6.9],[25.3,-7.1,25.5,-6.9],[34.5,-7.1,34.7,-6.9],[35.7,-7.1,35.9,-6.9]]);
async function make(THREE,ctx,id,P,slot){
 const h=P.h,b0=P.b,buf=P.buf,fl=h.fl,root=new THREE.Group,G=new THREE.Group;G.rotation.x=-Math.PI/2;root.add(G);
 // pictures: finishes are shared by both floors, light and reflections belong to one
 const S_=fl==='S',ak=S_?'S':'T',T=h.mats.map(()=>({})),lmP=S_?fetch('f/lm'+(ctx.small?2:4)+'.webp?v=1228a').then(r=>r.blob()).then(b=>createImageBitmap(b)):bitmap(`t/F${fl}_lm.webp`),prP=h.probes.map(p=>bitmap(`t/F${fl}_${p[0]}.webp`,ak));
 await Promise.all(h.mats.map(async(m,i)=>{const[a,n,r]=await Promise.all([m.t?pic(THREE,m.t,true,ak):0,m.n?pic(THREE,m.n,false,ak):0,m.rm?pic(THREE,m.rm,false,ak):0]);T[i]={a,n,r}}));
 const lm=new THREE.Texture(await lmP);lm.flipY=false;lm.generateMipmaps=true;lm.minFilter=THREE.LinearMipmapLinearFilter;lm.anisotropy=4;lm.needsUpdate=true;await slot();
 const K=h.k,PB={},rts=[],cv=document.createElement('canvas'),iw=512,ih=256;cv.width=iw;cv.height=ih;const c2=cv.getContext('2d',{willReadFrequently:true}),lut=new Uint16Array(256);for(let i=0;i<256;i++)lut[i]=THREE.DataUtils.toHalfFloat((Math.exp(i/255*K)-1)/8);const one=THREE.DataUtils.toHalfFloat(1);
 for(let q=0;q<h.probes.length;q++){const[n,p,b]=h.probes[q],im=await prP[q];c2.drawImage(im,0,0,iw,ih);im.close&&im.close();const px=c2.getImageData(0,0,iw,ih).data,hf=new Uint16Array(iw*ih*4);
  for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){const s=((ih-1-y)*iw+x)*4,d=(y*iw+x)*4;hf[d]=lut[px[s]];hf[d+1]=lut[px[s+1]];hf[d+2]=lut[px[s+2]];hf[d+3]=one}
  const t=new THREE.DataTexture(hf,iw,ih,THREE.RGBAFormat,THREE.HalfFloatType);t.mapping=THREE.EquirectangularReflectionMapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;const rt=ctx.pm.fromEquirectangular(t);t.dispose();rts.push(rt);
  const v=(a,b,c)=>new THREE.Vector3(a,c,-b);PB[n]={env:rt.texture,bn:{value:new THREE.Vector3(b[0],0,-b[3])},bx:{value:new THREE.Vector3(b[2],3.2,-b[1])},bp:{value:v(...p)}};await slot()}
 if(PB.lift){const L=PB.lift,o=new THREE.Vector3(2.7,0,0);PB.lift2={env:L.env,bn:{value:L.bn.value.clone().add(o)},bx:{value:L.bx.value.clone().add(o)},bp:{value:L.bp.value.clone().add(o)}}}
 const G0={lm:{value:lm},K:{value:K},ex:{value:S_?EXPS:EXPO}},MC={};
 const material=(i,pb,box)=>{const k=i+pb+box;if(MC[k])return MC[k];const m=h.mats[i],t=T[i],p=PB[pb]||PB.lobby||PB.yard;
  const M=new THREE.MeshStandardMaterial({color:m.col&&m.k!=='P'?new THREE.Color(...m.col):0xffffff,roughness:m.ro==null?.5:m.ro,metalness:m.me||0,envMap:p.env,side:THREE.DoubleSide,clippingPlanes:[ctx.plane]});if(S_)M.toneMapped=false;
  if(m.name==='ceiltile'||m.name==='plaster')M.side=THREE.FrontSide;
  if(t.a&&m.k!=='E')M.map=t.a;if(t.n&&m.ns!==0){M.normalMap=t.n;M.normalScale.set(m.ns,-m.ns)}if(t.r)M.roughnessMap=M.metalnessMap=t.r;if(m.cut){M.alphaTest=.5;M.alphaToCoverage=true}
  if(m.k==='E'){M.color.set(0x040404);M.roughness=.2;M.emissive=t.a?new THREE.Color(1,1,1):new THREE.Color(...m.col);if(t.a)M.emissiveMap=t.a;M.emissiveIntensity=t.a?1.0:Math.min(m.e,7)*.8}
  if(m.k==='G'){M.color.set(0);M.transparent=true;M.depthWrite=false;M.roughness=.04}
  return MC[k]=patch(THREE,M,m.k,{...G0,bn:p.bn,bx:p.bx,bp:p.bp,bo:{value:box?1:0}},box&&h.hole&&m.k!=='L'&&/^(lounge|lobby)$/.test(pb)?h.hole:0,S_)};
 // geometry
 const SYN={hyd:'FIRE HYDRANT',golf:'GOLF CAR',ct:'COOLING TOWERS',gen:'SITE GENERATORS',trafo:'TRANSFORMERS',dock:'DOCKS',mon:'FOAM',shw:'SAFETY'},sy_=(q,n)=>!S_?q.sy:n&&n[0]!=='@'?SYN[n]||null:/^BLD/.test(q.sy)?q.sy:q.sy==='GATE'?'ARM BARRIER & ROAD BLOCKER SYSTEM':SYN[q.sy]||(D_[q.sy]?q.sy:null),D_=window.D.sys;
 const items=[],inst=[],bg=new THREE.Group;bg.visible=false;G.add(bg);
 const areaOf=(x,y)=>y<12?(x<21.7?'lounge':x<38?'lobby':'cafe'):y<15?'corr':x<20?'west':x>40?'east':x>29.6?'wc':x>24?'lift':'stair';
 const by=h.protos.map(()=>[]);h.places.forEach(p=>{if(!p[6])by[p[0]].push(p)});
 const geos=[];for(let i=0;i<h.protos.length;i++){const Q=h.protos[i];let R=0;const box=new THREE.Box3;
  geos.push(Q.parts.map((q,j)=>{const g=new THREE.BufferGeometry,kd=h.mats[q.m].k;g.setAttribute('position',new THREE.BufferAttribute(P.pos[i][j],3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(buf,b0+q.nor,q.n*4),4,true));
   if(q.uv!=null)g.setAttribute('uv',new THREE.BufferAttribute(P.uvs[i][j],2));if(q.l2!=null)g.setAttribute('l2',new THREE.BufferAttribute(new Uint16Array(buf,b0+q.l2,q.n*2),2,true));if(q.irr!=null)g.setAttribute('irr',new THREE.BufferAttribute(new Uint8Array(buf,b0+q.irr,q.n*4),4,true));if(q.col!=null)g.setAttribute('pc',new THREE.BufferAttribute(new Uint8Array(buf,b0+q.col,q.n*4),4,true));
   g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf,b0+q.idx,q.c),1));const lo=q.lo,sp=q.sp;g.boundingBox=new THREE.Box3(new THREE.Vector3(...lo),new THREE.Vector3(lo[0]+sp[0],lo[1]+sp[1],lo[2]+sp[2]));g.boundingSphere=g.boundingBox.getBoundingSphere(new THREE.Sphere);box.union(g.boundingBox);
   let g2=null;if(q.idx2!=null){g2=new THREE.BufferGeometry;for(const k in g.attributes)g2.setAttribute(k,g.attributes[k]);g2.setIndex(new THREE.BufferAttribute(new Uint32Array(buf,b0+q.idx2,q.c2),1));g2.boundingBox=g.boundingBox;g2.boundingSphere=g.boundingSphere}let g3=null;if(q.idx3!=null){g3=new THREE.BufferGeometry;for(const k in g.attributes)g3.setAttribute(k,g.attributes[k]);g3.setIndex(new THREE.BufferAttribute(new Uint32Array(buf,b0+q.idx3,q.c3),1));g3.boundingBox=g.boundingBox;g3.boundingSphere=g.boundingSphere}const L_=e=>{const o=new THREE.BufferGeometry;o.setAttribute('position',new THREE.BufferAttribute(e.f,3));o.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(buf,b0+e.nor,e.n*4),4,true));o.setAttribute('irr',new THREE.BufferAttribute(new Uint8Array(buf,b0+e.irr,e.n*4),4,true));o.setAttribute('pc',new THREE.BufferAttribute(new Uint8Array(buf,b0+e.col,e.n*4),4,true));o.setIndex(new THREE.BufferAttribute(new Uint32Array(buf,b0+e.idx,e.c),1));o.boundingBox=g.boundingBox;o.boundingSphere=g.boundingSphere;return o};if(q.mid){g2=L_(q.mid);g3=L_(q.far)}return{g,g2,g3,q}}));geos[i].sph=box.getBoundingSphere(new THREE.Sphere);await slot()}
 const order=(m,kd)=>{if(kd==='G')m.renderOrder=3;return m},mtx=p=>new THREE.Matrix4().makeTranslation(p[1],p[2],p[3]).multiply(new THREE.Matrix4().makeRotationZ(p[4]*Math.PI/180)).multiply(new THREE.Matrix4().makeScale(p[5],p[5],p[5]));
 for(let i=0;i<h.protos.length;i++){const Q=h.protos[i],n=Q.n;
  if(n[0]==='@'){for(const{g,q}of geos[i]){const m=order(new THREE.Mesh(g,material(q.m,n.slice(1),n!=='@out'&&!S_)),h.mats[q.m].k);m.userData={sy:sy_(q,n),base:m.material};if(n==='@out'&&!S_)bg.add(m);else{G.add(m);items.push(m)}}continue}
  const pl=by[i];if(!pl.length)continue;const area=S_?'yard':areaOf(pl[0][1],pl[0][2]),M=pl.map(mtx),a0=new THREE.InstancedBufferAttribute(new Float32Array(pl.length*16),16),a1=new THREE.InstancedBufferAttribute(new Float32Array(pl.length*16),16);a0.setUsage(THREE.DynamicDrawUsage);a1.setUsage(THREE.DynamicDrawUsage);const a2=S_?new THREE.InstancedBufferAttribute(new Float32Array(pl.length*16),16):null;a2&&a2.setUsage(THREE.DynamicDrawUsage);
  const e={n:pl.length,M,s:M.map(m=>geos[i].sph.clone().applyMatrix4(m)),a0,a1,a2,l0:[],l1:[],l2:[],big:/^(tree|palm)/.test(n)?1:0};M.forEach((m,k)=>m.toArray(a0.array,k*16));
  for(const{g,g2,g3,q}of geos[i]){const mt=material(q.m,area,false);const add=(gg,att,L)=>{const m=order(new THREE.InstancedMesh(gg,mt,0),h.mats[q.m].k);m.instanceMatrix=att;m.count=att===a0?pl.length:1;m.frustumCulled=false;m.userData={sy:sy_(q,n),base:mt};G.add(m);items.push(m);L.push(m)};add(g,a0,e.l0);add(g2||g,a1,e.l1);if(a2)add(g3||g2||g,a2,e.l2)}
  a1.array.set(a0.array.subarray(0,16));a2&&a2.array.set(a0.array.subarray(0,16));inst.push(e);await slot()}
 // only what the eye can see is drawn, and far pieces use a lighter model
 const FR=new THREE.Frustum,PM=new THREE.Matrix4,C=new THREE.Vector3,near=S_?(ctx.small?9:20):ctx.small?6:10,mid=S_?(ctx.small?30:62):1e9;
 const cull=cam=>{PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(G.matrixWorld);FR.setFromProjectionMatrix(PM);C.setFromMatrixPosition(cam.matrixWorld);C.set(C.x,-C.z,C.y);const f=1/cam.projectionMatrix.elements[5];
  for(const e of inst){let a=0,b=0,z=0;for(let k=0;k<e.n;k++){const s=e.s[k];if(!FR.intersectsSphere(s))continue;const d=s.center.distanceTo(C)-s.radius;if(s.radius<d*f*.0045)continue;if(d<near)e.M[k].toArray(e.a0.array,16*a++);else if(d<mid)e.M[k].toArray(e.a1.array,16*b++);else e.M[k].toArray(e.a2.array,16*z++)}
   e.a0.needsUpdate=e.a1.needsUpdate=true;if(e.a2){e.a2.needsUpdate=true;for(const m of e.l2){m.count=z;m.visible=z>0}}for(const m of e.l0){m.count=a;m.visible=a>0}for(const m of e.l1){m.count=b;m.visible=b>0}}};
 // doors
 const doors=h.doors.map(d=>{const r=d.r*Math.PI/180,o={x:d.x,y:d.y,r,t:0,k:d.k,w:d.w,h:2.1,z:0,to:d.to,kind:S_?d.kind||undefined:d.kind,lv:[],own:1},M0=new THREE.Matrix4().makeTranslation(d.x,d.y,0).multiply(new THREE.Matrix4().makeRotationZ(r));
  for(const[pi,s]of d.lv)for(const{g,q}of geos[pi]){const m=order(new THREE.Mesh(g,material(q.m,areaOf(d.x,d.y-.2),false)),h.mats[q.m].k),X=S_?mtx(h.places.find(p=>p[0]===pi&&p[6]==='leaf'&&Math.hypot(p[1]-d.x,p[2]-d.y)<1.6)):d.k==='slide'?M0.clone():M0.clone().multiply(new THREE.Matrix4().makeTranslation(-s*d.w,0,0));m.matrixAutoUpdate=false;m.matrix.copy(X);m.userData={sy:sy_(q,''),base:m.material,leaf:[d.k==='slide'?'slide':'leaf',s,X]};G.add(m);items.push(m);o.lv.push(m)}
  return o});
 // bilingual door plates
 for(const[ar,en,x,y,z,w,hh,f]of h.signs){if(w<.05)continue;const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*hh/w);const g=c.getContext('2d'),H=c.height;g.fillStyle='#17151f';g.fillRect(0,0,512,H);g.fillStyle='#b8a9e8';g.fillRect(0,H-5,512,5);ctx.mz(g,H*.5,H*.5,H*.33,'#b8a9e8');
  g.textAlign='right';g.fillStyle='#fff';const mw=512-H*1.05,ff='"IBM Plex Sans Arabic",Tahoma,sans-serif',fit=(t,s,wt)=>{do{g.font=`${wt} ${s}px ${ff}`;s-=2}while(g.measureText(t).width>mw&&s>10)};g.direction='rtl';fit(ar,H*.36,700);g.fillText(ar,494,H*.48);g.direction='ltr';g.fillStyle='#cfc6ee';fit(en,H*.24,500);g.fillText(en,494,H*.80);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),new THREE.MeshBasicMaterial({map:t,toneMapped:false,clippingPlanes:[ctx.plane]})),gr=new THREE.Group;m.rotation.x=Math.PI/2;gr.rotation.z=f==='N'?Math.PI:0;gr.position.set(x,y,z);gr.add(m);G.add(gr)}
 const W0=h.walk,wk={...W0,u:P.walk,doors:[]};root.updateMatrixWorld(true);
 if(S_){// golf cars are loose: each one can be driven
  const carts=[],sh=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,6,32,32,32);r.addColorStop(0,'rgba(8,9,16,.62)');r.addColorStop(.55,'rgba(8,9,16,.42)');r.addColorStop(1,'rgba(8,9,16,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})(),shM=new THREE.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false,toneMapped:false,clippingPlanes:[ctx.plane],polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),shG=new THREE.PlaneGeometry(3.5,1.9);
  for(const p of h.places)if(p[6]==='cart'){const g=new THREE.Group;for(const{g:ge,g2,q}of geos[p[0]]){const m=order(new THREE.Mesh(ge,material(q.m,'yard',false)),h.mats[q.m].k);m.userData={sy:'GOLF CAR',base:m.material};g.add(m);items.push(m)}const s=new THREE.Mesh(shG,shM);s.position.z=.018;s.renderOrder=1;g.add(s);G.add(g);carts.push({g,x:p[1],y:p[2],z:p[3],h:(p[4]+180)*Math.PI/180,v:0})}
  const wk={...h.walk,u:P.walk,doors:[]},LV=h.level;root.updateMatrixWorld(true);
  return{baked:1,campus:1,root,G,items,walls:[],caps:[],env:PB.yard.env,rt:{dispose(){rts.forEach(r=>r.dispose())}},lab:new THREE.MeshStandardMaterial,z:ctx.z,ev:lm,doors,wk,ex:1,ek:4.18,cp:[-58,-6.2,1.7],cull,carts,level:(x,y)=>{for(const l of LV)if(x>l[0]&&x<l[2]&&y>l[1]&&y<l[3])return l[4];return 0}}}
 const to=fl===1?'Z12':'Z11';
 return{baked:1,root,G,items,walls:[],caps:[],env:PB.lobby.env,rt:{dispose(){rts.forEach(r=>r.dispose())}},lab:new THREE.MeshStandardMaterial,z:ctx.z,ev:lm,doors,wk,ex:1,ek:4.18,cp:[30,13.5,1.7],bg,cull,
  win:{x:30,y:-.02,r:Math.PI,w:29.9,h:3.1,z:0,to:'Z10',lv:[],t:1,k:'win'},winE:{x:-116,y:-21.46,r:Math.PI,z:fl===1?0:FLH,lv:[]},
  lifts:doors.filter(d=>d.kind==='lift'),slow:(x,y)=>x>20.2&&x<23.6&&y>17.2,rise:fl===1?4.2:-4.2,shift:(x,y)=>y>20.8&&y<22.3&&x>20&&x<23.7&&(fl===1?x>21.96:x<21.94)?to:null,
  level:(x,y)=>{if(x<20.2||x>23.6||y<17.4||y>22.3)return 0;const k=Math.min(1,(y-17.4)/3.36)*2.1;return fl===1?(x<21.95||k>=2.1?k:4.2-k):(x>21.95||k>=2.1?-k:k-4.2)}}}
const FY_=-9.6;function shell(){}

window.OFFICE={make};
})();