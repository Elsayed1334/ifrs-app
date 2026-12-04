/* Itqan IFRS — downloadable answer files (Excel calculations + Word theory), ACCA CBE style.
   No dependencies: minimal ZIP (stored) + OOXML writers, all client-side. */
(function(){
'use strict';
// ---------- utils ----------
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function b64(bytes){let s='';const CH=0x8000;for(let i=0;i<bytes.length;i+=CH){s+=String.fromCharCode.apply(null,bytes.subarray(i,i+CH))}return btoa(s)}
function utf8(s){return new TextEncoder().encode(s)}
function save(name,bytes,mime){
  if(window.Android&&typeof Android.saveFileB64==='function'){Android.saveFileB64(name,b64(bytes),mime);return}
  const blob=new Blob([bytes],{type:mime}),u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},4000);
}
// ---------- crc32 + zip (stored) ----------
const CT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c}return t})();
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CT[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zip(files){ // files: [{name, data:Uint8Array}]
  const out=[],cds=[];let off=0;
  const dt=((2026-1980)<<25)|(1<<21)|(1<<16); // 2026-01-01 00:00
  for(const f of files){
    const nb=utf8(f.name),crc=crc32(f.data),ln=f.data.length;
    const h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);
    h.setUint32(10,dt,true);h.setUint32(14,crc,true);h.setUint32(18,ln,true);h.setUint32(22,ln,true);h.setUint16(26,nb.length,true);
    out.push(new Uint8Array(h.buffer),nb,f.data);off+=30+nb.length+ln;
    const c=new DataView(new ArrayBuffer(46));
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);
    c.setUint32(12,dt,true);c.setUint32(16,crc,true);c.setUint32(20,ln,true);c.setUint32(24,ln,true);
    c.setUint16(28,nb.length,true);c.setUint32(42,off-30-nb.length-ln,true);
    cds.push(new Uint8Array(c.buffer),nb);
  }
  let cdLen=0;for(const c of cds)cdLen+=c.length;
  const e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);
  e.setUint32(12,cdLen,true);e.setUint32(16,off,true);
  return concat(out.concat(cds,[new Uint8Array(e.buffer)]));
}
function concat(parts){let n=0;for(const p of parts)n+=p.length;const r=new Uint8Array(n);let o=0;for(const p of parts){r.set(p,o);o+=p.length}return r}
// ---------- xlsx ----------
function colName(i){let s='';i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=(i-1-m)/26}return s}
function sheetXml(rows,widths){
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
  if(widths&&widths.length){x+='<cols>';widths.forEach((w,i)=>{x+='<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'});x+='</cols>'}
  x+='<sheetData>';
  rows.forEach((row,ri)=>{
    x+='<row r="'+(ri+1)+'">';
    row.forEach((cell,ci)=>{
      if(cell==null)return;
      const ref=colName(ci)+(ri+1),s=' s="'+(cell.s||0)+'"';
      if(cell.t==='n'){x+='<c r="'+ref+'"'+s+'><v>'+cell.v+'</v></c>'}
      else if(cell.t==='f'){x+='<c r="'+ref+'"'+s+'><f>'+esc(cell.f)+'</f><v>'+cell.v+'</v></c>'}
      else{x+='<c r="'+ref+'"'+s+' t="inlineStr"><is><t xml:space="preserve">'+esc(cell.v)+'</t></is></c>'}
    });
    x+='</row>';
  });
  return x+'</sheetData></worksheet>';
}
const STYLES='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
+'<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>'
+'<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B3B5B"/><bgColor indexed="64"/></patternFill></fill></fills>'
+'<borders count="1"><border/></borders>'
+'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
+'<cellXfs count="5">'
+'<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>'
+'<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>'
+'<xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>'
+'<xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
+'<xf numFmtId="3" fontId="1" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
+'</cellXfs></styleSheet>';
function xlsx(sheets){ // sheets:[{name,rows,widths}]
  const files=[
    {name:'[Content_Types].xml',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((s,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>')},
    {name:'_rels/.rels',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>')},
    {name:'xl/workbook.xml',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map((s,i)=>'<sheet name="'+esc(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>')},
    {name:'xl/_rels/workbook.xml.rels',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map((s,i)=>'<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')},
    {name:'xl/styles.xml',data:utf8(STYLES)},
  ];
  sheets.forEach((s,i)=>files.push({name:'xl/worksheets/sheet'+(i+1)+'.xml',data:utf8(sheetXml(s.rows,s.widths))}));
  return zip(files);
}
// ---------- docx ----------
function docx(paras){ // paras:[{t,st,rtl}]
  const body=paras.map(p=>{
    const st=p.st==='Title'?'<w:pStyle w:val="Title"/>':p.st==='H1'?'<w:pStyle w:val="Heading1"/>':'';
    return '<w:p><w:pPr>'+st+(p.rtl?'<w:bidi/>':'')+'</w:pPr><w:r><w:rPr>'+(p.rtl?'<w:rtl/>':'')+'</w:rPr><w:t xml:space="preserve">'+esc(p.t)+'</w:t></w:r></w:p>';
  }).join('');
  const files=[
    {name:'[Content_Types].xml',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>')},
    {name:'_rels/.rels',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')},
    {name:'word/_rels/document.xml.rels',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')},
    {name:'word/styles.xml',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="24"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:rPr><w:b/><w:bCs/><w:color w:val="0B3B5B"/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:rPr><w:b/><w:bCs/><w:color w:val="0B3B5B"/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr></w:style></w:styles>')},
    {name:'word/document.xml',data:utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'</w:body></w:document>')},
  ];
  return zip(files);
}
// ---------- model answer parsing ----------
function splitReqs(text){
  const re=/\(([^)\n]{1,3})\)\s+/g,idx=[];let m;
  while((m=re.exec(text)))idx.push([m.index,m[1]]);
  return idx.map((it,i)=>({mark:it[1],body:text.slice(it[0]+it[1].length+2,i+1<idx.length?idx[i+1][0]:text.length).trim()}));
}
function sentences(body){return body.split(/(?<=[.؟!])\s+/).map(s=>s.trim()).filter(Boolean)}
const EXPR=/([\d,]+(?:\.\d+)?(?:\s*[x×*\/+\-−]\s*[\d,]+(?:\.\d+)?)+)\s*=\s*([\d,]+(?:\.\d+)?)/g;
const NUMEND=/^(.*?)\s*[:：]?\s*([\d,]{2,}(?:\.\d+)?)\s*[.]?$/;
function num(s){return parseFloat(String(s).replace(/,/g,''))}
function toFormula(expr,stated){
  const f=expr.replace(/,/g,'').replace(/[x×]/g,'*').replace(/−/g,'-').replace(/\s+/g,'');
  if(!/^[\d+\-*/.()]+$/.test(f))return null;
  let ev;try{ev=Function('return ('+f+')')()}catch(e){return null}
  const want=num(stated);
  if(Math.abs(ev-want)<=0.51){
    if(/[\/]/.test(f)&&Math.abs(ev-Math.round(ev))>1e-9)return 'ROUND('+f+',0)';
    return f;
  }
  if(Math.abs(Math.round(ev)-want)<=1)return 'ROUND('+f+',0)';
  return null;
}
// rows for one requirement body; returns {rows, notes} — narrative sentences go to notes (Word)
function calcRows(body){
  const rows=[],notes=[];
  for(const s of sentences(body)){
    EXPR.lastIndex=0;
    if(EXPR.test(s)){
      EXPR.lastIndex=0;let m,last=0;
      while((m=EXPR.exec(s))){
        let label=s.slice(last,m.index).replace(/[:：=,،;؛.\s]+$/,'').trim();
        const f=toFormula(m[1],m[2]);
        const isTot=/إجمالي|total/i.test(label);
        const wcell={v:m[1],s:isTot?1:0};
        const acell=f?{t:'f',f:f,v:num(m[2]),s:isTot?4:3}:{t:'n',v:num(m[2]),s:isTot?4:3};
        rows.push([label?{v:label,s:isTot?1:0}:null,wcell,acell]);
        last=m.index+m[0].length;
      }
    }else{
      const nm=s.match(NUMEND);
      if(nm&&/[a-zA-Zء-ي]/.test(nm[1])){
        const isTot=/إجمالي|total/i.test(nm[1]);
        rows.push([{v:nm[1],s:isTot?1:0},null,{t:'n',v:num(nm[2]),s:isTot?4:3}]);
      }else notes.push(s);
    }
  }
  return {rows,notes};
}
function sheetName(s){return s.replace(/[[\]:*?/\\]/g,' ').slice(0,31)}
// ---------- builders per question ----------
function lqSheets(q,lang){
  const ar=lang==='ar',text=ar?q.ma:q.me;
  const reqs=splitReqs(text);
  const rows=[
    [{v:'إتقان IFRS — Itqan IFRS',s:1}],
    [{v:(ar?q.ta:q.te)+' ('+q.std+' — '+(q.req?q.req.reduce((a,b)=>a+b.m,0):'')+(ar?' درجة':' marks')+')',s:1}],
    [{v:ar?'ملف الحسابات بصيغة جدول الامتحان المهني (CBE)':'Calculations in the professional exam (CBE) spreadsheet layout',s:0}],
    []
  ];
  const tot=ar?'المطلوب':'Requirement',wl=ar?'العمليات':'Workings',am=ar?'المبلغ':'Amount';
  let any=false;
  reqs.forEach((r,i)=>{
    const meta=q.req&&q.req[i]?(ar?q.req[i].a:q.req[i].e):'';
    const {rows:cr}=calcRows(r.body);
    if(!cr.length)return;
    any=true;
    rows.push([{v:'('+r.mark+') '+meta+(q.req&&q.req[i]?' — '+q.req[i].m+(ar?' درجات':' marks'):''),s:2}]);
    rows.push([{v:tot,s:1},{v:wl,s:1},{v:am,s:1}]);
    cr.forEach(r2=>rows.push(r2));
    rows.push([]);
  });
  if(!any)rows.push([{v:ar?'هذا السؤال نظري بالكامل — راجع ملف Word.':'This question is fully narrative — see the Word file.',s:0}]);
  return {name:sheetName(q.id+' '+q.std),rows,widths:[52,26,16]};
}
function lqParas(q,lang){
  const ar=lang==='ar',text=ar?q.ma:q.me,reqs=splitReqs(text);
  const p=[
    {t:'إتقان IFRS — Itqan IFRS',st:'Title',rtl:false},
    {t:(ar?q.ta:q.te)+' ('+q.std+')',st:'H1',rtl:ar},
    {t:ar?'الإجابة النظرية النموذجية — ملف Word (على نمط إجابة الامتحان المهني)':'Model theory answer — Word file (professional exam style)',st:'N',rtl:ar},
  ];
  reqs.forEach((r,i)=>{
    const meta=q.req&&q.req[i]?(ar?q.req[i].a:q.req[i].e):'';
    const {notes}=calcRows(r.body);
    p.push({t:'('+r.mark+') '+meta+(q.req&&q.req[i]?' — '+q.req[i].m+(ar?' درجات':' marks'):''),st:'H1',rtl:ar});
    if(notes.length)notes.forEach(n=>p.push({t:n,st:'N',rtl:ar}));
    else p.push({t:ar?'الإجابة هنا حسابية بالكامل — راجع ملف Excel المرفق.':'This part is fully computational — see the Excel workbook.',st:'N',rtl:ar});
  });
  p.push({t:ar?'إعداد فريق إتقان IFRS — محتوى أصلي للمذاكرة، وليس نصاً رسمياً للمعيار.':'Prepared by the Itqan IFRS team — original study content, not the official standard text.',st:'N',rtl:ar});
  return p;
}
// ---------- public API ----------
window.DL={
  lqXlsx(id){const q=window.LONGQ.find(z=>z.id===id);if(!q)return;const lang=(typeof S!=='undefined'&&S.lang)||'ar';
    save(id+'-calculations.xlsx',xlsx([lqSheets(q,lang)]),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},
  lqDocx(id){const q=window.LONGQ.find(z=>z.id===id);if(!q)return;const lang=(typeof S!=='undefined'&&S.lang)||'ar';
    save(id+'-theory.docx',docx(lqParas(q,lang)),'application/vnd.openxmlformats-officedocument.wordprocessingml.document')},
  mockXlsx(mid){const mk=window.MOCKS.find(z=>z.id===mid);if(!mk)return;const lang=(typeof S!=='undefined'&&S.lang)||'ar';
    const sheets=mk.q.map((qid,i)=>{const q=window.LONGQ.find(z=>z.id===qid);if(!q)return null;const s=lqSheets(q,lang);s.name='Q'+(i+1)+' '+q.id;return s}).filter(Boolean);
    save(mid+'-calculations.xlsx',xlsx(sheets),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},
  mockDocx(mid){const mk=window.MOCKS.find(z=>z.id===mid);if(!mk)return;const lang=(typeof S!=='undefined'&&S.lang)||'ar';
    let paras=[];mk.q.forEach((qid,i)=>{const q=window.LONGQ.find(z=>z.id===qid);if(!q)return;
      const ps=lqParas(q,lang);ps[0]={t:(lang==='ar'?mk.a:mk.e)+' — '+(lang==='ar'?'س':'Q')+(i+1),st:'Title',rtl:false};paras=paras.concat(ps)});
    save(mid+'-theory.docx',docx(paras),'application/vnd.openxmlformats-officedocument.wordprocessingml.document')},
  // test hooks
  _xlsx:xlsx,_docx:docx,_lqSheets:lqSheets,_lqParas:lqParas,_zip:zip
};
})();
