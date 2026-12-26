'use strict';
let X=null,xT=null;
const isFirst=t=>!S.exams.some(e=>e.t===t)&&Object.keys(S.first).filter(k=>k.startsWith(t+'-')).length<20;
async function openExam(t){
 if(S.run&&S.run.t===t){if(await ask('<h2>Bài thi đang dở</h2><p>Bạn muốn thi tiếp hay thi lại từ đầu?</p>','Thi tiếp','Thi lại từ đầu'))return runExam();S.run=null;save()}
 focusMode(true);KH=()=>{};R=null;
 app.innerHTML=`<div class="top"><button class="x" data-a="xback" aria-label="Thoát">${ic('x')}</button><span class="b">Test ${t}</span></div><div class="ses"><h1>Thi thử Test ${t}, y như thật</h1>
 <div class="list"><div class="it"><span class="bub">1</span><span class="g"><b class="b">Phần Nghe, 45 phút</b><br>Máy chạy liền một mạch, không nghe lại.</span></div><div class="it"><span class="bub">2</span><span class="g"><b class="b">Phần Đọc, 75 phút</b><br>Đồng hồ đếm ngược. Hết giờ tự nộp.</span></div><div class="it"><span class="bub">3</span><span class="g"><b class="b">Không biết thì chọn đại</b><br>Sai không bị trừ điểm. Đừng bỏ trống câu nào.</span></div></div>
 ${isFirst(t)?'<p class="note">Đây là lần đầu bạn gặp đề này, nên điểm sẽ sát với trình độ thật nhất. Hãy đeo tai nghe, tắt điện thoại, làm liền một mạch.</p>':'<p class="note">Bạn đã học đề này rồi, nên điểm sẽ cao hơn trình độ thật. Lần này để tập tốc độ và kiểm tra trí nhớ.</p>'}
 <div class="row"><button class="btn" data-a="xtest" data-t="${t}">${ic('say')}Nghe thử loa</button><button class="btn p big" data-a="xgo" data-t="${t}">Bắt đầu thi</button></div></div>`;scrollTo(0,0);preAll(unitPics(UNITS[t]))}
async function xStart(t){const g=$('[data-a=xgo]');if(g){if(g.disabled)return;g.disabled=true;g.textContent='Đang tải hình...'}await Promise.race([Promise.all(unitPics(UNITS[t].filter(u=>u.p<5)).map(pre)),wait(2e4)]);if(g&&!g.isConnected)return;
 S.run={t,ph:'lc',ans:{},at:0,left:4500,first:isFirst(t)};save();runExam()}
function runExam(){const r=S.run,T=TESTS[r.t];focusMode(true);R=null;KH=xKeys;
 X={t:r.t,pg:[],i:0,follow:true};
 const us=UNITS[r.t];us.filter(u=>u.p<5).forEach(u=>X.pg.push({ph:'lc',us:[u],s:u.g?u.g.d[0]:qOf(u.t,u.ns[0]).s}));
 const p5=us.filter(u=>u.p===5);for(let i=0;i<30;i+=10)X.pg.push({ph:'rc',us:p5.slice(i,i+10)});us.filter(u=>u.p>5).forEach(u=>X.pg.push({ph:'rc',us:[u]}));
 clearInterval(xT);preAll(unitPics(us));
 if(r.ph==='lc'){auLoad(r.t);auSeg=null;const go=()=>{if(!X||!S.run||S.run.ph!=='lc')return;AU.playbackRate=1;AU.currentTime=r.at;AU.play().catch(()=>toast('Bấm nút phát để nghe'))};AU.readyState>=1?go():AU.addEventListener('loadedmetadata',go,{once:true});xSync()}
 else{stopAu();X.i=X.pg.findIndex(p=>p.ph==='rc');xDraw()}
 let c=0,last=Date.now();xT=setInterval(()=>{const now=Date.now(),dt=(now-last)/1000;last=now;if(!S.run||!X){clearInterval(xT);return}
  if(r.ph==='lc'){if(auT===r.t&&AU.readyState>=1&&!AU.seeking&&(AU.currentTime>0))r.at=AU.currentTime;if(r.at>T.audioEnd+4||AU.ended)return xToRc();xSync();const k=$('#ck');if(k)k.textContent=mmss(T.audioEnd-r.at)}
  else{r.left-=dt;const k=$('#ck');if(k)k.textContent=mmss(r.left);if(r.left<=0)return xSubmit(true)}
  if(++c%10===0)save()},500)}
