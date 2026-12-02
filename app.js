/* Aishwarya Bill Maker - offline-first PWA
   Data lives on the device (IndexedDB) and syncs through Firebase when set up. */
'use strict';
(function(){

// ---------------------------------------------------------------- i18n
const TX = {
  appTitle:['Aishwarya Bill','ऐश्वर्या बिल'],
  tabNew:['New Bill','नया बिल'], tabBills:['Old Bills','पुराने बिल'], tabProducts:['Products','सामान'], tabCustomers:['Customers','ग्राहक'], tabSettings:['Settings','सेटिंग'],
  modeAuto:['Auto (from total)','ऑटो (कुल रकम से)'], modeItem:['Itemized (from khata)','सामान लिखकर (खाते से)'],
  billNo:['Bill No.','बिल क्रमांक'], date:['Date','दिनांक'], customer:['Customer','ग्राहक'], chooseCustomer:['Choose customer','ग्राहक चुनें'],
  billTo:['Bill to (Shri)','श्री (किसके नाम)'], address:['Address','पता'], mobile:['Mobile','मोबाइल'],
  periodFrom:['Period from','अवधि से'], periodTo:['Period to','अवधि तक'],
  totalAmt:['Total amount ₹','कुल रकम ₹'], itemCount:['Number of items','कितने सामान'], makeBill:['Make bill','बिल बनाओ'], reshuffle:['New mix','दूसरा मिश्रण'],
  addItem:['+ Add item','+ सामान जोड़ें'], target:['Target','लक्ष्य'], billTotal:['Bill total','बिल का योग'], matches:['Total matches ✓','योग सही है ✓'], diff:['Difference','अंतर'],
  saveBill:['Save bill','बिल सेव करें'], savePrint:['Save & Print','सेव करके प्रिंट'], clear:['Clear','साफ़ करें'], print:['Print / PDF','प्रिंट / PDF'],
  qty:['Qty','मात्रा'], rate:['Rate','दर'], amount:['Amount','कीमत'], item:['Item','सामान'],
  lockHint:['🔒 = you fixed this quantity. Other quantities change to keep the total.','🔒 = यह मात्रा आपने तय की। बाकी मात्रा अपने-आप बदलेगी ताकि योग वही रहे।'],
  search:['Search…','खोजें…'], searchBills:['Search bill no., name, item…','बिल नं., नाम, सामान खोजें…'],
  noBills:['No bills yet.','अभी कोई बिल नहीं।'], noProducts:['No products. Add or import.','कोई सामान नहीं। जोड़ें या इम्पोर्ट करें।'], noCustomers:['No customers yet.','अभी कोई ग्राहक नहीं।'],
  exportExcel:['Excel','Excel'], exportPdf:['PDF list','PDF सूची'], importFile:['Import Excel/CSV','Excel/CSV इम्पोर्ट'], template:['Blank template','खाली फॉर्मेट'],
  addProduct:['+ Add product','+ नया सामान'], addCustomer:['+ Add customer','+ नया ग्राहक'],
  name:['Name (English)','नाम (अंग्रेज़ी)'], nameHi:['Name (Hindi)','नाम (हिंदी)'], unit:['Unit','इकाई'], keyItem:['Key item (always in auto bills)','मुख्य सामान (ऑटो बिल में हमेशा)'],
  save:['Save','सेव'], cancel:['Cancel','रद्द'], del:['Delete','हटाएँ'], edit:['Edit','बदलें'], copyNew:['Copy as new','कॉपी करके नया'], close:['Close','बंद'],
  sure:['Are you sure?','पक्का?'], yesDelete:['Yes, delete','हाँ, हटाएँ'],
  saved:['Saved','सेव हो गया'], deleted:['Deleted','हटा दिया'],
  needBillNo:['Enter bill number','बिल क्रमांक लिखें'], needCustomer:['Enter customer name','ग्राहक का नाम लिखें'], needItems:['Add at least one item','कम से कम एक सामान जोड़ें'],
  dupBillNo:['This bill number already exists. Save anyway?','यह बिल क्रमांक पहले से है। फिर भी सेव करें?'],
  tooSmall:['Total is too small for this many items. Reduce items.','इतने सामान के लिए रकम कम है। सामान की संख्या घटाएँ।'],
  noExact:['Exact total not possible with these rates. Change an item or quantity.','इन दरों से ठीक यही योग नहीं बन रहा। कोई सामान या मात्रा बदलें।'],
  enterTotal:['Enter the total amount','कुल रकम लिखें'], noProductsYet:['Add products first (Products tab).','पहले सामान जोड़ें (सामान टैब)।'],
  editing:['Editing bill','बिल बदल रहे हैं'], newBill:['New bill','नया बिल'],
  pickProduct:['Choose item','सामान चुनें'], customItem:['Other item (type name)','दूसरा सामान (नाम लिखें)'], use:['Use','लें'],
  keyOnly:['Key items','मुख्य सामान'], all:['All','सभी'],
  from:['From','से'], to:['To','तक'], items:['items','सामान'],
  shop:['Shop details (on bill)','दुकान की जानकारी (बिल पर)'], language:['Language','भाषा'],
  printLayout:['Print layout','प्रिंट का तरीका'], layoutSide:['Two copies side by side (A4 sideways)','दो कॉपी आजू-बाजू (A4 आड़ा)'], layoutStack:['Two copies top & bottom (A4 upright)','दो कॉपी ऊपर-नीचे (A4 खड़ा)'],
  itemNameOnBill:['Item name on bill','बिल पर सामान का नाम'], nmEn:['English','अंग्रेज़ी'], nmHi:['Hindi','हिंदी'], nmBoth:['Both','दोनों'],
  defaultCount:['Default number of items (auto)','ऑटो में सामान की संख्या'],
  sync:['Sync phone & computer','फ़ोन और कंप्यूटर सिंक'], syncOff:['Sync not set up','सिंक चालू नहीं'], syncOn:['Synced','सिंक'], syncOffline:['Offline (will sync later)','ऑफ़लाइन (बाद में सिंक होगा)'],
  email:['Shop email','दुकान का ईमेल'], password:['Password','पासवर्ड'], signIn:['Sign in & sync','साइन इन करके सिंक'], signOut:['Sign out','साइन आउट'],
  fbConfig:['Firebase setup code','Firebase सेटअप कोड'],
  backup:['Backup','बैकअप'], downloadBackup:['Download full backup','पूरा बैकअप डाउनलोड'], restoreBackup:['Restore from backup','बैकअप से वापस लाएँ'],
  install:['Install app','ऐप इंस्टॉल करें'], loadSample:['Load sample products','नमूना सामान डालें'],
  imported:['Imported','इम्पोर्ट हुए'], rows:['rows','लाइन'],
  billCount:['bills','बिल'], sum:['Total','कुल'],
  original:['Original','मूल प्रति'], duplicate:['Duplicate','दूसरी प्रति'],
  draftKept:['Your unsaved bill is kept here until you save or clear it.','सेव या साफ़ करने तक यह बिल यहीं रहेगा।'],
  removeLine:['Remove','हटाएँ'],
};
let LANG = localStorage.getItem('lang') || 'hi';
const t = k => (TX[k] ? TX[k][LANG==='hi'?1:0] : k);

// ---------------------------------------------------------------- utils
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);
const now = () => Date.now();
const today = () => { const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
const toP = r => Math.round((Number(r)||0)*100);
const fmtP = p => { const neg=p<0; p=Math.abs(p); const r=Math.floor(p/100), c=p%100;
  const s=r.toLocaleString('en-IN') + (c?'.'+String(c).padStart(2,'0'):''); return (neg?'-':'')+s; };
const fmtRate = r => fmtP(toP(r));
const dmy = iso => { if(!iso) return ''; const [y,m,d]=iso.split('-'); return `${d}-${m}-${y}`; };
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const gcd = (a,b) => { while(b){[a,b]=[b,a%b];} return a; };
function toast(msg, ms=2200){ const el=document.createElement('div'); el.className='toast'; el.textContent=msg; document.body.appendChild(el); setTimeout(()=>el.remove(), ms); }
function debounce(fn, ms){ let h; return (...a)=>{ clearTimeout(h); h=setTimeout(()=>fn(...a), ms); }; }

// ---------------------------------------------------------------- storage (IndexedDB, falls back to localStorage)
const COLLS = ['products','customers','bills','settings'];
const S = { products:new Map(), customers:new Map(), bills:new Map(), settings:new Map() };
let idb = null;
function openIDB(){
  return new Promise(res=>{
    try{
      const rq = indexedDB.open('aishbill', 1);
      rq.onupgradeneeded = () => { const db=rq.result; COLLS.forEach(c=>{ if(!db.objectStoreNames.contains(c)) db.createObjectStore(c,{keyPath:'id'}); }); };
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => res(null);
      setTimeout(()=>res(null), 4000);
    }catch(e){ res(null); }
  });
}
async function loadAll(){
  idb = await openIDB();
  for(const c of COLLS){
    let rows = [];
    if(idb){
      rows = await new Promise(res=>{ try{ const rq=idb.transaction(c).objectStore(c).getAll(); rq.onsuccess=()=>res(rq.result||[]); rq.onerror=()=>res([]); }catch(e){ res([]); } });
    } else {
      try{ rows = JSON.parse(localStorage.getItem('ab_'+c)||'[]'); }catch(e){ rows=[]; }
    }
    rows.forEach(r=>S[c].set(r.id, r));
  }
}
const lsFlush = debounce(c=>{ try{ localStorage.setItem('ab_'+c, JSON.stringify([...S[c].values()])); }catch(e){} }, 300);
function persist(c, rec){
  if(idb){ try{ idb.transaction(c,'readwrite').objectStore(c).put(rec); }catch(e){} }
  else lsFlush(c);
}
// put a record locally (and push to cloud unless it came from cloud)
function put(c, rec, fromCloud){
  if(!fromCloud) rec.updatedAt = now();
  S[c].set(rec.id, rec);
  persist(c, rec);
  if(!fromCloud) Sync.push(c, rec);
}
function remove(c, id){ const r=S[c].get(id); if(!r) return; put(c, Object.assign({}, r, {deleted:true})); }
const live = c => [...S[c].values()].filter(r=>!r.deleted);

// ---------------------------------------------------------------- settings
const DEFAULT_SHOP = {
  id:'shop',
  shopHi:'ऐश्वर्या फोटो कापी एवं स्टेशनरी मार्ट',
  shopEn:'Aishwarya Photo Copy & Stationery Mart',
  addrHi:'पुराना नगर पालिका के सामने, मेन रोड बागबाहरा',
  addrEn:'Opp. Old Nagar Palika, Main Road, Bagbahara',
  mobiles:'98262-72722, 93022-80750',
  gstin:'22DIMPS1323D1ZL',
  owner:'उपेन्द्र कुमार साहू',
  ownerEn:'Upendra Kumar Sahu',
  compLine:'Composition taxable person, not eligible to collect tax on supplies',
  compLineHi:'कम्पोजीशन करदाता, आपूर्ति पर कर वसूलने के पात्र नहीं',
  layout:'side', itemName:'en', defaultCount:8, showWords:true,
};
const shop = () => Object.assign({}, DEFAULT_SHOP, S.settings.get('shop')||{});
function saveShop(patch){ put('settings', Object.assign({}, shop(), patch, {id:'shop'})); }

// ---------------------------------------------------------------- sample data
const SAMPLE_PRODUCTS = [
 ['A4 Paper Ream (75 GSM)','ए4 पेपर रीम (75 GSM)',320,'Ream',1],
 ['Photocopy A4','फोटो कॉपी ए4',1,'Page',1],
 ['Register 200 Pages','रजिस्टर 200 पेज',80,'Pcs',1],
 ['Ball Pen','बॉल पेन',10,'Pcs',1],
 ['File Cover','फाइल कवर',15,'Pcs',1],
 ['Stamp Pad Ink','स्टाम्प पैड स्याही',30,'Pcs',1],
 ['Legal Paper Ream (FS)','लीगल पेपर रीम (FS)',380,'Ream',0],
 ['Register 400 Pages','रजिस्टर 400 पेज',150,'Pcs',0],
 ['Attendance Register','उपस्थिति रजिस्टर',120,'Pcs',0],
 ['Cash Book','कैश बुक',130,'Pcs',0],
 ['Colour Printout','कलर प्रिंट',10,'Page',0],
 ['Lamination A4','लेमिनेशन ए4',30,'Pcs',0],
 ['Spiral Binding','स्पाइरल बाइंडिंग',40,'Pcs',0],
 ['Gel Pen','जेल पेन',10,'Pcs',0],
 ['Permanent Marker','परमानेंट मार्कर',25,'Pcs',0],
 ['Highlighter','हाइलाइटर',20,'Pcs',0],
 ['Stapler','स्टेपलर',120,'Pcs',0],
 ['Stapler Pins Box','स्टेपलर पिन डिब्बा',15,'Box',0],
 ['Punching Machine','पंचिंग मशीन',180,'Pcs',0],
 ['Glue Stick','ग्लू स्टिक',25,'Pcs',0],
 ['Gum Bottle','गोंद',20,'Pcs',0],
 ['Scale 30 cm','स्केल 30 सेमी',10,'Pcs',0],
 ['Pencil','पेंसिल',5,'Pcs',0],
 ['Eraser','रबर',5,'Pcs',0],
 ['Carbon Paper Packet','कार्बन पेपर पैकेट',60,'Pkt',0],
 ['Envelope Big','लिफाफा बड़ा',5,'Pcs',0],
 ['Envelope Small','लिफाफा छोटा',2,'Pcs',0],
 ['File Tag Bundle','फाइल टैग बंडल',20,'Bundle',0],
 ['Box File','बॉक्स फाइल',60,'Pcs',0],
 ['Clip File','क्लिप फाइल',40,'Pcs',0],
 ['Paper Clips Box','पेपर क्लिप डिब्बा',15,'Box',0],
 ['Cello Tape','सेलो टेप',20,'Pcs',0],
 ['Stamp Pad','स्टाम्प पैड',60,'Pcs',0],
 ['Whitener Pen','व्हाइटनर पेन',30,'Pcs',0],
 ['Rubber Stamp','रबर स्टाम्प',250,'Pcs',0],
 ['Calculator','कैलकुलेटर',350,'Pcs',0],
 ['Chart Paper','चार्ट पेपर',10,'Pcs',0],
 ['Sketch Pen Set','स्केच पेन सेट',40,'Set',0],
 ['Note Pad','नोट पैड',30,'Pcs',0],
 ['Diary','डायरी',150,'Pcs',0],
];
function loadSample(){
  let i=0;
  SAMPLE_PRODUCTS.forEach(([name,nameHi,rate,unit,key])=>{
    put('products',{id:uid(),name,nameHi,rate,unit,key:!!key,order:i++,sample:true});
  });
  if(!live('customers').length){
    [['सरपंच, ग्राम पंचायत खल्लारी','ग्राम पंचायत खल्लारी, बागबाहरा'],
     ['सचिव, ग्राम पंचायत कोमाखान','ग्राम पंचायत कोमाखान, बागबाहरा']].forEach(([billTo,address])=>put('customers',{id:uid(),billTo,address,mobile:'',sample:true}));
  }
}

// ---------------------------------------------------------------- number to words (Indian)
const ONES=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
const TENS=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
function w99(n){ return n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?' '+ONES[n%10]:''); }
function w999(n){ const h=Math.floor(n/100), r=n%100; return (h?ONES[h]+' Hundred'+(r?' ':''):'')+(r?w99(r):''); }
function wordsEn(n){
  if(n===0) return 'Zero';
  const parts=[]; const cr=Math.floor(n/1e7); n%=1e7; const lk=Math.floor(n/1e5); n%=1e5; const th=Math.floor(n/1000); n%=1000;
  if(cr) parts.push(wordsEn(cr)+' Crore'); if(lk) parts.push(w99(lk)+' Lakh'); if(th) parts.push(w99(th)+' Thousand'); if(n) parts.push(w999(n));
  return parts.join(' ');
}
const HI99 = 'शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानबे बानबे तिरानबे चौरानबे पंचानबे छियानबे सत्तानबे अट्ठानबे निन्यानबे'.split(' ');
function wordsHi(n){
  if(n===0) return HI99[0];
  const p=[]; const cr=Math.floor(n/1e7); n%=1e7; const lk=Math.floor(n/1e5); n%=1e5; const th=Math.floor(n/1000); n%=1000; const h=Math.floor(n/100); n%=100;
  if(cr) p.push(wordsHi(cr)+' करोड़'); if(lk) p.push(HI99[lk]+' लाख'); if(th) p.push(HI99[th]+' हज़ार'); if(h) p.push(HI99[h]+' सौ'); if(n) p.push(HI99[n]);
  return p.join(' ');
}
function amountWords(p){
  const r=Math.floor(p/100), c=p%100;
  return { en:'Rupees '+wordsEn(r)+(c?' and '+wordsEn(c)+' Paise':'')+' Only', hi:wordsHi(r)+' रुपये'+(c?' '+wordsHi(c)+' पैसे':'')+' मात्र' };
}

// ---------------------------------------------------------------- auto-bill engine (all money in paise)
// Finds extra units per item so that sum(extra_i * rate_i) == D (or as close as possible below).
function coinFill(D, rates){
  if(D<=0) return {counts:rates.map(()=>0), rem:D};
  const g = rates.reduce((a,b)=>gcd(a,b));
  let units = rates.map(r=>r/g), target = Math.floor(D/g);
  const counts = rates.map(()=>0);
  // keep DP small: pre-fill big remainders greedily (spread across items)
  const LIMIT = 2000000;
  let guard=0;
  while(target > LIMIT && guard++<100000){ const j=Math.floor(Math.random()*units.length); const k=Math.max(1,Math.floor((target-LIMIT)/units[j]/units.length)); counts[j]+=k; target-=k*units[j]; }
  const order = shuffle(units.map((_,i)=>i));
  const dp = new Int32Array(target+1).fill(-1), from = new Int16Array(target+1).fill(-1);
  dp[0]=0;
  for(let v=1; v<=target; v++){
    let best=-1, bj=-1;
    for(const j of order){ const u=units[j]; if(u<=v && dp[v-u]>=0 && (best<0 || dp[v-u]+1<best)){ best=dp[v-u]+1; bj=j; } }
    dp[v]=best; from[v]=bj;
  }
  let v = target; while(v>0 && dp[v]<0) v--;
  let x=v; while(x>0){ const j=from[x]; counts[j]++; x-=units[j]; }
  return {counts, rem: D - (v + (Math.floor(D/g)-target))*g - 0};
}
// lines: [{rate (rupees), qty, locked, key}] ; returns {ok, reason, rem} and mutates qty
function solve(lines, targetP, useCurrent){
  const idx = lines.map((_,i)=>i).filter(i=>!lines[i].locked);
  const rp = lines.map(l=>toP(l.rate));
  const lockedSum = lines.reduce((s,l,i)=>s+(l.locked?rp[i]*l.qty:0),0);
  const R = targetP - lockedSum;
  if(!idx.length) return {ok:R===0, reason:R===0?'':'nomatch', rem:R};
  if(idx.some(i=>rp[i]<=0)) return {ok:false, reason:'zero', rem:R};
  const minNeed = idx.reduce((s,i)=>s+rp[i],0);
  if(R < minNeed){ idx.forEach(i=>lines[i].qty=1); return {ok:false, reason:'small', rem:R-minNeed}; }
  const w = idx.map(i=> useCurrent ? Math.max(1, rp[i]*Math.max(1,lines[i].qty)) : (0.5+Math.random())*(lines[i].key?1.6:1)*Math.sqrt(rp[i]/100));
  const W = w.reduce((a,b)=>a+b,0);
  idx.forEach((i,k)=>{ lines[i].qty = Math.max(1, Math.floor(R*w[k]/W/rp[i])); });
  let sum = idx.reduce((s,i)=>s+rp[i]*lines[i].qty,0);
  let g=0;
  while(sum>R && g++<100000){ // trim the largest line
    let bi=-1, ba=-1; idx.forEach(i=>{ if(lines[i].qty>1 && rp[i]*lines[i].qty>ba){ ba=rp[i]*lines[i].qty; bi=i; } });
    if(bi<0) break; lines[bi].qty--; sum-=rp[bi];
  }
  const base = idx.map(i=>lines[i].qty);
  let best=null;
  for(let attempt=0; attempt<60; attempt++){
    const q = base.slice(); let s = idx.reduce((a,i,k)=>a+rp[i]*q[k],0);
    // after the first try, free up a few units to give the filler more room
    for(let k=0;k<attempt;k++){ const cand=q.map((v,j)=>v>1?j:-1).filter(j=>j>=0); if(!cand.length) break; const j=cand[Math.floor(Math.random()*cand.length)]; q[j]--; s-=rp[idx[j]]; }
    const r = coinFill(R-s, idx.map(i=>rp[i]));
    if(!best || r.rem < best.rem){ best={q, counts:r.counts, rem:r.rem}; }
    if(r.rem===0) break;
  }
  idx.forEach((i,k)=>{ lines[i].qty = best.q[k] + best.counts[k]; });
  return {ok: best.rem===0, reason: best.rem===0?'':'nomatch', rem: best.rem};
}
function pickProducts(count, targetP){
  const act = live('products').filter(p=>toP(p.rate)>0);
  const keys = shuffle(act.filter(p=>p.key));
  const avg = targetP/Math.max(1,count);
  const others = shuffle(act.filter(p=>!p.key));
  const fit = others.filter(p=>toP(p.rate)<=avg*1.2), unfit = others.filter(p=>toP(p.rate)>avg*1.2).sort((a,b)=>a.rate-b.rate);
  let chosen = keys.slice(0, count);
  for(const p of fit.concat(unfit)){ if(chosen.length>=count) break; chosen.push(p); }
  // if even one of each costs more than the total, swap out the priciest non-key items
  const cost = () => chosen.reduce((s,p)=>s+toP(p.rate),0);
  let pool = act.filter(p=>!chosen.includes(p)).sort((a,b)=>a.rate-b.rate);
  // swap out the priciest items (non-key first, then key) while one of each costs more than the total
  let guard=0;
  while(cost()>targetP && pool.length && guard++<500){
    const byPrice = arr => arr.sort((a,b)=>b.rate-a.rate)[0];
    let out = byPrice(chosen.filter(p=>!p.key)); if(!out || toP(out.rate)<=toP(pool[0].rate)) out = byPrice(chosen.filter(p=>p.key));
    if(!out || toP(out.rate)<=toP(pool[0].rate)) break;
    chosen[chosen.indexOf(out)] = pool.shift();
  }
  return shuffle(chosen).map(lineFromProduct);
}
function lineFromProduct(p){ return {pid:p.id, name:p.name||'', nameHi:p.nameHi||'', unit:p.unit||'', rate:Number(p.rate)||0, qty:1, locked:false, key:!!p.key}; }

// ---------------------------------------------------------------- draft bill
function blankDraft(){
  const sh=shop();
  return {mode:'auto', id:null, billNo:suggestBillNo(), date:today(), from:'', to:'', customerId:'', billTo:'', address:'', target:'', count:sh.defaultCount||8, lines:[], status:''};
}
function suggestBillNo(){
  let max=0; live('bills').forEach(b=>{ const n=parseInt(String(b.billNo).replace(/\D/g,''),10); if(n>max && String(b.billNo).match(/^\d+$/)) max=n; });
  return max? String(max+1) : '';
}
let D = null;
function loadDraft(){ try{ D=JSON.parse(localStorage.getItem('draft')||'null'); }catch(e){ D=null; } if(!D) D=blankDraft(); }
const saveDraft = debounce(()=>{ try{ localStorage.setItem('draft', JSON.stringify(D)); }catch(e){} }, 300);
const linesTotal = lines => lines.reduce((s,l)=>s+toP(l.rate)*(Number(l.qty)||0),0);

// ---------------------------------------------------------------- router / layout
const TABS = [['new','🧾','tabNew'],['bills','📚','tabBills'],['products','📦','tabProducts'],['customers','👥','tabCustomers'],['settings','⚙️','tabSettings']];
let TAB = 'new';
function renderTabs(){
  $('#tabs').innerHTML = TABS.map(([k,ic,l])=>`<button class="${k===TAB?'on':''}" data-tab="${k}"><span class="ic">${ic}</span>${t(l)}</button>`).join('');
  $$('#tabs button').forEach(b=>b.onclick=()=>go(b.dataset.tab));
  $('#appTitle').textContent = t('appTitle');
  $('#langBtn').textContent = LANG==='hi' ? 'English' : 'हिंदी';
  document.documentElement.lang = LANG;
}
function go(tab){ TAB=tab; renderTabs(); render(); window.scrollTo(0,0); }
function render(){ ({new:viewNew, bills:viewBills, products:viewProducts, customers:viewCustomers, settings:viewSettings})[TAB](); Sync.renderDot(); }

// ---------------------------------------------------------------- modal
function modal(html, onMount){
  const bg=document.createElement('div'); bg.className='modal-bg';
  bg.innerHTML=`<div class="modal">${html}</div>`;
  bg.addEventListener('click', e=>{ if(e.target===bg) close(); });
  document.body.appendChild(bg);
  function close(){ bg.remove(); }
  onMount && onMount(bg.firstChild, close);
  return close;
}
function confirmBox(msg, yesLabel){
  return new Promise(res=>{
    modal(`<h3>${esc(msg)}</h3><div class="btns stretch"><button class="btn" data-n>${t('cancel')}</button><button class="btn primary" data-y>${esc(yesLabel||'OK')}</button></div>`,(m,close)=>{
      $('[data-n]',m).onclick=()=>{close();res(false);}; $('[data-y]',m).onclick=()=>{close();res(true);};
    });
  });
}

// ---------------------------------------------------------------- NEW BILL view
function viewNew(){
  const v=$('#view');
  const auto = D.mode==='auto';
  const tot = linesTotal(D.lines), tgt = toP(D.target);
  let bar='';
  if(auto && D.lines.length){
    const diff=tgt-tot;
    bar = `<div class="total-bar"><span>${t('target')} ₹${fmtP(tgt)}<br><span class="${diff===0?'ok':'bad'} small">${diff===0?t('matches'):t('diff')+' ₹'+fmtP(diff)}</span></span><span>${t('billTotal')}<br><b>₹${fmtP(tot)}</b></span></div>`;
  } else if(D.lines.length){
    bar = `<div class="total-bar"><span>${t('billTotal')}</span><b>₹${fmtP(tot)}</b></div>`;
  }
  v.innerHTML = `
  ${Sync.state==='signedout'?`<div class="card" style="background:#fff4d6;border-color:#e6c35c"><b>☁️ ${LANG==='hi'?'सिंक बंद है':'Sync is off'}</b><br><span class="small">${LANG==='hi'?'फ़ोन और कंप्यूटर में एक जैसे बिल के लिए सेटिंग में साइन इन करें।':'Sign in under Settings so phone and computer share the same bills.'}</span><div class="btns"><button class="btn small primary" id="goSync">${LANG==='hi'?'साइन इन करें':'Sign in'}</button></div></div>`:''}
  <h2>${D.id? t('editing')+' #'+esc(D.billNo) : t('newBill')}</h2>
  <div class="seg" id="modeSeg"><button data-m="auto" class="${auto?'on':''}">${t('modeAuto')}</button><button data-m="item" class="${!auto?'on':''}">${t('modeItem')}</button></div>
  <div class="card" style="margin-top:12px">
    <div class="row">
      <div class="f"><label class="lb">${t('billNo')}</label><input type="text" inputmode="numeric" id="fBillNo" value="${esc(D.billNo)}"></div>
      <div class="f"><label class="lb">${t('date')}</label><input type="date" id="fDate" value="${esc(D.date)}"></div>
    </div>
    <div style="margin-top:10px"><button class="btn" id="pickCust" style="width:100%">👥 ${t('chooseCustomer')}</button></div>
    <div class="row" style="margin-top:10px">
      <div class="f"><label class="lb">${t('billTo')}</label><input type="text" id="fBillTo" value="${esc(D.billTo)}" placeholder="सरपंच, ग्राम पंचायत ..."></div>
      <div class="f"><label class="lb">${t('address')}</label><input type="text" id="fAddr" value="${esc(D.address)}"></div>
    </div>
    <div class="row" style="margin-top:10px">
      <div class="f"><label class="lb">${t('periodFrom')}</label><input type="date" id="fFrom" value="${esc(D.from)}"></div>
      <div class="f"><label class="lb">${t('periodTo')}</label><input type="date" id="fTo" value="${esc(D.to)}"></div>
    </div>
  </div>
  ${auto?`<div class="card">
    <div class="row">
      <div class="f"><label class="lb">${t('totalAmt')}</label><input type="number" inputmode="decimal" id="fTarget" value="${esc(D.target)}" placeholder="0" style="font-size:24px;font-weight:700"></div>
      <div class="f" style="max-width:220px"><label class="lb">${t('itemCount')}</label>
        <div class="qty"><button data-c="-1">−</button><input type="number" id="fCount" value="${esc(D.count)}" inputmode="numeric"><button data-c="1">+</button></div></div>
    </div>
    <div class="btns stretch"><button class="btn primary big" id="makeBtn">⚡ ${t('makeBill')}</button>${D.lines.length?`<button class="btn big" id="mixBtn">🔀 ${t('reshuffle')}</button>`:''}</div>
  </div>`:''}
  ${D.status?`<div class="card bad">${esc(D.status)}</div>`:''}
  ${bar}
  <div class="lines" id="lines">${D.lines.map((l,i)=>lineHtml(l,i,auto)).join('')}</div>
  <div class="btns"><button class="btn" id="addLine">${t('addItem')}</button></div>
  ${auto && D.lines.length?`<p class="hint">${t('lockHint')}</p>`:''}
  <div class="btns stretch" style="margin-top:18px">
    <button class="btn primary big" id="savePrint">🖨️ ${t('savePrint')}</button>
    <button class="btn big" id="saveOnly">💾 ${t('saveBill')}</button>
  </div>
  <div class="btns"><button class="btn danger small" id="clearBtn">${t('clear')}</button></div>
  <p class="hint">${t('draftKept')}</p>`;

  $$('#modeSeg button').forEach(b=>b.onclick=()=>{ D.mode=b.dataset.m; D.lines.forEach(l=>l.locked=false); D.status=''; saveDraft(); viewNew(); });
  const bind=(id,key)=>{ const el=$(id); if(el) el.oninput=()=>{ D[key]=el.value; saveDraft(); }; };
  bind('#fBillNo','billNo'); bind('#fDate','date'); bind('#fBillTo','billTo'); bind('#fAddr','address'); bind('#fFrom','from'); bind('#fTo','to'); bind('#fTarget','target'); bind('#fCount','count');
  $('#pickCust').onclick=pickCustomer;
  const gs=$('#goSync'); if(gs) gs.onclick=()=>go('settings');
  if(auto){
    $$('[data-c]').forEach(b=>b.onclick=()=>{ D.count=Math.max(1,(parseInt($('#fCount').value)||0)+Number(b.dataset.c)); $('#fCount').value=D.count; saveDraft(); });
    $('#makeBtn').onclick=()=>makeAuto(true);
    const mb=$('#mixBtn'); if(mb) mb.onclick=()=>makeAuto(true);
    $('#fTarget').onchange=()=>{ if(D.lines.length) rebalance(); };
  }
  $('#addLine').onclick=()=>pickProduct(p=>{ const l=p; D.lines.push(l); if(D.mode==='auto' && toP(D.target)) rebalance(); else { saveDraft(); viewNew(); } });
  bindLines();
  $('#savePrint').onclick=()=>saveBill(true);
  $('#saveOnly').onclick=()=>saveBill(false);
  $('#clearBtn').onclick=async()=>{ if(await confirmBox(t('sure'), t('clear'))){ D=blankDraft(); saveDraft(); viewNew(); } };
}
function itemLabel(l){ const sh=shop(); if(sh.itemName==='hi') return l.nameHi||l.name; if(sh.itemName==='both') return l.name&&l.nameHi? `${l.name} (${l.nameHi})` : (l.name||l.nameHi); return l.name||l.nameHi; }
function lineHtml(l,i,auto){
  const sub = LANG==='hi' ? (l.nameHi && l.name ? l.name : '') : (l.nameHi && l.name ? l.nameHi : '');
  const main = LANG==='hi' ? (l.nameHi||l.name) : (l.name||l.nameHi);
  return `<div class="line" data-i="${i}">
    <div class="no">${i+1}</div>
    <div class="nm" data-act="swap">${l.key?'<span class="star">★</span> ':''}${esc(main)}${sub?`<small>${esc(sub)}</small>`:''}</div>
    <button class="x" data-act="del" title="${t('removeLine')}">✕</button>
    <div class="ctrl">
      <div class="qty"><button data-act="minus">−</button><input type="number" inputmode="numeric" data-act="qty" value="${esc(l.qty)}"><button data-act="plus">+</button></div>
      <span class="muted">×</span>
      <div class="rate"><input type="number" inputmode="decimal" data-act="rate" value="${esc(l.rate)}" step="any"></div>
      ${auto?`<button class="lock ${l.locked?'on':''}" data-act="lock">${l.locked?'🔒':'🔓'}</button>`:''}
      <span class="amt">₹${fmtP(toP(l.rate)*(Number(l.qty)||0))}</span>
    </div></div>`;
}
function bindLines(){
  $$('#lines .line').forEach(row=>{
    const i=Number(row.dataset.i), l=D.lines[i];
    const after=(lock)=>{ if(D.mode==='auto' && toP(D.target)){ if(lock) l.locked=true; rebalance(); } else { saveDraft(); viewNew(); } };
    $('[data-act=del]',row).onclick=()=>{ D.lines.splice(i,1); after(false); };
    $('[data-act=swap]',row).onclick=()=>pickProduct(p=>{ p.qty=l.qty; p.locked=false; D.lines[i]=p; after(false); });
    $('[data-act=minus]',row).onclick=()=>{ l.qty=Math.max(1,(Number(l.qty)||1)-1); after(true); };
    $('[data-act=plus]',row).onclick=()=>{ l.qty=(Number(l.qty)||0)+1; after(true); };
    const q=$('[data-act=qty]',row); q.onchange=()=>{ l.qty=Math.max(0,Math.round(Number(q.value)||0)); after(true); };
    const r=$('[data-act=rate]',row); r.onchange=()=>{ l.rate=Math.max(0,Number(r.value)||0); after(false); };
    const lk=$('[data-act=lock]',row); if(lk) lk.onclick=()=>{ l.locked=!l.locked; saveDraft(); viewNew(); };
  });
}
function statusFor(res){ return res.ok?'': res.reason==='small'? t('tooSmall') : t('noExact')+(res.rem? ` (${t('diff')} ₹${fmtP(res.rem)})`:''); }
function makeAuto(fresh){
  const tgt=toP(D.target);
  if(!tgt){ toast(t('enterTotal')); return; }
  if(!live('products').length){ toast(t('noProductsYet')); return; }
  const n=Math.max(1, parseInt(D.count)||1);
  let bestLines=null, bestRes=null;
  for(let k=0;k<8;k++){ // try a few random mixes, keep an exact one
    const lines=pickProducts(n, tgt); const res=solve(lines, tgt, false);
    if(!bestRes || (res.ok && !bestRes.ok) || (!bestRes.ok && Math.abs(res.rem)<Math.abs(bestRes.rem))){ bestLines=lines; bestRes=res; }
    if(res.ok) break;
  }
  D.lines=bestLines; D.status=statusFor(bestRes); saveDraft(); viewNew();
}
function rebalance(){
  const tgt=toP(D.target); if(!tgt){ saveDraft(); viewNew(); return; }
  const res=solve(D.lines, tgt, true); D.status=statusFor(res); saveDraft(); viewNew();
}

async function saveBill(andPrint){
  D.billNo=String(D.billNo||'').trim(); D.billTo=String(D.billTo||'').trim();
  if(!D.billNo){ toast(t('needBillNo')); $('#fBillNo')&&$('#fBillNo').focus(); return; }
  if(!D.billTo){ toast(t('needCustomer')); $('#fBillTo')&&$('#fBillTo').focus(); return; }
  const lines=D.lines.filter(l=>Number(l.qty)>0);
  if(!lines.length){ toast(t('needItems')); return; }
  if(D.mode==='auto' && toP(D.target) && linesTotal(lines)!==toP(D.target)){
    const msg = LANG==='hi' ? `बिल का योग ₹${fmtP(linesTotal(lines))} है, लक्ष्य ₹${fmtP(toP(D.target))} था। फिर भी सेव करें?` : `Bill total is ₹${fmtP(linesTotal(lines))} but the target was ₹${fmtP(toP(D.target))}. Save anyway?`;
    if(!(await confirmBox(msg, t('save')))) return;
  }
  const dup=live('bills').find(b=>String(b.billNo)===D.billNo && b.id!==D.id);
  if(dup && !(await confirmBox(t('dupBillNo'), t('save')))) return;
  const bill={ id:D.id||uid(), billNo:D.billNo, date:D.date||today(), from:D.from||'', to:D.to||'', customerId:D.customerId||'', billTo:D.billTo, address:D.address||'', mode:D.mode,
    lines:lines.map(l=>({pid:l.pid||'', name:l.name||'', nameHi:l.nameHi||'', unit:l.unit||'', rate:Number(l.rate)||0, qty:Number(l.qty)||0})),
    totalP:linesTotal(lines), createdAt:(S.bills.get(D.id)||{}).createdAt||now() };
  put('bills', bill);
  // remember new customers automatically
  if(!D.customerId && !live('customers').some(c=>c.billTo===bill.billTo)){ const c={id:uid(), billTo:bill.billTo, address:bill.address, mobile:''}; put('customers', c); }
  toast(t('saved')+' ✓');
  D=blankDraft(); saveDraft(); viewNew();
  if(andPrint) printBill(bill);
}

// ---------------------------------------------------------------- pickers
function pickCustomer(){
  const list=()=>live('customers').sort((a,b)=>a.billTo.localeCompare(b.billTo));
  modal(`<h3>${t('chooseCustomer')}</h3><input type="search" id="cq" placeholder="${t('search')}"><div class="list pick-list" id="cl" style="margin-top:10px"></div>
    <div class="btns stretch"><button class="btn" id="cclose">${t('close')}</button></div>`,(m,close)=>{
    const draw=()=>{ const q=$('#cq',m).value.toLowerCase(); const rows=list().filter(c=>(c.billTo+' '+c.address).toLowerCase().includes(q));
      $('#cl',m).innerHTML = rows.length? rows.map(c=>`<div class="item" data-id="${c.id}"><div class="grow"><div class="t">${esc(c.billTo)}</div><div class="s">${esc(c.address)}</div></div></div>`).join('') : `<div class="empty">${t('noCustomers')}</div>`;
      $$('#cl .item',m).forEach(el=>el.onclick=()=>{ const c=S.customers.get(el.dataset.id); D.customerId=c.id; D.billTo=c.billTo; D.address=c.address||''; saveDraft(); close(); viewNew(); });
    };
    $('#cq',m).oninput=draw; draw(); $('#cclose',m).onclick=close; setTimeout(()=>$('#cq',m).focus(),50);
  });
}
function pickProduct(cb){
  modal(`<h3>${t('pickProduct')}</h3><input type="search" id="pq" placeholder="${t('search')}"><div class="list pick-list" id="pl" style="margin-top:10px;max-height:50vh;overflow:auto"></div>
    <h3>${t('customItem')}</h3><div class="row"><div class="f"><input type="text" id="cn" placeholder="${t('item')}"></div><div class="f" style="max-width:120px"><input type="number" id="cr" placeholder="${t('rate')}" step="any" inputmode="decimal"></div><button class="btn primary" id="cu">${t('use')}</button></div>
    <div class="btns stretch"><button class="btn" id="pclose">${t('close')}</button></div>`,(m,close)=>{
    const draw=()=>{ const q=$('#pq',m).value.toLowerCase();
      const rows=sortedProducts().filter(p=>((p.name||'')+' '+(p.nameHi||'')).toLowerCase().includes(q)).slice(0,200);
      $('#pl',m).innerHTML = rows.length? rows.map(p=>`<div class="item" data-id="${p.id}"><div class="grow"><div class="t">${p.key?'<span class="star">★</span> ':''}${esc(LANG==='hi'?(p.nameHi||p.name):(p.name||p.nameHi))}</div><div class="s">${esc(LANG==='hi'?(p.nameHi?p.name:''):(p.nameHi||''))}</div></div><div class="r">₹${fmtRate(p.rate)}</div></div>`).join('') : `<div class="empty">${t('noProducts')}</div>`;
      $$('#pl .item',m).forEach(el=>el.onclick=()=>{ close(); cb(lineFromProduct(S.products.get(el.dataset.id))); });
    };
    $('#pq',m).oninput=draw; draw(); $('#pclose',m).onclick=close;
    $('#cu',m).onclick=()=>{ const n=$('#cn',m).value.trim(), r=Number($('#cr',m).value)||0; if(!n) return; close(); cb({pid:'',name:n,nameHi:'',unit:'',rate:r,qty:1,locked:false,key:false}); };
  });
}
const sortedProducts = () => live('products').sort((a,b)=>(b.key?1:0)-(a.key?1:0) || String(a.name||a.nameHi).localeCompare(String(b.name||b.nameHi)));

// ---------------------------------------------------------------- BILLS view
let billQ='', billFrom='', billTo='';
function filteredBills(){
  const q=billQ.toLowerCase().trim();
  return live('bills').filter(b=>{
    if(billFrom && b.date<billFrom) return false; if(billTo && b.date>billTo) return false;
    if(!q) return true;
    const hay=[b.billNo,b.billTo,b.address,dmy(b.date),fmtP(b.totalP),String(b.totalP/100),...b.lines.map(l=>l.name+' '+l.nameHi)].join(' ').toLowerCase();
    return hay.includes(q);
  }).sort((a,b)=> (b.date||'').localeCompare(a.date||'') || (parseInt(b.billNo)||0)-(parseInt(a.billNo)||0));
}
function viewBills(){
  const v=$('#view');
  v.innerHTML=`<h2>${t('tabBills')}</h2>
  <input type="search" id="bq" placeholder="${t('searchBills')}" value="${esc(billQ)}">
  <div class="row" style="margin-top:8px"><div class="f"><label class="lb">${t('from')}</label><input type="date" id="bf" value="${esc(billFrom)}"></div><div class="f"><label class="lb">${t('to')}</label><input type="date" id="bt" value="${esc(billTo)}"></div></div>
  <div class="btns"><button class="btn small" id="bx">📊 ${t('exportExcel')}</button><button class="btn small" id="bp">📄 ${t('exportPdf')}</button></div>
  <p class="muted small" id="bsum"></p>
  <div class="list" id="bl"></div>`;
  const draw=()=>{ const rows=filteredBills();
    $('#bsum').textContent = `${rows.length} ${t('billCount')} · ${t('sum')} ₹${fmtP(rows.reduce((s,b)=>s+b.totalP,0))}`;
    $('#bl').innerHTML = rows.length? rows.slice(0,300).map(b=>`<div class="item" data-id="${b.id}"><div class="grow"><div class="t">#${esc(b.billNo)} · ${esc(b.billTo)}</div><div class="s">${dmy(b.date)} · ${b.lines.length} ${t('items')}${b.from||b.to?` · ${dmy(b.from)} – ${dmy(b.to)}`:''}</div></div><div class="r">₹${fmtP(b.totalP)}</div></div>`).join('') : `<div class="empty">${t('noBills')}</div>`;
    $$('#bl .item').forEach(el=>el.onclick=()=>openBill(S.bills.get(el.dataset.id)));
  };
  $('#bq').oninput=e=>{ billQ=e.target.value; draw(); };
  $('#bf').onchange=e=>{ billFrom=e.target.value; draw(); };
  $('#bt').onchange=e=>{ billTo=e.target.value; draw(); };
  $('#bx').onclick=()=>exportBillsExcel(filteredBills());
  $('#bp').onclick=()=>printReport(filteredBills());
  draw();
}
function openBill(b){
  modal(`<h3>#${esc(b.billNo)} · ${esc(b.billTo)}</h3><div id="previewWrap"></div>
  <div class="btns stretch"><button class="btn primary big" data-a="print">🖨️ ${t('print')}</button></div>
  <div class="btns stretch"><button class="btn" data-a="edit">✏️ ${t('edit')}</button><button class="btn" data-a="copy">📋 ${t('copyNew')}</button></div>
  <div class="btns stretch"><button class="btn danger" data-a="del">${t('del')}</button><button class="btn" data-a="close">${t('close')}</button></div>`,(m,close)=>{
    const wrap=$('#previewWrap',m); wrap.innerHTML=sheetHtml(b);
    requestAnimationFrame(()=>{ const sh=$('.sheet',wrap); const sc=(wrap.clientWidth-24)/sh.offsetWidth; sh.style.transform=`scale(${sc})`; wrap.style.height=(sh.offsetHeight*sc+24)+'px'; });
    $('[data-a=print]',m).onclick=()=>printBill(b);
    $('[data-a=close]',m).onclick=close;
    const toDraft=(asNew)=>{ D={mode:b.mode==='auto'?'auto':'item', id:asNew?null:b.id, billNo:asNew?suggestBillNo():b.billNo, date:asNew?today():b.date, from:b.from, to:b.to, customerId:b.customerId, billTo:b.billTo, address:b.address,
        target:b.mode==='auto'?String(b.totalP/100):'', count:b.lines.length, lines:b.lines.map(l=>Object.assign({locked:false,key:!!(S.products.get(l.pid)||{}).key},l)), status:''}; saveDraft(); close(); go('new'); };
    $('[data-a=edit]',m).onclick=()=>toDraft(false);
    $('[data-a=copy]',m).onclick=()=>toDraft(true);
    $('[data-a=del]',m).onclick=async()=>{ if(await confirmBox(t('sure'), t('yesDelete'))){ remove('bills', b.id); close(); toast(t('deleted')); render(); } };
  });
}

// ---------------------------------------------------------------- PRINT
function billHtml(b, copyLabel){
  const sh=shop();
  const n=b.lines.length;
  const minRows = sh.layout==='stack' ? 10 : 16;
  const dense = n>24 ? 'xdense' : n>17 ? 'dense' : '';
  const rows = b.lines.map((l,i)=>`<tr><td class="c">${i+1}</td><td>${esc(itemLabel(l))}</td><td class="c">${esc(l.qty)}${l.unit?' '+esc(l.unit):''}</td><td class="n">${fmtRate(l.rate)}</td><td class="n">${fmtP(toP(l.rate)*l.qty)}</td></tr>`);
  for(let i=n;i<minRows;i++) rows.push('<tr><td></td><td></td><td></td><td></td><td></td></tr>');
  const w=amountWords(b.totalP);
  const period = (b.from||b.to) ? `<div class="mr"><span class="lab">अवधि / Period:</span><span class="fl">${dmy(b.from)}${b.from&&b.to?' से / to ':''}${dmy(b.to)}</span></div>` : '';
  return `<div class="bill ${dense}">
   <div class="tagrow"><div>GSTIN: <b>${esc(sh.gstin)}</b></div><div class="mid">बिल ऑफ सप्लाई / BILL OF SUPPLY</div><div class="mob">Mob.- ${esc(sh.mobiles).replace(/,\s*/g,'<br>')}</div></div>
   <div class="shop">${esc(sh.shopHi)}</div>
   <div class="shopen">${esc(sh.shopEn)}</div>
   <div class="addr">${esc(sh.addrHi)}${sh.addrEn?` / ${esc(sh.addrEn)}`:''}</div>
   <div class="comp">${esc(sh.compLine)}${sh.compLineHi?` / ${esc(sh.compLineHi)}`:''}</div>
   <div class="meta">
     <div class="mr"><span class="lab">क्रमांक / No.</span><span class="fl"><b>${esc(b.billNo)}</b></span><span class="lab">दिनांक / Date</span><span class="fl">${dmy(b.date)}</span></div>
     <div class="mr"><span class="lab">श्री / To</span><span class="fl">${esc(b.billTo)}</span></div>
     <div class="mr"><span class="lab">पता / Address</span><span class="fl">${esc(b.address)}</span></div>
     ${period}
   </div>
   <table><colgroup><col style="width:9%"><col><col style="width:15%"><col style="width:13%"><col style="width:17%"></colgroup>
    <thead><tr><th>क्र.<small>S.No.</small></th><th>विवरण<small>Particulars</small></th><th>मात्रा<small>Qty</small></th><th class="n">दर<small>Rate</small></th><th class="n">कीमत<small>Amount ₹</small></th></tr></thead>
    <tbody>${rows.join('')}</tbody>
    <tfoot><tr><td colspan="4" class="n">योग / Total ₹</td><td class="n">${fmtP(b.totalP)}</td></tr></tfoot>
   </table>
   ${sh.showWords!==false?`<div class="words">शब्दों में: ${esc(w.hi)}<br>In words: ${esc(w.en)}</div>`:''}
   <div class="foot">
     <div>भूल चूक लेनी देनी। / E.&amp;O.E.<br>प्रो. - ${esc(sh.owner)}${sh.ownerEn?` (${esc(sh.ownerEn)})`:''}<div class="copytag" style="text-align:left;margin-top:1mm">${esc(copyLabel)}</div></div>
     <div class="sign">वास्ते, ${esc(sh.shopHi)}<div class="sl">हस्ताक्षर / Authorised Signatory</div></div>
   </div>
  </div>`;
}
function sheetHtml(b){
  const sh=shop();
  return `<div class="sheet ${sh.layout==='stack'?'stack':''}"><div class="copy">${billHtml(b, TX.original[1]+' / '+TX.original[0])}</div><div class="copy">${billHtml(b, TX.duplicate[1]+' / '+TX.duplicate[0])}</div></div>`;
}
function setPage(orient){ $('#pagestyle').textContent=`@page{size:A4 ${orient};margin:0}`; }
function printBill(b){
  const sh=shop(); setPage(sh.layout==='stack'?'portrait':'landscape');
  $('#print').innerHTML=sheetHtml(b);
  const old=document.title; document.title=`Bill-${b.billNo}-${(b.billTo||'').replace(/[^\wऀ-ॿ]+/g,'_').slice(0,30)}`;
  setTimeout(()=>{ window.print(); document.title=old; }, 150);
}
function printReport(bills){
  setPage('portrait');
  const tot=bills.reduce((s,b)=>s+b.totalP,0); const sh=shop();
  $('#print').innerHTML=`<div class="report"><h2 style="margin:0">${esc(sh.shopHi)} — Bills</h2><p>${billFrom?dmy(billFrom):''}${billFrom||billTo?' – ':''}${billTo?dmy(billTo):''} ${billQ?'· "'+esc(billQ)+'"':''}</p>
   <table><thead><tr><th>Bill No.</th><th>Date</th><th>Customer</th><th>Period</th><th>Items</th><th>Amount ₹</th></tr></thead><tbody>
   ${bills.map(b=>`<tr><td>${esc(b.billNo)}</td><td>${dmy(b.date)}</td><td>${esc(b.billTo)}</td><td>${dmy(b.from)}${b.from||b.to?' – ':''}${dmy(b.to)}</td><td>${b.lines.length}</td><td class="n">${fmtP(b.totalP)}</td></tr>`).join('')}
   <tr><td colspan="5"><b>Total (${bills.length} bills)</b></td><td class="n"><b>${fmtP(tot)}</b></td></tr></tbody></table></div>`;
  setTimeout(()=>window.print(),150);
}

// ---------------------------------------------------------------- EXCEL
function needXLSX(){ if(!window.XLSX){ toast('Excel library still loading…'); return false; } return true; }
function downloadWb(wb, name){ XLSX.writeFile(wb, name); }
function exportBillsExcel(bills){
  if(!needXLSX()) return;
  const s1=bills.map(b=>({'Bill No':b.billNo,'Date':dmy(b.date),'Customer':b.billTo,'Address':b.address,'Period From':dmy(b.from),'Period To':dmy(b.to),'Items':b.lines.length,'Amount':b.totalP/100}));
  const s2=[]; bills.forEach(b=>b.lines.forEach((l,i)=>s2.push({'Bill No':b.billNo,'Date':dmy(b.date),'Customer':b.billTo,'S.No':i+1,'Item':l.name,'Hindi Name':l.nameHi,'Qty':l.qty,'Unit':l.unit,'Rate':l.rate,'Amount':toP(l.rate)*l.qty/100})));
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(s1), 'Bills'); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(s2), 'Items');
  downloadWb(wb, `Bills-${today()}.xlsx`);
}
function exportProducts(blank){
  if(!needXLSX()) return;
  const rows = blank ? [{'Name':'A4 Paper Ream','Hindi Name':'ए4 पेपर रीम','Rate':320,'Unit':'Ream','Key (Y/N)':'Y'}] :
    sortedProducts().map(p=>({'Name':p.name,'Hindi Name':p.nameHi,'Rate':p.rate,'Unit':p.unit,'Key (Y/N)':p.key?'Y':'N'}));
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows,{header:['Name','Hindi Name','Rate','Unit','Key (Y/N)']}), 'Products');
  downloadWb(wb, blank?'Products-template.xlsx':`Products-${today()}.xlsx`);
}
function exportCustomers(){
  if(!needXLSX()) return;
  const rows=live('customers').map(c=>({'Bill To':c.billTo,'Address':c.address,'Mobile':c.mobile}));
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows.length?rows:[{'Bill To':'सरपंच, ग्राम पंचायत ...','Address':'','Mobile':''}],{header:['Bill To','Address','Mobile']}), 'Customers');
  downloadWb(wb, `Customers-${today()}.xlsx`);
}
function readSheet(file){
  return new Promise((res,rej)=>{ const fr=new FileReader(); fr.onload=()=>{ try{ const wb=XLSX.read(new Uint8Array(fr.result),{type:'array'}); const ws=wb.Sheets[wb.SheetNames[0]]; res(XLSX.utils.sheet_to_json(ws,{defval:''})); }catch(e){ rej(e); } }; fr.onerror=rej; fr.readAsArrayBuffer(file); });
}
const pickCol = (row, names) => { const keys=Object.keys(row); for(const n of names){ const k=keys.find(k=>k.toLowerCase().replace(/[^a-zऀ-ॿ]/g,'').startsWith(n)); if(k!==undefined && row[k]!=='') return row[k]; } return ''; };
function chooseFile(accept, cb){ const i=document.createElement('input'); i.type='file'; i.accept=accept; i.onchange=()=>i.files[0]&&cb(i.files[0]); i.click(); }
function importProducts(){
  if(!needXLSX()) return;
  chooseFile('.xlsx,.xls,.csv', async f=>{
    try{
      const rows=await readSheet(f); let n=0;
      const byName=new Map(live('products').map(p=>[(p.name||p.nameHi).toLowerCase().trim(), p]));
      for(const r of rows){
        const name=String(pickCol(r,['name','नाम','item','product','vivaran','विवरण'])).trim();
        const nameHi=String(pickCol(r,['hindiname','hindi','हिंदी'])).trim();
        const rate=Number(String(pickCol(r,['rate','दर','price','mrp'])).replace(/[^\d.]/g,''))||0;
        const unit=String(pickCol(r,['unit','इकाई'])).trim();
        const keyV=String(pickCol(r,['key','मुख्य'])).trim().toLowerCase();
        if(!name && !nameHi) continue;
        const ex=byName.get((name||nameHi).toLowerCase());
        const rec=Object.assign(ex?Object.assign({},ex):{id:uid()}, {name, nameHi:nameHi||(ex&&ex.nameHi)||'', rate, unit, key:['y','yes','1','true','हाँ','हां'].includes(keyV)});
        delete rec.sample; put('products', rec); n++;
      }
      toast(`${t('imported')}: ${n} ${t('rows')}`); render();
    }catch(e){ toast('Could not read file: '+e.message, 4000); }
  });
}
function importCustomers(){
  if(!needXLSX()) return;
  chooseFile('.xlsx,.xls,.csv', async f=>{
    try{
      const rows=await readSheet(f); let n=0;
      const byName=new Map(live('customers').map(c=>[c.billTo.toLowerCase().trim(), c]));
      for(const r of rows){
        const billTo=String(pickCol(r,['billto','name','customer','श्री','नाम'])).trim(); if(!billTo) continue;
        const ex=byName.get(billTo.toLowerCase());
        put('customers', Object.assign(ex?Object.assign({},ex):{id:uid()}, {billTo, address:String(pickCol(r,['address','पता'])).trim(), mobile:String(pickCol(r,['mobile','phone','मोबाइल'])).trim()})); n++;
      }
      toast(`${t('imported')}: ${n} ${t('rows')}`); render();
    }catch(e){ toast('Could not read file: '+e.message, 4000); }
  });
}

