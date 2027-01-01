// Başlangıç ekranı ve lig seçme ağacı (kıta > ülke > lig). Adımlar UI.adm: '' giriş, 'lig', 'tak', 'isim'.
// Arkada maçın 3B stadı durur: seçilen kulübün formasıyla dizilmiş on bir. Çizici maçla ortak (UC.R, UC.cv), 3B yoksa düz zemin kalır.
const KITA=[['Avrupa',LSIRA.filter(u=>!DIS.includes(u)&&!UST[u])],['Güney Amerika',['Brezilya','Arjantin']],['Kuzey Amerika',['ABD']],['Asya',['Suudi Arabistan','Japonya']]];
const ulkL=u=>IKI[u]?[u,IKI[u]]:[u],kitaA=u=>(KITA.find(k=>k[1].includes(ulA(u)))||KITA[0])[0];
/* c: seçilince çalışacak işlem, s: seçili lig, ek: ağaçta ligi olmayan ülkeler */
function ligAgac(c,s,ek=[]){return KITA.map(([k,l],i)=>{const L=i?l:l.concat(ek),n=topla(l,u=>ulkL(u).length);return `<details class="kta" ${L.includes(ulA(s))||!i&&!KITA.some(x=>x[1].includes(ulA(s)))?'open':''}><summary><b>${k}</b><small>${L.length} ülke, ${n} lig</small></summary><div class="ulg">${L.map(u=>`<div class="ulk"><h4>${u}</h4>${ek.includes(u)?`<button data-a="lgs:${c}|${u}" aria-pressed="${s===u}">Bütün kulüpler</button>`:ulkL(u).map(x=>`<button data-a="lgs:${c}|${x}" aria-pressed="${s===x}">${UB[x].lig}</button>`).join('')}</div>`).join('')}</div></details>`}).join('')}
/* sayfalardaki lig kutusu: dokununca ağaç pencerede açılır */
const ligSec=(c,s,y)=>`<div class="alan lgs">${c==='fl'?'Nerede':'Lig'}<button class="lgd" data-a="lgac:${c}" aria-haspopup="dialog"><span>${y||UB[s].lig}</span>${y?'':`<small>${kitaA(s)}, ${ulA(s)}</small>`}</button></div>`;
const flEk=()=>[...new Set(YK_VERI.map(x=>x[1]))].filter(u=>!UB[u]).sort((a,b)=>a.localeCompare(b,'tr'));
Object.assign(EE,{
 lgac(c){const f=c==='fl',v=f?UI.f.lig:'',s=f?(v==='TR'?G.ulke:v):digerU();ac(`<h2 style="padding-right:44px">Lig seç</h2>${f?`<div class="tns ic">${[['','Bütün dünya'],['YD','Yurt dışı'],['SB','Serbest']].map(x=>`<button data-a="lgs:fl|${x[0]}" aria-pressed="${v===x[0]}">${x[1]}</button>`).join('')}</div>`:''}<div class="lga">${ligAgac(c,s,f?flEk():[])}</div>`);const b=$('.kut [aria-pressed=true]');if(b&&b.closest('.kta'))b.scrollIntoView({block:'center'})},
 lgs(v){const i=v.indexOf('|'),c=v.slice(0,i),u=v.slice(i+1);if(c==='ul')return E.ul(u);const y=scrollY;kapat();if(c==='du'&&u===G.ulke)return E.git('lig');if(c==='fl'){UI.f.lig=u===G.ulke?'TR':u;UI.f.say=30;UI.hz='';ciz()}else E[c](u);scrollTo(0,y)},
 ul(u){UI.ul=u;acGit('tak')},
 sec(k){const y=acP().scrollTop;UI.sec=k;UI.secti=1;UI.onay=0;cizAcilis();acP().scrollTop=y},
 acgit(a){acGit(a)},acgeri(){if(HN>0)history.back();else acGeri()},
 basla(){const e=$('#td'),ad=((e?e.value:UI.td)||'').trim()||'Hocam';UI.td=ad;if(enYeni()&&!UI.onay&&e){UI.onay=1;return cizAcilis()}UI.onay=0;const git=()=>{yeniOyun(ad,UI.sec);UI.adm='';UI.secti=0;basaDon();son();scrollTo(0,0)};if(!e||!acVar())return git();if(AC.git)return;AC.git=1;$('.acx').classList.add('bas');acSev();setTimeout(()=>{AC.git=0;if(!G)git()},1500)}
});
const ACSIRA=['','lig','tak','isim'],acP=()=>$('.acp')||document.body;
function acGit(a){UI.adm=a;UI.onay=0;itele();cizAcilis();acP().scrollTop=0;scrollTo(0,0)}
function acGeri(){const i=ACSIRA.indexOf(UI.adm||'');if(i<1)return 0;UI.adm=ACSIRA[i-1];UI.onay=0;cizAcilis();acP().scrollTop=0;return 1}
/* kulübün yeri: stat, kapasite; ülke dosyalarından */
/* kayıttaki kulüp listelerde yoksa arma çizilemez, açılış bundan etkilenmesin */
const acArma=k=>{try{return arma(k)}catch(e){return''}};
function acBil(k){if(KULUP[k])return[KULUP[k][3],KULUP[k][4]];for(const u in LB_VERI){const x=LB_VERI[u].l.concat(LB_VERI[u].z||[]).find(x=>typeof x[0]==='number'&&ykA(x[0])===k);if(x)return[x[1],x[2]]}return['',0]}
const acOyL={},acOy_=k=>{if(acOyL[k])return acOyL[k];const i=KULUP[k]?-1:/^Y\d/.test(k)?+k.slice(1):YK_VERI.findIndex(x=>x[4]===k),l=(i<0?OYUNCU_VERI.filter(x=>x[0]===k):yoL(i)).map(x=>({n:x[1],pos:x[5].split('/')[0],nat:x[3],dob:x[4],ca:x[6]})).sort((a,b)=>b.ca-a.ca);return acOyL[k]=l};
function cizAcilis(){const adm=UI.adm||'',e=enYeni(),ul=UI.ul||(UI.ul='Türkiye'),kk=!adm&&e&&!UI.secti&&(KULUP[e.kulup]||/^Y\d/.test(e.kulup)||YK_VERI.some(x=>x[4]===e.kulup))?e.kulup:UI.sec,k=onTk(kk);renk(k.r1,k.r2);
 const ust=(b,y)=>`<header class="act"><button class="acy" data-a="acgeri" aria-label="Geri">${ik('<path d="M15 5l-7 7 7 7"/>')}</button><div><h2>${b}</h2>${y?`<p>${y}</p>`:''}</div></header>`;
 let ic;
 if(!adm)ic=`<div class="acd">${e?`<button class="acb1" data-a="devam">${acArma(e.kulup)}<span>Devam et<small>${esc(e.tk[e.kulup].ad)}, ${e.sezon}-${String(e.sezon+1).slice(2)}, ${Math.min(e.hafta+1,e.fik.length)}. hafta</small></span></button>`:''}<button class="${e?'acb2':'acb1'}" data-a="acgit:lig"><span>Yeni kariyer${e?'':'<small>Takımını seç, başla</small>'}</span></button><button class="acb2" data-a="dsgir"><span>Arkadaşlarla oyna<small>Draft yapın, canlı kapışın</small></span></button></div><div class="aca">${cvAcC().replace(/<small>[^]*?<\/small>/g,'').replace(/dg ik/g,'bag')}${CVR?'<button class="bag" data-a="cvgun">Güncelleme var mı?</button>':''}</div><p class="kyn">Tribün sesi: Work With Sounds, Torsten Nilsson (CC BY 4.0, kısaltıldı). Diğer sesler: SpliceSound, Joseph Sardin. Oyuncu hareketleri: CMU Motion Capture (mocap.cs.cmu.edu).</p>`;
 else if(adm==='lig')ic=ust('Takımını seç','Önce ligini bul')+`<div class="lga">${ligAgac('ul',UI.secti?ul:'Türkiye')}</div>`;
 else if(adm==='tak')ic=ust(UB[ul].lig,`${kitaA(ul)}, ${ulA(ul)}`)+`<div class="acl">${onLig(ul).map(t=>`<button data-a="sec:${t}" aria-pressed="${!!UI.secti&&UI.sec===t}">${arma(t)}<b>${esc(onTk(t).ad)}</b><small>Güç ${Math.round(onTk(t).g)}</small></button>`).join('')}</div>${UI.secti&&onLig(ul).includes(UI.sec)?`<div class="acs"><button class="acb1" data-a="acgit:isim"><span>${esc(k.ad)} ile devam et</span></button></div>`:''}`;
 else ic=ust(esc(k.ad),`${UB[ul].lig}, ${ulA(ul)}`)+`<form class="aci" onsubmit="E.basla();return false"><label for="td">Teknik direktör adın</label><input id="td" maxlength="30" autocomplete="off" enterkeyhint="go" value="${esc(UI.td)}" placeholder="Adını yaz">${UI.onay?`<p role="alert">${esc(e.tk[e.kulup].ad)} kariyerin silinecek. Eminsen tekrar bas.</p>`:''}<button type="button" class="acb1" data-a="basla"><span>${UI.onay?'Sil ve göreve başla':'Göreve başla'}</span></button></form>`;
 const [st,kp]=acBil(kk),L=acOy_(kk).slice(0,3),bil=adm&&(UI.secti||adm==='isim')&&adm!=='lig'?`<div class="ack">${arma(kk)}<div><b>${esc(k.ad)}</b>${st?`<p>${esc(st)}${kp?`, ${kp.toLocaleString('tr-TR')} kişi`:''}</p>`:''}<p>${L.map(p=>`${esc(p.n.split(' ').pop())} ${p.ca}`).join(', ')}</p></div></div>`:'';
 let a=$('.acx');if(!a){$('#uyg').innerHTML='<div class="acx"><div class="acg"></div><div class="acu"></div><div class="acp"></div></div>';a=$('.acx');AC.k=''}
 a.dataset.adm=adm;$('.acu').innerHTML=adm?bil:'<h1>Kulübe</h1><p>2026-27 sezonu, 28 ülke, 30 lig</p>';const p=$('.acp'),o=p.dataset.adm;p.innerHTML=ic;p.dataset.adm=adm;if(o!==adm){p.classList.remove('gel');p.getBoundingClientRect();p.classList.add('gel')}
 acSahne(kk)}
