window.IMGS=["IAS 7", "IAS 8", "IAS 10", "IAS 16", "IFRS 15", "IFRS 16", "IAS 37", "IAS 1", "IAS 2", "IAS 12", "IAS 19", "IAS 21", "IAS 36", "IAS 38", "IFRS 9", "IAS 32", "IFRS 13", "IFRS 3", "IFRS 5", "IFRS 2", "IAS 33", "IAS 24", "IAS 40", "IAS 41", "IAS 28", "IFRS 10", "CF", "IFRS 7", "IAS 20", "IAS 23", "IAS 27", "IAS 34", "IFRS 1", "IFRS 11", "IFRS 12", "IFRS 17", "IAS 29", "GRP", "IFRS 18", "IFRS 8", "IFRS S1", "IFRS S2", "IFRS 19"];
window.AUDIO=["IAS 1", "IAS 2", "IAS 7", "IAS 8", "IAS 10", "IAS 12", "IAS 16", "IAS 19", "IAS 21", "IAS 36", "IAS 32", "IAS 37", "IAS 38", "IFRS 2", "IFRS 3", "IFRS 5", "IFRS 9", "IFRS 13", "IFRS 15", "IFRS 16", "IAS 40", "IAS 41", "CF", "IAS 20", "IAS 23", "IAS 34", "IFRS 1", "IFRS 17", "IAS 29", "IFRS 8", "IAS 24", "IFRS 12", "IAS 33", "IAS 27", "IFRS 10", "IAS 28", "IFRS 11", "IFRS 18", "IFRS S1", "IFRS S2", "IFRS 19", "GRP", "IFRS 7"];
(function(){
const XP={'IAS 1':'explain/ias-1.html','IAS 10':'explain/ias-10.html','IAS 12':'explain/ias-12.html','IAS 16':'explain/ias-16.html','IAS 19':'explain/ias-19.html','IAS 2':'explain/ias-2.html','IAS 20':'explain/ias-20.html','IAS 21':'explain/ias-21.html','IAS 23':'explain/ias-23.html','IAS 28':'explain/ias-28.html','IAS 27':'explain/ias-27.html','IAS 24':'explain/ias-24.html','IAS 26':'explain/ias-26.html','IAS 32':'explain/ias-32.html','IAS 33':'explain/ias-33.html','IAS 34':'explain/ias-34.html','IAS 36':'explain/ias-36.html','IAS 37':'explain/ias-37.html','IAS 38':'explain/ias-38.html','IAS 40':'explain/ias-40.html','IAS 41':'explain/ias-41.html','IAS 7':'explain/ias-7.html','IAS 8':'explain/ias-8.html','IFRS 13':'explain/ifrs-13.html','IFRS 14':'explain/ifrs-14.html','IFRS 15':'explain/ifrs-15.html','IFRS 16':'explain/ifrs-16.html','IFRS 17':'explain/ifrs-17.html','IFRS 18':'explain/ifrs-18.html','IFRS 19':'explain/ifrs-19.html','IFRS 1':'explain/ifrs-1.html','IAS 29':'explain/ias-29.html','IFRS 2':'explain/ifrs-2.html','IFRS 3':'explain/ifrs-3.html','Conceptual Framework':'explain/conceptual-framework.html','IFRS 5':'explain/ifrs-5.html','IFRS 6':'explain/ifrs-6.html','IFRS 7':'explain/ifrs-7.html','IFRS 8':'explain/ifrs-8.html','IFRS 9':'explain/ifrs-9.html','IFRS 10':'explain/ifrs-10.html','IFRS 11':'explain/ifrs-11.html','IFRS 12':'explain/ifrs-12.html','IFRS S1':'explain/ifrs-s1.html','IFRS S2':'explain/ifrs-s2.html','IFRIC 1':'explain/ifric-1.html','IFRIC 2':'explain/ifric-2.html','IFRIC 5':'explain/ifric-5.html','IFRIC 6':'explain/ifric-6.html','IFRIC 7':'explain/ifric-7.html','IFRIC 10':'explain/ifric-10.html','IFRIC 12':'explain/ifric-12.html','IFRIC 14':'explain/ifric-14.html','IFRIC 16':'explain/ifric-16.html','IFRIC 17':'explain/ifric-17.html','IFRIC 19':'explain/ifric-19.html','IFRIC 20':'explain/ifric-20.html','IFRIC 21':'explain/ifric-21.html','IFRIC 22':'explain/ifric-22.html','IFRIC 23':'explain/ifric-23.html'};
const KEY='itqan-ifrs-v1',STDS=window.STD||[];(window.DEEP||[]).forEach(d=>{const s=STDS.find(x=>x.id===d.id);if(!s)return;s.les=(s.les||[]).concat(d.les||[]);if(d.rep)s.rep=d.rep;s.ex=s.ex.concat(d.ex||[]);s.q=s.q.concat(d.q||[])});
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
S=Object.assign({lang:'ar',pts:0,streak:0,best:0,days:0,dlast:'',ddone:'',st:{},q:{},lq:{},sound:true},S||{});
try{const uq=(new URLSearchParams(location.search)).get('lang'),fp=window.__FORCE_LANG||(/\/en(\/|$)/.test(location.pathname)?'en':null);if(uq==='en'||uq==='ar')S.lang=uq;else if(fp)S.lang=fp;}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}try{push()}catch(e){}try{mpPush()}catch(e){}};

