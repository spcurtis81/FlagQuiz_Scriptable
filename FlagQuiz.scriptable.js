// 🌍 Flag Quiz — Fast & Robust
// - Decks (no repeats per difficulty)
// - Normal mode (same UI as before)
// - 30s Challenge: single-screen, memory-preloaded images (no network mid-round)
// - Offline cache + reload link
// - Scores page

//---------------------------
// Files & directories
//---------------------------
const APP_DIR='FlagQuiz', STATE_FILE='state.json', COUNTRIES_FILE='countries.json', CACHE_DIR='cache';
const fm=FileManager.iCloud(), appDir=fm.joinPath(fm.documentsDirectory(),APP_DIR);
const statePath=fm.joinPath(appDir,STATE_FILE), countriesPath=fm.joinPath(appDir,COUNTRIES_FILE);
const cacheDir=fm.joinPath(appDir,CACHE_DIR);
if(!fm.fileExists(appDir)) fm.createDirectory(appDir,true);
if(!fm.fileExists(cacheDir)) fm.createDirectory(cacheDir,true);

//---------------------------
// Countries (195) + difficulty buckets
//---------------------------
const FULL_SET=[{"name":"Afghanistan","iso2":"af"},{"name":"Albania","iso2":"al"},{"name":"Algeria","iso2":"dz"},{"name":"Andorra","iso2":"ad"},{"name":"Angola","iso2":"ao"},{"name":"Antigua and Barbuda","iso2":"ag"},{"name":"Argentina","iso2":"ar"},{"name":"Armenia","iso2":"am"},{"name":"Australia","iso2":"au"},{"name":"Austria","iso2":"at"},{"name":"Azerbaijan","iso2":"az"},{"name":"Bahamas","iso2":"bs"},{"name":"Bahrain","iso2":"bh"},{"name":"Bangladesh","iso2":"bd"},{"name":"Barbados","iso2":"bb"},{"name":"Belarus","iso2":"by"},{"name":"Belgium","iso2":"be"},{"name":"Belize","iso2":"bz"},{"name":"Benin","iso2":"bj"},{"name":"Bhutan","iso2":"bt"},{"name":"Bolivia","iso2":"bo"},{"name":"Bosnia and Herzegovina","iso2":"ba"},{"name":"Botswana","iso2":"bw"},{"name":"Brazil","iso2":"br"},{"name":"Brunei","iso2":"bn"},{"name":"Bulgaria","iso2":"bg"},{"name":"Burkina Faso","iso2":"bf"},{"name":"Burundi","iso2":"bi"},{"name":"Cabo Verde","iso2":"cv"},{"name":"Cambodia","iso2":"kh"},{"name":"Cameroon","iso2":"cm"},{"name":"Canada","iso2":"ca"},{"name":"Central African Republic","iso2":"cf"},{"name":"Chad","iso2":"td"},{"name":"Chile","iso2":"cl"},{"name":"China","iso2":"cn"},{"name":"Colombia","iso2":"co"},{"name":"Comoros","iso2":"km"},{"name":"Congo, Democratic Republic of the","iso2":"cd"},{"name":"Congo, Republic of the","iso2":"cg"},{"name":"Costa Rica","iso2":"cr"},{"name":"Cote d'Ivoire","iso2":"ci"},{"name":"Croatia","iso2":"hr"},{"name":"Cuba","iso2":"cu"},{"name":"Cyprus","iso2":"cy"},{"name":"Czechia","iso2":"cz"},{"name":"Denmark","iso2":"dk"},{"name":"Djibouti","iso2":"dj"},{"name":"Dominica","iso2":"dm"},{"name":"Dominican Republic","iso2":"do"},{"name":"Ecuador","iso2":"ec"},{"name":"Egypt","iso2":"eg"},{"name":"El Salvador","iso2":"sv"},{"name":"Equatorial Guinea","iso2":"gq"},{"name":"Eritrea","iso2":"er"},{"name":"Estonia","iso2":"ee"},{"name":"Eswatini","iso2":"sz"},{"name":"Ethiopia","iso2":"et"},{"name":"Fiji","iso2":"fj"},{"name":"Finland","iso2":"fi"},{"name":"France","iso2":"fr"},{"name":"Gabon","iso2":"ga"},{"name":"Gambia","iso2":"gm"},{"name":"Georgia","iso2":"ge"},{"name":"Germany","iso2":"de"},{"name":"Ghana","iso2":"gh"},{"name":"Greece","iso2":"gr"},{"name":"Grenada","iso2":"gd"},{"name":"Guatemala","iso2":"gt"},{"name":"Guinea","iso2":"gn"},{"name":"Guinea-Bissau","iso2":"gw"},{"name":"Guyana","iso2":"gy"},{"name":"Haiti","iso2":"ht"},{"name":"Honduras","iso2":"hn"},{"name":"Hungary","iso2":"hu"},{"name":"Iceland","iso2":"is"},{"name":"India","iso2":"in"},{"name":"Indonesia","iso2":"id"},{"name":"Iran","iso2":"ir"},{"name":"Iraq","iso2":"iq"},{"name":"Ireland","iso2":"ie"},{"name":"Israel","iso2":"il"},{"name":"Italy","iso2":"it"},{"name":"Jamaica","iso2":"jm"},{"name":"Japan","iso2":"jp"},{"name":"Jordan","iso2":"jo"},{"name":"Kazakhstan","iso2":"kz"},{"name":"Kenya","iso2":"ke"},{"name":"Kiribati","iso2":"ki"},{"name":"Korea, North","iso2":"kp"},{"name":"Korea, South","iso2":"kr"},{"name":"Kuwait","iso2":"kw"},{"name":"Kyrgyzstan","iso2":"kg"},{"name":"Laos","iso2":"la"},{"name":"Latvia","iso2":"lv"},{"name":"Lebanon","iso2":"lb"},{"name":"Lesotho","iso2":"ls"},{"name":"Liberia","iso2":"lr"},{"name":"Libya","iso2":"ly"},{"name":"Liechtenstein","iso2":"li"},{"name":"Lithuania","iso2":"lt"},{"name":"Luxembourg","iso2":"lu"},{"name":"Madagascar","iso2":"mg"},{"name":"Malawi","iso2":"mw"},{"name":"Malaysia","iso2":"my"},{"name":"Maldives","iso2":"mv"},{"name":"Mali","iso2":"ml"},{"name":"Malta","iso2":"mt"},{"name":"Marshall Islands","iso2":"mh"},{"name":"Mauritania","iso2":"mr"},{"name":"Mauritius","iso2":"mu"},{"name":"Mexico","iso2":"mx"},{"name":"Micronesia","iso2":"fm"},{"name":"Moldova","iso2":"md"},{"name":"Monaco","iso2":"mc"},{"name":"Mongolia","iso2":"mn"},{"name":"Montenegro","iso2":"me"},{"name":"Morocco","iso2":"ma"},{"name":"Mozambique","iso2":"mz"},{"name":"Myanmar","iso2":"mm"},{"name":"Namibia","iso2":"na"},{"name":"Nauru","iso2":"nr"},{"name":"Nepal","iso2":"np"},{"name":"Netherlands","iso2":"nl"},{"name":"New Zealand","iso2":"nz"},{"name":"Nicaragua","iso2":"ni"},{"name":"Niger","iso2":"ne"},{"name":"Nigeria","iso2":"ng"},{"name":"North Macedonia","iso2":"mk"},{"name":"Norway","iso2":"no"},{"name":"Oman","iso2":"om"},{"name":"Pakistan","iso2":"pk"},{"name":"Palau","iso2":"pw"},{"name":"Panama","iso2":"pa"},{"name":"Papua New Guinea","iso2":"pg"},{"name":"Paraguay","iso2":"py"},{"name":"Peru","iso2":"pe"},{"name":"Philippines","iso2":"ph"},{"name":"Poland","iso2":"pl"},{"name":"Portugal","iso2":"pt"},{"name":"Qatar","iso2":"qa"},{"name":"Romania","iso2":"ro"},{"name":"Russia","iso2":"ru"},{"name":"Rwanda","iso2":"rw"},{"name":"Saint Kitts and Nevis","iso2":"kn"},{"name":"Saint Lucia","iso2":"lc"},{"name":"Saint Vincent and the Grenadines","iso2":"vc"},{"name":"Samoa","iso2":"ws"},{"name":"San Marino","iso2":"sm"},{"name":"Sao Tome and Principe","iso2":"st"},{"name":"Saudi Arabia","iso2":"sa"},{"name":"Senegal","iso2":"sn"},{"name":"Serbia","iso2":"rs"},{"name":"Seychelles","iso2":"sc"},{"name":"Sierra Leone","iso2":"sl"},{"name":"Singapore","iso2":"sg"},{"name":"Slovakia","iso2":"sk"},{"name":"Slovenia","iso2":"si"},{"name":"Solomon Islands","iso2":"sb"},{"name":"Somalia","iso2":"so"},{"name":"South Africa","iso2":"za"},{"name":"South Sudan","iso2":"ss"},{"name":"Spain","iso2":"es"},{"name":"Sri Lanka","iso2":"lk"},{"name":"Sudan","iso2":"sd"},{"name":"Suriname","iso2":"sr"},{"name":"Sweden","iso2":"se"},{"name":"Switzerland","iso2":"ch"},{"name":"Syria","iso2":"sy"},{"name":"Tajikistan","iso2":"tj"},{"name":"Tanzania","iso2":"tz"},{"name":"Thailand","iso2":"th"},{"name":"Timor-Leste","iso2":"tl"},{"name":"Togo","iso2":"tg"},{"name":"Tonga","iso2":"to"},{"name":"Trinidad and Tobago","iso2":"tt"},{"name":"Tunisia","iso2":"tn"},{"name":"Turkey","iso2":"tr"},{"name":"Turkmenistan","iso2":"tm"},{"name":"Tuvalu","iso2":"tv"},{"name":"Uganda","iso2":"ug"},{"name":"Ukraine","iso2":"ua"},{"name":"United Arab Emirates","iso2":"ae"},{"name":"United Kingdom","iso2":"gb"},{"name":"United States","iso2":"us"},{"name":"Uruguay","iso2":"uy"},{"name":"Uzbekistan","iso2":"uz"},{"name":"Vanuatu","iso2":"vu"},{"name":"Vatican City","iso2":"va"},{"name":"Venezuela","iso2":"ve"},{"name":"Vietnam","iso2":"vn"},{"name":"Yemen","iso2":"ye"},{"name":"Zambia","iso2":"zm"},{"name":"Zimbabwe","iso2":"zw"}];

