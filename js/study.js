'use strict';
const app=$('#app');
const HINT={n:'Chỗ trống cần DANH TỪ. Nhìn đuôi: -tion, -ment, -ness, -er...',adj:'Chỗ trống cần TÍNH TỪ. Nhìn đuôi: -ful, -ive, -able, -ous...',adv:'Chỗ trống cần TRẠNG TỪ. Tìm đuôi -ly.',v:'Tìm động từ chính. Xem chủ ngữ số ít hay số nhiều.',dt:'Câu về đại từ. Nhìn từ ngay sau chỗ trống: danh từ thì chọn my/his/its/their.',thi:'Câu về thì. Tìm từ chỉ thời gian: last, next, since...',bd:'Chủ ngữ tự làm hay ĐƯỢC làm? Được làm thì be + V-ed.',gt:'Câu về giới từ. Nhìn từ ngay sau: giờ, ngày, nơi chốn?',lt:'Câu về từ nối. Phía sau là câu hay chỉ là danh từ?',qh:'Trước chỗ trống là người, vật hay nơi chốn?',vt:'Sau động từ này cần to V, V-ing hay động từ gốc?',tv:'Câu về nghĩa của từ. Thử thay từng từ vào xem hợp nghĩa không.',cau:'Chọn cả câu. Đọc câu ngay trước và câu ngay sau chỗ trống.',tn:'Hai câu trước và sau: cùng ý, ngược ý, hay là kết quả?'};
let KH=null;/* phím tắt của màn hình hiện tại */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||$('#dlg').open)return;KH&&KH(e)});
function focusMode(on){document.body.classList.toggle('focus',on);if(!on)KH=null}
function topBar(pc,txt){return `<div class="top"><button class="x" data-a="quit" aria-label="Thoát">${ic('x')}</button><div class="bar" role="progressbar" aria-valuenow="${Math.round(pc)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div><span class="b sm">${txt}</span></div>`}
function player(slow=true){return `<div class="pl"><button class="pb" id="pb" data-a="pp" aria-label="Nghe">${ic('play')}</button><input id="pr" type="range" min="0" max="1000" value="0" aria-label="Tua đoạn nghe"><button class="btn" data-a="re">${ic('back')}Nghe lại</button>${slow?[[.75,'Chậm'],[1,'Thường']].map(([r,n])=>`<button class="btn ${S.set.rate===r?'on':''}" data-a="rate" data-r="${r}" aria-pressed="${S.set.rate===r}">${n}</button>`).join(''):''}</div>`}
const markEn=s=>s.split(/(\{[\d,]+ [^}]*\})/).map(x=>{const m=x.match(/^\{([\d,]+) ([^}]*)\}$/);return m?`<mark title="Câu ${m[1]}">${en(m[2])}</mark>`:en(x)}).join('');
function transcript(g,vi=true){return `<div class="tr">${g.lines.map(l=>`<div><span class="sp0">${esc(l[0])}</span><span>${markEn(l[1])}</span>${vi?`<span class="vi">${esc(l[2])}</span>`:''}</div>`).join('')}</div>`}
const fill=d=>{const o=d.o[d.a];return esc(d.q).replace(/-{3,}/,`<mark>${esc(o)}</mark>`)};

/* ============ PHIÊN LÀM CÂU HỎI ============ */
let R=null;
function startQ(o){/* {title,units:[{t,g,p,ns}],mode,sid,back} */
 let us=o.units.map(u=>({...u,ns:u.ns.slice()}));
 if(o.sid&&S.ses[o.sid]){const ok=new Set(S.ses[o.sid]);us=us.map(u=>({...u,ns:u.ns.filter(n=>!ok.has(id(u.t,n)))})).filter(u=>u.ns.length)}
 if(!us.length){o.onDone&&o.onDone();return}
 R={...o,q:us,i:0,tot:us.reduce((a,u)=>a+u.ns.length,0),ok:0,f:0,fn:0,redo:false};focusMode(true);loadU();preAll(unitPics(us))}
function loadU(){const u=R.q[R.i];R.u=u;R.pick={};R.done=false;R.help=false;stopAu();
 if(u.p<5){const q=qOf(u.t,u.ns[0]);R.seg=u.g?u.g.d:[q.s,q.e]}
 drawQ();scrollTo(0,0);if(u.p===1)playPic(qOf(u.t,u.ns[0]).img,u.t,...R.seg);else if(u.p<3)playSeg(u.t,...R.seg)}
