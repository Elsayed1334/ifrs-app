(function(){
const KEY='itqan-ifrs-v1',STDS=window.STD||[];(window.DEEP||[]).forEach(d=>{const s=STDS.find(x=>x.id===d.id);if(!s)return;s.les=(s.les||[]).concat(d.les||[]);if(d.rep)s.rep=d.rep;s.ex=s.ex.concat(d.ex||[]);s.q=s.q.concat(d.q||[])});
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
S=Object.assign({lang:'ar',pts:0,streak:0,best:0,days:0,dlast:'',ddone:'',st:{},q:{},lq:{},sound:true},S||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}try{push()}catch(e){}};

// ---- account + sync (Firebase REST) ----
const FB={k:'AIzaSyCWFxI-jWaO6XjdHCC8AAb780wjeWThg8U',p:'itqan-ifrs'},AK='itqan-auth';
let A=null;try{A=JSON.parse(localStorage.getItem(AK)||'null')}catch(e){}
const asave=()=>{try{if(A)localStorage.setItem(AK,JSON.stringify(A));else localStorage.removeItem(AK)}catch(e){}};
const MSG={EMAIL_EXISTS:['الإيميل مسجل قبل كده، سجّل دخول','Email already registered, sign in'],INVALID_LOGIN_CREDENTIALS:['الإيميل أو كلمة السر غلط','Wrong email or password'],WEAK_PASSWORD:['كلمة السر ضعيفة (6 حروف على الأقل)','Weak password (min 6 characters)'],INVALID_EMAIL:['الإيميل غير صحيح','Invalid email'],TOO_MANY_ATTEMPTS_TRY_LATER:['محاولات كتير، جرب بعد شوية','Too many attempts, try later'],MISSING_PASSWORD:['اكتب كلمة السر','Enter a password']};
const emsg=m=>{const k=String(m||'').split(' ')[0],v=MSG[k];return v?pick(v[0],v[1]):(pick('حصل خطأ، جرب تاني','Something went wrong, try again')+' ('+k+')')};
async function idt(path,body){const r=await fetch('https://identitytoolkit.googleapis.com/v1/'+path+'?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||'ERR');return j}
function setAuth(j){A=Object.assign(A||{},{email:j.email||(A&&A.email),uid:j.localId||(A&&A.uid),idToken:j.idToken,refreshToken:j.refreshToken,exp:Date.now()+(+j.expiresIn||3600)*1000-60000,ver:A&&A.ver});asave()}
async function tok(){if(!A)return null;if(Date.now()<A.exp)return A.idToken;const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(A.refreshToken)});const j=await r.json();if(!r.ok)throw new Error('REFRESH');A.idToken=j.id_token;A.refreshToken=j.refresh_token;A.exp=Date.now()+(+j.expires_in||3600)*1000-60000;asave();return A.idToken}
async function checkVer(){const t=await tok();const j=await idt('accounts:lookup',{idToken:t});const u=j.users&&j.users[0];A.ver=!!(u&&u.emailVerified);asave();return A.ver}
const DOC=()=>'https://firestore.googleapis.com/v1/projects/'+FB.p+'/databases/(default)/documents/users/'+A.uid;
function mergeS(r){if(!r)return;S.pts=Math.max(S.pts||0,r.pts||0);S.best=Math.max(S.best||0,r.best||0);S.days=Math.max(S.days||0,r.days||0);S.streak=Math.max(S.streak||0,r.streak||0);['q','st'].forEach(k=>{const a=S[k]=S[k]||{},b=r[k]||{};Object.keys(b).forEach(id=>{const x=a[id];if(!x)a[id]=b[id];else if(typeof x==='object'&&typeof b[id]==='object'){Object.keys(b[id]).forEach(f=>{if(typeof b[id][f]==='number')x[f]=Math.max(x[f]||0,b[id][f]);else if(x[f]===undefined)x[f]=b[id][f]})}})})}
let ST='';async function pull(){if(!A||!A.ver)return;try{const t=await tok(),r=await fetch(DOC(),{headers:{Authorization:'Bearer '+t}});if(r.status===404)return;const j=await r.json();if(j.fields&&j.fields.data)mergeS(JSON.parse(j.fields.data.stringValue))}catch(e){}}
let pt=null;function push(){if(!A||!A.ver)return;clearTimeout(pt);pt=setTimeout(async()=>{try{const t=await tok();const r=await fetch(DOC(),{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:{data:{stringValue:JSON.stringify({pts:S.pts,best:S.best,days:S.days,streak:S.streak,q:S.q,st:S.st})},updated:{integerValue:String(Date.now())}}})});ST=r.ok?'ok':'err'}catch(e){ST='err'}},1500)}
async function sync(){await pull();save();push();}
function accView(msg,mode){VIEW=()=>accView();dir();const ar=S.lang==='ar';
 let b;
 if(A&&A.ver)b=`<div class="card"><p>${pick('مسجّل بـ','Signed in as')}: <b dir="ltr">${esc(A.email)}</b></p><p>${pick('تقدمك بيتزامن على أي جهاز بنفس الحساب.','Your progress syncs across devices with this account.')}</p><button class="btn gold" id="asy">🔄 ${pick('زامن دلوقتي','Sync now')}</button><button class="btn ghost" id="aout">${pick('تسجيل الخروج','Sign out')}</button><p id="am" style="opacity:.8">${msg||''}</p></div>`;
 else if(A)b=`<div class="card"><p>${pick('بعتنا لينك تفعيل على','We sent a verification link to')} <b dir="ltr">${esc(A.email)}</b>.<br>${pick('افتح الإيميل واضغط اللينك (شوف الـ Spam كمان) وارجع اضغط الزر.','Open the email, tap the link (check Spam too), then come back and tap the button.')}</p><button class="btn gold" id="ach">✅ ${pick('أنا فعّلت','I verified')}</button><button class="btn" id="are">✉️ ${pick('ابعت اللينك تاني','Resend link')}</button><button class="btn ghost" id="aout">${pick('إلغاء','Cancel')}</button><p id="am" style="opacity:.8">${msg||''}</p></div>`;
 else b=`<div class="card"><p>${pick('سجّل بإيميلك علشان تحفظ تقدمك وتفتحه من أي جهاز.','Register with your email to keep your progress on any device.')}</p><input id="ae" type="email" dir="ltr" placeholder="Email" autocomplete="email" style="width:100%;padding:12px;margin:6px 0;border-radius:10px;border:1px solid #ccc;font-size:16px"><input id="ap" type="password" dir="ltr" placeholder="${pick('كلمة السر (6+ حروف)','Password (6+ chars)')}" autocomplete="current-password" style="width:100%;padding:12px;margin:6px 0;border-radius:10px;border:1px solid #ccc;font-size:16px"><button class="btn gold" id="ars">📝 ${pick('إنشاء حساب','Register')}</button><button class="btn" id="ali">🔑 ${pick('تسجيل دخول','Sign in')}</button><button class="btn ghost sm" id="afp">${pick('نسيت كلمة السر؟','Forgot password?')}</button><p id="am" style="opacity:.8">${msg||''}</p></div>`;
 view(head(pick('الحساب','Account'),1)+`<main>${b}</main>`,home);
 const m=t=>{const e=$('#am');if(e)e.textContent=t},wrap=(id,fn)=>{const e=$(id);if(e)e.onclick=async()=>{e.disabled=true;try{await fn()}catch(x){m(emsg(x.message))}e.disabled=false}};
 const cred=()=>({email:$('#ae').value.trim(),password:$('#ap').value});
 wrap('#ars',async()=>{const c=cred();const j=await idt('accounts:signUp',Object.assign({returnSecureToken:true},c));A=null;setAuth(j);A.ver=false;asave();await idt('accounts:sendOobCode',{requestType:'VERIFY_EMAIL',idToken:j.idToken});accView()});
 wrap('#ali',async()=>{const c=cred();const j=await idt('accounts:signInWithPassword',Object.assign({returnSecureToken:true},c));A=null;setAuth(j);if(await checkVer()){await sync();accView(pick('تم تسجيل الدخول ✅','Signed in ✅'))}else{await idt('accounts:sendOobCode',{requestType:'VERIFY_EMAIL',idToken:A.idToken});accView()}});
 wrap('#afp',async()=>{const e=$('#ae').value.trim();await idt('accounts:sendOobCode',{requestType:'PASSWORD_RESET',email:e});m(pick('بعتنا لينك تغيير كلمة السر','Password reset link sent'))});
 wrap('#ach',async()=>{if(await checkVer()){await sync();accView(pick('تم التفعيل ✅','Verified ✅'))}else m(pick('لسه ما اتفعلش، اضغط اللينك في الإيميل','Not verified yet, tap the link in the email'))});
 wrap('#are',async()=>{await idt('accounts:sendOobCode',{requestType:'VERIFY_EMAIL',idToken:await tok()});m(pick('اتبعت تاني','Sent again'))});
 wrap('#asy',async()=>{await sync();m(pick('اتزامن ✅','Synced ✅'))});
 const o=$('#aout');if(o)o.onclick=()=>{A=null;asave();accView()}}
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
 ar:{app:'إتقان IFRS',sub:'Itqan IFRS',pts:'نقطة',strk:'أفضل سلسلة',done:'أسئلة صحيحة',lang:'English',std:'المعايير',daily:'التحدي اليومي (نقاط ×2)',mixed:'امتحان مختلط',timed:'امتحان بالوقت',weak:'نقاط الضعف',
 sum:'الملخص',ex:'الأمثلة',quiz:'اختبار',start:'ابدأ الاختبار',next:'التالي',finish:'إنهاء',score:'النتيجة',again:'إعادة',home:'الرئيسية',q:'سؤال',of:'من',why:'التفسير',correct:'إجابة صحيحة!',wrong:'إجابة خاطئة',
 qs:'سؤال',mastery:'الإتقان',noweak:'مفيش نقاط ضعف لسه. اختبر نفسك في كام معيار الأول.',breakdown:'النتيجة حسب المعيار',time:'الوقت',weakstd:'معيار ضعيف',left:'متبقي',tdone:'خلص الوقت',dailydone:'خلصت تحدي النهاردة. تعالى بكرة.',days:'يوم متتالي',
 warn:'المحتوى ملخصات وأمثلة وأسئلة من تأليفنا لأغراض المذاكرة، وليس نصاً رسمياً للمعايير. راجع نص IFRS الرسمي والمنهج المعتمد عند الامتحان.',cnt:'عدد المعايير',total:'إجمالي الأسئلة',reset:'مسح التقدم',confirm:'تأكيد؟ اضغط تاني',
 mixedN:'20 سؤال من كل المعايير',timedN:'20 سؤال في 20 دقيقة',weakN:'أسئلة غلطت فيها',dailyN:'10 أسئلة جديدة كل يوم',exsub:'شروحات بالأرقام وقيود اليومية'},
 en:{app:'Itqan IFRS',sub:'إتقان IFRS',pts:'pts',strk:'Best streak',done:'Correct answers',lang:'عربي',std:'Standards',daily:'Daily challenge (2x points)',mixed:'Mixed exam',timed:'Timed exam',weak:'Weak spots',
 sum:'Summary',ex:'Examples',quiz:'Quiz',start:'Start quiz',next:'Next',finish:'Finish',score:'Score',again:'Retry',home:'Home',q:'Question',of:'of',why:'Explanation',correct:'Correct!',wrong:'Wrong',
 qs:'questions',mastery:'Mastery',noweak:'No weak spots yet. Take a few standard quizzes first.',breakdown:'Result by standard',time:'Time',weakstd:'Weak standard',left:'left',tdone:'Time is up',dailydone:'Today\'s challenge is done. Come back tomorrow.',days:'day streak',
 warn:'Summaries, examples and questions are original study material, not the official standard text. Check the official IFRS text and your syllabus before the exam.',cnt:'Standards',total:'Total questions',reset:'Reset progress',confirm:'Sure? Tap again',
 mixedN:'20 questions across all standards',timedN:'20 questions in 20 minutes',weakN:'Questions you missed',dailyN:'10 fresh questions every day',exsub:'Worked numbers and journal entries'}};
