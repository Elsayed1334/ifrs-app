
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

/* --- قناة مهنة على تلجرام | MIHNA jobs channel on Telegram --- */
(function(){
  var H = "<!-- قناة مهنة على تلجرام | MIHNA jobs channel on Telegram -->\n<div class=\"mihna-ch\" dir=\"auto\">\n  <a href=\"https://t.me/MIHNA870\" target=\"_blank\" rel=\"noopener\">\n    <span class=\"mihna-ch-ic\" aria-hidden=\"true\">✈️</span>\n    <span class=\"mihna-ch-tx\"><b><span class=\"mihna-ar\">قناة مهنة على تلجرام</span><span class=\"mihna-en\">MIHNA jobs channel on Telegram</span></b><span><span class=\"mihna-ar\">وظائف محاسبين جديدة كل يوم — السعودية ومصر</span><span class=\"mihna-en\">New accounting jobs in Saudi Arabia and Egypt, daily</span></span></span>\n    <span class=\"mihna-ch-go\"><span class=\"mihna-ar\">انضم ←</span><span class=\"mihna-en\">Join →</span></span>\n  </a>\n</div>\n<style>\n.mihna-ch{margin:16px auto 0;max-width:720px;font:inherit;line-height:1.45}\n.mihna-ch a{display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid rgba(128,128,128,.3);border-radius:12px;background:rgba(128,128,128,.06);color:inherit;text-decoration:none}\n.mihna-ch a:hover{background:rgba(128,128,128,.12)}\n.mihna-ch-ic{flex:0 0 28px;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#229ED9;color:#fff;font-size:14px;line-height:1}\n.mihna-ch-tx{display:flex;flex-direction:column;gap:1px;min-width:0}\n.mihna-ch-tx b{font-size:13.5px;font-weight:700}\n.mihna-ch-tx span span{font-size:12px;opacity:.72}\n.mihna-ch-go{margin-inline-start:auto;white-space:nowrap;font-size:12px;font-weight:700;color:#229ED9;border:1px solid rgba(34,158,217,.45);border-radius:99px;padding:4px 10px}\n.mihna-ch .mihna-en{display:none}\nhtml[lang=\"en\"] .mihna-ch .mihna-ar{display:none}\nhtml[lang=\"en\"] .mihna-ch .mihna-en{display:inline}\n@media(max-width:430px){.mihna-ch-tx>span:last-child{display:none}.mihna-ch{margin:12px auto 0}}\n</style>";
  function add(){
    if(document.querySelector('.mihna-ch')) return;
    var host=document.querySelector('footer .in')||document.querySelector('footer')||document.body;
    if(!host) return;
    var box=document.createElement('div');
    box.innerHTML=H;
    while(box.firstChild){host.insertBefore(box.firstChild, host.firstChild);}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',add);}else{add();}
})();


/* زر قناة مهنة على تلجرام — أعلى كل صفحة | MIHNA Telegram button */
(function(){
  if(window.__mihnaTop)return; window.__mihnaTop=1;
  function run(){
    try{
      if(document.getElementById('mihna-top'))return;
      var st=document.createElement('style');
      st.textContent='.mihna-top{display:flex;justify-content:center;padding:6px 10px;box-sizing:border-box;position:relative;z-index:5}'
+'.mihna-top a{display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:5px 11px;border:1px solid rgba(34,158,217,.42);border-radius:999px;background:rgba(34,158,217,.10);color:inherit;text-decoration:none;font:600 12.5px/1.3 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif}'
+'.mihna-top a:hover{background:rgba(34,158,217,.18)}'
+'.mihna-top .mt-ic{flex:0 0 18px;width:18px;height:18px;border-radius:50%;background:#229ED9;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;line-height:1}'
+'.mihna-top .mt-en{display:none}'
+'html[lang="en"] .mihna-top .mt-ar,html[data-lang="en"] .mihna-top .mt-ar{display:none}'
+'html[lang="en"] .mihna-top .mt-en,html[data-lang="en"] .mihna-top .mt-en{display:inline}'
+'.mihna-top .mt-go{color:#229ED9;white-space:nowrap}'
+'@media(max-width:430px){.mihna-top .mt-sub{display:none}.mihna-top{padding:5px 8px}.mihna-top a{font-size:12px;padding:5px 10px}}';
      document.head.appendChild(st);
      var w=document.createElement('div');
      w.id='mihna-top'; w.className='mihna-top'; w.setAttribute('dir','auto');
      w.innerHTML='<a href="https://t.me/MIHNA870" target="_blank" rel="noopener" aria-label="\u0642\u0646\u0627\u0629 \u0645\u0647\u0646\u0629 \u0639\u0644\u0649 \u062a\u0644\u062c\u0631\u0627\u0645">'+'<span class="mt-ic" aria-hidden="true">\u2708</span>'+'<span class="mt-ar">\u0642\u0646\u0627\u0629 \u0645\u0647\u0646\u0629 \u0639\u0644\u0649 \u062a\u0644\u062c\u0631\u0627\u0645<span class="mt-sub"> \u2014 \u0648\u0638\u0627\u0626\u0641 \u0645\u062d\u0627\u0633\u0628\u064a\u0646 \u0643\u0644 \u064a\u0648\u0645</span></span>'+'<span class="mt-en">MIHNA jobs on Telegram<span class="mt-sub"> \u2014 new accounting jobs daily</span></span>'+'<span class="mt-go mt-ar">\u0627\u0646\u0636\u0645 \u2190</span><span class="mt-go mt-en">Join \u2192</span></a>';
      if(!document.body)return;
      document.body.insertBefore(w,document.body.firstChild);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run); else run();
})();