// ---- account + sync (Firebase REST) ----
const FB={k:'AIzaSyCWFxI-jWaO6XjdHCC8AAb780wjeWThg8U',p:'itqan-ifrs'},AK='itqan-auth';
let FA=null;try{if(window.firebase){firebase.initializeApp({apiKey:FB.k,authDomain:'itqan-ifrs.firebaseapp.com',projectId:FB.p});FA=firebase.auth()}}catch(e){}
function toast(msg){try{const d=document.createElement('div');d.className='tst';d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),5000)}catch(e){}}
async function gauth(u){const t=await u.getIdTokenResult();A=null;setAuth({email:u.email,localId:u.uid,idToken:t.token,refreshToken:u.refreshToken,expiresIn:Math.max(60,(new Date(t.expirationTime).getTime()-Date.now())/1000)});try{A.ver=await checkVer()}catch(e){A.ver=true}asave();await sync();accView(pick('تم تسجيل الدخول ✅','Signed in ✅'))}
(function(){try{const h=new URLSearchParams(location.hash.slice(1)),gid=h.get('id_token');if(!gid){if(h.get('error'))history.replaceState(null,'',location.pathname+location.search);return}history.replaceState(null,'',location.pathname+location.search);const pl=JSON.parse(atob(gid.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));const nc=sessionStorage.getItem('gnonce');if(!pl.nonce||pl.nonce!==nc){toast(pick('تعذر تسجيل الدخول بـ Google','Google sign-in failed'));return}sessionStorage.removeItem('gnonce');idt('accounts:signInWithIdp',{postBody:'id_token='+encodeURIComponent(gid)+'&providerId=google.com',requestUri:location.origin+'/',returnSecureToken:true}).then(j=>{A=null;setAuth(j);A.ver=true;asave();return sync().catch(()=>{})}).then(()=>{accView(pick('تم تسجيل الدخول ✅','Signed in ✅'))}).catch(()=>toast(pick('تعذر تسجيل الدخول بـ Google','Google sign-in failed')))}catch(e){}})();
let A=null;try{A=JSON.parse(localStorage.getItem(AK)||'null')}catch(e){}
const asave=()=>{try{if(A)localStorage.setItem(AK,JSON.stringify(A));else localStorage.removeItem(AK)}catch(e){}};
const MSG={EMAIL_EXISTS:['الإيميل مسجل قبل كده، سجّل دخول','Email already registered, sign in'],INVALID_LOGIN_CREDENTIALS:['الإيميل أو كلمة السر غلط','Wrong email or password'],WEAK_PASSWORD:['كلمة السر ضعيفة (6 حروف على الأقل)','Weak password (min 6 characters)'],INVALID_EMAIL:['الإيميل غير صحيح','Invalid email'],TOO_MANY_ATTEMPTS_TRY_LATER:['محاولات كتير، جرب بعد شوية','Too many attempts, try later'],MISSING_PASSWORD:['اكتب كلمة السر','Enter a password']};
const emsg=m=>{const raw=String(m||'');if(/permission|denied|api key|forbidden/i.test(raw))return pick('التطبيق أو المتصفح ده مانع تسجيل الدخول. حدّث الصفحة وجرّب تاني، ولو المشكلة لسه موجودة افتح الموقع من متصفح عادي (كروم أو سفاري).','This app or browser is blocking sign-in. Refresh the page and try again; if it still fails, open the site in a normal browser (Chrome or Safari).');const k=raw.split(' ')[0],v=MSG[k];return v?pick(v[0],v[1]):(pick('حصل خطأ، جرب تاني','Something went wrong, try again')+' ('+k+')')};
const REF={referrer:'https://itqan-ifrs.com/',referrerPolicy:'origin'};
async function idt(path,body){const r=await fetch('https://identitytoolkit.googleapis.com/v1/'+path+'?key='+FB.k,Object.assign({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)},REF));const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||'ERR');return j}
function verErr(code){code=String(code||'');if(code.indexOf('TOO_MANY')>=0)return pick('محاولات كتير — استنى شوية','too many attempts, wait a bit');if(code.indexOf('QUOTA')>=0)return pick('الحد اليومي لإرسال الإيميلات خلص','daily email quota reached');if(code.indexOf('OPERATION_NOT_ALLOWED')>=0)return pick('إرسال إيميلات التفعيل مقفول في إعدادات المشروع','verification emails disabled in project settings');if(code.indexOf('INVALID')>=0)return pick('الجلسة انتهت — سجّل دخول تاني','session expired, sign in again');return code||pick('خطأ غير معروف','unknown error')}
function setAuth(j){A=Object.assign(A||{},{email:j.email||(A&&A.email),uid:j.localId||(A&&A.uid),idToken:j.idToken,refreshToken:j.refreshToken,exp:Date.now()+(+j.expiresIn||3600)*1000-60000,ver:A&&A.ver});asave()}
async function tok(f){if(!A)return null;if(!f&&Date.now()<A.exp)return A.idToken;const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FB.k,Object.assign({method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(A.refreshToken)},REF));const j=await r.json();if(!r.ok)throw new Error('REFRESH');A.idToken=j.id_token;A.refreshToken=j.refresh_token;A.exp=Date.now()+(+j.expires_in||3600)*1000-60000;asave();return A.idToken}
async function checkVer(){const t=await tok(true);const j=await idt('accounts:lookup',{idToken:t});const u=j.users&&j.users[0];A.ver=!!(u&&u.emailVerified);asave();return A.ver}
const DOC=()=>'https://firestore.googleapis.com/v1/projects/'+FB.p+'/databases/(default)/documents/users/'+A.uid;
function mergeS(r){if(!r)return;S.pts=Math.max(S.pts||0,r.pts||0);S.best=Math.max(S.best||0,r.best||0);S.days=Math.max(S.days||0,r.days||0);S.streak=Math.max(S.streak||0,r.streak||0);['q','st'].forEach(k=>{const a=S[k]=S[k]||{},b=r[k]||{};Object.keys(b).forEach(id=>{const x=a[id];if(!x)a[id]=b[id];else if(typeof x==='object'&&typeof b[id]==='object'){Object.keys(b[id]).forEach(f=>{if(typeof b[id][f]==='number')x[f]=Math.max(x[f]||0,b[id][f]);else if(x[f]===undefined)x[f]=b[id][f]})}})})}
let ST='';async function pull(){if(!A||!A.uid)return;try{const t=await tok(),r=await fetch(DOC(),{headers:{Authorization:'Bearer '+t}});if(r.status===404)return;const j=await r.json();if(j.fields&&j.fields.data)mergeS(JSON.parse(j.fields.data.stringValue))}catch(e){}}
let pt=null;function push(){if(!A||!A.uid)return;clearTimeout(pt);pt=setTimeout(async()=>{try{const t=await tok();const r=await fetch(DOC(),{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:{data:{stringValue:JSON.stringify({pts:S.pts,best:S.best,days:S.days,streak:S.streak,q:S.q,st:S.st})},updated:{integerValue:String(Date.now())}}})});ST=r.ok?'ok':'err'}catch(e){ST='err'}},1500)}
async function sync(){await pull();save();push();}
function accView(msg,mode){VIEW=()=>accView();dir();
 const nm=(()=>{try{return localStorage.getItem('itqan-name')||''}catch(e){return ''}})();
 const NAME=`<div class="card"><h3 style="margin:0 0 8px">${pick('الاسم (يظهر للمنافسين)','Name (visible to others)')}</h3><input id="aname" value="${esc(nm)}" maxlength="20" style="width:100%;padding:12px;margin:0 0 8px;border-radius:10px;border:1px solid #ccc;font-size:16px;box-sizing:border-box"><button class="btn" id="asvname">${pick('حفظ الاسم','Save name')}</button></div>`;
 const LINKS=`<div class="card" style="text-align:center"><b>${pick('مواقع شبكة إتقان','Itqan network')}</b><p style="margin:8px 0 0"><a href="https://itqan-ifrs.com/">IFRS</a> · <a href="https://zomala.itqan-ifrs.com/">SOCPA</a> · <a href="https://quiz.itqan-ifrs.com/">Quiz</a></p></div>`;
 let b=`<div class="card"><h3 style="margin:0 0 6px">${pick('حساب واحد لكل شبكة إتقان','One account for the whole Itqan network')}</h3>`;
 if(A){
  b+=`<p>${pick('مسجّل بـ','Signed in as')}: <b dir="ltr">${esc(A.email)}</b></p><p style="opacity:.85">${A.ver?pick('الإيميل مؤكَّد ✅','Email verified ✅'):pick('الإيميل مش متأكَّد — وده مش مانع أي حاجة: تقدّمك بيتزامن ويتحفظ على الجهاز عادي. التفعيل اختياري وبيفيدك بس لو غيّرت جهاز أو احتجت تستعيد حسابك.','Email not verified — that blocks nothing: your progress syncs and saves on this device anyway. Verification is optional; it only helps if you change devices or need to recover your account.')}</p><button class="btn gold" id="asy">🔄 ${pick('مزامنة تقدّمي','Sync my progress')}</button><button class="btn ghost" id="aout">${pick('تسجيل خروج','Sign out')}</button>${A.ver?'':`<button class="btn" id="avf">✅ ${pick('فعّلت الإيميل — حدّث الحالة','I verified — refresh status')}</button><button class="btn ghost" id="are">✉️ ${pick('ابعت لينك التفعيل','Resend verification link')}</button><p style="font-size:12.5px;opacity:.8">${pick('لو اللينك مش واصل: شوف مجلد السبام/الترويج، استنى دقيقة، وبعدها اضغط «ابعت لينك التفعيل» — وفيه حد أقصى للإرسال من جوجل فمتضغطش كتير.','If the link has not arrived: check spam/promotions, wait a minute, then tap “Resend verification link” — Google rate-limits sends, so do not spam the button.')}</p>`}`;
 } else {
  b+=`<p>${pick('سجّل بإيميلك أو Google، أو كمّل كضيف.','Sign in with your email or Google, or continue as a guest.')}</p>`
   +(window.firebase&&location.hostname==='itqan-ifrs.com'?`<button class="btn" id="agg">🔵 ${pick('الدخول بحساب Google','Continue with Google')}</button>`:'')
   +`<button class="btn ghost" id="agst">${pick('المتابعة كضيف — من غير تسجيل','Continue as guest — no sign-up')}</button>`
   +`<input id="ae" type="email" dir="ltr" placeholder="Email" autocomplete="email" style="width:100%;padding:12px;margin:6px 0;border-radius:10px;border:1px solid #ccc;font-size:16px;box-sizing:border-box"><input id="ap" type="password" dir="ltr" placeholder="${pick('كلمة السر (6+ حروف)','Password (6+ chars)')}" autocomplete="current-password" style="width:100%;padding:12px;margin:6px 0;border-radius:10px;border:1px solid #ccc;font-size:16px;box-sizing:border-box">`
   +`<button class="btn gold" id="ars">📝 ${pick('إنشاء حساب','Register')}</button><button class="btn" id="ali">🔑 ${pick('تسجيل دخول','Sign in')}</button><button class="btn ghost sm" id="afp">${pick('نسيت كلمة السر؟','Forgot password?')}</button>`;
 }
 b+=`<p id="am" style="opacity:.8">${msg||''}</p></div>`;
 view(head(pick('حسابي','My account'),1)+`<main>${NAME}${b}${LINKS}</main>`,home);
 const m=t=>{const e=$('#am');if(e)e.textContent=t},wrap=(id,fn)=>{const e=$(id);if(e)e.onclick=async()=>{e.disabled=true;try{await fn()}catch(x){m(emsg(x.message))}e.disabled=false}};
 const cred=()=>({email:$('#ae').value.trim(),password:$('#ap').value});
 wrap('#asvname',async()=>{const v=($('#aname').value||'').trim().slice(0,20);localStorage.setItem('itqan-name',v);if(window.NET&&NET.get())NET.set(Object.assign({},NET.get(),{name:v}));m(pick('تم حفظ الاسم ✅','Name saved ✅'))});
 wrap('#ars',async()=>{const c=cred();const j=await idt('accounts:signUp',Object.assign({returnSecureToken:true},c));A=null;setAuth(j);A.ver=false;asave();let sendErr='';try{await idt('accounts:sendOobCode',{requestType:'VERIFY_EMAIL',idToken:j.idToken})}catch(e){sendErr=verErr(e&&e.message)}accView(sendErr?pick('تم إنشاء حسابك ✅ — بس **إيميل التفعيل ما اتبعتش** ('+sendErr+'). جرّب زر «ابعت لينك التفعيل» بعد شوية، ولو فضل مش واصل قوللنا.','Account created ✅ — but the verification email could not be sent ('+sendErr+'). Try “Resend verification link” shortly; if it keeps failing, tell us.'):pick('تم إنشاء حسابك ✅ — بعتنالك لينك تفعيل على إيميلك (شوف السبام كمان). بعد ما تفتحه اضغط «فعّلت الإيميل — حدّث الحالة».','Account created ✅ — a verification link is on its way (check spam too). After opening it, tap “I verified — refresh status”.'))});
 wrap('#ali',async()=>{const c=cred();const j=await idt('accounts:signInWithPassword',Object.assign({returnSecureToken:true},c));A=null;setAuth(j);try{await checkVer()}catch(e){}await sync();accView(pick('تم تسجيل الدخول ✅','Signed in ✅'))});
 wrap('#agg',()=>{if(!FA)throw new Error('ERR');const nc=Math.random().toString(36).slice(2)+Date.now().toString(36);sessionStorage.setItem('gnonce',nc);location.href='https://accounts.google.com/o/oauth2/v2/auth?client_id=270743202291-s9aovkdugp269eb92dg2fdu6j9pg4rki.apps.googleusercontent.com&redirect_uri='+encodeURIComponent(location.origin+'/')+'&response_type=id_token&scope=openid%20email%20profile&nonce='+nc+'&prompt=select_account'});
 wrap('#agst',async()=>{home();toast(pick('تمام، أنت داخل كضيف — تقدّمك محفوظ على الجهاز ده','You are in as a guest — progress is saved on this device'))});
 wrap('#afp',async()=>{const e=$('#ae').value.trim();await idt('accounts:sendOobCode',{requestType:'PASSWORD_RESET',email:e});m(pick('بعتنا لينك تغيير كلمة السر','Password reset link sent'))});
 wrap('#are',async()=>{try{await idt('accounts:sendOobCode',{requestType:'VERIFY_EMAIL',idToken:await tok()});m(pick('اتبعت تاني — شوف الإنبوكس والسبام','Sent again — check inbox and spam'))}catch(e){m(pick('ما اتبعتش: ','Not sent: ')+verErr(e&&e.message))}});
 wrap('#avf',async()=>{const v=await checkVer();if(v){await sync();accView(pick('تمام — الإيميل مؤكَّد والمزامنة شغالة ✅','Email verified — sync is on ✅'))}else{m(pick('لسه مش مؤكَّد — افتح اللينك اللي في الإيميل الأول، وبعدها اضغط الزرار ده تاني.','Still not verified — open the link in your email first, then tap this again.'))}});
 wrap('#asy',async()=>{await sync();m(pick('اتزامن ✅','Synced ✅'))});
 const o=$('#aout');if(o)o.onclick=()=>{A=null;asave();accView()}}
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
 ar:{app:'إتقان IFRS',sub:'المعايير الدولية بالعربي',pts:'نقطة',strk:'أفضل سلسلة',done:'أسئلة صحيحة',lang:'English',std:'المعايير',daily:'التحدي اليومي (نقاط ×2)',mixed:'امتحان مختلط',timed:'امتحان بالوقت',weak:'نقاط الضعف',
 sum:'الملخص',ex:'الأمثلة',quiz:'اختبار',start:'ابدأ الاختبار',next:'التالي',finish:'إنهاء',score:'النتيجة',again:'إعادة',home:'الرئيسية',q:'سؤال',of:'من',why:'التفسير',correct:'إجابة صحيحة!',wrong:'إجابة خاطئة',
 qs:'سؤال',mastery:'الإتقان',noweak:'مفيش نقاط ضعف لسه. اختبر نفسك في كام معيار الأول.',breakdown:'النتيجة حسب المعيار',time:'الوقت',weakstd:'معيار ضعيف',left:'متبقي',tdone:'خلص الوقت',dailydone:'خلصت تحدي النهاردة. تعالى بكرة.',days:'يوم متتالي',
 warn:'المحتوى ملخصات وأمثلة وأسئلة من تأليفنا لأغراض المذاكرة، وليس نصاً رسمياً للمعايير. راجع نص IFRS الرسمي والمنهج المعتمد عند الامتحان.',cnt:'عدد المعايير',total:'إجمالي الأسئلة',reset:'مسح التقدم',confirm:'تأكيد؟ اضغط تاني',
 mixedN:'20 سؤال من كل المعايير',timedN:'20 سؤال في 20 دقيقة',weakN:'أسئلة غلطت فيها',dailyN:'10 أسئلة جديدة كل يوم',exsub:'شروحات بالأرقام وقيود اليومية'},
 en:{app:'Itqan IFRS',sub:'IFRS and IAS study app',pts:'pts',strk:'Best streak',done:'Correct answers',lang:'عربي',std:'Standards',daily:'Daily challenge (2x points)',mixed:'Mixed exam',timed:'Timed exam',weak:'Weak spots',
 sum:'Summary',ex:'Examples',quiz:'Quiz',start:'Start quiz',next:'Next',finish:'Finish',score:'Score',again:'Retry',home:'Home',q:'Question',of:'of',why:'Explanation',correct:'Correct!',wrong:'Wrong',
 qs:'questions',mastery:'Mastery',noweak:'No weak spots yet. Take a few standard quizzes first.',breakdown:'Result by standard',time:'Time',weakstd:'Weak standard',left:'left',tdone:'Time is up',dailydone:'Today\'s challenge is done. Come back tomorrow.',days:'day streak',
 warn:'Summaries, examples and questions are original study material, not the official standard text. Check the official IFRS text and your syllabus before the exam.',cnt:'Standards',total:'Total questions',reset:'Reset progress',confirm:'Sure? Tap again',
 mixedN:'20 questions across all standards',timedN:'20 questions in 20 minutes',weakN:'Questions you missed',dailyN:'10 fresh questions every day',exsub:'Worked numbers and journal entries'}};
