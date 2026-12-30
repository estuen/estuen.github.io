// KULÜBE taktik ustalığı: takım oynadıkça ve çalıştıkça taktiğe alışır. G.us=[{z:taktiğin izi,v:0-100,m:maç}], en çok üç taktik.
// Bilinen taktiğe benzeyen yeni taktik yarı bilinir başlar. Arkadaşlarla modunda yoktur (s.us boş kalır).
const USD=[[35,'Yabancı','kotu'],[55,'Alışıyor','orta'],[75,'Oturuyor','orta'],[90,'Oturdu','iyi'],[999,'Ezbere','iyi']],usD=v=>USD.find(x=>v<x[0]);
/* talimat farkının ağırlığı (basamak başına); oyun tarzı tek seferde sayılır */
const USW={ment:.015,pres:.035,hat:.03,pas:.04,tempo:.02,gen:.02,cik:.025,yon:.008,bit:.01,kaz:.02,sgen:.015,kay:.02,mar:.02,mud:.004},US_OYUN=.08,US_AZ=20,US_BAS=45,US_ORTA=70;
let USG=.0011;
const usT=t=>{const o={};for(const k in TAK0)o[k]=yok(t[k],TAK0[k]);return o},usK=l=>l.map(a=>[a[0],a[1],a[2]]);
const usIz=()=>({h:usK(dizi()),s:usK(sdizi()),t:usT(G.tak)}),usIzP=t=>{const h=t.oz||D[t.d];return{h:usK(h),s:usK(t.sd&&t.sd.l||ayniS(h)),t:usT(t)}},usIzM=s=>({h:s.xi.map(x=>[x.s,...x.xy]),s:s.xi.map(x=>x.sxy?[x.sx||x.s,...x.sxy]:[x.s,x.xy[0],Math.round(SIK(x.xy[1]))]),t:usT(s.tak)});
/* iki diziliş arasındaki ortalama fark, metre */
function usM(a,b){if(a.length===b.length&&a.every((q,i)=>q[0]===b[i][0]&&q[1]===b[i][1]&&q[2]===b[i][2]))return 0;const y=yerles(a,b);return topla(a.map((q,i)=>q[0]==='GK'?0:Math.min(20,Math.hypot((q[1]-y[i][1])*.68,(q[2]-y[i][2])*1.05))+(q[0]===y[i][0]?0:(1-((YAKIN[q[0]]||{})[y[i][0]]||.6))*8)),x=>x)/Math.max(1,a.length-1)}
function usBen(a,b){let f=kis(usM(a.h,b.h)*.045,0,.4)+kis(usM(a.s,b.s)*.03,0,.25);for(const k in USW)f+=Math.abs(a.t[k]-b.t[k])*USW[k];if(a.t.oyun!==b.t.oyun)f+=US_OYUN;return kis(1-f,.2,1)}
/* kariyeri süren eski kayıtlarda takım oynadığı taktiği bilir */
function usL(){if(!G.us)G.us=G.kariyer&&G.kariyer.o?[{z:usIz(),v:78,m:0},...(G.takt||[]).filter(t=>usBen(usIzP(t.t),usIz())<.9).slice(0,2).map(t=>({z:usIzP(t.t),v:60,m:0}))]:[];return G.us}
function usV(z,L){let r={v:L.length?US_AZ:US_BAS,j:-1,b:0};L.forEach((e,j)=>{const b=usBen(z,e.z),v=e.v*b;if(v>r.v||r.j<0&&v>=r.v)r={v,j,b}});return r}
const usSim=()=>usV(usIz(),usL()).v,usPl=t=>Math.round(usV(usIzP(t.t),usL()).v);
/* öğrenme: aynı taktiğin küçük değişikliği eskisinin yerine geçer, farklı olan yeni kayıt açar */
function usOgren(z,k,mac){const L=usL(),r=usV(z,L);let e=r.b>=.9&&L[r.j];if(e){e.v=r.v;e.z=z}else{e={z,v:r.v,m:0};L.push(e);if(L.length>3){const d=L.slice(0,-1).sort((a,b)=>a.v-b.v)[0];L.splice(L.indexOf(d),1)}}e.v=+Math.min(100,e.v+(100-e.v)*k).toFixed(1);if(mac)e.m++}
/* antrenmanda çalışılan: şimdiki taktik ya da seçilen plan */
const usCal=()=>G.ant&&G.ant.usp&&(G.takt||[]).find(t=>t.ad===G.ant.usp)||null;
function usGun(t){if(G.dst||!['cik','huc','sav'].includes(t))return;const p=usCal();usOgren(p?usIzP(p.t):usIz(),.03*ekUsta())}
function usHafta(){if(!G.us)return;const j=usV(usIz(),G.us).j,p=usCal(),q=p?usV(usIzP(p.t),G.us).j:-1;G.us.forEach((e,i)=>{if(i!==j&&i!==q&&e.v>30)e.v=+(e.v-.6).toFixed(1)})}
/* maç: başlangıçtaki taktik çok, maç içinde geçilen taktik az öğrenilir */
function usBas(u){u.us=usL().map(e=>({z:e.z,v:e.v}));u.uz0=usIz();u.uv0=u.uv=usV(u.uz0,u.us).v}
function usMac(s){if(!s.us)return;usOgren(s.uz0,.15*ekUsta(),1);if(s.xi.length>9&&s.xi.every(x=>x.xy)){const z=usIzM(s);if(usBen(z,s.uz0)<.9)usOgren(z,.05)}}
const usCar=v=>1+(v-US_ORTA)*USG;
/* anGuc içinden: ustalık takımın üç gücüne de işler */
function usGuc(s){if(!s.us)return;if(s.xi.every(x=>x.xy))s.uv=+usV(usIzM(s),s.us).v.toFixed(1);const c=usCar(s.uv);s.hu*=c;s.or*=c;s.sv*=c}