const t=k=>T[S.lang][k],pick=(a,e)=>S.lang==='ar'?a:e;
function dir(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';document.title=t('app')+' | '+t('sub')}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function shuffle(a,r){r=r||Math.random;a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h}
const today=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let AC;function beep(seq){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let tt=AC.currentTime;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(.15,tt+.02);g.gain.exponentialRampToValueAtTime(.0001,tt+d);o.connect(g);g.connect(AC.destination);o.start(tt);o.stop(tt+d+.02);tt+=d*.85})}catch(e){}}
function confetti(n){const fx=$('#fx');for(let i=0;i<(n||24);i++){const e=document.createElement('span');e.className='fxp';e.textContent=['🎉','⭐','✨','🏆'][i%4];e.style.left=Math.random()*95+'%';e.style.animationDelay=Math.random()*.4+'s';fx.appendChild(e);setTimeout(()=>e.remove(),2800)}}
// data helpers
const qid=(s,i)=>s.id+'#'+i;
const allQ=()=>{const a=[];STDS.forEach(s=>s.q.forEach((q,i)=>a.push({s,q,id:qid(s,i)})));return a};
const stStat=s=>S.st[s.id]||{n:0,c:0,best:0};
function mastery(s){let seen=0,right=0;s.q.forEach((q,i)=>{const r=S.q[qid(s,i)];if(r){seen++;if(r.r>r.w)right++}});return s.q.length?Math.round(right/s.q.length*100):0}
const ringCls=m=>m>=70?'g':m>=35?'y':(m>0?'r':'');
function head(inner,backTo){return `<header class="h"><div class="hr">${backTo?'<button class="back" id="bk">'+(S.lang==='ar'?'→':'←')+'</button>':'<div class="brand">'+t('app')+'<small>'+t('sub')+'</small></div>'}${backTo?'<div class="pill">'+inner+'</div>':''}<button class="lang" id="lg">${t('lang')}</button></div>${backTo?'':inner}</header>`}
function view(h,back){app.innerHTML=h;const lg=$('#lg');if(lg)lg.onclick=()=>{S.lang=S.lang==='ar'?'en':'ar';save();dir();VIEW()};const bk=$('#bk');if(bk&&back)bk.onclick=back;window.scrollTo(0,0)}
let VIEW=home;
function totals(){const c=Object.values(S.q).filter(r=>r.r>0).length;return c}
function home(){VIEW=home;dir();const tot=allQ().length,dd=S.ddone===today();
 view(head(`<div class="stats"><div class="stat"><b>${S.pts}</b><span>${t('pts')}</span></div><div class="stat"><b>${totals()}</b><span>${t('done')}</span></div><div class="stat"><b>${S.days}🔥</b><span>${t('days')}</span></div></div>`)+
 `<main><button class="btn ghost sm" id="bacc">👤 ${A&&A.ver?esc(A.email):pick('تسجيل / إنشاء حساب','Sign in / Register')}</button>
 <button class="btn gold" id="bd">📅 ${t('daily')} ${dd?'✅':''}<br><small>${t('dailyN')}</small></button>
 <div class="grid2"><button class="btn teal" id="bm">📝 ${t('mixed')}<br><small>${t('mixedN')}</small></button><button class="btn" id="bt">⏱ ${t('timed')}<br><small>${t('timedN')}</small></button></div>
 <button class="btn ghost" id="bw">🎯 ${t('weak')} <small>(${t('weakN')})</small></button>
 ${(window.LONGQ&&window.LONGQ.length)?`<h2>${pick('أسئلة امتحان طويلة (25 درجة)','Exam-style long questions (25 marks)')} <span class="chip">${window.LONGQ.length}</span></h2>${window.LONGQ.map(x=>`<button class="std lq" data-id="${x.id}"><span class="code">${esc(x.std)}</span><span class="t">${esc(pick(x.ta,x.te))}<small>${S.lq[x.id]&&S.lq[x.id].sh?'✅ '+(S.lq[x.id].s?S.lq[x.id].s+'/'+x.req.reduce((a,b)=>a+b.m,0):''):''}</small></span></button>`).join('')}`:''}
 ${(window.MOCKS&&window.MOCKS.length)?`<h2>${pick('امتحانات تجريبية كاملة (٣ ساعات و١٥ دقيقة)','Full mock exams (3h15m)')} <span class="chip">${window.MOCKS.length}</span></h2>${window.MOCKS.map(x=>`<button class="std mk" data-id="${x.id}"><span class="code">${esc(x.id)}</span><span class="t">${esc(pick(x.a,x.e))}<small>${pick('٤ أسئلة طويلة + مؤقت','4 long questions + timer')}</small></span></button>`).join('')}`:''}
 ${(window.SESSIONS&&window.SESSIONS.length)?`<h2>${pick('تدريب على جلسات الامتحان (بأسلوبها)','Exam-session practice (in the style of)')} <span class="chip">${window.SESSIONS.length}</span></h2>${window.SESSIONS.map(x=>`<button class="std sess" data-id="${x.id}"><span class="code">${esc(x.id)}</span><span class="t">${esc(pick('جلسة '+x.a,x.e+' session'))}<small>${pick('٤ أسئلة × ٢٥ درجة + الأخطاء الشائعة','4 questions × 25 marks + common mistakes')}</small></span></button>`).join('')}`:''}
 <h2>${pick('امتحان كل ٣ معايير','Exam per 3 standards')}</h2><div class="grid2">${Array.from({length:Math.ceil(STDS.length/3)},(_,k)=>`<button class="btn ghost sm gx" data-k="${k}">${STDS.slice(k*3,k*3+3).map(x=>esc(x.id)).join(' + ')}</button>`).join('')}</div>
 <h2>${t('std')} <span class="chip">${STDS.length}</span> <span class="chip">${tot} ${t('qs')}</span></h2>
 ${STDS.map(s=>{const m=mastery(s);return `<button class="std" data-id="${esc(s.id)}"><span class="code">${esc(s.id)}</span><span class="t">${esc(pick(s.ta,s.te))}<small>${esc(pick(s.te,s.ta))}</small></span><span class="ring ${ringCls(m)}">${m}%</span></button>`}).join('')}
 <button class="btn ghost sm" id="br">${t('reset')}</button></main>`);
 $('#bacc').onclick=()=>accView();$('#bd').onclick=daily;$('#bm').onclick=()=>exam('mixed');$('#bt').onclick=()=>exam('timed');$('#bw').onclick=weak;
 document.querySelectorAll('.lq').forEach(b=>b.onclick=()=>lqPage(b.dataset.id));
 document.querySelectorAll('.sess').forEach(b=>b.onclick=()=>sessPage(b.dataset.id));document.querySelectorAll('.mk').forEach(b=>b.onclick=()=>mockPage(b.dataset.id));
 document.querySelectorAll('.gx').forEach(b=>b.onclick=()=>grp(+b.dataset.k));
 document.querySelectorAll('.std:not(.lq):not(.sess):not(.mk)').forEach(b=>b.onclick=()=>stdPage(STDS.find(s=>s.id===b.dataset.id),'sum'));
 let c=0;$('#br').onclick=function(){if(!c){c=1;this.textContent=t('confirm');return}try{localStorage.removeItem(KEY)}catch(e){}location.reload()}}
