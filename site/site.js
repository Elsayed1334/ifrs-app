
(function(){var q='';try{q=new URLSearchParams(location.search).get('lang')||''}catch(e){}
var LOCK=document.documentElement.getAttribute('data-lang');
var L=LOCK||((q==='en'||q==='ar')?q:(localStorage.getItem('itqan-site-lang')||((navigator.language||'ar').slice(0,2)==='en'?'en':'ar')));
function altURL(){var p=location.pathname;if(/\/site\/en\//.test(p))return p.replace('/site/en/','/site/')+'?lang=ar';if(/\/site\//.test(p))return p.replace('/site/','/site/en/')+'?lang=en';return null}
function set(l){L=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';if(!LOCK){try{localStorage.setItem('itqan-site-lang',l)}catch(e){}}var b=document.getElementById('lg');if(b)b.textContent=l==='ar'?'English':'عربي';var t=document.querySelector('title[data-ar]');if(t)document.title=t.getAttribute('data-'+l)}
set(L);document.addEventListener('DOMContentLoaded',function(){
set(L);
var b=document.getElementById('lg');
if(b)b.onclick=function(){var a=altURL();if(a){location.href=a;return}set(L==='ar'?'en':'ar')};
var d=document.getElementById('dmt');
if(d)d.onclick=function(){
 var h=document.documentElement;
 if(h.dataset.theme==='dark'){delete h.dataset.theme;try{localStorage.removeItem('itqan-theme')}catch(e){}}
 else{h.dataset.theme='dark';try{localStorage.setItem('itqan-theme','dark')}catch(e){}}
};
});
})();


/* DipIFR countdown. ACCA June 2027: centre-based week Jun 7-11 with DipIFR on Thu Jun 10; remote session Fri Jun 11. Exact options are in the ACCA Exam Planner. */
window.DIP_EXAM={date:'2027-06-10',session:{ar:'جلسة يونيو 2027',en:'June 2027 session'},approx:false,
 note:{ar:'مراكز الاختبار 7 – 11 يونيو وDipIFR الخميس 10 يونيو 2027؛ الجلسة عن بُعد الجمعة 11 يونيو — موعدك الدقيق من مخطط الامتحانات Exam Planner',en:'Centre week Jun 7-11, DipIFR Thursday Jun 10, 2027; remote session Friday Jun 11 — your exact date is set in the ACCA Exam Planner'},
 src:'https://www.accaglobal.com/gb/en/student/exam-entry-and-administration/exam-timetables.html'};
document.addEventListener('DOMContentLoaded',function(){
  var el=document.getElementById('dipcd');if(!el)return;
  var L=document.documentElement.lang||'ar';
  var X=window.DIP_EXAM;
  var days=Math.max(0,Math.ceil((new Date(X.date+'T09:00:00')-new Date())/86400000));
  var txt=L==='ar'
    ?('⏳ فاضل '+days+' يوم على امتحان DipIFR بمراكز الاختبار (الخميس 10 يونيو 2027)')
    :('⏳ '+days+' days to the centre-based DipIFR exam (Thursday Jun 10, 2027)');
  el.querySelector('b').textContent=txt;
  var s=el.querySelector('small');if(!s){s=document.createElement('small');s.style.cssText='display:block;font-size:12px;margin-top:3px;font-weight:normal';el.appendChild(s)}
  s.textContent=X.note[L==='ar'?'ar':'en']+' ↗';
  el.href=X.src;el.target='_blank';el.rel='noopener';
});
