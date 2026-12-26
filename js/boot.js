/* Mở trang: tìm đề ở bộ nhớ trình duyệt, rồi ở thư mục bên cạnh, không có thì mời chọn file. */
(function(){
'use strict';
const V='13',APP=['js/core.js','js/study.js','js/exam.js','js/pages.js'];
const box=document.getElementById('app');
const full=()=>[1,2,3].every(t=>(window.TESTS||{})[t]);
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src+'?v='+V;s.onload=ok;s.onerror=()=>{s.remove();no(new Error(src))};document.body.appendChild(s)});
async function start(){for(const f of APP)await load(f)}

/* Bộ nhớ trình duyệt */
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('toeic550',1);r.onupgradeneeded=()=>r.result.createObjectStore('de');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function dbGet(){const d=await idb();return new Promise((ok,no)=>{const r=d.transaction('de').objectStore('de').get('goi');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function dbPut(v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('de','readwrite');t.objectStore('de').put(v,'goi');t.oncomplete=ok;t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})}
function use(p){window.TESTS=p.tests;window.IMGB=p.img;window.AUDB=p.aud}

/* Lấy đề ra khỏi file HocTOEIC550.html. Chỉ đọc dữ liệu, không chạy mã trong file. */
const cut=(s,a,b,from)=>{const i=s.indexOf(a,from||0);if(i<0)throw new Error('thiếu '+a);const x=i+a.length,y=s.indexOf(b,x);if(y<0)throw new Error('thiếu '+b);return s.slice(x,y)};
const bytes=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function unpack(file){
 const s=new TextDecoder('x-user-defined').decode(await file.arrayBuffer());
 const utf=x=>new TextDecoder().decode(bytes(x));
 const p={tests:{},img:null,aud:{}};
 for(const t of[1,2,3]){
  p.tests[t]=JSON.parse(utf(cut(s,'TESTS['+t+']=','</script>')).trim().replace(/;$/,''));
  if(!Array.isArray(p.tests[t].q)||p.tests[t].q.length!==200)throw new Error('đề '+t);
  p.aud[t]=new Blob([bytes(atob(cut(s,'id="aud'+t+'">','</script>').trim()))],{type:'audio/mpeg'});
 }
 p.img=JSON.parse('{'+cut(s,s.includes('window.IMGB={')?'window.IMGB={':'const IMG={','}')+'}');
 return p}

function ask(){
 box.innerHTML=`<div class="wrap nar"><h1>Nạp đề một lần là xong</h1>
<p>Chọn file <b>HocTOEIC550.html</b> bạn đang có trên máy. Trang sẽ nhớ đề, lần sau mở ra là học luôn.</p>
<p><label class="btn p big" for="goi" style="cursor:pointer">Chọn file HocTOEIC550.html</label><input id="goi" type="file" accept=".html,text/html" style="position:absolute;opacity:0;width:1px;height:1px"></p>
<p id="goi-t" role="status"></p>
<p class="note">File không bị tải lên mạng, chỉ nằm trong trình duyệt này. Đổi máy hoặc đổi trình duyệt thì chọn lại một lần.</p></div>`;
 const inp=document.getElementById('goi'),say=m=>{document.getElementById('goi-t').textContent=m};
 inp.onchange=async()=>{
  const f=inp.files[0];if(!f)return;inp.disabled=true;say('Đang nạp đề, chờ vài giây...');
  await new Promise(r=>setTimeout(r,60));
  let p;
  try{p=await unpack(f)}catch(e){console.warn(e);say('File này không đúng. Hãy chọn file HocTOEIC550.html, nặng khoảng 70 MB.');inp.disabled=false;inp.value='';return}
  let kept=true;
  try{await dbPut(p);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){console.warn(e);kept=false}
  use(p);await start();
  if(typeof toast==='function')toast(kept?'Đã nạp đề. Lần sau mở ra là học luôn.':'Đã nạp đề, nhưng trình duyệt không lưu được. Lần sau phải chọn lại.')};
}

(async()=>{
 try{const p=await dbGet();if(p&&p.tests)use(p)}catch(e){console.warn(e)}
 if(!full()){try{for(const t of[1,2,3])await load('data/test'+t+'.js')}catch(e){}}
 if(full())await start();else ask();
})().catch(e=>{console.error(e);box.innerHTML='<div class="wrap nar"><h1>Trang chưa mở được</h1><p>Kiểm tra mạng rồi tải lại trang.</p></div>'});
})();
