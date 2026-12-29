// Pictures are unpacked away from the page, straight into the form this device's graphics card reads.
importScripts('basis_transcoder.js');
let M=null,C={};const ready=new Promise(r=>{const m={locateFile:f=>f};BASIS(m).then(x=>{x.initializeBasis();M=x;r()})});
const T={ETC1:0,ETC2:1,BC1:2,BC3:3,BC7:6,ASTC:10,RGBA:13};
onmessage=async e=>{const d=e.data;if(d.caps){C=d.caps;return}try{await ready;const r=await fetch('f/t/'+d.n+'.ktx2');if(!r.ok)throw Error(d.n);const u=new Uint8Array(await r.arrayBuffer()),k=new M.KTX2File(u);if(!k.isValid()){k.close();k.delete();throw Error('bad '+d.n)}
 const ua=k.isUASTC(),al=k.getHasAlpha(),L=k.getLevels();let t,f;
 if(ua){if(C.astc)t=T.ASTC,f='astc';else if(C.bptc)t=T.BC7,f='bptc';else if(C.etc2)t=al?T.ETC2:T.ETC1,f=al?'etc2a':'etc2';else if(C.dxt)t=al?T.BC3:T.BC1,f=al?'dxt5':'dxt1'}
 else if(al){if(C.etc2)t=T.ETC2,f='etc2a';else if(C.dxt)t=T.BC3,f='dxt5';else if(C.astc)t=T.ASTC,f='astc'}
 else if(C.etc2)t=T.ETC1,f='etc2';else if(C.dxt)t=T.BC1,f='dxt1';else if(C.astc)t=T.ASTC,f='astc';
 if(f==null)t=T.RGBA,f='rgba';
 if(!k.startTranscoding())throw Error('start '+d.n);const m=[];let w0=k.getWidth(),h0=k.getHeight(),s=0;while(s<L-1&&Math.max(w0>>s,h0>>s)>(d.max||4096))s++;
 for(let i=s;i<L;i++){const q=k.getImageLevelInfo(i,0,0),b=new Uint8Array(k.getImageTranscodedSizeInBytes(i,0,0,t));if(!k.transcodeImage(b,i,0,0,t,0,-1,-1))throw Error('level '+d.n);m.push({data:b,width:q.origWidth,height:q.origHeight})}
 k.close();k.delete();postMessage({i:d.i,f,m},m.map(x=>x.data.buffer))}catch(x){postMessage({i:d.i,err:String(x)})}};