document.addEventListener('input',e=>{if(e.target.id==='td')UI.td=e.target.value});

/* ---- arkadaki stat ---- */
const AC={P:[],k:'',t:0,cos:0,raf:0,ts:0,kam:null,az:matchMedia('(prefers-reduced-motion:reduce)').matches};
const acVar=()=>!!UC.R&&!!UC.cv&&!!$('.acg')&&$('.acg').contains(UC.cv);
function acSahne(k){const g=$('.acg');if(!g||UC.mod!==3||UC.yok)return;
 if(!UC.R){try{ucAcR()}catch(e){console.warn(e);UC.yok=1;UC.R=null}if(!UC.R)return}
 if(UC.cv.parentNode!==g){UC.cv.className='ucv';g.appendChild(UC.cv);AC.k=''}
 if(AC.k!==k){const ilk=!AC.k;AC.k=k;acKur(k);if(!ilk){AC.cos=1;AC.P.forEach((p,i)=>{if(i&&i%3!==1)return;p.a=i%2?'sev':'alkis';p.at=-i*.05;p.son=2.2+i*.12})}}
 if(!AC.raf){AC.ts=0;AC.raf=requestAnimationFrame(acTik)}}
function acKur(k){const t=onTk(k),ad=t.ad,h=dsKarma(k),r=i=>((Math.imul(h^i*7919,48271)>>>7)%1000)/1000,uz=(a,b)=>[1,3,5].reduce((s,i)=>s+Math.abs(parseInt(a.substr(i,2),16)-parseInt(b.substr(i,2),16)),0),a=t.r1,b=t.r2,s=uz(a,b)>150?b:parlak(a)>140?'#20242b':'#f2f2f2',d=UCDS[k]||0,kl=uz(a,'#f0c419')>220?'#f0c419':'#1fa65a',l=acOy_(k),gk=l.find(p=>p.pos==='GK'),on=l.filter(p=>p!==gk).slice(0,10);
 const rk=x=>{const f=new Float32Array(24);x.forEach((c,i)=>f.set(UCM.rnk(c),i*3));return f},no=[];AC.P=[];
 /* kama düzeni: en iyi oyuncu önde, kaleci en arkada */
 const yer=[[0,0],[-1,1],[1,1],[-2,2],[2,2],[0,2],[-3,3],[3,3],[-1,3],[1,3],[0,4]];
 yer.forEach(([x,z],i)=>{const g=i===10,OY=g?gk:on[i],GX=OY&&OY.n&&OY.pos?GRX({...OY,pos:[OY.pos]}):null,n=j=>r(i*20+j),kr=g?kl:a,p={no:i,x:x*.92+(n(1)-.5)*.16,z:19-z*1.5+(n(2)-.5)*.3,y:0,h:-x*.05+(n(3)-.5)*.16,ph:n(4)*6,v:0,vf:1,vs:0,a:'',at:0,ay:0,sn:2+n(5)*9,b:GX?GX.b:(g?1.09:1.04)+n(6)*.05,st:[.88+n(7)*.26,.8+n(8)*.45,n(9)*.1-.05],ds:new Float32Array(4)};
  if(d&&!g)p.ds.set([...UCM.rnk(b),d]);p.rk=rk([GX?GX.ten:['#d6a27f','#c99271','#dfb08d'][Math.floor(n(10)*3)],kr,g?kr:s,g?kr:a,['#f4f4f4','#17181a','#e8452c','#d8f23a','#2f7fe0'][Math.floor(n(11)*5)],GX?GX.sac:['#1d1512','#2c1d15','#4a3120','#7a5530','#15110f'][Math.floor(n(12)*5)],g?kr:b,g?'#f4f4f4':'#d6a27f']);p.rk.sc=[[.006,0,0,1],[-.002,0,.35,.75],[.012,.02,0,1],[.011,.004,.55,1],[.004,.002,.25,1],[.02,.028,0,1]][Math.floor(n(13)*6)];if(GX)p.rk.sc=GX.sc;if(!g)p.rk.set(p.rk.subarray(0,3),21);no[i]=String(i+1);AC.P.push(p)});
 UC.R.kur({ev:[a,b],dep:[a,b],ad:[ad,ad],gece:1,kat:(acBil(k)[1]||0)>=26000||!acBil(k)[1]?2:1,no,ny:[ustYazi(a),ustYazi(a),ustYazi(kl),ustYazi(kl)]});UC.nk=''}
