#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the English tree (site/en/) from the bilingual Arabic pages in site/.

Every page under site/ is written with Arabic/English pairs
(<span class="ar">..</span><span class="en">..</span>). This script writes a
real English URL for each page: same layout, Arabic removed, English kept,
lang/dir set to English, English title and description, canonical and
hreflang links pointing at the counterpart page.

Run: python3 site/build_en.py
"""
import os, re, html
from html.parser import HTMLParser

D = os.path.dirname(os.path.abspath(__file__))
BASE = 'https://itqan-ifrs.com/site/'
VOID = {'br', 'img', 'hr', 'meta', 'link', 'input', 'source', 'area', 'base', 'col', 'embed', 'param', 'track', 'wbr'}

# Values that only exist in Arabic on the source page and have a fixed English form.
FIXED = {
    'السيد ابراهيم السيد اسماعيل': 'Elsayed Ibrahim Elsayed Ismail',
    'إتقان IFRS': 'Itqan IFRS',
    'قاموس المصطلحات المحاسبية': 'Accounting glossary',
    'دفاتر': 'Dafatir',
    'ابحث عن مصطلح...': 'Search for a term...',
    'ابحث عن مصطلح': 'Search for a term',
    'International Standards in Arabic': 'IFRS and IAS study app',
    '<span>عام</span>': '<span>General</span>',
    'مقالات': 'Articles',
}

HEAD_EXTRA = ('<link rel="alternate" hreflang="ar" href="{ar}">'
              '<link rel="alternate" hreflang="en" href="{en}">'
              '<link rel="alternate" hreflang="x-default" href="{ar}">'
              '<meta property="og:type" content="website">'
              '<meta property="og:site_name" content="Itqan IFRS">'
              '<meta property="og:locale" content="en_US">'
              '<meta property="og:locale:alternate" content="ar_SA">'
              '<meta property="og:url" content="{en}">'
              '<meta property="og:title" content="{title}">'
              '<meta property="og:description" content="{desc}">')



# English titles and descriptions that read better than the literal translation.
TITLE_EN = {
    'index.html': 'Itqan IFRS — free IFRS and IAS study app with worked examples and quizzes',
    'about.html': 'About Itqan IFRS — a free IFRS and IAS study app',
}
DESC_EN = {
    'index.html': 'Study every IFRS and IAS standard in plain English: a short summary, a concept tree and worked examples with journal entries for each standard, 700+ explained multiple-choice questions, 25-mark exam questions and full mock exams on a 3h15 timer. Free, works offline.',
    'about.html': 'Itqan IFRS is a free study app for International Financial Reporting Standards in Arabic and English, written for accountants and students preparing for professional exams.',
    'faq.html': 'Answers to common questions about the Itqan IFRS app and IFRS standards: download, offline use, calculators, and the difference between IFRS and IAS.',
}


ASSET_EXT = ('.css', '.js', '.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif', '.pdf', '.json', '.ico', '.xml', '.txt')


def fix_asset(v, depth):
    """The English page sits one directory deeper, so assets need one more ../."""
    if not v or '://' in v or v.startswith(('/', '#', 'mailto:', 'tel:', 'data:')):
        return v
    path = v.split('?')[0].split('#')[0]
    if path.endswith('.html') or path == '':
        return v
    if path.endswith(ASSET_EXT) or path.split('/')[0] in ('img', 'pdfs', 'assets'):
        return '../' + v
    return v


def split_desc(content):
    """Source description is "Arabic | English". Keep the English half."""
    if ' | ' in content:
        return content.split(' | ')[-1].strip()
    return content.strip()


class EN(HTMLParser):
    def __init__(self, relpath):
        super().__init__(convert_charrefs=True)
        self.rel = relpath                      # e.g. 'faq.html' or 'articles/x.html'
        self.out = []
        self.stack = []                         # list of (tag, dropped)
        self.drop = 0                           # depth inside a dropped .ar subtree
        self.skip_title = False
        self.skip = 0                           # inside script/style
        self.title_en = TITLE_EN.get(relpath, '')
        self.desc_en = DESC_EN.get(relpath, '')
        self.canon_en = ''
        self.depth = relpath.count("/") + 1
        self.lang_stack = []
        self.ar = 0
        self.en = 0

    # ---- helpers ----
    def attrs_str(self, attrs):
        parts = []
        for k, v in attrs:
            if v is None:
                parts.append(k)
            else:
                parts.append('%s="%s"' % (k, html.escape(v, quote=True)))
        return (' ' + ' '.join(parts)) if parts else ''

    def emit(self, s):
        if not self.drop:
            self.out.append(s)

    # ---- tags ----
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        cls = (d.get('class') or '').split()
        if tag in ('script', 'style'):
            self.skip += 1
        if tag in VOID:
            if tag == 'meta' and (d.get('name') == 'description'):
                self.desc_en = DESC_EN.get(self.rel) or split_desc(d.get('content') or '')
                self.emit('<meta name="description" content="%s">' % html.escape(self.desc_en, quote=True))
                return
            if tag == 'link' and d.get('rel') == 'canonical':
                return                      # replaced in head-close
            if tag == 'link' and d.get('rel') == 'alternate':
                return                      # regenerated in head-close
            attrs = [(k, fix_asset(v, self.depth) if k in ('src', 'href', 'data-src', 'poster') and v else v) for k, v in attrs]
            self.emit('<%s%s>' % (tag, self.attrs_str(attrs)))
            return
        if 'ar' in cls:
            self.drop += 1
            self.stack.append((tag, True))
            self.lang_stack.append('ar')
            return
        if tag == 'html':
            a = [(k, v) for k, v in attrs if k not in ('lang', 'dir', 'data-lang')]
            a = [('lang', 'en'), ('dir', 'ltr'), ('data-lang', 'en')] + a
            self.emit('<html%s>' % self.attrs_str(a))
            self.stack.append((tag, False))
            self.lang_stack.append(None)
            return
        if tag == 'title':
            self.title_en = TITLE_EN.get(self.rel) or d.get('data-en') or ''
            self.skip_title = True
            self.stack.append((tag, False))
            self.lang_stack.append(None)
            self.emit('<title>%s</title>' % html.escape(self.title_en))
            return
        if 'en' in cls:
            a = [(k, v) for k, v in attrs if not (k == 'class' and 'en' in (v or '').split())]
            cls2 = [c for c in cls if c != 'en']
            a = [(k, v) for k, v in a if k != 'class']
            if cls2:
                a.append(('class', ' '.join(cls2)))
            self.emit('<%s%s>' % (tag, self.attrs_str(a)))
            self.stack.append((tag, False))
            self.lang_stack.append('en')
            return
        attrs = [(k, fix_asset(v, self.depth) if k in ('src', 'href', 'data-src', 'poster') and v else v) for k, v in attrs]
        self.emit('<%s%s>' % (tag, self.attrs_str(attrs)))
        self.stack.append((tag, False))
        self.lang_stack.append(None)

    def handle_startendtag(self, tag, attrs):
        self.emit('<%s%s/>' % (tag, self.attrs_str(attrs)))

    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.skip = max(0, self.skip - 1)
        if tag in VOID:
            return
        if not self.stack:
            return
        t, dropped = self.stack.pop()
        if self.lang_stack:
            self.lang_stack.pop()
        if dropped:
            self.drop = max(0, self.drop - 1)
            return
        if tag == 'title':
            self.skip_title = False
            return
        if tag == 'head':
            ar = BASE + self.rel
            en = BASE + 'en/' + self.rel
            self.out.append('<link rel="canonical" href="%s">' % en)
            self.out.append(HEAD_EXTRA.format(ar=ar, en=en,
                                              title=html.escape(self.title_en, quote=True),
                                              desc=html.escape(self.desc_en, quote=True)))
        self.emit('</%s>' % tag)

    def handle_data(self, data):
        t = data.strip()
        if t and not self.skip and self.lang_stack:
            if 'ar' in self.lang_stack:
                self.ar += len(t)
            elif 'en' in self.lang_stack:
                self.en += len(t)
        if self.skip_title or self.drop:
            return
        if self.skip:                       # script / style: keep verbatim
            self.out.append(data)
            return
        self.emit(html.escape(data, quote=False))

    def handle_entityref(self, name):
        self.emit('&%s;' % name)

    def handle_charref(self, name):
        self.emit('&#%s;' % name)


def convert(src, relpath):
    p = EN(relpath)
    p.feed(open(src, encoding='utf-8').read())
    p.close()
    out = ''.join(p.out)
    for a, b in FIXED.items():
        out = out.replace(a, b)
    # English app screenshots in the hero, not the Arabic ones
    for shot in ('home', 'std', 'quiz', 'compete'):
        out = out.replace('img/%s.png' % shot, 'img/en-%s.png' % shot)
    # the language switch becomes a link to the Arabic page
    out = out.replace('<button class="lang" id="lg">English</button>',
                      '<a class="lang" id="lg" href="../%s?lang=ar">عربي</a>' % relpath)
    return out


AR_RE = re.compile(r'[\u0600-\u06FF]')


def coverage(src):
    """Rough language balance of a source page: (arabic chars, english chars)."""
    a = EN(src)
    a.feed(open(src, encoding='utf-8').read())
    return a.ar, a.en


def main():
    pages = []
    for root, dirs, files in os.walk(D):
        dirs[:] = [x for x in dirs if x not in ('en', 'src', '__pycache__')]
        for f in files:
            if f.endswith('.html'):
                pages.append(os.path.relpath(os.path.join(root, f), D).replace(os.sep, '/'))
    pages.sort()
    written, skipped = 0, []
    for rel in pages:
        src = os.path.join(D, rel)
        dst = os.path.join(D, 'en', rel)
        ar, en = coverage(src)
        out = convert(src, rel)
        # only ship a page in English when the source really has an English version
        arabic_left = len(AR_RE.findall(re.sub(r'<script.*?</script>', '', out, flags=re.S))) - 6  # the عربي switch label
        if arabic_left > 30 or (ar > 200 and en < ar * 0.6):
            skipped.append(rel)
            # never delete a published English page: a page that exists is a live URL.
            # keep the existing file and report it so the source can be completed instead.
            continue
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        open(dst, 'w', encoding='utf-8').write(out)
        written += 1
    print('wrote %d English pages under site/en/; skipped %d without a full English version%s'
          % (written, len(skipped), (': ' + ', '.join(skipped[:8]) + (' ...' if len(skipped) > 8 else '')) if skipped else ''))
    sync_sitemap()


def sync_sitemap():
    """Keep the English URLs in sitemap.xml in step with the pages that exist."""
    sm = os.path.join(D, '..', 'sitemap.xml')
    if not os.path.exists(sm):
        return
    s = open(sm, encoding='utf-8').read()
    s = re.sub(r'\s*<url><loc>https://itqan-ifrs\.com/site/en/[^<]*</loc>[^<]*</url>', '', s)
    lines = []
    for root, dirs, files in os.walk(os.path.join(D, 'en')):
        for f in sorted(files):
            if f.endswith('.html'):
                rel = os.path.relpath(os.path.join(root, f), os.path.join(D, 'en')).replace(os.sep, '/')
                lines.append('  <url><loc>https://itqan-ifrs.com/site/en/%s</loc><lastmod>2026-12-14</lastmod><priority>0.7</priority></url>' % rel)
    s = s.replace('</urlset>', '\n'.join(lines) + '\n</urlset>')
    open(sm, 'w', encoding='utf-8').write(s)
    print('sitemap: %d English URLs' % len(lines))


if __name__ == '__main__':
    main()
