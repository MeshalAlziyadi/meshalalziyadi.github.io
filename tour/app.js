// Facility 3D viewer. Models: z/Z1.js to z/Z10.js. Texts and design duties: data.js
const PK={};window.V3D=(id,d)=>{PK[id]=d};
{
const D=window.D,$=i=>document.getElementById(i),view=$('view'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TX={ar:{wk:'امش داخل المنشأة',wx:'اطلع للمجسم',h1:'امش بالأسهم أو WASD، واسحب الشاشة عشان تلتفت. الأبواب تفتح لما تقرّب.',h2:'امش بالدائرة، واسحب الشاشة عشان تلتفت. الأبواب تفتح لما تقرّب.',gd:'جولة موجهة',gx:'إيقاف الجولة',ls:'كل الأنظمة',lo:'المظهر الرسمي',ln:'المظهر العادي',lg:'English',fs:'ملء الشاشة',cut:'مستوى القص',top:'مسقط علوي',lb:'الأسماء',ms:'قياس',rs:'إعادة الضبط',x:'إغلاق',iso:'اعزل النظام',all:'أظهر الكل',pv:'السابق',nx:'التالي',ft:'نموذج لمنشأة مرجعية. القدرات من التصميم الأولي، وليست للتنفيذ.',q:'ابحث: تشيلر، UPS، مضخة',none:'ما فيه نظام بهذا الاسم. جرّب كلمة أقصر.',load:'جاري تحميل',mb:'ميقا',m:'م',err:'تعذر تحميل المجسم. تأكد من اتصالك وحدّث الصفحة.',gl:'المتصفح لا يدعم العرض ثلاثي الأبعاد.',tag:'الرمز',qty:'العدد',duty:'القدرة لكل وحدة',kw:'المحرك أو الكهرباء لكل وحدة',ku:'ك.و',add:'أضافها التصميم',m1:'اضغط على نقطتين في المجسم',to:'انتقل إلى ',can:'مجسم المنشأة. اسحب للتدوير، أو استخدم الأسهم وعلامتي + و −',zs:'مناطق المنشأة',ti:'عارض المنشأة 3D'},
en:{wk:'Walk inside',wx:'Back to the model',h1:'Walk with the arrow keys or WASD, drag to look around. Doors open as you approach.',h2:'Walk with the pad, drag to look around. Doors open as you approach.',gd:'Guided tour',gx:'Stop tour',ls:'All systems',lo:'Official look',ln:'Normal look',lg:'العربية',fs:'Full screen',cut:'Cut level',top:'Top view',lb:'Labels',ms:'Measure',rs:'Reset',x:'Close',iso:'Isolate system',all:'Show all',pv:'Previous',nx:'Next',ft:'Model of a reference facility. Duties come from the preliminary design, not for construction.',q:'Search: chiller, UPS, pump',none:'No system with this name. Try a shorter word.',load:'Loading',mb:'MB',m:'m',err:'The model did not load. Check your connection and refresh the page.',gl:'This browser does not support 3D graphics.',tag:'Tag',qty:'Quantity',duty:'Duty, each',kw:'Motor or input, each',ku:'kW',add:'Added by the design',m1:'Click two points on the model',to:'Go to ',can:'Facility model. Drag to rotate, or use the arrow keys and + and −',zs:'Facility areas',ti:'Facility 3D viewer'}};
let L='ar',look='normal';try{L=localStorage.getItem('v3d-lang')==='en'?'en':'ar';look=localStorage.getItem('tour-look')||'normal'}catch(e){}
const tx=k=>TX[L][k],keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},name=o=>L==='ar'?o.ar:o.en;
const byId=Object.fromEntries(D.zones.map(z=>[z.id,z])),all=D.zones.flatMap(z=>z.tags.filter(t=>t[0][0]!=='>').map(t=>({z:z.id,id:t[0]})));
let zone=null,Z=null,sel=null,guide=0,tok=0,els=[],iso=false,dirty=true,cutY=99,meas=null,fly=null,W=0,H=0;

let R;try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){$('load').firstElementChild.textContent=tx('gl');throw e}
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=THREE.ACESFilmicToneMapping;
const S=new THREE.Scene,cam=new THREE.PerspectiveCamera(38,1,.5,600),C=new THREE.OrbitControls(cam,$('gl'));
C.enableDamping=!still;C.dampingFactor=.09;C.maxPolarAngle=2.3;C.zoomToCursor=true;C.addEventListener('change',()=>dirty=true);C.addEventListener('start',()=>{fly=null;if(guide)stop()});
const plane=new THREE.Plane(new THREE.Vector3(0,-1,0),99);
const key=new THREE.DirectionalLight(0xfff4e2,1.15);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=3;S.add(key,key.target);
const pm=new THREE.PMREMGenerator(R);

// one material for every painted or metal surface: colour, roughness, metalness and glow come from the vertices
const U={bn:{value:new THREE.Vector3},bx:{value:new THREE.Vector3},bp:{value:new THREE.Vector3},bo:{value:0},ev:{value:null},ex:{value:1},em:{value:4.18}};
const BOX='uniform vec3 bn;uniform vec3 bx;uniform vec3 bp;uniform float bo;vec3 par(vec3 d,vec3 p){if(bo<.5)return d;vec3 a=(bx-p)/d,b=(bn-p)/d,m=max(a,b);float t=min(min(m.x,m.y),m.z);return p+d*t-bp;}';
const ENV=THREE.ShaderChunk.envmap_physical_pars_fragment.replace(/(vec3 getIBLRadiance[\s\S]*?inverseTransformDirection\( reflectVec, viewMatrix \);)/,'$1\nreflectVec=normalize(par(reflectVec,vWp));');
function mat(extra){const m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,clippingPlanes:[plane],...extra});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;attribute vec3 sf;varying float vAo;varying vec3 vSf;varying vec3 vWp;varying vec3 vWn;').replace('#include <project_vertex>','#include <project_vertex>\nvAo=ao;vSf=sf;vWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normalize(mat3(modelMatrix)*objectNormal);');
 Object.assign(s.uniforms,U);s.fragmentShader=s.fragmentShader.replace('#include <envmap_physical_pars_fragment>',ENV).replace('#include <common>','#include <common>\n'+BOX+'\nvarying float vAo;varying vec3 vSf;varying vec3 vWp;varying vec3 vWn;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}')
 .replace('#include <color_fragment>','vec3 bc=pow(vColor.rgb,vec3(2.2));float g=ns(vWp*2.3)*.6+ns(vWp*9.)*.4;bc*=.965+.07*g;float up=smoothstep(.55,.95,normalize(vWn).y)*(1.-vSf.y*.7);bc=mix(bc,vec3(.30,.27,.22),up*g*.05);diffuseColor.rgb*=bc;')
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vSf.x+(g-.5)*.06,.05,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vSf.y;')
 .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=pow(vColor.rgb,vec3(2.2))*vSf.z*2.2;')
 .replace('#include <aomap_fragment>','float A=mix(.28,1.,vAo);reflectedLight.indirectDiffuse*=A;reflectedLight.indirectSpecular*=mix(.45,1.,vAo);reflectedLight.directDiffuse*=mix(.6,1.,vAo);')};return m}