function lines(a){return a.map(x=>x)}
function stdPage(s,tab){VIEW=()=>stdPage(s,tab);dir();const m=mastery(s);
 let body='';
 if(tab==='sum')body=(s.rep?`<div class="warn" style="background:#fdecea;border-color:#e57373"><b>${esc(pick(s.rep.a,s.rep.e))}</b></div>`:'')+`<div class="card sum"><h3 style="margin:0 0 6px">${pick('الملخص المختصر','Concise summary')}</h3><ul>${(pick(s.sa,s.se)).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>${(window.TREES&&window.TREES[s.id]?'<div class="card les"><h3>'+pick('🌳 شجرة الفهم','🌳 Concept tree')+'</h3><pre class="tree">'+esc(pick(window.TREES[s.id].a,window.TREES[s.id].e))+'</pre></div>':'')}${(s.les&&s.les.length?'<h3 style="margin:14px 4px 0;color:var(--navy)">'+pick('الشرح الكامل','Full explanation')+'</h3>':'')}${(s.les||[]).map(l=>`<div class="card les"><h3>${esc(pick(l.ta,l.te))}</h3><pre>${esc(pick(l.a,l.e))}</pre></div>`).join('')}`;
 else if(tab==='ex')body=s.ex.map(e=>`<div class="card ex"><h3>${esc(pick(e.ta,e.te))}</h3><pre>${esc(pick(e.a,e.e))}</pre></div>`).join('')||'';
 else body=`<div class="card"><div class="rowb"><b>${t('mastery')}</b><span class="ring ${ringCls(m)}">${m}%</span></div><div class="bar"><i style="width:${m}%"></i></div><div class="rowb"><span>${s.q.length} ${t('qs')}</span><span>${stStat(s).best?t('score')+': '+stStat(s).best+'%':''}</span></div></div><button class="btn gold" id="bs">▶ ${t('start')}</button>`;
 view(head(esc(s.id),1)+`<main><div class="card" style="margin-top:12px"><div style="font-size:18px;font-weight:800">${esc(pick(s.ta,s.te))}</div><div style="opacity:.7">${esc(pick(s.te,s.ta))}</div></div>
 <div class="tabs"><button class="tab ${tab==='sum'?'on':''}" data-t="sum">${t('sum')}</button><button class="tab ${tab==='ex'?'on':''}" data-t="ex">${t('ex')} (${s.ex.length})</button><button class="tab ${tab==='quiz'?'on':''}" data-t="quiz">${t('quiz')}</button></div>${body}</main>`,home);
 document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{beep([[500,.05]]);stdPage(s,b.dataset.t)});
 const bs=$('#bs');if(bs)bs.onclick=()=>run({mode:'std',s,items:shuffle(s.q.map((q,i)=>({s,q,id:qid(s,i)}))).slice(0,15)})}