const MIN_VALID_COUNT=180;
let COUNTRIES=[], useFile=false;
if(fm.fileExists(countriesPath)){await fm.downloadFileFromiCloud(countriesPath); try{const p=JSON.parse(fm.readString(countriesPath)); if(Array.isArray(p)&&p.length>=MIN_VALID_COUNT){COUNTRIES=p;useFile=true;}}catch{}}
if(!useFile){COUNTRIES=FULL_SET; fm.writeString(countriesPath, JSON.stringify(FULL_SET,null,2));}

const EASY_SET=new Set(["United States","United Kingdom","France","Germany","Italy","Spain","Portugal","Netherlands","Belgium","Ireland","Sweden","Norway","Denmark","Finland","Switzerland","Austria","Poland","Czechia","Greece","Turkey","Russia","Ukraine","Canada","Mexico","Brazil","Argentina","Japan","Korea, South","China","India","Australia","New Zealand","South Africa","Egypt","Saudi Arabia","United Arab Emirates","Israel"]);
const HARD_SET=new Set(["Andorra","Antigua and Barbuda","Bahamas","Bahrain","Barbados","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brunei","Burkina Faso","Burundi","Cabo Verde","Comoros","Djibouti","Dominica","Equatorial Guinea","Eritrea","Eswatini","Fiji","Gabon","Gambia","Grenada","Guinea","Guinea-Bissau","Guyana","Kiribati","Kuwait","Laos","Lebanon","Lesotho","Liberia","Liechtenstein","Luxembourg","Maldives","Malta","Marshall Islands","Mauritania","Mauritius","Micronesia","Monaco","Mongolia","Nauru","Palau","Qatar","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Seychelles","Solomon Islands","Somalia","Suriname","Timor-Leste","Togo","Tonga","Tuvalu","Vanuatu","Vatican City"]);
COUNTRIES=COUNTRIES.map(c=>({name:c.name, iso2:c.iso2.toLowerCase(), difficulty:EASY_SET.has(c.name)?'easy':(HARD_SET.has(c.name)?'hard':'medium')}));

