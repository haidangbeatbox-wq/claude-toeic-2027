'use strict';
/* ===== Lưu tiến độ ===== */
const KEY='toeic550';
const fixSet=x=>{const n=Object.assign({},DEF.set,x);if(x&&!('mock' in x)&&[90,120].includes(x.goal))n.goal=180;return n};
const DEF={v:1,set:{theme:'light',font:17,goal:180,unlock:false,rate:1,exam:'2027-01-20',mock:'2027-01-15',target:600},done:{},ses:{},first:{},wrong:{},voc:{},days:{},exams:[],run:null,start:null,shadow:{}};
let S;
try{S=Object.assign(JSON.parse(JSON.stringify(DEF)),window.S_SEED||JSON.parse(localStorage.getItem(KEY)||'{}'));S.set=fixSet(S.set)}catch(e){S=JSON.parse(JSON.stringify(DEF))}
/* Mục tiêu điểm: số câu cần đúng ở mỗi phần, theo bảng quy đổi LCT, RCT bên dưới */
const TARGETS={550:{l:61,r:57,p:{1:5,2:17,3:22,4:17,5:20,6:9,7:28}},600:{l:65,r:60,p:{1:5,2:18,3:23,4:19,5:21,6:10,7:29}},650:{l:70,r:64,p:{1:5,2:19,3:26,4:20,5:22,6:11,7:31}}};
const TG=()=>TARGETS[S.set.target]?+S.set.target:600,TGT=()=>TARGETS[TG()];
/* Bài đầu có ghi số câu cần đúng: điền theo mục tiêu đang chọn */
const L0=LESSONS.find(l=>l.id==='start'),L0T=JSON.stringify(L0);
function fillTarget(){const g=TGT(),n=g.l+g.r,m={TG:TG(),NEED:n,NL:g.l,NR:g.r,SAI:200-n,PCT:Math.round(n/2)};Object.assign(L0,JSON.parse(L0T.replace(/\{(TG|NEED|NL|NR|SAI|PCT)\}/g,(_,k)=>m[k])));document.title='Leo lên '+TG()}
fillTarget();
let saveWarned=false;
/* at = lúc tiến độ đổi thật sự, để biết máy nào mới hơn */
const bare=()=>JSON.stringify(Object.assign({},S,{at:0}));
let lastSave=bare();
window.S_NOW=()=>S;
window.S_SET=d=>{S=Object.assign(JSON.parse(JSON.stringify(DEF)),d);S.set=fixSet(S.set);lastSave=bare();document.documentElement.dataset.theme=S.set.theme;document.documentElement.style.fontSize=S.set.font+'px';fillTarget();route()};
function save(){const j=bare();if(j!==lastSave){lastSave=j;S.at=Date.now();if(window.onSave)window.onSave()}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!saveWarned){saveWarned=true;toast('Trình duyệt không cho lưu tiến độ. Hãy tắt chế độ ẩn danh.')}}}
/* ===== Tiện ích ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AB='ABCD';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayNo=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const dmy=d=>d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
function ask(html,yes='Đồng ý',no='Thôi'){return new Promise(r=>{const d=$('#dlg');d.innerHTML=`<form method="dialog">${html}<div class="row">${no?`<button class="btn" value="n">${esc(no)}</button>`:''}<button class="btn p" value="y">${esc(yes)}</button></div></form>`;d.onclose=()=>r(d.returnValue==='y');d.returnValue='n';d.showModal()})}
const P={go:'M5 12h14M13 6l6 6-6 6',home:'M4 11 12 4l8 7v9h-5v-6H9v6H4z',road:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',abc:'M4 19.5V5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5 2.5 2.5 0 0 1 6.5 16H20',bad:'M6 3h9l4 4v14H6zM9.5 11l5 5m0-5-5 5',exam:'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',set:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',x:'M6 6l12 12M18 6 6 18',ok:'M5 13l4 4L19 7',say:'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',lock:'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z',back:'M4 12a8 8 0 1 0 3-6.2M4 4v4h4'};
const ic=n=>n==='play'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" fill="currentColor"/></svg>':n==='pause'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>':`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
/* ===== Giọng đọc máy ===== */
let voices=[];const TTS='speechSynthesis' in window;
function loadV(){voices=TTS?speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)):[]}
if(TTS){loadV();speechSynthesis.onvoiceschanged=loadV}
function say(t,slow){if(!TTS)return false;loadV();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.voice=voices.find(v=>/en.US/i.test(v.lang)&&v.localService)||voices.find(v=>/en.US/i.test(v.lang))||voices[0]||null;u.rate=slow?.7:.9;speechSynthesis.speak(u);return voices.length>0}
/* ===== Dữ liệu đề ===== */
const PN={1:'Part 1: Nhìn hình',2:'Part 2: Hỏi và đáp',3:'Part 3: Hội thoại',4:'Part 4: Một người nói',5:'Part 5: Điền từ',6:'Part 6: Điền đoạn văn',7:'Part 7: Đọc hiểu'};
const PCNT={1:6,2:25,3:39,4:30,5:30,6:16,7:54};

