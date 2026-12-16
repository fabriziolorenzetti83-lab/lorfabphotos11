(function(){
"use strict";
var D=window.EXP_DATA||{destinations:[],chapters:{}};var EN=document.documentElement.lang==='en';
var T=EN?{prev:'Previous',next:'Next',open:'Open gallery',finish:'Journey complete',nextDest:'Continue to',listen:'Listen',stop:'Stop',ready:'Ready',playing:'Playing…',stopped:'Stopped',voice:'Reading uses your device voice.',zoom:'Reveal the detail',unzoom:'Show the whole photograph',download:'Download postcard',share:'Share postcard',all:'All colours',none:'No destination in this palette yet.',photos:'photographs',look:'Look closely: '}:{prev:'Precedente',next:'Successiva',open:'Apri la galleria',finish:'Viaggio completato',nextDest:'Continua verso',listen:'Ascolta',stop:'Ferma',ready:'Pronto',playing:'In lettura…',stopped:'Fermato',voice:'La lettura usa la voce del tuo dispositivo.',zoom:'Rivela il dettaglio',unzoom:'Mostra tutta la foto',download:'Scarica cartolina',share:'Condividi cartolina',all:'Tutti i colori',none:'Nessuna destinazione in questa palette.',photos:'foto',look:'Guarda da vicino: '};
function el(id){return document.getElementById(id)} function dest(id){return D.destinations.find(function(x){return x.id===id})}
function name(x){return EN?x.name_en:x.name} function story(x){return EN?x.story_en:x.story} function href(x){return x.id+'.html'}
function track(n){try{if(window.umami)umami.track(n)}catch(e){}}
/* Guided journey: overlay only inside its own stage */
var chapter='icone',step=0;
function renderGuided(){
 var box=el('guided-stage');if(!box)return;var ids=D.chapters[chapter]||[];if(!ids.length)return;
 step=Math.max(0,Math.min(step,ids.length-1));var x=dest(ids[step]);if(!x)return;
 var nextChapter=chapter==='icone'?'memoria':chapter==='memoria'?'decadentismo':'icone';
 var nd=dest((D.chapters[nextChapter]||[])[0]);var last=step===ids.length-1;
 box.innerHTML='<img src="'+(EN?'../':'')+x.cover+'" alt="'+(EN?x.alt_en:x.alt)+'"><div class="guided-copy"><small>'+(step+1)+' / '+ids.length+' · '+x.year+'</small><h3>'+name(x)+'</h3><p>'+story(x)+'</p><div class="exp-controls"><button class="exp-btn" id="g-prev"'+(step===0?' disabled':'')+'>'+T.prev+'</button><button class="exp-btn" id="g-next"'+(last?' disabled':'')+'>'+(last?T.finish:T.next)+'</button><a class="exp-btn" href="'+href(x)+'">'+T.open+'</a>'+(last&&nd?'<a class="exp-btn" href="#guided" data-next-chapter="'+nextChapter+'">'+T.nextDest+' '+name(nd)+'</a>':'')+'</div><div class="exp-progress" aria-hidden="true"><i style="width:'+((step+1)/ids.length*100)+'%"></i></div></div>';
 el('g-prev').onclick=function(){if(step>0){step--;renderGuided()}};
 el('g-next').onclick=function(){if(step<ids.length-1){step++;renderGuided()}};
 var nc=box.querySelector('[data-next-chapter]');if(nc)nc.onclick=function(){chapter=nc.dataset.nextChapter;step=0;syncTabs();renderGuided()};
}
function syncTabs(){document.querySelectorAll('[data-chapter]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.chapter===chapter))})}
document.querySelectorAll('[data-chapter]').forEach(function(b){b.onclick=function(){chapter=b.dataset.chapter;step=0;syncTabs();renderGuided();track('viaggio-guidato')}});renderGuided();
/* Colour filter */
function renderColors(cat){var grid=el('color-grid');if(!grid)return;var list=D.destinations.filter(function(x){return !cat||x.palette===cat});
 grid.innerHTML=list.length?list.map(function(x){return '<a class="color-card" href="'+href(x)+'"><img loading="lazy" src="'+(EN?'../':'')+x.cover+'" alt=""><span><strong>'+name(x)+'</strong><br>'+x.year+' · '+x.photos+' '+T.photos+'</span><span class="swatches" aria-label="'+x.palette+'">'+x.swatches.map(function(s){return '<i title="'+s+'" style="background:'+s+'"></i>'}).join('')+'</span></a>'}).join(''):'<p class="color-empty">'+T.none+'</p>';}
document.querySelectorAll('[data-color]').forEach(function(b){b.onclick=function(){document.querySelectorAll('[data-color]').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');renderColors(b.dataset.color);track('filtro-colore')}});renderColors('');
/* Postcard */
var sel=el('postcard-select'),canvas=el('postcard-canvas');
function drawPostcard(){if(!sel||!canvas)return;var x=dest(sel.value);if(!x)return;var ctx=canvas.getContext('2d'),img=new Image();img.onload=function(){ctx.fillStyle='#fff';ctx.fillRect(0,0,1200,900);var scale=Math.max(1080/img.width,680/img.height),w=img.width*scale,h=img.height*scale;ctx.save();ctx.beginPath();ctx.rect(60,50,1080,680);ctx.clip();ctx.drawImage(img,(1200-w)/2,50+(680-h)/2,w,h);ctx.restore();ctx.fillStyle='#111';ctx.font='italic 64px Georgia';ctx.textAlign='center';ctx.fillText(name(x)+', '+x.year,600,820);ctx.font='28px Arial';ctx.fillText('lorfabphotos.com · @lorfab_photos',600,865);var logo=new Image();logo.onload=function(){ctx.save();ctx.beginPath();ctx.arc(1090,800,42,0,7);ctx.clip();ctx.drawImage(logo,1048,758,84,84);ctx.restore()};logo.src=(EN?'../':'')+'assets/logo-lorfab.png'};img.src=(EN?'../':'')+x.cover}
if(sel&&canvas){sel.innerHTML=D.destinations.map(function(x){return '<option value="'+x.id+'">'+name(x)+' · '+x.year+'</option>'}).join('');var q=new URLSearchParams(location.search).get('dest');if(dest(q))sel.value=q;sel.onchange=drawPostcard;drawPostcard();
el('postcard-download').onclick=function(){var a=document.createElement('a');a.download='cartolina-'+sel.value+'.jpg';a.href=canvas.toDataURL('image/jpeg',.92);a.click();track('cartolina-scaricata')};
el('postcard-share').onclick=function(){canvas.toBlob(function(blob){var f=new File([blob],'cartolina-'+sel.value+'.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'LorFab Photos'});else el('postcard-download').click()},'image/jpeg',.92)};}
/* Audio stories: play, stop and status on every card */
var audioBox=el('audio-list');
if(audioBox){
 audioBox.innerHTML=D.destinations.map(function(x){return '<article class="audio-item"><h3>'+name(x)+'</h3><p>'+story(x)+'</p><div class="audio-controls"><button class="exp-btn" data-listen="'+x.id+'">▶ '+T.listen+'</button><button class="exp-btn" data-stop="'+x.id+'" disabled>■ '+T.stop+'</button><span class="audio-status" data-status="'+x.id+'" aria-live="polite">'+T.ready+'</span></div></article>'}).join('')+'<p class="audio-note">'+T.voice+'</p>';
 var current=null;
 function resetAudio(message){audioBox.querySelectorAll('[data-stop]').forEach(function(b){b.disabled=true});
  audioBox.querySelectorAll('[data-status]').forEach(function(s){s.textContent=T.ready});
  if(current&&message){var st=audioBox.querySelector('[data-status="'+current+'"]');if(st)st.textContent=message}current=null;}
 audioBox.querySelectorAll('[data-listen]').forEach(function(b){b.onclick=function(){var x=dest(b.dataset.listen);if(!x)return;
  speechSynthesis.cancel();resetAudio();current=x.id;
  var stop=audioBox.querySelector('[data-stop="'+x.id+'"]'),status=audioBox.querySelector('[data-status="'+x.id+'"]');
  if(stop)stop.disabled=false;if(status)status.textContent=T.playing;
  var u=new SpeechSynthesisUtterance(name(x)+'. '+story(x));u.lang=EN?'en-GB':'it-IT';u.rate=.94;
  u.onend=function(){if(current===x.id)resetAudio()};u.onerror=function(){if(current===x.id)resetAudio(T.stopped)};
  speechSynthesis.speak(u);track('audio-luogo')}});
 audioBox.querySelectorAll('[data-stop]').forEach(function(b){b.onclick=function(){var id=b.dataset.stop;speechSynthesis.cancel();current=id;resetAudio(T.stopped)}});
}
/* Hidden detail: unique destinations, no repeated Uzbekistan */
var detail=el('detail-grid');
if(detail){var pool=[].concat(D.chapters.icone||[],D.chapters.memoria||[],D.chapters.decadentismo||[]);
 var ids=[];pool.forEach(function(id){if(ids.indexOf(id)<0&&ids.length<6)ids.push(id)});
 detail.innerHTML=ids.map(function(id){var x=dest(id);if(!x)return '';return '<article class="detail-card"><div class="detail-view"><img loading="lazy" src="'+(EN?'../':'')+x.cover+'" alt="'+(EN?x.alt_en:x.alt)+'"></div><div><h3>'+name(x)+'</h3><p>'+T.look+(EN?x.alt_en:x.alt)+'</p><button class="exp-btn" data-zoom>'+T.zoom+'</button> <a class="exp-btn" href="'+href(x)+'">'+T.open+'</a></div></article>'}).join('');
 detail.querySelectorAll('[data-zoom]').forEach(function(b){b.onclick=function(){var card=b.closest('.detail-card');card.classList.toggle('zoomed');b.textContent=card.classList.contains('zoomed')?T.unzoom:T.zoom;track('dettaglio-nascosto')}});}
})();