const solid=mat({envMapIntensity:1}),solidF=mat({envMapIntensity:1,side:THREE.FrontSide}),glass=new THREE.MeshStandardMaterial({color:0xbfdcdc,transparent:true,opacity:.2,roughness:.06,metalness:0,depthWrite:false,side:THREE.DoubleSide,clippingPlanes:[plane]});
const ghost=new THREE.MeshBasicMaterial({color:0x8fa09a,transparent:true,opacity:.07,depthWrite:false,clippingPlanes:[plane]});
const glow=new THREE.MeshBasicMaterial({color:0xf2b705,transparent:true,opacity:.26,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:[plane]});
function surf(m,fl){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform sampler2D ev;uniform float ex;uniform float em;'+BOX+'float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}vec3 tn(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}')
 .replace('#include <map_fragment>','#include <map_fragment>\nfloat fd=1.-smoothstep(4.,16.,distance(cameraPosition,vWp));float g1=ns(vWp*38.)*.5+ns(vWp*95.)*.5;diffuseColor.rgb*=1.+(g1-.5)*.085*fd;'+(fl?'vec3 vd=normalize(vWp-cameraPosition);if(vd.y<0.){vec3 wv=vec3(ns(vWp*2.1)-.5,0.,ns(vWp*2.1+9.)-.5)*.035;vec3 rd=reflect(vd,normalize(vec3(wv.x,1.,wv.z)));rd=normalize(par(rd,vWp));vec2 q=vec2(.5+atan(rd.z,rd.x)/6.2831853,.5+asin(clamp(rd.y,-1.,1.))/3.14159265);vec3 r=textureLod(ev,q,1.6+2.4*smoothstep(0.,1.,-vd.y)).rgb;r=(exp(r*em)-1.)/8.*ex;float fr=.035+.60*pow(1.+vd.y,4.);diffuseColor.rgb=diffuseColor.rgb*(1.-fr*.6)+tn(r)*fr;}':''))};m.customProgramCacheKey=()=>'surf'+fl;return m}
const poche=new THREE.MeshBasicMaterial({color:0x23282b,side:THREE.DoubleSide,toneMapped:false});
const bare=new THREE.MeshBasicMaterial({color:0x7c8783,toneMapped:false,clippingPlanes:[plane]});
R.localClippingEnabled=true;

const tex=(u,srgb=true)=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{const t=new THREE.Texture(i);t.encoding=srgb?THREE.sRGBEncoding:THREE.LinearEncoding;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;ok(t)};i.onerror=no;i.src=u});
const script=id=>PK[id]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='z/'+id+'.js';s.onload=()=>PK[id]?ok():no();s.onerror=()=>{s.remove();no()};document.head.append(s)});
const pause=()=>new Promise(r=>setTimeout(r,20));
let offP=null;const loadOffice=()=>window.OFFICE?Promise.resolve():offP||(offP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='office.js';s.onload=ok;s.onerror=()=>{offP=null;no()};document.head.append(s)}));

function hall(G,d){const g=new THREE.Group;g.position.set(d.x,d.y,0);g.rotation.z=d.r;G.add(g);const w=1.12,dp=2.5,hh=2.35,y0=.075,q=(a,b,c,e,k)=>{const s=new THREE.BufferGeometry;s.setAttribute('position',new THREE.BufferAttribute(new Float32Array([...a,...b,...c,...e]),3));s.setAttribute('color',new THREE.BufferAttribute(new Float32Array(k.flatMap(v=>[v,v*.985,v*.95])),3));s.setIndex([0,1,2,0,2,3]);const m=new THREE.Mesh(s,hallM);g.add(m);return m};
 q([-w,y0,0],[w,y0,0],[w,dp,0],[-w,dp,0],[.30,.30,.44,.44]);q([-w,y0,hh],[w,y0,hh],[w,dp,hh],[-w,dp,hh],[.7,.7,.85,.85]);q([-w,y0,0],[-w,dp,0],[-w,dp,hh],[-w,y0,hh],[.5,.62,.8,.66]);q([w,y0,0],[w,dp,0],[w,dp,hh],[w,y0,hh],[.5,.62,.8,.66]);q([-w,dp,0],[w,dp,0],[w,dp,hh],[-w,dp,hh],[1.4,1.4,1.4,1.4]);q([-.5,1.0,hh-.01],[.5,1.0,hh-.01],[.5,1.25,hh-.01],[-.5,1.25,hh-.01],[1.4,1.4,1.4,1.4]);
 const c=document.createElement('canvas');c.width=1024;c.height=560;const m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),toneMapped:false}),s=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.93),m);m.map.encoding=THREE.sRGBEncoding;s.rotation.set(Math.PI/2,0,0);s.position.set(0,dp-.02,1.55);
 const z=byId[d.to]||{ar:'',en:'',img:''},x=c.getContext('2d'),im=new Image;const dr=()=>{x.fillStyle='#14201b';x.fillRect(0,0,1024,560);if(im.width){const k=Math.max(1024/im.width,340/im.height);x.save();x.beginPath();x.rect(0,0,1024,340);x.clip();x.drawImage(im,512-im.width*k/2,170-im.height*k/2,im.width*k,im.height*k);x.restore()}x.fillStyle='#fff';x.textAlign='center';x.font='700 76px "IBM Plex Sans Arabic",Tahoma';x.direction='rtl';x.fillText(z.ar,512,436);x.direction='ltr';x.font='500 52px "IBM Plex Sans Arabic",Tahoma';x.fillText(z.en,512,516);m.map.needsUpdate=true;dirty=true};im.onload=dr;dr();im.src=z.img;g.userData.dr=dr;g.visible=false;return g}