function xSync(){let i=0;X.pg.forEach((p,j)=>{if(p.ph==='lc'&&S.run.at>=p.s-.3)i=j});if(!X.follow&&X.pg[X.i]){if(i===X.i){X.follow=true;const b=$('[data-a=xf]');b&&b.parentNode.remove()}return}if(i!==X.i||!X.drawn){X.i=i;X.drawn=true;xDraw()}}
function xToRc(){S.run.ph='rc';save();stopAu();X.follow=false;X.i=X.pg.findIndex(p=>p.ph==='rc');xDraw();toast('Hết phần Nghe. Bắt đầu phần Đọc, 75 phút.')}
function xDraw(){const r=S.run,pg=X.pg[X.i],lc=r.ph==='lc',u0=pg.us[0],p=u0.p,ns=pg.us.flatMap(u=>u.ns),g=u0.g;
 const pages=X.pg.map((q,i)=>i).filter(i=>X.pg[i].ph===r.ph),pos=pages.indexOf(X.i);
 let pic='';if(p===1)pic=`<div class="pic ph"><img src="${IM(`t${r.t}p1-${ns[0]}`)}" alt="Hình câu ${ns[0]}"></div>`;if(g&&g.img)pic=`<div class="pic ${p<5?'gr':''}">${g.img.map(i=>`<img src="${IM(i)}" alt="Bài đọc">`).join('')}</div>`;
 const qh=n=>{const d=qOf(r.t,n),s=p<3;return `<div class="q" id="q${n}"><p class="h"><span class="no">${n}.</span>${s?(p===1?'Chọn câu tả đúng hình.':'Chọn câu trả lời hợp nhất.'):esc(d.q)}</p><div class="${s?'big3':'list'}">${d.o.map((o,i)=>`<button class="op ${r.ans[n]===i?'sel':''}" data-a="xp" data-n="${n}" data-i="${i}" aria-pressed="${r.ans[n]===i}"><span class="bub">${AB[i]}</span>${s?'':`<span>${esc(o)}</span>`}</button>`).join('')}</div></div>`};
 app.innerHTML=`<div class="top"><button class="x" data-a="xquit" aria-label="Tạm dừng và thoát">${ic('x')}</button><span class="b">${lc?'Nghe':'Đọc'}: ${PN[p]}</span><span style="margin-left:auto" class="clock" id="ck" aria-label="Thời gian còn lại">${mmss(lc?TESTS[r.t].audioEnd-r.at:r.left)}</span></div>
 <div class="ses ${p>5?'two':''}">${lc&&!X.follow?'<div><button class="btn y" data-a="xf">Quay về câu máy đang đọc</button></div>':''}<div class="sp2">${pic&&p>5?`<div class="lft">${pic}</div>`:pic}<div class="qs">${ns.map(qh).join('')}</div></div>
 <details><summary>Bảng câu trả lời (${Object.keys(r.ans).length}/200)</summary><div class="pal">${X.pg.flatMap((q,i)=>q.ph===r.ph?q.us.flatMap(u=>u.ns).map(n=>`<button data-a="xj" data-i="${i}" data-n="${n}" class="${r.ans[n]!=null?'f':''} ${i===X.i?'c':''}">${n}</button>`):[]).join('')}</div></details></div>
 <div class="foot"><div class="in"><button class="btn" data-a="xm" data-d="-1" ${pos<=0?'disabled':''}>Trước</button>${pos<pages.length-1?`<button class="btn ${lc?'':'p'}" data-a="xm" data-d="1">Tiếp</button>`:lc?'<span class="dim sm">Chờ máy đọc hết phần Nghe</span>':''}${lc?'':`<button class="btn ${pos===pages.length-1?'p':''}" data-a="xs">Nộp bài</button>`}</div></div>`;scrollTo(0,0)}