const lesOf=d=>d.p===2&&!/^(who|where|when|why|what|how|which)/i.test(d.q)?'p2b':T2L[d.tag];
function qHtml(d,u){const done=R.done,pk=R.pick[d.n],lc12=d.p<3,showT=done||!lc12;
 let h='';
 if(d.p===1)h=`<p class="h"><span class="no">${d.n}.</span>Nghe 4 câu. Câu nào tả ĐÚNG tấm hình?</p>`;
 else if(d.p===2)h=`<p class="h"><span class="no">${d.n}.</span>${done?en(d.q):'Nghe câu hỏi, rồi chọn câu trả lời hợp nhất.'}</p>${done?`<p class="vi">${esc(d.vq)}</p>`:R.help?`<p class="note">Loại câu hỏi: <b>${esc(d.kind)}</b></p>`:''}`;
 else if(d.p===5)h=`<p class="h"><span class="no">${d.n}.</span>${done?fill(d):en(d.q)}</p>${done?`<div class="row"><p class="vi">${esc(d.vq)}</p><button class="say" data-say="${esc(d.q.replace(/-{3,}/,d.o[d.a]))}" aria-label="Nghe cả câu">${ic('say')}</button></div>`:R.help?`<p class="note">${HINT[d.tag]}</p>`:''}`;
 else h=`<p class="h"><span class="no">${d.n}.</span>${en(d.q)}</p>${(done||R.help)&&d.vq?`<p class="vi">${esc(d.vq)}</p>`:R.help&&d.p===6?`<p class="note">${HINT[d.tag]}</p>`:''}`;
 const ops=d.o.map((o,i)=>{const c=done?(i===d.a?'right':i===pk?'wrong':''):(i===pk?'sel':'');const tg=done?(i===d.a?'<span class="tag">Đáp án đúng</span>':i===pk?'<span class="tag">Bạn chọn</span>':''):'';
  const vi=d.vo&&(done||(R.help&&d.p>2&&d.p!==6))&&!(/^\$|^\[|^\d/.test(o))&&d.vo[i]!==o?`<br><span class="vi">${esc(d.vo[i])}</span>`:'';
  return `<button class="op ${c}" data-a="pick" data-n="${d.n}" data-i="${i}" ${done?'disabled':''} aria-pressed="${i===pk}"><span class="bub">${AB[i]}</span>${showT?`<span>${done?en(o):esc(o)}${vi}</span>${tg}`:''}</button>`}).join('');
 const ok=pk===d.a;
 const why=done?`<div class="why ${ok?'':'bad'}"><b>${ok?'Đúng rồi!':`Chưa đúng. Đáp án là ${AB[d.a]}.`}</b>${esc(d.why)}${!ok&&lesOf(d)?` <a href="#/lesson/${lesOf(d)}" target="_blank">Xem lại bài: ${esc(TAG[d.tag]||LI[lesOf(d)].t)}</a>`:''}</div>`:'';
 return `<div class="q" id="q${d.n}">${h}<div class="${lc12&&!done?'big3':'list'}">${ops}</div>${why}</div>`}
function drawQ(){const u=R.u,g=u.g,p=u.p,done=R.done,qs=u.ns.map(n=>qOf(u.t,n));
 const all=u.ns.every(n=>R.pick[n]!=null),multi=u.ns.length>1||p>5||p===3||p===4;
 let left='';
 if(p===1)left=`<div class="pic ph ${done?'qp':''}"><img src="${IM(qs[0].img)}" alt="Hình câu ${qs[0].n}"></div>`;
 if(g&&g.img)left+=`<div class="pic ${p<5?'gr':''}">${g.img.map(i=>`<img src="${IM(i)}" alt="Bài đọc tiếng Anh: ${esc(g.title)}">`).join('')}</div>`;
 if(p>5&&(done||(R.help&&p===7)))left+=`<div class="note"><p class="b">${esc(g.title)}</p>${g.vi.map(x=>`<p style="margin-top:.5rem">${esc(x)}</p>`).join('')}${p===6?'<p class="sm dim" style="margin-top:.5rem">Chữ IN HOA là chỗ bạn vừa điền.</p>':''}</div>`;
 let tr='';if(done&&g&&p<5)tr=`<div class="note"><p class="b" style="margin-bottom:.7rem">${esc(g.title)}. <span class="sm dim">Chỗ tô vàng là chỗ có đáp án. M là nam, W là nữ.</span></p>${transcript(g)}</div>`;
 const tip=done||R.help?'':p===3||p===4?`<p class="note">Đọc 3 câu hỏi trước, đọc xong mới bấm nghe. Không hiểu câu hỏi thì bấm <b class="b">Xem nghĩa câu hỏi</b> ở dưới.</p>`:p===7?`<p class="note">Đọc câu hỏi trước, rồi mới dò trong bài. Bí thì bấm <b class="b">Xem tiếng Việt</b> ở dưới.</p>`:'';
 const helpL={2:'Gợi ý',3:'Xem nghĩa câu hỏi',4:'Xem nghĩa câu hỏi',5:'Gợi ý',6:'Gợi ý',7:'Xem tiếng Việt'}[p];
 const n0=R.q.slice(0,R.i).reduce((a,x)=>a+x.ns.length,0),nt=R.q.reduce((a,x)=>a+x.ns.length,0);
 app.innerHTML=topBar(R.i/R.q.length*100,(n0+1)+'/'+nt)+`<div class="ses ${p>5?'two':''}"><h2>${esc(R.redo?'Làm lại câu vừa sai':R.title)}</h2>${p<5?player():''}${tip}<div class="sp2">${p>5?`<div class="lft">${left}</div>`:left}<div class="qs">${qs.map(d=>qHtml(d,u)).join('')}</div></div>${tr}</div>
 <div class="foot"><div class="in">${done?'':helpL&&!R.help?`<button class="lnk" data-a="help">${helpL}</button>`:'<span></span>'}${done?`<button class="btn p" data-a="next">${R.i+1<R.q.length?'Tiếp theo':'Xong'}</button>`:multi?`<button class="btn p" data-a="check" ${all?'':'disabled'}>${all?'Chấm bài':`Chọn đủ ${u.ns.length} câu để chấm`}</button>`:p<3?`<span class="dim sm">Chạm vào A, B, C${p===1?', D':''} để chọn</span>`:'<span class="dim sm">Chạm vào đáp án để chọn</span>'}</div></div>`}
function check(){const u=R.u;R.done=true;let bad=[];
 u.ns.forEach(n=>{const k=id(u.t,n),ok=R.pick[n]===qOf(u.t,n).a;
  if(!S.first[k])S.first[k]={r:ok?1:0,d:Date.now(),...(R.help||(u.t===1&&u.p===1&&n<3)?{h:1}:{})};
  if(!R.redo){R.fn++;if(ok)R.f++}
  if(R.mode==='wrong'){if(!R.redo)reviewWrong(k,ok)}
  else if(R.mode==='clear'){if(ok){if(S.wrong[k]){S.wrong[k].seen=1;S.wrong[k].b=Math.max(S.wrong[k].b,1);S.wrong[k].due=ease(3,6)}}}
  else if(!ok&&!R.redo)addWrong(k,true);
  if(!ok&&!R.redo&&n>100&&n<147){const x=T2L[qOf(u.t,n).tag];if(x&&x!=='p67'&&S.done['L-'+x])markLes(x,false)}
  if(ok){if(R.sid)(S.ses[R.sid]=S.ses[R.sid]||[]).push(k)}else bad.push(n)});
 if(bad.length)(R.next=R.next||[]).push({...u,ns:bad});save();
 const y=scrollY;drawQ();if(u.ns.length>1||u.p>5){const f=$('#q'+(bad[0]||u.ns[0]));f&&f.scrollIntoView({block:'start'});scrollBy(0,-80)}else{scrollTo(0,y);if(u.p===1)$('.why').scrollIntoView({block:'nearest'})}}
function nextU(){R.i++;if(R.i<R.q.length)return loadU();stopAu();
 if(R.next&&R.next.length){const q=R.next;R.next=null;R.q=q;R.i=0;const n=q.reduce((a,u)=>a+u.ns.length,0);R.redo=true;KH=null;
  app.innerHTML=topBar(100,'')+`<div class="ses"><h1>Còn ${n} câu sai</h1><p>Làm lại ngay cho nhớ. Đúng hết mới qua được bước này. Bạn vừa xem giải thích rồi, làm lại sẽ dễ hơn.</p><div><button class="btn p big" data-a="redo">Làm lại ${n} câu</button></div></div>`;return}
 const o=R;R=null;if(o.sid)delete S.ses[o.sid];o.onDone&&o.onDone(o);save();endScreen(o)}
function endScreen(o){KH=null;const nx=nextStep(),pc=o.fn?Math.round(o.f/o.fn*100):100;
 app.innerHTML=`<div class="ses"><h1>${o.head||'Xong bước này!'}</h1>${o.fn?`<div class="score"><span>Đúng ngay lần đầu</span><b>${o.f}/${o.fn}</b><span>${pc>=65?'Mức này khá tốt, giữ đều nhé.':'Chưa tới 65%. Không sao, câu sai đã vào sổ và sẽ quay lại.'}</span></div>`:''}${o.extra||''}
 <div class="row">${nx?`<a class="btn p big" href="#/step/${nx.id}">Học tiếp: ${esc(nx.name)}</a>`:''}<a class="btn" href="#/">Về trang chính</a></div></div>`}
/* ============ BÀI NỀN TẢNG ============ */
function openLesson(lid,sid){const l=LI[lid];focusMode(true);KH=null;
 app.innerHTML=topBar(0,'Đọc bài')+`<div class="ses"><div><h1>${esc(l.t)}</h1><p class="dim">${esc(l.why)}</p></div>${lesInTest(l.id)}<div class="ls">${l.b.map(b=>b[0]==='k'?`<p class="k">${esc(b[1])}</p>`:b[0]==='e'?(t=>`<div class="e ${t&&TTS?'s':''}">${t&&TTS?`<button class="say" data-say="${esc(t.replace(/[–\/]/g,'. ').replace(/\([^)]*\)|\[|\]/g,''))}" aria-label="Nghe">${ic('say')}</button>`:''}<b>${esc(b[1])}</b><span class="vi">${esc(b[2])}</span></div>`)([b[1],b[2]].find(x=>!VN.test(x)&&/ /.test(x))):`<p>${esc(b[1])}</p>`).join('')}</div></div><div class="foot"><div class="in"><span class="dim sm">${qzN(l)} câu, đúng từ 80% là qua</span><button class="btn p" data-a="quiz">Làm bài tập nhỏ</button></div></div>`;
 R={kind:'lz',l,sid};scrollTo(0,0);if(lid==='p1'){auLoad(1);preAll([1,2].map(n=>qOf(1,n).img))}else if(lid==='p2'||lid==='p2b')auLoad(1)}
/* Bài tập nhỏ dùng tiếng thật của Test 1. Chỉ ghi mốc giờ, còn câu và bản dịch lấy từ đề.
   Part 1: làm như đề thật nhưng từng câu một: nhìn hình, nghe câu A, B, C, D, chọn ĐÚNG hay SAI với hình.
   Đúng hay sai lấy theo đáp án của đề. [câu, thứ mấy, từ giây, tới giây, từ khóa, giải thích đã so với hình] */
const P1Q=[
 [1,0,104.96,107.22,'sweeping = đang quét, floor = sàn nhà','Không ai cầm chổi. Người phía sau đang đẩy xe hàng.'],
 [1,1,109.17,111.56,'holding = đang cầm, clipboard = bìa kẹp giấy','Người đứng giữa đang cầm bìa kẹp giấy.'],
 [1,2,113.47,115.98,'putting on = đang đội vào, hard hat = mũ bảo hộ','Mũ đã nằm sẵn trên đầu, không ai đang đội vào. Đội sẵn rồi thì phải nói wearing. Bẫy này rất hay ra.'],
 [1,3,117.9,120.22,'talking on the phone = nói chuyện điện thoại','Không ai cầm điện thoại.'],
 [2,0,132.29,134.05,'lifting = đang nhấc lên, handbag = túi xách','Cô ấy đang giơ túi xách lên cao.'],
 [2,1,136.01,137.81,'taking off = đang cởi ra, scarf = khăn quàng','Khăn vẫn quàng trên cổ, cô ấy không cởi ra.'],
 [2,2,139.7,141.86,'examining = đang xem kỹ, jewelry = trang sức','Cô ấy đang giơ túi xách, không xem món trang sức nào.'],
 [2,3,143.78,145.96,'reaching for = với tay lấy, plastic bottle = chai nhựa','Trên bàn có chai thật, nhưng cô ấy không với tay lấy. Bẫy: có đồ vật trong hình mà hành động thì sai.']];
/* Part 2: [câu, từ giây, tới giây, câu hỏi phụ, đúng, sai, sai, giải thích] */
const H1='Từ ĐẦU TIÊN bạn nghe được là gì?',H2='Người ta đang hỏi về cái gì?';
const P2Q=[
 [8,320.21,322.81,H1,'Who (ai)','When (khi nào)','Where (ở đâu)','Who → đáp án là tên người hoặc chức vụ.'],
 [9,340.04,343.25,H1,'Why (tại sao)','What (cái gì)','Who (ai)','Why → đáp án thường có Because, To...'],
 [10,361.35,364,H1,'When (khi nào)','Where (ở đâu)','How (thế nào)','When → đáp án là thời gian.'],
 [31,802.45,805.02,H1,'Where (ở đâu)','When (khi nào)','Why (tại sao)','Where → đáp án thường là nơi chốn.'],
 [12,400.92,404.33,H2,'Bao lâu một lần','Tên một người','Một nơi chốn','How often = bao lâu một lần.'],
 [15,463,465.03,H2,'Tên một người','Một nơi chốn','Giờ giấc','Who = ai → chờ nghe tên người.'],
 [19,548.19,550.71,H1,'How many (bao nhiêu)','How often (bao lâu một lần)','How long (bao lâu)','How many = bao nhiêu. Thường đáp bằng con số, nhưng cũng có khi đáp vòng.']];
/* Part 2, câu không có từ để hỏi: nghe câu thật, nhận ra kiểu câu */
const KC={or:'Bắt chọn một trong hai',moi:'Mời, hoặc đề nghị giúp',nho:'Nhờ làm giúp',duoi:'Hỏi "đúng không?" (có cái đuôi)',phu:'Hỏi có chữ NOT ở đầu',yn:'Hỏi có hay không',ke:'Chỉ kể một chuyện'};
const P2B=[
 [7,299.77,303.04,'or','ke','nho','Có chữ OR: today or tomorrow. Chờ câu chọn một thứ.'],
 [11,379.64,382.45,'moi','ke','or','Would you like... = bạn có muốn... không. Chờ câu nhận hoặc từ chối.'],
 [21,594.5,596.7,'duoi','nho','or','Cuối câu có haven\'t you? Bỏ cái đuôi: bạn xem video chưa? Rồi → Yes, chưa → No.'],
 [18,527.93,529.86,'ke','moi','nho','Không hỏi gì cả. Chỉ báo là hết cà phê. Chờ câu nối chuyện, ví dụ chỉ chỗ khác có cà phê.'],
 [27,720.55,722.53,'nho','ke','duoi','Can you... = làm giúp tôi. Chờ OK, Sure, hoặc xin lỗi.'],
 [16,483.23,486.34,'phu','or','moi','Mở đầu là Can\'t. Bỏ chữ not rồi trả lời: được → Yes, không được → No.'],
 [24,659.51,662.21,'yn','moi','or','Has... = đã làm chưa. Đáp Yes, No, hoặc nói thẳng: đang chờ.'],
 [29,760.86,762.76,'moi','duoi','ke','Do you want me to... = để tôi làm giúp nhé?']];
const VN=/[À-ỹĐđ→]/;
/* Câu tiếng Anh để máy đọc: ưu tiên câu điền trống, rồi câu trong ngoặc kép, rồi đáp án */
function enOf(q){const r=q.o[q.a];if(/_{2,}/.test(q.q)){const s=q.q.replace(/_{2,}/,r);return VN.test(s)?'':s}const m=q.q.match(/"([^"]{2,})"/);if(m&&!VN.test(m[1]))return m[1];return !VN.test(r)&&/^[A-Z].* /.test(r)?r:''}
function realQuiz(l){const mk=(q,ok,no,why,x)=>{const o=shuffle([ok,...no]);return{q,o,a:o.indexOf(ok),why,...x}};
 if(l==='p1')return P1Q.map(([n,i,s,e,kw,w],k)=>{const q=qOf(1,n),t=q.a===i,L=AB[i],kq=`Câu này ${t?'ĐÚNG':'SAI'} với hình.`;
  return{q:`Nghe câu ${L}. Câu này đúng hay sai với hình?`,o:['Đúng với hình','Sai với hình'],oi:['Đ','S'],a:t?0:1,okh:'Bạn chọn đúng. '+kq,noh:'Chưa đúng. '+kq,
   why:`<b class="en">${esc(q.o[i])}</b><br>${esc(q.vo[i])}<br>${esc(w)}${i===3?`<br><b class="en">Xong 4 câu: chỉ câu ${AB[q.a]} đúng với hình, nên đáp án câu ${n} là ${AB[q.a]}.</b>`:''}`,
   help:`<b class="b">${esc(q.o[i])}</b><br>${esc(kw)}`,tip:k?'':'Đề thật: mỗi hình có 4 câu A, B, C, D, chọn câu ĐÚNG với hình. Ở đây tập từng câu một. Nhìn hình trước, rồi nghe.',aud:[s-.12,e+.25],img:q.img,no:n}});
 if(l==='p2b')return P2B.map(([n,s,e,k,x,y,w])=>{const q=qOf(1,n);return mk('Nghe câu này. Đây là kiểu câu gì?',KC[k],[KC[x],KC[y]],`<b>${esc(q.q)}</b><br>${esc(q.vq)}<br>${esc(w)}`,{aud:[s-.12,e+.25],no:n})});
 if(l==='p2')return P2Q.map(([n,s,e,h,ok,x,y,w])=>{const q=qOf(1,n);return mk('Nghe câu hỏi. '+h,ok,[x,y],`<b>${esc(q.q)}</b><br>${esc(q.vq)}<br>${esc(w)}`,{aud:[s-.12,e+.25],no:n})});
 return []}
function quizStart(items,o){R={kind:'mc',items,i:0,ok:0,miss:[],...o};mcDraw()}
function mcDraw(){const it=R.items[R.i];R.pk=null;R.done=false;stopAu();R.seg=it.aud||null;R.u={t:1};
 app.innerHTML=topBar(R.i/R.items.length*100,(R.i+1)+'/'+R.items.length)+`<div class="ses"><h2>${esc(R.title)}${it.no?`. Tiếng thật, câu ${it.no} Test 1`:''}</h2>${it.tip?`<p class="note">${esc(it.tip)}</p>`:''}${it.img?`<div class="pic ph qp"><img src="${IM(it.img)}" alt="Hình câu ${it.no}"></div>`:''}${it.aud?player():''}<div class="q">${it.say&&TTS?`<button class="say" data-say="${esc(it.say)}" aria-label="Nghe">${ic('say')}</button>`:''}<p class="h" style="font-size:1.3rem">${it.hq||esc(it.q)}</p><div class="list">${it.o.map((o,i)=>`<button class="op" data-a="mc" data-i="${i}"><span class="bub">${it.oi?it.oi[i]:AB[i]}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="mw" aria-live="polite"></div></div></div><div class="foot"><div class="in">${it.help?'<button class="lnk" data-a="mch">Xem chữ tiếng Anh</button>':'<span></span>'}<button class="btn p" data-a="mcn" disabled>Chọn một đáp án</button></div></div>`;
 scrollTo(0,0);if(it.img)playPic(it.img,1,...it.aud);else if(it.aud)playSeg(1,...it.aud);else if(it.auto)say(it.say)}
function mcPick(i){if(R.done)return;R.done=true;const it=R.items[R.i],ok=i===it.a;$$('.op').forEach((b,j)=>{b.disabled=true;if(j===it.a)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
 $('#mw').innerHTML=`<div class="why ${ok?'':'bad'}"><b>${ok?it.okh||'Đúng rồi!':it.noh||'Chưa đúng.'}</b>${it.why||''}${it.en&&TTS?`<div class="row" style="margin-top:.5rem"><button class="say" data-say="${esc(it.en)}" aria-label="Nghe">${ic('say')}</button><b class="en">${esc(it.en)}</b></div>`:''}</div>`;if(it.en)say(it.en);if(ok)R.ok++;else R.miss.push(it);R.onPick&&R.onPick(it,ok);const h=$('[data-a=mch]');if(h)h.style.visibility='hidden';const n=$('[data-a=mcn]');n.disabled=false;n.textContent='Tiếp theo';n.focus({preventScroll:true});$('#mw').scrollIntoView({block:'nearest'})}
function mcNext(){stopAu();R.i++;if(R.i<R.items.length)return mcDraw();R.onEnd(R)}
const qzItem=(l,q)=>{const p=shuffle([0,1,2]);return{q:q.q,o:p.map(x=>q.o[x]),a:p.indexOf(q.a),why:esc(q.why),en:l.id==='start'?'':enOf(q)}};
/* Câu chữ đi kèm sau các câu có tiếng thật */
const qzText=l=>l.id==='p1'?[]:l.id==='p2'?l.qz.slice(4,5):l.id==='p2b'?l.qz.slice(0,2):l.qz;
const RQN={p1:8,p2:7,p2b:8},qzN=l=>(RQN[l.id]||0)+qzText(l).length;
function lessonQuiz(){const {l,sid}=R;const real=realQuiz(l.id),its=[...real,...qzText(l).map(q=>qzItem(l,q))];
 quizStart(its,{title:'Bài tập nhỏ: '+l.t,onEnd(r){const need=Math.ceil(its.length*.8);if(r.ok>=need){if(sid)finishStep(sid);const nx=nextStep();app.innerHTML=`<div class="ses"><h1>Qua bài!</h1><div class="score"><span>Bạn đúng</span><b>${r.ok}/${its.length}</b></div><div class="row">${nx?`<a class="btn p big" href="#/step/${nx.id}">Học tiếp: ${esc(nx.name)}</a>`:''}<a class="btn" href="#/">Về trang chính</a></div></div>`}
  else app.innerHTML=`<div class="ses"><h1>Gần được rồi</h1><p>Bạn đúng ${r.ok}/${its.length}. Cần đúng ${need} câu. Đọc lại bài một lần rồi làm lại nhé.</p><div class="row"><button class="btn p big" data-a="relesson" data-l="${l.id}" data-s="${sid||''}">Đọc lại bài</button></div></div>`}})}
/* ============ TỪ VỰNG ============ */
function mcVoc(i,rev){const v=VOCAB[i];const pool=VOCAB.filter((x,j)=>j!==i&&x[2]===v[2]&&x[3]!==v[3]&&x[1]!==v[1]);const ot=shuffle(pool.length>=3?pool:VOCAB.filter((x,j)=>j!==i&&x[3]!==v[3])).slice(0,2);
 const os=shuffle([v,...ot]);const listen=rev==='l'&&TTS&&voices.length;
 return{i,q:listen?'Nghe và chọn nghĩa':rev==='r'?v[3]:v[1],o:os.map(x=>rev==='r'?x[1]:x[3]),a:os.indexOf(v),say:rev==='r'?null:v[1],auto:rev!=='r',why:`<b style="display:inline">${esc(v[1])}</b> = ${esc(v[3])}. ${esc(v[4])} <span class="vi">(${esc(v[5])})</span>`}}
function startVoc(s,b,sid){const ws=vocBatch(s,b);focusMode(true);
 const chunks=[];for(let i=0;i<ws.length;i+=5)chunks.push(ws.slice(i,i+5));R={kind:'vc',chunks,c:0,j:0,title:VSET[s]+', phần '+(b+1),sid,n:ws.length};vcDraw()}
function vcDraw(){const w=R.chunks[R.c][R.j],v=VOCAB[w],k=R.c*5+R.j,it=vocInTest(v);KH=e=>{if(e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();vcNext()}};
 app.innerHTML=topBar(k/R.n*100,(k+1)+'/'+R.n)+`<div class="ses"><h2>${esc(R.title)}</h2><div class="fc"><button class="say" data-say="${esc(v[1])}" aria-label="Nghe từ">${ic('say')}</button><div class="wd">${esc(v[1])}</div><div class="dim sm">${POS[v[2]]||v[2]}</div><div class="mn">${esc(v[3])}</div><p><b class="b">${esc(v[4])}</b><br><span class="vi">${esc(v[5])}</span></p><button class="lnk" data-say="${esc(v[4])}">Nghe ví dụ</button></div>${it?`<div class="note"><p><b class="b">${it.loc}</b>${it.en?`<br>${esc(it.en)}<br><span class="vi">${esc(it.vi)}</span>`:''}</p></div>`:''}<p class="dim">Đọc to từ này 3 lần rồi bấm tiếp. Cứ 5 từ sẽ kiểm tra một lần.</p></div><div class="foot"><div class="in"><span></span><button class="btn p" data-a="vcn">Tiếp theo</button></div></div>`;say(v[1]);scrollTo(0,0)}
function vcNext(){const r=R;r.j++;if(r.j<r.chunks[r.c].length)return vcDraw();
 const run=its=>quizStart(its,{title:'Kiểm tra '+r.chunks[r.c].length+' từ vừa học',onPick(it,ok){r.bad=r.bad||{};if(!ok)r.bad[it.i]=1},onEnd(q){if(q.miss.length)return run(q.miss.map(m=>mcVoc(m.i)));
  r.c++;r.j=0;if(r.c<r.chunks.length){R=r;return vcDraw()}
  r.chunks.flat().forEach(i=>{const k=vk(i);if(!S.voc[k])S.voc[k]={b:r.bad&&r.bad[i]?0:1,due:dayNo()+1}});if(r.sid)finishStep(r.sid);save();KH=null;
  endScreen({head:'Học xong '+r.n+' từ!',extra:'<p>Mai các từ này sẽ quay lại để bạn ôn. Ôn đúng ngày thì nhớ rất lâu.</p>'})}});
 run(shuffle(r.chunks[r.c]).flatMap(i=>[mcVoc(i)]))}
function reviewVoc(){const d=shuffle(dueVoc()).slice(0,25);focusMode(true);if(!d.length){location.hash='#/vocab';return}
 const m=['','r','l'];const run=(its,again)=>quizStart(its,{title:again?'Làm lại từ vừa quên':'Ôn từ vựng',onPick(it,ok){if(!again){markVoc(it.i,ok);save()}},onEnd(q){if(q.miss.length)return run(q.miss.map(x=>mcVoc(x.i)),true);endScreen({head:'Ôn từ xong!',extra:`<p>Đã ôn ${d.length} từ. ${dueVoc().length?`Còn ${dueVoc().length} từ tới hạn.`:'Hôm nay hết từ cần ôn.'}</p>`})}});run(d.map(i=>mcVoc(i,m[Math.random()*3|0])))}
function startSyn(sid){focusMode(true);const its=shuffle(SYN).map(s=>{const o=shuffle([s,...shuffle(SYN.filter(x=>x!==s)).slice(0,2)]);return{s,q:s[0],say:s[0],hq:`<b>${esc(s[0])}</b> cùng nghĩa với từ nào?`,o:o.map(x=>x[1]),a:o.indexOf(s),why:`${esc(s[0])} = ${esc(s[1])} = ${esc(s[2])}`}});
 const run=(x)=>quizStart(x,{title:'Cặp từ cùng nghĩa',onEnd(q){if(q.miss.length)return run(q.miss);if(sid)finishStep(sid);endScreen({head:'Thuộc '+SYN.length+' cặp từ!',extra:'<p>Đáp án đúng trong Part 3, 4, 7 thường là từ cùng nghĩa với từ trong bài.</p>'})}});run(its)}
/* ============ ÔN BÀI CŨ ============ */
/* Mỗi bài tới hạn hỏi 3 câu. Đúng từ 2 câu thì hẹn xa hơn, chưa đủ thì mai hỏi lại. */
function reviewLes(all){const ls=all?LESSONS.map(l=>l.id).filter(x=>x!=='start'&&x!=='p1'&&S.done['L-'+x]):dueLes();if(!ls.length){location.hash='#/';return}
 focusMode(true);const its=ls.flatMap(x=>{const l=LI[x],a=realQuiz(x);return shuffle(a.length?a:l.qz.map(q=>qzItem(l,q))).slice(0,all?2:3).map(i=>({...i,les:x}))}),sc={};
 quizStart(its,{title:all?'Ôn nhanh mọi bài đã học':'Ôn bài cũ',onPick(it,ok){const s=sc[it.les]=sc[it.les]||[0,0];s[0]+=ok?1:0;s[1]++},onEnd(){const weak=ls.filter(x=>sc[x][0]/sc[x][1]<.6);if(!all)ls.forEach(x=>markLes(x,!weak.includes(x)));save();
  endScreen({head:'Ôn bài xong!',extra:weak.length?`<p>Mấy bài này còn yếu. Đọc lại 2 phút${all?'':', mai trang hỏi lại'}:</p><div class="list">${weak.map(x=>`<a class="it" href="#/lesson/${x}"><span class="g"><b class="b">${esc(LI[x].t)}</b><br><span class="dim sm">Đúng ${sc[x][0]}/${sc[x][1]}</span></span>${ic('go')}</a>`).join('')}</div>`:'<p>Bài nào cũng còn nhớ. Tốt lắm!</p>'})}})}
/* ============ NGHE VÀ ĐIỀN TỪ ============ */
/* Mỗi dòng bỏ trống một từ quan trọng. Riêng câu hỏi Part 2 bỏ trống thêm từ đầu tiên. */
const WX=new Set('that this there they them their with from have has been were was will would could should does your some into about than then what when where which'.split(' '));
function gapOf(line,first){const w=[...line.matchAll(/[A-Za-z][A-Za-z'’]*/g)].map((m,i)=>({w:m[0],at:m.index,i})),g=[];if(first)g.push(w[0]);
 const c=w.filter(x=>x.i>0&&x.w.length>3&&!/^[A-Z]/.test(x.w)&&!WX.has(x.w.toLowerCase())),sc=x=>(/ing$/.test(x.w)&&x.w!=='being'?8:0)+(look(x.w)>=0?4:0)+Math.min(x.w.length,8)/4;
 if(c.length)g.push(c.sort((a,b)=>sc(b)-sc(a))[0]);else if(!first)g.push(w[w.length-1]);return g.sort((a,b)=>a.at-b.at)}
function startDict(st){focusMode(true);R={kind:'dt',st,i:0,ok:0,n:0};preAll(unitPics(st.units));dtLoad()}
function dtLoad(){const u=R.st.units[R.i],q=qOf(u.t,u.ns[0]),ls=q.p===1?q.o.map((o,i)=>[AB[i],o,q.vo[i],0]):[['Hỏi',q.q,q.vq,1],...q.o.map((o,i)=>[AB[i],o,q.vo[i],0])];
 R.q1=q;R.ls=ls;R.gs=[];ls.forEach((l,k)=>gapOf(l[1],l[3]).forEach(g=>R.gs.push({...g,k,v:null})));R.bk=shuffle(R.gs.map((g,i)=>i));R.dn=false;stopAu();R.u=u;R.seg=[q.s,q.e];dtDraw();scrollTo(0,0);if(q.p===1)playPic(q.img,u.t,...R.seg);else playSeg(u.t,...R.seg)}
const low=x=>x.toLowerCase();
function dtBody(){const cur=R.gs.findIndex(g=>g.v===null),D=R.dn;
 return `<div class="dt">${R.ls.map((l,k)=>{let h='',p=0;R.gs.forEach((g,i)=>{if(g.k!==k)return;h+=esc(l[1].slice(p,g.at));const t=g.v===null?'':R.gs[g.v].w,ok=low(t)===low(g.w);h+=D?`<mark class="${ok?'':'no'}">${esc(g.w)}</mark>`:`<button class="gap ${i===cur?'cur':''}" data-a="dg" data-i="${i}" ${g.v===null?'tabindex="-1"':''} aria-label="Chỗ trống ${i+1}${t?', đang là '+esc(t):''}">${esc(low(t))||'&nbsp;'}</button>`;p=g.at+g.w.length});h+=esc(l[1].slice(p));return `<div><span class="sp0">${l[0]}</span><span>${h}${D?`<br><span class="vi">${esc(l[2])}</span>`:''}</span></div>`}).join('')}</div>`+
 (D?`<p class="note"><b class="b">Đúng ${R.r1}/${R.gs.length} từ.</b> Bấm Nghe lại một lần nữa, mắt nhìn chữ, miệng đọc theo.</p>`:'')}
function dtFoot(){return R.dn?`<span></span><button class="btn p" data-a="dn">${R.i+1<R.st.units.length?'Câu tiếp theo':'Xong'}</button>`:`<div class="bk">${R.bk.map(i=>`<button class="btn" data-a="dw" data-i="${i}" ${R.gs.some(g=>g.v===i)?'disabled':''}>${esc(low(R.gs[i].w))}</button>`).join('')}</div><button class="btn p" data-a="dc" ${R.gs.every(g=>g.v!==null)?'':'disabled'}>${R.gs.every(g=>g.v!==null)?'Xem đúng sai':'Điền đủ các chỗ trống'}</button>`}
function dtDraw(){const q=R.q1;KH=e=>{if(e.key===' '&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();pp()}};
 app.innerHTML=topBar(R.i/R.st.units.length*100,(R.i+1)+'/'+R.st.units.length)+`<div class="ses"><h2>${esc(R.st.name)}. Câu ${q.n} Test ${R.st.t}</h2>${R.i?'':'<p class="note">Nghe, rồi chạm vào từ ở cuối màn hình để điền từ trên xuống. Điền nhầm thì chạm vào chỗ đó để bỏ ra.</p>'}${q.p===1?`<div class="pic ph qp sm2"><img src="${IM(q.img)}" alt="Hình câu ${q.n}"></div>`:''}${player()}<div id="dt">${dtBody()}</div></div><div class="foot"><div class="in">${dtFoot()}</div></div>`}
function dtRe(){$('#dt').innerHTML=dtBody();$('.foot .in').innerHTML=dtFoot()}
function dtAct(a,b){const i=+b.dataset.i;
 if(a==='dw'){const g=R.gs.find(g=>g.v===null);if(!g||R.dn)return;g.v=i;dtRe()}
 else if(a==='dg'){R.gs[i].v=null;dtRe()}
 else if(a==='dc'){R.r1=R.gs.filter(g=>low(R.gs[g.v].w)===low(g.w)).length;R.ok+=R.r1;R.n+=R.gs.length;R.dn=true;dtRe();$('[data-a=dn]').focus({preventScroll:true})}
 else if(a==='dn'){R.i++;if(R.i<R.st.units.length)return dtLoad();const o=R;stopAu();finishStep(o.st.id);R=null;endScreen({head:'Nghe ra '+o.ok+' trên '+o.n+' từ!',extra:'<p>Từ nào hay nghe nhầm thì đọc to từ đó 3 lần. Tự đọc được thì sẽ nghe ra được.</p>'})}}
/* ============ NGHE VÀ ĐỌC THEO ============ */
function startShadow(st){focusMode(true);R={kind:'sh',st,i:0,vi:true};shDraw()}
function shDraw(){const{st,i}=R,g=st.gs[i];stopAu();R.seg=g.d;R.u={t:st.t};R.n=R.n||{};
 app.innerHTML=topBar(i/st.gs.length*100,(i+1)+'/'+st.gs.length)+`<div class="ses"><h2>${esc(g.title)}</h2><p class="note">Lần 1: nghe và nhìn chữ. Lần 2: nghe và đọc to theo. Vấp cũng cứ đọc.</p>${player()}<div class="note">${transcript(g,R.vi)}</div></div><div class="foot"><div class="in"><button class="lnk" data-a="shvi">${R.vi?'Ẩn':'Hiện'} tiếng Việt</button><button class="btn p" data-a="shn" ${(R.n[i]||0)>=2?'':'disabled'}>${(R.n[i]||0)>=2?'Đoạn tiếp theo':`Nghe đủ 2 lần (${R.n[i]||0}/2)`}</button></div></div>`;KH=e=>{if(e.key===' '){e.preventDefault();pp()}};scrollTo(0,0)}
function shHeard(){const i=R.i;R.n[i]=(R.n[i]||0)+1;const b=$('[data-a=shn]');if(b){b.disabled=R.n[i]<2;b.textContent=R.n[i]>=2?'Đoạn tiếp theo':`Nghe đủ 2 lần (${R.n[i]}/2)`}}
function pp(){if(!R||!R.seg)return;if(!AU.paused){AU.pause();return}if(R.tm)clearTimeout(R.tm);const cb=R.kind==='sh'?shHeard:R.kind==='ls'?lsHeard:null;if(auSeg&&auSeg[0]===R.seg[0]&&auT===R.u.t&&AU.currentTime>auSeg[0]+.1&&AU.currentTime<auSeg[1]-.1){auCb=cb;AU.play()}else playSeg(R.u.t,...R.seg,cb)}
/* ============ NGHE LẠI, TỰ CHẠY ============ */
/* Mọi câu nghe đã làm. Câu ít nghe lại nhất và câu từng sai lên trước. */
function lsUnits(){const L=S.ls||{},r=[];for(const t of [1,2,3])for(const u of UNITS[t]){if(u.p>4)continue;const k=id(t,u.ns[0]);if(S.first[k])r.push({u,k,n:L[k]||0,w:u.ns.some(n=>S.wrong[id(t,n)]||!(S.first[id(t,n)]||{}).r)?0:1})}
 return r.sort((a,b)=>a.n-b.n||a.w-b.w)}
function startListen(){const q=lsUnits();focusMode(true);if(!q.length)return endScreen({head:'Chưa có bài nào để nghe lại',extra:'<p>Làm xong phần Nhìn hình là có ngay.</p>'});
 R={kind:'ls',q,i:0,lap:0,c:0};if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(R&&R.kind==='ls')WL=w;else w.release()}).catch(()=>{});lsPlay()}
function lsPlay(){const x=R.q[R.i],u=x.u,p=u.p,d=qOf(u.t,u.ns[0]);clearTimeout(R.tm);R.u=u;R.seg=p<3?[d.s,d.e]:u.g.d;lsDraw();if(p===1&&!R.lap)playPic(d.img,u.t,...R.seg,lsHeard);else playSeg(u.t,...R.seg,lsHeard)}
function lsHeard(){if(!R||R.kind!=='ls')return;const o=R,x=R.q[R.i];
 if(R.lap){S.ls=S.ls||{};S.ls[x.k]=(S.ls[x.k]||0)+1;R.c++;save()}
 R.tm=setTimeout(()=>{if(R===o)lsGo()},1300)}
function lsGo(skip){if(R.lap||skip){R.lap=0;R.i++;if(R.i>=R.q.length){R.q=lsUnits();R.i=0}}else R.lap=1;lsPlay()}
function lsDraw(){const{u}=R.q[R.i],p=u.p,d=qOf(u.t,u.ns[0]),on=R.lap,m=minToday(),g=S.set.goal;
 const tx=p<3?`<div class="dt">${[...(p===2?[['Hỏi',d.q,d.vq,0]]:[]),...d.o.map((o,i)=>['ABCD'[i],o,d.vo[i],i===d.a])].map(l=>`<div><span class="sp0">${l[0]}</span><span>${l[3]?`<mark>${esc(l[1])}</mark>`:esc(l[1])}<br><span class="vi">${esc(l[2])}</span></span></div>`).join('')}</div>`:`<div class="note">${transcript(u.g,true)}</div>`;
 app.innerHTML=topBar(Math.min(100,m/g*100),`${m}/${g} phút`)+`<div class="ses"><h2>Nghe lại. ${p<3?`Part ${p}, câu ${d.n}`:`Part ${p}, câu ${u.ns[0]} đến ${u.ns[u.ns.length-1]}`}, Test ${u.t}</h2><p class="note">${on?`<b class="b">Lần 2: nhìn chữ, đọc theo.</b>${p<3?' Đáp án đúng tô vàng.':''} Hết bài trang tự qua bài sau.`:'<b class="b">Lần 1: chỉ nghe, đoán ý.</b> Lát nữa chữ mới hiện.'}</p>${p===1?`<div class="pic ph qp sm2"><img src="${IM(d.img)}" alt="Hình câu ${d.n}"></div>`:''}${player()}<div id="ls">${on?tx:''}</div></div><div class="foot"><div class="in">${on?'<span></span>':'<button class="lnk" data-a="lsv">Hiện chữ luôn</button>'}<button class="btn p" data-a="lsn">Bài khác</button></div></div>`;
 KH=e=>{if(e.key===' '&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();pp()}};scrollTo(0,0)}
/* ============ NÚT BẤM CHUNG ============ */
app.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;
 if(a==='mch'){if(R&&R.items&&!R.done){$('#mw').innerHTML=`<p class="note">${R.items[R.i].help}</p>`;b.style.visibility='hidden'}return}
 if(a==='pick'){if(!R||R.done)return;R.pick[+b.dataset.n]=+b.dataset.i;const p=R.u.p;if(R.u.ns.length===1&&(p<3||p===5))check();else{const y=scrollY,pi=$('.pic'),py=pi?pi.scrollTop:0;const wrap=b.parentNode;$$('.op',wrap).forEach(x=>{const s=x===b;x.classList.toggle('sel',s);x.setAttribute('aria-pressed',s)});const all=R.u.ns.every(n=>R.pick[n]!=null),c=$('[data-a=check]');if(c&&all){c.disabled=false;c.textContent='Chấm bài'}}}
 else if(a==='check')check();
 else if(a==='next')nextU();
 else if(a==='redo')loadU();
 else if(a==='help'){R.help=true;const pk=R.pick;drawQ();R.pick=pk}
 else if(a==='pp')pp();
 else if(a==='re'){if(R&&R.seg){clearTimeout(R.tm);playSeg(R.u.t,...R.seg,R.kind==='sh'?shHeard:R.kind==='ls'?lsHeard:null)}}
 else if(a==='rate'){S.set.rate=+b.dataset.r;AU.playbackRate=S.set.rate;save();$$('[data-a=rate]').forEach(x=>{const o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)})}
 else if(a==='quiz')lessonQuiz();
 else if(a==='relesson')openLesson(b.dataset.l,b.dataset.s||null);
 else if(a==='mc')mcPick(+b.dataset.i);
 else if(a==='mcn')mcNext();
 else if(a==='vcn')vcNext();
 else if(a==='dw'||a==='dg'||a==='dc'||a==='dn'){if(R&&R.kind==='dt')dtAct(a,b)}
 else if(a==='shvi'){R.vi=!R.vi;const pl=!AU.paused,n=R.n;const t=$('.tr');t.outerHTML=transcript(R.st.gs[R.i],R.vi);b.textContent=(R.vi?'Ẩn':'Hiện')+' tiếng Việt'}
 else if(a==='lsn')lsGo(true);
 else if(a==='lsv'){R.lap=1;lsDraw()}
 else if(a==='shn'){R.i++;if(R.i<R.st.gs.length)shDraw();else{stopAu();finishStep(R.st.id);R=null;endScreen({head:'Tai bạn vừa khỏe hơn!',extra:'<p>Đọc theo là cách nhanh nhất để nghe ra từ.</p>'})}}
 else if(a==='quit'){stopAu();if(R&&R.mode==='see'){R=null;return route()}if(R&&R.kind!=='lz'&&R.kind!=='ls'&&!await ask('<h2>Dừng ở đây?</h2><p>Câu đã làm đúng vẫn được lưu.</p>','Dừng','Học tiếp'))return;R=null;const h=location.hash;location.hash='#/';if(h==='#/'||h==='')route()}
 else if(typeof pageAct==='function')pageAct(a,b)});
app.addEventListener('input',e=>{if(e.target.id==='pr'&&R&&R.seg){if(!auSeg||auSeg[0]!==R.seg[0]){auLoad(R.u.t);auSeg=R.seg.slice()}AU.currentTime=auSeg[0]+(auSeg[1]-auSeg[0])*e.target.value/1000}});
app.addEventListener('change',e=>{if(e.target.id==='pr')e.target.blur()});
function qKeys(e){if(!R)return;const k=e.key.toLowerCase();
 if(R.items){const i='abc'.indexOf(k);const j=i>=0?i:'123'.indexOf(k);if(j>=0&&k.length===1&&!R.done)mcPick(j);else if(k==='enter'&&R.done&&document.activeElement.dataset.a!=='mcn'){e.preventDefault();mcNext()}return}
 if(!R.u||!R.q)return;if(k===' '&&R.seg&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();pp();return}
 if(k==='enter'&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();if(R.done)nextU();else{const c=$('[data-a=check]');c&&!c.disabled&&check()}return}
 const i=k.length===1?('abcd'.indexOf(k)>=0?'abcd'.indexOf(k):'1234'.indexOf(k)):-1;if(i>=0&&!R.done){const n=R.u.ns.find(n=>R.pick[n]==null)||R.u.ns[R.u.ns.length-1];const b=$(`[data-a=pick][data-n="${n}"][data-i="${i}"]`);b&&b.click()}}
document.addEventListener('keydown',e=>{if(KH||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName)||$('#dlg').open)return;qKeys(e)});
