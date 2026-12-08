
(function(){var q='';try{q=new URLSearchParams(location.search).get('lang')||''}catch(e){}
var L=(q==='en'||q==='ar')?q:(localStorage.getItem('itqan-site-lang')||((navigator.language||'ar').slice(0,2)==='en'?'en':'ar'));
function set(l){L=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';localStorage.setItem('itqan-site-lang',l);var b=document.getElementById('lg');if(b)b.textContent=l==='ar'?'English':'عربي';var t=document.querySelector('title[data-ar]');if(t)document.title=t.getAttribute('data-'+l)}
set(L);document.addEventListener('DOMContentLoaded',function(){set(L);var b=document.getElementById('lg');if(b)b.onclick=function(){set(L==='ar'?'en':'ar')}})})();
