// KULÜBE canlı oda bağlantısı. Kendi sunucumuz yok: herkese açık iki ücretsiz mesaj sunucusuna (MQTT, wss) aynı anda bağlanır,
// biri düşse de öbürü sürdürür. Her mesaj oda kodundan türeyen anahtarla şifrelenir (AES-GCM); sunucu ve başkaları içeriği okuyamaz.
// agAc(kod, gelen, durum) -> {yolla(nesne), kapa(), acik(), uyan()}
const AGB=(()=>{
const SUN=['wss://broker.emqx.io:8084/mqtt','wss://test.mosquitto.org:8081/mqtt'],EN=9e4,yz=s=>new TextEncoder().encode(s);
const uz=n=>{const o=[];do{let b=n%128;n=Math.floor(n/128);if(n)b|=128;o.push(b)}while(n);return o};
const pk=(t,...l)=>{const n=l.reduce((a,x)=>a+x.length,0),b=new Uint8Array([t,...uz(n)]),o=new Uint8Array(b.length+n);o.set(b);let i=b.length;for(const x of l){o.set(x,i);i+=x.length}return o};
const dz=s=>{const b=yz(s);return[b.length>>8,b.length&255,...b]};
async function anahtar(kod){const h=await crypto.subtle.importKey('raw',yz(kod),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:yz('kulube-oda-1'),iterations:120000,hash:'SHA-256'},h,512));
 return{konu:'kulube1/'+[...b.slice(32,48)].map(x=>x.toString(16).padStart(2,'0')).join(''),k:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt'])}}
function agAc(kod,gelen,durum){let A=null,bit=0,sira=Promise.resolve(),al=Promise.resolve(),ac_=0;const gor=new Set,H=SUN.map(u=>({u,w:null,ok:0,bk:1000,t:0,p:0,s:0}));
 const say=()=>{const n=H.filter(h=>h.ok).length;if(n!==ac_){const e=ac_;ac_=n;durum(n,e)}};
 const coz=b=>{al=al.then(async()=>{if(bit||b.length<30||b.length>EN)return;let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},A.k,b.slice(12))))}catch(e){return}
  if(!m||typeof m!=='object'||typeof m.i_!=='string'||gor.has(m.i_))return;gor.add(m.i_);if(gor.size>4000){let n=0;for(const x of gor){gor.delete(x);if(++n>2000)break}}try{if(!bit)gelen(m)}catch(e){console.warn('oda',e)}})};
 function bagla(h){if(bit||!A||h.w)return;clearTimeout(h.t);let w,buf=new Uint8Array(0);try{w=new WebSocket(h.u,'mqtt')}catch(e){return}h.w=w;w.binaryType='arraybuffer';const zm=setTimeout(()=>{if(!h.ok)try{w.close()}catch(e){}},9000);
  w.onopen=()=>{h.s=Date.now();w.send(pk(16,dz('MQTT'),[4,2,0,40],dz('k'+Math.random().toString(36).slice(2,14))))};
  w.onmessage=e=>{h.s=Date.now();const x=new Uint8Array(e.data),y=new Uint8Array(buf.length+x.length);y.set(buf);y.set(x,buf.length);buf=y;
   for(;;){if(buf.length<2)return;let n=0,c=1,i=1;for(;;){if(i>=buf.length)return;const b=buf[i++];n+=(b&127)*c;c*=128;if(!(b&128))break;if(i>5)return w.close()}if(n>EN*2)return w.close();if(buf.length<i+n)return;const t=buf[0],g=buf.slice(i,i+n);buf=buf.slice(i+n);
    if(t===32){if(g[1])return w.close();w.send(pk(130,[0,1],dz(A.konu),[0]))}else if(t===144){clearTimeout(zm);h.ok=1;h.bk=1000;say()}else if((t&240)===48){const k=(g[0]<<8|g[1])+2;coz(g.slice(k+((t&6)?2:0)))}}};
  w.onclose=()=>{clearTimeout(zm);if(h.w!==w)return;h.w=null;h.ok=0;say();if(!bit){h.t=setTimeout(()=>bagla(h),h.bk);h.bk=Math.min(h.bk*1.8,20000)}};w.onerror=()=>{}}
 const ping=setInterval(()=>{for(const h of H)if(h.ok&&h.w){if(Date.now()-h.s>50000){try{h.w.close()}catch(e){}h.w.onclose()}else try{h.w.send(new Uint8Array([192,0]))}catch(e){}}},20000);
 anahtar(kod).then(a=>{A=a;H.forEach(bagla)}).catch(e=>{console.warn(e);durum(-1,0)});
 return{yolla(m){sira=sira.then(async()=>{if(bit||!A||!H.some(h=>h.ok))return;const o={...m,i_:Math.random().toString(36).slice(2,12)};gor.add(o.i_);const iv=crypto.getRandomValues(new Uint8Array(12)),v=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},A.k,yz(JSON.stringify(o)))),p=pk(48,dz(A.konu),iv,v);for(const h of H)if(h.ok&&h.w&&h.w.readyState===1)try{h.w.send(p)}catch(e){}}).catch(e=>console.warn(e))},
  acik:()=>ac_,uyan(){for(const h of H){h.bk=1000;if(h.w&&(h.w.readyState>1||Date.now()-h.s>45000)){const w=h.w;try{w.close()}catch(e){}w.onclose()}clearTimeout(h.t);bagla(h)}},kapa(){bit=1;clearInterval(ping);for(const h of H){clearTimeout(h.t);if(h.w)try{h.w.close()}catch(e){}}}}}
return{ac:agAc,SUN,var:()=>typeof WebSocket!=='undefined'&&!!(self.crypto&&crypto.subtle)}})();
