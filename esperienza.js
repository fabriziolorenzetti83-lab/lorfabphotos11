(function(){
"use strict";
var D=window.EXP_DATA||{destinations:[],chapters:{}};var EN=document.documentElement.lang==='en';
var T=EN?{prev:'Previous',next:'Next',open:'Open gallery',finish:'Journey complete',nextDest:'Continue to',play:'Play',pause:'Pause',close:'Close cinema',listen:'Listen to the story',stop:'Stop',voice:'Reading uses your device voice.',zoom:'Reveal the detail',unzoom:'Show the whole photograph',download:'Download postcard',share:'Share postcard',all:'All colours'}:{prev:'Precedente',next:'Successiva',open:'Apri la galleria',finish:'Viaggio completato',nextDest:'Continua verso',play:'Play',pause:'Pausa',close:'Chiudi cinema',listen:'Ascolta la storia',stop:'Ferma',voice:'La lettura usa la voce del tuo dispositivo.',zoom:'Rivela il dettaglio',unzoom:'Mostra tutta la foto',download:'Scarica cartolina',share:'Condividi cartolina',all:'Tutti i colori'};
function el(id){return document.getElementById(id)} function dest(id){return D.destinations.find(function(x){return x.id===id})}
function name(x){return EN?x.name_en:x.name} function story(x){return EN?x.story_en:x.story} function href(x){return (EN?'':'')+x.id+'.html'}
function track(n){try{if(window.umami)umami.track(n)}catch(e){}}
/* Guided */
var chapter='icone',step=0;
function renderGuided(){
 var box=el('guided');if(!box)return;var ids=D.chapters[chapter]||[];step=Math.max(0,Math.min(step,ids.length-1));var x=dest(ids[step]);if(!x)return;
 var nextChapter=chapter==='icone'?'memoria':chapter==='memoria'?'decadentismo':'icone';var nd=dest((D.chapters[nextChapter]||[])[0]);
 box.innerHTML='<img src="'+(EN?'../':'')+x.cover+'" alt="'+(EN?x.alt_en:x.alt)+'"><div class="guided-copy"><small>'+(step+1)+' / '+ids.length+' · '+x.year+'</small><h3>'+name(x)+'</h3><p>'+story(x)+'</p><div class="exp-controls"><button class="exp-btn" id="g-prev">'+T.prev+'</button><button class="exp-btn" id="g-next">'+(step===ids.length-1?T.finish:T.next)+'</button><a class="exp-btn" href="'+href(x)+'">'+T.open+'</a>'+(step===ids.length-1&&nd?'<a class="exp-btn" href="#guided" data-next-chapter="'+nextChapter+'">'+T.nextDest+' '+name(nd)+'</a>':'')+'</div><div class="exp-progress"><i style="width:'+((step+1)/ids.length*100)+'%"></i></div></div>';
 el('g-prev').onclick=function(){step--;renderGuided()};el('g-next').onclick=function(){if(step<ids.length-1){step++;renderGuided()}else{box.querySelector('.guided-copy p').textContent=T.finish+'.'}};
 var nc=box.querySelector('[data-next-chapter]');if(nc)nc.onclick=function(){chapter=nc.dataset.nextChapter;step=0;syncTabs();renderGuided()};
}
function syncTabs(){document.querySelectorAll('[data-chapter]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.chapter===chapter))})}
document.querySelectorAll('[data-chapter]').forEach(function(b){b.onclick=function(){chapter=b.dataset.chapter;step=0;syncTabs();renderGuided();track('viaggio-guidato')}});renderGuided();
/* Cinema + generated ambient music */
var cinema=el('cinema'),ci=0,timer=null,playing=false,audioCtx=null,audioNodes=[];
function cinemaShow(){var x=D.destinations[ci%D.destinations.length];var img=el('cinema-img');img.classList.remove('on');setTimeout(function(){img.src=(EN?'../':'')+x.cover;img.alt=EN?x.alt_en:x.alt;img.onload=function(){img.classList.add('on')};el('cinema-title').textContent=name(x)+' · '+x.year;el('cinema-count').textContent=(ci%D.destinations.length+1)+' / '+D.destinations.length},250)}
function ambient(on){
 if(on&&!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();var gain=audioCtx.createGain();gain.gain.value=.035;gain.connect(audioCtx.destination);
 [110,164.81,220,277.18].forEach(function(f,i){var o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=i%2?'triangle':'sine';o.frequency.value=f;g.gain.value=.25/(i+1);o.connect(g);g.connect(gain);o.start();audioNodes.push(o)});
 var lfo=audioCtx.createOscillator(),lg=audioCtx.createGain();lfo.frequency.value=.07;lg.gain.value=.015;lfo.connect(lg);lg.connect(gain.gain);lfo.start();audioNodes.push(lfo);}
 if(audioCtx){if(on)audioCtx.resume();else audioCtx.suspend()}
}
function cinemaPlay(on){playing=on;el('cinema-play').textContent=on?T.pause:T.play;ambient(on);clearInterval(timer);if(on)timer=setInterval(function(){ci++;cinemaShow()},5200)}
var openCinema=el('open-cinema');if(openCinema)openCinema.onclick=function(){cinema.classList.add('open');document.body.style.overflow='hidden';var q=new URLSearchParams(location.search).get('dest');var i=D.destinations.findIndex(function(x){return x.id===q});if(i>=0)ci=i;cinemaShow();track('modalita-cinema')};
if(cinema){el('cinema-close').onclick=function(){cinemaPlay(false);cinema.classList.remove('open');document.body.style.overflow=''};
el('cinema-play').onclick=function(){cinemaPlay(!playing)};el('cinema-next').onclick=function(){ci++;cinemaShow()};el('cinema-prev').onclick=function(){ci--;cinemaShow()};
var tx=null;cinema.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});cinema.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>45){ci+=dx<0?1:-1;cinemaShow()}tx=null},{passive:true});
document.addEventListener('keydown',function(e){if(!cinema.classList.contains('open'))return;if(e.key==='Escape')el('cinema-close').click();if(e.key==='ArrowRight'){ci++;cinemaShow()}if(e.key==='ArrowLeft'){ci--;cinemaShow()}if(e.key===' '){e.preventDefault();cinemaPlay(!playing)}});}
/* Constellation */
var svg=el('constellation');
if(svg){var NS='http://www.w3.org/2000/svg';var sorted=D.destinations.slice().sort(function(a,b){return a.year-b.year});
 sorted.forEach(function(x,i){var px=(x.lng+180)/360*1000,py=(90-x.lat)/180*520;px=Math.max(35,Math.min(965,px));py=Math.max(35,Math.min(485,py));
 if(i){var p=sorted[i-1],qx=Math.max(35,Math.min(965,(p.lng+180)/360*1000)),qy=Math.max(35,Math.min(485,(90-p.lat)/180*520));var line=document.createElementNS(NS,'line');line.setAttribute('x1',qx);line.setAttribute('y1',qy);line.setAttribute('x2',px);line.setAttribute('y2',py);line.setAttribute('stroke','rgba(232,196,118,.35)');line.setAttribute('stroke-dasharray','4 7');svg.appendChild(line)}
 var a=document.createElementNS(NS,'a');a.setAttribute('href',href(x));var c=document.createElementNS(NS,'circle');var r=4+Math.sqrt(x.photos)/2;c.setAttribute('cx',px);c.setAttribute('cy',py);c.setAttribute('r',r);c.setAttribute('fill','#fff7d6');c.setAttribute('stroke','#e8c476');a.appendChild(c);
 var t=document.createElementNS(NS,'text');t.setAttribute('x',px+r+4);t.setAttribute('y',py+4);t.textContent=name(x)+' '+x.year;a.appendChild(t);svg.appendChild(a);});}
