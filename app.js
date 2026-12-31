const $=i=>document.getElementById(i),r=RAED.release,has=r&&r.url;
let en=false;try{en=localStorage.raedLang==='en'}catch{}
const t=(a,e)=>en?e:a;
function paint(){
 const h=document.documentElement;h.lang=t('ar','en');h.dir=t('rtl','ltr');
 document.querySelectorAll('[data-en]').forEach(x=>{x.dataset.ar??=x.innerHTML;x.innerHTML=en?x.dataset.en:x.dataset.ar});
 $('lang').textContent=t('English','العربية');
 if(!$('dl'))return;
 $('state').textContent=has?t('الإصدار المتاح للتحميل','Available release'):t('لم يُنشر إصدار بعد','No release yet');
 $('dl').textContent=has?t('تحميل APK','Download APK'):t('غير متاح','Unavailable');
 if(!has)return;
 $('dl').href=r.url;['role','aria-disabled'].forEach(a=>$('dl').removeAttribute(a));
 $('meta').innerHTML=[[t('الإصدار','Version'),r.version],[t('الحجم','Size'),r.size],[t('آخر تحديث','Updated'),r.date],['SHA-256',r.sha256]].map(([k,v])=>`<dt>${k}</dt><dd><bdi dir="ltr">${v}</bdi></dd>`).join('');
 document.querySelector('.info').innerHTML=`<bdi dir="ltr">v${r.version}, ${r.size}, ${r.date}</bdi>`;
 $('older').innerHTML=RAED.older.length?`<h3>${t('الإصدارات السابقة','Older versions')}</h3>`+RAED.older.map(o=>`<p><a href="${o.url}">${o.version} (${o.date})</a></p>`).join(''):'';
}
$('lang').onclick=()=>{en=!en;try{localStorage.raedLang=en?'en':'ar'}catch{}paint()};
paint();
$('up').onclick=()=>scrollTo({top:0});
onscroll=()=>$('up').classList.toggle('on',scrollY>600);
if($('hero'))for(let i=1;i<=6;i++){const im=new Image();im.onload=()=>{im.alt='Raed Shop '+i;$('shots').hidden=false;document.querySelector('#shots .list').append(im);if(i===1){const c=im.cloneNode();c.className='shot';$('hero').replaceChildren(c)}};im.src=`assets/shots/${i}.png`}
if(has&&$('qr')){const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=()=>new QRCode($('qr'),{text:r.url,width:132,height:132});document.body.append(s)}
