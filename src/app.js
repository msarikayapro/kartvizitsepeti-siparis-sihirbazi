const SEKTORLER=[["Avukat", "avukat-kartvizit-tasarimlari", "Avukat", "148775", ["78ac", "b1e4", "59e9", "5e0b", "19cc", "971a"]], ["Emlakçı", "emlakci-kartvizitleri", "Emlak", "305052", ["135c", "cafe", "5f7c", "495a", "737c", "2bb4"]], ["Elektrikçi", "elektrikci-kartvizit-tasarimlari", "Elektrik", "154616", ["54d0", "260d", "05f3", "5bb7", "a5b1", "239e"]], ["Berber", "berber-kartvizitleri", "Erkek Kuaförü", "305028", ["65a9", "1678", "5925", "d327", "3c69", "a3d8"]], ["Güzellik merkezi", "guzellik-merkezi-kartvizitleri", "Güzellik", "398456", ["c985", "8607", "ae3c", "50b9", "4e17", "a9a3"]], ["Muhasebeci", "muhasebeci-kartvizit-tasarimlari", "SMMM", "154625", ["9a58", "4d83", "cf13", "be56", "cdc5", "8b40"]], ["İnşaat", "insaat-kartvizitleri", "İnşaat", "398461", ["80cb", "5552", "1514", "d40d", "0409", "1707"]], ["Oto tamir", "oto-tamir-kartvizitleri", "Oto Tamir", "306798", ["4dd8", "2cbd", "8bc3", "836f", "0c35", "3349"]], ["Tesisatçı", "tesisatci-kartvizitleri", "Tesisat", "306630", ["f349", "7c31", "1086", "2b75", "091e", "2900"]], ["Temizlik", "temizlik-kartvizitleri", "Temizlik", "306787", ["92fd", "e6e6", "76b1", "e762", "9da4", "d33a"]], ["Çiçekçi", "cicekci-kartvizitleri", "Çiçekçi", "305863", ["c9e4", "dd42", "acb4", "c834", "d0c7", "1d9a"]], ["Nakliyeci", "nakliyeci-kartvizit-tasarimlari", "Nakliye", "154626", ["ae94", "ac8b", "c369", "7894", "2e94", "90fd"]]];
const sectors=['Tüm sektörler'].concat(SEKTORLER.map(s=>s[0]));
function tasarimlar(sek){
 const hepsi=s=>s[4].map((f,i)=>[s[2]+' '+String(i+1).padStart(3,'0'),s[0],s[3]+'/'+f]);
 return sek==='Tüm sektörler'?SEKTORLER.map(s=>hepsi(s)[0]):hepsi(SEKTORLER.find(s=>s[0]===sek));
}