const hallM=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false});
async function build(id){
 await script(id);await pause();
 if(PK[id].proc){await loadOffice();const o=OFFICE.make(THREE,{solid,glass,plane,pm,z:byId[id]},id);o.bg.visible=false;return o}
 if(id==='Z10')await loadOffice();
 const P=PK[id],z=byId[id],bin=atob(P.g),u8=new Uint8Array(bin.length);for(let i=0;i<u8.length;i++)u8[i]=bin.charCodeAt(i);
 const raw=fflate.gunzipSync(u8),buf=raw.buffer,o0=raw.byteOffset,n=new DataView(buf,o0).getUint32(4,true),h=JSON.parse(new TextDecoder().decode(raw.subarray(8,8+n))),b=o0+8+n;await pause();
 const root=new THREE.Group,G=new THREE.Group;G.rotation.x=-Math.PI/2;root.add(G);
 const at=await tex(P.a);at.flipY=true;const label=new THREE.MeshStandardMaterial({map:at,roughness:.45,side:THREE.DoubleSide,clippingPlanes:[plane]});label.emissive=new THREE.Color(0xffffff);label.emissiveMap=at;label.emissiveIntensity=.22;
 const attr=(a,T,k,w,norm)=>new T(buf,b+a,k*w);
 const geo=h.protos.map(p=>p.parts.map(q=>{const g=new THREE.BufferGeometry,ps=new Uint16Array(buf,b+q.p,q.n*3),f=new Float32Array(q.n*3);for(let i=0;i<f.length;i++)f[i]=ps[i]/65535*q.s[i%3]+q.lo[i%3];g.setAttribute('position',new THREE.BufferAttribute(f,3));
  const ib=(o,T,it)=>new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new T(buf,b+o,q.n*4),4),it,0,true),x=new THREE.InterleavedBuffer(new Uint8Array(buf,b+q.c,q.n*4),4);
  g.setAttribute('normal',ib(q.nr,Int8Array,3));
  if(q.k==='o'){g.setAttribute('color',new THREE.InterleavedBufferAttribute(x,3,0,true));g.setAttribute('ao',new THREE.InterleavedBufferAttribute(x,1,3,true));g.setAttribute('sf',ib(q.x,Uint8Array,3))}
  if(q.k==='i'){const uv=new Uint16Array(buf,b+q.uv,q.n*4),t=new Float32Array(q.n*2),A=h.atlas;for(let i=0;i<q.n;i++){const r=A.r[uv[i*4+2]];t[i*2]=(r[0]+uv[i*4]/4096*r[2])/A.w;t[i*2+1]=1-(r[1]+(1-uv[i*4+1]/4096)*r[3])/A.h}g.setAttribute('uv',new THREE.BufferAttribute(t,2))}
  g.setIndex(new THREE.BufferAttribute(q.u32?new Uint32Array(buf,b+q.i,q.m):new Uint16Array(buf,b+q.i,q.m),1));g.computeBoundingSphere();return{g,k:q.k}}));
 const items=[];for(const I of h.inst){const p=h.protos[I[0]],M=new THREE.Matrix4().set(...I.slice(1),0,0,0,1),sy=z.keys[p.key]||null;if(id==='Z10'&&window.OFFICE){const q0=geo[I[0]][0],cc=q0&&q0.g.boundingSphere?q0.g.boundingSphere.center.clone().applyMatrix4(M):null;if(OFFICE.inFoot(M.elements[12],M.elements[13])||cc&&OFFICE.inFoot(cc.x,cc.y))continue}for(const q of geo[I[0]]){const m=new THREE.Mesh(q.g,q.k==='o'?solid:q.k==='t'?glass:label);m.matrix.copy(M);m.matrixAutoUpdate=false;m.userData={sy,base:m.material};if(q.k==='o')m.castShadow=m.receiveShadow=true;const lf=/^(leaf|slide)(-?1)$/.exec(p.key);if(lf){m.userData.leaf=[lf[1],+lf[2],M.clone()];m.castShadow=false}if(q.k==='t')m.renderOrder=3;G.add(m);items.push(m)}}
 const walls=[],W0=h.walk,doors=W0.doors.map(d=>({x:d[0],y:d[1],r:d[2]*Math.PI/180,t:0,k:'swing',w:1,h:2.1,to:null,lv:[]}));
 let inj=null;if(id==='Z10'){await loadOffice();inj=OFFICE.yard(THREE,{solid,solidF});inj.meshes.forEach(m=>{G.add(m);items.push(m)});doors.push(inj.door)}
 for(let i=0;i<h.quads.length;i++){const q=h.quads[i],p=q.p,g=new THREE.BufferGeometry,U_=[0,1],V_=[0,1],holes=[],du=[0,1,2].map(k=>p[1][k]-p[0][k]),dv=[0,1,2].map(k=>p[3][k]-p[0][k]),lu=du[0]**2+du[1]**2+du[2]**2,lv=dv[0]**2+dv[1]**2+dv[2]**2;
  if(Math.max(...p.map(a=>a[2]))>2.3)for(const d of doors){const n=[-Math.sin(d.r),Math.cos(d.r)],e=[Math.cos(d.r),Math.sin(d.r)];if(p.some(a=>Math.abs((a[0]-d.x)*n[0]+(a[1]-d.y)*n[1])>.35))continue;const a=[d.x-e[0],d.y-e[1],-.01],b=[d.x+e[0],d.y+e[1],d.h],pr=(c,w,l)=>((c[0]-p[0][0])*w[0]+(c[1]-p[0][1])*w[1]+(c[2]-p[0][2])*w[2])/l,u0=pr(a,du,lu),u1=pr(b,du,lu),v0=pr(a,dv,lv),v1=pr(b,dv,lv),H=[Math.max(0,Math.min(u0,u1)),Math.min(1,Math.max(u0,u1)),Math.max(0,Math.min(v0,v1)),Math.min(1,Math.max(v0,v1))];holes.push(H);U_.push(H[0],H[1]);V_.push(H[2],H[3])}
  if(id==='Z10'&&window.OFFICE&&p.every(a=>a[2]<.6)){const pj=(c,w,l)=>((c[0]-p[0][0])*w[0]+(c[1]-p[0][1])*w[1])/l,A=[0,-400],Bq=[60,OFFICE.FY],u0=pj(A,du,lu),u1=pj(Bq,du,lu),v0=pj(A,dv,lv),v1=pj(Bq,dv,lv);const H=[Math.max(0,Math.min(u0,u1)),Math.min(1,Math.max(u0,u1)),Math.max(0,Math.min(v0,v1)),Math.min(1,Math.max(v0,v1))];if(H[0]<H[1]&&H[2]<H[3]&&lu>0&&lv>0){holes.push(H);U_.push(H[0],H[1]);V_.push(H[2],H[3])}}
  if(id==='Z10'&&window.OFFICE&&p.every(a=>Math.abs(a[1]+9.5)<1.3&&a[2]<3.4)&&Math.abs(du[1])<1e-6&&lu>0){const x0=p[0][0],pu=x=>(x-x0)/du[0],u0=pu(-.5),u1=pu(60.5),H=[Math.max(0,Math.min(u0,u1)),Math.min(1,Math.max(u0,u1)),0,1];if(H[0]<H[1]){holes.push(H);U_.push(H[0],H[1])}}
  U_.sort((a,b)=>a-b);V_.sort((a,b)=>a-b);const ps=[],uv=[],ix=[];for(let a=0;a<U_.length-1;a++)for(let b=0;b<V_.length-1;b++){const u0=U_[a],u1=U_[a+1],v0=V_[b],v1=V_[b+1],mu=(u0+u1)/2,mv=(v0+v1)/2;if(u1-u0<1e-6||v1-v0<1e-6||holes.some(H=>mu>H[0]&&mu<H[1]&&mv>H[2]&&mv<H[3]))continue;const k=ps.length/3;for(const[s,t]of[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]){for(let c=0;c<3;c++)ps.push(p[0][c]+du[c]*s+dv[c]*t);uv.push(s,t)}ix.push(k,k+1,k+2,k,k+2,k+3)}
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(ps),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));g.setIndex(ix);
  const fl=z.room?p.every(a=>a[2]<.05)&&Math.abs(p[2][0]-z.room[0])<.1:true,m=new THREE.MeshBasicMaterial({toneMapped:false,clippingPlanes:[plane]});if(P.q[i])m.map=await tex(P.q[i]);else m.color.setRGB(...q.c).convertLinearToSRGB();if(P.q[i])surf(m,fl&&!!z.room&&id!=='Z10');const o=new THREE.Mesh(g,m);o.userData={sy:null,base:m,fl};G.add(o);walls.push(o)}
 const env=await tex(P.e,false);env.minFilter=THREE.LinearMipmapLinearFilter;env.wrapS=THREE.RepeatWrapping;const cv=document.createElement('canvas'),iw=512,ih=256;cv.width=iw;cv.height=ih;const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(env.image,0,0,iw,ih);const px=c.getImageData(0,0,iw,ih).data,hf=new Uint16Array(iw*ih*4),lut=new Uint16Array(256),one=THREE.DataUtils.toHalfFloat(1);for(let i=0;i<256;i++)lut[i]=THREE.DataUtils.toHalfFloat((Math.exp(i/255*P.k)-1)/8);
 for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){const s=((ih-1-y)*iw+x)*4,d=(y*iw+x)*4;hf[d]=lut[px[s]];hf[d+1]=lut[px[s+1]];hf[d+2]=lut[px[s+2]];hf[d+3]=one}
 const et=new THREE.DataTexture(hf,iw,ih,THREE.RGBAFormat,THREE.HalfFloatType);et.mapping=THREE.EquirectangularReflectionMapping;et.minFilter=et.magFilter=THREE.LinearFilter;et.needsUpdate=true;const rt=pm.fromEquirectangular(et);et.dispose();
 const r=z.room,caps=[];if(r){const t=.25,mk=(w,d,x,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),poche);m.position.set(x,y,0);G.add(m);return m};caps.push([mk(r[0]+2*t,t,r[0]/2,r[1]+t/2),0,1],[mk(r[0]+2*t,t,r[0]/2,-t/2),0,-1],[mk(t,r[1],r[0]+t/2,r[1]/2),1,0],[mk(t,r[1],-t/2,r[1]/2),-1,0]);
  const f=new THREE.Mesh(new THREE.BoxGeometry(r[0]+2*t,r[1]+2*t,.3),poche);f.position.set(r[0]/2,r[1]/2,-.17);G.add(f)}
 // pair the leaves with their doors, then add a short passage behind each hinged door
 const lv=items.filter(m=>m.userData.leaf),e4=(M,i)=>M.elements[12+i];for(const m of lv.filter(m=>m.userData.leaf[0]==='slide')){const M=m.userData.leaf[2],x=e4(M,0)-M.elements[0]*.5*m.userData.leaf[1]*0,y=e4(M,1);let d=doors.find(d=>d.k==='slide'&&Math.hypot(d.x-x,d.y-y)<1.2);if(!d){d={x,y,r:Math.atan2(M.elements[1],M.elements[0]),t:0,k:'slide',w:.95,h:2.3,to:null,lv:[]};doors.push(d)}d.lv.push(m)}
 for(const d of doors)if(d.k==='slide'){const xs=d.lv.map(m=>e4(m.userData.leaf[2],0));d.x=(Math.min(...xs)+Math.max(...xs))/2}
 for(const m of lv.filter(m=>m.userData.leaf[0]==='leaf')){const M=m.userData.leaf[2];let b=1.4,k=null;for(const d of doors){const q=Math.hypot(d.x-e4(M,0),d.y-e4(M,1));if(d.k==='swing'&&q<b){b=q;k=d}}k&&k.lv.push(m)}
 const halls=[];for(const[t,p]of z.tags)if(t[0]==='>'){let b=2.2,k=null;for(const d of doors){const q=Math.hypot(d.x-p[0],d.y-p[1]);if(q<b){b=q;k=d}}if(k&&!k.own){k.to=t.slice(1);if(k.k==='swing'){const hh=hall(G,k);hh.userData.door=k;halls.push(hh)}}}
 const wk={...W0,u:Uint8Array.from(atob(W0.b),c=>c.charCodeAt(0))};if(inj)OFFICE.patchWalk(wk);
 root.updateMatrixWorld(true);return{root,G,items,walls,caps,env:rt.texture,rt,lab:label,z,ev:env,doors,halls,wk,ex:P.x,ek:P.k,cp:h.cp,bo:0}}
