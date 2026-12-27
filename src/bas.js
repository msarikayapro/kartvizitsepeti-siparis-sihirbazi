const yer=document.querySelector('.stil-ks-sihirbaz-yer');
if(!yer||window.KSS)return;
window.KSS='VERSION';
const CDN='https://d25tea7qfcsjlw.cloudfront.net/8299/';
/* Galeri fotoğrafları sayfa gövdesinden okunur: <p class="stil-ks-sihirbaz-foto"><img src="..."><img src="..."></p> */
const FOTO=Array.from(document.querySelectorAll('.stil-ks-sihirbaz-foto img')).map(i=>i.getAttribute('data-src')||i.src);
/* Videolar sayfa gövdesindeki listeden okunur. YouTube: <ul class="stil-ks-sihirbaz-video"><li><a href="https://youtu.be/KIMLIK">İşletme · Şehir</a></li></ul>
   Siteye yüklü mp4: <li><a href="https://.../video.mp4">İşletme · Şehir</a><img src="kapak.jpg"></li> (bağlantı metni "Müşteri videosu" ise alt yazı gösterilmez) */
const VIDEOLAR=Array.from(document.querySelectorAll('.stil-ks-sihirbaz-video a')).map(a=>{const t=a.textContent.trim(),ad=t==='Müşteri videosu'?'':t,h=a.getAttribute('href')||'';if(/\.mp4(?:$|[?#])/i.test(h)){const g=(a.closest('li')||a.parentNode).querySelector('img');return{mp4:a.href,kapak:g?(g.getAttribute('data-src')||g.src):'',ad};}const m=a.href.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);return m&&{id:m[1],ad};}).filter(Boolean);
const KENAR=document.querySelector('.stil-ks-sihirbaz-kenar img');
const stil=document.createElement('style');stil.id='kss-css';stil.textContent=CSS_METNI;document.head.appendChild(stil);
const root=document.createElement('div');root.id='kss';root.innerHTML=SABLON;
yer.parentNode.insertBefore(root,yer);
document.querySelectorAll('[class*="stil-ks-sihirbaz-"]').forEach(e=>{e.style.display='none'});
const $=s=>root.querySelector(s),$$=s=>Array.from(root.querySelectorAll(s));
/* Sayfada tek H1 kalsın */
document.querySelectorAll('h1').forEach(h=>{if(!root.contains(h))h.style.display='none'});
if(KENAR){const i=new Image();i.src=KENAR.getAttribute('data-src')||KENAR.src;i.alt=KENAR.alt||'350, 700 ve 800 gr kartvizit kenar kalınlığı karşılaştırması';i.loading='lazy';$('#kss-edgePhoto').append(i);$('#kss-edgePhoto').hidden=false;}
/* Yorumlar: sitenin kendi Google yorumları modülü (tek kaynak) */
function yorumModulu(){const k=document.querySelector('.ks-gy-kaynak');return k&&(k.closest('.modul')||k);}
function yorumlariYerlestir(){const m=yorumModulu(),y=$('#kss-yorumlar');if(!m||y.contains(m))return;y.hidden=false;y.append(m);
 const s=m.querySelector('.stil-ks-gy-say'),n=s&&(s.textContent.match(/[\d.]+/)||[])[0];
 if(n)$$('.kss-google-count').forEach(e=>e.textContent=n+' Google değerlendirmesi');
 const f=$('#kss-puanSatiri');if(n&&f)f.textContent="Google'da 4,9 puan ("+n+' değerlendirme)';}
function yorumlariDoldur(){const l=$('#kss-reviewList');if(l.childElementCount)return;
 document.querySelectorAll('.ks-gy-alan ul.stil-ks-gy > li').forEach(li=>{const ad=li.querySelector('.stil-ks-gy-kisi strong'),mt=li.querySelector('.stil-ks-gy-metin');if(!ad||!mt||!mt.textContent.trim())return;
  const c=document.createElement('article');c.className='kss-google-review-card';
  const b=document.createElement('b');b.textContent=ad.textContent.trim();
  const y=document.createElement('span');y.className='kss-google-stars';y.textContent=(li.querySelector('.stil-ks-gy-yildiz')||{}).textContent||'';
  const t=document.createElement('span');t.className='kss-google-date';t.textContent=(li.querySelector('.stil-ks-gy-tarih')||{}).textContent||'';
  const p=document.createElement('p');p.textContent=mt.textContent.trim();c.append(b,y,t,p);l.append(c);});}