const TAG={n:'Danh từ',adj:'Tính từ',adv:'Trạng từ',v:'Động từ, số ít số nhiều',dt:'Đại từ',thi:'Thì của động từ',bd:'Bị động',gt:'Giới từ',lt:'Liên từ',qh:'Who, which, that',vt:'To V hay V-ing',tv:'Từ vựng',cau:'Chọn câu',tn:'Từ nối'};
const qOf=(t,n)=>TESTS[t].q[n-1];
const id=(t,n)=>t+'-'+n;
const partOf=n=>n<7?1:n<32?2:n<71?3:n<101?4:n<131?5:n<147?6:7;
/* một "đơn vị" = một câu lẻ hoặc một nhóm câu chung bài */
const UNITS={};
for(const t of [1,2,3]){UNITS[t]=[];const T=TESTS[t];for(let n=1;n<=200;){const q=T.q[n-1],g=q.g&&T.g.find(x=>x.n===q.g);if(g){UNITS[t].push({t,g,p:q.p,ns:Array.from({length:g.to-g.n+1},(_,i)=>g.n+i)});n=g.to+1}else{UNITS[t].push({t,g:null,p:q.p,ns:[n]});n++}}}
const unitOf=(t,n)=>UNITS[t].find(u=>u.ns.includes(n));
/* ===== Ước lượng điểm ===== */
const LCT=[[0,5],[10,30],[20,80],[30,135],[40,190],[50,245],[60,305],[70,365],[80,425],[90,480],[95,495],[100,495]];
const RCT=[[0,5],[10,15],[20,50],[30,100],[40,155],[50,210],[60,265],[70,325],[80,380],[90,440],[100,495]];
function conv(tb,x){for(let i=1;i<tb.length;i++)if(x<=tb[i][0]){const[a,b]=tb[i-1],[c,d]=tb[i];return Math.round((b+(d-b)*(x-a)/(c-a))/5)*5}return 495}
const scoreOf=(l,r)=>({lc:conv(LCT,l),rc:conv(RCT,r),total:conv(LCT,l)+conv(RCT,r)});
/* từ lần chọn ĐẦU TIÊN (không xem gợi ý): S.first[id]={r:1|0,d:ngày} */
function partStats(){const o={};for(let p=1;p<=7;p++){const a=[];for(const k in S.first){const n=+k.split('-')[1];if(partOf(n)===p&&!S.first[k].h)a.push(S.first[k])}a.sort((x,y)=>y.d-x.d||0);const b=a.slice(0,Math.max(12,PCNT[p]));o[p]={n:b.length,r:b.filter(x=>x.r).length,all:a.length}}return o}
function estimate(){const st=partStats();let l=0,r=0;for(let p=1;p<=7;p++){if(st[p].n<Math.min(10,PCNT[p]))return{st,ready:false};const x=st[p].r/st[p].n*PCNT[p];p<5?l+=x:r+=x}return{st,ready:true,...scoreOf(l,r)}}
function tagStats(){const o={};for(const k in S.first){const[t,n]=k.split('-').map(Number);if(n<101||n>146||S.first[k].h)continue;const g=qOf(t,n).tag;(o[g]=o[g]||{r:0,n:0}).n++;S.first[k].r&&o[g].r++}return o}
const bestExam=()=>S.exams.reduce((a,b)=>!a||b.total>a.total?b:a,null);
function passed(){const f=S.exams.find(e=>e.t===3&&e.first);if(f&&f.total>=TG())return f;return S.exams.find(e=>!e.first&&e.total>=TG()+150&&f)||null}
/* ===== Sổ câu sai: hẹn lại sau 1, 3, 7 ngày ===== */
const GAP=[1,3,7];
function addWrong(k,later){S.wrong[k]={b:0,due:dayNo()+(later?1:0),seen:0}}
function reviewWrong(k,ok){const w=S.wrong[k];if(!w)return;if(!ok){w.b=0;w.due=dayNo()+1;w.seen=0;return}w.seen=1;if(w.b>=GAP.length)delete S.wrong[k];else{w.due=dayNo()+GAP[w.b];w.b++}}
const dueWrong=()=>Object.keys(S.wrong).filter(k=>S.wrong[k].due<=dayNo());
/* ===== Từ vựng: hẹn lại sau 1, 3, 7, 16, 35 ngày ===== */
const VG=[1,3,7,16,35];
const vk=i=>VOCAB[i][0]+':'+VOCAB[i][1];
const dueVoc=()=>VOCAB.map((_,i)=>i).filter(i=>{const v=S.voc[vk(i)];return v&&v.due<=dayNo()&&v.b<=VG.length});
function markVoc(i,ok){const k=vk(i),v=S.voc[k]||(S.voc[k]={b:0,due:0});if(ok){v.due=dayNo()+(VG[Math.min(v.b,VG.length-1)]);v.b++}else{v.b=0;v.due=dayNo()+1}}
const VSET={0:'Từ cơ bản',1:'Từ của Test 1',2:'Từ của Test 2',3:'Từ của Test 3'};
const vocBatch=(s,b)=>VOCAB.map((_,i)=>i).filter(i=>VOCAB[i][0]===s).slice(b*20,b*20+20);
const POS={n:'danh từ',v:'động từ',adj:'tính từ',adv:'trạng từ',gt:'giới từ',prep:'giới từ',lt:'liên từ',đt:'đại từ',hỏi:'từ để hỏi',cụm:'cụm từ'};
/* chạm vào từ để xem nghĩa */
const DICT={};VOCAB.forEach((v,i)=>{if(!/\s/.test(v[1])&&!['đt','hỏi','prep','lt','gt'].includes(v[2]))DICT[v[1].toLowerCase()]=i});
function look(w){w=w.toLowerCase();const c=[w];if(w.endsWith('ies')||w.endsWith('ied'))c.push(w.slice(0,-3)+'y');if(w.endsWith('es')||w.endsWith('ed')){c.push(w.slice(0,-2),w.slice(0,-1))}if(w.endsWith('s'))c.push(w.slice(0,-1));if(w.endsWith('ing'))c.push(w.slice(0,-3),w.slice(0,-3)+'e');for(const x of c)if(x.length>2&&Object.prototype.hasOwnProperty.call(DICT,x))return DICT[x];return -1}
function en(t){return esc(t).replace(/&[#\w]+;|[A-Za-z]+/g,w=>{if(w[0]==='&')return w;const i=look(w);return i<0?w:`<w data-v="${i}">${w}</w>`})}
document.addEventListener('click',e=>{const w=e.target.closest('w'),p=$('#pop');if(w){e.preventDefault();e.stopPropagation();const v=VOCAB[+w.dataset.v];p.innerHTML=`<b>${esc(v[1])}</b> <button data-say="${esc(v[1])}" aria-label="Nghe">${ic('say')}</button><br>${esc(v[3])}`;p.hidden=false;const r=w.getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,r.left))+'px';p.style.top=(r.bottom+scrollY+6)+'px';say(v[1]);return}if(!e.target.closest('#pop'))p.hidden=true;const s=e.target.closest('[data-say]');if(s){e.stopPropagation();if(!say(s.dataset.say))toast('Máy này chưa có giọng đọc tiếng Anh.')}},true);
/* ===== Đếm thời gian học ===== */
let lastAct=Date.now();['click','keydown','scroll','touchstart'].forEach(x=>addEventListener(x,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{if(document.hidden)return;const playing=AU&&!AU.paused;if(!playing&&Date.now()-lastAct>12e4)return;if(!document.body.classList.contains('focus'))return;const k=dayKey();S.days[k]=(S.days[k]||0)+15;save()},15e3);
const minToday=()=>Math.floor((S.days[dayKey()]||0)/60);
function streak(){let n=0,d=new Date();if(!((S.days[dayKey(d)]||0)>=300))d.setDate(d.getDate()-1);while((S.days[dayKey(d)]||0)>=300){n++;d.setDate(d.getDate()-1)}return n}
/* ===== Máy phát âm thanh ===== */
const AU=new Audio();AU.preload='metadata';let auT=0,auSeg=null,auCb=null;
/* Hình và file nghe: lấy từ bộ nhớ trình duyệt, từ file gộp, hoặc từ thư mục bên cạnh */
const IM=i=>window.IMGB?'data:image/webp;base64,'+IMGB[i]:'img/'+i+'.webp';
const AUU={};
function auUrl(t){
 if(AUU[t])return AUU[t];
 if(window.AUDB)return AUU[t]=URL.createObjectURL(AUDB[t]);
 if(!window.ONEFILE)return AUU[t]='audio/test'+t+'.mp3';
 const e=document.getElementById('aud'+t);if(!e){toast('File nghe đang mở, chờ vài giây rồi bấm lại.');return ''}
 const x=atob(e.textContent.trim()),u=new Uint8Array(x.length);for(let i=0;i<x.length;i++)u[i]=x.charCodeAt(i);
 return AUU[t]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))}
