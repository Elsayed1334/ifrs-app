#!/usr/bin/env python3
# Generates the landing page, articles and legal pages. Run: python3 site/build.py
import os,json,html
D=os.path.dirname(os.path.abspath(__file__))
APK='https://github.com/Elsayed1334/ifrs-app/releases/latest/download/itqan-ifrs.apk'
REL='https://github.com/Elsayed1334/ifrs-app/releases/latest'
PLAY=''  # Google Play listing URL once live; empty = under review
APP='https://itqan-ifrs.com/'
SITE=APP+'site/'
CSS='''
:root{--navy:#0b3b5b;--teal:#14b8a6;--gold:#f6b73c;--bg:#f4f8fb;--ink:#1b2b3a}
*{box-sizing:border-box}body{margin:0;font-family:"Segoe UI",Tahoma,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.7}
a{color:var(--navy)}header.top{position:sticky;top:0;background:#fff;box-shadow:0 1px 8px #0b3b5b22;z-index:5}
.nav{max-width:1000px;margin:auto;display:flex;align-items:center;gap:14px;padding:10px 16px;flex-wrap:wrap}
.nav .brand{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--navy);text-decoration:none;font-size:18px}.nav .brand img{width:34px;height:34px;border-radius:8px}
.nav .sp{flex:1}.nav a.l{text-decoration:none;font-weight:600}.lang{border:0;background:var(--navy);color:#fff;padding:7px 14px;border-radius:99px;font:inherit;font-weight:700;cursor:pointer}
.hero{background:linear-gradient(135deg,#0b3b5b,#0f5a80);color:#fff;padding:48px 16px}.hero .in{max-width:1000px;margin:auto;display:flex;gap:30px;align-items:center;flex-wrap:wrap}
.hero h1{margin:0 0 8px;font-size:40px;line-height:1.2}.hero p{font-size:18px;opacity:.95;margin:6px 0 18px}.hero .t{flex:1;min-width:280px}
.btn{display:inline-block;padding:14px 26px;border-radius:14px;font-weight:800;text-decoration:none;font-size:17px;margin:6px 6px 6px 0}.btn.g{background:var(--gold);color:#3a2a00}.btn.w{background:#ffffff22;color:#fff;border:1px solid #fff6}
[dir=rtl] .btn{margin:6px 0 6px 6px}
.shots{display:flex;gap:12px;overflow-x:auto;padding:8px 2px}.shots img{height:420px;border-radius:22px;border:6px solid #12202d;box-shadow:0 8px 24px #0006;background:#fff}
main{max-width:1000px;margin:auto;padding:28px 16px}h2{color:var(--navy);margin:30px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.card{background:#fff;border-radius:16px;padding:16px;box-shadow:0 2px 8px #0b3b5b14}
.card h3{margin:0 0 6px;color:var(--navy)}.num{display:flex;gap:12px;flex-wrap:wrap}.num div{flex:1;min-width:120px;background:#fff;border-radius:14px;padding:14px;text-align:center;box-shadow:0 2px 8px #0b3b5b14}.num b{display:block;font-size:30px;color:var(--teal)}
.steps li{margin:8px 0}footer{background:#0b2a42;color:#cfe0ee;padding:24px 16px;margin-top:40px;font-size:14px}footer .in{max-width:1000px;margin:auto}footer a{color:#fff}
.note{background:#fff3cd;border-radius:12px;padding:10px 14px;font-size:14px}
article.p{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 8px #0b3b5b14}article.p h1{color:var(--navy);margin-top:0}
.ar,.en{display:none}html[lang=ar] .ar{display:block}html[lang=en] .en{display:block}html[lang=ar] span.ar,html[lang=en] span.en{display:inline}
html[lang=ar] a.ar,html[lang=en] a.en{display:inline-block}
.bankrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 2px;border-bottom:1px solid #0b3b5b18}.bankrow:last-child{border-bottom:0}.bankrow .lbl{font-size:13px;color:#5b7186}.bankrow .val{font-weight:800;color:var(--navy);font-size:15px;letter-spacing:.4px}
.cpb{border:1.5px solid var(--teal);background:#fff;color:var(--teal);border-radius:10px;padding:6px 14px;font:inherit;font-weight:700;cursor:pointer;font-size:13px}.cpb:active{opacity:.7}
.supcard{border:2px solid var(--gold)}
.ad{min-height:0}
@media(max-width:600px){.hero h1{font-size:30px}.shots img{height:360px}}
'''
JS='''
(function(){var q='';try{q=new URLSearchParams(location.search).get('lang')||''}catch(e){}
var LOCK=document.documentElement.getAttribute('data-lang');
var L=LOCK||((q==='en'||q==='ar')?q:(localStorage.getItem('itqan-site-lang')||((navigator.language||'ar').slice(0,2)==='en'?'en':'ar')));
function altURL(){var p=location.pathname;if(/\/site\/en\//.test(p))return p.replace('/site/en/','/site/')+'?lang=ar';if(/\/site\//.test(p))return p.replace('/site/','/site/en/')+'?lang=en';return null}
function set(l){L=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';if(!LOCK){try{localStorage.setItem('itqan-site-lang',l)}catch(e){}}var b=document.getElementById('lg');if(b)b.textContent=l==='ar'?'English':'عربي';var t=document.querySelector('title[data-ar]');if(t)document.title=t.getAttribute('data-'+l)}
set(L);document.addEventListener('DOMContentLoaded',function(){set(L);var b=document.getElementById('lg');if(b)b.onclick=function(){set(L==='ar'?'en':'ar')}})})();
'''
def page(path,title_ar,title_en,body,root,desc_ar='',desc_en=''):
    r=root
    h=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title data-ar="{html.escape(title_ar)}" data-en="{html.escape(title_en)}">{html.escape(title_ar)}</title>