const t=k=>T[S.lang][k],pick=(a,e)=>S.lang==='ar'?a:e;
function dir(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';document.title=t('app')+' | '+t('sub')}
function langURL(){try{const p=location.pathname;let np;if(S.lang==='en'){np=/\/en(\/|$)/.test(p)?p:(p.replace(/index\.html$/,'').replace(/\/?$/,'/'))+'en/'}else{np=(p.replace(/\/en(\/index\.html)?$/,'')||'/')}history.replaceState(null,'',np+location.search)}catch(e){}}
function siteURL(x){return (S.lang==='en'?'site/en/':'site/')+x}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function shuffle(a,r){r=r||Math.random;a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h}
const today=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let AC;function beep(seq){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let tt=AC.currentTime;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(.15,tt+.02);g.gain.exponentialRampToValueAtTime(.0001,tt+d);o.connect(g);g.connect(AC.destination);o.start(tt);o.stop(tt+d+.02);tt+=d*.85})}catch(e){}}
function confetti(n){const fx=$('#fx');for(let i=0;i<(n||24);i++){const e=document.createElement('span');e.className='fxp';e.textContent=['🎉','⭐','✨','🏆'][i%4];e.style.left=Math.random()*95+'%';e.style.animationDelay=Math.random()*.4+'s';fx.appendChild(e);setTimeout(()=>e.remove(),2800)}}
// data helpers
const qid=(s,i)=>s.id+'#'+i;
const allQ=()=>{const a=[];STDS.forEach(s=>s.q.forEach((q,i)=>a.push({s,q,id:qid(s,i)})));return a};
const pastAll=()=>{const a=[];(window.PAST||[]).forEach(p=>(p.q||[]).forEach((q,i)=>a.push({s:{id:p.id},q,id:p.id+'#'+i})));return a};
function pastPool(pid){const p=(window.PAST||[]).find(x=>x.id===pid);if(!p)return;const items=(p.q||[]).map((q,i)=>({s:{id:p.id},q,id:p.id+'#'+i}));run({mode:'past',items:pickQ(Math.min(20,items.length),items)})}
function pastAllRun(){const items=pastAll();if(!items.length)return;run({mode:'past',items:pickQ(20,items)})}
const stStat=s=>S.st[s.id]||{n:0,c:0,best:0};
function mastery(s){let seen=0,right=0;s.q.forEach((q,i)=>{const r=S.q[qid(s,i)];if(r){seen++;if(r.r>r.w)right++}});return s.q.length?Math.round(right/s.q.length*100):0}
const ringCls=m=>m>=70?'g':m>=35?'y':(m>0?'r':'');
function head(inner,backTo){return `<header class="h"><div class="hr">${backTo?'<button class="back" id="bk">'+(S.lang==='ar'?'→':'←')+'</button>':'<div class="brand"><img src="icon-192.png?v=2" alt="" width="30" height="30"><div class="bt">'+t('app')+'<small>'+t('sub')+'</small></div></div>'}${backTo?'<div class="pill">'+inner+'</div>':''}<button class="lang" id="dmt" title="Dark mode">🌙</button><button class="lang" id="lg">${t('lang')}</button></div>${backTo?'':inner}</header>`}
const adB=on=>{try{if(window.Android&&typeof Android.ads==='function')Android.ads(!!on)}catch(e){}},adI=()=>{try{if(window.Android&&typeof Android.interstitial==='function')setTimeout(()=>Android.interstitial(),1200)}catch(e){}};
function view(h,back){adB(VIEW===home);app.innerHTML=h;const nf=document.createElement('div');nf.className='xnet';nf.innerHTML='<b>'+(S.lang==='ar'?'مواقع شبكة إتقان':'Itqan network')+'</b> <a href="https://itqan-ifrs.com/" class="cur">IFRS</a> <a href="https://zomala.itqan-ifrs.com/">SOCPA</a> <a href="https://quiz.itqan-ifrs.com/">Quiz</a>  ';{const hd=app.querySelector('header');hd?hd.after(nf):app.appendChild(nf);}const lg=$('#lg');if(lg)lg.onclick=()=>{S.lang=S.lang==='ar'?'en':'ar';save();dir();langURL();VIEW()};const dmt=$('#dmt');if(dmt)dmt.onclick=()=>{const hd=document.documentElement;if(hd.dataset.theme==='dark'){delete hd.dataset.theme;try{localStorage.removeItem('itqan-theme')}catch(e){}}else{hd.dataset.theme='dark';try{localStorage.setItem('itqan-theme','dark')}catch(e){}}};const bk=$('#bk');if(bk&&back)bk.onclick=back;window.scrollTo(0,0)}
let VIEW=home;
function totals(){const c=Object.values(S.q).filter(r=>r.r>0).length;return c}
function home(){VIEW=home;dir();const tot=allQ().length,dd=S.ddone===today();
 view(head(`<div class="stats"><div class="stat"><b>${S.pts}</b><span>${t('pts')}</span></div><div class="stat"><b>${totals()}</b><span>${t('done')}</span></div><div class="stat"><b>${S.days}🔥</b><span>${t('days')}</span></div></div>`)+
 `<main><button class="btn ghost sm" id="bacc">👤 ${A&&A.email?esc(A.email):pick('تسجيل / إنشاء حساب','Sign in / Register')}</button>
 <h2>📚 ${pick('الشرح — ','Explanations — ')}${t('std')} <span class="chip">${STDS.filter(s=>/^(IFRS|IAS) /.test(s.id)).length}</span> <span class="chip">${tot} ${t('qs')}</span></h2>
 ${STDS.map(s=>{const m=mastery(s);return `<button class="std" data-id="${esc(s.id)}"><span class="code">${esc(s.id)}</span><span class="t">${esc(pick(s.ta,s.te))}<small>${S.lang==='ar'?esc(s.te):''}</small></span><span class="ring ${ringCls(m)}">${m}%</span></button>`}).join('')}
 <h2>📝 ${pick('الاختبارات والأسئلة','Tests and questions')}</h2>
 <button class="btn gold" id="bd">📅 ${t('daily')} ${dd?'✅':''}<br><small>${t('dailyN')}</small></button>
 <div class="grid2"><button class="btn teal" id="bm">📝 ${t('mixed')}<br><small>${t('mixedN')}</small></button><button class="btn" id="bt">⏱ ${t('timed')}<br><small>${t('timedN')}</small></button></div>
 <button class="btn ghost" id="bw">🎯 ${t('weak')} <small>(${t('weakN')})</small></button>
 ${(window.LONGQ&&window.LONGQ.length)?`<h2>${pick('أسئلة امتحان طويلة (25 درجة)','Exam-style long questions (25 marks)')} <span class="chip">${window.LONGQ.length}</span></h2>${window.LONGQ.map(x=>`<button class="std lq" data-id="${x.id}"><span class="code">${esc(x.std)}</span><span class="t">${esc(pick(x.ta,x.te))}<small>${S.lq[x.id]&&S.lq[x.id].sh?'✅ '+(S.lq[x.id].s?S.lq[x.id].s+'/'+x.req.reduce((a,b)=>a+b.m,0):''):''}</small></span></button>`).join('')}`:''}
 ${(window.MOCKS&&window.MOCKS.length)?`<h2>${pick('امتحانات تجريبية كاملة (٣ ساعات و١٥ دقيقة)','Full mock exams (3h15m)')} <span class="chip">${window.MOCKS.length}</span></h2>${window.MOCKS.map(x=>`<button class="std mk" data-id="${x.id}"><span class="code">${esc(x.id)}</span><span class="t">${esc(pick(x.a,x.e))}<small>${pick('٤ أسئلة طويلة + مؤقت','4 long questions + timer')}</small></span></button>`).join('')}`:''}
 ${(window.SESSIONS&&window.SESSIONS.length)?`<h2>${pick('تدريب على جلسات الامتحان (بأسلوبها)','Exam-session practice (in the style of)')} <span class="chip">${window.SESSIONS.length}</span></h2>${window.SESSIONS.map(x=>`<button class="std sess" data-id="${x.id}"><span class="code">${esc(x.id)}</span><span class="t">${esc(pick('جلسة '+x.a,x.e+' session'))}<small>${pick('٤ أسئلة × ٢٥ درجة + الأخطاء الشائعة','4 questions × 25 marks + common mistakes')}</small></span></button>`).join('')}`:''}
 ${(window.PAST&&window.PAST.length)?`<h2>${pick('بنك أسئلة الامتحانات السابقة','Past-exam question bank')} <span class="chip">${pastAll().length}</span></h2><div class="grid2">${window.PAST.map(p=>`<button class="btn ghost sm pst" data-id="${p.id}">${esc(pick(p.a,p.e))}<br><small>${p.q.length} ${pick('سؤال','questions')}</small></button>`).join('')}</div><button class="btn teal" id="bpa">📚 ${pick('امتحان شامل من البنك (20 سؤال)','Mixed bank exam (20 questions)')}</button>`:''}
 <h2>${pick('امتحان كل ٣ معايير','Exam per 3 standards')}</h2><div class="grid2">${Array.from({length:Math.ceil(STDS.length/3)},(_,k)=>`<button class="btn ghost sm gx" data-k="${k}">${STDS.slice(k*3,k*3+3).map(x=>esc(x.id)).join(' + ')}</button>`).join('')}</div>
 <h2>${pick('أدوات الموقع','Website tools')}</h2><div class="grid2">
 <a class="btn teal" href="${siteURL('glossary.html')}" style="text-decoration:none">📖 ${pick('القاموس','Glossary')}<br><small>${pick('مصطلحات IFRS بالعربي والإنجليزي','IFRS terms in Arabic and English')}</small></a>
 <a class="btn teal" href="${siteURL('quiz.html')}" style="text-decoration:none">🎯 ${pick('اختبر نفسك','Test yourself')}<br><small>${pick('بنك أسئلة اونلاين بتصحيح فوري','Online question bank, instant marking')}</small></a>
 <a class="btn teal" href="${siteURL('start-here.html')}" style="text-decoration:none">🚀 ${pick('ابدأ من هنا','Start here')}<br><small>${pick('خطة مذاكرة المعايير الـ43 على ٥ مراحل','A 5-stage roadmap for the 43 standards')}</small></a>
 <a class="btn gold" href="${siteURL('dipifr-tips.html')}" style="text-decoration:none">💡 ${pick('نصائح اجتياز DipIFR','DipIFR pass tips')}<br><small>${pick('خطة ونصائح الامتحان خطوة بخطوة','Step-by-step exam plan and tips')}</small></a></div>
 <a class="btn teal" href="${siteURL('dipifr.html')}" style="text-decoration:none;display:block">🗓 ${pick('حجز امتحان DipIFR','Book the DipIFR exam')}<br><small>${pick('المواعيد والرسوم وخطوات الحجز كاملة','Dates, fees and full booking steps')}</small></a>
 <button class="btn teal" id="bmp">🏆 ${pick('المنافسة والتحديات','Compete and challenges')}<br><small>${pick('لوحة المتصدرين، تحدي يومي مرتّب، تحدّي صاحبك','Leaderboard, ranked daily, challenge a friend')}</small></button>
 <button class="btn gold" id="bsp">⭐ ${pick('ادعم الموقع والتطبيق','Support the site and app')}<br><small>${pick('التطبيق مجاني — ودعمك تطوعي','The app is free — support is voluntary')}</small></button>
 <button class="btn teal" id="bcm">💬 ${pick('مجتمع المحاسبين','Accountants community')}<br><small>${pick('شات مباشر + أسئلة محاسبية والناس ترد عليها','Live chat + accounting questions answered by everyone')}</small></button>
 <a class="btn ghost" href="https://t.me/MahasabaBasata" target="_blank" rel="noopener" style="text-decoration:none">✈️ ${pick('سؤال اليوم على تلجرام','Daily question on Telegram')}<br><small>${pick('اشترك ويوصلك سؤال IFRS كل صباح','Subscribe for a daily IFRS question every morning')}</small></a>
 <button class="btn ghost sm" id="br">${t('reset')}</button></main>`);
 $('#bacc').onclick=()=>accView();$('#bsp').onclick=()=>supportView();$('#bd').onclick=daily;$('#bmp').onclick=()=>mpHome();$('#bcm').onclick=()=>community('chat');$('#bm').onclick=()=>exam('mixed');$('#bt').onclick=()=>exam('timed');$('#bw').onclick=weak;
 document.querySelectorAll('.lq').forEach(b=>b.onclick=()=>lqPage(b.dataset.id));
 document.querySelectorAll('.sess').forEach(b=>b.onclick=()=>sessPage(b.dataset.id));document.querySelectorAll('.mk').forEach(b=>b.onclick=()=>mockPage(b.dataset.id));
 document.querySelectorAll('.gx').forEach(b=>b.onclick=()=>grp(+b.dataset.k));document.querySelectorAll('.pst').forEach(b=>b.onclick=()=>pastPool(b.dataset.id));const bpa=$('#bpa');if(bpa)bpa.onclick=pastAllRun;
 document.querySelectorAll('.std:not(.lq):not(.sess):not(.mk)').forEach(b=>b.onclick=()=>stdPage(STDS.find(s=>s.id===b.dataset.id),'sum'));
 let c=0;$('#br').onclick=function(){if(!c){c=1;this.textContent=t('confirm');return}try{localStorage.removeItem(KEY)}catch(e){}location.reload()}}