const photos=FOTO.length>1?FOTO:Array.from({length:7},(_,i)=>CDN+'modul/280194/b'+(212588+i)+'.jpg');
const quantities=[250,500,1000,2000,3000,4000,5000,6000,7000,8000,9000,10000], fmt=n=>n.toLocaleString('tr-TR');
const state={step:1,maxStep:1,finish:'parlak',qty:2,design:'ucretsiz',code:null,qr:false,fast:false,sector:'Tüm sektörler',photo:0,product:0};
const products=[['350 gr Ekonomik','Çok kart dağıtanlar ve bütçesini korumak isteyenler için','Parlak ya da mat selefon','Düz kesim','5 iş günü'],['700 gr Kabartmalı','Logosunu öne çıkarmak isteyenler için','Mat zemin, kabartma lak','Oval kesim','5 iş günü'],['800 gr Kabartmalı','En kalın kartı isteyenler için','Mat zemin, kabartma lak','Oval kesim','10 iş günü']];
const track=$('#kss-galleryTrack');track.innerHTML=photos.map((p,i)=>'<div class="kss-slide"><img src="'+p+'" alt="350 gr ekonomik kartvizit baskı örneği '+(i+1)+'"></div>').join('');
$('#kss-thumbs').innerHTML=photos.map((p,i)=>'<button class="kss-thumb" data-index="'+i+'" aria-label="Fotoğraf '+(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+p+'" alt=""></button>').join('');
$$('[data-photo]').forEach(img=>img.src=photos[Number(img.dataset.photo)]);
function photoUI(i){state.photo=i;$('#kss-photoCount').textContent=(i+1)+' / '+photos.length;$$('.kss-thumb').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#kss-galPrev').disabled=i===0;$('#kss-galNext').disabled=i===photos.length-1;}
function goPhoto(i){i=Math.max(0,Math.min(photos.length-1,i));photoUI(i);track.scrollTo({left:i*track.clientWidth,behavior:'smooth'});}
track.addEventListener('scroll',()=>{photoUI(Math.max(0,Math.min(photos.length-1,Math.round(track.scrollLeft/track.clientWidth))))});
$$('.kss-thumb').forEach(b=>b.addEventListener('click',()=>goPhoto(+b.dataset.index)));$('#kss-galPrev').onclick=()=>goPhoto(state.photo-1);$('#kss-galNext').onclick=()=>goPhoto(state.photo+1);window.addEventListener('resize',()=>{track.scrollLeft=state.photo*track.clientWidth});photoUI(0);
const finishLabel=()=>({parlak:'Parlak selefon',mat:'Mat selefon',kararsiz:'Kararsızım, siz önerin'}[state.finish]);
const designLabel=()=>state.design==='hazir'?(state.code?'Hazır tasarım '+state.code:'Hazır tasarımlardan seçeceğim'):({dosya:'Tasarımım hazır',ayni:'Elimdeki kartın aynısı olsun',ucretsiz:'Sıfırdan tasarım istiyorum'}[state.design]);
function updateWa(){const f=state.finish==='kararsiz'?'kaplama konusunda önerinizi istiyorum':state.finish+' selefonlu';const d=state.design==='hazir'?(state.code?'hazır tasarım '+state.code:'hazır tasarımlardan seçeceğim'):({dosya:'baskıya hazır dosyam var, gönderiyorum',ayni:'elimdeki kartın aynısı, fotoğrafını gönderiyorum',ucretsiz:'sıfırdan tasarım istiyorum'}[state.design]);const msg='Merhaba, sipariş vermek istiyorum. 350 gr ekonomik kartvizit, '+f+', '+fmt(quantities[state.qty])+' adet. Tasarım: '+d+'.'+(state.qr?' QR kod eklensin.':'');$$('.kss-wa').forEach(a=>a.href='https://wa.me/905510208951?text='+encodeURIComponent(msg));}
function updateSummary(){const rows=[['Kaplama',finishLabel(),1],['Adet',fmt(quantities[state.qty])+' adet',2],['Tasarım',designLabel(),3]];if(state.qr)rows.push(['QR kod','Eklensin',3]);$('#kss-summaryRows').innerHTML=rows.map(([label,value,step])=>'<div class="kss-summary-row"><div><small>'+label+'</small><b>'+value+'</b></div><button class="kss-textbtn" data-edit="'+step+'">Değiştir</button></div>').join('');$$('[data-edit]').forEach(b=>b.onclick=()=>{const n=+b.dataset.edit;if(n===3)state.fast=false;setStep(n,true);if(n===3&&state.design==='hazir')openSheet()});$('#kss-summaryTitle').textContent=state.fast?'Hızlı baskı':'Seçiminiz';$('#kss-attachmentNote').hidden=!['dosya','ayni'].includes(state.design);$('#kss-designChoices').hidden=state.fast;$('#kss-orderSummary').classList.toggle('kss-fast-summary',state.fast);$('[data-panel="3"]').classList.toggle('kss-fast-mode',state.fast);$('#kss-qrOption').checked=state.qr;}
function update(){photoUI(state.photo);$('#kss-quantity').innerHTML=fmt(quantities[state.qty])+'<small>adet</small>';$('#kss-minus').disabled=state.qty===0;$('#kss-plus').disabled=state.qty===quantities.length-1;$$('[data-finish]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.finish===state.finish)));$$('[data-design]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.design===state.design)));$('#kss-selectedCode').textContent=state.design==='hazir'&&state.code?state.code:'';updateSummary();updateWa();const cta=({dosya:"Dosyanızı WhatsApp'tan gönderin",ayni:"Kartınızın fotoğrafını WhatsApp'tan gönderin"})[state.design]||"WhatsApp'tan fiyat ve tasarım isteyin";$$('[data-whatsapp] .kss-wa-label').forEach(el=>el.textContent=cta);$('#kss-designApprovalLabel').textContent=state.design==='dosya'?'Dosya kontrolü':'Ücretsiz tasarım';$$('#kss-fixedbar [data-next], #kss-fixedbar [data-whatsapp]').forEach(el=>{let qty=el.querySelector('.kss-fixed-qty');if(!qty){qty=document.createElement('small');qty.className='kss-fixed-qty';el.append(qty);}qty.textContent=fmt(quantities[state.qty])+' adet';});}
function setStep(n,scroll=false){state.step=Math.max(1,Math.min(3,n));state.maxStep=Math.max(state.step,state.maxStep);$('#kss-stepCounter').textContent='Adım '+state.step+'/3';$$('.kss-progress span').forEach((el,i)=>el.classList.toggle('kss-done',i<state.step));$$('[data-panel]').forEach(el=>el.hidden=+el.dataset.panel!==state.step);$$('[data-step]').forEach(b=>{const i=+b.dataset.step;b.disabled=i>state.maxStep;if(i===state.step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});$$('[data-back]').forEach(b=>b.hidden=state.step===1);$$('[data-next]').forEach(b=>{b.hidden=state.step===3;b.textContent=b.closest('.kss-fixedbar')?'Adım '+state.step+'/3 · Devam →':'Devam →'});$$('[data-whatsapp]').forEach(a=>a.hidden=state.step!==3);if(scroll)$('#kss-wizard').scrollIntoView({behavior:'smooth',block:'start'});update();}
$$('[data-finish]').forEach(b=>b.onclick=()=>{state.finish=b.dataset.finish;if(state.finish!=='kararsiz')goPhoto(state.finish==='parlak'?0:1);update()});
$('#kss-minus').onclick=()=>{state.qty=Math.max(0,state.qty-1);update()};$('#kss-plus').onclick=()=>{state.qty=Math.min(quantities.length-1,state.qty+1);update()};
$$('[data-step]').forEach(b=>b.onclick=()=>setStep(+b.dataset.step,true));$$('[data-next]').forEach(b=>b.onclick=()=>setStep(state.fast?3:state.step+1,true));$$('[data-back]').forEach(b=>b.onclick=()=>setStep(state.step-1,true));
function renderExamples(){const filtered=tasarimlar(state.sector);['Main','Sheet'].forEach(where=>{const el=$('#kss-examples'+where);el.innerHTML=filtered.map(([code,sector,p])=>'<article class="kss-example '+(state.design==='hazir'&&state.code===code?'kss-chosen':'')+'"><img src="'+CDN+'link/'+p+'.jpg" alt="'+code+' kodlu kartvizit tasarımı" loading="lazy"><div class="kss-example-info"><span class="kss-muted">'+sector+'</span><b>'+code+'</b><button class="kss-secondary" data-code="'+code+'">'+(state.design==='hazir'&&state.code===code?'Seçildi ✓':'Bu tasarımı iste')+'</button></div></article>').join('');$('#kss-count'+where).textContent=filtered.length+' tasarım';el.scrollLeft=0;});$$('[data-code]').forEach(b=>b.onclick=()=>{state.design='hazir';state.fast=false;state.code=b.dataset.code;if($('#kss-designSheet').open)$('#kss-designSheet').close();renderExamples();setStep(3,true);});}
function setSector(value){state.sector=value;const sl=SEKTORLER.find(s=>s[0]===value),lk=$('#kss-sectorLink');lk.hidden=!sl;if(sl){lk.href='/'+sl[1];lk.textContent='Tüm '+value.toLocaleLowerCase('tr')+' tasarımlarını görün →';}$('#kss-sectorMain').value=value;$('#kss-sectorSheet').value=value;renderExamples();}
['Main','Sheet'].forEach(where=>{const sel=$('#kss-sector'+where);sel.innerHTML=sectors.map(s=>'<option>'+s+'</option>').join('');sel.value=state.sector;sel.onchange=()=>setSector(sel.value)});
function openSheet(){renderExamples();if(!$('#kss-designSheet').open)$('#kss-designSheet').showModal();}
$$('[data-design]').forEach(b=>b.onclick=()=>{if(b.dataset.design==='hazir'){openSheet();return;}state.design=b.dataset.design;state.fast=false;renderExamples();update()});
$('#kss-qrOption').addEventListener('change',e=>{state.qr=e.target.checked;update();});
$('#kss-fastPrint').addEventListener('click',e=>{e.preventDefault();state.finish='parlak';state.qty=2;state.design='dosya';state.fast=true;goPhoto(0);renderExamples();setStep(3,true);});
$('#kss-closeSheet').onclick=()=>$('#kss-designSheet').close();$('#kss-designSheet').addEventListener('click',e=>{if(e.target===$('#kss-designSheet'))$('#kss-designSheet').close()});
$$('[data-scroll]').forEach(b=>b.onclick=()=>{const el=$('#'+b.dataset.scroll), card=el.querySelector('.kss-example');if(card)el.scrollBy({left:(card.getBoundingClientRect().width+12)*Number(b.dataset.dir),behavior:'smooth'});});
function renderProduct(){const p=products[state.product];$('#kss-productPanel').innerHTML='<h3>'+p[0]+'</h3><p>'+p[1]+'</p><ul class="kss-spec-list"><li><b>Kaplama:</b> '+p[2]+'</li><li><b>Kesim:</b> '+p[3]+'</li><li><b>Üretim:</b> '+p[4]+'</li></ul>';$$('[data-product]').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.product===state.product)));}
$$('[data-product]').forEach(b=>b.onclick=()=>{state.product=+b.dataset.product;renderProduct()});
new IntersectionObserver(entries=>{entries.forEach(e=>{$('#kss-fixedbar').style.visibility=e.isIntersecting?'hidden':''})},{threshold:.65}).observe($('#kss-finalWa'));
const reviewsDialog=$('#kss-reviewsDialog');
let reviewsTrigger=null;
$$('[data-open-reviews]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();reviewsTrigger=link;yorumlariDoldur();if(!reviewsDialog.open){reviewsDialog.showModal();document.body.classList.add('kss-reviews-open');reviewsDialog.querySelector('.kss-reviews-scroll').scrollTop=0;}}));
function closeReviews(){if(reviewsDialog.open)reviewsDialog.close();}
$('#kss-reviewsClose').onclick=closeReviews;$('#kss-reviewsReturn').onclick=closeReviews;
reviewsDialog.addEventListener('click',e=>{if(e.target===reviewsDialog)closeReviews();});
reviewsDialog.addEventListener('close',()=>{document.body.classList.remove('kss-reviews-open');if(reviewsTrigger)reviewsTrigger.focus({preventScroll:true});});

function makeYouTubeFrame(id,title){const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1';iframe.title=title;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';return iframe;}
$('#kss-productPlay').addEventListener('click',()=>{$('#kss-productVideo').replaceChildren(makeYouTubeFrame('3ngYE8QIDz0','350 gr kartviziti yakından inceleyin'));});
$$('.kss-media-dialog').forEach(dialog=>{
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.querySelectorAll('[data-close-media]').forEach(b=>b.addEventListener('click',()=>dialog.close()));
 dialog.addEventListener('close',()=>{document.body.classList.remove('kss-reviews-open');if(dialog.id==='kss-customerDialog')$('#kss-customerPlayer').replaceChildren();if(dialog.returnTrigger)dialog.returnTrigger.focus({preventScroll:true});});
});
function makeVideo(item,title){const v=document.createElement('video');v.src=item.mp4;if(item.kapak)v.poster=item.kapak;v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';v.setAttribute('aria-label',title);return v;}
function openMedia(dialog,trigger){dialog.returnTrigger=trigger;dialog.showModal();document.body.classList.add('kss-reviews-open');}
function renderCustomerVideos(){
 if(VIDEOLAR.length<3)return;
 $('#kss-musteri-videolari').hidden=false;
 const holder=$('#kss-customerVideos');if(VIDEOLAR.some(v=>v.mp4))holder.classList.add('kss-dikey');
 VIDEOLAR.forEach(item=>{
  const card=document.createElement('article');card.className='kss-customer-video-card';
  const cover=document.createElement('button');cover.type='button';cover.className='kss-video-cover';cover.setAttribute('aria-label',(item.ad?item.ad+' — ':'')+'Müşteri videosunu oynat');
  const img=document.createElement('img');img.src=item.mp4?item.kapak:'https://i.ytimg.com/vi/'+item.id+'/hqdefault.jpg';img.alt='Müşteri videosu kapağı';img.loading='lazy';
  const play=document.createElement('span');play.className='kss-play-icon';play.setAttribute('aria-hidden','true');cover.append(img,play);
  cover.addEventListener('click',()=>{const title=item.ad||'Müşteri videosu';$('#kss-customerDialogTitle').textContent=title;const player=$('#kss-customerPlayer');player.classList.toggle('kss-dikey',!!item.mp4);player.replaceChildren(item.mp4?makeVideo(item,title):makeYouTubeFrame(item.id,title));openMedia($('#kss-customerDialog'),cover);});
  card.append(cover);
  if(item.ad){const caption=document.createElement('p');caption.className='kss-customer-video-caption';caption.textContent=item.ad;card.append(caption);}
  holder.append(card);
 });
}
function shiftCustomer(direction){const row=$('#kss-customerVideos'),card=row.firstElementChild;if(card)row.scrollBy({left:direction*(card.getBoundingClientRect().width+12),behavior:'smooth'});}
$('#kss-customerPrev').addEventListener('click',()=>shiftCustomer(-1));$('#kss-customerNext').addEventListener('click',()=>shiftCustomer(1));
renderCustomerVideos();

renderExamples();renderProduct();setStep(1);