<meta name="description" content="{html.escape(desc_ar or title_ar)} | {html.escape(desc_en or title_en)}">
<link rel="canonical" href="{SITE+path}"><link rel="icon" href="{r}img/icon.png"><link rel="stylesheet" href="{r}site.css"><script src="{r}site.js"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1662736662743964" crossorigin="anonymous"></script></head><body>
<header class="top"><div class="nav"><a class="brand" href="{r}index.html"><img src="{r}img/icon.png" alt=""><span class="ar">إتقان IFRS</span><span class="en">Itqan IFRS</span></a><span class="sp"></span>
<a class="l" href="{r}articles/index.html"><span class="ar">مقالات</span><span class="en">Articles</span></a><a class="l" href="{APP}"><span class="ar">افتح التطبيق</span><span class="en">Open the app</span></a><button class="lang" id="lg">English</button></div></header>
{body}
<footer><div class="in"><p><span class="ar">إتقان IFRS تطبيق مذاكرة مستقل. المحتوى من تأليفنا وليس نصاً رسمياً للمعايير ولا تابعاً لـ ACCA أو IFRS Foundation. راجع النص الرسمي والمنهج المعتمد.</span><span class="en">Itqan IFRS is an independent study app. Content is original and is not the official standard text, nor affiliated with ACCA or the IFRS Foundation. Check the official text and your syllabus.</span></p>
<p><a href="{r}privacy.html"><span class="ar">سياسة الخصوصية</span><span class="en">Privacy policy</span></a> · <a href="{r}about.html"><span class="ar">عن التطبيق</span><span class="en">About</span></a> · <a href="{REL}"><span class="ar">كل الإصدارات</span><span class="en">All releases</span></a> · <a href="https://github.com/Elsayed1334/ifrs-app/issues"><span class="ar">تواصل</span><span class="en">Contact</span></a></p></div></footer><script src="/vc.js?v=3"></script></body></html>'''
    p=os.path.join(D,path);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf-8').write(h)

def shot(n,ar,en):return f'<figure style="margin:0"><img src="img/{n}.png" alt="{en}" loading="lazy"></figure>'
feat=[('📚','١٤ معيار IFRS/IAS وغيرها: ٤٣ معيار','43 standards: IFRS, IAS and sustainability','شرح عربي وإنجليزي لكل معيار، ملخص مختصر، شجرة قرار، وأمثلة محلولة بالأرقام وقيود اليومية.','Arabic and English explanation of every standard, a short summary, decision trees and worked examples with numbers and journal entries.'),
('❓','٧٠٠+ سؤال اختيار من متعدد','700+ multiple-choice questions','كل سؤال معاه تفسير. نتيجة فورية وإتقان لكل معيار ونقاط ضعفك.','Each question has an explanation. Instant scoring, mastery per standard and a weak-spot trainer.'),
('📝','أسئلة امتحان طويلة (٢٥ درجة)','25-mark exam-style long questions','٣٤ سؤال طويل بإجابات نموذجية وتوزيع درجات، و١٠ امتحانات تجريبية كاملة بمؤقت ٣ ساعات و١٥ دقيقة.','34 long questions with model answers and mark allocation, plus 10 full mock exams on a 3h15m timer.'),
('🏆','منافسة وتحديات','Compete with friends','لوحة متصدرين، تحدي يومي مرتّب، وتحدّي صاحبك بكود. من غير إيميل ولا تسجيل.','Leaderboard, ranked daily challenge and head-to-head duels by code. No email or sign-up needed.'),
('📴','شغال أوفلاين','Works offline','كل المذاكرة والأسئلة شغالة من غير إنترنت. الإنترنت للمنافسة والمزامنة بس.','All study content and quizzes work with no internet. Internet is only for competing and syncing.'),
('🌍','عربي وإنجليزي بضغطة','Arabic and English in one tap','الواجهة والمحتوى كله بلغتين، وكل الاختيارات في النسخة الإنجليزية إنجليزي 100%.','The interface and all content in two languages, and the English version is fully English.')]
feat[0]=('📚','٤٣ معيار: IFRS وIAS والاستدامة','43 standards: IFRS, IAS and sustainability',feat[0][3],feat[0][4])
cards=''.join(f'<div class="card"><h3><span class="ar">{a} {b}</span><span class="en">{a} {c}</span></h3><p class="ar">{d}</p><p class="en">{e}</p></div>' for a,b,c,d,e in feat)
playbtn=(f'<a class="btn w" style="background:#0f9d58;color:#fff" href="{PLAY}"><span class="ar">حمّله من Google Play</span><span class="en">Get it on Google Play</span></a>' if PLAY else '')
body=f'''<section class="hero"><div class="in"><div class="t"><h1><span class="ar">إتقان IFRS</span><span class="en">Itqan IFRS</span></h1>
<p class="ar">ذاكر معايير IFRS وIAS بالعربي والإنجليزي: شرح، أمثلة محلولة، أكتر من ٧٠٠ سؤال، أسئلة امتحان طويلة وامتحانات تجريبية كاملة. وتنافس مع أصحابك.</p>
<p class="en">Study IFRS and IAS in Arabic and English: explanations, worked examples, 700+ questions, long exam-style questions and full mock exams. Compete with your friends.</p>
<a class="btn g" href="{APK}"><span class="ar">⬇ حمّل تطبيق أندرويد (APK)</span><span class="en">⬇ Download the Android app (APK)</span></a><a class="btn w" href="{APP}"><span class="ar">جرّبه على المتصفح</span><span class="en">Try it in your browser</span></a>
<p style="font-size:14px" class="ar">مجاني. بعد التحميل افتح الملف واسمح بالتثبيت من المتصفح. التحديثات بتتثبت فوق النسخة القديمة.</p><p style="font-size:14px" class="en">Free. After downloading, open the file and allow installs from your browser. Updates install over the old version.</p></div>
<div class="shots">{shot('home','','Home screen')}{shot('std','','Standard summary')}{shot('quiz','','Quiz')}{shot('compete','','Compete')}</div></div></section>
<main><div class="num"><div><b>43</b><span class="ar">معيار</span><span class="en">standards</span></div><div><b>729</b><span class="ar">سؤال MCQ</span><span class="en">MCQs</span></div><div><b>34</b><span class="ar">سؤال طويل</span><span class="en">long questions</span></div><div><b>10</b><span class="ar">امتحان تجريبي</span><span class="en">mock exams</span></div></div>
<h2><span class="ar">المميزات</span><span class="en">Features</span></h2><div class="grid">{cards}</div>
<h2 id="download"><span class="ar">حمّل التطبيق</span><span class="en">Get the app</span></h2><div class="grid">
<div class="card"><h3><span class="ar">🤖 أندرويد</span><span class="en">🤖 Android</span></h3>
<p class="ar">حمّل ملف التثبيت (APK) دلوقتي. نسخة Google Play قيد المراجعة، وأول ما تتقبل هيتضاف لينك المتجر هنا.</p><p class="en">Download the installer (APK) now. The Google Play listing is under review; the store link will be added here once approved.</p>
<a class="btn g" href="{APK}"><span class="ar">⬇ حمّل نسخة أندرويد (APK)</span><span class="en">⬇ Download for Android (APK)</span></a>{playbtn}
<ol class="steps ar"><li>افتح ملف itqan-ifrs.apk من التحميلات بعد ما يخلّص.</li><li>اسمح بالتثبيت من المتصفح لو الجهاز سأل (Install unknown apps).</li><li>افتح التطبيق وابدأ بأي معيار، أو جرّب التحدي اليومي. التحديثات بتتثبت فوق النسخة القديمة من نفس الرابط.</li></ol>
<ol class="steps en"><li>Open itqan-ifrs.apk from your downloads once it finishes.</li><li>Allow installs from your browser if the phone asks (Install unknown apps).</li><li>Open the app and start with any standard, or try the daily challenge. Updates install over the old version from the same link.</li></ol></div>
<div class="card"><h3><span class="ar">🍏 آيفون</span><span class="en">🍏 iPhone</span></h3>
<p class="ar">على الآيفون التطبيق بيشتغل من Safari ويتثبت على الشاشة الرئيسية زي أي تطبيق، من غير App Store:</p><p class="en">On iPhone the app runs from Safari and installs on your Home Screen like any app, no App Store needed:</p>
<ol class="steps ar"><li>افتح <a href="{APP}">itqan-ifrs.com</a> في متصفح Safari (لازم Safari مش متصفح تاني).</li><li>اضغط زر المشاركة (مربع ومنه سهم لفوق) في شريط Safari.</li><li>اختار «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).</li><li>اضغط «إضافة». أيقونة إتقان هتظهر على شاشتك وتفتح التطبيق كامل الشاشة ويشتغل أوفلاين.</li></ol>
<ol class="steps en"><li>Open <a href="{APP}">itqan-ifrs.com</a> in Safari (it must be Safari, not another browser).</li><li>Tap the Share button (a square with an arrow pointing up) in the Safari bar.</li><li>Choose "Add to Home Screen".</li><li>Tap "Add". The Itqan icon appears on your Home Screen and opens the app full screen, working offline.</li></ol>
<a class="btn g" href="{APP}"><span class="ar">افتح التطبيق في Safari</span><span class="en">Open the app in Safari</span></a></div></div>
<h2 id="support"><span class="ar">⭐ ادعم الموقع والتطبيق</span><span class="en">⭐ Support the site and app</span></h2>
<div class="card supcard"><p class="ar">إتقان IFRS <b>مجاني</b> وسيفضل مجاني للكل. دعمك التطوعي بيساعدنا <b>نستمر في تطوير الموقع والتطبيق بشكل دائم</b>. تقدر تدعمنا بـ:</p><p class="en">Itqan IFRS is <b>free</b> and will stay free for everyone. Your voluntary support helps us <b>keep developing the site and app permanently</b>. You can support us by:</p>
<ol class="steps ar"><li>مشاركة التطبيق مع زمايلك وصحابك المحاسبين — الدال على الخير كفاعله.</li><li>تقييم التطبيق وإرسال رأيك أو اقتراحك على الإيميل.</li><li>للقادرين: دعم مالي <b>تطوعي</b> لاستمرار تطوير الموقع بشكل دائم، على الحساب البنكي التالي — وجزاك الله خيرًا.</li></ol>
<ol class="steps en"><li>Sharing the app with your accountant friends and colleagues.</li><li>Rating the app and emailing us your feedback or suggestions.</li><li>For those able: <b>voluntary</b> financial support so the site keeps being developed permanently, to the bank account below — never required to use the app. Thank you.</li></ol>
<div class="bankrow"><div><div class="lbl"><span class="ar">اسم المستفيد</span><span class="en">Beneficiary</span></div><div class="val">السيد ابراهيم السيد اسماعيل</div></div></div>
<div class="bankrow"><div><div class="lbl"><span class="ar">البنك</span><span class="en">Bank</span></div><div class="val"><span class="ar">مصرف الراجحي</span><span class="en">Al Rajhi Bank</span></div></div></div>
<div class="bankrow"><div><div class="lbl"><span class="ar">رقم الحساب</span><span class="en">Account number</span></div><div class="val" dir="ltr">077010010006080450838</div></div><button class="cpb" data-v="077010010006080450838"><span class="ar">نسخ</span><span class="en">Copy</span></button></div>
<div class="bankrow"><div><div class="lbl"><span class="ar">رقم الآيبان (IBAN)</span><span class="en">IBAN</span></div><div class="val" dir="ltr">SA62 8000 0856 6080 1045 0838</div></div><button class="cpb" data-v="SA62 8000 0856 6080 1045 0838"><span class="ar">نسخ</span><span class="en">Copy</span></button></div>
<div class="bankrow"><div><div class="lbl"><span class="ar">كود السويفت (SWIFT)</span><span class="en">SWIFT code</span></div><div class="val" dir="ltr">RJHISARI</div></div><button class="cpb" data-v="RJHISARI"><span class="ar">نسخ</span><span class="en">Copy</span></button></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn g" id="shsite" style="border:0;cursor:pointer"><span class="ar">مشاركة التطبيق</span><span class="en">Share the app</span></button><a class="btn w" style="background:var(--teal);color:#fff" href="mailto:elsayedi870@gmail.com"><span class="ar">ابعت رأيك بالإيميل</span><span class="en">Email your feedback</span></a></div>
<div id="cpmsg" style="color:var(--teal);font-weight:700;min-height:20px;margin-top:6px"></div></div>
@@SUPJS@@
<h2><span class="ar">أحدث المقالات</span><span class="en">Latest articles</span></h2><div id="arts" class="grid"></div>
@@ARTJS@@
<p class="note"><span class="ar">ملحوظة: التطبيق للمذاكرة ومش بديل عن النص الرسمي للمعايير. مفيش اختبارات رسمية أو أسئلة ماضية منسوخة.</span><span class="en">Note: this is a study aid, not a replacement for the official standards. No official papers or past questions are copied.</span></p></main>'''
ARTJS='''<script>fetch('articles/articles.json').then(function(r){return r.json()}).then(function(a){var L=document.documentElement.lang;document.getElementById('arts').innerHTML=a.slice(0,3).map(function(x){return '<a class="card" style="text-decoration:none" href="articles/'+x.slug+'.html"><h3>'+(L==='ar'?x.ta:x.te)+'</h3><p>'+(L==='ar'?x.da:x.de)+'</p></a>'}).join('')}).catch(function(){})</script>'''
SUPJS='''<script>document.querySelectorAll('.cpb').forEach(function(b){b.onclick=async function(){try{await navigator.clipboard.writeText(b.dataset.v);var m=document.getElementById('cpmsg');m.textContent=document.documentElement.lang==='ar'?'تم النسخ ✓':'Copied ✓';setTimeout(function(){m.textContent=''},1600)}catch(e){}}});
document.getElementById('shsite').onclick=function(){var t=(document.documentElement.lang==='ar'?'تطبيق إتقان IFRS لمذاكرة معايير التقارير المالية الدولية بالعربي والإنجليزي — مجاني: ':'Itqan IFRS - free IFRS/IAS study app in Arabic and English: ')+'https://itqan-ifrs.com';if(navigator.share){navigator.share({title:'Itqan IFRS',text:t,url:'https://itqan-ifrs.com'}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(t);var m=document.getElementById('cpmsg');m.textContent=document.documentElement.lang==='ar'?'تم نسخ الرابط ✓':'Link copied ✓';setTimeout(function(){m.textContent=''},1600)}};</script>'''
body=body.replace('@@ARTJS@@',ARTJS).replace('@@SUPJS@@',SUPJS)
page('index.html','إتقان IFRS | مذاكرة معايير IFRS بالعربي والإنجليزي','Itqan IFRS | Study IFRS and IAS in Arabic and English',body,'','تطبيق مجاني لمذاكرة IFRS وIAS','Free app to study IFRS and IAS')

# ---------- articles ----------
A=json.load(open(os.path.join(D,'articles','articles.json'),encoding='utf-8'))
for x in A:
    src=open(os.path.join(D,'articles','src',x['slug']+'.json'),encoding='utf-8').read();c=json.loads(src)
    def blocks(l):
        o=''
        for b in c[l]:
            if b[0]=='h':o+=f'<h2>{html.escape(b[1])}</h2>'
            elif b[0]=='p':o+=f'<p>{html.escape(b[1])}</p>'
            elif b[0]=='l':o+='<ul>'+''.join(f'<li>{html.escape(i)}</li>' for i in b[1])+'</ul>'
            elif b[0]=='x':o+=f'<div class="card" style="background:#eef7f6"><b>{html.escape(b[1])}</b><br>{html.escape(b[2])}</div>'
        return o
    bd=f'''<main><article class="p"><div class="ar"><h1>{html.escape(x['ta'])}</h1>{blocks('ar')}</div><div class="en"><h1>{html.escape(x['te'])}</h1>{blocks('en')}</div>
<hr><p><span class="ar">عايز تتدرب؟ التطبيق فيه أسئلة وأمثلة لـ {html.escape(x['std'])}.</span><span class="en">Want to practice? The app has questions and worked examples for {html.escape(x['std'])}.</span> <a href="{APK}"><span class="ar">حمّل التطبيق</span><span class="en">Get the app</span></a></p>
<p style="font-size:13px;color:#667"><span class="ar">مقال تعليمي مبسّط من تأليفنا. راجع نص المعيار الرسمي.</span><span class="en">A simplified original study article. Check the official standard.</span></p></article></main>'''
    page('articles/'+x['slug']+'.html',x['ta'],x['te'],bd,'../',x['da'],x['de'])
li=''.join(f'<a class="card" style="text-decoration:none;display:block;margin:10px 0" href="{x["slug"]}.html"><h3><span class="ar">{html.escape(x["ta"])}</span><span class="en">{html.escape(x["te"])}</span></h3><p class="ar">{html.escape(x["da"])}</p><p class="en">{html.escape(x["de"])}</p></a>' for x in A)
page('articles/index.html','مقالات عن معايير IFRS','Articles on IFRS standards',f'<main><h1><span class="ar">مقالات</span><span class="en">Articles</span></h1>{li}</main>','../')

# ---------- legal ----------
priv_ar='''<h1>سياسة الخصوصية</h1><p>آخر تحديث: ديسمبر 2026.</p><h2>اللي بنحفظه على جهازك</h2><p>تقدمك ونقاطك وإجاباتك بتتحفظ على جهازك فقط (localStorage).</p><h2>المنافسة</h2><p>لو استخدمت المنافسة، بنعمل لك حساب مجهول في Firebase (Google) ونحفظ اسم العرض اللي كتبته ونقاطك ونتائج التحديات. مفيش إيميل ولا رقم تليفون. الاسم والنقاط بيظهروا للاعبين التانيين.</p><h2>الحساب بالإيميل (اختياري)</h2><p>لو سجلت بإيميل، بنحفظ الإيميل وتقدمك علشان نزامنه بين أجهزتك عن طريق Firebase.</p><h2>الإعلانات</h2><p>ممكن يظهر في التطبيق والموقع إعلانات من Google (AdMob أو AdSense). جوجل ممكن تستخدم معرّف الإعلانات أو كوكيز لعرض إعلانات مناسبة، وتقدر تتحكم فيها من إعدادات جهازك أو إعدادات إعلانات جوجل. المذاكرة نفسها بتشتغل من غير إنترنت ومن غير إعلانات.</p><h2>حذف بياناتك</h2><p>تواصل معنا من صفحة GitHub وهنحذف اسمك ونقاطك من المنافسة. مسح بيانات التطبيق بيمسح التقدم المحلي.</p>'''
priv_en='''<h1>Privacy policy</h1><p>Last updated: December 2026.</p><h2>Stored on your device</h2><p>Your progress, points and answers are saved on your device only (localStorage).</p><h2>Competition</h2><p>If you use the Compete features, we create an anonymous Firebase (Google) account and store the display name you type, your points and challenge results. No email or phone number is needed. Your name and points are visible to other players.</p><h2>Email account (optional)</h2><p>If you register with an email, we store the email and your progress to sync it across your devices using Firebase.</p><h2>Ads</h2><p>The app and this site may show Google ads (AdMob or AdSense). Google may use an advertising ID or cookies to show relevant ads; you can control this in your device settings or Google ad settings. Studying itself works offline and without ads.</p><h2>Deleting your data</h2><p>Contact us through our GitHub page and we will remove your name and points from the competition. Clearing the app data removes local progress.</p>'''
page('privacy.html','سياسة الخصوصية','Privacy policy',f'<main><article class="p"><div class="ar">{priv_ar}</div><div class="en">{priv_en}</div></article></main>','')
ab_ar='<h1>عن التطبيق</h1><p>إتقان IFRS تطبيق مذاكرة مجاني لمعايير التقارير المالية الدولية بالعربي والإنجليزي، مبني لمحاسبين وطلبة بيذاكروا للامتحانات المهنية. كل الشرح والأمثلة والأسئلة من تأليفنا، ومش منسوخة من أي كتاب أو ناشر.</p><p>التطبيق للمذاكرة ومش بديل عن نص المعايير الرسمي. لو لقيت خطأ، قولنا من صفحة GitHub وهنصلحه.</p>'
ab_en='<h1>About</h1><p>Itqan IFRS is a free study app for International Financial Reporting Standards in Arabic and English, built for accountants and students preparing for professional exams. All explanations, examples and questions are our own and are not copied from any book or publisher.</p><p>It is a study aid, not a replacement for the official standards. If you find a mistake, tell us on our GitHub page and we will fix it.</p>'
page('about.html','عن التطبيق','About',f'<main><article class="p"><div class="ar">{ab_ar}</div><div class="en">{ab_en}</div></article></main>','')
open(os.path.join(D,'site.css'),'w').write(CSS);open(os.path.join(D,'site.js'),'w').write(JS)
print('built')