function drop(o){if(!o)return;S.remove(o.root);const g=new Set,m=new Set;o.root.traverse(x=>{if(x.geometry)g.add(x.geometry);if(x.material&&![solid,solidF,glass,ghost,glow,poche,bare,hallM].includes(x.material))m.add(x.material)});g.forEach(x=>x.dispose());m.forEach(x=>{x.map&&x.map.dispose();x.dispose()});o.lab.map&&o.lab.map.dispose();o.rt.dispose();o.ev.dispose()}

const v3=(x,y,z)=>new THREE.Vector3(x,z,-y); // plan coordinates (x east, y north, z up) to the scene
const home=()=>{const r=zone.room;if(!r)return{t:v3(0,9,2),p:v3(-34,-46,34)};const a=W/H;if(a<.85){const d=Math.max(r[1]*1.25/a,r[0]*1.2)+11;return{t:v3(r[0]/2,r[1]/2,0),p:v3(r[0]/2-d*.86,r[1]/2-d*.42,d*.95)}}const d=Math.max(r[0]/Math.min(a*1.0,1.75),r[1])*1.34+9;return{t:v3(r[0]/2,r[1]/2-.5,1),p:v3(r[0]/2-d*.42,r[1]/2-d*.92,d*.86)}};
function move(t,p,now){if(now||still){C.target.copy(t);cam.position.copy(p);C.update();fly=null}else fly={t,p,t0:C.target.clone(),p0:cam.position.clone(),s:performance.now()};dirty=true}
function setCut(y,ui){const r=zone.room,m=r?r[2]+.1:14;cutY=y;plane.constant=y;$('cut').min=.6;$('cut').step=.1;$('cut').max=m;if(ui)$('cut').value=y;$('cv').textContent=y>=m-.05?'—':y.toFixed(1)+' '+tx('m');if(Z)Z.caps.forEach(c=>c[0].position.z=Math.min(y,r[2])-.004);dirty=true}
const cut0=()=>zone.room?({Z5:3.1,Z8:9.2}[zone.id]||Math.max(3,zone.room[2]-2.1)):14;

async function go(id,then){
 if(zone&&zone.id===id&&Z){then&&then();return}
 const from=zone&&zone.id;nbDetach();walkOff(true);
 const my=++tok;close();endM();zone=byId[id];head();$('tags').textContent='';els=[];$('lt').textContent=tx('load')+' '+name(zone)+(PK[id]?'':' ('+zone.mb+' '+tx('mb')+')');$('load').classList.remove('off');
 [...$('nv').children].forEach(b=>{const on=b.dataset.z===id;b.classList.toggle('on',on);b.setAttribute('aria-current',on);if(on){const n=$('nv');n.scrollBy({left:b.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-b.clientWidth)/2,behavior:still?'auto':'smooth'})}});
 let o;try{o=await build(id)}catch(e){console.error(e);if(my===tok)$('lt').textContent=tx('err');Z=null;return}
 if(my!==tok){drop(o);return}
 drop(Z);Z=o;S.add(o.root);S.environment=o.env;const out=id==='Z10';solid.envMapIntensity=solidF.envMapIntensity=o.lab.envMapIntensity=glass.envMapIntensity=o.ex;key.intensity=out?2.4:.75;R.toneMappingExposure=out?.8:.78;const rb=zone.room||[1,1,1];U.bo.value=zone.room?1:0;U.bn.value.set(0,0,-rb[1]);U.bx.value.set(rb[0],rb[2],0);U.bp.value.set(o.cp[0],o.cp[2]+.6,-o.cp[1]);U.ev.value=o.ev;U.ex.value=o.ex;U.em.value=o.ek;
 view.classList.toggle('out',out);const r=zone.room||[0,0,0];key.target.position.copy(v3(r[0]/2,r[1]/2,0));key.position.copy(v3(r[0]/2-(out?30:4),r[1]/2-(out?36:6),out?40:24));{const s=key.shadow.camera,k=out?60:Math.hypot(r[0],r[1])/2+1;s.left=s.bottom=-k;s.right=s.top=k;s.near=1;s.far=out?140:60;s.updateProjectionMatrix()}R.shadowMap.needsUpdate=true;
 C.minDistance=1.2;C.maxDistance=out?150:95;cam.far=out?500:260;cam.updateProjectionMatrix();raised=false;setCut(cut0(),true);$('top').classList.remove('on');const q=home();move(q.t,q.p,true);tags();paint();history.replaceState(null,'','#'+id);
 if(walk)enter(from);R.compile(S,cam);dirty=true;await pause();$('load').classList.add('off');if(walk&&my===tok){const ric=window.requestIdleCallback||(f=>setTimeout(f,900));ric(()=>{if(my===tok&&walk)for(const dd of Z.doors)if(dd.to&&!PK[dd.to])script(dd.to).catch(()=>{})})}then&&then()}
function head(){if(!zone)return;$('zn').textContent=name(zone);const r=zone.room;$('ze').textContent=r?`${r[0]} × ${r[1]} × ${r[2]} ${tx('m')}`:''}
function tags(){const h=$('tags');h.textContent='';els=zone.tags.map(t=>{const b=document.createElement('button');b.className='t';b.dir=L==='ar'?'rtl':'ltr';b.dataset.id=t[0];
 if(t[0][0]==='>'){const z=byId[t[0].slice(1)];b.classList.add('door');b.textContent=name(z);b.setAttribute('aria-label',tx('to')+name(z));b.onclick=()=>{stop();go(z.id)}}
 else{const s=D.sys[t[0]];b.innerHTML='<i></i><span></span>';b.lastChild.textContent=name(s);b.setAttribute('aria-label',name(s));b.onclick=()=>{stop();show(t[0])}}
 h.append(b);return{b,p:v3(...t[1])}});els.forEach(e=>e.b.classList.toggle('sel',e.b.dataset.id===sel));dirty=true}
