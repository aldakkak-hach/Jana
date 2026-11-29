/* صوت الأهل: تسجيلات بصوت بابا وماما تنحفظ على الجهاز نفسه (IndexedDB) */
(function(){
var DB='janaVoice',ST='clips',MAP={},A=new Audio(),unlocked=false;
function open(){return new Promise(function(res,rej){var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){r.result.createObjectStore(ST)};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function tx(mode){return open().then(function(db){return db.transaction(ST,mode).objectStore(ST)})}
function all(){return tx('readonly').then(function(s){return new Promise(function(res){var out={},q=s.openCursor();q.onsuccess=function(){var c=q.result;if(c){out[c.key]=c.value;c.continue()}else res(out)};q.onerror=function(){res(out)}})}).catch(function(){return{}})}
function put(k,v){return tx('readwrite').then(function(s){return new Promise(function(res){var q=s.put(v,k);q.onsuccess=q.onerror=function(){res()}})})}
function del(k){return tx('readwrite').then(function(s){return new Promise(function(res){var q=s.delete(k);q.onsuccess=q.onerror=function(){res()}})})}
function load(){return all().then(function(o){for(var k in MAP)URL.revokeObjectURL(MAP[k]);MAP={};for(var k in o){try{MAP[k]=URL.createObjectURL(o[k].blob)}catch(e){}}return MAP})}
function unlock(){if(unlocked)return;unlocked=true;try{A.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';A.play().catch(function(){})}catch(e){}}
document.addEventListener('pointerdown',unlock,{once:true});
var JV={ready:load(),has:function(k){return !!MAP[k]},
 play:function(k,onend){var u=MAP[k];if(!u)return false;try{A.onended=function(){onend&&onend()};A.src=u;A.play().catch(function(){})}catch(e){return false}return true},
 stop:function(){try{A.pause()}catch(e){}}};
/* ---- لوحة التسجيل ---- */
JV.panel=function(items,title){
 var ov=document.createElement('div');ov.id='jvPanel';
 ov.style.cssText='position:fixed;inset:0;z-index:100000;background:#fff7fb;overflow:auto;padding:16px;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:#4a2c6b;direction:rtl';
 document.body.appendChild(ov);
 var sel=null,rec=null,chunks=[],stream=null,timer=0,msg='';
 function draw(){
  var n=items.filter(function(i){return JV.has(i.key)}).length;
  var h='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px"><h2 style="margin:0;font-size:24px">🎙️ '+(title||'وضع الأهل')+'</h2><button id="jvX" style="height:46px;padding:0 20px;border:0;border-radius:23px;background:#7c4dff;color:#fff;font:800 18px system-ui">✔ تم</button></div>';
  h+='<p style="margin:0 0 10px;font-size:16px;line-height:1.5">اضغط على أي كلمة، بعدين اضغط 🎙️ وقلها بصوتك وبلهجتك الشامية، وبعدين اضغط ⏹️. جنى رح تسمع صوتك بدل الصوت الآلي. (<b>'+n+'</b> من '+items.length+' مسجّلة)</p>';
  if(sel){var has=JV.has(sel.key);
   h+='<div style="background:#fff;border-radius:22px;padding:14px;margin-bottom:12px;box-shadow:0 3px 0 rgba(90,50,140,.25);text-align:center"><div style="font-size:60px">'+sel.emoji+'</div><div style="font-size:'+(sel.text?'24px':'34px')+';font-weight:800;margin:4px 0;line-height:1.5">'+(sel.text||sel.label)+'</div><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px">'
   +(rec?'<button id="jvStop" style="'+B('#e53935')+'">⏹️ وقّف</button>':'<button id="jvRec" style="'+B('#e53935')+'">🎙️ سجّل</button>')
   +(has&&!rec?'<button id="jvPlay" style="'+B('#2e8b57')+'">▶️ اسمع</button><button id="jvDel" style="'+B('#888')+'">🗑️ احذف</button>':'')
   +'</div><div style="margin-top:8px;font-size:16px;min-height:22px">'+(rec?'🔴 عم يسجّل... احكي هلأ':msg)+'</div></div>';}
  h+='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">'+items.map(function(i){var d=JV.has(i.key),on=sel&&sel.key===i.key;
   return'<button data-k="'+i.key+'" style="border:3px solid '+(on?'#7c4dff':'#e6d9f7')+';background:'+(d?'#d5f5e3':'#fff')+';border-radius:18px;padding:8px 4px;font:800 18px system-ui;color:#4a2c6b"><div style="font-size:30px">'+i.emoji+'</div>'+i.label+(d?' ✅':'')+'</button>'}).join('')+'</div>';
  ov.innerHTML=h;
  ov.querySelector('#jvX').onclick=function(){stopRec(true);JV.stop();ov.remove()};
  ov.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){stopRec(true);msg='';sel=items.filter(function(i){return i.key===b.dataset.k})[0];draw()}});
  var r=ov.querySelector('#jvRec');if(r)r.onclick=start;var s=ov.querySelector('#jvStop');if(s)s.onclick=function(){stopRec(false)};
  var p=ov.querySelector('#jvPlay');if(p)p.onclick=function(){JV.play(sel.key)};
  var d=ov.querySelector('#jvDel');if(d)d.onclick=function(){del(sel.key).then(load).then(function(){msg='انحذف التسجيل';draw()})};
 }
 function B(c){return'height:56px;padding:0 24px;border:0;border-radius:28px;background:'+c+';color:#fff;font:800 20px system-ui'}
 function start(){
  if(!navigator.mediaDevices||!window.MediaRecorder){msg='هالجهاز ما بيدعم التسجيل 😕';draw();return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
   stream=st;chunks=[];var mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].filter(function(t){return MediaRecorder.isTypeSupported(t)})[0];
   rec=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);
   rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
   rec.onstop=function(){var type=rec.mimeType||mt||'audio/mp4',keep=rec._keep!==false,key=sel&&sel.key;
    stream.getTracks().forEach(function(t){t.stop()});rec=null;clearTimeout(timer);
    if(!keep||!chunks.length||!key){draw();return}
    put(key,{blob:new Blob(chunks,{type:type}),t:Date.now()}).then(load).then(function(){msg='انحفظ ✅ اسمعه!';draw()})};
   rec.start();timer=setTimeout(function(){stopRec(false)},6000);draw();
  }).catch(function(){msg='لازم تسمح للمتصفح باستخدام الميكروفون 🎤';draw()});
 }
 function stopRec(discard){if(rec&&rec.state!=='inactive'){rec._keep=!discard;try{rec.stop()}catch(e){}}else if(stream){stream.getTracks().forEach(function(t){t.stop()})}}
 JV.ready.then(draw);
};
window.JV=JV;
})();
