
(function(){var q='';try{q=new URLSearchParams(location.search).get('lang')||''}catch(e){}
var L=(q==='en'||q==='ar')?q:(localStorage.getItem('itqan-site-lang')||((navigator.language||'ar').slice(0,2)==='en'?'en':'ar'));
function set(l){L=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';localStorage.setItem('itqan-site-lang',l);var b=document.getElementById('lg');if(b)b.textContent=l==='ar'?'English':'عربي';var t=document.querySelector('title[data-ar]');if(t)document.title=t.getAttribute('data-'+l)}
set(L);document.addEventListener('DOMContentLoaded',function(){set(L);var b=document.getElementById('lg');if(b)b.onclick=function(){set(L==='ar'?'en':'ar')}})})();

/* DipIFR exam countdown. Update DIP_EXAM.date when ACCA announces the official June 2027 session date. */
window.DIP_EXAM={date:'2027-06-01',session:{ar:'جلسة يونيو 2027',en:'June 2027 session'},approx:true};
document.addEventListener('DOMContentLoaded',function(){
  var el=document.getElementById('dipcd');if(!el)return;
  var L=document.documentElement.lang||'ar';
  var days=Math.max(0,Math.ceil((new Date(window.DIP_EXAM.date+'T09:00:00')-new Date())/86400000));
  var txt=L==='ar'
    ?('⏳ فاضل '+(window.DIP_EXAM.approx?'تقريبًا ':'')+days+' يوم على امتحان DipIFR — '+window.DIP_EXAM.session.ar)
    :('⏳ '+(window.DIP_EXAM.approx?'About ':'')+days+' days to the DipIFR exam — '+window.DIP_EXAM.session.en);
  el.querySelector('b').textContent=txt;
});
