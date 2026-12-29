// KULÜBE rakip hocalar. G.hc[takım]={ad, s:tarz, a:akıl 0-1, h:göreve başladığı hafta, b:[bizim galibiyet, beraberlik, mağlubiyet], c:son maçta aldığı önlem, ck:son skor}
// G.hb: boşta kalan hocalar.
const HCT=[['Baskıcı','Rakibi kendi yarısında boğmak ister.',{pres:2,hat:2,kay:2}],['Kapanan','Önce gol yememeyi düşünür, geride bekler.',{pres:0,hat:0,kaz:2}],['Pasçı','Topu bırakmaz, kaleden kısa çıkar.',{oyun:1,cik:0}],['Kontracı','Boşluk bekler, kapınca hızlı çıkar.',{oyun:2,kaz:2}],['Kanatçı','Oyunu genişletir, ortalarla gol arar.',{oyun:3,gen:2}],['Kurnaz','Sabit tarzı yok, asıl işi rakibi çözmek.',{}]];
function hocaYeni(k,ad){const u=G.tk[k]&&G.tk[k].yd,o=G.tk[k]?G.tk[k].oyun:0,s=sec([[0,0,1,5],[2,2,5],[3,3,1],[4,4,0]][o]||[0,5]),[a,b]=u&&YAD[u]?YAD[u].map(x=>x.split(',')):[AD,SOY];return{ad:ad||(sec(a)+' '+sec(b)).replace('Ali Koç','Ali Korkut'),s,a:+(s===5?.75+rnd()*.25:rnd()*.8).toFixed(2),h:G.hafta||0,b:[0,0,0],c:0}}
function hoca(k){const H=G.hc||(G.hc={});return H[k]||(H[k]=hocaYeni(k,(G.tk[k]||{}).td))}
/* hocanın tarzı takımın talimatlarına işlenir */
const hocaTak=(k,t)=>Object.assign(t,HCT[hoca(k).s][2]);
/* bizi tanıdıkça daha çabuk çözer */
const hocaAk=k=>{const h=hoca(k);return h.a*.35+Math.min(.2,topla(h.b,x=>x)*.05)};
function hocaMac(M,i){const h=hoca(M.s[1-i].k),f=M.sk[i]-M.sk[1-i];h.b[f>0?0:f?2:1]++;h.c=((M.s[1-i].kp||{}).ls||[]).length;h.ck=M.sk[i]+'-'+M.sk[1-i]}
function hocaDegis(k){const e=hoca(k),P=G.hb||(G.hb=[]);let y;if(P.length&&rnd()<.45)y=P.splice(ri(0,P.length-1),1)[0];else y=hocaYeni(k);y.h=G.hafta;G.hc[k]=y;P.push(e);if(P.length>12)P.shift();G.tk[k].td=y.ad;const o=HCT[y.s][2].oyun;if(o!=null)G.tk[k].oyun=o;G.tk[k].d=sec(['4-2-3-1','4-3-3','4-4-2','4-1-4-1','3-5-2'].filter(d=>d!==G.tk[k].d));for(const p of kadro(k))p.mor=Math.min(100,p.mor+6);
 const n=topla(y.b,x=>x);postaAt(`${tAd(k)} hocasını değiştirdi`,`${e.ad} gönderildi, yerine ${y.ad} geldi. ${HCT[y.s][0]} bir hoca: ${HCT[y.s][1]}${n?` Onunla daha önce ${n} kez karşılaştın.`:''}`)}
/* beklentinin çok altında kalan takım hocasını gönderebilir */
function hocaHafta(){if(G.hafta<8||G.hafta>TUR-4)return;const T=puan();for(let i=0;i<T.length;i++){const k=T[i].k;if(k===G.kulup||i+1-siraTahmin(k)<5||G.hafta-hoca(k).h<7)continue;if(rnd()<.18){hocaDegis(k);return}}}
function hocaC(k){const h=hoca(k),T=HCT[h.s],n=topla(h.b,x=>x),a=akil(k);return `<div class="hzl"><b>Hocaları: ${esc(h.ad)}</b><p>${T[0]}. ${T[1]} <span class="${a>.8?'kotu':a>.55?'orta':'iyi'}">${a>.8?'Seni çok çabuk çözer.':a>.55?'Tekrarladığını fark eder.':'Seni zor çözer.'}</span></p>${n?`<p class="sol kucuk">Ona karşı ${h.b[0]} galibiyet, ${h.b[1]} beraberlik, ${h.b[2]} mağlubiyet. Son maç ${h.ck}${h.c?`, oyununa ${h.c} önlem almıştı`:''}.</p>`:'<p class="sol kucuk">Onunla ilk kez karşılaşıyorsun.</p>'}</div>`}