// quiz engine
let G,timer;
function pickQ(n,pool,seed){const r=seed?rng(seed):Math.random;return shuffle(pool,r).slice(0,n)}
function daily(){if(S.ddone===today()){view(head(t('daily'),1)+`<main><div class="card"><div class="big">✅</div><p style="text-align:center">${t('dailydone')}</p><p style="text-align:center"><b>${S.days}</b> ${t('days')}</p></div><button class="btn" id="bh">${t('home')}</button></main>`,home);$('#bh').onclick=home;return}
 run({mode:'daily',items:pickQ(10,allQ(),hash(today())),mult:2})}

function lqPage(id){VIEW=()=>lqPage(id);dir();const x=window.LONGQ.find(z=>z.id===id),r=S.lq[id]=S.lq[id]||{t:'',s:0,sh:0};
 const nl=v=>esc(v).replace(/\n/g,'<br>');
 view(head(esc(x.std)+' · '+x.req.reduce((a,b)=>a+b.m,0)+' '+pick('درجة','marks'),1)+`<main><div class="card" style="margin-top:12px"><h3>${esc(pick(x.ta,x.te))}</h3><p style="line-height:1.9">${esc(pick(x.sa,x.se))}</p></div>
 <div class="card"><h3>${pick('المطلوب','Requirements')}</h3>${x.req.map((q,i)=>`<p style="line-height:1.8"><b>(${String.fromCharCode(97+i)})</b> ${esc(pick(q.a,q.e))} <span class="chip">${q.m} ${pick('درجات','marks')}</span></p>`).join('')}</div>
 <div class="card"><h3>${pick('إجابتك (اختياري)','Your answer (optional)')}</h3><textarea id="lqt" rows="9" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;font-size:16px" placeholder="${pick('اكتب إجابتك هنا قبل ما تشوف النموذج...','Write your answer here before viewing the model...')}">${esc(r.t)}</textarea></div>
 ${r.sh?`<div class="card les"><h3>${pick('الإجابة النموذجية','Model answer')}</h3><pre>${esc(pick(x.ma,x.me))}</pre></div><div class="card"><b>${pick('درجتك من','Your mark out of')} ${x.req.reduce((a,b)=>a+b.m,0)}:</b> <input id="lqs" type="number" min="0" max="${x.req.reduce((a,b)=>a+b.m,0)}" value="${r.s||''}" style="width:80px;padding:8px;font-size:16px;border-radius:8px;border:1px solid #ccc"></div>`:`<button class="btn gold" id="lqm">👁 ${pick('اعرض الإجابة النموذجية','Show model answer')}</button>`}</main>`,home);
 const t=$('#lqt');t.oninput=()=>{r.t=t.value;save()};const m=$('#lqm');if(m)m.onclick=()=>{r.sh=1;save();lqPage(id)};const sc=$('#lqs');if(sc)sc.oninput=()=>{r.s=+sc.value||0;save()}}