/* Colour filter */
function renderColors(cat){var grid=el('color-grid');if(!grid)return;var list=D.destinations.filter(function(x){return !cat||x.palette===cat});
 grid.innerHTML=list.map(function(x){return '<a class="color-card" href="'+href(x)+'"><img loading="lazy" src="'+(EN?'../':'')+x.cover+'" alt=""><span><strong>'+name(x)+'</strong><br>'+x.year+' · '+x.photos+(EN?' photographs':' foto')+'</span><span class="swatches">'+x.swatches.map(function(s){return '<i style="background:'+s+'"></i>'}).join('')+'</span></a>'}).join('');}
document.querySelectorAll('[data-color]').forEach(function(b){b.onclick=function(){document.querySelectorAll('[data-color]').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');renderColors(b.dataset.color);track('filtro-colore')}});renderColors('');
/* Postcard */
var sel=el('postcard-select'),canvas=el('postcard-canvas');
function drawPostcard(){if(!sel||!canvas)return;var x=dest(sel.value),ctx=canvas.getContext('2d'),img=new Image();img.onload=function(){ctx.fillStyle='#fff';ctx.fillRect(0,0,1200,900);var scale=Math.max(1080/img.width,680/img.height),w=img.width*scale,h=img.height*scale;ctx.save();ctx.beginPath();ctx.rect(60,50,1080,680);ctx.clip();ctx.drawImage(img,(1200-w)/2,50+(680-h)/2,w,h);ctx.restore();ctx.fillStyle='#111';ctx.font='italic 64px Georgia';ctx.textAlign='center';ctx.fillText(name(x)+', '+x.year,600,820);ctx.font='28px Arial';ctx.fillText('lorfabphotos.com · @lorfab_photos',600,865);var logo=new Image();logo.onload=function(){ctx.save();ctx.beginPath();ctx.arc(1090,800,42,0,7);ctx.clip();ctx.drawImage(logo,1048,758,84,84);ctx.restore()};logo.src=(EN?'../':'')+'assets/logo-lorfab.png'};img.src=(EN?'../':'')+x.cover}
if(sel){sel.innerHTML=D.destinations.map(function(x){return '<option value="'+x.id+'">'+name(x)+' · '+x.year+'</option>'}).join('');var q=new URLSearchParams(location.search).get('dest');if(dest(q))sel.value=q;sel.onchange=drawPostcard;drawPostcard();
el('postcard-download').onclick=function(){var a=document.createElement('a');a.download='cartolina-'+sel.value+'.jpg';a.href=canvas.toDataURL('image/jpeg',.92);a.click();track('cartolina-scaricata')};
el('postcard-share').onclick=function(){canvas.toBlob(function(blob){var f=new File([blob],'cartolina-'+sel.value+'.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'LorFab Photos'});else el('postcard-download').click()},'image/jpeg',.92)};}
/* Audio stories */
var audioBox=el('audio-list');
if(audioBox){audioBox.innerHTML=D.destinations.map(function(x){return '<article class="audio-item"><h3>'+name(x)+'</h3><p>'+story(x)+'</p><button class="exp-btn" data-listen="'+x.id+'">'+T.listen+'</button></article>'}).join('')+'<p>'+T.voice+'</p><button class="exp-btn" id="audio-stop">'+T.stop+'</button>';
audioBox.querySelectorAll('[data-listen]').forEach(function(b){b.onclick=function(){var x=dest(b.dataset.listen);speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(name(x)+'. '+story(x));u.lang=EN?'en-GB':'it-IT';u.rate=.94;speechSynthesis.speak(u);track('audio-luogo')}});
el('audio-stop').onclick=function(){speechSynthesis.cancel()};}
/* Hidden detail */
var detail=el('detail-grid');
if(detail){var ids=[].concat(D.chapters.icone.slice(0,2),D.chapters.memoria.slice(0,2),D.chapters.decadentismo.slice(0,2));
detail.innerHTML=ids.map(function(id){var x=dest(id);return '<article class="detail-card"><div class="detail-view"><img loading="lazy" src="'+(EN?'../':'')+x.cover+'" alt="'+(EN?x.alt_en:x.alt)+'"></div><div><h3>'+name(x)+'</h3><p>'+(EN?'Look closely: ':'Guarda da vicino: ')+(EN?x.alt_en:x.alt)+'</p><button class="exp-btn" data-zoom>'+T.zoom+'</button> <a class="exp-btn" href="'+href(x)+'">'+T.open+'</a></div></article>'}).join('');
detail.querySelectorAll('[data-zoom]').forEach(function(b){b.onclick=function(){var card=b.closest('.detail-card');card.classList.toggle('zoomed');b.textContent=card.classList.contains('zoomed')?T.unzoom:T.zoom;track('dettaglio-nascosto')}});}
if(location.hash==='#cinema'&&openCinema)openCinema.click();
})();
