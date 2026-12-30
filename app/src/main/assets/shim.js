(function(){
 var N=window.CDRNative; if(!N||window.__cdr)return; window.__cdr=1;
 try{sessionStorage.setItem('store_app','1');sessionStorage.setItem('play_app','1')}catch(e){}
 var def=function(o,k,v){try{Object.defineProperty(o,k,{value:v,configurable:true,writable:true})}catch(e){}};
 def(navigator,'standalone',true);
 def(navigator,'share',function(d){d=d||{};N.share(String(d.title||''),String(d.text||''),d.url?new URL(d.url,location.href).href:'');return Promise.resolve()});
 def(navigator,'canShare',function(d){return !(d&&d.files)});
 if(navigator.clipboard)def(navigator.clipboard,'writeText',function(t){N.copy(String(t));return Promise.resolve()});
 // Voice typing is not available in an app window; the keyboard has its own microphone.
 def(window,'SpeechRecognition',undefined);def(window,'webkitSpeechRecognition',undefined);
 window.print=function(){N.print()};
 var save=function(a){fetch(a.href).then(function(r){return r.blob()}).then(function(b){var f=new FileReader();f.onload=function(){N.save(a.download||'download',b.type||'application/octet-stream',String(f.result).split(',')[1]||'')};f.readAsDataURL(b)})};
 var mine=function(a){return a&&a.hasAttribute&&a.hasAttribute('download')&&/^(blob|data):/.test(a.href)};
 var click=HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click=function(){if(mine(this))save(this);else click.call(this)};
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[download]');if(mine(a)){e.preventDefault();save(a)}},true);
 if(!window.speechSynthesis){
  var vs=[],ls=[],q=[],cur=null,id=0;
  var U=window.SpeechSynthesisUtterance=function(t){this.text=t||'';this.lang='';this.rate=1;this.pitch=1;this.volume=1;this.voice=null};
  var S={speaking:false,pending:false,paused:false,onvoiceschanged:null,getVoices:function(){return vs},addEventListener:function(k,f){if(k==='voiceschanged')ls.push(f)},removeEventListener:function(k,f){ls=ls.filter(function(x){return x!==f})},
   speak:function(u){q.push(u);S.pending=true;step()},cancel:function(){q=[];cur=null;S.speaking=S.pending=false;id++;N.ttsStop()},pause:function(){},resume:function(){}};
  var step=function(){if(cur||!q.length)return;cur=q.shift();S.pending=!!q.length;S.speaking=true;N.ttsSpeak(String(++id),cur.text,(cur.voice&&cur.voice.name)||'',cur.lang||'',+cur.rate||1)};
  window.__cdrTts=function(i,ev){if(!cur||String(id)!==i)return;var u=cur;if(ev==='start'){u.onstart&&u.onstart({utterance:u});return}cur=null;S.speaking=false;var f=ev==='end'?u.onend:u.onerror;f&&f({utterance:u,error:'synthesis-failed'});step()};
  window.__cdrVoices=function(a){vs=a;ls.slice().forEach(function(f){f({})});S.onvoiceschanged&&S.onvoiceschanged({})};
  def(window,'speechSynthesis',S);
  try{vs=JSON.parse(N.ttsVoices()||'[]')}catch(e){}
 }
})();
