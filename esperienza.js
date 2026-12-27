(function(){
"use strict";
var D=window.EXP_DATA||{destinations:[],chapters:{}};var EN=document.documentElement.lang==='en';
var T=EN?{prev:'Previous',next:'Next',open:'Open gallery',finish:'Journey complete',nextDest:'Continue to'}:{prev:'Precedente',next:'Successiva',open:'Apri la galleria',finish:'Viaggio completato',nextDest:'Continua verso'};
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
})();