// how to look at systems that a view from above would hide: 1 = level, -1 = from below
const VIEW={'Z8:ELEVATORS':1,'Z3:EARTHING SYSTEM':1,'Z9:SPLIT UNITS':1,'Z9:DOOR':1,'Z5:ACCESS CONTROL SYSTEMS':1,'Z5:AUTOMATIC LOCKS':1,'Z5:CASSETTE UNITS':-1,'Z7:GRILLES & DIFFUSERS':-1,'Z8:CEILING':-1,'Z8:GYPSUM':-1,'Z1:LIGHTS':-1,'Z2:DETECTORS':-1};
function aim(id){if(walk){aimWalk(id);return}const e=els.find(e=>e.b.dataset.id===id);if(!e)return;const it=Z.items.filter(m=>m.userData.sy===id);let s=2.2;for(const m of it){m.geometry.boundingSphere||m.geometry.computeBoundingSphere();s=Math.max(s,Math.min(7,m.geometry.boundingSphere.radius))}
 const r=zone.room,c=r?v3(r[0]/2,r[1]/2,0):v3(0,-6,0),d=c.clone().sub(e.p);d.y=0;if(d.length()<1)d.set(0,0,1);d.normalize();const w=VIEW[zone.id+':'+id]||0,k=(s*2.3+4.5)*(w?.8:1),p=e.p.clone().addScaledVector(d,k);p.y=w<0?Math.max(1.3,e.p.y-k*.42):e.p.y+(w?.35:k*.62);
 if(raised){raised=false;setCut(cut0(),true)}
 if(w<0||cutY<e.p.y+.4)raised=true;
 if(w<0)setCut(+$('cut').max,true);else if(cutY<e.p.y+.4)setCut(Math.min(+$('cut').max,e.p.y+.9),true);const t=e.p.clone();if(innerWidth<=700)t.y-=k*.33;move(t,p)}
const rowt=(a,b)=>{const d=document.createElement('div'),x=document.createElement('span'),y=document.createElement('span');x.textContent=a;y.textContent=b;d.append(x,y);return d};
function card(){const s=D.sys[sel];$('ic').textContent=(L==='ar'?D.cats:D.catsE)[s.c];$('ia').textContent=name(s);$('id').textContent=L==='ar'?s.d:s.de;const E=$('ed');E.textContent='';
 for(const q of D.duty[zone.id+':'+sel]||D.duty[sel]||[]){const g=document.createElement('div');g.className='eq';const b=document.createElement('b');b.textContent=(L==='ar'?q.a:q.e)+(q.n?' ('+tx('add')+')':'');const g2=rowt(tx('tag'),q.t);g2.lastChild.dir='ltr';const x=document.createElement('section');x.append(b,g2,rowt(tx('qty'),q.q),rowt(tx('duty'),q.d+' '+(L==='ar'?q.ua:q.ue)));if(q.k)x.append(rowt(tx('kw'),q.k+' '+tx('ku')));g.className='';x.className='eq';E.append(x)}
 $('iso').hidden=!Z||!Z.items.some(m=>m.userData.sy===sel);$('iso').textContent=tx(iso?'all':'iso')}
function show(id){sel=id;iso=false;$('list').hidden=true;$('info').hidden=false;view.classList.add('info');card();paint();aim(id);els.forEach(e=>e.b.classList.toggle('sel',e.b.dataset.id===id))}
let raised=false,marks=[];
function paint(){if(!Z)return;glow.opacity=walk?.05:.26;marks.forEach(m=>Z.G.remove(m));marks=[];for(const m of Z.items){const on=sel&&m.userData.sy===sel;m.material=iso&&!on?ghost:m.userData.base;if(on&&!iso){const c=new THREE.Mesh(m.geometry,glow);c.matrix.copy(m.matrix);c.matrixAutoUpdate=false;c.renderOrder=4;Z.G.add(c);marks.push(c)}}for(const w of Z.walls){const f=w.userData.fl;w.visible=!iso||f;w.material=iso&&f&&zone.room?bare:w.userData.base}Z.G.updateMatrixWorld(true);dirty=true}
function close(){sel=null;iso=false;$('info').hidden=$('list').hidden=true;view.classList.remove('info');els.forEach(e=>e.b.classList.remove('sel'));$('iso').classList.remove('on');paint()}
const at=()=>Math.max(0,all.findIndex(a=>a.id===sel&&a.z===zone.id)),jump=k=>{const a=all[(k+all.length)%all.length];return go(a.z,()=>show(a.id))};
function gl_(){const b=$('gd');b.classList.toggle('on',!!guide);b.setAttribute('aria-pressed',!!guide);b.textContent=tx(guide?'gx':'gd')}
function stop(){clearTimeout(guide);guide=0;gl_()}
async function step(k){if(!guide)return;const z0=zone.id;await jump(k);if(!guide)return;clearTimeout(guide);guide=setTimeout(()=>step(k+1),zone.id===z0?6500:7500)}
$('gd').onclick=()=>{if(guide){stop();return}const s=sel?at():all.findIndex(a=>a.z===zone.id);guide=1;gl_();step(s)};
$('nx').onclick=()=>{stop();jump(at()+1)};$('pv').onclick=()=>{stop();jump(at()-1)};
$('iso').onclick=()=>{iso=!iso;$('iso').classList.toggle('on',iso);$('iso').setAttribute('aria-pressed',iso);$('iso').textContent=tx(iso?'all':'iso');paint()};
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{stop();close()});
$('ls').onclick=()=>{stop();const o=$('list').hidden;close();$('list').hidden=!o;if(o&&innerWidth>700)$('q').focus()};
const norm=s=>s.toLowerCase().replace(/(ات|ة)(?=\s|$)/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
function list(){const q=norm($('q').value.trim()),r=$('res');r.textContent='';D.cats.forEach((c,i)=>{const m=all.filter(a=>{const s=D.sys[a.id];return s.c===i&&(!q||norm([s.ar,s.en,a.id,c,D.catsE[i],...(D.duty[a.z+':'+a.id]||D.duty[a.id]||[]).map(e=>e.t)].join(' ')).includes(q))});if(!m.length)return;const h=document.createElement('h3');h.textContent=(L==='ar'?c:D.catsE[i])+' ('+m.length+')';r.append(h);m.forEach(a=>{const b=document.createElement('button'),s=document.createElement('span'),e=document.createElement('small');s.textContent=name(D.sys[a.id]);e.textContent=name(byId[a.z]);b.append(s,e);b.onclick=()=>go(a.z,()=>show(a.id));r.append(b)})});if(!r.firstChild)r.textContent=tx('none')}
$('q').oninput=list;
$('cut').oninput=()=>{raised=false;setCut(+$('cut').value)};
$('top').onclick=()=>{stop();const on=!$('top').classList.contains('on');$('top').classList.toggle('on',on);$('top').setAttribute('aria-pressed',on);if(!on){const q=home();move(q.t,q.p);return}const r=zone.room||[70,46],t=zone.room?v3(r[0]/2,r[1]/2,0):v3(0,6,0),f=Math.tan(cam.fov*Math.PI/360),d=Math.max(r[1]/2/f,r[0]/2/f/(W/H))*1.42+3;move(t,t.clone().add(new THREE.Vector3(0,d,.01)))};
$('lb').onclick=()=>{const on=view.classList.toggle('all');$('lb').classList.toggle('on',on);$('lb').setAttribute('aria-pressed',on)};
$('rs').onclick=()=>{stop();close();endM();$('top').classList.remove('on');setCut(cut0(),true);const q=home();move(q.t,q.p)};
// measuring
function endM(){if(meas){meas.o.forEach(o=>S.remove(o));meas.l&&meas.l.remove()}meas=null;$('ms').classList.remove('on');$('ms').setAttribute('aria-pressed',false);view.classList.remove('m');dirty=true}
$('ms').onclick=()=>{stop();if(meas){endM();return}close();meas={p:[],o:[]};$('ms').classList.add('on');$('ms').setAttribute('aria-pressed',true);view.classList.add('m');const l=document.createElement('div');l.className='ml';l.textContent=tx('m1');l.dir=L==='ar'?'rtl':'ltr';l.style.transform=`translate(${W/2-110}px,26px)`;$('tags').append(l);meas.l=l};
const red=new THREE.MeshBasicMaterial({color:0xe5261c,depthTest:false,toneMapped:false,transparent:true});
function mark(p){if(meas.p.length===2){const l=meas.l;meas.o.forEach(o=>S.remove(o));meas={p:[],o:[],l}}meas.p.push(p);const s=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),red);s.position.copy(p);s.renderOrder=9;s.userData.dot=1;S.add(s);meas.o.push(s);
 if(meas.p.length===2){const[a,b]=meas.p,d=a.distanceTo(b),c=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,d,8),red);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());c.renderOrder=9;S.add(c);meas.o.push(c);meas.l.dir='ltr';meas.l.textContent=d.toFixed(2)+' '+tx('m');meas.at=c.position.clone()}dirty=true}
