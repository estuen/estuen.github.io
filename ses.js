// KULÜBE maç sesleri: hepsi gerçek kayıt (ses/ klasörü), kodla üretilen ses yok. Kaynaklar README'de ve oyunun yedek ekranında yazar.
// Telefon ses çalmaya ancak bir dokunuştan sonra izin verir; ilk dokunuşta yüklenir. SES.cal(ad, güç, yön), SES.ortam(0-1).
const SES=(()=>{const D={},son={};let cx=null,ana=null,kur=0,acik=1,hdf=0,K=null;try{acik=localStorage.getItem('kulube.ses')==='0'?0:1}catch(e){}
/* oyundaki ad: [kayıtlar, güç, hız, tekrar anları] */
const AD={duduk:[['duduk'],.55],duduk2:[['duduk'],.55,1,[0,.5]],duduk3:[['duduk'],.55,1,[0,.5,1]],vurus:[['vurus','vurusb'],.9],pas:[['pas','pasb'],.75],kafa:[['pas','pasb'],.8,1.25],tut:[['pas'],.8,.72],kay:[['pasb'],.4,.8],direk:[['vurusb'],.9,1.35],gol:[['gol'],1.5],oo:[['oo'],1.5],ah:[['oo'],.9,.93],alkis:[['alkis'],.7],ezgi:[['cosku'],.9],ritim:[['cosku'],.8],islik:[['islik'],.8]};AD.ezgi2=AD.ezgi;
const yon=p=>{if(cx.createStereoPanner){const n=cx.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,p||0));return n}return cx.createGain()};
const al=async ad=>{const r=await fetch('ses/'+ad+'.mp3'+(self.CVS?'?v='+self.CVS:''));if(!r.ok)throw Error(ad);const b=await r.arrayBuffer();D[ad]=await new Promise((t,h)=>{const s=cx.decodeAudioData(b,t,h);if(s&&s.catch)s.catch(()=>{})})};
async function yukle(){for(const ad of ['duduk','pas','vurus','tribun','oo','gol','pasb','vurusb','alkis','cosku','islik']){try{await al(ad)}catch(e){console.warn('ses',ad)}if(ad==='tribun'||ad==='cosku')dongu_(ad)}}
/* tribün döngüsü: her tur bir öncekinin sonuyla kaynaşır, ek yeri duyulmaz */
const G={};function dongu_(ad){const b=D[ad];if(!b||G[ad])return;const g=G[ad]=cx.createGain();g.gain.value=0;g.connect(ana);const ge=3;let T=cx.currentTime+.05,ilk=1;const tur=()=>{while(T<cx.currentTime+6){const s=cx.createBufferSource(),v=cx.createGain(),o=ilk?Math.random()*b.duration*.5:0,n=b.duration-o;s.buffer=b;s.connect(v);v.connect(g);v.gain.setValueAtTime(0,T);const A=new Float32Array(17),B=new Float32Array(17);for(let i=0;i<17;i++){A[i]=Math.sin(i/16*Math.PI/2);B[i]=Math.cos(i/16*Math.PI/2)}v.gain.setValueCurveAtTime(A,T,ge);v.gain.setValueCurveAtTime(B,T+n-ge,ge-.05);s.start(T,o,n);T+=n-ge;ilk=0}};tur();setInterval(()=>{if(cx.state==='running')tur()},2000);ayarla(hdf)}
function ayarla(v){hdf=v;if(!cx)return;const t=cx.currentTime,a=(ad,x)=>{const g=G[ad];if(!g)return;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(x,t,x>g.gain.value?.5:1.4)};a('tribun',Math.min(1.1,v*2.4));a('cosku',Math.max(0,Math.min(1.1,(v-.3)*2.6)))}
const S={get acik(){return acik},D,G,
 /* dokunuşta çağrılır */
 ac(){if(!acik)return;if(!cx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{cx=new A()}catch(e){return}ana=cx.createGain();ana.gain.value=.9;const k=cx.createDynamicsCompressor();k.threshold.value=-12;k.ratio.value=4;ana.connect(k);k.connect(cx.destination)}if(cx.state!=='running')cx.resume().catch(()=>{});if(!kur){kur=1;yukle()}},
 cal(ad,g,p,hz,bek,yn){const N=AD[ad];if(!N||!acik||!cx)return;const k=N[0][Math.floor(Math.random()*N[0].length)];if(cx.state!=='running'||!D[k]){/* kayıt daha inmediyse düdük ve gol birazdan yeniden denenir */if((yn||0)<5&&/^(duduk|gol)/.test(ad))setTimeout(()=>S.cal(ad,g,p,hz,bek,(yn||0)+1),250);return}
  const t=cx.currentTime;if(t-(son[ad]||-9)<(ad==='gol'?6:ad==='oo'||ad==='ah'||ad==='alkis'?2.2:/^(ezgi|ritim)/.test(ad)?18:.06))return;son[ad]=t;for(const e of N[3]||[0]){const s=cx.createBufferSource(),v=cx.createGain(),q=yon(p);s.buffer=D[k];s.playbackRate.value=(hz||1)*(N[2]||1);v.gain.value=(g===undefined?1:g)*N[1];s.connect(v);v.connect(q);q.connect(ana);s.start(t+(bek||0)+e)}},
 ortam(v){if(cx&&Math.abs(v-hdf)>.012)ayarla(v)},
 degis(){acik=acik?0:1;try{localStorage.setItem('kulube.ses',acik)}catch(e){}if(acik)S.ac();else if(cx)cx.suspend();return acik},
 sus(){if(cx)ayarla(0)}};
document.addEventListener('visibilitychange',()=>{if(!cx||!acik)return;if(document.hidden)cx.suspend();else if(typeof M!=='undefined'&&M)cx.resume().catch(()=>{})});
return S})();
addEventListener('click',()=>{if(typeof M!=='undefined'&&M&&typeof ucVar==='function'&&ucVar())SES.ac()});
