// Multiplayer layer: anonymous sign-in + Firestore REST (profiles, ranked daily, duels). No SDK.
(function(root){
const PID='itqan-ifrs',KEYAPI='AIzaSyCWFxI-jWaO6XjdHCC8AAb780wjeWThg8U';
const BASE='https://firestore.googleapis.com/v1/projects/'+PID+'/databases/(default)/documents';
const LS=(typeof localStorage!=='undefined')?localStorage:{_d:{},getItem(k){return this._d[k]||null},setItem(k,v){this._d[k]=v},removeItem(k){delete this._d[k]}};
const NK=root.__MPNK||'itqan-anon';
let N=null;try{N=JSON.parse(LS.getItem(NK)||'null')}catch(e){}
let ext=null;
function enc(v){if(typeof v==='string')return{stringValue:v};if(typeof v==='number')return Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v};if(typeof v==='boolean')return{booleanValue:v};if(Array.isArray(v))return{arrayValue:{values:v.map(enc)}};if(v&&typeof v==='object')return{mapValue:{fields:encF(v)}};return{nullValue:null}}
function encF(o){const f={};for(const k in o)if(o[k]!==undefined)f[k]=enc(o[k]);return f}
function dec(v){if('stringValue'in v)return v.stringValue;if('integerValue'in v)return +v.integerValue;if('doubleValue'in v)return v.doubleValue;if('booleanValue'in v)return v.booleanValue;if('arrayValue'in v)return(v.arrayValue.values||[]).map(dec);if('mapValue'in v)return decF(v.mapValue.fields||{});return null}
function decF(f){const o={};for(const k in f)o[k]=dec(f[k]);return o}
const docOut=d=>d&&d.fields?decF(d.fields):null;
async function f(url,opt){const c=typeof AbortController!=='undefined'?new AbortController():null;const to=c&&setTimeout(()=>c.abort(),15000);try{const r=await fetch(url,Object.assign({signal:c&&c.signal,referrer:'https://itqan-ifrs.com/',referrerPolicy:'origin'},opt));let j=null;try{j=await r.json()}catch(e){}return{ok:r.ok,status:r.status,j}}finally{if(to)clearTimeout(to)}}
async function anon(){
 if(N&&N.uid){if(Date.now()<N.exp)return N;const r=await f('https://securetoken.googleapis.com/v1/token?key='+KEYAPI,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(N.rt)});
  if(r.ok){N.tok=r.j.id_token;N.rt=r.j.refresh_token||N.rt;N.exp=Date.now()+(+r.j.expires_in||3600)*1000-60000;LS.setItem(NK,JSON.stringify(N));return N}
  if(r.status>=500||r.status===0)throw new Error('NET');N=null}
 const r=await f('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+KEYAPI,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
 if(!r.ok)throw new Error('AUTH');N={uid:r.j.localId,tok:r.j.idToken,rt:r.j.refreshToken,exp:Date.now()+(+r.j.expiresIn||3600)*1000-60000};LS.setItem(NK,JSON.stringify(N));return N}
async function who(){if(ext){const e=await ext();if(e)return e}const a=await anon();return{uid:a.uid,tok:a.tok}}
async function api(method,path,body,qs){const w=await who();const r=await f(BASE+'/'+path+(qs?'?'+qs:''),{method,headers:{Authorization:'Bearer '+w.tok,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});r.uid=w.uid;return r}
const MP={
 enc,dec,
 setExt(fn){ext=fn},
 async uid(){return(await who()).uid},
 async putProfile(name,pts){const w=await who();const r=await api('PATCH','profiles/'+w.uid,{fields:encF({name:String(name).slice(0,20),pts:Math.max(0,Math.min(5000000,Math.floor(pts))),upd:Date.now()})});if(!r.ok)throw new Error('E'+r.status);return true},
 async top(n){const r=await api('POST',':runQuery',{structuredQuery:{from:[{collectionId:'profiles'}],orderBy:[{field:{fieldPath:'pts'},direction:'DESCENDING'}],limit:n||50}});if(!r.ok)throw new Error('E'+r.status);return(r.j||[]).filter(x=>x.document).map(x=>Object.assign({uid:x.document.name.split('/').pop()},docOut(x.document)))},
 async dailyQ(day,ids,ver){let r=await api('GET','daily/'+day);if(r.ok)return docOut(r.j).q;if(r.status!==404)throw new Error('E'+r.status);
  r=await api('PATCH','daily/'+day,{fields:encF({q:ids,ver:ver})},'currentDocument.exists=false');if(r.ok)return ids;
  r=await api('GET','daily/'+day);if(r.ok)return docOut(r.j).q;throw new Error('E'+r.status)},
 async dailySubmit(day,name,s,n,t){const w=await who();const r=await api('PATCH','daily/'+day+'/entries/'+w.uid,{fields:encF({name:String(name).slice(0,20),s,n,t:Math.max(0,Math.floor(t)),ts:Date.now()})},'currentDocument.exists=false');if(r.ok)return'ok';if(r.status===409||r.status===403)return'dup';throw new Error('E'+r.status)},
 async dailyMine(day){const w=await who();const r=await api('GET','daily/'+day+'/entries/'+w.uid);return r.ok?docOut(r.j):null},
 async dailyBoard(day){const r=await api('GET','daily/'+day+'/entries','', 'pageSize=300');if(r.status===404)return[];if(!r.ok)throw new Error('E'+r.status);const a=((r.j&&r.j.documents)||[]).map(d=>Object.assign({uid:d.name.split('/').pop()},docOut(d)));a.sort((x,y)=>y.s-x.s||x.t-y.t||x.ts-y.ts);return a},
 code(){const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let c='';const b=new Uint8Array(6);(root.crypto||{getRandomValues:x=>x.forEach((_,i)=>x[i]=Math.random()*256)}).getRandomValues(b);for(const x of b)c+=A[x%A.length];return c},
 async duelCreate(name,q,ver){const w=await who();for(let i=0;i<4;i++){const code=MP.code();const r=await api('PATCH','duels/'+code,{fields:encF({a:{uid:w.uid,name:String(name).slice(0,20),s:-1,t:0},q,ver,ts:Date.now()})},'currentDocument.exists=false');if(r.ok)return code;if(r.status!==409)throw new Error('E'+r.status)}throw new Error('E409')},
 async duelGet(code){const r=await api('GET','duels/'+String(code).toUpperCase().trim());if(r.status===404)return null;if(!r.ok)throw new Error('E'+r.status);return docOut(r.j)},
 async duelJoin(code,name){const w=await who();const r=await api('PATCH','duels/'+code,{fields:{b:enc({uid:w.uid,name:String(name).slice(0,20),s:-1,t:0})}},'updateMask.fieldPaths=b&currentDocument.exists=true');if(!r.ok)throw new Error('E'+r.status);return true},
 async duelScore(code,side,name,s,t){const w=await who();const r=await api('PATCH','duels/'+code,{fields:{[side]:enc({uid:w.uid,name:String(name).slice(0,20),s,t:Math.max(0,Math.floor(t))})}},'updateMask.fieldPaths='+side+'&currentDocument.exists=true');if(!r.ok)throw new Error('E'+r.status);return true},
 duelWinner(d){if(!d||!d.a||!d.b||d.a.s<0||d.b.s<0)return null;if(d.a.s!==d.b.s)return d.a.s>d.b.s?'a':'b';if(d.a.t!==d.b.t)return d.a.t<d.b.t?'a':'b';return'tie'}
};
root.MP=MP;if(typeof module!=='undefined')module.exports=MP;
})(typeof window!=='undefined'?window:globalThis);