/* ---- ekran ---- */
const usAd=z=>{const p=(G.takt||[]).find(t=>usBen(usIzP(t.t),z)>=.9);if(p)return esc(p.ad);const d=Object.keys(D).find(k=>!usM(z.h,usK(D[k])));return (d||'Özel diziliş')+(z.t.oyun?', '+kucH(OYUN[z.t.oyun]):'')};
const usB=(v,ek='')=>{const d=usD(v),y=Math.round(v);return `<div class="cub"><i style="width:${y}%"></i></div><b class="${d[2]}">%${y} ${d[1]}</b>${ek}`};
const usS=()=>G.dst?'':`<button class="uss" data-a="usac"><span>Taktik ustalığı</span>${usB(usSim())}</button>`;
const usEk=v=>{const f=(usCar(v)-1)*100;return Math.abs(f)<.5?'Takımın gücüne etkisi yok.':`Takımın gücüne etkisi: ${f>0?'+':'-'}%${Math.abs(f).toFixed(1).replace('.',',')}.`};
function usAc(){const L=usL(),r=usV(usIz(),L),p=usCal();ac(`<h2>Taktik ustalığı</h2><div class="uss dz"><span>Şu anki taktiğin</span>${usB(r.v)}</div><p>${usEk(r.v)} Takım maç oynadıkça ve antrenmanda çalıştıkça alışır.</p>
 <h3>Takımın bildiği taktikler</h3>${L.length?[...L].map((e,i)=>[e,i]).sort((a,b)=>b[0].v-a[0].v).map(([e,i])=>`<div class="uss dz"><span>${usAd(e.z)}${i===r.j&&r.b>=.9?' <small class="iyi">Kurulu</small>':''}</span>${usB(e.v)}</div>`).join(''):'<p class="sol">Henüz oturmuş bir taktiğin yok.</p>'}
 <h3 style="margin-top:14px">Antrenmanda hangisi çalışılsın</h3><div class="tns ic"><button data-a="uscal:-1" aria-pressed="${!p}">Şu anki taktik</button>${(G.takt||[]).map((t,i)=>`<button data-a="uscal:${i}" aria-pressed="${p===t}">${esc(t.ad)}, %${usPl(t)}</button>`).join('')}</div>${(G.takt||[]).length?'':'<p class="sol kucuk">Başka bir taktiği çalışmak için önce onu "Planlar" sayfasında kaydet.</p>'}
 ${ipu('Takım en çok üç taktiği aklında tutar, dördüncüyü öğrenince en az bildiğini unutur. Küçük değişiklik ustalığı az düşürür, diziliş ya da oyun tarzı değişince çok düşer. Maç içinde değiştirdiğin taktik için de geçerlidir. Hep aynı taktiği oynarsan rakipler çözer, bu yüzden ikinci bir taktiği hazır tut.')}<button class="dg ana tam" data-a="kapat">Tamam</button>`)}
Object.assign(EE,{usac(){usAc()},uscal(i){if(!G.ant)return;G.ant.usp=+i<0?'':G.takt[+i].ad;kaydet();ayniY(usAc)}});