const ray=new THREE.Raycaster;let dn=null;
function hit(e){const b=$('gl').getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);return ray.intersectObjects([...Z.items,...Z.walls],false).find(h=>h.point.y<cutY+.001&&h.object.material!==ghost)}
$('gl').addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
$('gl').addEventListener('pointerup',e=>{if(!Z||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const h=hit(e);if(!h)return;if(walk&&!h.object.userData.sy&&Math.abs(h.point.y-(h.point.z<-6&&zone.id==='Z10'?.12:0))<.12){tgt=[h.point.x,-h.point.z,0];if(guide)stop();return}if(meas){mark(h.point.clone());return}
 let id=h.object.userData.sy;if(!id){let b=1.6;for(const x of els){const k=x.b.dataset.id;if(k[0]==='>')continue;const d=x.p.distanceTo(h.point);if(d<b){b=d;id=k}}}stop();if(id)show(id);else if(sel)close()});
$('gl').addEventListener('keydown',e=>{if(walk)return;const a={ArrowLeft:-.16,ArrowRight:.16}[e.key],u={ArrowUp:-.1,ArrowDown:.1}[e.key],k={'+':.88,'=':.88,'-':1.14}[e.key];if(!a&&!u&&!k)return;e.preventDefault();stop();fly=null;const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(C.target));s.theta+=a||0;s.phi=Math.max(.05,Math.min(1.5,s.phi+(u||0)));s.radius*=k||1;cam.position.setFromSpherical(s).add(C.target);dirty=true});
addEventListener('keydown',e=>{if(e.key==='Escape'){stop();endM();close()}});
$('fs').onclick=()=>{const d=document;(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?d.documentElement.requestFullscreen():Promise.reject()).catch(()=>{$('fs').hidden=true})};
D.zones.forEach(z=>{const b=document.createElement('button'),i=document.createElement('img'),s=document.createElement('span');b.dataset.z=z.id;i.src=z.img;i.alt='';b.append(i,s);b.onclick=()=>{stop();go(z.id)};$('nv').append(b)});
function setLook(v){look=v==='official'?'official':'normal';document.documentElement.dataset.look=look;$('lk').textContent=tx(look==='official'?'ln':'lo');glow.color.set(look==='official'?0x12a06c:0xf2b705);poche.color.set(look==='official'?0x59645f:0x23282b);keep('tour-look',look);dirty=true}
$('lk').onclick=()=>setLook(look==='official'?'normal':'official');
function lang(v){L=v;keep('v3d-lang',L);const d=document.documentElement;d.lang=L;d.dir=L==='ar'?'rtl':'ltr';document.title=tx('ti');document.querySelectorAll('[data-i]').forEach(e=>e.textContent=tx(e.dataset.i));wkBtn();$('lg').textContent=tx('lg');$('lg').lang=L==='ar'?'en':'ar';$('q').placeholder=tx('q');$('q').setAttribute('aria-label',tx('q'));$('gl').setAttribute('aria-label',tx('can'));$('nv').setAttribute('aria-label',tx('zs'));setLook(look);gl_();head();list();[...$('nv').children].forEach(b=>b.lastChild.textContent=name(byId[b.dataset.z]));if(Z&&zone){tags();setCut(cutY);if(sel)card();if(meas)endM()}}
$('lg').onclick=()=>lang(L==='ar'?'en':'ar');
const ro=new ResizeObserver(()=>{W=view.clientWidth;H=view.clientHeight;if(!W||!H)return;R.setPixelRatio(Math.min(innerWidth<700?1.75:2,devicePixelRatio||1));R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();dirty=true});ro.observe(view);
// ---- walking inside
let walk=false,me={x:0,y:0,a:0,p:0},K={},joy=[0,0],lt=0,look0=null,hintT=0,busy=false,tgt=null;

/* ---- seamless neighbour room (portal-free stitching) ---- */
let NB=null,nbBusy=0,viaKind='';
function act(o,id){S.add(o.root);S.environment=o.env;const out=id==='Z10';solid.envMapIntensity=solidF.envMapIntensity=o.lab.envMapIntensity=glass.envMapIntensity=o.ex;key.intensity=out?2.4:.75;R.toneMappingExposure=out?.8:.78;const rb=zone.room||[1,1,1];U.bo.value=zone.room?1:0;U.bn.value.set(0,0,-rb[1]);U.bx.value.set(rb[0],rb[2],0);U.bp.value.set(o.cp[0],o.cp[2]+.6,-o.cp[1]);U.ev.value=o.ev;U.ex.value=o.ex;U.em.value=o.ek;
 view.classList.toggle('out',out);const r=zone.room||[0,0,0];key.target.position.copy(v3(r[0]/2,r[1]/2,0));key.position.copy(v3(r[0]/2-(out?30:4),r[1]/2-(out?36:6),out?40:24));{const s=key.shadow.camera,k=out?60:Math.hypot(r[0],r[1])/2+1;s.left=s.bottom=-k;s.right=s.top=k;s.near=1;s.far=out?140:60;s.updateProjectionMatrix()}R.shadowMap.needsUpdate=true;}
function nbLeaves(N){if(N.dA.proxy||N.dB.proxy)[N.dA,N.dB].forEach(d=>d.lv.forEach(m=>m.visible=!d.proxy))}
function nbDetach(){if(!NB)return;const N=NB;NB=null;if(Z)Z.doors.forEach(d=>d.lv.forEach(m=>m.visible=true));N.W.remove(N.o.root);S.remove(N.W);drop(N.o);if(Z)Z.halls.forEach(h=>{h.visible=walk});dirty=true}
function nbMat(d1,d2){const th=d1.r+Math.PI-d2.r,c=Math.cos(th),s=Math.sin(th),bx=d2.x,bz=-d2.y;return{th,x:d1.x-(bx*c+bz*s),z:-d1.y-(-bx*s+bz*c)}}
async function nbAttach(dA){if(nbBusy||NB)return;nbBusy=1;const id=dA.to,ZA=Z,zid=zone.id;let o;try{o=await build(id)}catch(e){nbBusy=0;return}
 if(!walk||Z!==ZA||NB){drop(o);nbBusy=0;return}
 const dB=o.doors.find(d=>d.to===zid&&d.k==='swing');if(!dB){drop(o);nbBusy=0;return}
 const m=nbMat(dA,dB),Wg=new THREE.Group;Wg.rotation.y=m.th;Wg.position.set(m.x,0,m.z);Wg.add(o.root);S.add(Wg);Wg.updateMatrixWorld(true);
 const z0=Z,zz=zone;Z=o;zone=byId[id];setCut(+$('cut').max,true);Z=z0;zone=zz;plane.constant=99;
 o.halls.forEach(h=>h.visible=false);o.bg&&(o.bg.visible=false);ZA.halls.forEach(h=>{if(h.userData.door===dA)h.visible=false});
 dB.t=dA.t;pose(dB);NB={o,dA,dB,W:Wg,th:m.th,id};nbLeaves(NB);nbBusy=0;R.shadowMap.needsUpdate=true;dirty=true}