var MKT=null;
function mockPage(id){VIEW=()=>mockPage(id);dir();const x=window.MOCKS.find(z=>z.id===id),qs=x.q.map(i=>window.LONGQ.find(z=>z.id===i)).filter(Boolean),tot=qs.reduce((a,q)=>a+q.req.reduce((c,d)=>c+d.m,0),0);
 const m=S.mk=S.mk||{};const r=m[id]=m[id]||{st:0};
 view(head(esc(x.id),1)+`<main><div class="card" style="margin-top:12px"><h3>${esc(pick(x.a,x.e))}</h3><p>${pick('٤ أسئلة طويلة، الدرجة الكلية','4 long questions, total marks')}: <b>${tot}</b> · ${pick('الوقت','Time')}: <b>3:15:00</b></p><div id="mkt" style="font-size:28px;font-weight:800;text-align:center;direction:ltr">3:15:00</div><div class="rowb"><button class="btn gold" id="mks">${r.st?'⏱ '+pick('أعد المؤقت','Restart timer'):'▶ '+pick('ابدأ المؤقت','Start timer')}</button><button class="btn ghost" id="mkx">⏹ ${pick('إيقاف','Stop')}</button></div><p style="opacity:.8">${pick('حل كل سؤال في وقته، ثم افتح الإجابة النموذجية بعد النهاية. الأسئلة أصلية من إعدادنا.','Answer each question in time, then open the model answer at the end. Questions are our own originals.')}</p></div>${qs.map((q,i)=>`<button class="std lq mkq" data-id="${q.id}"><span class="code">${pick('س','Q')}${i+1}</span><span class="t">${esc(pick(q.ta,q.te))}<small>${esc(q.std)} · ${q.req.reduce((a,b)=>a+b.m,0)} ${pick('درجة','marks')}${S.lq[q.id]&&S.lq[q.id].sh?' · ✅':''}</small></span></button>`).join('')}</main>`,home);
 document.querySelectorAll('.mkq').forEach(b=>b.onclick=()=>lqPage(b.dataset.id));
 const show=()=>{const e=$('#mkt');if(!e)return;const left=Math.max(0,11700-Math.floor((Date.now()-r.st)/1000));e.textContent=Math.floor(left/3600)+':'+String(Math.floor(left/60)%60).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(!left){clearInterval(MKT);e.style.color='#b71c1c'}};
 if(MKT)clearInterval(MKT);if(r.st&&Date.now()-r.st<11700000){MKT=setInterval(show,1000);show()}
 $('#mks').onclick=()=>{r.st=Date.now();save();mockPage(id)};$('#mkx').onclick=()=>{r.st=0;save();if(MKT)clearInterval(MKT);mockPage(id)}}
