// KULÜBE yardımcı ekip: G.ekp={k:kulüp, yh:{n ad,y doğum yılı,s yıldız 1-5,m yıllık maaş}, an, gz, fz}. Maaşlar kasadan haftalık ödenir.
// İki yıldız eski hesaplarla aynıdır (etkisiz nokta). Arkadaşlarla modunda etkisi yoktur. rnd kullanmaz: ortak dünya değişmemeli.
const EKR={yh:['Yardımcı hoca','kadro'],an:['Analist','hed'],gz:['Baş gözlemci','goz'],fz:['Fizyoterapist','ant']},EKM=[0,.08,.2,.5,1.2,2.8];
const EKE={yh:s=>[`Takım taktiğe %${Math.abs(s-2)*12} daha ${s<2?'yavaş':'çabuk'} alışır`],an:s=>[`Rakipler seni %${Math.abs(s-2)*7} daha ${s<2?'kolay':'zor'} çözer`],gz:s=>[`Aynı anda ${2+s} oyuncu izlenir`,`haftada %${18+s*6} bilgi`],fz:s=>[`Sakatlıklar %${Math.abs(s-2)*9} daha ${s<2?'uzun':'kısa'} sürer`,s===2?'':`antrenman sakatlığı %${Math.abs(s-2)*14} daha ${s<2?'çok':'az'}`]};
/* etkisiz ilk cümle yazılmaz */
const ekpY=(r,s)=>{const l=EKE[r](s).filter(Boolean);return (s===2&&r!=='gz'?[l[1]||'Ortalama bir uzman']:l).join(', ').replace(/^./,c=>c.toLocaleUpperCase('tr'))+'.'};
const ekpTo=(r,e=0)=>tohum([...G.kulup+r].reduce((a,c)=>a*31+c.charCodeAt(0)|0,G.sezon*911+e*53)),ekpEn=()=>Math.round(kis((G.tk[G.kulup].rep-56)/4.5,2,5));
function ekpKisi(q,s){const u=ulA(ulkesi(G.kulup)),[a,b]=u==='Türkiye'||!YAD[u]?[AD,SOY]:YAD[u].map(x=>x.split(',')),z=l=>l[Math.floor(q()*l.length)];return{n:z(a)+' '+z(b),y:G.sezon-34-Math.floor(q()*24),s,m:yuv(EKM[s]*(.85+q()*.3))}}
function ekpKur(){const o=G.ekp={k:G.kulup},b=kis((G.tk[G.kulup].rep-61)/6.5,1,3);for(const r in EKR){const q=ekpTo(r);o[r]=ekpKisi(q,Math.round(kis(b+q()*1.2-.6,1,3)))}return o}
const ekpL=()=>G.ekp&&G.ekp.k===G.kulup?G.ekp:ekpKur();
/* yıldız farkı: 0 = eski hesap */
const eks=r=>G.dst?2:(p=>p?p.s:0)(ekpL()[r]),ekF=r=>eks(r)-2;
const ekpTop=()=>topla(Object.keys(EKR),r=>(ekpL()[r]||{m:0}).m);
/* adaylar altı haftada bir değişir: ucuz, orta, en iyi */
function ekpAday(r){const q=ekpTo(r,1+Math.floor(G.hafta/6)),e=ekpEn(),v=ekpL()[r],l=[Math.max(1,e-2),Math.max(1,e-1),e].map(s=>ekpKisi(q,s)).filter(p=>!v||p.n!==v.n);return l}
const ekUsta=()=>1+.12*ekF('yh'),ekCoz=()=>1-.07*ekF('an'),ekGoz=()=>2+eks('gz'),ekBil=()=>18+6*eks('gz'),ekSak=h=>Math.max(1,Math.round(h*(1-.09*ekF('fz')))),ekRis=()=>1-.14*ekF('fz');
function ekpTut(r,j){const p=ekpAday(r)[j],v=ekpL()[r],t=G.tk[G.kulup],b=v?v.m*.5:0;if(!p)return'Bu aday artık müsait değil.';if(t.kasa<b+p.m*.25)return'Kasadaki para buna yetmiyor.';t.kasa-=b;ekpL()[r]=p;return''}
const ekpHafta=()=>{G.tk[G.kulup].kasa-=ekpTop()/TUR};
/* sezon sonu: gençler gelişir, yaşlılar bırakır */
function ekpSezon(){const E_=ekpL();for(const r in EKR){const p=E_[r];if(!p)continue;const y=G.sezon-p.y,q=ekpTo(r,99),z=q();if(y>=64&&z<.35){E_[r]=null;postaAt(EKR[r][0]+' görevi bıraktı',`${p.n}, ${y} yaşında emekli oldu. Yerine birini bulmalısın.`,{y:'kulup'})}else if(y<52&&p.s<5&&z<.25){p.s++;p.m=yuv(EKM[p.s]*.85);postaAt(p.n+' kendini geliştirdi',`${EKR[r][0]} artık ${p.s} yıldız. Yeni maaşı ${para(p.m)}.`,{y:'kulup'})}}}
/* ---- ekran ---- */
const yld=s=>`<span class="yld" role="img" aria-label="${s} yıldız">${[1,2,3,4,5].map(i=>`<i class="${i<=s?'d':''}"></i>`).join('')}</span>`;
function ekipC(){const E_=ekpL(),A=`<section><h2>Yardımcı ekip</h2><p class="sol">Maaşları kasadan ödenir: yılda ${para(ekpTop())}. Dokununca adayları görürsün.</p>${Object.keys(EKR).map(r=>{const p=E_[r];return `<button class="ekk" data-a="ekac:${r}">${IKON[EKR[r][1]]}<span><small>${EKR[r][0]}</small><b>${p?esc(p.n):'Boş'}</b>${p?yld(p.s):'<em class="kotu">Birini bul</em>'}<small>${ekpY(r,p?p.s:0)}</small></span><u>${p?para(p.m):''}</u></button>`}).join('')}</section>`;return A}
function ekAc(r){const v=ekpL()[r],l=ekpAday(r),t=G.tk[G.kulup],h=6-G.hafta%6;ac(`<h2>${EKR[r][0]}</h2>${v?`<div class="eka dz"><span><b>${esc(v.n)}</b>${yld(v.s)}<small>${G.sezon-v.y} yaşında. ${ekpY(r,v.s)}</small></span><u>${para(v.m)}</u></div>`:`<p class="kotu">Bu görev boş. ${ekpY(r,0)}</p>`}<h3 style="margin-top:14px">Adaylar</h3>${l.map((p,j)=>`<div class="eka"><span><b>${esc(p.n)}</b>${yld(p.s)}<small>${G.sezon-p.y} yaşında. ${ekpY(r,p.s)}</small></span><u>${para(p.m)}</u><button class="dg ${v&&p.s<=v.s?'':'ana'}" data-a="ektut:${r},${j}">İşe al</button></div>`).join('')}<p class="sol kucuk">Rakamlar yıllık maaş. ${v?`Değiştirirsen ${esc(v.n)} için ${para(v.m*.5)} tazminat ödenir. `:''}Kasada ${para(t.kasa)} var. Adaylar ${h} hafta sonra değişir${ekpEn()<5?', kulüp büyüdükçe daha iyileri gelir':''}.</p><button class="dg tam" data-a="kapat">Kapat</button>`)}
Object.assign(EE,{ekac(r){ekAc(r)},ektut(v){const [r,j]=v.split(','),p=ekpAday(r)[+j],h=ekpTut(r,+j);if(h)return bildir(h);kapat();son()}});