function auLoad(t){
 if(auT!==t&&window.AUGET&&!AUU[t]){auT=t;AU.pause();AU.removeAttribute('src');AU.load();toast('Đang tải file nghe, chờ chút nhé.');
  AUGET(t).then(b=>{AUU[t]=AUU[t]||URL.createObjectURL(b);if(auT===t&&!AU.getAttribute('src'))AU.src=AUU[t]}).catch(()=>{if(auT===t)auT=0;toast('Chưa tải được file nghe. Kiểm tra mạng rồi bấm lại.')});return}
 if(auT!==t){const u=auUrl(t);if(!u)return;AU.src=u;auT=t}}
function playSeg(t,s,e,cb){auTok=null;auLoad(t);const seg=auSeg=[s,e];auCb=cb||null;const go=()=>{if(auSeg!==seg)return;AU.currentTime=s;AU.playbackRate=S.set.rate||1;AU.play().catch(()=>toast('Không mở được âm thanh. Bấm nghe lại nhé.'))};if(AU.readyState>=1)go();else AU.addEventListener('loadedmetadata',go,{once:true})}
/* Tải hình trước. Giữ lại đối tượng hình để lúc hiện ra là có ngay */
const PIC={};let auTok=null;
const pre=i=>{if(!PIC[i]){const m=new Image();m.src=IM(i);PIC[i]={m,p:m.decode().then(()=>1,()=>{delete PIC[i];return 0})}}return PIC[i].p};
async function preAll(l){for(const i of l)await pre(i)}
const unitPics=us=>[...new Set(us.flatMap(u=>u.p===1?[qOf(u.t,u.ns[0]).img]:u.g&&u.g.img?u.g.img:[]))];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* Chờ hình hiện ra, cho nhìn 1 giây, rồi mới đọc */
function playPic(im,t,s,e){const k=auTok={},b=$('.pic'),sh=()=>{if(b)b.classList.remove('ld')};if(b&&!$('img',b).complete)b.classList.add('ld');auLoad(t);
 Promise.race([pre(im),wait(15e3)]).then(()=>{sh();return wait(1e3)}).then(()=>{if(auTok===k)playSeg(t,s,e)})}
