(function(){
var SALT="qudurat-verbal-v1",IT=100000,KEY="qz_verbal_code",DAYS=0;
var d=document,root=d.documentElement;
root.classList.add("qz-lock");
var st=d.createElement("style");
st.textContent="html.qz-lock body>*:not(#qz-gate){display:none!important}"+
"html.qz-lock body{background:#fdf8ee}"+
"body,body *:not(input){-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}"+
"#qz-gate{max-width:420px;margin:12vh auto 0;background:#fff;border-radius:16px;padding:28px 20px;text-align:center;direction:rtl;font-family:'Segoe UI',Tahoma,Arial,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.08)}"+
"#qz-gate{border-top:8px solid #d97706}#qz-gate h1{font-size:21px;line-height:1.5;color:#134e4a;margin-bottom:8px}#qz-gate p{color:#585254;font-size:14px;margin-bottom:14px}"+
"#qz-gate input{width:100%;font-size:22px;padding:12px;border:1px solid #eae9ea;border-radius:8px;text-align:center;direction:ltr;letter-spacing:2px;text-transform:uppercase;-webkit-user-select:text;user-select:text}"+
"#qz-gate button{margin-top:12px;width:100%;font-size:18px;font-weight:700;padding:12px;border:0;border-radius:8px;background:linear-gradient(135deg,#0f766e,#134e4a);color:#fff;cursor:pointer;font-family:inherit}"+
"#qz-err{color:#ed313e;font-size:14px;min-height:20px;margin-top:10px}";
d.head.appendChild(st);
["contextmenu","copy","cut","selectstart","dragstart"].forEach(function(ev){
 d.addEventListener(ev,function(e){var t=e.target;if(t&&t.tagName==="INPUT")return;e.preventDefault();});
});
function norm(c){return String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"");}
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("");}
async function hashCode(c){
 var k=await crypto.subtle.importKey("raw",new TextEncoder().encode(c),"PBKDF2",false,["deriveBits"]);
 var b=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(SALT),iterations:IT},k,256);
 return hex(b);
}
function today(){var n=new Date();return n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2);}
async function loadList(){
 var base=(d.currentScript&&d.currentScript.src)||location.href;
 var r=await fetch(new URL("codes.js",base).href+"?t="+Date.now(),{cache:"no-store"});
 if(!r.ok)throw new Error("x");
 var txt=await r.text(),map={};
 txt.split("\n").forEach(function(line){
  line=line.split("//")[0];
  var m=line.match(/"([0-9a-f]{64})(?:\|(\d{4}-\d{2}-\d{2}))?"/);
  if(m)map[m[1]]=m[2]||"9999-12-31";
 });
 return map;
}
async function check(code){
 var map=await loadList();
 var h=await hashCode(norm(code));
 if(!(h in map))return "bad";
 if(today()>map[h])return "expired";
 return "ok";
}
function unlock(){root.classList.remove("qz-lock");var g=d.getElementById("qz-gate");if(g)g.remove();if(location.hash){setTimeout(function(){try{var t=d.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}catch(e){}},50);}}
function showGate(msg){
 function build(){
  if(d.getElementById("qz-gate"))return;
  var g=d.createElement("div");g.id="qz-gate";
  g.innerHTML='<h1>منصة القدرات — القسم اللفظي — المدرب الأستاذ رامي البليهي</h1><p>اكتب رمز الدخول الخاص بك</p><input id="qz-in" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXXX-XXXXX"><button id="qz-go" type="button">دخول</button><div id="qz-err"></div>';
  d.body.appendChild(g);
  var inp=g.querySelector("#qz-in"),err=g.querySelector("#qz-err"),btn=g.querySelector("#qz-go");
  if(msg)err.textContent=msg;
  async function go(){
   var v=inp.value;if(!norm(v))return;
   btn.disabled=true;err.textContent="";
   try{
    var s=await check(v);
    if(s==="ok"){try{sessionStorage.setItem(KEY,norm(v));}catch(e){}unlock();}
    else{err.textContent=s==="expired"?"انتهت صلاحية هذا الرمز":"الرمز غير صحيح";}
   }catch(e){err.textContent="تعذر التحقق، تأكد من الاتصال بالإنترنت وحاول مرة أخرى";}
   btn.disabled=false;
  }
  btn.addEventListener("click",go);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter")go();});
 }
 if(d.body)build();else d.addEventListener("DOMContentLoaded",build);
}
(async function(){
 try{localStorage.removeItem(KEY);}catch(e){}
 var c=null;try{c=sessionStorage.getItem(KEY);}catch(e){}
 if(!c){showGate();return;}
 try{
  var s=await check(c);
  if(s==="ok"){
   var f=function(){unlock();};
   if(d.body)f();else d.addEventListener("DOMContentLoaded",f);
  }else{try{sessionStorage.removeItem(KEY);}catch(e){}showGate(s==="expired"?"انتهت صلاحية رمزك":"هذا الرمز لم يعد صالحاً");}
 }catch(e){showGate("تعذر التحقق، تأكد من الاتصال بالإنترنت وحاول مرة أخرى");}
})();
})();