function supportView(){VIEW=()=>supportView();dir();
 const BANK={name:pick('السيد ابراهيم السيد اسماعيل','Elsayed Ibrahim Elsayed Ismail'),bank:pick('مصرف الراجحي','Al Rajhi Bank'),acc:'077010010006080450838',iban:'SA62 8000 0856 6080 1045 0838',swift:'RJHISARI'};
 const row=(lbl,val)=>'<div class="bank-row"><div><div class="bank-lbl">'+lbl+'</div><div class="bank-val" dir="ltr">'+val+'</div></div><button class="btn ghost sm cp" data-v="'+val+'">'+pick('نسخ','Copy')+'</button></div>';
 view(head(pick('ادعم الموقع والتطبيق','Support the site and app'),1)+'<main><div class="card"><div class="big">⭐</div>'+
 '<p>'+pick('إتقان IFRS تطبيق مجاني وسيفضل مجاني للكل. دعمك التطوعي بيساعدنا نستمر في تطوير الموقع والتطبيق بشكل دائم، ومش شرط لاستخدام التطبيق، وجزاك الله خيرًا.','Itqan IFRS is a free app and will stay free for everyone. Your voluntary support helps us keep developing the site and app permanently, and it is never required to use the app. Thank you.')+'</p>'+
 '<div class="support-ways"><div class="support-way">'+pick('١) شارك التطبيق مع زمايلك وصحابك المحاسبين — الدال على الخير كفاعله','1) Share the app with your accountant friends and colleagues')+'</div>'+
 '<div class="support-way">'+pick('٢) قيّم التطبيق وابعتلنا رأيك أو اقتراحك على الإيميل','2) Rate the app and email us your feedback or suggestions')+'</div>'+
 '<div class="support-way">'+pick('٣) للقادرين: دعم مالي تطوعي على الحساب البنكي التالي','3) For those able: voluntary financial support to the bank account below')+'</div></div>'+
 '<button class="btn teal" id="shapp" style="width:100%">'+pick('مشاركة التطبيق','Share the app')+'</button>'+
 '<a class="btn ghost" style="width:100%;display:block;text-align:center;margin-top:8px" href="mailto:elsayedi870@gmail.com?subject='+encodeURIComponent(pick('رأيي في تطبيق إتقان IFRS','My feedback on Itqan IFRS'))+'">'+pick('قيّم / ابعت رأيك بالإيميل','Rate / email your feedback')+'</a>'+
 '<h2 style="margin-top:16px">'+pick('الدعم المالي التطوعي','Voluntary financial support')+'</h2>'+
 '<div class="amtlbl">'+pick('اختار مبلغ الدعم (اقتراح بس — أي مبلغ ولو صغير بيفرق):','Pick a support amount (just a suggestion — any amount, even small, makes a difference):')+'</div>'+
 '<div class="amts">'+['10','25','50','100','200','other'].map(a=>'<button class="amt" data-a="'+a+'">'+(a==='other'?pick('مبلغ آخر','Other'):'<b>'+a+'</b> '+pick('ريال','SAR'))+'</button>').join('')+'</div>'+
 '<div class="amtmsg" id="amtmsg"></div>'+
 '<div class="bank-card">'+row(pick('اسم المستفيد','Beneficiary'),BANK.name)+row(pick('البنك','Bank'),BANK.bank)+row(pick('رقم الحساب','Account number'),BANK.acc)+row(pick('رقم الآيبان (IBAN)','IBAN'),BANK.iban)+row(pick('كود السويفت (SWIFT)','SWIFT code'),BANK.swift)+'</div>'+
 '<div id="cpmsg" style="text-align:center;color:var(--teal);font-weight:700;min-height:22px"></div></div></main>',home);
 document.querySelectorAll('.amt').forEach(b=>b.onclick=()=>{const a=b.dataset.a;$('#amtmsg').textContent=a==='other'?pick('جزاك الله خيرًا — حوّل أي مبلغ يناسبك على الحساب التالي، ولو تحب اكتب في سبب التحويل: دعم إتقان IFRS','Thank you — transfer any amount that suits you to the account below; you can note the reason as: Itqan IFRS support'):pick('اخترت دعمًا بـ '+a+' ريال ✅ حوّل على الحساب التالي، ولو تحب اكتب في سبب التحويل: دعم إتقان IFRS','You chose to support with '+a+' SAR ✅ Transfer to the account below; you can note the reason as: Itqan IFRS support')});
 $('#shapp').onclick=()=>{const txt=pick('تطبيق إتقان IFRS لمذاكرة معايير التقارير المالية الدولية بالعربي والإنجليزي — مجاني: ','Itqan IFRS - free IFRS/IAS study app in Arabic and English: ')+'https://itqan-ifrs.com';if(navigator.share){navigator.share({title:'Itqan IFRS',text:txt,url:'https://itqan-ifrs.com'}).catch(()=>{})}else if(navigator.clipboard){navigator.clipboard.writeText(txt)}};
 document.querySelectorAll('.cp').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.v);$('#cpmsg').textContent=pick('تم النسخ ✓','Copied ✓');setTimeout(()=>$('#cpmsg').textContent='',1600)}catch(e){}});
}
function lines(a){return a.map(x=>x)}
function stdPage(s,tab){if(tab==='ex'&&!(s.ex||[]).length)tab='sum';if(tab==='quiz'&&!(s.q||[]).length)tab='sum';VIEW=()=>stdPage(s,tab);dir();const m=mastery(s);
 let body='';
 if(tab==='sum')body=(XP[s.id]?`<a class="card les" href="${XP[s.id]}" target="_blank" rel="noopener" style="display:block;text-decoration:none;border:2px solid var(--gold);margin-bottom:10px"><b style="color:var(--navy);font-size:16px">📘 ${pick('الشرح المفصل (عربي + إنجليزي)','Deep dive (Arabic + English)')}</b><div style="font-size:13.5px;color:#5b7186;margin-top:4px">${pick('الفكرة من الأساس · شجرة مفاهيم · خطوة بخطوة · أمثلة محلولة · أخطاء الامتحان','First principles · concept map · step by step · worked examples · exam mistakes')}</div></a>`:'')+((window.IMGS||[]).indexOf(s.id)>=0?`<div class="card" style="padding:8px"><img alt="" style="width:100%;height:auto;border-radius:12px" src="img/${s.id.toLowerCase().replace(/\s+/g,'')}.svg?v=1"></div>`:'')+((window.AUDIO||[]).indexOf(s.id)>=0?`<div class="card"><h3>${pick('🎧 شرح صوتي للمعيار','🎧 Audio explanation')}</h3><audio controls preload="metadata" style="width:100%" src="audio/${s.id.toLowerCase().replace(/\s+/g,'')}.mp3?v=1"></audio><p style="opacity:.7;font-size:12.5px;margin:6px 0 0">${pick('يعمل بدون إنترنت داخل التطبيق.','Works offline inside the app.')}</p></div>`:'')+((window.IMGS||[]).indexOf(s.id)>=0?`<div class="card"><a class="btn teal" style="display:block;text-align:center;text-decoration:none" href="pdf/${s.id.toLowerCase().replace(/\s+/g,'')}.pdf?v=1" download>⬇️ ${pick('تحميل ملخص المعيار PDF','Download the standard summary PDF')}</a></div>`:'')+(s.rep?`<div class="warn" style="background:#fdecea;border-color:#e57373"><b>${esc(pick(s.rep.a,s.rep.e))}</b></div>`:'')+`<div class="card sum"><h3 style="margin:0 0 6px">${pick('الملخص المختصر','Concise summary')}</h3><ul>${(pick(s.sa,s.se)).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>${(window.TREES&&window.TREES[s.id]?'<div class="card les"><h3>'+pick('🌳 شجرة الفهم','🌳 Concept tree')+'</h3><pre class="tree">'+esc(pick(window.TREES[s.id].a,window.TREES[s.id].e))+'</pre></div>':'')}${(s.les&&s.les.length?'<h3 style="margin:14px 4px 0;color:var(--navy)">'+pick('الشرح الكامل','Full explanation')+'</h3>':'')}${(s.les||[]).map(l=>`<div class="card les"><h3>${esc(pick(l.ta,l.te))}</h3><pre>${esc(pick(l.a,l.e))}</pre></div>`).join('')}`;
 else if(tab==='ex')body=s.ex.map(e=>`<div class="card ex"><h3>${esc(pick(e.ta,e.te))}</h3><pre>${esc(pick(e.a,e.e))}</pre></div>`).join('')||'';
 else body=`<div class="card"><div class="rowb"><b>${t('mastery')}</b><span class="ring ${ringCls(m)}">${m}%</span></div><div class="bar"><i style="width:${m}%"></i></div><div class="rowb"><span>${s.q.length} ${t('qs')}</span><span>${stStat(s).best?t('score')+': '+stStat(s).best+'%':''}</span></div></div><button class="btn gold" id="bs">▶ ${t('start')}</button>`;
 view(head(esc(s.id),1)+`<main><div class="card" style="margin-top:12px"><div style="font-size:18px;font-weight:800">${esc(pick(s.ta,s.te))}</div><div style="opacity:.7">${S.lang==='ar'?esc(s.te):''}</div></div>
 <div class="tabs"><button class="tab ${tab==='sum'?'on':''}" data-t="sum">${t('sum')}</button>${s.ex.length?`<button class="tab ${tab==='ex'?'on':''}" data-t="ex">${t('ex')} (${s.ex.length})</button>`:''}${s.q.length?`<button class="tab ${tab==='quiz'?'on':''}" data-t="quiz">${t('quiz')}</button>`:''}</div>${body}</main>`,home);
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
 <div class="card"><h3>${pick('ملفات الإجابة النموذجية','Model answer files')}</h3><div class="rowb"><button class="btn teal sm" id="dlx">📊 ${pick('Excel الحسابات','Excel workings')}</button><button class="btn teal sm" id="dlw">📄 ${pick('Word الإجابة النظرية','Word theory answer')}</button></div><p style="opacity:.75;font-size:13px">${pick('ملف Excel بتخطيط جدول الامتحان الاحترافي (CBE): المطلوب، طريقة الحساب، والنتيجة بمعادلات حيّة.','Excel file in the professional CBE spreadsheet layout: requirement, workings, and live-formula results.')}</p></div>
 <div class="card"><h3>${pick('إجابتك (اختياري)','Your answer (optional)')}</h3><textarea id="lqt" rows="9" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;font-size:16px" placeholder="${pick('اكتب إجابتك هنا قبل ما تشوف النموذج...','Write your answer here before viewing the model...')}">${esc(r.t)}</textarea></div>
 ${r.sh?`<div class="card les"><h3>${pick('الإجابة النموذجية','Model answer')}</h3><pre>${esc(pick(x.ma,x.me))}</pre></div><div class="card"><b>${pick('درجتك من','Your mark out of')} ${x.req.reduce((a,b)=>a+b.m,0)}:</b> <input id="lqs" type="number" min="0" max="${x.req.reduce((a,b)=>a+b.m,0)}" value="${r.s||''}" style="width:80px;padding:8px;font-size:16px;border-radius:8px;border:1px solid #ccc"></div>`:`<button class="btn gold" id="lqm">👁 ${pick('اعرض الإجابة النموذجية','Show model answer')}</button>`}</main>`,home);
 const t=$('#lqt');t.oninput=()=>{r.t=t.value;save()};const m=$('#lqm');if(m)m.onclick=()=>{r.sh=1;save();lqPage(id)};const sc=$('#lqs');if(sc)sc.oninput=()=>{r.s=+sc.value||0;save()};
 if(window.DL){$('#dlx').onclick=()=>DL.lqXlsx(id);$('#dlw').onclick=()=>DL.lqDocx(id)}}

var MKT=null;
function mockPage(id){VIEW=()=>mockPage(id);dir();const x=window.MOCKS.find(z=>z.id===id),qs=x.q.map(i=>window.LONGQ.find(z=>z.id===i)).filter(Boolean),tot=qs.reduce((a,q)=>a+q.req.reduce((c,d)=>c+d.m,0),0);
 const m=S.mk=S.mk||{};const r=m[id]=m[id]||{st:0};
 view(head(esc(x.id),1)+`<main><div class="card" style="margin-top:12px"><h3>${esc(pick(x.a,x.e))}</h3><p>${pick('٤ أسئلة طويلة، الدرجة الكلية','4 long questions, total marks')}: <b>${tot}</b> · ${pick('الوقت','Time')}: <b>3:15:00</b></p><div id="mkt" style="font-size:28px;font-weight:800;text-align:center;direction:ltr">3:15:00</div><div class="rowb"><button class="btn gold" id="mks">${r.st?'⏱ '+pick('أعد المؤقت','Restart timer'):'▶ '+pick('ابدأ المؤقت','Start timer')}</button><button class="btn ghost" id="mkx">⏹ ${pick('إيقاف','Stop')}</button></div><p style="opacity:.8">${pick('حل كل سؤال في وقته، ثم افتح الإجابة النموذجية بعد النهاية. الأسئلة أصلية من إعدادنا.','Answer each question in time, then open the model answer at the end. Questions are our own originals.')}</p><div class="rowb"><button class="btn teal sm" id="mdlx">📊 ${pick('Excel الحسابات (الأسئلة الأربعة)','Excel workings (all 4 questions)')}</button><button class="btn teal sm" id="mdlw">📄 ${pick('Word الإجابات النظرية','Word theory answers')}</button></div></div>${qs.map((q,i)=>`<button class="std lq mkq" data-id="${q.id}"><span class="code">${pick('س','Q')}${i+1}</span><span class="t">${esc(pick(q.ta,q.te))}<small>${esc(q.std)} · ${q.req.reduce((a,b)=>a+b.m,0)} ${pick('درجة','marks')}${S.lq[q.id]&&S.lq[q.id].sh?' · ✅':''}</small></span></button>`).join('')}</main>`,home);
 document.querySelectorAll('.mkq').forEach(b=>b.onclick=()=>lqPage(b.dataset.id));
 const show=()=>{const e=$('#mkt');if(!e)return;const left=Math.max(0,11700-Math.floor((Date.now()-r.st)/1000));e.textContent=Math.floor(left/3600)+':'+String(Math.floor(left/60)%60).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(!left){clearInterval(MKT);e.style.color='#b71c1c';adI()}};
 if(MKT)clearInterval(MKT);if(r.st&&Date.now()-r.st<11700000){MKT=setInterval(show,1000);show()}
 $('#mks').onclick=()=>{r.st=Date.now();save();mockPage(id)};$('#mkx').onclick=()=>{if(r.st)adI();r.st=0;save();if(MKT)clearInterval(MKT);mockPage(id)};
 if(window.DL){$('#mdlx').onclick=()=>DL.mockXlsx(id);$('#mdlw').onclick=()=>DL.mockDocx(id)}}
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
function run(g){G=Object.assign({i:0,ok:0,res:[],mult:1,left:g.timed?20*60:0,t0:Date.now()},g);clearInterval(timer);if(G.timed){timer=setInterval(()=>{G.left--;const e=$('#tm');if(e)e.textContent=fmt(G.left);if(G.left<=0){clearInterval(timer);finish(true)}},1000)}ask()}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function ask(){VIEW=ask;dir();const it=G.items[G.i],q=it.q,label=G.mode==='std'?it.s.id:G.mode==='daily'?t('daily'):G.mode==='rdaily'?pick('تحدي مرتّب','Ranked'):G.mode==='duel'?pick('تحدّي','Duel'):G.mode==='timed'?t('timed'):G.mode==='weak'?t('weak'):t('mixed');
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
 $('#ba').onclick=()=>{if(G.mode==='std')stdPage(G.s,'quiz');else if(G.mode==='daily'||G.mode==='rdaily'||G.mode==='duel')home();else if(G.mode==='weak')weak();else if(G.mode==='group')grp(G.gk);else exam(G.mode)};$('#bh').onclick=home;if(G.mode==='daily'||G.mode==='rdaily'||G.mode==='duel')adI();if(G.mode==='rdaily'||G.mode==='duel')mpAfter()}
// ---- multiplayer: leaderboard, ranked daily, duels (needs internet; the rest of the app stays offline) ----
const MPV='2',PK='itqan-pend',LBK='itqan-lb';
MP.setExt(async()=>A?{uid:A.uid,tok:await tok()}:null);
const nick=()=>(S.nick||'').trim();
const mpErr=e=>{const m=String(e&&e.message||e);return/NET|Failed to fetch|abort|Load failed|NetworkError/i.test(m)||!navigator.onLine?pick('محتاج إنترنت للميزة دي. باقي التطبيق شغال أوفلاين.','This feature needs internet. The rest of the app works offline.'):pick('حصل خطأ في الاتصال، جرب تاني ('+m+')','Connection problem, try again ('+m+')')};
const utcDay=()=>new Date().toISOString().slice(0,10);
const pend=()=>{try{return JSON.parse(localStorage.getItem(PK)||'[]')}catch(e){return[]}};
const setPend=a=>{try{localStorage.setItem(PK,JSON.stringify(a))}catch(e){}};
async function mpFlush(){const a=pend(),keep=[];for(const p of a){try{if(p.k==='d')await MP.dailySubmit(p.day,p.name,p.s,p.n,p.t);else if(p.k==='u')await MP.duelScore(p.code,p.side,p.name,p.s,p.t)}catch(e){if(!/E403|E409|E404/.test(String(e.message)))keep.push(p)}}setPend(keep)}
let mpt=null;function mpPush(){if(!nick())return;clearTimeout(mpt);mpt=setTimeout(()=>{MP.putProfile(nick(),S.pts).catch(()=>{})},8000)}
const medal=i=>i===0?'🥇':i===1?'🥈':i===2?'🥉':String(i+1);
const rowH=(i,name,val,me)=>`<div class="lbr" style="display:flex;align-items:center;gap:10px;background:${me?'#fff6dd':'#fff'};border:${me?'2px solid var(--gold)':'1px solid #e3eaf1'};border-radius:12px;padding:9px 12px;margin:6px 0"><span style="min-width:30px;text-align:center;font-size:${i<3?22:15}px;font-weight:800">${medal(i)}</span><span style="flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(name)}${me?' <small>('+pick('أنت','you')+')</small>':''}</span><b>${val}</b></div>`;
const podium=a=>{if(!a.length)return'';const o=[a[1],a[0],a[2]],h=[70,96,54],m=['🥈','🥇','🥉'];return `<div style="display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:10px 0 4px" dir="ltr">${o.map((x,k)=>x?`<div style="flex:1;text-align:center"><div style="font-size:26px">${m[k]}</div><div style="font-weight:800;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.name)}</div><div style="background:${['#cbd5e1','#f2c14e','#d9a066'][k]};height:${h[k]}px;border-radius:10px 10px 0 0;display:flex;align-items:center;justify-content:center;font-weight:900;color:#1b2b3a">${x.v}</div></div>`:'<div style="flex:1"></div>').join('')}</div>`};
const offBanner=()=>navigator.onLine?'':`<div class="card" style="background:#fff3cd">📴 ${pick('مفيش إنترنت دلوقتي. تقدر تلعب باقي التطبيق عادي.','You are offline. The rest of the app still works.')}</div>`;
function mpHome(msg){VIEW=()=>mpHome();dir();mpFlush().catch(()=>{});
 const n=nick();
 view(head(pick('المنافسة','Compete'),1)+`<main>${offBanner()}${msg?`<div class="card">${esc(msg)}</div>`:''}
 <div class="card"><p style="margin:0 0 6px;font-weight:700">${pick('اسمك في المنافسة','Your display name')}</p><input id="mpn" maxlength="20" value="${esc(n)}" placeholder="${pick('اكتب اسم (حتى 20 حرف)','Type a name (max 20)')}" style="width:100%;padding:12px;border-radius:10px;border:1px solid #ccc;font-size:16px"><button class="btn ghost sm" id="mps">${n?pick('تغيير الاسم','Change name'):pick('حفظ الاسم','Save name')}</button><small style="display:block;color:#667">${pick('الاسم والنقاط بس هما اللي بيظهروا للناس. من غير تسجيل ولا إيميل.','Only your name and points are shown to others. No sign-up or email needed.')}</small></div>
 <button class="btn gold" id="mpl">🏆 ${pick('لوحة المتصدرين','Leaderboard')}<br><small>${pick('ترتيب كل اللاعبين بالنقاط','All players ranked by points')}</small></button>
 <button class="btn teal" id="mpd">📅 ${pick('التحدي اليومي المرتّب','Ranked daily challenge')}<br><small>${pick('نفس الأسئلة للكل، محاولة واحدة في اليوم','Same questions for everyone, one try a day')}</small></button>
 <button class="btn" id="mpc">⚔️ ${pick('تحدّي صاحبك','Challenge a friend')}<br><small>${pick('10 أسئلة، كود تبعته لصاحبك','10 questions, send the code to a friend')}</small></button>
 <div class="card"><p style="margin:0 0 6px;font-weight:700">${pick('عندك كود تحدي؟','Have a challenge code?')}</p><input id="mpj" maxlength="6" dir="ltr" placeholder="ABC123" style="width:100%;padding:12px;border-radius:10px;border:1px solid #ccc;font-size:18px;letter-spacing:3px;text-transform:uppercase"><button class="btn ghost sm" id="mpg">${pick('ادخل التحدي','Join challenge')}</button></div>
 </main>`,home);
 const need=()=>{const v=$('#mpn').value.trim().replace(/[<>]/g,'').slice(0,20);if(!v){mpHome(pick('اكتب اسمك الأول','Enter your name first'));return false}if(v!==S.nick){S.nick=v;save()}return true};
 $('#mps').onclick=()=>{if(need()){mpPush();MP.putProfile(nick(),S.pts).then(()=>mpHome(pick('اتحفظ ✅','Saved ✅')),e=>mpHome(mpErr(e)))}};
 $('#mpl').onclick=()=>{if(need())mpBoard()};$('#mpd').onclick=()=>{if(need())mpRDaily()};$('#mpc').onclick=()=>{if(need())mpCreate()};
 $('#mpg').onclick=()=>{if(need()){const c=$('#mpj').value.trim().toUpperCase();if(c.length<4)return mpHome(pick('اكتب الكود','Enter the code'));mpJoin(c)}}}
async function mpBoard(){VIEW=()=>mpBoard();dir();let me=null,rows=null,stale=false;
 view(head(pick('لوحة المتصدرين','Leaderboard'),1)+`<main><div class="card">⏳ ${pick('بنحمّل...','Loading...')}</div></main>`,()=>mpHome());
 try{await MP.putProfile(nick(),S.pts).catch(()=>{});me=await MP.uid();rows=await MP.top(50);try{localStorage.setItem(LBK,JSON.stringify({t:Date.now(),rows,me}))}catch(e){}}catch(e){try{const c=JSON.parse(localStorage.getItem(LBK)||'null');if(c){rows=c.rows;me=c.me;stale=c.t}}catch(x){}if(!rows){view(head(pick('لوحة المتصدرين','Leaderboard'),1)+`<main><div class="card">${esc(mpErr(e))}</div></main>`,()=>mpHome());return}}
 const idx=rows.findIndex(r=>r.uid===me);
 view(head(pick('لوحة المتصدرين','Leaderboard'),1)+`<main>${stale?`<div class="card" style="background:#fff3cd">📴 ${pick('آخر نسخة محفوظة من','Last saved copy from')} ${new Date(stale).toLocaleString()}</div>`:''}${podium(rows.slice(0,3).map(r=>({name:r.name,v:r.pts})))}${rows.map((r,i)=>rowH(i,r.name,r.pts+' '+t('pts'),r.uid===me)).join('')||`<div class="card">${pick('لسه مفيش لاعبين. كن الأول!','No players yet. Be the first!')}</div>`}${idx<0?`<div class="card">${pick('أنت برّه أعلى 50. نقاطك','You are outside the top 50. Your points')}: <b>${S.pts}</b></div>`:''}<button class="btn ghost" id="mpr">🔄 ${pick('تحديث','Refresh')}</button></main>`,()=>mpHome());
 $('#mpr').onclick=mpBoard}
function itemsFromIds(ids){const m={};allQ().forEach(x=>m[x.id]=x);return ids.map(i=>m[i]).filter(Boolean)}
async function mpRDaily(){const day=utcDay();view(head(pick('التحدي اليومي المرتّب','Ranked daily'),1)+`<main><div class="card">⏳ ...</div></main>`,()=>mpHome());
 try{const mine=await MP.dailyMine(day);if(mine)return mpDailyBoard(day);
  const ids=pickQ(10,allQ(),hash('R'+day)).map(x=>x.id),q=await MP.dailyQ(day,ids,MPV),items=itemsFromIds(q);
  if(items.length<5)return mpHome(pick('محتاج تحدّث التطبيق لآخر نسخة','Please update the app to the latest version'));
  view(head(pick('التحدي اليومي المرتّب','Ranked daily'),1)+`<main><div class="card"><p>${pick('10 أسئلة. نتيجتك بتتسجل مرة واحدة النهاردة، والأسرع يكسب لو التعادل.','10 questions. Your score counts once today; faster wins ties.')}</p></div><button class="btn gold" id="mpgo">${pick('ابدأ','Start')}</button></main>`,()=>mpHome());
  $('#mpgo').onclick=()=>run({mode:'rdaily',items,day})}catch(e){mpHome(mpErr(e))}}
async function mpDailyBoard(day,note){VIEW=()=>mpDailyBoard(day);dir();let rows,me;
 try{me=await MP.uid();rows=await MP.dailyBoard(day)}catch(e){return mpHome(mpErr(e))}
 view(head(pick('ترتيب اليوم','Today\'s ranking'),1)+`<main>${note||''}<div class="card" style="text-align:center"><b>${day}</b> (UTC)</div>${podium(rows.slice(0,3).map(r=>({name:r.name,v:r.s+'/'+r.n})))}${rows.map((r,i)=>rowH(i,r.name,r.s+'/'+r.n+' · '+fmt(r.t),r.uid===me)).join('')||`<div class="card">${pick('لسه مفيش نتايج','No results yet')}</div>`}<button class="btn ghost" id="mpr">🔄 ${pick('تحديث','Refresh')}</button></main>`,()=>mpHome());$('#mpr').onclick=()=>mpDailyBoard(day)}
async function mpCreate(){view(head(pick('تحدّي صاحبك','Challenge a friend'),1)+`<main><div class="card">⏳ ...</div></main>`,()=>mpHome());
 try{const items=pickQ(10,allQ()),code=await MP.duelCreate(nick(),items.map(x=>x.id),MPV);mpInvite(code,items)}catch(e){mpHome(mpErr(e))}}
const dlink=c=>'https://itqan-ifrs.com/?duel='+c;
function mpInvite(code,items){VIEW=()=>mpInvite(code,items);dir();const txt=pick('تحداني في إتقان IFRS! الكود: ','Challenge me in Itqan IFRS! Code: ')+code+'\n'+dlink(code);
 view(head(pick('تحدّي صاحبك','Challenge a friend'),1)+`<main><div class="card" style="text-align:center"><p>${pick('كود التحدي','Challenge code')}</p><div style="font-size:38px;font-weight:900;letter-spacing:6px" dir="ltr">${code}</div><p dir="ltr" style="word-break:break-all;font-size:13px">${dlink(code)}</p></div>
 <a class="btn teal" style="text-align:center;text-decoration:none;display:block" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">📤 ${pick('ابعت على واتساب','Send on WhatsApp')}</a><button class="btn ghost" id="mpcp">📋 ${pick('انسخ الدعوة','Copy invite')}</button>
 <button class="btn gold" id="mpgo">▶ ${pick('العب دلوقتي','Play now')}</button></main>`,()=>mpHome());
 $('#mpcp').onclick=()=>{try{navigator.clipboard.writeText(txt)}catch(e){}$('#mpcp').textContent='✅'};$('#mpgo').onclick=()=>run({mode:'duel',side:'a',code,items})}
async function mpJoin(code){view(head(pick('تحدّي','Challenge'),1)+`<main><div class="card">⏳ ...</div></main>`,()=>mpHome());
 try{const d=await MP.duelGet(code);if(!d)return mpHome(pick('الكود مش موجود','Code not found'));const me=await MP.uid(),items=itemsFromIds(d.q);
  if(d.a.uid===me)return d.a.s<0?mpInvite(code,items):mpDuel(code);
  if(d.b&&d.b.uid!==me)return mpHome(pick('التحدي ده فيه لاعبين اتنين خلاص','This challenge already has two players'));
  if(d.b&&d.b.uid===me)return d.b.s<0?run({mode:'duel',side:'b',code,items}):mpDuel(code);
  if(items.length<d.q.length)return mpHome(pick('حدّث التطبيق لآخر نسخة علشان تدخل التحدي','Update the app to the latest version to join'));
  await MP.duelJoin(code,nick());view(head(pick('تحدّي','Challenge'),1)+`<main><div class="card"><p>${pick('تحدّي من','Challenge from')} <b>${esc(d.a.name)}</b></p><p>${pick('10 أسئلة. الأعلى نتيجة يكسب، والأسرع لو التعادل.','10 questions. Highest score wins; faster wins ties.')}</p></div><button class="btn gold" id="mpgo">▶ ${pick('ابدأ','Start')}</button></main>`,()=>mpHome());$('#mpgo').onclick=()=>run({mode:'duel',side:'b',code,items})}catch(e){mpHome(mpErr(e))}}
let duelTok=0;
async function mpDuel(code,note){VIEW=()=>mpDuel(code);dir();const my=++duelTok;let d,me;try{me=await MP.uid();d=await MP.duelGet(code)}catch(e){return mpHome(mpErr(e))}if(!d)return mpHome(pick('الكود مش موجود','Code not found'));
 const w=MP.duelWinner(d),side=d.a.uid===me?'a':'b',opp=d[side==='a'?'b':'a'];
 const col=x=>x?`<div style="flex:1;text-align:center;background:#fff;border-radius:14px;padding:12px;box-shadow:0 2px 6px #0b3b5b12"><div style="font-weight:800">${esc(x.name)}${x.uid===me?' ('+pick('أنت','you')+')':''}</div><div style="font-size:30px;font-weight:900">${x.s<0?'…':x.s+'/'+d.q.length}</div><small>${x.s<0?pick('لسه بيلعب','still playing'):fmt(x.t)}</small></div>`:`<div style="flex:1;text-align:center;background:#fff;border-radius:14px;padding:12px"><div style="font-size:26px">⏳</div><small>${pick('مستني الخصم','Waiting for opponent')}</small></div>`;
 let banner='';if(w){const won=w!=='tie'&&w===side;banner=`<div class="card" style="text-align:center;background:${w==='tie'?'#e8eef5':won?'#e1f7e8':'#fde8e8'}"><div style="font-size:40px">${w==='tie'?'🤝':won?'🏆':'💪'}</div><b>${w==='tie'?pick('تعادل!','It is a tie!'):won?pick('كسبت!','You won!'):pick('الخصم كسب. جرب تاني!','Opponent won. Try again!')}</b><br><small>${pick('الفائز','Winner')}: ${esc(w==='tie'?'-':d[w].name)}</small></div>`;if(won)confetti(30)}
 else if(!opp)banner=`<div class="card" style="text-align:center">${pick('ابعت الكود لصاحبك','Send the code to your friend')}: <b dir="ltr">${code}</b></div>`;
 view(head(pick('نتيجة التحدي','Duel result'),1)+`<main>${note||''}${banner}<div style="display:flex;gap:10px" dir="ltr">${col(d.a)}${col(d.b)}</div><button class="btn ghost" id="mpr">🔄 ${pick('تحديث','Refresh')}</button>${!opp?`<a class="btn teal" style="text-align:center;text-decoration:none;display:block" href="https://wa.me/?text=${encodeURIComponent(pick('تحداني في إتقان IFRS! الكود: ','Challenge me in Itqan IFRS! Code: ')+code+'\n'+dlink(code))}" target="_blank" rel="noopener">📤 ${pick('ابعت على واتساب','Send on WhatsApp')}</a>`:''}</main>`,()=>mpHome());
 $('#mpr').onclick=()=>mpDuel(code);
 if(!w)setTimeout(()=>{if(duelTok===my&&document.querySelector('#mpr'))mpDuel(code)},7000)}
async function mpAfter(){const secs=Math.round((Date.now()-G.t0)/1000),n=G.items.length,s=G.ok;
 const box=document.querySelector('main');const add=h=>{if(box)box.insertAdjacentHTML('afterbegin',h)};
 const fin=()=>{const b=$('#ba');if(b)b.textContent=pick('رجوع للمنافسة','Back to Compete');if(b)b.onclick=()=>mpHome()};
 if(G.mode==='rdaily'){const p={k:'d',day:G.day,name:nick(),s,n,t:secs};try{const r=await MP.dailySubmit(p.day,p.name,p.s,p.n,p.t);mpDailyBoard(G.day,`<div class="card" style="text-align:center">✅ ${pick('اتسجلت نتيجتك','Score saved')}: <b>${s}/${n}</b> · ${fmt(secs)}</div>`)}catch(e){setPend(pend().concat([p]));add(`<div class="card" style="background:#fff3cd">${pick('النتيجة هتتبعت أول ما يرجع النت','Your score will be sent when you are back online')}</div>`);fin()}}
 else{const p={k:'u',code:G.code,side:G.side,name:nick(),s,t:secs};try{await MP.duelScore(p.code,p.side,p.name,p.s,p.t);mpDuel(G.code,`<div class="card" style="text-align:center">✅ ${pick('نتيجتك','Your score')}: <b>${s}/${n}</b> · ${fmt(secs)}</div>`)}catch(e){setPend(pend().concat([p]));add(`<div class="card" style="background:#fff3cd">${pick('النتيجة هتتبعت أول ما يرجع النت. افتح التحدي بالكود بعدين.','Your score will be sent when you are back online. Reopen the duel with the code later.')}</div>`);fin()}}}
/* ---------- مجتمع المحاسبين: شات مباشر + أسئلة وأجوبة (Firestore REST) ---------- */
const CM_BASE='https://firestore.googleapis.com/v1/projects/'+FB.p+'/databases/(default)/documents';
async function cmTok(){
  let n=null;try{n=JSON.parse(localStorage.getItem('itqan-anon')||'null')}catch(e){}
  if(n&&n.uid){
    if(Date.now()<n.exp)return n.tok;
    try{const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(n.rt)});
      if(r.ok){const j=await r.json();n.tok=j.id_token;n.rt=j.refresh_token||n.rt;n.exp=Date.now()+(+j.expires_in||3600)*1000-60000;localStorage.setItem('itqan-anon',JSON.stringify(n));return n.tok}}catch(e){}
  }
  const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});
  if(!r.ok)throw new Error('AUTH');const j=await r.json();
  const nn={uid:j.localId,tok:j.idToken,rt:j.refreshToken,exp:Date.now()+(+j.expiresIn||3600)*1000-60000};
  localStorage.setItem('itqan-anon',JSON.stringify(nn));return nn.tok;
}
function cmDec(d){const o={};for(const k in (d.fields||{})){const v=d.fields[k];o[k]='stringValue'in v?v.stringValue:+v.integerValue}return o}
async function cmList(path){const r=await fetch(CM_BASE+'/'+path);if(r.status===404)return[];const j=await r.json().catch(()=>({}));return(j.documents||[]).map(d=>Object.assign({id:d.name.split('/').pop()},cmDec(d)))}
async function cmCreate(path,fields){const t=await cmTok();const f={};for(const k in fields)f[k]=typeof fields[k]==='string'?{stringValue:fields[k]}:{integerValue:String(fields[k])};
  const r=await fetch(CM_BASE+'/'+path,{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:f})});if(!r.ok)throw new Error('E'+r.status)}