function stopAu(){auTok=null;AU.pause();auSeg=null;auCb=null;if(TTS)speechSynthesis.cancel()}
setInterval(()=>{if(auSeg&&!AU.paused&&AU.currentTime>=auSeg[1]){AU.pause();const c=auCb;auCb=null;c&&c()}const r=$('#pr');if(r&&auSeg&&document.activeElement!==r){r.value=Math.max(0,Math.min(1000,(AU.currentTime-auSeg[0])/(auSeg[1]-auSeg[0])*1000));}const b=$('#pb');if(b){const s=AU.paused?'play':'pause';if(b.dataset.s!==s){b.dataset.s=s;b.innerHTML=ic(s);b.setAttribute('aria-label',s==='play'?'Nghe':'Dừng')}}},60);
AU.addEventListener('error',()=>{if(AU.src)toast('Không mở được file nghe.')});
/* ===== Lộ trình ===== */
const LI={};LESSONS.forEach(l=>LI[l.id]=l);
const T2L={};LESSONS.forEach(l=>l.tags.forEach(t=>T2L[t]=l.id));
const STEPS=[];
(function(){
const add=o=>STEPS.push(o);
const L=(x,st)=>add({id:'L-'+x,k:'lesson',les:x,st,name:LI[x].t,sub:LI[x].why,min:14});
const V=(s,b,st)=>{const c=vocBatch(s,b).length;add({id:`V-${s}-${b}`,k:'voc',s,b,st,name:`${VSET[s]}, phần ${b+1}`,sub:c+' từ',min:15})};
const chunk=(t,p,ks)=>{const us=UNITS[t].filter(u=>u.p===p);const r=[];let i=0;ks.forEach(k=>{r.push(us.slice(i,i+k));i+=k});return r};
for(const t of [1,2]){
 const C={1:chunk(t,1,[6]),2:chunk(t,2,[8,8,9]),3:chunk(t,3,[3,3,3,2,2]),4:chunk(t,4,[3,3,2,2]),5:t===1?[]:chunk(t,5,[10,10,10]),6:chunk(t,6,[2,2]),7:chunk(t,7,[3,3,3,3,1,1,1])};
 const M={1:10,2:18,3:22,4:20,5:18,6:18,7:25},cnt={};
 const Q=p=>{const i=cnt[p]=(cnt[p]||0)+1,us=C[p][i-1],a=us[0].ns[0],z=us[us.length-1].ns.slice(-1)[0];add({id:`Q-${t}-${p}-${i}`,k:'q',t,p,units:us,st:t,name:PN[p]+(C[p].length>1?`, phần ${i}`:''),sub:`Câu ${a} đến ${z}`,min:M[p]})};
 const SH=(i,p)=>{const gs=TESTS[t].g.filter(g=>g.p<5).slice(i*8,i*8+8);add({id:`S-${t}-${i}`,k:'shadow',t,gs,st:t,name:`Nghe và đọc theo, phần ${i+1}`,sub:gs.length+' đoạn đã học',min:25})};
 /* Part 5 của Test 1 xếp theo dạng: học dạng nào, làm câu dạng đó. old = các bước cũ chứa những câu này */
 const G=(x,name,ls,from=0,to=99)=>{const us=UNITS[1].filter(u=>u.p===5&&ls.includes(T2L[qOf(1,u.ns[0]).tag])).slice(from,to),ns=us.map(u=>u.ns[0]);add({id:'G-1-'+x,k:'q',t:1,p:5,units:us,st:1,name:'Làm câu thật: '+name,sub:'Test 1, câu '+ns.join(', '),min:Math.max(5,ns.length*2),old:[...new Set(ns.map(n=>'Q-1-5-'+Math.ceil((n-100)/10)))]})};
 const run=o=>o.forEach(x=>typeof x==='number'?Q(x):x()),v=(a,b)=>()=>V(a,b,t),l=x=>()=>L(x,t);
 if(t===1){const n0=STEPS.length;
  run([l('start'),v(0,0),l('p1'),1,l('word'),l('sent'),v(0,1),l('noun'),()=>G('noun','danh từ',['noun']),l('p2'),2,l('adj'),()=>G('adj','tính từ',['adj']),v(0,2),l('adv'),()=>G('adv','trạng từ',['adv']),2,l('pron'),l('prep'),()=>G('prep','đại từ, giới từ',['pron','prep']),v(0,3),l('conj'),()=>G('conj','liên từ',['conj']),2,v(0,4),l('rel'),l('passive'),()=>G('rel','who/which và bị động',['rel','passive']),v(0,5)]);
  STEPS.slice(n0).forEach(s=>s.st=0);
  run([v(1,0),l('p34'),3,v(1,1),()=>G('tv1','từ vựng, phần 1',['p67'],0,5),3,v(1,2),l('tense'),l('p67'),6,3,v(1,3),()=>G('tv2','từ vựng, phần 2',['p67'],5),3,6,7,3,()=>SH(0),7,4,7,4,()=>SH(1),7,4,7,4,7,()=>SH(2),7])}
 else run([v(2,0),1,2,l('agree'),l('tov'),5,v(2,1),2,5,2,v(2,2),5,3,6,3,v(2,3),3,6,3,7,3,()=>SH(0),7,4,7,4,()=>SH(1),7,4,7,4,7,()=>SH(2),7]);
 if(t===2)add({id:'SYN',k:'syn',st:2,name:'Cặp từ cùng nghĩa hay ra thi',sub:SYN.length+' cặp',min:12});
 add({id:'C-'+t,k:'clear',t,st:t,name:`Dọn sạch câu sai Test ${t}`,sub:'Làm lại tới khi đúng hết',min:40});
 if(t===2)add({id:'E-1',k:'exam',t:1,st:2,name:'Tập thi bấm giờ bằng Test 1',sub:'2 tiếng, để quen tốc độ',min:125});
 if(t===2)add({id:'E-2',k:'exam',t:2,st:2,name:'Tập thi bấm giờ bằng Test 2',sub:'2 tiếng, giữ nhịp như thi thật',min:125});
}
for(let i=0;i<4;i++)V(3,i,3);
add({id:'E-3',k:'exam',t:3,st:3,name:'Thi thật với Test 3',sub:'2 tiếng, đề chưa thấy bao giờ',min:125});
add({id:'C-3',k:'clear',t:3,st:3,name:'Sửa hết câu sai Test 3',sub:'Có giải thích từng câu',min:150});
add({id:'GATE',k:'gate',st:3,name:'Cổng cuối',sub:'Đạt điểm mục tiêu mới qua',min:0});
})();
const STG=['Test 1: học dạng nào, làm câu đó','Test 1: nghe dài và đọc hiểu','Test 2: tự làm rồi xem giải','Test 3: thi thật','Làm thêm nếu còn giờ'];
const STGD=['Mỗi bài học xong là làm ngay câu dạng đó trong đề.','Mỗi lần vài câu. Có dịch, có gợi ý, có giải thích.','Làm trước, xem giải sau. Cuối chặng tập thi bấm giờ.','Đo điểm thật. Chưa đủ điểm mục tiêu thì sửa tiếp cho tới khi đạt.','Phần khó, tốn giờ mà ít điểm. Sắp thi nên để sau, không bắt buộc.'];
/* Có ngày thi gần: phần khó dời ra làm thêm, thi thử Test 3 trước ngày thi 5 ngày */
const OPT=new Set(['Q-1-7-5','Q-1-7-6','Q-1-7-7','Q-2-7-5','Q-2-7-6','Q-2-7-7','Q-2-3-5','S-1-2','S-2-1','S-2-2','V-3-2','V-3-3','E-2']);
const daysTo=x=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(x||'');return m?Math.floor(Date.UTC(+m[1],m[2]-1,+m[3])/864e5)-dayNo():null};
const examIn=()=>daysTo(S.set.exam);
const rush=()=>{const d=examIn();return d!==null&&d>=0&&d<=45};
/* Học từ 3 tiếng mỗi ngày thì đủ giờ làm luôn phần khó */
const isOpt=s=>OPT.has(s.id)&&rush()&&S.set.goal<180;
const REQ=()=>STEPS.filter(s=>!isOpt(s));
const stepsOf=i=>i===4?STEPS.filter(isOpt):STEPS.filter(s=>s.st===i&&!isOpt(s));
const dayPlus=n=>{const d=new Date();d.setDate(d.getDate()+n);return d};
/* Phút ôn mỗi ngày, phần còn lại là bài mới */
const REV=()=>S.set.goal>=180?45:25;
/* Còn mấy ngày tới buổi thi thử: ngày tự chọn, không hợp lệ thì trước ngày thi 5 ngày */
const mockIn=()=>{const d=examIn(),m=daysTo(S.set.mock);return m!==null&&m<=d?m:d-5};
const mockDue=()=>rush()&&mockIn()<=0&&!S.exams.some(e=>e.t===3);
function pace(){
 if(!rush())return null;
 const d=examIn(),m=mockIn(),pre=!S.exams.some(e=>e.t===3),end=Math.max(1,pre?m:d);
 const L=REQ().filter(s=>pre?s.st<3||s.k==='voc':true);
 const left=L.filter(s=>!stepDone(s)).reduce((a,s)=>a+s.min,0),td=L.filter(s=>S.done[s.id]===dayNo()).reduce((a,s)=>a+s.min,0);
 const need=Math.ceil((left+td)/end);
 return{d,m,pre,left,td,need,due:mockDue(),rest:Math.max(0,need-td),mock:dayPlus(Math.max(0,m)),late:need>S.set.goal-REV()}}