/* قوائم منسدلة: كل ٥٠ اختباراً */
(function(){
function init(){
 var rows=[].slice.call(document.querySelectorAll('.test-row'));
 if(rows.length<=50)return;
 var wrap=document.querySelector('.wrap');if(!wrap)return;
 var css=document.createElement('style');
 css.textContent="details.drop50{margin:14px 0;border:2px solid #99d5cc;border-radius:16px;overflow:hidden;background:#fff}details.drop50 summary{cursor:pointer;list-style:none;background:linear-gradient(90deg,#134e4a,#0f766e);color:#fff;font-weight:900;font-size:18px;padding:14px 18px;border-right:6px solid #d97706}details.drop50 summary::-webkit-details-marker{display:none}details.drop50 summary:after{content:'▾';float:left}details.drop50[open] summary:after{content:'▴'}details.drop50 .test-list{padding:8px}";
 document.head.appendChild(css);
 var first=document.querySelector('.range-banner');
 for(var i=0;i<rows.length;i+=50){
  var chunk=rows.slice(i,i+50);
  var d=document.createElement('details');d.className='drop50';if(i===0)d.open=true;
  var a=chunk[0].querySelector('.tn'),b=chunk[chunk.length-1].querySelector('.tn');
  var s=document.createElement('summary');
  s.textContent='الاختبارات '+(a?a.textContent:i+1)+' - '+(b?b.textContent:i+chunk.length)+'  ('+chunk.length+' اختباراً)';
  d.appendChild(s);
  var list=document.createElement('div');list.className='test-list';
  chunk.forEach(function(r){list.appendChild(r);});
  d.appendChild(list);
  wrap.insertBefore(d,first);
 }
 [].slice.call(document.querySelectorAll('.range-banner')).forEach(function(e){e.remove();});
 [].slice.call(wrap.querySelectorAll(':scope > .test-list')).forEach(function(e){if(!e.children.length)e.remove();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* تهنئة الدرجة الكاملة */
(function(){
function num(s){return parseInt(String(s).replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c);}));}
function check(){
 var v=document.querySelector('.score .v');if(!v)return;
 var m=v.textContent.match(/(\d+|[٠-٩]+)\s*من\s*(\d+|[٠-٩]+)/);
 if(!m||num(m[1])!==num(m[2])||num(m[2])===0)return;
 var box=v.closest('.score');
 if(box.querySelector('.full-celebrate'))return;
 if(!document.getElementById('celebrate-css')){
  var st=document.createElement('style');st.id='celebrate-css';
  st.textContent="@keyframes pop{0%{transform:scale(.7);opacity:0}60%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}@keyframes fall{0%{transform:translateY(-10px) rotate(0);opacity:1}100%{transform:translateY(90px) rotate(340deg);opacity:0}}@keyframes clap{0%,100%{transform:scale(1) rotate(-6deg)}50%{transform:scale(1.25) rotate(6deg)}}.full-celebrate{position:relative;overflow:hidden;margin-top:12px;padding:18px 14px;border-radius:16px;background:linear-gradient(135deg,#0f766e,#134e4a 60%,#d97706);color:#fff;box-shadow:0 10px 24px rgba(0,0,0,.22);animation:pop .6s ease}.full-celebrate .big{font-size:26px;font-weight:900}.full-celebrate .small{font-size:15px;margin-top:4px}.full-celebrate .clap{display:inline-block;font-size:30px;animation:clap .7s ease infinite}.full-celebrate i{position:absolute;top:0;width:8px;height:14px;border-radius:2px;animation:fall 2.2s ease-in infinite}";
  document.head.appendChild(st);
 }
 var d=document.createElement('div');d.className='full-celebrate';
 var colors=['#fbbf24','#fff','#f472b6','#34d399','#60a5fa'];
 for(var i=0;i<28;i++){var p=document.createElement('i');p.style.left=(Math.random()*96)+'%';p.style.background=colors[i%colors.length];p.style.animationDelay=(Math.random()*1.4)+'s';d.appendChild(p);}
 var big=document.createElement('div');big.className='big';
 big.innerHTML='<span class="clap">👏</span> 🎉 تهانينا! أحسنت، حصلت على الدرجة الكاملة '+m[1]+' من '+m[2]+'، ممتاز! <span class="clap">👏</span>';
 var small=document.createElement('div');small.className='small';
 small.textContent='تهنئك المنصة على حصولك على الدرجة الكاملة 🏆 واصل التألق يا بطل!';
 d.appendChild(big);d.appendChild(small);box.appendChild(d);
}
function init(){check();new MutationObserver(check).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* زر العودة إلى الصفحة الرئيسية في كل الصفحات */
(function(){
function init(){
 if(document.getElementById('home-btn'))return;
 var p=location.pathname;
 if(p.endsWith('/')||p.endsWith('/index.html'))return;
 var a=document.createElement('a');
 a.id='home-btn';a.href='index.html';a.textContent='🏠 الصفحة الرئيسية';
 a.style.cssText='position:fixed;bottom:16px;left:16px;z-index:9999;background:#0f766e;color:#fff;text-decoration:none;font-weight:900;font-size:15px;padding:12px 18px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.28);font-family:inherit';
 document.body.appendChild(a);
 document.body.style.paddingBottom='84px';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