// ---------------------------------------------------------------- PRODUCTS view
let prodQ='', prodKeyOnly=false;
function viewProducts(){
  const v=$('#view');
  const hasSample = live('products').some(p=>p.sample);
  v.innerHTML=`<h2>${t('tabProducts')} <span class="muted small">(${live('products').length})</span></h2>
  <div class="btns" style="margin-top:0"><button class="btn primary" id="pa">${t('addProduct')}</button><button class="btn" id="pi">📥 ${t('importFile')}</button><button class="btn small" id="px">📊 ${t('exportExcel')}</button><button class="btn small" id="pt">${t('template')}</button></div>
  ${hasSample?`<p class="hint">${LANG==='hi'?'ये नमूना सामान हैं। असली सूची इम्पोर्ट करने पर इन्हें हटा सकते हैं:':'These are sample products. After importing your real list you can remove them:'} <button class="btn small danger" id="rmSample">${LANG==='hi'?'नमूना हटाएँ':'Remove samples'}</button></p>`:''}
  <input type="search" id="pq" placeholder="${t('search')}" value="${esc(prodQ)}" style="margin-top:10px">
  <div class="seg" style="margin-top:8px"><button class="${!prodKeyOnly?'on':''}" data-k="0">${t('all')}</button><button class="${prodKeyOnly?'on':''}" data-k="1">★ ${t('keyOnly')}</button></div>
  <div class="list" id="plist" style="margin-top:10px"></div>`;
  const draw=()=>{ const q=prodQ.toLowerCase();
    const rows=sortedProducts().filter(p=>(!prodKeyOnly||p.key) && ((p.name||'')+' '+(p.nameHi||'')).toLowerCase().includes(q));
    $('#plist').innerHTML = rows.length? rows.map(p=>`<div class="item" data-id="${p.id}"><button class="keybtn ${p.key?'on':''}" data-key="${p.id}">★</button><div class="grow"><div class="t">${esc(LANG==='hi'?(p.nameHi||p.name):(p.name||p.nameHi))}</div><div class="s">${esc(LANG==='hi'?(p.nameHi?p.name:''):(p.nameHi||''))}${p.unit?' · '+esc(p.unit):''}</div></div><div class="r">₹${fmtRate(p.rate)}</div></div>`).join('') : `<div class="empty">${t('noProducts')}</div>`;
    $$('#plist .item').forEach(el=>el.onclick=e=>{ if(e.target.dataset.key) return; editProduct(S.products.get(el.dataset.id)); });
    $$('#plist [data-key]').forEach(b=>b.onclick=()=>{ const p=Object.assign({},S.products.get(b.dataset.key)); p.key=!p.key; put('products',p); draw(); });
  };
  $('#pq').oninput=e=>{ prodQ=e.target.value; draw(); };
  $$('[data-k]').forEach(b=>b.onclick=()=>{ prodKeyOnly=b.dataset.k==='1'; viewProducts(); });
  $('#pa').onclick=()=>editProduct(null); $('#pi').onclick=importProducts; $('#px').onclick=()=>exportProducts(false); $('#pt').onclick=()=>exportProducts(true);
  const rs=$('#rmSample'); if(rs) rs.onclick=async()=>{ if(await confirmBox(t('sure'), t('yesDelete'))){ live('products').filter(p=>p.sample).forEach(p=>remove('products',p.id)); live('customers').filter(c=>c.sample).forEach(c=>remove('customers',c.id)); viewProducts(); } };
  draw();
}
function editProduct(p){
  const isNew=!p; p=p?Object.assign({},p):{id:uid(),name:'',nameHi:'',rate:'',unit:'',key:false};
  modal(`<h3>${isNew?t('addProduct'):t('edit')}</h3>
   <label class="lb">${t('name')}</label><input type="text" id="en" value="${esc(p.name)}">
   <label class="lb" style="margin-top:8px">${t('nameHi')}</label><input type="text" id="eh" value="${esc(p.nameHi)}">
   <div class="row" style="margin-top:8px"><div class="f"><label class="lb">${t('rate')} ₹</label><input type="number" id="er" value="${esc(p.rate)}" step="any" inputmode="decimal"></div><div class="f"><label class="lb">${t('unit')}</label><input type="text" id="eu" value="${esc(p.unit)}" placeholder="Pcs / Ream / Page"></div></div>
   <label style="display:flex;gap:10px;align-items:center;margin-top:12px;font-size:18px"><input type="checkbox" id="ek" ${p.key?'checked':''} style="width:26px;height:26px"> <span class="star">★</span> ${t('keyItem')}</label>
   <div class="btns stretch"><button class="btn" id="ec">${t('cancel')}</button><button class="btn primary" id="es">${t('save')}</button></div>
   ${isNew?'':`<div class="btns"><button class="btn danger small" id="ed">${t('del')}</button></div>`}`,(m,close)=>{
    $('#ec',m).onclick=close;
    $('#es',m).onclick=()=>{ p.name=$('#en',m).value.trim(); p.nameHi=$('#eh',m).value.trim(); p.rate=Number($('#er',m).value)||0; p.unit=$('#eu',m).value.trim(); p.key=$('#ek',m).checked; if(!p.name&&!p.nameHi) return; delete p.sample; put('products',p); close(); toast(t('saved')); render(); };
    const d=$('#ed',m); if(d) d.onclick=async()=>{ if(await confirmBox(t('sure'), t('yesDelete'))){ remove('products',p.id); close(); render(); } };
    setTimeout(()=>$('#en',m).focus(),50);
  });
}