function nbSwap(){const N=NB,A=Z,Aid=zone.id,id=N.id,c=Math.cos(N.th),s=Math.sin(N.th),dA=N.dA,dB=N.dB,px=me.x-dA.x,py=me.y-dA.y;
 me.x=dB.x+(px*c+py*s);me.y=dB.y+(-px*s+py*c);me.a-=N.th;
 N.W.remove(N.o.root);S.remove(N.W);NB=null;
 const o=N.o;zone=byId[id];Z=o;head();$('tags').textContent='';els=[];
 [...$('nv').children].forEach(b=>{const on=b.dataset.z===id;b.classList.toggle('on',on);b.setAttribute('aria-current',on)});
 act(o,id);
 const m=nbMat(dB,dA),W2=new THREE.Group;W2.rotation.y=m.th;W2.position.set(m.x,0,m.z);W2.add(A.root);S.add(W2);W2.updateMatrixWorld(true);
 A.halls.forEach(h=>h.visible=false);o.halls.forEach(h=>h.visible=h.userData.door!==dB);
 A.bg&&(A.bg.visible=false);o.bg&&(o.bg.visible=walk);NB={o:A,dA:dB,dB:dA,W:W2,th:m.th,id:Aid};A.doors.forEach(d=>d.lv.forEach(m=>m.visible=true));o.doors.forEach(d=>d.lv.forEach(m=>m.visible=true));nbLeaves(NB);
 setCut(+$('cut').max,true);plane.constant=99;tags();paint();history.replaceState(null,'','#'+id);dirty=true;busy=false}
const DEG=Math.PI/180,free=(x,y)=>{const w=Z.wk,i=Math.floor((x-w.x)/w.s),j=Math.floor((y-w.y)/w.s);if(i<0||j<0||i>=w.w||j>=w.h)return false;const n=j*w.w+i;return!(w.u[n>>3]>>(7-(n&7))&1)};
const loc=(d,x,y)=>{const c=Math.cos(d.r),s=Math.sin(d.r),dx=x-d.x,dy=y-d.y;return[dx*c+dy*s,-dx*s+dy*c]};
function ok(x,y){const inD=Z.doors.find(d=>{const[l,n]=loc(d,x,y);return Math.abs(l)<d.w-.22&&n>-.5&&n<2.1&&(d.t>.55||n<-.32)});if(inD)return true;for(const d of Z.doors){const[l,n]=loc(d,x,y);if(Math.abs(l)<d.w+.1&&Math.abs(n)<.34&&d.t<=.55)return false}
 for(let k=0;k<8;k++)if(!free(x+.24*Math.cos(k*Math.PI/4),y+.24*Math.sin(k*Math.PI/4)))return false;return free(x,y)}
function hint(){const h=$('hint');h.textContent=tx(matchMedia('(pointer:coarse)').matches?'h2':'h1');h.dir=L==='ar'?'rtl':'ltr';h.hidden=false;h.style.opacity=1;clearTimeout(hintT);hintT=setTimeout(()=>{h.style.opacity=0;hintT=setTimeout(()=>h.hidden=true,700)},6500)}
function near(x,y,R0=6,f=ok){if(f(x,y))return[x,y];for(let r=.3;r<R0;r+=.3)for(let k=0;k<20;k++){const X=x+r*Math.cos(k*Math.PI/10),Y=y+r*Math.sin(k*Math.PI/10);if(f(X,Y))return[X,Y]}return null}
function enter(from){const r=zone.room,d=Z.doors.find(d=>d.to===from&&viaKind&&d.kind===viaKind)||Z.doors.find(d=>d.to===from)||(from===undefined||from===null?null:0)||Z.doors.find(d=>d.to&&d.k==='swing');let x,y,a;if(d){const s=Math.sin(d.r),c=Math.cos(d.r);x=d.x+s*1.15;y=d.y-c*1.15;a=Math.atan2(-c,s)}else{x=Z.cp[0];y=Z.cp[1];a=Math.PI/2}
 const p=near(x,y)||[Z.cp[0],Z.cp[1]];me.x=p[0];me.y=p[1];me.a=a;if(d&&r){const c=Math.atan2(r[1]/2-me.y,r[0]/2-me.x);let q=c-a;q=Math.atan2(Math.sin(q),Math.cos(q));me.a=a+Math.max(-.8,Math.min(.8,q))}me.p=-.04;view.classList.add('walk');Z.bg&&(Z.bg.visible=true);C.enabled=false;fly=null;cam.fov=innerWidth<innerHeight?74:62;cam.near=.06;cam.updateProjectionMatrix();Z.halls.forEach(h=>h.visible=!(NB&&NB.dA===h.userData.door));setCut(+$('cut').max,true);plane.constant=99;tgt=null;busy=false;dirty=true}
function walkOff(keepMode){if(!Z)return;Z.bg&&(Z.bg.visible=false);Z.halls.forEach(h=>h.visible=false);Z.doors.forEach(d=>{d.t=0;pose(d)});if(keepMode)return;view.classList.remove('walk');walk=false;C.enabled=true;cam.fov=38;$('hint').hidden=true;raised=false;setCut(cut0(),true);const h=home();move(h.t,h.p,true)}
function wkBtn(){const b=$('wk');b.textContent=tx(walk?'wx':'wk');b.setAttribute('aria-pressed',walk)}
function setWalk(on){if(on===walk||!Z)return;stop();endM();if(on){walk=true;$('top').classList.remove('on');enter(null);hint();$('gl').focus({preventScroll:true})}else{nbDetach();walkOff()}wkBtn()}
$('wk').onclick=()=>setWalk(!walk);
window.F3={me,step:(n,k)=>{K=k||{};for(let i=0;i<n;i++)step1(.05);K={};dirty=true},get z(){return zone.id},get doors(){return Z.doors},get nb(){return NB},get Z(){return Z},ok:(x,y)=>ok(x,y)};
function pose(d){for(const m of d.lv){const[k,s,M]=m.userData.leaf,T=new THREE.Matrix4;if(k==='leaf')T.makeRotationZ(s*d.t*88*DEG);else T.makeTranslation(s*Math.sign(M.elements[0]||1)*d.t*.98,0,0);m.matrix.copy(M).multiply(T);m.updateMatrixWorld(true)}marks.forEach(c=>0)}
function aimWalk(id){const e=zone.tags.find(t=>t[0]===id);if(!e)return;const[px,py,pz]=e[1];let best=null,bs=1e9;let rad=1;for(const m of Z.items)if(m.userData.sy===id){m.geometry.boundingSphere||m.geometry.computeBoundingSphere();rad=Math.max(rad,Math.min(4,m.geometry.boundingSphere.radius))}const pf=Math.max(2.4,Math.min(6.2,rad*1.25+1));for(const rr of[1.8,2.6,3.4,4.4,5.6,7])for(let k=0;k<24;k++){const x=px+rr*Math.cos(k*Math.PI/12),y=py+rr*Math.sin(k*Math.PI/12);if(!ok(x,y))continue;let hits=0;for(let q=.12;q<.86;q+=.06)if(!free(x+(px-x)*q,y+(py-y)*q))hits++;const sc=hits*3+Math.abs(rr-pf)+(zone.room?Math.hypot(x-zone.room[0]/2,y-zone.room[1]/2)*.05:0);if(sc<bs){bs=sc;best=[x,y]}}
 if(best){me.x=best[0];me.y=best[1]}me.a=Math.atan2(py-me.y,px-me.x);me.p=Math.max(-.7,Math.min(1.0,Math.atan2(pz-1.68,Math.hypot(px-me.x,py-me.y))));if(innerWidth>700)me.a+=(L==='ar'?-1:1)*.27;else me.p=Math.max(-1,me.p-.22);tgt=null;dirty=true}
