/* Procedural office building for the facility viewer.
   Z11 = ground floor, Z12 = first floor (both 60 x 30 m), plus the yard facade patch for Z10.
   Everything is generated here; no photos, no baked data. Plan coordinates: x east, y north, z up (metres). */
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

/* ------------------------------------------------------------------ the building */
function make(THREE,ctx,id){
 const fl=id==='Z11'?1:2,rnd=rng(fl*7919+11);
 const bt={},gt={},cast={},obs=[],doors=[],leaves=[],signs=[],keepOpen=[];
 const B=(sy,c)=>bt[sy]||(bt[sy]=Object.assign(new Batch,{cast:!!c}));
 const Gl=sy=>gt[sy]||(gt[sy]=new Batch);
 const box=(sy,x0,y0,z0,x1,y1,z1,col,sf,o)=>B(sy,true).box(x0,y0,z0,x1,y1,z1,col,sf||SR,o);
 const st=(sy,x0,y0,z0,x1,y1,z1,col,sf,o)=>B(sy,false).box(x0,y0,z0,x1,y1,z1,col,sf||SR,o); // structure: no shadow
 const block=(x0,y0,x1,y1)=>obs.push([Math.min(x0,x1),Math.min(y0,y1),Math.max(x0,x1),Math.max(y0,y1)]);
 const glass=(sy,x0,y0,z0,x1,y1,z1)=>{const g=Gl(sy);if(Math.abs(y1-y0)<1e-6)g.q([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[0,1,0],[1,1,1],1,SGl);else g.q([[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],[1,0,0],[1,1,1],1,SGl)};

 /* ---- walls */
 function run(axis,pos,a,b,t,z0,z1,col,sy,ab){axis==='x'?st(sy,a,pos-t/2,z0,b,pos+t/2,z1,col,SR,{ab:ab==null?.78:ab}):st(sy,pos-t/2,a,z0,pos+t/2,b,z1,col,SR,{ab:ab==null?.78:ab})}
 function wall(axis,pos,a0,a1,o){o=o||{};const t=o.t||.2,op=(o.open||[]).slice().sort((p,q)=>p[0]-q[0]),col=o.col||K.wall,sy=o.sy||'WALL',oh=o.oh||2.1;
  let a=a0;const segs=[];for(const[p,q]of op){if(p>a)segs.push([a,p]);a=q}if(a<a1)segs.push([a,a1]);
  for(const[p,q]of segs){run(axis,pos,p,q,t,0,HC,col,sy);axis==='x'?block(p,pos-t/2,q,pos+t/2):block(pos-t/2,p,pos+t/2,q)}
  for(const[p,q]of op)run(axis,pos,p,q,t,oh,HC,col,sy,1);
  // skirting
  if(!o.noskirt)for(const[p,q]of segs)axis==='x'?(st('WALL',p,pos-t/2-.012,0,q,pos-t/2,.09,K.wallD),st('WALL',p,pos+t/2,0,q,pos+t/2+.012,.09,K.wallD)):(st('WALL',pos-t/2-.012,p,0,pos-t/2,q,.09,K.wallD),st('WALL',pos+t/2,p,0,pos+t/2+.012,q,.09,K.wallD))}
 function gwall(axis,pos,a0,a1,o){o=o||{};const op=(o.open||[]).slice().sort((p,q)=>p[0]-q[0]),sy=o.sy||'GLASS',fc=o.frame||K.steelD,mull=o.mull||1.5,oh=o.oh||2.1,t=.06;
  const P=(a,z)=>axis==='x'?[a,pos,z]:[pos,a,z];
  // rails
  let a=a0;const segs=[];for(const[p,q]of op){if(p>a)segs.push([a,p]);a=q}if(a<a1)segs.push([a,a1]);
  for(const[p,q]of segs){run(axis,pos,p,q,t,0,.1,fc,sy,1);run(axis,pos,p,q,t,HC-.12,HC,fc,sy,1);axis==='x'?block(p,pos-.05,q,pos+.05):block(pos-.05,p,pos+.05,q);
   const n=Math.max(1,Math.round((q-p)/mull)),w=(q-p)/n;
   for(let k=0;k<=n;k++){const m=p+k*w;run(axis,pos,m-.025,m+.025,t,.1,HC-.12,fc,sy,1)}
   for(let k=0;k<n;k++){const m0=p+k*w+.025,m1=p+(k+1)*w-.025;const a0_=P(m0,.1),a1_=P(m1,HC-.12);glass(sy,a0_[0],a0_[1],a0_[2],a1_[0],a1_[1],a1_[2])}
   if(o.frost)for(let k=0;k<n;k++){const m0=p+k*w+.025,m1=p+(k+1)*w-.025;run(axis,pos,m0,m1,.02,.9,1.5,C(0xf4f4f2),sy,1)}}
  for(const[p,q]of op){run(axis,pos,p,q,t,oh,oh+.06,fc,sy,1);const a0_=P(p,oh+.06),a1_=P(q,HC-.12);glass(sy,a0_[0],a0_[1],a0_[2],a1_[0],a1_[1],a1_[2])}}
 /* exterior skin: low spandrel, ribbon glazing, mullions */
 function ext(axis,pos,a0,a1,o){o=o||{};const op=(o.open||[]).slice(),curtain=!!o.curtain,t=.3;
  const sill=curtain?.12:.9,head=HC-.08;
  let a=a0;const segs=[];for(const[p,q]of op.sort((p,q)=>p[0]-q[0])){if(p>a)segs.push([a,p]);a=q}if(a<a1)segs.push([a,a1]);
  const P=(a,z)=>axis==='x'?[a,pos,z]:[pos,a,z];
  for(const[p,q]of segs){run(axis,pos,p,q,t,0,sill,K.wall,'WALL');run(axis,pos,p,q,t,head,HC,K.wall,'WALL');axis==='x'?block(p,pos-t/2,q,pos+t/2):block(pos-t/2,p,pos+t/2,q);
   const n=Math.max(1,Math.round((q-p)/1.5)),w=(q-p)/n;
   for(let k=0;k<=n;k++){const m=p+k*w;run(axis,pos,m-.03,m+.03,.14,sill,head,K.steelD,'GLASS',1)}
   for(let k=0;k<n;k++){const A=P(p+k*w+.03,sill),Bp=P(p+(k+1)*w-.03,head);glass('GLASS',A[0],A[1],A[2],Bp[0],Bp[1],Bp[2])}}
  for(const[p,q]of op){run(axis,pos,p,q,t,o.oh||2.4,HC,K.wall,'WALL',1)}}

 /* ---- doors */
 function door(o){const r=o.r,w=o.w||1,M0=new THREE.Matrix4().makeTranslation(o.x,o.y,0).multiply(new THREE.Matrix4().makeRotationZ(r));
  const d={x:o.x,y:o.y,r,t:0,k:o.slide?'slide':'swing',w:o.slide?(o.w||.9):w,h:2.1,to:o.to||null,lv:[],kind:o.kind||'',go:o.go||0,noNB:!!o.noNB,own:1};doors.push(d);
  const hh=o.slide?2.1:2.1;
  const leafFrame=(sy,sx0,sx1,col,glassy,sfm)=>{ // geometry in leaf-local space, hinge at x=0 (swing) or centred (slide)
    const b=new Batch,g=new Batch;
    if(glassy){b.box(sx0,-.025,0,sx1,.025,.09,col,SM,{ab:1});b.box(sx0,-.025,hh-.1,sx1,.025,hh,col,SM,{ab:1});b.box(sx0,-.025,.09,sx0+.06,.025,hh-.1,col,SM,{ab:1});b.box(sx1-.06,-.025,.09,sx1,.025,hh-.1,col,SM,{ab:1});
     const q=g;q.q([[sx0+.06,0,.09],[sx1-.06,0,.09],[sx1-.06,0,hh-.1],[sx0+.06,0,hh-.1]],[0,1,0],[1,1,1],1,SGl);
     b.box(Math.min(sx0,sx1)+(sx1>sx0?.1:-.3),-.04,1.0,Math.min(sx0,sx1)+(sx1>sx0?.14:-.26),.04,1.3,K.steel,SM,{ab:1})}
    else{b.box(sx0,-.025,0,sx1,.025,hh,col,sfm||SR,{ab:1});b.box(sx0,-.03,hh*.45,sx1,.03,hh*.45+.03,K.wallD,SR,{ab:1});b.box(sx0+(sx1>sx0?.1:-.12),-.05,1.0,sx0+(sx1>sx0?.14:-.08),.05,1.05,K.steel,SM,{ab:1})}
    return[b,g]};
  const addLeaf=(s,M,parts)=>{for(const[b,g,cst]of[[parts[0],0],[parts[1],1]]){}
   const mk=(bb,mat,isGlass)=>{if(!bb.p.length)return;const m=bb.mesh(THREE,mat,false);m.matrixAutoUpdate=false;m.matrix.copy(M);m.userData={sy:o.sy||'DOOR',base:mat,leaf:[o.slide?'slide':'leaf',s,M.clone()]};if(isGlass)m.renderOrder=3;leaves.push(m);d.lv.push(m)};
   mk(parts[0],ctx.solid,false);mk(parts[1],ctx.glass,true)};
  const glassy=o.mat==='glass',col=o.mat==='steel'?C(0x6f7a73):o.mat==='wood'?K.wood:K.steelD;
  if(o.slide){const E=new THREE.Matrix4().makeTranslation(0,0,0);
   addLeaf(1,M0,leafFrame('d',0,.9,K.lift,false,SM).map((b,i)=>i?new Batch:b));addLeaf(-1,M0,leafFrame('d',-.9,0,K.lift,false,SM).map((b,i)=>i?new Batch:b));
   // slide panels sit inside the wall thickness, so shift them slightly toward the car
   leaves.slice(-2).forEach(m=>{const M=m.userData.leaf[2];M.multiply(new THREE.Matrix4().makeTranslation(0,.04,0));m.matrix.copy(M);m.userData.leaf[2]=M})}
  else{const M1=M0.clone().multiply(new THREE.Matrix4().makeTranslation(-w,0,0)),M2=M0.clone().multiply(new THREE.Matrix4().makeTranslation(w,0,0));
   addLeaf(1,M1,leafFrame('d',0,w-.01,col,glassy,SR));addLeaf(-1,M2,leafFrame('d',-w+.01,0,col,glassy,SR));
   // door frame
   const e=[Math.cos(r),Math.sin(r)],nrm=[-Math.sin(r),Math.cos(r)];
   const fb=B('DOOR',false),fx=(a,b,c,d_,z0,z1)=>fb.box(o.x+e[0]*a-.06+(nrm[0]?0:0),o.y+e[1]*a-.06,z0,o.x+e[0]*b+.06,o.y+e[1]*b+.06,z1,K.steelD,SM,{ab:1});
   fb.box(o.x-Math.abs(e[0])*w-.05-(Math.abs(e[1])*.1),o.y-Math.abs(e[1])*w-.05-(Math.abs(e[0])*.1),0,o.x-Math.abs(e[0])*w+.05+(Math.abs(e[1])*.1),o.y-Math.abs(e[1])*w+.05+(Math.abs(e[0])*.1),hh+.04,K.steelD,SM,{ab:1});
   fb.box(o.x+Math.abs(e[0])*w-.05-(Math.abs(e[1])*.1),o.y+Math.abs(e[1])*w-.05-(Math.abs(e[0])*.1),0,o.x+Math.abs(e[0])*w+.05+(Math.abs(e[1])*.1),o.y+Math.abs(e[1])*w+.05+(Math.abs(e[0])*.1),hh+.04,K.steelD,SM,{ab:1})}
  return d}

 /* ---- furniture primitives */
 const chair=(sy,cx,cy,face,col,tuck)=>{ // face: angle the sitter looks toward
  const c=Math.cos(face),s=Math.sin(face),P=(u,v)=>[cx+u*c-v*s,cy+u*s+v*c];
  const b=B(sy,true);const q=(u0,v0,u1,v1,z0,z1,cc,sf)=>{const a=P(u0,v0),d=P(u1,v1);b.box(a[0],a[1],z0,d[0],d[1],z1,cc,sf||SR,{ab:.6})};
  // when the facing angle is axis aligned, boxes stay axis aligned
  q(-.25,-.25,.25,.25,.44,.52,col);q(-.25,-.29,.25,-.21,.5,1.0,col);q(-.03,-.03,.03,.03,.1,.44,K.steelD,SM);q(-.3,-.03,.3,.03,.05,.09,K.steelD,SM);q(-.03,-.3,.03,.3,.05,.09,K.steelD,SM)};
 const rb=()=>rnd();
 const monitor=(sy,x,y,z,face,on)=>{ // face = 'S','N','E','W' direction the screen looks toward
  const b=B('WORKSTATIONS',true),sc=on||K.screenD;
  const f={S:[0,-1],N:[0,1],E:[1,0],W:[-1,0]}[face],hx=Math.abs(f[1])?.27:.012,hy=Math.abs(f[0])?.27:.012;
  b.box(x-.1*Math.abs(f[1])-.03*Math.abs(f[0]),y-.1*Math.abs(f[0])-.03*Math.abs(f[1]),z,x+.1*Math.abs(f[1])+.03*Math.abs(f[0]),y+.1*Math.abs(f[0])+.03*Math.abs(f[1]),z+.012,K.black,SM,{ab:1});
  b.box(x-.02,y-.02,z,x+.02,y+.02,z+.22,K.black,SM,{ab:1});
  b.box(x-hx,y-hy,z+.2,x+hx,y+hy,z+.52,K.black,SP,{ab:1});
  const sx=x+f[0]*(.014),sy_=y+f[1]*(.014);
  const P=(u,v)=>Math.abs(f[1])?[x+u,sy_,z+.215+v]:[sx,y+u,z+.215+v];
  const a=P(-.25,0),c=P(.25,.28);B('WORKSTATIONS',true).q([[a[0],a[1],a[2]],[c[0],Math.abs(f[1])?c[1]:a[1],a[2]],[c[0],c[1],c[2]],[a[0],Math.abs(f[1])?a[1]:c[1],c[2]]].map((v,i)=>{ if(Math.abs(f[1]))return[[x-.25,sy_,z+.215],[x+.25,sy_,z+.215],[x+.25,sy_,z+.49],[x-.25,sy_,z+.49]][i];return[[sx,y-.25,z+.215],[sx,y+.25,z+.215],[sx,y+.25,z+.49],[sx,y-.25,z+.49]][i]}),[f[0],f[1],0],sc,1,SE(.55))};

 /* ---- open-plan bench: two rows of desks facing each other */
 let desks=0;
 function bench(x0,y0,n){const L=n*1.4;
  box('OFFICE FURNITURE',x0,y0+.75,.74,x0+L,y0+.8,1.22,K.fabricB,SR,{ab:.9});          // acoustic screen
  box('OFFICE FURNITURE',x0,y0+.8,.2,x0+L,y0+.84,.72,K.steelD,SM,{ab:1});                // cable spine
  block(x0,y0,x0+L,y0+1.55);
  for(const row of[0,1]){
   for(let k=0;k<n;k++){const xc=x0+.7+k*1.4,ya=row?y0+.85:y0,yb=ya+.7;desks++;
    box('OFFICE FURNITURE',xc-.7,ya,.72,xc+.7,yb,.75,K.wood,SF(.45),{ab:1});
    box('OFFICE FURNITURE',xc-.69,ya+.03,0,xc-.66,yb-.03,.72,K.white,SR,{ab:.7});box('OFFICE FURNITURE',xc+.66,ya+.03,0,xc+.69,yb-.03,.72,K.white,SR,{ab:.7});
    box('OFFICE FURNITURE',xc-.66,row?ya+.03:yb-.05,.2,xc+.66,row?ya+.07:yb-.03,.64,K.white,SR,{ab:.8});
    const faceS=row?'N':'S',my=row?yb-.18:ya+.2;
    const screens=[K.screenOn,K.screenW,K.screenD,C(0x2c4a73),K.screenW,C(0x1f2d3b)];
    monitor('WORKSTATIONS',xc-(k%3===0?.22:0),row?ya+.2:yb-.2,.75,row?'N':'S',screens[Math.floor(rb()*screens.length)]);
    if(k%3===0)monitor('WORKSTATIONS',xc+.34,row?ya+.2:yb-.2,.75,row?'N':'S',screens[Math.floor(rb()*screens.length)]);
    // keyboard, mouse, phone/mug
    const ky=row?ya+.5:yb-.5;
    B('WORKSTATIONS',true).box(xc-.22,ky-.07,.75,xc+.22,ky+.07,.765,K.black,SP,{ab:1});B('WORKSTATIONS',true).box(xc+.3,ky-.05,.75,xc+.35,ky+.04,.77,K.black,SP,{ab:1});
    if(rb()>.55)box('OFFICE FURNITURE',xc-.58,ky-.05,.75,xc-.52,ky+.01,.83,K.white,SR,{ab:1});
    if(rb()>.7)B('WORKSTATIONS',true).box(xc-.35,ky-.1,.75,xc-.05,ky+.12,.765,K.steel,SM,{ab:1});
    // chair, pushed back a little at random
    const off=.5+rb()*.35;chair('OFFICE FURNITURE',xc+(rb()-.5)*.15,row?yb+off-.05:ya-off+.05,row?-Math.PI/2:Math.PI/2,rb()>.5?K.fabric:C(0x30353c));
   }}}

 /* ---- plants, sofas, tables, ... */
 const plant=(x,y,h,r)=>{box('OFFICE FURNITURE',x-r*.55,y-r*.55,0,x+r*.55,y+r*.55,.45,K.pot,SF(.55),{ab:.5});
  B('OFFICE FURNITURE',true).cyl(x,y,.45,.5,r*.5,C(0x3a2e24),SR,8);
  for(let k=0;k<4;k++){const a=k*1.7+rb();B('OFFICE FURNITURE',true).sph(x+Math.cos(a)*r*.4,y+Math.sin(a)*r*.4,.5+h*(.45+k*.12),r*(.5+rb()*.15),k%2?C(0x2f5a38):C(0x4c7a45),SR,rnd,{sz:1.15})}};
 const sofa=(x0,y0,x1,y1,face,col)=>{const w=Math.abs(x1-x0),d=Math.abs(y1-y0),H=face==='N'||face==='S';
  box('OFFICE FURNITURE',x0,y0,.12,x1,y1,.42,col,SR,{ab:.6});box('OFFICE FURNITURE',x0,y0,0,x1,y1,.12,K.steelD,SM,{ab:.5});
  if(face==='S')box('OFFICE FURNITURE',x0,y1-.22,.42,x1,y1,.85,col,SR,{ab:.7});
  if(face==='N')box('OFFICE FURNITURE',x0,y0,.42,x1,y0+.22,.85,col,SR,{ab:.7});
  if(face==='E')box('OFFICE FURNITURE',x0,y0,.42,x0+.22,y1,.85,col,SR,{ab:.7});
  if(face==='W')box('OFFICE FURNITURE',x1-.22,y0,.42,x1,y1,.85,col,SR,{ab:.7});
  box('OFFICE FURNITURE',x0,y0,.42,x0+.18,y1,.62,col,SR,{ab:.8});box('OFFICE FURNITURE',x1-.18,y0,.42,x1,y1,.62,col,SR,{ab:.8});block(x0,y0,x1,y1)};
 const table=(...A)=>{if(typeof A[0]==='string')A.shift();const[x,y,w,d,h,col]=A;box('OFFICE FURNITURE',x-w/2,y-d/2,h-.04,x+w/2,y+d/2,h,col||K.wood,SF(.4),{ab:1});for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])box('OFFICE FURNITURE',x+a*(w/2-.08)-.025,y+b*(d/2-.08)-.025,0,x+a*(w/2-.08)+.025,y+b*(d/2-.08)+.025,h-.04,K.steelD,SM,{ab:.6});block(x-w/2,y-d/2,x+w/2,y+d/2)};
 const roundTable=(x,y,h,r)=>{B('OFFICE FURNITURE',true).cyl(x,y,h-.04,h,r,K.wood,SF(.4),14,{ab:1});B('OFFICE FURNITURE',true).cyl(x,y,0,h-.04,.04,K.steelD,SM,6);B('OFFICE FURNITURE',true).cyl(x,y,0,.02,.3,K.steelD,SM,10);block(x-r,y-r,x+r,y+r)};
 const lightPanel=(x,y,w,d,e)=>{const b=B('LIGHTS',false);b.box(x-w/2,y-d/2,HC-.04,x+w/2,y+d/2,HC-.01,K.panel,SF(.4,0,e||1.0),{ab:1,at:1});b.box(x-w/2-.02,y-d/2-.02,HC-.045,x+w/2+.02,y+d/2+.02,HC-.03,K.steel,SM,{ab:1})};
 const sprink=(x,y)=>{B('SPRINKLER & NOZZLES SYSTEM',false).cyl(x,y,HC-.07,HC-.01,.03,C(0xc9a24a),SM,6);B('SPRINKLER & NOZZLES SYSTEM',false).cyl(x,y,HC-.1,HC-.07,.015,K.steel,SM,5)};
 const detector=(x,y)=>{B('DETECTORS',false).cyl(x,y,HC-.05,HC-.01,.055,K.white,SR,10);B('DETECTORS',false).cyl(x,y,HC-.065,HC-.05,.03,K.white,SR,8)};
 const diffuser=(x,y,s)=>{s=s||.6;B('GRILLES & DIFFUSERS',false).box(x-s/2,y-s/2,HC-.03,x+s/2,y+s/2,HC-.005,K.white,SF(.5,.2),{ab:1});for(let k=-2;k<=2;k++)B('GRILLES & DIFFUSERS',false).box(x-s/2+.04,y+k*s*.18-.008,HC-.034,x+s/2-.04,y+k*s*.18+.008,HC-.028,K.steel,SM,{ab:1})};
 const cassette=(x,y)=>{const b=B('CASSETTE UNITS',false);b.box(x-.42,y-.42,HC-.06,x+.42,y+.42,HC-.01,K.white,SF(.45),{ab:1});b.box(x-.3,y-.3,HC-.065,x+.3,y+.3,HC-.055,C(0xd4d6d8),SF(.7),{ab:1});for(const[a,c]of[[-.39,0],[.39,0],[0,-.39],[0,.39]])b.box(x+a-.025-(c?.3:0)*0,y+c-.025,HC-.066,x+a+.025+(c?0:0),y+c+.025,HC-.058,K.black,SP,{ab:1})};
 const cctv=(x,y)=>smartCam(x,y,false);
 const reader=(x,y,z,face)=>{const f=face==='N'?1:-1,b=B('BIOMETRIC ACCESS',true),y0=y,y1=y+f*.05,Z0=1.0;
  // wall terminal: face-recognition camera and screen on top, fingerprint pad and card zone below
  b.box(x-.09,Math.min(y0,y1),Z0,x+.09,Math.max(y0,y1),Z0+.42,K.black,SP,{ab:1});
  const yf=y+f*.0505;
  b.q([[x-.075,yf,Z0+.2],[x+.075,yf,Z0+.2],[x+.075,yf,Z0+.4],[x-.075,yf,Z0+.4]],[0,f,0],C(0x2a6ea8),1,SE(.9));                       // face screen
  b.q([[x-.035,yf+f*.001,Z0+.25],[x+.035,yf+f*.001,Z0+.25],[x+.035,yf+f*.001,Z0+.36],[x-.035,yf+f*.001,Z0+.36]],[0,f,0],C(0xbfe3ff),1,SE(1.2)); // face frame
  b.box(x-.012,Math.min(y,y+f*.06),Z0+.395,x+.012,Math.max(y,y+f*.06),Z0+.41,C(0x101418),SP,{ab:1});                                   // camera lens
  b.box(x-.03,Math.min(y,y+f*.058),Z0+.09,x+.03,Math.max(y,y+f*.058),Z0+.17,C(0x1d4f7a),SE(.7),{ab:1});                              // fingerprint pad
  b.box(x-.07,Math.min(y,y+f*.056),Z0+.015,x+.07,Math.max(y,y+f*.056),Z0+.075,C(0x33ff88),SE(1.0),{ab:1})};                           // card zone / status
 const smartCam=(x,y,ptz)=>{const b=B('CCTV SYSTEM',false);b.cyl(x,y,HC-.1,HC-.01,.085,K.white,SR,12);b.sph(x,y,HC-.11,.07,C(0x151a1e),SP,null);b.box(x+.045,y-.012,HC-.115,x+.075,y+.012,HC-.1,C(0x4aa8ff),SE(1.4),{ab:1});
  if(ptz)b.cyl(x,y,HC-.18,HC-.1,.04,K.steelD,SM,8)};
 const wallCam=(x,y,z,dir)=>{const b=B('CCTV SYSTEM',false),f=dir==='N'?1:dir==='S'?-1:0,g=dir==='E'?1:dir==='W'?-1:0;
  b.box(x-.03,y-.03,z,x+.03,y+.03,z+.12,K.white,SR,{ab:1});b.box(x-.04+f*.0*0,y-.04,z+.1,x+.04+g*.18,y+.04+f*.18,z+.17,K.white,SR,{ab:1});b.box(x+g*.19-.015,y+f*.19-.015,z+.12,x+g*.2+.015,y+f*.2+.015,z+.155,C(0x4aa8ff),SE(1.4),{ab:1})};
 const signs_=(txtAr,txtEn,x,y,z,w,h,face,bg)=>signs.push({txtAr,txtEn,x,y,z,w,h,face,bg});

 /* ---- sign-boards as canvas planes (rendered later) */
 function signMesh(s){const cv=document.createElement('canvas');cv.width=512;cv.height=Math.round(512*s.h/s.w);const c=cv.getContext('2d');
  c.fillStyle=s.bg||'#23303a';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#fff';c.textAlign='center';c.direction='rtl';
  c.font='700 '+Math.round(cv.height*.42)+'px "IBM Plex Sans Arabic",Tahoma';c.fillText(s.txtAr,256,cv.height*.5);c.direction='ltr';
  c.font='500 '+Math.round(cv.height*.26)+'px "IBM Plex Sans Arabic",Tahoma';c.fillStyle='#d6dde3';c.fillText(s.txtEn,256,cv.height*.84);
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;const m=new THREE.MeshBasicMaterial({map:t,toneMapped:false,clippingPlanes:[ctx.plane],side:THREE.DoubleSide});
  const g=new THREE.PlaneGeometry(s.w,s.h),me=new THREE.Mesh(g,m);
  // plane lies in x-z; rotate to face
  const rz={S:0,N:Math.PI,E:-Math.PI/2,W:Math.PI/2}[s.face||'S'];me.rotation.set(Math.PI/2,0,0);const gr=new THREE.Group;gr.add(me);gr.rotation.z=rz;gr.position.set(s.x,s.y,s.z);
  const o=new THREE.Mesh(new THREE.BufferGeometry(),m);o.visible=false;return gr}

 /* ===================================================================== LAYOUT */
 const OFFW=[[X0,20],[40,X1]];
 // exterior shell
 ext('x',0.15,0,W,{curtain:fl===1,open:fl===1?[[29,31]]:[]});            // south
 ext('x',DP-.15,0,W);                                                     // north
 ext('y',0.15,0,DP);ext('y',W-.15,0,DP);                                  // west, east
 // corridor walls
 const coreD=[[21.9-1,21.9+1],[25.3-.9,25.3+.9],[28-.9,28+.9],[32.2-1,32.2+1],[37.3-1,37.3+1]];
 wall('x',15,X0,20,{open:[[8.5,11.5]],t:.2,sy:'WALL'});                    // west office: open doorway
 wall('x',15,40,X1,{open:[[48.5,51.5]],t:.2});
 wall('x',15,20,40,{open:coreD,t:.25,col:K.wallD});                       // core front
 // core internal walls
 wall('y',20,15.1,Y1,{t:.2});wall('y',40,15.1,Y1,{t:.2});                  // core sides
 wall('y',23.7,15.1,24,{t:.2,col:K.wallD});                              // stair shaft east wall
 wall('y',24.3,15.1,Y1,{t:.2});                                           // lift shaft west
 wall('y',29.6,15.1,Y1,{t:.2});                                           // lift shaft east / WC west
 wall('y',34.8,15.1,Y1,{t:.2});                                           // men / women
 wall('y',26.6,15.1,19.4,{t:.1,col:K.wallD,sy:'WALL'});                    // between lifts (inside shaft)
 wall('x',24.2,20,23.8,{t:.2});                                           // stair shaft north (closed above flight 2 turn)
 wall('x',19.4,24.3,29.6,{t:.2});                                         // lift shaft back
 st('WALL',24.3,19.4,0,29.6,Y1,HC,K.wallD,SR);block(24.3,19.4,29.6,Y1);    // service rooms behind the lifts (not accessible)
 // doors in the core
 const stairTo=fl===1?'Z12':'Z11',liftTo=stairTo;
 door({x:21.9,y:15.12,r:0,w:1,to:stairTo,kind:'stair',go:1.9,noNB:1,mat:'steel',sy:'STAIRCASE'});
 door({x:25.3,y:15.12,r:0,slide:1,w:.9,to:liftTo,kind:'lift',go:1.2,sy:'ELEVATORS'});
 door({x:28,y:15.12,r:0,slide:1,w:.9,to:liftTo,kind:'lift',go:1.2,sy:'ELEVATORS'});
 door({x:32.2,y:15.12,r:0,w:1,mat:'wood',sy:'DOOR'});
 door({x:37.3,y:15.12,r:0,w:1,mat:'wood',sy:'DOOR'});
 if(fl===1)door({x:30,y:.15,r:Math.PI,w:1,to:'Z10',kind:'ent',mat:'glass',sy:'DOOR'});
 // lift cars
 for(const cx of[25.3,28]){const x0=cx-1,x1=cx+1,y0=15.25,y1=17.4;
  st('ELEVATORS',x0,y0,0,x1,y1,.02,C(0x8a8d90),SM,{ab:1});st('ELEVATORS',x0,y1-.05,0,x1,y1,2.4,K.lift,SM,{ab:.9});st('ELEVATORS',x0,y0,0,x0+.05,y1,2.4,K.lift,SM,{ab:.9});st('ELEVATORS',x1-.05,y0,0,x1,y1,2.4,K.lift,SM,{ab:.9});
  st('ELEVATORS',x0,y0,2.4,x1,y1,2.45,C(0xe6e6e4),SF(.5),{ab:1});
  B('LIGHTS',false).box(x0+.3,y0+.4,2.39,x1-.3,y1-.4,2.4,K.panel,SF(.4,0,1.1),{ab:1});
  st('ELEVATORS',x0+.15,y1-.07,.9,x1-.15,y1-.05,2.2,C(0xc9d3d8),SF(.04,.95),{ab:1});          // mirror
  box('ELEVATORS',x0+.05,y1-.09,.88,x1-.05,y1-.065,.93,K.steelD,SM,{ab:1});                     // handrail
  box('ELEVATORS',x1-.1,y0+.35,1.0,x1-.05,y0+.55,1.5,K.steelD,SP,{ab:1});for(let k=0;k<4;k++)box('ELEVATORS',x1-.105,y0+.37,1.05+k*.1,x1-.095,y0+.43,1.1+k*.1,K.amber,SE(.9),{ab:1});
  // arrival lamp above the door
  box('ELEVATORS',cx-.2,15.0,2.2,cx+.2,15.01,2.3,K.amber,SE(1.0),{ab:1});
  block(x0,y0,x0+.05,y1);block(x1-.05,y0,x1,y1);block(x0,y1-.05,x1,y1);
  reader(cx+1.3,14.99,1.0,'S')}
 // stair shaft
 (function(){const sg=fl===1?1:-1,x0=20.35,x1=23.55,STEP=.175,RUN=.28;
  // landing at the entrance level
  st('STAIRCASE',20.2,15.25,-.02,23.7,17.4,0,C(0x9aa0a0),SF(.8),{ab:1});
  const stepsPer=12;let z=0,y=17.4;
  for(let k=0;k<stepsPer;k++){const z0=sg*(k*STEP),zz=sg*((k+1)*STEP);const a=Math.min(0,zz-.02*0),b=Math.max(0,zz);box('STAIRCASE',x0,y,Math.min(z0,zz)-.0,x0+1.5,y+RUN,Math.max(z0,zz),C(0xb0b3b2),SF(.7),{ab:.8});y+=RUN}
  // mid landing
  const zm=sg*stepsPer*STEP;box('STAIRCASE',x0,y,Math.min(0,zm),x1,y+1.44,Math.max(0,zm)+.0,C(0xb0b3b2),SF(.7),{ab:.9});
  let y2=y+1.44;
  for(let k=0;k<stepsPer;k++){const zz=sg*(stepsPer+k+1)*STEP,z0=sg*(stepsPer+k)*STEP;box('STAIRCASE',x1-1.5,y2-RUN,Math.min(z0,zz),x1,y2,Math.max(z0,zz),C(0xb0b3b2),SF(.7),{ab:.8});y2-=RUN}
  // upper landing slab at the other level
  box('STAIRCASE',20.2,15.25,Math.min(0,sg*4.2)-.0,23.7,Math.abs(y2)>0?y2+.001:18.8,sg*4.2+(sg>0?0:0),C(0xb0b3b2),SF(.8),{ab:1});
  // handrails
  for(const hx of[x0+1.5,x1-1.5])B('STAIRCASE',true).box(hx-.02,17.4,Math.min(.9,.9),hx+.02,y+1.44,.96,K.steelD,SM,{ab:1});
  block(x0,17.4,x1,y+1.44);
  box('STAIRCASE',22.7,15.25,.05,23.7,15.45,1.8,C(0xb94a3f),SR,{ab:.7});   // fire hose cabinet
  B('FIRE HOSE CABINET',true).box(23.45,15.4,1.0,23.69,16.2,1.9,C(0xb83a30),SR,{ab:1});
  B('EMERGENCY LIGHTS',false).box(21.5,15.3,2.45,22.3,15.34,2.55,K.panel,SF(.4,0,1.0),{ab:1});
 })();

 /* restrooms: men x 29.8..34.7, women x 34.9..39.9 */
 function restroom(x0,x1,men){const y0=15.35,y1=Y1-.1,cx=(x0+x1)/2;
  const tileW=K.panel,partC=K.hpl;
  // wall tiles (white ceramic up to 2.4)
  st('WALL',x0,y0,0,x0+.015,y1,2.4,C(0xf2f2f0),SF(.18,.1),{ab:.8});st('WALL',x1-.015,y0,0,x1,y1,2.4,C(0xf2f2f0),SF(.18,.1),{ab:.8});st('WALL',x0,y1-.015,0,x1,y1,2.4,C(0xf2f2f0),SF(.18,.1),{ab:.8});
  // entrance baffle
  st('WALL',men?cx-2.5+.0:x0+1.8,17.4,0,men?x1-2.5+.0:x1,17.5,HC,K.wall,SR,{ab:.8});block(men?x0+.1:x0+1.8,17.38,men?x1-2.5:x1-.1,17.52);
  // stalls along the west wall (door side), facing east
  const ns=men?5:10,sy0=men?19.6:18.2,pitch=1.0;
  for(let k=0;k<ns;k++){const ya=sy0+k*pitch;
   box('WATER CLOSETS',x0+.05,ya+.0,.15,x0+1.75,ya+.03,1.95,partC,SF(.45),{ab:.8});
   box('WATER CLOSETS',x0+1.72,ya+.07,.15,x0+1.75,ya+.92,.95,partC,SF(.45),{ab:.8});box('WATER CLOSETS',x0+1.72,ya+.07,1.5,x0+1.75,ya+.92,1.95,partC,SF(.45),{ab:.8});  // door with gap
   // bowl
   box('WATER CLOSETS',x0+.12,ya+.3,0,x0+.7,ya+.7,.4,K.white,SF(.15),{ab:.6});box('WATER CLOSETS',x0+.08,ya+.28,.3,x0+.22,ya+.72,.95,K.white,SF(.18),{ab:.7});box('WATER CLOSETS',x0+.2,ya+.3,.4,x0+.62,ya+.7,.44,C(0xe6e6e3),SF(.2),{ab:1});
   box('WATER CLOSETS',x0+.05,ya+.8,.65,x0+.12,ya+.88,.8,K.steel,SM,{ab:1});
   if(k%2===0&&!men||men)box('WATER CLOSETS',x0+.4,ya+.02,.08,x0+.6,ya+.04,.18,K.steelD,SM,{ab:1})}
  block(x0+.05,sy0,x0+1.75,sy0+ns*pitch);
  // basins along the east wall
  const nb=men?5:6,by0=men?19.6:19.4,bp=1.0;
  box('WASH BASINS',x1-.58,by0-.2,.8,x1-.02,by0+nb*bp+.2,.86,K.stone,SF(.25,.1),{ab:1});box('WASH BASINS',x1-.56,by0-.18,0,x1-.04,by0+nb*bp+.18,.8,C(0x60646a),SR,{ab:.6});
  block(x1-.6,by0-.2,x1-.02,by0+nb*bp+.2);
  for(let k=0;k<nb;k++){const ya=by0+k*bp+.5;
   box('WASH BASINS',x1-.5,ya-.23,.86,x1-.14,ya+.23,.97,K.white,SF(.12),{ab:1});box('WASH BASINS',x1-.46,ya-.19,.93,x1-.18,ya+.19,.975,C(0xc9cbcc),SF(.1,.2),{ab:1});
   B('WASH BASINS',true).cyl(x1-.14,ya,.97,1.07,.015,K.steel,SM,6);box('WASH BASINS',x1-.19,ya-.012,1.06,x1-.07,ya+.012,1.09,K.steel,SM,{ab:1});
   box('WASH BASINS',x1-.1,ya-.2,1.05,x1-.05,ya-.14,1.15,C(0x3d8f7a),SF(.3),{ab:1});
   st('MIRRORS',x1-.03,ya-.45,1.15,x1-.015,ya+.45,2.15,C(0xdfe7ea),SF(.03,1.0),{ab:1})}
  for(let k=0;k<nb;k+=2)box('HAND DRYERS',x1-.12,by0+k*bp+1.02,1.1,x1-.02,by0+k*bp+1.4,1.5,K.white,SF(.3),{ab:1});
  box('WATER CLOSETS',x1-.45,by0+nb*bp+.4,0,x1-.15,by0+nb*bp+.7,.7,K.steelD,SM,{ab:.6});
  if(men){for(let k=0;k<4;k++){const xa=x0+2.0+k*.8; // urinals on the north wall
    box('URINALS',xa,Y1-.2,.55,xa+.4,Y1-.1,1.3,K.white,SF(.15),{ab:.8});box('URINALS',xa-.02,Y1-.4,.6,xa+.42,Y1-.2,.65,K.white,SF(.15),{ab:1});
    if(k)box('WATER CLOSETS',xa-.02,Y1-.5,.65,xa,Y1-.1,1.5,partC,SF(.45),{ab:.8});}
   block(x0+1.9,Y1-.55,x0+5.3,Y1-.1)}
  // ceiling lights + vents
  for(let j=0;j<4;j++){lightPanel(cx,19+j*3.4,1.2,.3,.95);diffuseSmall(cx+1.2,19+j*3.4)}
  sprink(cx,18.3);sprink(cx,24);detector(cx+.8,21);
  floorTile(x0,y0,x1,y1,tileW)}
 const diffuseSmall=(x,y)=>diffuser(x,y,.4);
 const floorRects=[];
 const floorTile=(x0,y0,x1,y1)=>{};

 /* ---- ground / first floor programme */
 // 1) open offices
 for(const[xa,xb]of OFFW){const bx=[xa+.8+(xa>30?.2:0),xa+.8+8.4+1.6+(xa>30?.2:0)];
  for(const y0 of[17.0,21.2,25.4])for(const x0 of[bx[0],bx[1]])bench(x0,y0,6)}
 // columns, printers, phone booths, plants
 for(const xc of[10.2,49.8]){for(const yc of[19.9,24.1]){box('WALL',xc-.25,yc-.25,0,xc+.25,yc+.25,HC,K.wall,SR,{ab:.8});block(xc-.25,yc-.25,xc+.25,yc+.25)}}
 for(const[px,py]of[[1.2,16.0],[19.2,16.0],[40.9,16.0],[58.6,16.0],[1.2,29.0],[19.0,29.0],[40.9,29.0],[58.8,29.0]])plant(px,py,.9,.45);
 for(const px of[5.4,54.6]){box('OFFICE FURNITURE',px-.5,29.2,0,px+.5,29.6,.9,K.steel,SM,{ab:.6});box('OFFICE FURNITURE',px-.4,28.9,.9,px+.4,29.6,1.2,K.white,SR,{ab:.8});block(px-.5,28.8,px+.5,29.6)}
 for(const bx_ of[[13,29.0],[47,29.0]]){const[px,py]=bx_;gwall('x',py-1.2,px-1.1,px+1.1,{});gwall('y',px-1.1,py-1.2,Y1,{});gwall('y',px+1.1,py-1.2,Y1,{});
  box('OFFICE FURNITURE',px-.8,py+.2,.72,px+.8,py+.8,.75,K.wood,SF(.45),{ab:1});sofa(px-.75,py-.6,px+.75,py-.2,'S',K.fabricR);}

 // 2) south band
 const meetRooms=[[X0,5.65],[5.65,11],[11,16.35],[16.35,21.7]];
 function meeting(xa,xb,k){const cx=(xa+xb)/2,y0=6.1,y1=11.9,cy=(y0+y1)/2;
  table('OFFICE FURNITURE',cx,cy,3.4,1.2,.74,K.wood);
  for(let i=0;i<4;i++){chair('OFFICE FURNITURE',cx-1.3+i*.87,cy-.95,Math.PI/2,K.fabric);chair('OFFICE FURNITURE',cx-1.3+i*.87,cy+.95,-Math.PI/2,K.fabric)}
  chair('OFFICE FURNITURE',cx-1.95,cy,0,K.fabric);chair('OFFICE FURNITURE',cx+1.95,cy,Math.PI,K.fabric);
  // wall display + sound bar + camera
  B('MEETING ROOM AV',true).box(cx-.9,y0+.12,.95,cx+.9,y0+.17,1.95,K.black,SP,{ab:1});
  const sc=signMesh({txtAr:'',txtEn:'',x:0,y:0,z:0,w:1,h:1});
  B('MEETING ROOM AV',true).q([[cx-.86,y0+.171,1.0],[cx+.86,y0+.171,1.0],[cx+.86,y0+.171,1.9],[cx-.86,y0+.171,1.9]],[0,1,0],k%2?K.screenW:C(0x274b78),1,SE(.5));
  B('MEETING ROOM AV',true).box(cx-.5,y0+.12,.85,cx+.5,y0+.18,.93,K.black,SP,{ab:1});
  B('MEETING ROOM AV',true).box(cx-.12,y0+.15,1.97,cx+.12,y0+.22,2.04,K.black,SP,{ab:1});
  // spider phone on the table
  B('MEETING ROOM AV',true).cyl(cx,cy,.74,.77,.12,K.black,SP,8);
  cassette(cx,cy);lightPanel(cx-1.5,cy,1.2,.3);lightPanel(cx+1.5,cy,1.2,.3);sprink(cx-2,cy-1.5);sprink(cx+2,cy+1.5);detector(cx,cy+2);
  // acoustic panels
  st('OFFICE FURNITURE',xa+.12,cy-1.2,1.2,xa+.17,cy+1.2,2.1,K.fabricG,SR,{ab:1});
  // whiteboard
  box('OFFICE FURNITURE',xb-.17,cy-1,.9,xb-.13,cy+1,1.9,C(0xf4f5f6),SF(.15),{ab:1})}
 meetRooms.forEach(([a,b],k)=>meeting(a,b,k));
 // glass walls of the meeting block
 gwall('x',12,X0,21.7,{open:meetRooms.map(([a,b])=>[(a+b)/2-1,(a+b)/2+1]),frost:true});
 gwall('x',6,X0,21.7,{frost:true});
 for(const x of[5.65,11,16.35])gwall('y',x,6,12,{});
 gwall('y',21.7,.3,12,{});
 meetRooms.forEach(([a,b],k)=>{const cx=(a+b)/2;door({x:cx,y:12,r:Math.PI,w:1,mat:'glass',sy:'DOOR'});reader(cx-1.3,11.99,1.0,'N');
  signs_('غرفة اجتماعات '+(k+1),'Meeting room '+(k+1),cx+1.5,11.93,2.15,.9,.28,'N','#2c4252')});
 // light + ceiling services in the lounge
 // 3) lounge (ground/first)
 for(let k=0;k<3;k++){sofa(1.0+k*5.5,.9,4.2+k*5.5,1.9,'S',[K.fabricB,K.fabricR,K.fabricG][k]);table('OFFICE FURNITURE',2.6+k*5.5,3.0,1.0,.6,.42,K.woodD);}
 for(let k=0;k<3;k++){roundTable(17.8+k*.0,2.2+k*1.5,1.05,.35);}
 chair('OFFICE FURNITURE',17.0,2.2,0,K.fabricB);chair('OFFICE FURNITURE',18.6,3.7,Math.PI,K.fabricB);chair('OFFICE FURNITURE',17.0,3.7,0,K.fabricR);
 plant(.9,5.2,1.2,.55);plant(21,5.2,1.2,.55);plant(21,.9,1.0,.5);
 for(let k=0;k<4;k++)lightPanel(3+k*5.2,3,1.2,.3);for(let k=0;k<4;k++){sprink(3+k*5.2,1.5);detector(5.5+k*5.2,4.5)}
 if(fl===1){
  for(const[px,py]of[[26,3],[34,3],[30,9],[42,2],[50,2],[56,2],[44,8],[52,8],[58,10],[24,11],[36,11]])cctv(px,py);smartCam(30,1.2,true);smartCam(30,11,true);
  /* lobby */
  const cx=30;
  box('OFFICE FURNITURE',27.4,7.2,0,32.6,8.3,1.1,K.woodD,SF(.4),{ab:.6});box('OFFICE FURNITURE',27.3,7.1,1.1,32.7,8.4,1.14,K.stone,SF(.2,.1),{ab:1});block(27.3,7.1,32.7,8.4);
  B('WORKSTATIONS',true).box(28.2,7.7,1.14,28.6,7.8,1.4,K.black,SP);monitor('WORKSTATIONS',29,7.95,1.14,'S',K.screenW);monitor('WORKSTATIONS',31.5,7.95,1.14,'S',K.screenD);
  chair('OFFICE FURNITURE',29,8.9,-Math.PI/2,K.fabric);chair('OFFICE FURNITURE',31.5,8.9,-Math.PI/2,K.fabric);
  box('OFFICE FURNITURE',26,9.6,0,34,9.75,2.8,K.woodD,SF(.5),{ab:.7});for(let k=0;k<16;k++)box('OFFICE FURNITURE',26.1+k*.5,9.55,.1,26.2+k*.5,9.62,2.7,C(0x7a5a3a),SR,{ab:.8});block(26,9.5,34,9.8);
  signs_('الاستقبال','Reception',30,9.5,2.25,2.2,.6,'S','#1f3a4a');
  sofa(22.8,2.2,26.3,3.4,'S',K.fabricB);sofa(33.7,2.2,37.2,3.4,'S',K.fabricG);table('OFFICE FURNITURE',24.5,4.2,1.2,.6,.42,K.woodD);table('OFFICE FURNITURE',35.5,4.2,1.2,.6,.42,K.woodD);
  plant(23,.9,1.4,.6);plant(37,.9,1.4,.6);plant(23,11.2,1.3,.55);plant(37,11.2,1.3,.55);plant(24.5,6.2,1.6,.65);plant(35.5,6.2,1.6,.65);
  for(const[px,py]of[[26,2],[34,2],[26,8],[34,8],[30,4],[30,12.5],[24,13.5],[36,13.5]])lightPanel(px,py,1.2,.3);
  cctv(30,5);cctv(23,13.5);cctv(37,13.5);reader(28.0,.42,1.0,'N');reader(32.0,.42,1.0,'N');
  /* coffee shop */
  const o_=[39.5,1.2];
  box('COFFEE MACHINES',41,10.0,0,57.6,11.0,1.05,K.woodD,SF(.4),{ab:.6});box('COFFEE MACHINES',40.9,9.9,1.05,57.7,11.1,1.09,K.stone,SF(.2,.1),{ab:1});block(40.9,9.9,57.7,11.1);
  box('COFFEE MACHINES',46,10.2,1.09,46.9,10.8,1.5,K.steel,SM,{ab:.8});box('COFFEE MACHINES',47.0,10.3,1.09,47.35,10.7,1.4,K.steelD,SM,{ab:.8});box('COFFEE MACHINES',44.5,10.3,1.09,45.0,10.7,1.4,K.steelD,SM,{ab:.8});
  box('OFFICE FURNITURE',41,11.55,.05,57.7,11.75,2.1,K.woodD,SF(.45),{ab:.7});
  for(let k=0;k<3;k++){st('OFFICE FURNITURE',41.3,11.5,.9+k*.45,57.5,11.78,.93+k*.45,K.wood,SF(.5),{ab:1})}
  box('COFFEE MACHINES',52,10.2,1.09,55.2,10.9,1.9,C(0xc8d9dc),SF(.1,.1),{ab:.7});                  // display fridge
  for(let k=0;k<4;k++)B('COFFEE MACHINES',true).cyl(41.5+k*.7,10.5,1.09,1.4,.12,C(0xb9bec2),SM,8);
  signs_('مقهى','Café',49,11.9,2.45,2.6,.7,'S','#3a2a1f');
  for(let k=0;k<3;k++)B('LIGHTS',false).cyl(44+k*3.4,10.5,2.2,2.55,.28,C(0xe8cf9a),SE(.8),12);
  let ti=0;for(const py of[3.2,6.2])for(let k=0;k<5;k++){const px=40.4+k*3.7;roundTable(px,py,.74,.4);chair('OFFICE FURNITURE',px-.7,py,0,K.fabricR);chair('OFFICE FURNITURE',px+.7,py,Math.PI,K.fabricR);for(let j=0;j<1;j++)B('LIGHTS',false).cyl(px,py,2.2,2.55,.22,C(0xe8cf9a),SE(.7),10);ti++}
  sofa(58,1.0,59.4,6.5,'W',K.fabricB);sofa(40.0,.8,45.5,1.9,'S',K.fabricG);table('OFFICE FURNITURE',57,3.6,.7,.7,.42,K.woodD);
  plant(58.7,8.5,1.5,.6);plant(39.6,8.6,1.4,.55);
  for(let k=0;k<4;k++)for(let j=0;j<2;j++)lightPanel(42+k*4.5,3+j*4.5,1.2,.3,.7);
 }else{
  /* first floor: directors' offices + break room + training */
  for(let k=0;k<8;k++){const xa=22+k*4.71,xb=xa+4.71,cx=(xa+xb)/2;
   table('OFFICE FURNITURE',cx,2.5,1.8,.85,.74,K.woodD);chair('OFFICE FURNITURE',cx,3.5,-Math.PI/2,K.fabric);chair('OFFICE FURNITURE',cx-.5,1.3,Math.PI/2,K.fabricB);chair('OFFICE FURNITURE',cx+.5,1.3,Math.PI/2,K.fabricB);
   monitor('WORKSTATIONS',cx-.3,2.6,.74,'S',K.screenOn);monitor('WORKSTATIONS',cx+.35,2.6,.74,'S',K.screenW);
   sofa(xa+.3,4.9,xa+1.7,5.9,'N',K.fabricG);plant(xb-.6,.9,1.2,.45);box('OFFICE FURNITURE',xb-1.3,5.3,0,xb-.3,5.9,1.3,K.steel,SM,{ab:.7});
   lightPanel(cx,2.5,1.2,.3);lightPanel(cx,4.7,1.2,.3);sprink(cx-1.5,1.5);detector(cx+1.5,4);
   if(k)wall('y',xa,.3,6.1,{t:.12,col:K.wall});
   door({x:cx,y:6.2,r:Math.PI,w:1,mat:'glass',sy:'DOOR'});signs_('مكتب '+(k+1),'Office '+(k+1),cx+1.4,6.13,2.15,.9,.28,'N','#2c4252')}
  gwall('x',6.2,22,X1,{open:Array.from({length:8},(_,k)=>[22+k*4.71+2.355-1,22+k*4.71+2.355+1]),frost:false,mull:2.35});
  wall('y',22,.3,6.1,{t:.12});
  // training area x 22..38, y 7..12
  for(let r=0;r<3;r++)for(let k=0;k<6;k++)chair('OFFICE FURNITURE',24+k*1.9,8.9+r*1.0,-Math.PI/2*1+Math.PI,K.fabricB);
  box('MEETING ROOM AV',23,11.6,.9,30,11.7,2.2,K.black,SP,{ab:1});B('MEETING ROOM AV',true).q([[23.1,11.59,1.0],[29.9,11.59,1.0],[29.9,11.59,2.1],[23.1,11.59,2.1]],[0,-1,0],C(0x274b78),1,SE(.5));
  plant(37,7.4,1.4,.55);plant(22.8,7.4,1.4,.55);
  for(let k=0;k<3;k++)for(let j=0;j<2;j++)lightPanel(25+k*4.5,8+j*2.6,1.2,.3);
  // break room x 38..59.7, y 7..12
  box('COFFEE MACHINES',39.5,11.2,0,58.5,11.9,.9,K.woodD,SF(.4),{ab:.6});box('COFFEE MACHINES',39.4,11.15,.9,58.6,11.9,.94,K.stone,SF(.2,.1),{ab:1});block(39.4,11.1,58.6,11.9);
  box('COFFEE MACHINES',41,11.3,.94,41.9,11.8,1.4,K.steel,SM,{ab:.8});box('COFFEE MACHINES',44,11.3,.94,44.5,11.7,1.3,K.steelD,SM,{ab:.8});
  for(let k=0;k<4;k++)box('OFFICE FURNITURE',39.5+k*1.2,11.78,1.5,40.6+k*1.2,11.9,2.3,K.woodD,SF(.5),{ab:.8});
  box('COFFEE MACHINES',51,11.3,0,52.2,11.9,1.9,C(0x2d5d8c),SF(.2,.2),{ab:.6});box('COFFEE MACHINES',53,11.3,0,54.2,11.9,1.9,C(0xb0372f),SF(.2,.2),{ab:.6});
  for(let k=0;k<5;k++){const px=41+k*3.6,py=8.8;roundTable(px,py,.74,.45);chair('OFFICE FURNITURE',px-.8,py,0,K.fabricR);chair('OFFICE FURNITURE',px+.8,py,Math.PI,K.fabricR)}
  sofa(57.8,7.4,59.4,10.5,'W',K.fabricG);plant(39,7.4,1.3,.5);
  for(let k=0;k<4;k++)for(let j=0;j<2;j++)lightPanel(41+k*4.5,8+j*2.6,1.2,.3,.8);
  signs_('غرفة الاستراحة','Break room',48,6.25,2.6,2.2,.55,'N','#2d4a3a');
  // dividing wall between break room / training and the director offices handled by the glass row above
 }
 // lobby/corridor lights & services
 for(let k=0;k<12;k++){lightPanel(2.5+k*4.85,13.5,1.2,.3);if(k%2)sprink(2.5+k*4.85,13.5);}
 for(let k=0;k<6;k++)diffuser(4.5+k*9.5,13.5);
 detector(15,13.5);detector(45,13.5);reader(19.9,14.9,1.0,'S');reader(40.1,14.9,1.0,'S');reader(30.2,14.9,1.0,'S');
 // smart cameras everywhere
 for(let k=0;k<9;k++)cctv(3+k*6.6,13.5);
 for(const[xa,xb]of OFFW)for(let x=xa+3;x<xb;x+=6.2)for(const y of[16.3,22.5,28.4])cctv(x,y);
 for(const[px,py]of[[3,3.5],[10,3.5],[18,3.5],[5,9],[16,9]])cctv(px,py);
 for(const[a,b]of meetRooms)smartCam((a+b)/2,8.3,false);
 for(const x of[32.2,37.3])wallCam(x,15.05,2.5,'S');
 for(const x of[25.3,28,21.9])wallCam(x,15.3,2.55,'S');
 smartCam(30.2,17,true);smartCam(36,16,false);smartCam(22,16.3,false);
 for(const[px,py]of[[31.5,17.0],[32.2,26],[37.3,17],[37.3,26]])cctv(px,py);
 wallCam(.55,14,2.6,'E');wallCam(59.45,14,2.6,'W');
 // open-office ceilings
 for(const[xa,xb]of OFFW)for(let x=xa+2.4;x<xb;x+=4.8)for(const y of[17.8,19.5,22.0,23.7,26.2,27.9]){lightPanel(x,y,1.2,.3);if(rb()>.4)diffuser(x+1.2,y+.1)}
 for(const[xa,xb]of OFFW)for(let x=xa+3;x<xb;x+=6)for(const y of[16.5,20.5,24.5,28.5]){sprink(x,y);if(rb()>.5)detector(x+1.5,y)}
 // restrooms
 restroom(29.8,34.7,true);restroom(34.9,39.9,false);
 signs_('دورات المياه – رجال','Men',32.2,14.95,2.3,1.2,.4,'S','#2c4252');signs_('دورات المياه – نساء','Women',37.3,14.95,2.3,1.2,.4,'S','#4a2c3f');
 signs_('الدرج','Stairs',21.9,14.95,2.3,.9,.3,'S','#3a4a2c');
 // corridor extras: water cooler, fire extinguishers, notice boards
 for(const x of[12,48]){box('OFFICE FURNITURE',x-.2,14.55,0,x+.2,14.9,1.1,K.steel,SM,{ab:.6});B('FIRE EXTINGUISHERS',true).cyl(x+2,14.82,.2,.75,.07,C(0xc03228),SF(.4),8)}
 for(let k=0;k<4;k++)B('FIRE EXTINGUISHERS',true).cyl(2+k*18,14.85,.2,.75,.07,C(0xc03228),SF(.4),8);
 st('SIGNS',11,14.97,1.1,13,14.99,1.9,C(0xe9e0cf),SR,{ab:1});
 // ceiling
 const ceilCol=K.ceil;st('CEILING',X0,Y0,HC,X1,Y1,HC+.05,ceilCol,SF(.9),{ab:1,at:1});
 // front-door glazing sign for the ground floor
 if(fl===1)signs_('أهلاً بكم','Welcome',30,.42,2.65,2.4,.5,'N','#1f3a4a');

 /* ---- floor: tiles with baked contact shadow */
 const TS=.6,NX=Math.round(W/TS),NY=Math.round(DP/TS);
 const rects=obs;
 const aoAt=(x,y)=>{let d=9;for(let k=0;k<rects.length;k++){const r=rects[k],dx=Math.max(r[0]-x,0,x-r[2]),dy=Math.max(r[1]-y,0,y-r[3]),dd=dx*dx+dy*dy;if(dd<d)d=dd}d=Math.sqrt(d);return 1-.5*Math.exp(-d/.55)};
 const AOg=[];for(let j=0;j<=NY;j++){const row=[];for(let i=0;i<=NX;i++)row.push(aoAt(i*TS,j*TS));AOg.push(row)}
 function floorKind(x,y){
  if(y<12&&x<21.7){return y<6?'lounge':'meet'}
  if(y>=15.1&&x>20&&x<40){if(y<19.4)return'liftlobby';if(x>=29.7)return'wc';return'service'}
  if(y>=15.1&&x<=20||y>=15.1&&x>=40)return'carpet';
  if(fl===1){if(y<12&&x>=38)return'wood';return'porcelain'}
  if(y<6.2&&x>=22)return'offcarpet';if(y>=7&&x>=38)return'wood';if(y<12&&x>=22)return'carpet';return'porcelain'}
 const FB=B('FLOOR',false);
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){
  const x=i*TS+TS/2,y=j*TS+TS/2;if(x<X0-.3||x>X1+.3||y<Y0-.3||y>Y1+.3)continue;
  const kd=floorKind(x,y),alt=((i+j)&1),jit=((i*73856093^j*19349663)&255)/255-.5;let col,sf;
  switch(kd){case'carpet':case'offcarpet':col=K.carpet.map(v=>v*(alt?1.04:.97)+jit*.01);sf=SF(.95);break;
   case'meet':col=K.carpetB.map(v=>v*(alt?1.05:.96));sf=SF(.95);break;
   case'lounge':col=(Math.floor(i/2)+Math.floor(j/2))&1?C(0x6a5f58):C(0x7a6f66);sf=SF(.95);break;
   case'wood':col=C(alt?0xb5875a:0xa97c50).map(v=>v+jit*.02);sf=SF(.35);break;
   case'wc':col=C(alt?0xd5d4d0:0xcbcac6);sf=SF(.2,.05);break;
   case'liftlobby':col=K.marble.map(v=>v*(alt?1.02:.97));sf=SF(.2,.05);break;
   case'service':col=K.tileD;sf=SF(.6);break;
   default:col=K.tile.map(v=>v*(alt?1.02:.96)+jit*.006);sf=SF(.22,.05)}
  const x0=i*TS,x1=x0+TS,y0=j*TS,y1=y0+TS;FB.q([[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],[0,0,1],col,[AOg[j][i],AOg[j][i+1],AOg[j+1][i+1],AOg[j+1][i]],sf)}
 // floor slab under the front door and lift cars handled by their own geometry

 /* ---- build meshes */
 const root=new THREE.Group,G=new THREE.Group;G.rotation.x=-Math.PI/2;root.add(G);
 const items=[],walls=[];
 for(const sy in bt){const m=bt[sy].mesh(THREE,ctx.solid,bt[sy].cast,!/^(WALL|CEILING|DOOR|ELEVATORS|STAIRCASE|GLASS|SIGNS)$/.test(sy));m.userData={sy:/^(FLOOR|WALL|CEILING)$/.test(sy)&&sy==='FLOOR'?'FLOOR':sy,base:ctx.solid};G.add(m);items.push(m)}
 for(const sy in gt){const m=gt[sy].mesh(THREE,ctx.glass,false);m.userData={sy,base:ctx.glass};m.renderOrder=3;G.add(m);items.push(m)}
 for(const m of leaves){G.add(m);items.push(m)}
 for(const s of signs){const g=signMesh(s);g.userData={};G.add(g)}
 // sign meshes are plain visuals (not selectable): fine

 /* ---- exterior backdrop, visible only while walking */
 const bg=new THREE.Group,bgm=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:THREE.DoubleSide});
 {const gb=new Batch,sky=[.62,.78,.96],haze=[.9,.88,.82],gr=[.74,.67,.55],D=140,zg=fl===1?-.02:-FLH,cx=W/2,cy=DP/2;
  const Q=(a,b,c,d,ca,cb,cc,cd)=>{const k=gb.p.length/3;for(const[p,c_]of[[a,ca],[b,cb],[c,cc],[d,cd]]){gb.p.push(...p);gb.n.push(0,0,1);gb.c.push(...c_);gb.a.push(1);gb.s.push(0,0,0)}gb.i.push(k,k+1,k+2,k,k+2,k+3)};
  const ring=[[-D,-D],[D,-D],[D,D],[-D,D]].map(p=>[cx+p[0],cy+p[1]]);
  for(let k=0;k<4;k++){const a=ring[k],b=ring[(k+1)%4];Q([a[0],a[1],zg],[b[0],b[1],zg],[b[0],b[1],zg+14],[a[0],a[1],zg+14],gr,gr,haze,haze);Q([a[0],a[1],zg+14],[b[0],b[1],zg+14],[b[0],b[1],zg+90],[a[0],a[1],zg+90],haze,haze,sky,sky)}
  Q([cx-D,cy-D,zg],[cx+D,cy-D,zg],[cx+D,cy+D,zg],[cx-D,cy+D,zg],gr,gr,gr,gr);
  const r2=rng(5);for(let k=0;k<26;k++){const a=r2()*Math.PI*2,dist=70+r2()*50,bx=cx+Math.cos(a)*dist,by=cy+Math.sin(a)*dist,w=6+r2()*10,h=10+r2()*34,cc=[.72+r2()*.08,.76+r2()*.06,.8+r2()*.06];
   const z1=zg+h;for(const[p,q]of[[[bx-w,by-w],[bx+w,by-w]],[[bx+w,by-w],[bx+w,by+w]],[[bx+w,by+w],[bx-w,by+w]],[[bx-w,by+w],[bx-w,by-w]]])Q([p[0],p[1],zg],[q[0],q[1],zg],[q[0],q[1],z1],[p[0],p[1],z1],cc.map(v=>v*.92),cc.map(v=>v*.92),cc,cc)}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(gb.p),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(gb.c),3));g.setIndex(new THREE.BufferAttribute(new Uint32Array(gb.i),1));
  const m=new THREE.Mesh(g,bgm);m.frustumCulled=false;bg.add(m)}
 bg.visible=false;G.add(bg);

 /* ---- environment: simple lit-room equirect, then prefiltered */
 const iw=128,ih=64,hf=new Uint16Array(iw*ih*4),one=THREE.DataUtils.toHalfFloat(1);
 for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){const th=(y+.5)/ih*Math.PI,ph=(x+.5)/iw*Math.PI*2,up=Math.cos(th);
  let r,g,b;if(up>0){const t=Math.pow(up,.7);r=1.05+t*1.25;g=1.06+t*1.2;b=1.05+t*1.1}else{const t=-up;r=1.0-t*.55;g=.98-t*.58;b=.95-t*.6}
  const win=Math.abs(Math.sin(th))>.5&&Math.cos(ph*2)>.55?.9:0;r+=win;g+=win*1.03;b+=win*1.1;
  const d=(y*iw+x)*4;hf[d]=THREE.DataUtils.toHalfFloat(r*.82);hf[d+1]=THREE.DataUtils.toHalfFloat(g*.82);hf[d+2]=THREE.DataUtils.toHalfFloat(b*.82);hf[d+3]=one}
 const et=new THREE.DataTexture(hf,iw,ih,THREE.RGBAFormat,THREE.HalfFloatType);et.mapping=THREE.EquirectangularReflectionMapping;et.minFilter=et.magFilter=THREE.LinearFilter;et.needsUpdate=true;
 const rt=ctx.pm.fromEquirectangular(et);

 /* ---- walk grid */
 const S_=.1,GW=Math.round(W/S_),GH=Math.round(DP/S_),u=new Uint8Array(Math.ceil(GW*GH/8)),set=(i,j)=>{if(i<0||j<0||i>=GW||j>=GH)return;const n=j*GW+i;u[n>>3]|=1<<(7-(n&7))};
 // everything blocked by default, then carve the rooms
 const walk=(x0,y0,x1,y1)=>{for(let j=Math.floor(y0/S_);j<Math.ceil(y1/S_);j++)for(let i=Math.floor(x0/S_);i<Math.ceil(x1/S_);i++){const n=j*GW+i;if(i>=0&&j>=0&&i<GW&&j<GH)u[n>>3]&=~(1<<(7-(n&7)))}};
 for(let k=0;k<u.length;k++)u[k]=255;
 walk(X0+.05,Y0+.05,X1-.05,Y1-.05);
 for(const r of obs)for(let j=Math.floor((r[1]-.02)/S_);j<Math.ceil((r[3]+.02)/S_);j++)for(let i=Math.floor((r[0]-.02)/S_);i<Math.ceil((r[2]+.02)/S_);i++)set(i,j);
 // door gaps stay free: re-carve a corridor through each door position
 for(const d of doors){const e=[Math.cos(d.r),Math.sin(d.r)],nn=[-Math.sin(d.r),Math.cos(d.r)];if(d.kind==='lift'){continue}
  for(let l=-d.w+.2;l<=d.w-.2;l+=.05)for(let n=-.35;n<=.35;n+=.05){const x=d.x+e[0]*l+nn[0]*n,y=d.y+e[1]*l+nn[1]*n;walk(x,y,x+.05,y+.05)}}
 // lift landings
 for(const cx of[25.3,28])walk(cx-.9,15.1,cx+.9,15.3);
 for(const cx of[25.3,28])walk(cx-.9,15.25,cx+.9,17.3);                    // car floor
 walk(20.35,15.25,23.55,17.3);                                             // stair landing
 const wk={x:0,y:0,s:S_,w:GW,h:GH,u,doors:[]};
 const lab=new THREE.MeshStandardMaterial({color:0xffffff});
 root.updateMatrixWorld(true);
 return{root,G,items,walls,caps:[],env:rt.texture,rt,lab,z:ctx.z,ev:et,doors,halls:[],wk,ex:1.0,ek:4.18,cp:[30,13.5,1.7],bo:0,bg,desks:()=>desks}}