// ---------------------------------------------------------------- CUSTOMERS view
let custQ='';
function viewCustomers(){
  const v=$('#view');
  v.innerHTML=`<h2>${t('tabCustomers')} <span class="muted small">(${live('customers').length})</span></h2>
  <div class="btns" style="margin-top:0"><button class="btn primary" id="ca">${t('addCustomer')}</button><button class="btn" id="ci">📥 ${t('importFile')}</button><button class="btn small" id="cx">📊 ${t('exportExcel')}</button></div>
  <input type="search" id="cq" placeholder="${t('search')}" value="${esc(custQ)}" style="margin-top:10px">
  <div class="list" id="clist" style="margin-top:10px"></div>`;
  const draw=()=>{ const q=custQ.toLowerCase();
    const rows=live('customers').filter(c=>(c.billTo+' '+c.address+' '+(c.mobile||'')).toLowerCase().includes(q)).sort((a,b)=>a.billTo.localeCompare(b.billTo));
    $('#clist').innerHTML = rows.length? rows.map(c=>{ const nb=live('bills').filter(b=>b.customerId===c.id||b.billTo===c.billTo); return `<div class="item" data-id="${c.id}"><div class="grow"><div class="t">${esc(c.billTo)}</div><div class="s">${esc(c.address)}${c.mobile?' · '+esc(c.mobile):''}</div></div><div class="r small">${nb.length} ${t('billCount')}</div></div>`; }).join('') : `<div class="empty">${t('noCustomers')}</div>`;
    $$('#clist .item').forEach(el=>el.onclick=()=>editCustomer(S.customers.get(el.dataset.id)));
  };
  $('#cq').oninput=e=>{ custQ=e.target.value; draw(); };
  $('#ca').onclick=()=>editCustomer(null); $('#ci').onclick=importCustomers; $('#cx').onclick=exportCustomers;
  draw();
}
function editCustomer(c){
  const isNew=!c; c=c?Object.assign({},c):{id:uid(),billTo:'सरपंच, ग्राम पंचायत ',address:'',mobile:''};
  modal(`<h3>${isNew?t('addCustomer'):t('edit')}</h3>
   <label class="lb">${t('billTo')}</label><input type="text" id="cb" value="${esc(c.billTo)}">
   <label class="lb" style="margin-top:8px">${t('address')}</label><input type="text" id="cad" value="${esc(c.address)}">
   <label class="lb" style="margin-top:8px">${t('mobile')}</label><input type="tel" id="cm" value="${esc(c.mobile)}">
   <div class="btns stretch"><button class="btn" id="cc">${t('cancel')}</button><button class="btn primary" id="cs">${t('save')}</button></div>
   ${isNew?'':`<div class="btns stretch"><button class="btn" id="cn">🧾 ${t('newBill')}</button><button class="btn danger" id="cd">${t('del')}</button></div>`}`,(m,close)=>{
    $('#cc',m).onclick=close;
    const read=()=>{ c.billTo=$('#cb',m).value.trim(); c.address=$('#cad',m).value.trim(); c.mobile=$('#cm',m).value.trim(); };
    $('#cs',m).onclick=()=>{ read(); if(!c.billTo) return; delete c.sample; put('customers',c); close(); toast(t('saved')); render(); };
    const nb=$('#cn',m); if(nb) nb.onclick=()=>{ read(); D.customerId=c.id; D.billTo=c.billTo; D.address=c.address; saveDraft(); close(); go('new'); };
    const d=$('#cd',m); if(d) d.onclick=async()=>{ if(await confirmBox(t('sure'), t('yesDelete'))){ remove('customers',c.id); close(); render(); } };
    const inp=$('#cb',m); setTimeout(()=>{ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); },50);
  });
}