const KM={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',KeyD:'r',ArrowLeft:'tl',ArrowRight:'tr',KeyQ:'tl',KeyE:'tr',ShiftLeft:'run',ShiftRight:'run'},typing=e=>/INPUT|TEXTAREA/.test(e.target.tagName);
addEventListener('keydown',e=>{if(!walk||typing(e)||!KM[e.code]||e.ctrlKey||e.metaKey)return;if(e.code.startsWith('Arrow'))e.preventDefault();K[KM[e.code]]=1;tgt=null;if(guide)stop()});addEventListener('keyup',e=>{if(KM[e.code])delete K[KM[e.code]]});addEventListener('blur',()=>K={});
$('gl').addEventListener('pointerdown',e=>{if(walk){look0=[e.pointerId,e.clientX,e.clientY];$('gl').setPointerCapture(e.pointerId)}});
$('gl').addEventListener('pointermove',e=>{if(!walk||!look0||look0[0]!==e.pointerId)return;const k=(e.pointerType==='touch'?.0055:.0034)*cam.fov/62;me.a+=(e.clientX-look0[1])*k;me.p=Math.max(-1.35,Math.min(1.35,me.p+(e.clientY-look0[2])*k));look0=[e.pointerId,e.clientX,e.clientY];dirty=true});
for(const n of['pointerup','pointercancel'])$('gl').addEventListener(n,()=>look0=null);
$('gl').addEventListener('wheel',e=>{if(!walk)return;e.preventDefault();cam.fov=Math.max(22,Math.min(74,cam.fov+e.deltaY*.03));cam.updateProjectionMatrix();dirty=true},{passive:false});
{const j=$('joy'),t=j.firstElementChild,set=e=>{const b=j.getBoundingClientRect();let x=(e.clientX-b.left)/b.width*2-1,y=1-(e.clientY-b.top)/b.height*2;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy=[x,y];t.style.transform=`translate(${x*36}px,${-y*36}px)`;tgt=null};j.addEventListener('pointerdown',e=>{j.setPointerCapture(e.pointerId);if(guide)stop();set(e)});j.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')if(j.hasPointerCapture(e.pointerId))set(e)});for(const n of['pointerup','pointercancel'])j.addEventListener(n,()=>{joy=[0,0];t.style.transform=''})}
function step1(dt){const sp=(K.run?4.6:2.3)*dt;let f=(K.f?1:0)-(K.b?1:0)+joy[1],s=(K.r?1:0)-(K.l?1:0)+joy[0],tr=(K.tl?1:0)-(K.tr?1:0);if(tr){me.a+=tr*1.9*dt;dirty=true}
 if(tgt){const dx=tgt[0]-me.x,dy=tgt[1]-me.y,l=Math.hypot(dx,dy);if(l<.12||tgt[2]++>600)tgt=null;else{const c=Math.cos(me.a),n=Math.sin(me.a);f=(dx*c+dy*n)/l*1.25;s=(dx*n-dy*c)/l*1.25}}
 const m=Math.hypot(f,s);if(m>.05){const k=sp*(tgt?1.2:Math.min(1,m))/Math.max(m,1e-6),c=Math.cos(me.a),n=Math.sin(me.a),dx=(f*c+s*n)*k,dy=(f*n-s*c)*k,x0=me.x,y0=me.y;for(let q=0;q<2;q++){if(ok(me.x+dx/2,me.y+dy/2)){me.x+=dx/2;me.y+=dy/2}else if(ok(me.x+dx/2,me.y))me.x+=dx/2;else if(ok(me.x,me.y+dy/2))me.y+=dy/2}if(me.x===x0&&me.y===y0)tgt=null;else dirty=true}
 for(const d of Z.doors){const[l,n]=loc(d,me.x,me.y),want=d.to&&Math.abs(l)<2.2&&Math.abs(n)<2.4||!d.to&&d.lv.length&&Math.abs(l)<1.6&&Math.abs(n)<1.6?1:0;if(d.t!==want){d.t=want?Math.min(1,d.t+dt*1.7):Math.max(0,d.t-dt*1.3);pose(d);dirty=true}
  if(NB&&d===NB.dA&&NB.dB.t!==d.t){NB.dB.t=d.t;pose(NB.dB);dirty=true}
  if(d.to&&d.k==='swing'&&!d.noNB&&!NB&&!nbBusy&&Math.hypot(me.x-d.x,me.y-d.y)<8)nbAttach(d);
  if(d.to&&!busy&&Math.abs(l)<d.w&&(d.k==='swing'?n>(d.go||.6):zone.id==='Z10'?n>-.45:n>(d.go||.65))){busy=true;if(NB&&NB.dA===d){nbSwap();return}viaKind=d.kind||'';K={};joy=[0,0];tgt=null;go(d.to);return}}
 if(NB&&Math.hypot(me.x-NB.dA.x,me.y-NB.dA.y)>13)nbDetach();
 const e=1.68+(zone.id==='Z10'&&me.y>6?.12:0);cam.position.set(me.x,e,-me.y);const cp=Math.cos(me.p);q.set(me.x+Math.cos(me.a)*cp,e+Math.sin(me.p),-me.y-Math.sin(me.a)*cp);cam.lookAt(q)}
const q=new THREE.Vector3;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-lt)/1000||0);lt=now;if(walk&&Z&&W){step1(dt);if(!dirty||!Z)return;dirty=false;R.render(S,cam);for(const e of els){const d=e.p.distanceTo(cam.position);q.copy(e.p).project(cam);const x=(q.x+1)*W/2,y=(1-q.y)*H/2,g=e.b.dataset.id[0]==='>',v=q.z<1&&d<(g?14:9)&&x>0&&x<W&&y>0&&y<H-70;e.b.style.display=v?'':'none';if(v)e.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}return}
 if(fly){let k=Math.min(1,(performance.now()-fly.s)/1100);const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;C.target.lerpVectors(fly.t0,fly.t,e);cam.position.lerpVectors(fly.p0,fly.p,e);if(k===1)fly=null;dirty=true}
 C.update();if(cam.position.y<.4){cam.position.y=.4;dirty=true}if(!dirty||!W||!Z)return;dirty=false;
 const r=zone.room;if(r)for(const[c,x,y]of Z.caps){const n=x?(x>0?cam.position.x<r[0]:cam.position.x>0):(y>0?-cam.position.z<r[1]:-cam.position.z>0);c.visible=n}
 if(meas)for(const o of meas.o)if(o.userData.dot)o.scale.setScalar(cam.position.distanceTo(o.position)*.006);
 cam.near=Math.max(.15,cam.position.distanceTo(C.target)*.04);cam.updateProjectionMatrix();R.render(S,cam);
 for(const e of els){q.copy(e.p).project(cam);const x=(q.x+1)*W/2,y=(1-q.y)*H/2,ok=q.z<1&&x>-20&&x<W+20&&y>-20&&y<H+20&&e.p.y<=cutY+.6;e.b.style.display=ok?'':'none';if(ok)e.b.style.transform=`translate(${(e.b.dataset.id[0]==='>'?Math.max(78,Math.min(W-78,x)):x).toFixed(1)}px,${y.toFixed(1)}px)`}
 if(meas&&meas.at){q.copy(meas.at).project(cam);meas.l.style.transform=`translate(${(q.x+1)*W/2}px,${(1-q.y)*H/2}px)`}}
addEventListener('message',e=>{const d=e.data;if(!d||d.tour!==1||e.origin!==location.origin)return;if(d.look)setLook(d.look);if(d.lang&&d.lang!==L)lang(d.lang)});
let wkInit=0;lang(L);const st=location.hash.slice(1);go(byId[st]?st:'Z1',/walk/.test(location.search)?()=>setWalk(true):undefined);frame();
}