//---------------------------
// Persistent state (with decks)
//---------------------------
let state={createdAt:new Date().toISOString(), totalPlayed:0, correct:0, streak:0, bestStreak:0, history:[], difficulty:null,
  normal:{easy:{played:0,correct:0},medium:{played:0,correct:0},hard:{played:0,correct:0},total:{played:0,correct:0}},
  timed:{easy:{plays:0,best:0,total:0},medium:{plays:0,best:0,total:0},hard:{plays:0,best:0,total:0},total:{plays:0,best:0,total:0}},
  decks:{easy:[],medium:[],hard:[]}, deckPos:{easy:0,medium:0,hard:0}
};
if(fm.fileExists(statePath)){await fm.downloadFileFromiCloud(statePath); try{const d=JSON.parse(fm.readString(statePath)); state={...state,...d, normal:{...state.normal,...(d.normal||{})}, timed:{...state.timed,...(d.timed||{})}, decks:{...state.decks,...(d.decks||{})}, deckPos:{...state.deckPos,...(d.deckPos||{})}}}catch{}}
const saveState=()=>fm.writeString(statePath,JSON.stringify(state,null,2));

//---------------------------
// Cache & image helpers
//---------------------------
const cdn=(iso2)=>[
  `https://flagcdn.com/w320/${iso2}.png`,
  `https://flagpedia.net/data/flags/w580/${iso2}.png`,
  `https://flagcdn.com/h240/${iso2}.png`
];
const cachePath=iso2=>fm.joinPath(cacheDir,`${iso2}.png`);
async function tryLoad(url, retries=1){
  for(let i=0;i<=retries;i++){
    try{ const r=new Request(url+(i?`?r=${Date.now()%1e7}`:'')); r.timeoutInterval=15;
      const img=await r.loadImage(); return Data.fromPNG(img);
    }catch{}
  }
  return null;
}
async function downloadPNG(iso2){ for(const u of cdn(iso2)){ const d=await tryLoad(u,1); if(d) return d; } return null; }
const dataURL=d=>`data:image/png;base64,${d.toBase64String()}`;
function isLikelyPngBase64(b64){ return b64 && b64.startsWith('iVBORw0KGgo'); }
async function imageDataURLCached(iso2){
  const p=cachePath(iso2);
  if(fm.fileExists(p)){ await fm.downloadFileFromiCloud(p); const b=fm.read(p); if(b){ const b64=b.toBase64String(); if(isLikelyPngBase64(b64)) return `data:image/png;base64,${b64}`; try{fm.remove(p);}catch{} } }
  const fresh=await downloadPNG(iso2);
  if(fresh){ const b64=fresh.toBase64String(); if(isLikelyPngBase64(b64)){ fm.write(p,fresh); return `data:image/png;base64,${b64}`; } }
  return null;
}
function countCached(){const names=new Set(COUNTRIES.map(c=>`${c.iso2}.png`));let n=0;for(const f of fm.listContents(cacheDir)) if(names.has(f)) n++;return n;}
async function prefetchAll(onProg){const total=COUNTRIES.length;let done=0,cached=0,fetched=0,failed=0;for(const c of COUNTRIES){const p=cachePath(c.iso2);if(fm.fileExists(p)){cached++;done++;if(onProg)await onProg({done,total,cached,fetched,failed});continue;}const d=await downloadPNG(c.iso2);if(d){fm.write(p,d);fetched++;}else failed++;done++;if(onProg)await onProg({done,total,cached,fetched,failed});}return{done,total,cached,fetched,failed};}
async function flagSourcesForISO(iso){const cdns=cdn(iso);const dataUrl=await imageDataURLCached(iso);return{iso,primary:dataUrl||cdns[0],alt1:dataUrl?cdns[0]:cdns[1],alt2:dataUrl?cdns[1]:cdns[2]}}