function sessPage(id){VIEW=()=>sessPage(id);dir();const x=window.SESSIONS.find(z=>z.id===id);
 view(head(esc(x.id),1)+`<main><div class="card" style="margin-top:12px"><h3>${esc(pick('جلسة '+x.a,x.e+' session'))}</h3><div class="warn" style="background:#fff8e1;border-color:#fbc02d"><b>${pick('تدريب أصلي بأسلوب الامتحان','Original practice in the style of the exam')}</b><br>${pick('هذه أسئلة من إعدادنا تحاكي شكل الجلسة وموضوعاتها، وليست أوراق امتحان حقيقية. الأوراق الرسمية متاحة مجانًا على موقع ACCA:','These are our own questions mirroring the format and topics of the session, not real past papers. Official papers are free on the ACCA website:')}<br><a href="${window.ACCA_PP}" target="_blank" rel="noopener" style="color:var(--navy)">ACCA DipIFR past exams ↗</a></div>
 <div class="card les"><h3>${pick('نصائح الممتحن لهذه الجلسة','Examiner advice from this session')}</h3><p style="line-height:1.9">${esc(pick(x.gen.a,x.gen.e))}</p></div>
 ${x.qs.map(q=>`<div class="card"><h3>${pick('السؤال','Question')} ${q.slot}: ${esc(pick(q.ta,q.te))}</h3><p style="margin:4px 0"><b>${pick('الموضوعات:','Topics:')}</b></p><ul>${pick(q.mix.a,q.mix.e).map(m=>`<li>${esc(m)}</li>`).join('')}</ul><p style="margin:4px 0;color:#b71c1c"><b>${pick('أخطاء شائعة (من تقرير الممتحن):','Common mistakes (from the examiner report):')}</b></p><ul>${pick(q.mis.a,q.mis.e).map(m=>`<li>${esc(m)}</li>`).join('')}</ul>${q.lq?`<button class="btn gold sm golq" data-id="${q.lq}">✍️ ${pick('تدرّب بسؤال طويل على هذا النمط','Practise with a long question in this style')}</button>`:''}${q.std?`<button class="btn teal sm gostd" data-id="${q.std}">📚 ${pick('راجع معيار','Review standard')} ${esc(q.std)}</button>`:''}</div>`).join('')}</main>`,home);
 document.querySelectorAll('.golq').forEach(b=>b.onclick=()=>lqPage(b.dataset.id));
 document.querySelectorAll('.gostd').forEach(b=>b.onclick=()=>stdPage(STDS.find(s=>s.id===b.dataset.id),'sum'))}
