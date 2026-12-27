(function(){
"use strict";
var D=window.EXP_DATA||{destinations:[],chapters:{}};var EN=document.documentElement.lang==='en';
var T=EN?{prev:'Previous',next:'Next',open:'Open gallery',finish:'Journey complete',nextDest:'Continue to',listen:'Listen',stop:'Stop',ready:'Ready',playing:'Playing…',starting:'Starting…',stopped:'Stopped',unavailable:'Voice unavailable on this device.',voice:'Reading uses your device voice.',zoom:'Reveal the whole photograph',unzoom:'Back to the detail crop',download:'Download postcard',share:'Share postcard',all:'All colours',none:'No destination in this palette yet.',photos:'photographs',look:'Look closely: '}:{prev:'Precedente',next:'Successiva',open:'Apri la galleria',finish:'Viaggio completato',nextDest:'Continua verso',listen:'Ascolta',stop:'Ferma',ready:'Pronto',playing:'In lettura…',starting:'Avvio lettura…',stopped:'Fermato',unavailable:'Voce non disponibile su questo dispositivo.',voice:'La lettura usa la voce del tuo dispositivo.',zoom:'Rivela la foto intera',unzoom:'Torna al ritaglio',download:'Scarica cartolina',share:'Condividi cartolina',all:'Tutti i colori',none:'Nessuna destinazione in questa palette.',photos:'foto',look:'Guarda da vicino: '};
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
 box.innerHTML='<div class="guided-photo"><img class="guided-blur" aria-hidden="true" src="'+(EN?'../':'')+x.cover+'" alt=""><img src="'+(EN?'../':'')+x.cover+'" alt="'+(EN?x.alt_en:x.alt)+'"></div><div class="guided-copy"><small>'+(step+1)+' / '+ids.length+' · '+x.year+'</small><h3>'+name(x)+'</h3><p>'+story(x)+'</p><div class="exp-controls"><button class="exp-btn" id="g-prev"'+(step===0?' disabled':'')+'>'+T.prev+'</button><button class="exp-btn" id="g-next"'+(last?' disabled':'')+'>'+(last?T.finish:T.next)+'</button><a class="exp-btn" href="'+href(x)+'">'+T.open+'</a>'+(last&&nd?'<a class="exp-btn" href="#guided" data-next-chapter="'+nextChapter+'">'+T.nextDest+' '+name(nd)+'</a>':'')+'</div><div class="exp-progress" aria-hidden="true"><i style="width:'+((step+1)/ids.length*100)+'%"></i></div></div>';
 el('g-prev').onclick=function(){if(step>0){step--;renderGuided()}};
 el('g-next').onclick=function(){if(step<ids.length-1){step++;renderGuided()}};
 var nc=box.querySelector('[data-next-chapter]');if(nc)nc.onclick=function(){chapter=nc.dataset.nextChapter;step=0;syncTabs();renderGuided()};
}
function syncTabs(){document.querySelectorAll('[data-chapter]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.chapter===chapter))})}
document.querySelectorAll('[data-chapter]').forEach(function(b){b.onclick=function(){chapter=b.dataset.chapter;step=0;syncTabs();renderGuided();track('viaggio-guidato')}});renderGuided();
/* Colour filter */
function renderColors(cat){var grid=el('color-grid');if(!grid)return;var list=D.destinations.filter(function(x){return !cat||x.palette===cat});
 grid.innerHTML=list.length?list.map(function(x){return '<a class="color-card" href="'+href(x)+'"><img loading="eager" src="'+(EN?'../':'')+x.cover+'" alt=""><span><strong>'+name(x)+'</strong><br>'+x.year+' · '+x.photos+' '+T.photos+'</span><span class="swatches" aria-label="'+(EN?({'rosso':'red','blu':'blue','verde':'green','giallo':'yellow','arancione':'orange','viola':'purple','rosa':'pink','marrone':'brown','grigio':'grey','nero':'black','bianco':'white','azzurro':'light blue','oro':'gold','turchese':'turquoise'}[x.palette]||x.palette):x.palette)+'">'+x.swatches.map(function(s){return '<i title="'+s+'" style="background:'+s+'"></i>'}).join('')+'</span></a>'}).join(''):'<p class="color-empty">'+T.none+'</p>';}
document.querySelectorAll('[data-color]').forEach(function(b){b.onclick=function(){document.querySelectorAll('[data-color]').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');renderColors(b.dataset.color);track('filtro-colore')}});renderColors('');
/* Postcard */
var sel=el('postcard-select'),canvas=el('postcard-canvas');
function drawPostcard(){if(!sel||!canvas)return;var x=dest(sel.value);if(!x)return;var ctx=canvas.getContext('2d'),img=new Image();img.onload=function(){ctx.fillStyle='#fff';ctx.fillRect(0,0,1200,900);var scale=Math.max(1080/img.width,680/img.height),w=img.width*scale,h=img.height*scale;ctx.save();ctx.beginPath();ctx.rect(60,50,1080,680);ctx.clip();ctx.drawImage(img,(1200-w)/2,50+(680-h)/2,w,h);ctx.restore();ctx.fillStyle='#111';ctx.font='italic 64px Georgia';ctx.textAlign='center';ctx.fillText(name(x)+', '+x.year,600,820);ctx.font='28px Arial';ctx.fillText('lorfabphotos.com · @lorfab_photos',600,865);var logo=new Image();logo.onload=function(){ctx.save();ctx.beginPath();ctx.arc(1090,800,42,0,7);ctx.clip();ctx.drawImage(logo,1048,758,84,84);ctx.restore()};logo.src=(EN?'../':'')+'assets/logo-lorfab.png'};img.src=(EN?'../':'')+x.cover}
if(sel&&canvas){sel.innerHTML=D.destinations.map(function(x){return '<option value="'+x.id+'">'+name(x)+' · '+x.year+'</option>'}).join('');var q=new URLSearchParams(location.search).get('dest');if(dest(q))sel.value=q;sel.onchange=drawPostcard;drawPostcard();
el('postcard-download').onclick=function(){var a=document.createElement('a');a.download=(EN?'postcard-':'cartolina-')+sel.value+'.jpg';a.href=canvas.toDataURL('image/jpeg',.92);a.click();track('cartolina-scaricata')};
el('postcard-share').onclick=function(){canvas.toBlob(function(blob){var f=new File([blob],(EN?'postcard-':'cartolina-')+sel.value+'.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'LorFab Photos'});else el('postcard-download').click()},'image/jpeg',.92)};}
/* Audio stories: play, stop and status on every card */
var audioBox=el('audio-list');
if(audioBox){
 audioBox.innerHTML=D.destinations.map(function(x){return '<article class="audio-item"><h3>'+name(x)+'</h3><p>'+story(x)+'</p><div class="audio-controls"><button class="exp-btn" data-listen="'+x.id+'">▶ '+T.listen+'</button><button class="exp-btn" data-stop="'+x.id+'" disabled>■ '+T.stop+'</button><span class="audio-status" data-status="'+x.id+'" aria-live="polite">'+T.ready+'</span></div></article>'}).join('')+'<p class="audio-note">'+T.voice+'</p>';
 var current=null,audioSession=0,voices=[];
 window.__lorfabUtterances=window.__lorfabUtterances||[];
 function loadVoices(){try{voices=window.speechSynthesis?speechSynthesis.getVoices()||[]:[]}catch(e){voices=[]}return voices}
 function chooseVoice(){var wanted=(EN?'en-gb':'it-it'),prefix=wanted.slice(0,2),list=loadVoices(),i,lang;
  for(i=0;i<list.length;i++){lang=String(list[i].lang||'').toLowerCase().replace('_','-');if(lang===wanted)return list[i]}
  for(i=0;i<list.length;i++){lang=String(list[i].lang||'').toLowerCase().replace('_','-');if(lang===prefix||lang.indexOf(prefix+'-')===0)return list[i]}
  return null}
 if(window.speechSynthesis){loadVoices();
  if(typeof speechSynthesis.addEventListener==='function')speechSynthesis.addEventListener('voiceschanged',loadVoices);
  else speechSynthesis.onvoiceschanged=loadVoices;}
 function splitSentences(text){var clean=String(text||'').replace(/\s+/g,' ').trim(),parts=clean.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g)||[],out=[];
  parts.forEach(function(part){var rest=part.trim();while(rest.length>180){var cut=Math.max(rest.lastIndexOf(',',180),rest.lastIndexOf(';',180),rest.lastIndexOf(':',180),rest.lastIndexOf(' ',180));if(cut<60)cut=180;out.push(rest.slice(0,cut+1).trim());rest=rest.slice(cut+1).trim()}if(rest)out.push(rest)});return out}
 function setAudioUi(id,message,canStop){audioBox.querySelectorAll('[data-stop]').forEach(function(b){b.disabled=!(canStop&&b.dataset.stop===id)});
  audioBox.querySelectorAll('[data-status]').forEach(function(s){s.textContent=s.dataset.status===id?message:T.ready})}
 function finishAudio(id,message){if(current!==id)return;current=null;window.__lorfabUtterances=[];setAudioUi(id,message||T.ready,false)}
 audioBox.querySelectorAll('[data-listen]').forEach(function(b){b.onclick=function(){var x=dest(b.dataset.listen);if(!x)return;
  var token=++audioSession,id=x.id;current=id;window.__lorfabUtterances=[];
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){finishAudio(id,T.unavailable);return}
  var wasActive=!!(speechSynthesis.speaking||speechSynthesis.pending);
  if(wasActive)speechSynthesis.cancel();
  setAudioUi(id,T.starting,true);
  window.setTimeout(function(){if(token!==audioSession||current!==id)return;
   try{speechSynthesis.resume()}catch(e){}
   var chunks=splitSentences(name(x)+'. '+story(x)),voice=chooseVoice(),utterances=[];
   if(!chunks.length){finishAudio(id,T.unavailable);return}
   chunks.forEach(function(chunk,index){var u=new SpeechSynthesisUtterance(chunk);u.lang=EN?'en-GB':'it-IT';u.rate=.94;if(voice)u.voice=voice;
    u.onstart=function(){if(token===audioSession&&current===id&&index===0)setAudioUi(id,T.playing,true)};
    u.onend=function(){if(token===audioSession&&current===id&&index===utterances.length-1)finishAudio(id)};
    u.onerror=function(event){if(token!==audioSession||current!==id)return;var error=event&&event.error;if(error==='canceled'||error==='interrupted')return;
     audioSession++;try{speechSynthesis.cancel()}catch(e){}finishAudio(id,T.unavailable)};
    utterances.push(u)});
   window.__lorfabUtterances=utterances;
   try{utterances.forEach(function(u){speechSynthesis.speak(u)});track('audio-luogo')}
   catch(e){finishAudio(id,T.unavailable)}
  },200)}});
 audioBox.querySelectorAll('[data-stop]').forEach(function(b){b.onclick=function(){var id=b.dataset.stop;if(current!==id)return;
  audioSession++;window.__lorfabUtterances=[];
  if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel();
  finishAudio(id,T.stopped)}});
}
/* Hidden detail: first an enlarged crop, then the whole photograph with the crop marked */
var detail=el('detail-grid');
if(detail){var pool=[].concat(D.chapters.icone||[],D.chapters.memoria||[],D.chapters.decadentismo||[]);
 var ids=[];pool.forEach(function(id){if(ids.indexOf(id)<0&&ids.length<6)ids.push(id)});
 var crops={
  giordania:{x:34,y:30,w:32,h:34,it:'Osserva la trama fitta delle superfici e il contrasto tra pieni, vuoti e ombre: è il ritmo visivo di questo ritaglio.',en:'Notice the dense texture of the surfaces and the contrast between solids, gaps and shadows: that is the visual rhythm of this crop.'},
  uzbekistan:{x:42,y:18,w:30,h:36,it:'Segui le linee verticali e la ripetizione dei motivi: nel ritaglio la geometria diventa quasi un disegno astratto.',en:'Follow the vertical lines and repeated motifs: in the crop, geometry becomes almost an abstract drawing.'},
  istanbul:{x:36,y:22,w:30,h:36,it:'Guarda come luce e ombra separano i piani e guidano lo sguardo verso il centro del ritaglio.',en:'See how light and shadow separate the planes and lead your eye towards the centre of the crop.'},
  atene:{x:38,y:28,w:30,h:34,it:'Nel ritaglio contano le diagonali e gli incroci: linee diverse si sovrappongono e creano profondità.',en:'Diagonals and crossings matter in this crop: different lines overlap and create depth.'},
  siviglia:{x:30,y:24,w:32,h:36,it:'Osserva il passaggio tra zone luminose e zone in ombra: il dettaglio vive di questo contrasto.',en:'Notice the transition between bright areas and shadow: the detail lives in that contrast.'},
  'sarajevo-srebrenica':{x:36,y:34,w:30,h:32,it:'Avvicinati alle texture e ai piccoli segni di superficie: da vicino, il ritaglio racconta più della veduta intera.',en:'Move closer to the textures and small surface marks: up close, the crop says more than the whole view.'},
  berlino:{x:34,y:30,w:32,h:34,it:'Le forme ripetute e gli intervalli regolari trasformano il ritaglio in una griglia da leggere lentamente.',en:'Repeated forms and regular intervals turn the crop into a grid to read slowly.'},
  cracovia:{x:36,y:20,w:30,h:36,it:'Segui il profilo che taglia il ritaglio e il modo in cui la luce ne disegna il bordo.',en:'Follow the profile cutting through the crop and the way light draws its edge.'},
  yerevan:{x:34,y:28,w:32,h:34,it:'Nel ritaglio, masse e vuoti si bilanciano: cerca la linea che tiene insieme la composizione.',en:'In the crop, masses and voids balance each other: look for the line holding the composition together.'},
  pristina:{x:36,y:26,w:30,h:36,it:'La superficie si fa pattern: ripetizione, ritmo e piccole variazioni sono il vero soggetto del ritaglio.',en:'The surface becomes pattern: repetition, rhythm and small variations are the crop’s real subject.'}};
 function cropFor(x,i){return crops[x.id]||{x:32+(i%3)*6,y:26+(i%2)*8,w:32,h:34,it:'Osserva linee, texture e passaggio tra luce e ombra in questa porzione ingrandita.',en:'Observe the lines, textures and transition between light and shadow in this enlarged portion.'}}
 detail.innerHTML=ids.map(function(id,i){var x=dest(id);if(!x)return '';var c=cropFor(x,i),src=(EN?'../':'')+x.cover;
  var cropSvg='<svg viewBox="'+c.x+' '+c.y+' '+c.w+' '+c.h+'" preserveAspectRatio="xMidYMid slice" role="img" aria-label="'+(EN?'Enlarged detail crop':'Ritaglio ingrandito del dettaglio')+'"><image href="'+src+'" x="0" y="0" width="100" height="100" preserveAspectRatio="none"/></svg>';
  var fullSvg='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+(EN?x.alt_en:x.alt)+'"><image href="'+src+'" x="0" y="0" width="100" height="100" preserveAspectRatio="none"/><rect x="'+c.x+'" y="'+c.y+'" width="'+c.w+'" height="'+c.h+'" fill="none" stroke="#e8c476" stroke-width="1.6"/><circle cx="'+(c.x+c.w/2)+'" cy="'+(c.y+c.h/2)+'" r="'+Math.max(c.w,c.h)/2+'" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="2 2"/></svg>';
  return '<article class="detail-card"><div class="detail-view"><span class="detail-crop-label">'+(EN?'Detail crop':'Ritaglio del dettaglio')+'</span><div data-crop>'+cropSvg+'</div><div data-full hidden>'+fullSvg+'</div></div><div><h3 data-detail-title>'+(EN?'What do you recognise?':'Cosa riconosci?')+'</h3><p class="detail-question">'+(EN?'Observe this enlarged portion before revealing where it sits in the photograph.':'Osserva questa porzione ingrandita prima di scoprire dove si trova nella fotografia.')+'</p><div class="detail-reveal"><p><strong>'+name(x)+' · '+x.year+'</strong></p><p>'+(EN?c.en:c.it)+'</p></div><button class="exp-btn" data-zoom aria-expanded="false">'+T.zoom+'</button> <a class="exp-btn" href="'+href(x)+'">'+T.open+'</a></div></article>'}).join('');
 detail.querySelectorAll('[data-zoom]').forEach(function(b){b.onclick=function(){var card=b.closest('.detail-card'),revealed=card.classList.toggle('revealed');
  card.querySelector('[data-crop]').hidden=revealed;card.querySelector('[data-full]').hidden=!revealed;
  card.querySelector('.detail-crop-label').textContent=revealed?(EN?'Crop marked on the whole photograph':'Ritaglio segnato sulla foto intera'):(EN?'Detail crop':'Ritaglio del dettaglio');
  b.textContent=revealed?T.unzoom:T.zoom;b.setAttribute('aria-expanded',String(revealed));track('dettaglio-nascosto')}});}
})();