//---------------------------
// Decks (no repeats until exhausted)
//---------------------------
function shuffleInPlace(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function ensureDeck(level){
  const pool=COUNTRIES.filter(c=>c.difficulty===level).map(c=>c.iso2);
  const deck=state.decks[level]||[];
  const same = deck && deck.length===pool.length && new Set(deck).size===pool.length && deck.every(code=>pool.includes(code));
  if(!same || deck.length===0){ state.decks[level]=shuffleInPlace(pool.slice()); state.deckPos[level]=0; saveState(); }
}
function nextFromDeck(level){
  ensureDeck(level);
  let pos=state.deckPos[level], deck=state.decks[level];
  if(pos>=deck.length){ deck=shuffleInPlace(deck); state.decks[level]=deck; pos=0; }
  const iso=deck[pos]; state.deckPos[level]=pos+1; saveState();
  return COUNTRIES.find(c=>c.iso2===iso);
}

//---------------------------
// Quiz helpers
//---------------------------
function sample(a,n){const b=a.slice(),o=[];while(n--&&b.length)o.push(b.splice(Math.floor(Math.random()*b.length),1)[0]);return o;}
const labelFor=d=>d==='easy'?'Easy':d==='medium'?'Medium':'Hard';
const statsLine=()=>`✅ ${state.correct}/${state.totalPlayed}  •  🔥 Streak: ${state.streak} (Best ${state.bestStreak})`;
function poolFor(level){const p=COUNTRIES.filter(c=>c.difficulty===level);if(p.length>=10)return p;if(level==='hard')return p.concat(COUNTRIES.filter(c=>c.difficulty==='medium'));if(level==='medium')return p.concat(COUNTRIES.filter(c=>c.difficulty==='easy'));return p;}
function newQuestion(level){
  const correct=nextFromDeck(level);
  const others=poolFor(level).filter(c=>c.iso2!==correct.iso2);
  const options=shuffleInPlace([correct,...sample(others,3)]);
  return {correct, options, correctIndex: options.findIndex(o=>o===correct)};
}

//---------------------------
// In-memory flag map (for fast timed mode)
//---------------------------
let MEMORY_FLAGS = new Map(); // iso -> dataURL
function memoryGet(iso){ return MEMORY_FLAGS.get(iso) || null; }
function memorySet(iso,data){ if(data) MEMORY_FLAGS.set(iso,data); }
function memoryClear(){ MEMORY_FLAGS = new Map(); }

//---------------------------
// HTML UI (safe concatenation)
//---------------------------
const html = `
<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
<style>
  :root { --pad:16px; }
  body{font-family:-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif;margin:0;background:#fff}
  .wrap{max-width:640px;margin:0 auto;padding:var(--pad);}
  .title{display:flex;align-items:center;gap:10px;margin-bottom:8px;font-size:22px;font-weight:600}
  .sub{color:#666;margin:0 0 12px}
  .btn,.ans{display:block;width:100%;box-sizing:border-box;padding:14px 16px;border:1px solid #ccc;border-radius:12px;margin:8px 0;font-size:17px;background:#f9f9f9;text-decoration:none;color:#007aff;white-space:normal;word-wrap:break-word}
  .btn:active,.ans:active{background:#eee}
  .row{margin:8px 0}.tiny{font-size:13px;color:#666;margin-top:2px}.center{text-align:center}.sp{height:8px}
  .flagwrap{ position:relative; }
  .flag{width:100%;height:auto;border-radius:8px;border:1px solid #ddd;background:#fafafa}
  .flagph{display:none;border:1px dashed #ccc;border-radius:8px;padding:24px;text-align:center;color:#666;font-weight:600}
  .reloadlink{display:inline-block;margin-top:8px;color:#007aff;text-decoration:none}
  .grid3{display:grid;grid-template-columns:1fr 88px 88px;column-gap:12px;align-items:center}
  .hdr{font-weight:600}.num{font-variant-numeric: tabular-nums; text-align:right; white-space:nowrap}
  .sep{ border-top:0.5px solid #e5e5ea; margin:12px 0; }
  /* Timed single-screen containers */
  .hidden{display:none}
</style>
<div id="root"><div class="wrap"></div></div>
<script>
  var root=document.querySelector('#root .wrap');
  function A(href,label,cls){ if(!cls) cls='btn'; return '<a class="'+cls+'" href="'+href+'">'+label+'</a>'; }
  function mount(h){ root.innerHTML=h; }
  function esc(s){ return (''+s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/>/g,'&gt;'); }

  function flagImgShell(iso){
    return ''
      + '<div class="flagwrap">'
      +   '<img id="flagimg" class="flag" alt="Flag" style="display:none" />'
      +   '<div id="flagph" class="flagph" aria-hidden="true">'
      +     '🚩 Flag<br/><span style="font-size:13px;color:#888">Couldn’t load the image.</span><br>'
      +     '<a class="reloadlink" href="flagquiz://reload?iso='+encodeURIComponent(iso)+'">Reload image</a>'
      +   '</div>'
      + '</div>';
  }

  // --- Timed single-screen DOM (built once) ---
  window.renderTimedShell=function(label){
    var h=''
      + '<div class="title">⏱️ 30s Challenge — '+esc(label)+'</div>'
      + '<div class="tiny" id="timer">Time: 30.0s • Score: 0</div>'
      + '<div class="row center">'+flagImgShell('')+'</div>'
      + '<div id="answers"></div>'
      + '<div class="sp"></div>'+A('flagquiz://menu','Exit');
    mount(h);
  };

  // Set flag image from a dataURL (no network) or fallback urls array
  window.setFlagImage=function(primary, alt1, alt2){
    var imgEl=document.getElementById('flagimg');
    var ph=document.getElementById('flagph');
    if(!imgEl) return;

    function showData(url){
      if(!url){ imgEl.style.display='none'; if(ph) ph.style.display='block'; return; }
      if(ph) ph.style.display='none';
      imgEl.style.display='block';
      imgEl.src = url;
    }

    if(primary && primary.indexOf('data:')===0){ showData(primary); return; }

    // Fallback loader for normal mode or missing memory
    var sources=[primary,alt1||'',alt2||''].filter(Boolean);
    (async function(){
      for(var i=0;i<sources.length;i++){
        try{
          imgEl.style.display='block';
          imgEl.onerror=function(){};
          imgEl.src=sources[i];
          // wait a tick to see if it starts; not bulletproof but avoids blocking
          await new Promise(r=>setTimeout(r,50));
          return;
        }catch(e){}
      }
      imgEl.style.display='none'; if(ph) ph.style.display='block';
    })();
  };

  window.setAnswers=function(options){
    var box=document.getElementById('answers');
    var h='';
    for(var i=0;i<options.length;i++){
      h += A('flagquiz://answer?i='+i,(i+1)+'. '+esc(options[i]),'ans');
    }
    box.innerHTML=h;
  };

  window.updateHud=function(left,score){
    var el=document.getElementById('timer'); if(!el) return;
    var s=Math.max(0,left/1000).toFixed(1);
    el.textContent='Time: '+s+'s • Score: '+score;
  };

  window.showTimedSummary=function(label,score,seen,percent,best,isNewBest){
    var h=''
      + '<div class="title">⏱️ Time\\'s up!</div>'
      + '<p class="sub">'+esc(label)+' — You got <b>'+score+'</b> / '+seen+' ('+percent+'%)<br>Personal best: <b>'+best+'</b></p>'
      + A('flagquiz://restartTimed','Play again')
      + A('flagquiz://menu','Back to Menu');
    mount(h);
    // confetti hook could be added here if desired
  };

  // --- Normal mode views (unchanged look) ---
  function flagImgNormal(iso){ return flagImgShell(iso); }

  window.renderTitle=function(about){
    var h=''
      + '<div class="title">🌍 <div>Flag Quiz</div></div>'
      + '<p class="sub">Pick a difficulty to begin</p>'
      + A('flagquiz://pick?level=easy','Easy')
      + A('flagquiz://pick?level=medium','Medium')
      + A('flagquiz://pick?level=hard','Hard')
      + '<div class="sep"></div>'
      + '<div class="sub">Scores & Stats</div>'
      + A('flagquiz://scores','Scores')
      + '<div class="sep"></div>'
      + '<div class="sub">Offline Data</div>'
      + A('flagquiz://prefetch','Download offline flags')
      + '<div class="tiny">Caches all flags locally for offline play.</div>'
      + '<div class="tiny" style="margin-top:6px">'+about+'</div>';
    mount(h);
  };

  window.renderModePick=function(label){
    var h=''
      + '<div class="title">🎯 <div>'+esc(label)+' — Choose Mode</div></div>'
      + A('flagquiz://start?mode=normal','Normal Game')
      + A('flagquiz://start?mode=timed','30-Second Challenge')
      + A('flagquiz://menu','Back');
    mount(h);
  };

  window.renderQuestion=function(modeText,stats,img,iso,opts){
    var h=''
      + '<div class="title">🏳️ Flag Quiz — '+esc(modeText)+'</div>'
      + '<div class="tiny">'+esc(stats)+'</div>'
      + '<div class="row center">'+flagImgNormal(iso)+'</div>';
    for (var i=0;i<opts.length;i++){ h+=A('flagquiz://answer?i='+i,(i+1)+'. '+esc(opts[i]),'ans'); }
    h+= '<div class="sp"></div>'+A('flagquiz://menu','Change difficulty');
    mount(h);
    window.setFlagImage(img.primary, img.alt1||'', img.alt2||'');
  };

  window.renderResult=function(modeText,stats,img,iso,opts,ci,si){
    var h=''
      + '<div class="title">🏳️ '+esc(modeText)+'</div>'
      + '<div class="tiny">'+esc(stats)+'</div>'
      + '<div class="row center">'+flagImgNormal(iso)+'</div>';
    for (var i=0;i<opts.length;i++){
      var mark = (i===ci)?' ✅':(i===si?' ✖︎':'');
      h += '<div class="ans">'+(i+1)+'. '+esc(opts[i])+mark+'</div>';
    }
    h+= '<div class="sp"></div>'+A('flagquiz://next','Next ▶︎')+A('flagquiz://menu','Change difficulty');
    mount(h);
    window.setFlagImage(img.primary, img.alt1||'', img.alt2||'');
  };

  window.renderScores=function(rowsN,rowsT){
    var h=''
      + '<div class="title">📊 Scores</div>'
      + '<div class="sub">Normal Game</div>'
      + '<div class="grid3 hdr"><div>Difficulty</div><div class="num">Correct</div><div class="num">%</div></div>';
    for (var i=0;i<rowsN.length;i++){
      var r=rowsN[i];
      h += '<div class="grid3"><div>'+r.name+'</div><div class="num">'+r.cx+'</div><div class="num">'+r.p+'</div></div>';
    }
    h += '<div class="sep"></div>'
      + '<div class="sub">30-Second Challenge</div>'
      + '<div class="grid3 hdr"><div>Difficulty</div><div class="num">Best</div><div class="num">Average</div></div>';
    for (var j=0;j<rowsT.length;j++){
      var t=rowsT[j];
      h += '<div class="grid3"><div>'+t.name+'</div><div class="num">'+t.best+'</div><div class="num">'+t.avg+'</div></div>';
    }
    h += '<div class="sp"></div>'+A('flagquiz://reset','Reset stats')+'<div class="tiny">This clears score & streak.</div><div class="sp"></div>'+A('flagquiz://menu','Back');
    mount(h);
  };

  window.renderPrefetch=function(status,p){
    var h=''
      + '<div class="title">📦 Offline Flags</div>'
      + '<div class="tiny">'+status+'</div>'
      + '<div class="row" style="height:10px;background:#eee;border-radius:6px;overflow:hidden"><div style="height:10px;background:#5ac8fa;width:'+p+'%"></div></div>'
      + '<div class="tiny">'+p+'%</div>'
      + '<div class="sp"></div>'+A('flagquiz://menu','Back');
    mount(h);
  };
</script>
`;

//---------------------------
// WebView + helpers
//---------------------------
const wv=new WebView();
wv.shouldAllowRequest = async (req) => {
  const url=String(req.url||'');
  if(!url.startsWith('flagquiz://')) return true;
  try{ const {action,params}=parse(url); await route(action,params); }
  catch(e){ const a=new Alert(); a.title='Error'; a.message=String(e); a.addAction('OK'); await a.presentAlert(); }
  return false;
};
await wv.loadHTML(html);
const js  =(code)=>wv.evaluateJavaScript(code,false);
const jsF =(code)=>{ try{wv.evaluateJavaScript(code,false);}catch{} };

function parse(u){ const m=u.match(/^flagquiz:\/\/([^?]+)(?:\?(.*))?$/); const action=decodeURIComponent(m?.[1]||''); const params={}; if(m?.[2]) m[2].split('&').forEach(p=>{ const [k,v='']=p.split('='); params[decodeURIComponent(k)]=decodeURIComponent(v); }); return {action,params}; }

//---------------------------
// Game flow + timer (timed is single-screen)
//---------------------------
let current={mode:'normal',q:null,lastAnswered:false};
let timed={end:0,score:0,seen:0,level:'easy'};
let ticker=null;

function startTicker(){ stopTicker();
  ticker=Timer.schedule(0.1,true,()=>{ const left=Math.max(0,timed.end-Date.now()); jsF(`updateHud(${left}, ${timed.score})`);
    if(left<=0){ stopTicker(); const {best,isNewBest}=finalizeTimed(); const seen=Math.max(timed.seen,timed.score); const pct=seen? (Math.round((timed.score/seen)*1000)/10).toFixed(1) : '0.0'; jsF(`showTimedSummary(${JSON.stringify(labelFor(timed.level))}, ${timed.score}, ${seen}, ${pct}, ${best}, ${isNewBest})`); }});
}
function stopTicker(){ if(ticker&&ticker.invalidate) ticker.invalidate(); ticker=null; }
function aboutLine(){return `Data: ${COUNTRIES.length} countries • Cached: ${countCached()}`;}

async function showTitle(){ stopTicker(); await js(`renderTitle(${JSON.stringify(aboutLine())})`); }
async function showModePick(level){ stopTicker(); await js(`renderModePick(${JSON.stringify(labelFor(level))})`); }

//--- Normal mode (unchanged UI) ---
async function showQuestionNormal(){
  const q=newQuestion(state.difficulty); current={mode:'normal',q,lastAnswered:false};
  // prefer memory if present
  const mem = memoryGet(q.correct.iso2);
  const imgs = mem ? {iso:q.correct.iso2, primary:mem, alt1:null, alt2:null} : await flagSourcesForISO(q.correct.iso2);
  await js(`renderQuestion(${JSON.stringify(labelFor(state.difficulty))}, ${JSON.stringify(statsLine())}, ${JSON.stringify(imgs)}, ${JSON.stringify(q.correct.iso2)}, ${JSON.stringify(q.options.map(o=>o.name))})`);
}

async function showResultNormal(sel){
  const q=current.q; current.lastAnswered=true;
  const mem = memoryGet(q.correct.iso2);
  const imgs = mem ? {iso:q.correct.iso2, primary:mem, alt1:null, alt2:null} : await flagSourcesForISO(q.correct.iso2);
  await js(`renderResult(${JSON.stringify('Flag Quiz — '+labelFor(state.difficulty))}, ${JSON.stringify(statsLine())}, ${JSON.stringify(imgs)}, ${JSON.stringify(q.correct.iso2)}, ${JSON.stringify(q.options.map(o=>o.name))}, ${q.correctIndex}, ${sel})`);
}

async function handleAnswerNormal(i){
  if(current.lastAnswered) return;
  const q=current.q, ok=(i===q.correctIndex);
  state.totalPlayed++; state.normal[state.difficulty].played++; state.normal.total.played++;
  if(ok){state.correct++; state.streak++; state.bestStreak=Math.max(state.bestStreak,state.streak); state.normal[state.difficulty].correct++; state.normal.total.correct++; try{Device.playHaptic('success')}catch{}}
  else {state.streak=0; try{Device.playHaptic('failure')}catch{}}
  state.history.push({ts:new Date().toISOString(),difficulty:state.difficulty,correct:q.correct.name,selected:q.options[i].name,options:q.options.map(o=>o.name),isCorrect:ok});
  saveState(); await showResultNormal(i);
}

//--- Timed mode (single view, memory-only images) ---
async function preloadMemoryFor(level){
  memoryClear();
  const pool = COUNTRIES.filter(c=>c.difficulty===level);
  // Progress UI
  await js(`renderPrefetch(${JSON.stringify('Preparing round…')},0)`);
  let done=0,total=pool.length, filled=0;
  for(const c of pool){
    let data = await imageDataURLCached(c.iso2); // uses disk cache; downloads if missing once
    if(data){ memorySet(c.iso2, data); filled++; }
    done++;
    const pct = Math.floor((done/total)*100);
    const status = 'Prepared: '+done+'/'+total+' • Ready: '+filled;
    await js(`renderPrefetch(${JSON.stringify(status)}, ${pct})`);
  }
}

async function renderTimedShellAndStart(){
  await js(`renderTimedShell(${JSON.stringify(labelFor(timed.level))})`);
  startTicker();
  await timedNextQuestion(); // show first question
}

async function timedNextQuestion(){
  const q=newQuestion(timed.level); current={mode:'timed',q,lastAnswered:false};
  // image from memory map; if absent (shouldn’t be), fall back to disk/cdn
  let primary = memoryGet(q.correct.iso2);
  if(!primary){
    const imgs = await flagSourcesForISO(q.correct.iso2);
    primary = imgs.primary;
  }
  const opts = q.options.map(o=>o.name);
  await js(`setFlagImage(${JSON.stringify(primary)}, "", "")`);
  await js(`setAnswers(${JSON.stringify(opts)})`);
}

async function handleAnswerTimed(i){
  if(current.lastAnswered) return; current.lastAnswered=true;
  timed.seen++; if(i===current.q.correctIndex) timed.score++;
  if(Date.now()<timed.end){ await timedNextQuestion(); }
}

function finalizeTimed(){
  const lvl=timed.level, s=timed.score;
  const r=state.timed[lvl]; const prev=r.best; r.plays++; r.total+=s; r.best=Math.max(r.best,s);
  const t=state.timed.total; t.plays++; t.total+=s; t.best=Math.max(t.best,s);
  saveState(); return {best:r.best, isNewBest:r.best>prev};
}

// Scores
async function showScores(){
  const n=state.normal, rowsN=['easy','medium','hard','total'].map(k=>{const v=n[k];const cx=`${v.correct}/${v.played}`;const p=v.played?`${Math.round((v.correct/v.played)*1000)/10}%`:'—';const nm=k==='total'?'Total':k[0].toUpperCase()+k.slice(1);return {name:nm,cx,p};});
  const tm=state.timed, rowsT=['easy','medium','hard'].map(k=>{const v=tm[k];const avg=v.plays?(Math.round((v.total/v.plays)*10)/10).toFixed(1):'—';const nm=k[0].toUpperCase()+k.slice(1);return {name:nm,best:v.best,avg};});
  await js(`renderScores(${JSON.stringify(rowsN)}, ${JSON.stringify(rowsT)})`);
}

//---------------------------
// Router
//---------------------------
async function route(action,params){
  switch(action){
    case 'pick': state.difficulty=params.level; saveState(); await showModePick(state.difficulty); break;

    case 'start':
      if(params.mode==='timed'){
        timed={end:0,score:0,seen:0,level:state.difficulty};
        await preloadMemoryFor(timed.level);      // build memory map with progress
        timed.end = Date.now()+30000;             // start timer window AFTER preload
        await renderTimedShellAndStart();
      } else {
        await showQuestionNormal();
      }
      break;

    case 'answer': {
      const idx=Number(params.i||0);
      if(current.mode==='timed') await handleAnswerTimed(idx); else await handleAnswerNormal(idx);
      break;
    }

    case 'next': if(current.mode==='normal') await showQuestionNormal(); break;

    case 'restartTimed':
      timed={end:0,score:0,seen:0,level:state.difficulty};
      // We already have MEMORY_FLAGS from last round. If you want, re-preload; for speed, skip.
      timed.end = Date.now()+30000;
      await renderTimedShellAndStart();
      break;

    case 'scores': stopTicker(); await showScores(); break;
    case 'menu': stopTicker(); await showTitle(); break;

    case 'reset':
      state={createdAt:new Date().toISOString(), totalPlayed:0, correct:0, streak:0, bestStreak:0, history:[], difficulty:state.difficulty,
        normal:{easy:{played:0,correct:0},medium:{played:0,correct:0},hard:{played:0,correct:0},total:{played:0,correct:0}},
        timed:{easy:{plays:0,best:0,total:0},medium:{plays:0,best:0,total:0},hard:{plays:0,best:0,total:0},total:{plays:0,best:0,total:0}},
        decks:{easy:[],medium:[],hard:[]}, deckPos:{easy:0,medium:0,hard:0}};
      saveState(); try{Device.playHaptic('success')}catch{}; await showTitle(); break;

    case 'prefetch':
      stopTicker();
      await js(`renderPrefetch(${JSON.stringify('Preparing…')},0)`);
      const r=await prefetchAll(async ({done,total,cached,fetched,failed})=>{
        const pct=Math.floor((done/total)*100);
        const s='Cached: '+cached+' • Downloaded: '+fetched+' • Failed: '+failed+' • Total: '+total;
        await js(`renderPrefetch(${JSON.stringify(s)},${pct})`);
      });
      const pct=Math.floor((r.done/r.total)*100);
      const s='Complete — Cached: '+(r.cached+r.fetched)+' / '+r.total+(r.failed?(' • Failed: '+r.failed):'');
      await js(`renderPrefetch(${JSON.stringify(s)},${pct})`);
      break;

    case 'reload': {
      // For normal mode, re-download & display immediately through setFlagImage.
      const iso=params.iso||'';
      const data=await downloadPNG(iso);
      if(data){
        const url=dataURL(data);
        fm.write(cachePath(iso), data);
        memorySet(iso,url); // also seed memory for future instant loads
        jsF(`setFlagImage(${JSON.stringify(url)}, "", "")`);
      }
      break;
    }

    default: break;
  }
}

//---------------------------
// Launch
//---------------------------
await showTitle();
await wv.present();