function stepDone(s){if(s.k==='gate')return !!passed();if(s.k==='exam')return S.exams.some(e=>e.t===s.t);if(s.k==='clear'){if(s.t===3&&!S.exams.some(e=>e.t===3))return false;return !!S.done[s.id]||false}return !!S.done[s.id]||!!s.old&&s.old.every(x=>S.done[x])}
function nextStep(){
 /* Tới ngày thi thử thì thi, dù bài chưa xong. Thi xong thì sửa câu sai trước. */
 if(mockDue())return stepById('E-3');
 const c=stepById('C-3');if(rush()&&S.exams.some(e=>e.t===3)&&!stepDone(c))return c;
 return STEPS.find(s=>!isOpt(s)&&!stepDone(s))}
const isOpen=s=>{if(S.set.unlock||stepDone(s))return true;return isOpt(s)||nextStep()===s};
const stepById=x=>STEPS.find(s=>s.id===x);
function finishStep(sid){if(!S.done[sid])S.done[sid]=dayNo();save()}
function eta(){const left=REQ().filter(s=>!stepDone(s)).reduce((a,s)=>a+s.min,0);const per=Math.max(15,S.set.goal-REV());const d=new Date();d.setDate(d.getDate()+Math.ceil(left/per));return{left,date:d,days:Math.ceil(left/per)}}
/* ===== Bám đề: dạng này, từ này nằm ở câu nào trong đề ===== */
const lesNs=(t,x)=>TESTS[t].q.filter(q=>(q.p===5||q.p===6)&&T2L[q.tag]===x).map(q=>q.n);
function lesInTest(x){const g=TGT().p,mt=n=>` Muốn ${TG()} cần đúng khoảng ${n} câu.`;
 const pt={p1:'Part 1: mỗi đề 6 câu, từ câu 1 đến câu 6.'+mt(g[1]),p2:'Part 2: mỗi đề 25 câu, từ câu 7 đến câu 31.'+mt(g[2]),p34:'Part 3 và 4: mỗi đề 69 câu, từ câu 32 đến câu 100.'+mt(g[3]+g[4]),p67:'Part 6 và 7: mỗi đề 70 câu, từ câu 131 đến câu 200.'+mt(g[6]+g[7])}[x];
 if(pt)return `<div class="note"><p><b class="b">Trong đề</b><br>${pt}</p></div>`;
 const a=lesNs(1,x),b=lesNs(2,x),c=lesNs(3,x).length;if(!a.length&&!b.length)return '';
 const f=(t,n)=>n.length?`Test ${t} có ${n.length} câu (${n.join(', ')})`:'';
 const q=[[1,a],[2,b]].flatMap(([t,n])=>n.filter(k=>k<131).map(k=>[t,qOf(t,k)]))[0];
 return `<div class="note"><p><b class="b">Trong đề của bạn</b><br>${[f(1,a),f(2,b),c?`Test 3 có ${c} câu`:''].filter(Boolean).join('. ')}.</p>${q?`<p style="margin-top:.6rem"><b class="b">Ví dụ câu ${q[1].n}, Test ${q[0]}:</b> ${esc(q[1].q)}<br>${q[1].o.map((o,i)=>'ABCD'[i]+'. '+esc(o)).join(' &nbsp; ')}</p>`:''}</div>`}