function xKeys(e){if(!X||!S.run)return;const k=e.key.toLowerCase(),i=k.length===1?'abcd'.indexOf(k):-1;if(i>=0){const ns=X.pg[X.i].us.flatMap(u=>u.ns),n=ns.find(n=>S.run.ans[n]==null)||ns[ns.length-1];const b=$(`[data-a=xp][data-n="${n}"][data-i="${i}"]`);b&&b.click()}}
function xClose(){clearInterval(xT);X=null;stopAu()}
async function xSubmit(auto){const r=S.run;if(!auto){const bl=200-Object.keys(r.ans).length;if(!await ask(bl?`<h2>Còn ${bl} câu trống</h2><p>Sai không bị trừ điểm. Hãy quay lại chọn đại, đừng bỏ trống.</p>`:'<h2>Nộp bài?</h2><p>Nộp rồi không sửa được nữa.</p>','Nộp bài','Quay lại'))return}
 xClose();const pp={};let l=0,rr=0;const now=Date.now();
 for(let n=1;n<=200;n++){const d=qOf(r.t,n),ok=r.ans[n]===d.a,k=id(r.t,n);pp[d.p]=(pp[d.p]||0)+(ok?1:0);ok&&(n<101?l++:rr++);if(!S.first[k])S.first[k]={r:ok?1:0,d:now};if(!ok)addWrong(k,true)}
 const s=scoreOf(l,rr);S.exams.push({t:r.t,at:now,first:!!r.first,ans:Array.from({length:200},(_,i)=>r.ans[i+1]==null?'-':AB[r.ans[i+1]]).join(''),l,r:rr,pp,...s});
 S.run=null;finishStep('E-'+r.t);if(r.t===3)delete S.done['C-3'];save();location.hash='#/result/'+(S.exams.length-1)}
function partBars(get){return [1,2,3,4,5,6,7].map(p=>{const[v,n]=get(p),pc=n?v/n*100:0,g=TGT().p[p]/PCNT[p]*100;return `<div class="pt ${n&&pc>=g?'ok':''}"><span>${PN[p]}</span><div class="bar"><i style="width:${pc}%"></i><u style="left:${g}%"></u></div><span class="b">${n?v+'/'+n:'chưa có'}</span></div>`}).join('')}
function pgResult(i){const e=S.exams[i];if(!e){location.hash='#/exam';return}focusMode(false);const ok=e.total>=TG(),g=TG()-e.total;
 const wt={};for(let n=101;n<=146;n++){const d=qOf(e.t,n);if(e.ans[n-1]!==AB[d.a])wt[d.tag]=(wt[d.tag]||0)+1}const w=Object.entries(wt).sort((a,b)=>b[1]-a[1]).slice(0,4);
 app.innerHTML=`<div class="wrap"><h1>Kết quả Test ${e.t}</h1><div class="score"><span>Điểm ước lượng</span><b>${e.total}</b><span>Nghe ${e.lc} (đúng ${e.l}/100), Đọc ${e.rc} (đúng ${e.r}/100)</span><div class="scale"><i style="width:${(e.total-10)/9.8}%"></i><u style="left:${(TG()-10)/9.8}%"></u><em style="left:${(TG()-10)/9.8}%">mục tiêu ${TG()}</em></div></div>
 <p class="note">${ok?(e.first?`Bạn đã chạm mốc ${TG()} ở đề mới gặp lần đầu. Rất tốt!`:'Đạt mốc '+TG()+', nhưng đề này bạn đã học trước nên điểm cao hơn thực tế.'):`Còn thiếu khoảng ${g} điểm, tức là cần đúng thêm khoảng ${Math.ceil(g/6)} câu nữa.`} Đây là điểm tính gần đúng. Điểm thi thật có thể lệch khoảng 50 điểm.</p>
 <section><h2>Từng phần so với mức cần có</h2><p class="dim sm" style="margin:.3rem 0 .6rem">Vạch đứng là số câu cần đúng để được ${TG()}.</p>${partBars(p=>[e.pp[p]||0,PCNT[p]])}</section>
 ${w.length?`<section><h2>Ngữ pháp cần xem lại</h2><div class="list" style="margin-top:.7rem">${w.filter(x=>TAG[x[0]]).map(([t,n])=>`<a class="it" href="#/lesson/${T2L[t]||'word'}"><span class="g"><b class="b">${TAG[t]}</b><br><span class="dim">Sai ${n} câu. Xem lại bài</span></span></a>`).join('')}</div></section>`:''}
 <div class="row"><a class="btn p big" href="#/step/${e.t===3?'C-3':(nextStep()||{id:'GATE'}).id}">${e.t===3?'Sửa câu sai':'Học tiếp'}</a><a class="btn" href="#/">Về trang chính</a></div>
 <section><h2>Xem từng câu</h2><p class="dim sm" style="margin:.3rem 0 .6rem">Xanh là đúng, đỏ là sai hoặc trống. Bấm vào số để xem giải thích.</p><div class="pal">${e.ans.split('').map((a,j)=>`<button data-a="see" data-t="${e.t}" data-n="${j+1}" class="${a===AB[qOf(e.t,j+1).a]?'r':'w'}">${j+1}</button>`).join('')}</div></section></div>`;scrollTo(0,0)}