/* ------------------------------------------------------------------ patch for the yard (Z10): office-building facade and the entrance door */
function yard(THREE,ctx){
 const meshes=[],b=new Batch,Lh=8.4,Y=-9.6,X0_=0,X1_=60,DX=30;
 const q=(sy,x0,y0,z0,x1,y1,z1,col,sf)=>b.box(x0,y0,z0,x1,y1,z1,col,sf||SR,{ab:.8});
 // massing behind the facade
 const body=new Batch;
 // facade plane is slightly proud of the building so it never fights with the interior skin
 const fy=Y+.17;
 const front=(z0,z1,col,sf)=>{};
 const FB=new Batch,F=(x0,z0,x1,z1,col,sf,dy)=>FB.q([[x0,fy-(dy||0),z0],[x1,fy-(dy||0),z0],[x1,fy-(dy||0),z1],[x0,fy-(dy||0),z1]],[0,1,0],col,1,sf);
 const dk=C(0x4f7388),glassS=SF(.12,.35),cl=C(0xd9d6cf);
 // plinth, glazing, spandrel, upper glazing, parapet
 F(0,0,60,.5,C(0x8d8a84),SR);
 for(const[xa,xb]of[[0,29],[31,60]]){F(xa,.5,xb,3.4,dk,glassS);F(xa,3.4,xb,4.6,cl,SF(.5));F(xa,4.6,xb,7.7,dk,glassS);F(xa,7.7,xb,Lh,cl,SF(.5))}
 F(29,2.4,31,3.4,dk,glassS);F(29,3.4,31,Lh,cl,SF(.5));F(29,4.6,31,7.7,dk,glassS);
 for(let k=0;k<=40;k++){const x=k*1.5;if(x>28.6&&x<31.4)continue;FB.q([[x-.04,fy-.02,.5],[x+.04,fy-.02,.5],[x+.04,fy-.02,3.4],[x-.04,fy-.02,3.4]],[0,1,0],C(0xaeb3b7),1,SM);FB.q([[x-.04,fy-.02,4.6],[x+.04,fy-.02,4.6],[x+.04,fy-.02,7.7],[x-.04,fy-.02,7.7]],[0,1,0],C(0xaeb3b7),1,SM)}
 // entrance frame
 for(const x of[28.95,31.05])FB.q([[x-.07,fy-.03,0],[x+.07,fy-.03,0],[x+.07,fy-.03,2.45],[x-.07,fy-.03,2.45]],[0,1,0],C(0x2b2f33),1,SM);
 FB.q([[28.9,fy-.03,2.4],[31.1,fy-.03,2.4],[31.1,fy-.03,2.5],[28.9,fy-.03,2.5]],[0,1,0],C(0x2b2f33),1,SM);
 // canopy
 b.box(26,Y,3.35,34,Y+3.2,3.5,C(0xcfccc5),SF(.45),{ab:1});b.box(26.1,Y+.1,3.28,33.9,Y+3.1,3.35,C(0x2b2f33),SM,{ab:1});
 for(const x of[26.2,33.8])b.box(x-.08,Y+3,0,x+.08,Y+3.16,3.35,C(0xb9bdc0),SM,{ab:.6});
 // side and back faces, roof (outside only)
 const SB=new Batch;SB.box(0,Y-30.2,0,60,Y-.01,Lh,C(0xcfccc5),SF(.6),{ab:.9});
 const m1=FB.mesh(THREE,ctx.solidF,true),m2=b.mesh(THREE,ctx.solid,true),m3=SB.mesh(THREE,ctx.solidF,true);
 m1.userData={sy:'WALL',base:ctx.solidF};m3.userData={sy:'WALL',base:ctx.solidF};m2.userData={sy:'WALL',base:ctx.solid};
 meshes.push(m1,m2,m3);
 const M0=new THREE.Matrix4().makeTranslation(DX,Y,0).multiply(new THREE.Matrix4().makeRotationZ(Math.PI)),lv=[];
 const dk2=C(0x0e1a24);
 for(const[s,sg]of[[1,-1],[-1,1]]){const M=M0.clone().multiply(new THREE.Matrix4().makeTranslation(-sg*0,0,0)),Mh=M0.clone().multiply(new THREE.Matrix4().makeTranslation(s>0?-1:1,0,0)),lb=new Batch;
  const a=s>0?0:-.99,c=s>0?.99:0;lb.box(a,-.03,0,c,.03,2.1,dk2,SF(.12,0),{ab:1});lb.box(a,-.035,0,c,.035,.1,C(0x2b2f33),SM,{ab:1});lb.box(a,-.035,2.0,c,.035,2.1,C(0x2b2f33),SM,{ab:1});
  const m=lb.mesh(THREE,ctx.solid,false);m.matrixAutoUpdate=false;m.matrix.copy(Mh);m.userData={sy:'DOOR',base:ctx.solid,leaf:['leaf',s,Mh.clone()]};lv.push(m);meshes.push(m)}
 const door={x:DX,y:Y,r:Math.PI,t:0,k:'swing',w:1,h:2.1,to:'Z11',lv,kind:'ent',proxy:1,own:1,go:0,noNB:false};
 return{meshes,door}}
function patchWalk(wk){ // block everything south of the facade except the doorway
 const{s,w,h,x,y}=wk,n0=Math.floor((Y_F-y)/s);
 for(let j=0;j<h;j++){const yy=y+j*s;if(yy>=Y_F-.02)break;for(let i=0;i<w;i++){const xx=x+i*s;const n=j*w+i;wk.u[n>>3]|=1<<(7-(n&7))}}
 // keep a short free strip in front of the door
 for(let j=Math.floor((Y_F-.02-y)/s);j<Math.floor((Y_F+.6-y)/s);j++)for(let i=Math.floor((29.2-x)/s);i<Math.ceil((30.8-x)/s);i++){}}
const Y_F=-9.6;
const inFoot=(x,y)=>x>=-.6&&x<=60.6&&y<-9.1;
window.OFFICE={make,yard,patchWalk,inFoot,FY:-9.55};
})();
