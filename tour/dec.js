// Unpacks a zone away from the page thread, so walking never stutters. Also usable on the page as a fallback.
var V3Ddec=async P=>{
 const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return u};
 const raw=fflate.gunzipSync(b64(P.g));let buf=raw.buffer,o0=raw.byteOffset;if(o0&3||raw.byteLength<buf.byteLength){buf=raw.slice().buffer;o0=0}
 const n=new DataView(buf,o0).getUint32(4,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o0+8,n))),b=o0+8+n;
 const parts=h.protos.map(p=>p.parts.map(q=>{const ps=new Uint16Array(buf,b+q.p,q.n*3),f=new Float32Array(q.n*3);let r=0;for(let i=0;i<f.length;i++)f[i]=ps[i]/65535*q.s[i%3]+q.lo[i%3];
  const c=[0,1,2].map(k=>q.lo[k]+q.s[k]/2);for(let i=0;i<f.length;i+=3)r=Math.max(r,(f[i]-c[0])**2+(f[i+1]-c[1])**2+(f[i+2]-c[2])**2);
  let t=null;if(q.k==='i'){const uv=new Uint16Array(buf,b+q.uv,q.n*4),A=h.atlas;t=new Float32Array(q.n*2);for(let i=0;i<q.n;i++){const r=A.r[uv[i*4+2]];t[i*2]=(r[0]+uv[i*4]/4096*r[2])/A.w;t[i*2+1]=1-(r[1]+(1-uv[i*4+1]/4096)*r[3])/A.h}}
  return{f,t,c,r:Math.sqrt(r)}}));
 const img=u=>{if(!u)return null;const k=u.indexOf(','),m=u.slice(5,u.indexOf(';'));return createImageBitmap(new Blob([b64(u.slice(k+1))],{type:m}))};
 const[a,e,...q]=await Promise.all([img(P.a),img(P.e),...h.quads.map((_,i)=>img(P.q[i]))]);
 const walk=b64(h.walk.b);h.walk.b='';return{h,buf,b,parts,a,e,q,walk,k:P.k,x:P.x}};
// the office floors: compact binary, unpacked the same way
var F3Ddec=async id=>{const r=await fetch('f/'+id+'.bin?v=1227c');if(!r.ok)throw Error(id);let raw=new Uint8Array(await r.arrayBuffer());if(raw[0]===31&&raw[1]===139)raw=fflate.gunzipSync(raw);const buf=raw.slice().buffer,n=new DataView(buf).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),b=4+n,pos=[],uvs=[];
 for(const p of h.protos){const A=[],B=[];for(const q of p.parts){const s=new Uint16Array(buf,b+q.pos,q.n*4),f=new Float32Array(q.n*3);for(let i=0;i<q.n;i++)for(let k=0;k<3;k++)f[i*3+k]=s[i*4+k]/65535*q.sp[k]+q.lo[k];A.push(f);if(q.uv==null)B.push(null);else{const t=new Uint16Array(buf,b+q.uv,q.n*2),u=new Float32Array(q.n*2);for(let i=0;i<u.length;i++)u[i]=t[i]/65535*q.us[i&1]+q.ul[i&1];B.push(u)}}pos.push(A);uvs.push(B)}
 const w=h.walk?atob(h.walk.b):'',walk=new Uint8Array(w.length);for(let i=0;i<walk.length;i++)walk[i]=w.charCodeAt(i);h.walk&&(h.walk.b='');return{h,buf,b,pos,uvs,walk}};
if(typeof document==='undefined'){const PK={};self.V3D=(id,d)=>{PK[id]=d};importScripts('lib/fflate.js');
 onmessage=async m=>{const id=m.data;try{if(id[0]==='F'){const r=await F3Ddec(id),t=[r.buf,r.walk.buffer];for(const L of[r.pos,r.uvs])L.forEach(p=>p.forEach(x=>x&&t.push(x.buffer)));postMessage({id,r},t);return}importScripts('z/'+id+'.js');const P=PK[id];delete PK[id];const r=await V3Ddec(P),t=[r.buf,r.walk.buffer,r.a,r.e];r.q.forEach(x=>x&&t.push(x));r.parts.forEach(p=>p.forEach(q=>{t.push(q.f.buffer);q.t&&t.push(q.t.buffer)}));postMessage({id,r},t)}catch(e){postMessage({id,err:String(e)})}}}