async function cmBumpAc(qid,ac){try{const t=await cmTok();await fetch(CM_BASE+'/questions/'+qid+'?updateMask.fieldPaths=ac',{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:'{"fields":{"ac":{"integerValue":"'+ac+'"}}}'})}catch(e){}}
const cmWhen=ts=>{const d=new Date(ts),n=new Date();const hm=((d.getHours()+11)%12+1)+':'+String(d.getMinutes()).padStart(2,'0')+(d.getHours()<12?' \u0635':' \u0645');return (d.toDateString()===n.toDateString()?'':d.getDate()+'/'+(d.getMonth()+1)+' ')+hm};
const cmGetName=inp=>{const nm=(nick()||(inp&&inp.value.trim().replace(/[<>]/g,''))).slice(0,20);if(nm&&!nick()){S.nick=nm;save()}return nm};
let cmTab='chat',cmPollT=0,cmLastSend=0;
function community(tab){
  cmTab=tab||cmTab;VIEW=()=>community(cmTab);dir();clearInterval(cmPollT);
  const tabs=`<div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn ${cmTab==='chat'?'teal':'ghost'} sm" id="ctc" style="flex:1">\ud83d\udcac ${pick('الشات العام','Public chat')}</button><button class="btn ${cmTab==='qa'?'teal':'ghost'} sm" id="ctq" style="flex:1">\u2753 ${pick('أسئلة وأجوبة','Q&A')}</button></div>`;
  const nameRow=nick()?'':`<div class="card"><input id="cmn" maxlength="20" placeholder="${pick('اسمك اللي هيظهر للناس','Your display name')}" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;font-family:inherit;box-sizing:border-box"></div>`;
  view(head(pick('مجتمع المحاسبين','Accountants community'),1)+`<main>${tabs}${nameRow}<div id="cmBody"><div class="card">\u23f3 ...</div></div></main>`,home);
  $('#ctc').onclick=()=>community('chat');$('#ctq').onclick=()=>community('qa');
  if(cmTab==='chat')cmChat();else cmQA();
}
async function cmChat(){
  const body=$('#cmBody');if(!body)return;
  body.innerHTML=`<div id="cmList"><div class="card">\u23f3 ...</div></div>
    <div style="display:flex;gap:8px;margin-top:8px"><input id="cmm" maxlength="500" placeholder="${pick('اكتب رسالتك...','Write your message...')}" style="flex:1;padding:12px;border-radius:12px;border:1px solid #ccc;font-family:inherit"><button class="btn teal" id="cms" style="width:auto">\u27a4</button></div>
    <small style="opacity:.6">${pick('شات عام لكل المحاسبين — بيتحدّث تلقائي كل شوية','Public chat for all accountants, auto-refreshes')}</small>`;
  const load=async()=>{try{const a=await cmList('chat?orderBy=ts%20desc&pageSize=40');a.reverse();const el=$('#cmList');if(!el)return;
    el.innerHTML=a.length?a.map(m=>`<div class="card" style="padding:8px 10px;${m.name===nick()?'background:#e1f7e8':''}"><b>${esc(m.name)}</b> <small style="opacity:.6">${cmWhen(m.ts)}</small><div>${esc(m.text)}</div></div>`).join(''):`<div class="card">${pick('لسه مفيش رسايل — ابدأ الكلام \ud83d\udc4b','No messages yet, say hi \ud83d\udc4b')}</div>`}catch(e){}};
  await load();clearInterval(cmPollT);cmPollT=setInterval(()=>{if(!$('#cmList'))return clearInterval(cmPollT);load()},10000);
  const send=async()=>{
    const v=$('#cmm').value.trim();if(!v)return;
    const nm=cmGetName($('#cmn'));if(!nm){alert(pick('اكتب اسمك الأول','Enter your name first'));return}
    if(Date.now()-cmLastSend<3000)return;cmLastSend=Date.now();
    $('#cmm').value='';
    try{await cmCreate('chat',{name:nm,text:v.slice(0,500),ts:Date.now()});load()}catch(e){alert(pick('حصلت مشكلة في الإرسال — جرب تاني','Send failed, try again'))}
  };
  $('#cms').onclick=send;$('#cmm').onkeydown=e=>{if(e.key==='Enter')send()};
}
async function cmQA(){
  const body=$('#cmBody');if(!body)return;
  body.innerHTML=`<div class="card"><b>${pick('اسأل سؤال محاسبي / IFRS','Ask an accounting / IFRS question')}</b>
    <textarea id="qna" maxlength="600" rows="3" placeholder="${pick('اكتب سؤالك بشكل واضح...','Write your question clearly...')}" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;font-family:inherit;margin-top:6px;box-sizing:border-box"></textarea>
    <button class="btn gold" id="qns">${pick('انشر السؤال','Post question')}</button></div>
    <div id="qnList"><div class="card">\u23f3 ...</div></div>`;
  $('#qns').onclick=async()=>{
    const v=$('#qna').value.trim();if(!v)return;
    const nm=cmGetName($('#cmn'));if(!nm){alert(pick('اكتب اسمك الأول','Enter your name first'));return}
    try{await cmCreate('questions',{name:nm,text:v.slice(0,600),ts:Date.now(),ac:0});cmQA()}catch(e){alert(pick('حصلت مشكلة — جرب تاني','Something went wrong, try again'))}
  };
  try{
    const a=await cmList('questions?orderBy=ts%20desc&pageSize=50');const el=$('#qnList');if(!el)return;
    el.innerHTML=a.length?a.map(q=>`<button class="std qn" data-id="${q.id}"><span class="t">${esc(q.text)}<small>${esc(q.name)} · ${cmWhen(q.ts)}</small></span><span class="chip">${q.ac||0} \ud83d\udcac</span></button>`).join(''):`<div class="card">${pick('لسه مفيش أسئلة','No questions yet')}</div>`;
    [...document.querySelectorAll('.qn')].forEach(b=>b.onclick=()=>cmQ(b.dataset.id));
  }catch(e){const el=$('#qnList');if(el)el.innerHTML=`<div class="card">${pick('مشكلة في التحميل','Loading failed')}</div>`}
}
async function cmQ(qid){
  VIEW=()=>cmQ(qid);dir();
  view(head(pick('السؤال والإجابات','Question and answers'),1)+`<main><div id="qBody"><div class="card">\u23f3 ...</div></div></main>`,()=>community('qa'));
  try{
    const r=await fetch(CM_BASE+'/questions/'+qid);const q=cmDec(await r.json());
    const a=await cmList('questions/'+qid+'/answers?orderBy=ts%20asc&pageSize=100');
    const nameRow=nick()?'':`<input id="ansN" maxlength="20" placeholder="${pick('اسمك','Your name')}" style="padding:10px;border-radius:10px;border:1px solid #ccc;font-family:inherit;margin-top:8px">`;
    $('#qBody').innerHTML=`<div class="card"><b>${esc(q.text)}</b><br><small style="opacity:.6">${esc(q.name)} · ${cmWhen(q.ts)}</small></div>
      ${a.map(x=>`<div class="card" style="padding:8px 10px"><b>${esc(x.name)}</b> <small style="opacity:.6">${cmWhen(x.ts)}</small><div>${esc(x.text)}</div></div>`).join('')||`<div class="card">${pick('لسه مفيش ردود — شارك بعلمك','No answers yet, share what you know')}</div>`}
      ${nameRow}
      <div style="display:flex;gap:8px;margin-top:8px"><input id="ans" maxlength="600" placeholder="${pick('اكتب ردك...','Write your answer...')}" style="flex:1;padding:12px;border-radius:12px;border:1px solid #ccc;font-family:inherit"><button class="btn teal" id="ansS" style="width:auto">\u27a4</button></div>`;
    const send=async()=>{
      const v=$('#ans').value.trim();if(!v)return;
      const nm=cmGetName($('#ansN'));if(!nm){alert(pick('اكتب اسمك الأول','Enter your name first'));return}
      try{await cmCreate('questions/'+qid+'/answers',{name:nm,text:v.slice(0,600),ts:Date.now()});cmBumpAc(qid,(q.ac||0)+1);cmQ(qid)}catch(e){alert(pick('حصلت مشكلة — جرب تاني','Something went wrong, try again'))}
    };
    $('#ansS').onclick=send;$('#ans').onkeydown=e=>{if(e.key==='Enter')send()};
  }catch(e){const el=$('#qBody');if(el)el.innerHTML=`<div class="card">${pick('مشكلة في التحميل','Loading failed')}</div>`}
}
if(A&&A.uid)sync().then(()=>{if(VIEW===home)home()});
window.__itqan={community,mpHome,mpJoin,mpBoard,mpRDaily,mpCreate,S,STDS,home,stdPage,run,ask,answer,finish,daily,exam,weak,allQ,get G(){return G},setLang:l=>{S.lang=l;dir();home()}};
home();
try{const dq=new URLSearchParams(location.search).get('duel');if(dq&&/^[A-Za-z0-9]{4,8}$/.test(dq)){if(nick())mpJoin(dq.toUpperCase());else mpHome(pick('اكتب اسمك وبعدين ادخل الكود: ','Enter your name, then the code: ')+dq.toUpperCase())}}catch(e){}
if('serviceWorker'in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();

/* زر قناة مهنة على تلجرام — أعلى كل صفحة | MIHNA Telegram button */
(function(){
  if(window.__mihnaTop)return; window.__mihnaTop=1;
  var CSS=['.mihna-top{display:block;text-align:center;padding:6px 10px;box-sizing:border-box;position:relative;z-index:5}','.mihna-top a{display:inline-block;max-width:100%;padding:5px 12px;border:1px solid rgba(34,158,217,.42);border-radius:999px;background:rgba(34,158,217,.10);color:inherit;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;font:600 12.5px/1.4 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif}','.mihna-top a:hover{background:rgba(34,158,217,.18)}','.mihna-top .mt-ic{display:inline-block;width:18px;height:18px;line-height:18px;border-radius:50%;background:#229ED9;color:#fff;text-align:center;font-size:10px;margin-inline-end:5px;vertical-align:-4px}','.mihna-top .mt-go{color:#229ED9;margin-inline-start:6px}','.mihna-top .mt-en{display:none}','html[lang="en"] .mihna-top .mt-ar,html[data-lang="en"] .mihna-top .mt-ar{display:none}','html[lang="en"] .mihna-top .mt-en,html[data-lang="en"] .mihna-top .mt-en{display:inline}','@media(max-width:520px){.mihna-top .mt-sub{display:none}}','@media(max-width:430px){.mihna-top{padding:5px 8px}.mihna-top a{font-size:12px;padding:5px 10px}}'].join("\n");
  function run(){
    try{
      if(document.getElementById('mihna-top'))return;
      var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
      var w=document.createElement('div');
      w.id='mihna-top'; w.className='mihna-top';
      w.innerHTML='<a href="https://t.me/MIHNA870" target="_blank" rel="noopener" aria-label="قناة مهنة على تلجرام"><span class="mt-ic" aria-hidden="true">✈</span><span class="mt-ar" dir="rtl">قناة مهنة على تلجرام<span class="mt-sub"> — وظائف محاسبين كل يوم</span></span><span class="mt-en" dir="ltr">MIHNA jobs on Telegram<span class="mt-sub"> — new accounting jobs daily</span></span><span class="mt-go mt-ar" dir="rtl">· انضم ←</span><span class="mt-go mt-en" dir="ltr">· Join →</span></a>';
      if(!document.body)return;
      document.body.insertBefore(w,document.body.firstChild);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run); else run();
})();