// ---------------------------------------------------------------- SETTINGS view
let installEvt=null;
window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); installEvt=e; if(TAB==='settings') render(); });
function viewSettings(){
  const sh=shop(); const v=$('#view');
  const f=(id,label,val)=>`<label class="lb" style="margin-top:8px">${label}</label><input type="text" id="${id}" value="${esc(val)}">`;
  v.innerHTML=`<h2>${t('tabSettings')}</h2>
  ${installEvt?`<div class="card"><button class="btn primary big" id="inst" style="width:100%">📲 ${t('install')}</button></div>`:''}
  <div class="card"><h3 style="margin-top:0">${t('sync')}</h3><div id="syncBox"></div></div>
  <div class="card"><h3 style="margin-top:0">${t('printLayout')}</h3>
    <select id="sl"><option value="side" ${sh.layout!=='stack'?'selected':''}>${t('layoutSide')}</option><option value="stack" ${sh.layout==='stack'?'selected':''}>${t('layoutStack')}</option></select>
    <label class="lb" style="margin-top:8px">${t('itemNameOnBill')}</label>
    <select id="sn"><option value="en" ${sh.itemName==='en'?'selected':''}>${t('nmEn')}</option><option value="hi" ${sh.itemName==='hi'?'selected':''}>${t('nmHi')}</option><option value="both" ${sh.itemName==='both'?'selected':''}>${t('nmBoth')}</option></select>
    <label class="lb" style="margin-top:8px">${t('defaultCount')}</label><input type="number" id="sc" value="${esc(sh.defaultCount)}" inputmode="numeric">
    <label style="display:flex;gap:10px;align-items:center;margin-top:12px"><input type="checkbox" id="sw" ${sh.showWords!==false?'checked':''} style="width:24px;height:24px"> ${LANG==='hi'?'रकम शब्दों में छापें':'Print amount in words'}</label>
  </div>
  <div class="card"><h3 style="margin-top:0">${t('shop')}</h3>
    ${f('s1','दुकान का नाम (हिंदी)',sh.shopHi)}${f('s2','Shop name (English)',sh.shopEn)}${f('s3','पता (हिंदी)',sh.addrHi)}${f('s4','Address (English)',sh.addrEn)}
    ${f('s5','Mobile',sh.mobiles)}${f('s6','GSTIN',sh.gstin)}${f('s7','प्रो. (हिंदी)',sh.owner)}${f('s8','Proprietor (English)',sh.ownerEn)}${f('s9','Composition line',sh.compLine)}${f('s10','कम्पोजीशन लाइन (हिंदी)',sh.compLineHi)}
    <div class="btns"><button class="btn primary" id="ss">${t('save')}</button></div>
  </div>
  <div class="card"><h3 style="margin-top:0">${t('backup')}</h3>
    <div class="btns" style="margin-top:0"><button class="btn" id="bk">💾 ${t('downloadBackup')}</button><button class="btn" id="rs">♻️ ${t('restoreBackup')}</button></div>
    ${!live('products').length?`<div class="btns"><button class="btn" id="ls">${t('loadSample')}</button></div>`:''}
  </div>
  <p class="muted small" style="text-align:center">Aishwarya Bill · v${VERSION}</p>`;
  const inst=$('#inst'); if(inst) inst.onclick=async()=>{ installEvt.prompt(); await installEvt.userChoice; installEvt=null; render(); };
  $('#sl').onchange=e=>saveShop({layout:e.target.value});
  $('#sn').onchange=e=>saveShop({itemName:e.target.value});
  $('#sc').onchange=e=>{ const n=Math.max(1,parseInt(e.target.value)||8); saveShop({defaultCount:n}); if(!D.lines.length){ D.count=n; saveDraft(); } };
  $('#sw').onchange=e=>saveShop({showWords:e.target.checked});
  $('#ss').onclick=()=>{ saveShop({shopHi:$('#s1').value,shopEn:$('#s2').value,addrHi:$('#s3').value,addrEn:$('#s4').value,mobiles:$('#s5').value,gstin:$('#s6').value,owner:$('#s7').value,ownerEn:$('#s8').value,compLine:$('#s9').value,compLineHi:$('#s10').value}); toast(t('saved')); };
  $('#bk').onclick=()=>{ const data={app:'aishbill',v:1,at:new Date().toISOString()}; COLLS.forEach(c=>data[c]=[...S[c].values()]);
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'})); a.download=`aishwarya-bill-backup-${today()}.json`; a.click(); };
  $('#rs').onclick=()=>chooseFile('.json,application/json', async file=>{
    try{ const data=JSON.parse(await file.text()); if(data.app!=='aishbill') throw new Error('not a backup');
      if(!(await confirmBox(t('sure'), t('restoreBackup')))) return;
      COLLS.forEach(c=>(data[c]||[]).forEach(r=>{ const cur=S[c].get(r.id); if(!cur || (r.updatedAt||0)>=(cur.updatedAt||0)) put(c, r); }));
      toast(t('saved')); render(); }catch(e){ toast('Backup error: '+e.message, 4000); } });
  const lsb=$('#ls'); if(lsb) lsb.onclick=()=>{ loadSample(); toast(t('saved')); render(); };
  Sync.renderBox($('#syncBox'));
}

// ---------------------------------------------------------------- SYNC (Firebase Auth + Firestore, optional)
const Sync = (()=>{
  let fb=null, db=null, user=null, state='off', unsubs=[], err='';
  const cfg = () => { if(window.FIREBASE_CONFIG) return window.FIREBASE_CONFIG; try{ return JSON.parse(localStorage.getItem('fbcfg')||'null'); }catch(e){ return null; } };
  function loadScript(src){ return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
  async function init(){
    const c=cfg(); if(!c) { state='off'; renderDot(); return; }
    try{
      if(!window.firebase){ await loadScript('vendor/firebase-app-compat.js'); await loadScript('vendor/firebase-auth-compat.js'); await loadScript('vendor/firebase-firestore-compat.js'); }
      fb = firebase.apps.length ? firebase.app() : firebase.initializeApp(c);
      db = firebase.firestore();
      try{ await db.enablePersistence({synchronizeTabs:true}); }catch(e){}
      firebase.auth().onAuthStateChanged(u=>{ user=u; if(u) start(); else { stop(); state='signedout'; renderDot(); softRender(); } });
    }catch(e){ err=String(e.message||e); state='error'; renderDot(); }
  }
  function stop(){ unsubs.forEach(f=>f()); unsubs=[]; }
  function start(){
    stop(); state=navigator.onLine?'on':'offline'; renderDot();
    const base=db.collection('shops').doc(user.uid);
    COLLS.forEach(c=>{
      let first=true;
      unsubs.push(base.collection(c).onSnapshot({includeMetadataChanges:false}, snap=>{
        let changed=false; const remoteIds=new Set();
        snap.docChanges().forEach(ch=>{ const r=ch.doc.data(); remoteIds.add(r.id); const cur=S[c].get(r.id);
          if(!cur || (r.updatedAt||0) > (cur.updatedAt||0)){ put(c, r, true); changed=true; } });
        if(first){ first=false; // push local records the cloud doesn't have yet (or has older copies of)
          snap.docs.forEach(d=>remoteIds.add(d.id));
          const remoteMap=new Map(snap.docs.map(d=>[d.id, d.data().updatedAt||0]));
          S[c].forEach(rec=>{ if(!remoteMap.has(rec.id) || (rec.updatedAt||0) > remoteMap.get(rec.id)) push(c, rec); });
        }
        if(changed) softRender();
        state=snap.metadata.fromCache && !navigator.onLine ? 'offline':'on'; renderDot();
      }, e=>{ err=String(e.message||e); state='error'; renderDot(); }));
    });
    softRender();
  }
  function push(c, rec){ if(!db||!user) return; db.collection('shops').doc(user.uid).collection(c).doc(rec.id).set(JSON.parse(JSON.stringify(rec))).catch(e=>{ err=String(e.message||e); state='error'; renderDot(); }); }
  function renderDot(){ const el=$('#syncDot'); if(!el) return;
    el.textContent = state==='on'?'☁️ '+t('syncOn') : state==='offline'?'📴 '+t('syncOffline') : state==='error'?'⚠️ Sync' : state==='signedout'?'☁️ —' : '';
    el.style.display = state==='off'?'none':''; }
  function renderBox(box){
    const c=cfg();
    if(!c){
      box.innerHTML=`<p class="small muted">${LANG==='hi'?'अभी बिल सिर्फ इसी डिवाइस पर सेव हो रहे हैं। फ़ोन और कंप्यूटर को जोड़ने के लिए Firebase सेटअप कोड यहाँ डालें (एक बार)।':'Bills are saved on this device only. To link phone and computer, paste the Firebase setup code here once.'}</p>
        <label class="lb">${t('fbConfig')}</label><textarea id="fbc" placeholder='{ "apiKey": "...", "authDomain": "...", "projectId": "...", "appId": "..." }'></textarea>
        <div class="btns"><button class="btn primary" id="fbs">${t('save')}</button></div>`;
      $('#fbs',box).onclick=()=>{ try{ let txt=$('#fbc',box).value.trim();
          const m=txt.match(/\{[\s\S]*\}/); if(!m) throw new Error('no { }'); txt=m[0];
          let obj; try{ obj=JSON.parse(txt); }catch(e){ obj=Function('return ('+txt+')')(); }
          if(!obj.apiKey||!obj.projectId) throw new Error('apiKey / projectId missing');
          localStorage.setItem('fbcfg', JSON.stringify(obj)); toast(t('saved')); init().then(()=>render()); }catch(e){ toast('Setup code error: '+e.message, 4000); } };
      return;
    }
    if(user){
      box.innerHTML=`<p>✅ ${esc(user.email)}</p><p class="small muted">${state==='on'?t('syncOn'):state==='offline'?t('syncOffline'):esc(err)}</p><div class="btns"><button class="btn small" id="so">${t('signOut')}</button></div>`;
      $('#so',box).onclick=()=>firebase.auth().signOut();
      return;
    }
    box.innerHTML=`<p class="small muted">${LANG==='hi'?'दोनों डिवाइस पर एक ही ईमेल और पासवर्ड से साइन इन करें।':'Sign in with the same email and password on both devices.'}</p>
      <label class="lb">${t('email')}</label><input type="email" id="fe" autocomplete="username">
      <label class="lb" style="margin-top:8px">${t('password')}</label><input type="password" id="fp" autocomplete="current-password">
      <div class="btns"><button class="btn primary" id="fl">${t('signIn')}</button></div>
      ${err?`<p class="bad small">${esc(err)}</p>`:''}
      ${window.FIREBASE_CONFIG?'':`<div class="btns"><button class="btn small danger" id="fr">${LANG==='hi'?'सेटअप कोड हटाएँ':'Remove setup code'}</button></div>`}`;
    $('#fl',box).onclick=async()=>{
      if(!window.firebase){ toast('Sync not loaded yet (offline?)'); return; }
      const e=$('#fe',box).value.trim(), p=$('#fp',box).value;
      try{ await firebase.auth().signInWithEmailAndPassword(e,p); err=''; }
      catch(x){ if(x.code==='auth/operation-not-allowed'){ err=LANG==='hi'?'Firebase में Email/Password साइन-इन चालू नहीं है।':'Email/Password sign-in is not enabled in Firebase yet.'; render(); return; }
        if(x.code==='auth/user-not-found'||x.code==='auth/invalid-credential'||x.code==='auth/invalid-login-credentials'){
          try{ await firebase.auth().createUserWithEmailAndPassword(e,p); err=''; }catch(y){ err=y.message; render(); } }
        else { err=x.message; render(); } }
    };
    const fr=$('#fr',box); if(fr) fr.onclick=()=>{ localStorage.removeItem('fbcfg'); location.reload(); };
  }
  window.addEventListener('online', ()=>{ if(user){ state='on'; renderDot(); } });
  window.addEventListener('offline', ()=>{ if(user){ state='offline'; renderDot(); } });
  return {init, push, renderDot, renderBox, get state(){ return state; }};
})();
// re-render after cloud changes, but never while the person is typing
const softRender = debounce(()=>{ const a=document.activeElement; if(a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) { softRender(); return; } if(!document.querySelector('.modal-bg')) render(); }, 600);

// ---------------------------------------------------------------- boot
const VERSION='1.1.0';
async function boot(){
  await loadAll();
  if(!S.products.size && !localStorage.getItem('seeded')){ loadSample(); try{ localStorage.setItem('seeded','1'); }catch(e){} }
  loadDraft();
  $('#langBtn').onclick=()=>{ LANG=LANG==='hi'?'en':'hi'; try{ localStorage.setItem('lang',LANG); }catch(e){} renderTabs(); render(); };
  renderTabs(); render();
  Sync.init();
  if('serviceWorker' in navigator && location.protocol==='https:'){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
}
// small hook for automated tests
window.__AB = {solve, pickProducts, S, live, put, amountWords, toP, get D(){return D;}};
boot();
})();