/* Câu có từ v trong đề. Test 1 cho xem luôn; Test 2 chỉ cho xem câu đã làm; Test 3 chỉ nói là có, để không lộ đề. */
function vocInTest(v){
 const w=v[1].toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),r=new RegExp('(^|[^a-z])('+(/e$/.test(w)?w.slice(0,-1)+'(e|es|ed|ing)':w+'(s|es|d|ed|ing)?')+')(?![a-z])','i');
 const cl=x=>x.replace(/\{[\d,]+ ([^}]*)\}/g,'$1'),best=[];let loc='';
 for(const t of v[0]===2?[2,1,3]:v[0]===3?[3,1,2]:[1,2,3]){const T=TESTS[t],ok=n=>t===1||(t===2&&S.first[id(t,n)]!==undefined);
  const hit=(n,x,vi)=>{if(!x||!r.test(cl(x)))return;if(!loc)loc=t===3?'Có trong Test 3':`Có trong Test ${t}, câu ${n}`;if(vi&&ok(n)&&x.length<=230&&x.split(' ').length>3)best.push([t,n,cl(x),vi])};
  T.q.forEach(q=>{if(q.p===2)hit(q.n,q.q,q.vq);if(q.p===1)hit(q.n,q.o[q.a],q.vo[q.a])});
  T.g.forEach(g=>(g.lines||[]).forEach(l=>hit(g.n,l[1],l[2])));
  T.q.forEach(q=>{if(q.p!==2)hit(q.n,(q.q||'')+' '+q.o.join(' '))});
  if(best.length)break}
 const b=best.sort((x,y)=>x[2].length-y[2].length)[0];
 return b?{loc:`Trong Test ${b[0]}, ${b[1]>31?'đoạn từ câu':'câu'} ${b[1]}`,en:b[2],vi:b[3]}:loc?{loc}:null}
