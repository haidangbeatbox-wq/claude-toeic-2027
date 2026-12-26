/* Bản riêng tư trên claude.ai: đề có sẵn cạnh trang, tiến độ lưu theo tài khoản. Dùng thay cho boot.js. */
(function(){
'use strict';
const APP=['data/learn.js','data/test1.js','data/test2.js','data/test3.js','js/core.js','js/study.js','js/exam.js','js/pages.js'];
const K='toeic550',box=document.getElementById('app');
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.body.appendChild(s)});
const wait=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('hết giờ chờ')),ms))]);
const cap=async n=>window.claude&&claude.use?claude.use(n):null;
const parse=x=>{try{const d=JSON.parse(x);return d&&d.v===1?d:null}catch(e){return null}};
const local=()=>{try{return parse(localStorage.getItem(K))}catch(e){return null}};

/* File nghe: tải cả file rồi mới phát, để bấm câu nào nhảy đúng câu đó */
const AUP={};
window.AUGET=t=>AUP[t]||(AUP[t]=fetch('audio/test'+t+'.mp3').then(r=>{if(!r.ok)throw new Error('nghe '+t);return r.blob()}).then(b=>b.type.startsWith('audio/')?b:new Blob([b],{type:'audio/mpeg'})).catch(e=>{delete AUP[t];throw e}));

/* Lưu file tiến độ qua claude.ai */
window.SAVEFILE=async(name,text)=>{const d=await cap('downloads');if(!d)throw new Error('không tải được');await d.save({filename:name,data:new Blob([text],{type:'application/json'})})};

/* Tiến độ trên tài khoản: một tài liệu riêng, ai mới hơn thì dùng */
let doc=null,read=false,busy=false,timer=0,sent=0;
async function open(){const[db,user]=await Promise.all([cap('db'),cap('user')]);if(!db||!user)throw new Error('không có chỗ lưu');doc=db.doc('data/users/'+await user.id()+'/progress')}
async function pull(){const s=await doc.get();if(!s.exists){if(s.metadata&&s.metadata.fromCache)throw new Error('chưa đọc được');read=true;return null}const d=parse((s.data()||{}).json);read=true;return d}
async function push(){
 timer=0;if(!read||busy||!window.S_NOW)return;
 const s=window.S_NOW();if(!s.at||s.at===sent)return;
 busy=true;
 try{await doc.set({at:s.at,json:JSON.stringify(s)});sent=s.at}catch(e){console.warn('lưu tài khoản',e)}
 busy=false;if(window.S_NOW().at!==sent)later(15e3)}
const later=ms=>{if(!timer)timer=setTimeout(push,ms)};
window.onSave=()=>later(3e3);
const put=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}window.S_SEED=d};
/* Quay lại trang sau khi học ở máy khác: lấy bản mới hơn, trừ khi đang làm bài dở */
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden){if(timer){clearTimeout(timer);push()}return}
 if(!read||!window.S_SET||document.body.classList.contains('focus'))return;
 try{const d=await pull();if(d&&d.at>(window.S_NOW().at||0)&&!document.body.classList.contains('focus')){put(d);sent=d.at;window.S_SET(d)}}catch(e){console.warn(e)}});

(async()=>{
 let ok=true;
 try{await wait(open(),9e3);const d=await wait(pull(),9e3),m=local();if(d&&(d.at||0)>((m&&m.at)||0)){put(d);sent=d.at}}catch(e){console.warn('tiến độ',e);ok=false}
 for(const f of APP)await load(f);
 if(ok)later(2e3);else if(window.claude)toast('Tiến độ đang lưu tạm ở trình duyệt này. Tải lại trang để lưu vào tài khoản.');
 const nx=typeof nextStep==='function'&&nextStep(),t=S.run?S.run.t:Math.min(3,Math.max(1,nx?nx.st:1));
 setTimeout(()=>AUGET(t).catch(()=>{}),1500);
})().catch(e=>{console.error(e);box.innerHTML='<div class="wrap nar"><h1>Trang chưa mở được</h1><p>Kiểm tra mạng rồi tải lại trang.</p></div>'});
})();