function grp(k){const ss=STDS.slice(k*3,k*3+3),pool=[];ss.forEach(x=>x.q.forEach((q,i)=>pool.push({s:x,q,id:qid(x,i)})));run({mode:'group',gk:k,items:pickQ(Math.min(20,pool.length),pool)})}
function exam(kind){run({mode:kind,items:pickQ(20,allQ()),timed:kind==='timed',instant:kind!=='timed'&&false})}
function weak(){const a=allQ().filter(x=>{const r=S.q[x.id];return r&&r.w>r.r}),extra=allQ().filter(x=>{const r=S.q[x.id];return r&&r.w>0&&r.w<=r.r});
 const pool=a.concat(extra);if(!pool.length){view(head(t('weak'),1)+`<main><div class="card">${t('noweak')}</div></main>`,home);return}
 run({mode:'weak',items:shuffle(pool).slice(0,15)})}
function run(g){G=Object.assign({i:0,ok:0,res:[],mult:1,left:g.timed?20*60:0},g);clearInterval(timer);if(G.timed){timer=setInterval(()=>{G.left--;const e=$('#tm');if(e)e.textContent=fmt(G.left);if(G.left<=0){clearInterval(timer);finish(true)}},1000)}ask()}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function ask(){VIEW=ask;dir();const it=G.items[G.i],q=it.q,label=G.mode==='std'?it.s.id:G.mode==='daily'?t('daily'):G.mode==='timed'?t('timed'):G.mode==='weak'?t('weak'):t('mixed');
 G.cur={done:false};
 view(head(`${label} · ${G.i+1}/${G.items.length}${G.timed?' · <span id="tm">'+fmt(G.left)+'</span>':''}`,1)+`<main><div class="bar"><i style="width:${G.i/G.items.length*100}%"></i></div><div class="card"><span class="chip">${esc(it.s.id)}</span><div class="q">${esc(pick(q.a,q.e))}</div>
 ${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(Array.isArray(o)?o[S.lang==='ar'?0:1]:o)}</button>`).join('')}<div id="fb"></div></div><div id="nx"></div></main>`,()=>{if(confirm(pick('تخرج من الاختبار؟','Leave the quiz?'))){clearInterval(timer);home()}});
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.i))}
function answer(i){const c=G.cur;if(c.done)return;c.done=true;const it=G.items[G.i],q=it.q,ok=i===q.c,r=S.q[it.id]||(S.q[it.id]={r:0,w:0});
 const instant=G.mode!=='timed';
 if(ok){r.r++;G.ok++;S.streak++;S.best=Math.max(S.best,S.streak);const p=(10+Math.min(S.streak-1,5)*2)*G.mult;S.pts+=p;G.res.push(1);beep([[660,.1],[880,.12],[1175,.16]])}
 else{r.w++;S.streak=0;G.res.push(0);beep([[220,.18],[165,.22]])}
 save();
 document.querySelectorAll('.opt').forEach(b=>{const k=+b.dataset.i;b.disabled=true;if(instant){if(k===q.c)b.classList.add('ok');else if(k===i)b.classList.add('no')}else if(k===i)b.classList.add('sel')});
 if(instant){$('#fb').innerHTML=`<div class="why"><b>${ok?'✅ '+t('correct'):'❌ '+t('wrong')}</b><br>${esc(pick(q.x[0],q.x[1]))}</div>`;if(ok)confetti(10)}
 const last=G.i>=G.items.length-1;$('#nx').innerHTML=`<button class="btn gold" id="bn">${last?t('finish'):t('next')}</button>`;$('#bn').onclick=()=>{if(last)finish();else{G.i++;ask()}};if(!instant)setTimeout(()=>$('#bn').click(),350)}
function finish(timeup){clearInterval(timer);const n=G.items.length,answered=G.res.length,pc=Math.round(G.ok/n*100);
 // per-standard breakdown
 const by={};G.items.forEach((it,i)=>{const b=by[it.s.id]||(by[it.s.id]={s:it.s,n:0,c:0});b.n++;if(G.res[i]===1)b.c++});
 Object.values(by).forEach(b=>{const st=S.st[b.s.id]||(S.st[b.s.id]={n:0,c:0,best:0});st.n+=b.n;st.c+=b.c;st.best=Math.max(st.best,Math.round(b.c/b.n*100))});
 let extra='';
 if(G.mode==='daily'){const y=new Date();y.setDate(y.getDate()-1);S.days=(S.dlast===today(y))?S.days+1:1;S.dlast=today();S.ddone=today();S.pts+=20;extra=`<p style="text-align:center">🔥 ${S.days} ${t('days')} · +20 ${t('pts')}</p>`}
 if(pc>=70&&G.mode!=='std')S.pts+=15;save();confetti(pc>=70?40:0);beep(pc>=70?[[523,.12],[659,.12],[784,.12],[1047,.3]]:[[330,.2],[262,.3]]);
 view(head(t('score'),1)+`<main><div class="card"><div class="big">${pc}%</div><div style="text-align:center;font-weight:700">${G.ok} ${t('of')} ${n}${timeup?' · '+t('tdone'):''}</div><div class="bar"><i style="width:${pc}%"></i></div>${extra}</div>
 <h2>${t('breakdown')}</h2>${Object.values(by).map(b=>{const m=Math.round(b.c/b.n*100);return `<div class="std" style="cursor:default"><span class="code">${esc(b.s.id)}</span><span class="t">${esc(pick(b.s.ta,b.s.te))}${m<60?'<small>⚠ '+t('weakstd')+'</small>':''}</span><span class="ring ${ringCls(m)}">${b.c}/${b.n}</span></div>`}).join('')}
 <button class="btn gold" id="ba">${t('again')}</button><button class="btn ghost" id="bh">${t('home')}</button></main>`,home);
 $('#ba').onclick=()=>{if(G.mode==='std')stdPage(G.s,'quiz');else if(G.mode==='daily')home();else if(G.mode==='weak')weak();else if(G.mode==='group')grp(G.gk);else exam(G.mode)};$('#bh').onclick=home}
if(A&&A.ver)sync().then(()=>{if(VIEW===home)home()});
window.__itqan={S,STDS,home,stdPage,run,ask,answer,finish,daily,exam,weak,allQ,get G(){return G},setLang:l=>{S.lang=l;dir();home()}};
home();
if('serviceWorker'in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