const acSev=()=>{AC.cos=1.6;AC.P.forEach((p,i)=>{p.a=i%3===1?'alkis':'sev';p.at=-i*.04;p.son=9})};
/* [göz x, y, z, hedef x, y, z, görüş açısı]; dik ve yan ekran ayrı */
const ACK={'':[[0,1.15,27.5,0,1.35,19,.98],[0,1.1,28.6,0,2.2,19,.66]],lig:[[2.2,1.6,28,0,1.35,18,.62],[2.6,1.7,30,0,1.75,18,.6]],tak:[[0,1.3,26.6,0,1.12,18.5,.62],[0,1.25,27.6,0,1.2,18,.64]],isim:[[-1.7,1.55,23.2,.1,1.45,19,.62],[-1.8,1.5,24.6,0,1.2,18.6,.6]]};
function acTik(ts){AC.raf=0;if(!acVar()||G)return;const don=AC.az||document.hidden;if(AC.ts&&ts-AC.ts<24&&!don){AC.raf=requestAnimationFrame(acTik);return}const r=AC.ts?Math.min(.1,(ts-AC.ts)/1000):.016;AC.ts=ts;AC.t+=r;
 const c=UC.cv,w=c.clientWidth||300,h=c.clientHeight||300;if(r<.1){AC.f=(AC.f||r)*.95+r*.05;if(++AC.n>60&&AC.f>.05&&UC.R.piksel>.5){UC.R.piksel=Math.max(.5,UC.R.piksel-.2);AC.n=0}}UC.R.boy(w,h);
 for(const p of AC.P){if(p.a){p.at+=r;if(p.at>=Math.min(p.son||9,UCM.HAR[p.a][0])){p.a='';p.sn=5+Math.random()*12}}else if((p.sn-=r)<0){p.a=['alkis','esne','bel','hadi'][Math.floor(Math.random()*4)];if(!UCM.HAR[p.a])p.a='';p.at=0;p.sn=6;p.son=9}}
 const H=ACK[UI.adm||''][innerWidth>=innerHeight&&innerWidth>=560?1:0],K=AC.kam||(AC.kam=H.slice()),q=AC.az?1:1-Math.exp(-r*2.6);H.forEach((v,i)=>K[i]+=(v-K[i])*q);const s=AC.az?0:Math.sin(AC.t*.22);AC.cos=Math.max(.08,AC.cos-r*.45);
 UC.R.ciz({e:[K[0]+s*.7,K[1]+Math.sin(AC.t*.17)*.08,K[2]],h:[K[3],K[4],K[5]],fy:K[6],L:AC.P.map(p=>p.at<0?{...p,a:''}:p),top:{x:.62,y:.145,z:20.1,d:[1,0,0],a:0},z:AC.t,cos:Math.min(1,AC.cos)*.6,olc:1});
 if(!don)AC.raf=requestAnimationFrame(acTik)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&acVar()&&!G&&!AC.raf){AC.ts=0;AC.raf=requestAnimationFrame(acTik)}});
addEventListener('resize',()=>{if(AC.az&&acVar()&&!G&&!AC.raf)AC.raf=requestAnimationFrame(acTik)});
