#!/usr/bin/env python3
"""مولّد صفحات «الشرح المفصل» لمعايير إتقان IFRS.
يقرأ ملفات JSON من explain/data ويطلع صفحات HTML ثنائية اللغة (عربي/إنجليزي).
كل المحتوى أصلي مكتوب للمشروع — لا نسخ من مواد ACCA/BPP.

usage: python3 explain/gen.py            # يبني كل الملفات في explain/data
       python3 explain/gen.py ifrs15     # يبني ملف واحد
"""
import json, os, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, 'data')

def esc(t):
    return html.escape(t, quote=False)

def lang_block(kind, items):
    """يلف محتوى لغة واحدة في div.ar أو div.en"""
    return '<div class="%s">%s</div>' % (kind, items)

def render_blocks(blocks):
    out = []
    for b in blocks:
        t = b.get('t')
        if t == 'p':
            out.append('<p>%s</p>' % esc(b['x']))
        elif t == 'ul':
            out.append('<ul>%s</ul>' % ''.join('<li>%s</li>' % esc(i) for i in b['x']))
        elif t == 'ol':
            out.append('<ol>%s</ol>' % ''.join('<li>%s</li>' % esc(i) for i in b['x']))
        elif t == 'h3':
            out.append('<h3>%s</h3>' % esc(b['x']))
        elif t == 'note':
            out.append('<div class="note">%s</div>' % esc(b['x']))
        elif t == 'tree':
            out.append(render_tree(b['x']))
        elif t == 'table':
            head = ''.join('<th>%s</th>' % esc(h) for h in b['head'])
            rows = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % esc(c) for c in r) for r in b['rows'])
            out.append('<div class="tw"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (head, rows))
        elif t == 'calc':
            out.append('<div class="calc">%s</div>' % ''.join('<div class="cl"><span>%s</span><b>%s</b></div>' % (esc(a), esc(v)) for a, v in b['x']))
        elif t == 'je':
            rows = ''.join('<tr><td>%s</td><td class="dr">%s</td><td class="cr">%s</td></tr>' % (esc(d), esc(a), esc(c)) for d, a, c in b['x'])
            out.append('<div class="tw"><table class="je"><thead><tr><th></th><th>Dr</th><th>Cr</th></tr></thead><tbody>%s</tbody></table></div>' % rows)
        else:
            raise SystemExit('unknown block: %r' % t)
    return '\n'.join(out)

def render_tree(nodes):
    lis = []
    for n in nodes:
        kids = ''
        if n.get('c'):
            kids = render_tree(n['c'])
        lis.append('<li><span class="tn">%s</span>%s</li>' % (esc(n['t']), kids))
    return '<ul class="tree">%s</ul>' % ''.join(lis)

SECTIONS = [
    ('idea',     'الفكرة من الأساس', 'The idea from first principles'),
    ('tree',     'شجرة المفاهيم', 'Concept map'),
    ('clauses',  'كل بنود المعيار بند بند', 'Every clause of the standard, one by one'),
    ('steps',    'المعالجة خطوة بخطوة', 'Working through it, step by step'),
    ('examples', 'أمثلة محلولة بالأرقام', 'Worked examples with numbers'),
    ('mistakes', 'أخطاء الامتحان المتكررة', 'Exam mistakes that repeat'),
]

def section_html(key, d):
    ar_blocks = d['ar'].get(key, [])
    en_blocks = d['en'].get(key, [])
    if not ar_blocks and not en_blocks:
        return ''
    i = [s[0] for s in SECTIONS].index(key)
    ar_title, en_title = SECTIONS[i][1], SECTIONS[i][2]
    return """
<section class="sec" id="%(key)s">
  <h2><span class="ar">%(art)s</span><span class="en">%(ent)s</span></h2>
  <div class="ar">%(arb)s</div>
  <div class="en">%(enb)s</div>
</section>""" % dict(key=key, art=ar_title, ent=en_title,
                     arb=render_blocks(ar_blocks), enb=render_blocks(en_blocks))

def page(d):
    chips = ''.join('<a class="chip" href="#%s"><span class="ar">%s</span><span class="en">%s</span></a>' % (k, a, e) for k, a, e in SECTIONS)
    body = ''.join(section_html(k, d) for k, _, _ in SECTIONS)
    return """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title data-ar="%(ar_full)s — شرح مفصل | إتقان IFRS" data-en="%(en_full)s — Deep explanation | Itqan IFRS">%(ar_full)s — شرح مفصل | إتقان IFRS</title>
<meta name="description" content="%(ar_desc)s">
<link rel="canonical" href="https://itqan-ifrs.com/explain/%(slug)s.html">
<link rel="icon" href="../icon-192.png"><link rel="stylesheet" href="explain.css">
</head><body>
<header class="top"><div class="nav">
 <a class="brand" href="index.html"><img src="../icon-192.png" alt=""><span class="ar">إتقان IFRS</span><span class="en">Itqan IFRS</span></a>
 <span class="sp"></span>
 <a class="l" href="index.html"><span class="ar">كل الشروح</span><span class="en">All deep dives</span></a>
 <a class="l" href="../"><span class="ar">التطبيق</span><span class="en">App</span></a>
 <button class="lang" id="lg">English</button>
 <button class="lang pb" id="pb" type="button"><span class="ar">تحميل PDF</span><span class="en">Save as PDF</span></button>
</div></header>
<main>
 <div class="crumb"><span class="ar">شرح مفصل</span><span class="en">Deep dive</span> · %(id)s</div>
 <h1><span class="ar">%(ar_title)s</span><span class="en">%(en_title)s</span></h1>
 <p class="sub"><b>%(id)s</b> — <span class="ar">%(ar_sub)s</span><span class="en">%(en_sub)s</span></p>
 <p class="pdfhint"><span class="ar">للطباعة أو الحفظ PDF: اضغط «تحميل PDF» واختار «حفظ كـ PDF» — التنسيق مضبوط على ورق A4 بدون قوائم وأزرار.</span><span class="en">To print or save as PDF: press "Save as PDF" and choose "Save as PDF" — the layout is set for A4 with no menus or buttons.</span></p>
 <nav class="chips">%(chips)s</nav>
 %(body)s
 <div class="cta"><span class="ar">عايز تختبر نفسك في المعيار ده؟ افتح التطبيق وابدأ أسئلة %(id)s.</span><span class="en">Want to test yourself on this standard? Open the app and start the %(id)s questions.</span> <a class="btn" href="../"><span class="ar">افتح التطبيق</span><span class="en">Open the app</span></a></div>
<div class="printfoot"><span class="ar">من إعداد شبكة إتقان — المحاسب: السيد إبراهيم</span><span class="en">Prepared by Itqan Network — Accountant: Elsayed Ibrahim</span></div>
 <p class="fine"><span class="ar">محتوى أصلي مكتوب لـ إتقان IFRS — مش منقول من مواد ACCA أو BPP أو أي مادة محمية. المعايير نفسها صادرة عن IASB ومتاحة للاطلاع العام.</span><span class="en">Original content written for Itqan IFRS — not copied from ACCA, BPP or any copyrighted study material. The standards themselves are issued by the IASB and publicly available.</span></p>
</main>
<footer><div class="in"><span class="ar">إتقان IFRS — مجاني دائماً.</span><span class="en">Itqan IFRS — free, always.</span></div></footer>
<script>
document.getElementById('pb').onclick=function(){window.print();};
(function(){
 var K='itqan_explain_lang';
 function set(l){document.documentElement.lang=l;document.documentElement.dir=(l==='ar'?'rtl':'ltr');
  var b=document.getElementById('lg'); if(b)b.textContent=(l==='ar'?'English':'العربية');
  var t=document.querySelector('title'); if(t&&t.dataset[l])t.textContent=t.dataset[l];
  try{localStorage.setItem(K,l);}catch(e){}}
 document.getElementById('lg').onclick=function(){set(document.documentElement.lang==='ar'?'en':'ar');};
 var s='ar'; try{s=localStorage.getItem(K)||'ar';}catch(e){}
 set(s);
})();
</script>
<script src="https://elsayed1334.github.io/ads/ads.js?v=2" defer></script>
</body></html>
""" % dict(ar_full=d['ar_full'], en_full=d['en_full'], ar_desc=d['ar_desc'], slug=d['slug'],
           id=d['id'], ar_title=d['ar_title'], en_title=d['en_title'], ar_sub=d['ar_sub'], en_sub=d['en_sub'],
           chips=chips, body=body)

def all_page(items):
    parts = []
    for n, d in enumerate(items):
        body = ''.join(section_html(k, d) for k, _, _ in SECTIONS)
        parts.append('<section class="std%s"><h1><b>%s</b> — <span class="ar">%s</span><span class="en">%s</span></h1>%s</section>' % (
            '' if n == 0 else ' brk', d['id'], d['ar_title'], d['en_title'], body))
    return """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>كل الشروح المفصلة — ملف واحد | إتقان IFRS</title>
<link rel="icon" href="../icon-192.png"><link rel="stylesheet" href="explain.css"></head><body class="allpage">
<header class="top"><div class="nav"><a class="brand" href="index.html"><img src="../icon-192.png" alt=""><span class="ar">إتقان IFRS</span><span class="en">Itqan IFRS</span></a><span class="sp"></span><a class="l" href="index.html"><span class="ar">كل الشروح</span><span class="en">All deep dives</span></a><button class="lang" id="lg">English</button><button class="lang pb" id="pb" type="button"><span class="ar">تحميل PDF</span><span class="en">Save as PDF</span></button></div></header>
<main>
 <p class="pdfhint"><span class="ar">ده ملف واحد فيه كل الشروح (%d معيار). اضغط «تحميل PDF» واختار «حفظ كـ PDF» — كل معيار يبدأ في صفحة جديدة على ورق A4.</span><span class="en">One file with every deep dive (%d standards). Press "Save as PDF" and choose "Save as PDF" — each standard starts on a new A4 page.</span></p>
 %s
<div class="printfoot"><span class="ar">من إعداد شبكة إتقان — المحاسب: السيد إبراهيم</span><span class="en">Prepared by Itqan Network — Accountant: Elsayed Ibrahim</span></div>
</main>
<footer><div class="in"><span class="ar">إتقان IFRS — مجاني دائماً.</span><span class="en">Itqan IFRS — free, always.</span></div></footer>
<script>document.getElementById('pb').onclick=function(){window.print();};(function(){var K='itqan_explain_lang';function set(l){document.documentElement.lang=l;document.documentElement.dir=(l==='ar'?'rtl':'ltr');var b=document.getElementById('lg');if(b)b.textContent=(l==='ar'?'English':'العربية');try{localStorage.setItem(K,l);}catch(e){}}document.getElementById('lg').onclick=function(){set(document.documentElement.lang==='ar'?'en':'ar');};var s='ar';try{s=localStorage.getItem(K)||'ar';}catch(e){}set(s);})();</script>
<script src="https://elsayed1334.github.io/ads/ads.js?v=2" defer></script>
</body></html>""" % (len(items), len(items), ''.join(parts))

def index_page(items):
    cards = ''.join("""<a class="card" href="%(slug)s.html"><b>%(id)s</b><span class="ar">%(ar)s</span><span class="en">%(en)s</span><em class="ar">%(arn)d أقسام</em><em class="en">%(enn)d sections</em></a>""" % dict(
        slug=i['slug'], id=i['id'], ar=i['ar_title'], en=i['en_title'],
        arn=sum(1 for k, _, _ in SECTIONS if i['ar'].get(k)), enn=sum(1 for k, _, _ in SECTIONS if i['en'].get(k))) for i in items)
    return """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>الشرح المفصل للمعايير | إتقان IFRS</title>
<meta name="description" content="شرح مفصل لكل معيار: الفكرة، شجرة المفاهيم، المعالجة خطوة بخطوة، أمثلة محلولة، وأخطاء الامتحان — عربي وإنجليزي.">
<link rel="icon" href="../icon-192.png"><link rel="stylesheet" href="explain.css"></head><body>
<header class="top"><div class="nav"><a class="brand" href="index.html"><img src="../icon-192.png" alt=""><span class="ar">إتقان IFRS</span><span class="en">Itqan IFRS</span></a><span class="sp"></span><a class="l" href="../"><span class="ar">التطبيق</span><span class="en">App</span></a><button class="lang" id="lg">English</button></div></header>
<main>
 <h1><span class="ar">الشرح المفصل للمعايير</span><span class="en">Deep dives on the standards</span></h1>
 <p class="sub"><span class="ar">لكل معيار: الفكرة من الأساس، شجرة مفاهيم، المعالجة خطوة بخطوة (اعتراف، قياس، إفصاح)، أمثلة محلولة بالأرقام، وأخطاء الامتحان المتكررة.</span><span class="en">For every standard: the idea from first principles, a concept map, step-by-step treatment (recognition, measurement, disclosure), worked examples with numbers, and the exam mistakes that repeat.</span></p>
 <p class="pdfall"><a class="btnpdf" href="all.html"><span class="ar">تحميل كل الشروح في ملف PDF واحد (%d معيار)</span><span class="en">Download every deep dive as one PDF (%d standards)</span></a></p>
 <div class="grid">%s</div>
</main>
<footer><div class="in"><span class="ar">إتقان IFRS — مجاني دائماً.</span><span class="en">Itqan IFRS — free, always.</span></div></footer>
<script>(function(){var K='itqan_explain_lang';function set(l){document.documentElement.lang=l;document.documentElement.dir=(l==='ar'?'rtl':'ltr');var b=document.getElementById('lg');if(b)b.textContent=(l==='ar'?'English':'العربية');try{localStorage.setItem(K,l);}catch(e){}}document.getElementById('lg').onclick=function(){set(document.documentElement.lang==='ar'?'en':'ar');};var s='ar';try{s=localStorage.getItem(K)||'ar';}catch(e){}set(s);})();</script>
<script src="https://elsayed1334.github.io/ads/ads.js?v=2" defer></script>
</body></html>""" % (len(items), len(items), cards)

def sort_key(d):
    """ترتيب الفهرس: الإطار المفاهيمي، بعدين IFRS، بعدين IAS، بعدين IFRIC، وكل عائلة بأرقامها"""
    import re as _re
    m = _re.match(r'(IAS|IFRS|IFRIC|SIC)\s*(\d+)', d.get('id',''))
    fam = {'Conceptual Framework': 0, 'IFRS': 1, 'IAS': 2, 'IFRIC': 3, 'SIC': 4}
    if not m:
        return (0, 0, d.get('id',''))
    return (fam.get(m.group(1), 9), int(m.group(2)), d.get('id',''))

def validate_all():
    """يتأكد إن كل ملفات JSON سليمة قبل ما نكتب أي صفحة — ملف مكسور يوقف التوليد كله"""
    bad = []
    for f in sorted(os.listdir(DATA)):
        if not f.endswith('.json'):
            continue
        try:
            json.load(open(os.path.join(DATA, f), encoding='utf-8'))
        except Exception as e:
            bad.append('%s: %s' % (f, e))
    if bad:
        raise SystemExit('JSON غير سليم — التوليد اتوقف:\n' + '\n'.join(bad))

def main():
    want = sys.argv[1:] or None
    validate_all()
    items = []
    for f in sorted(os.listdir(DATA)):
        if not f.endswith('.json'):
            continue
        if want and f[:-5] not in want:
            continue
        d = json.load(open(os.path.join(DATA, f), encoding='utf-8'))
        out = os.path.join(HERE, d['slug'] + '.html')
        open(out, 'w', encoding='utf-8').write(page(d))
        items.append(d)
        print('built', out)
    if not want:
        items.sort(key=sort_key)
        open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(index_page(items))
        open(os.path.join(HERE, 'all.html'), 'w', encoding='utf-8').write(all_page(items))
        print('built all.html with', len(items), 'standards')
        print('built index.html with', len(items), 'standards')

if __name__ == '__main__':
    main()
