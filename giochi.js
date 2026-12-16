(function(){
"use strict";
const D=window.GAMES_DATA||{destinations:[]}, EN=document.documentElement.lang==="en", P=EN?"../":"";
const T=EN?{score:"Score",next:"Next place",correct:"Correct",wrong:"Not quite",reveal:"It was",hint:"Hint",found:"Found it",try:"Keep looking near the centre of the frame",votes:"Your local ranking",round:"Round",winner:"Your LorFab favourite",again:"Play again",route:"Your route",moves:"Moves",solved:"Puzzle complete",voted:"Your choice on this device",local:"Local only: no global votes are collected."}
:{score:"Punteggio",next:"Prossimo luogo",correct:"Esatto",wrong:"Non è questo",reveal:"Era",hint:"Indizio",found:"Trovato",try:"Continua a cercare verso il centro dell'inquadratura",votes:"La tua classifica locale",round:"Turno",winner:"La tua foto LorFab preferita",again:"Gioca ancora",route:"Il tuo percorso",moves:"Mosse",solved:"Puzzle completato",voted:"La tua scelta su questo dispositivo",local:"Solo locale: nessun voto globale viene raccolto."};
const $=s=>document.querySelector(s), name=d=>EN?d.name_en:d.name, country=d=>EN?d.country_en:d.country, alt=d=>EN?d.alt_en:d.alt;
const track=(n,data)=>{try{window.__lorfabTrack&&window.__lorfabTrack(n,data||{})}catch(e){}};
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const pick=a=>a[Math.floor(Math.random()*a.length)];
let quizScore=0,quizTotal=0,quizAnswer=null;
function newQuiz(){const d=pick(D.destinations);quizAnswer=d;$("#quiz-img").src=P+d.cover;$("#quiz-img").alt=EN?"Photograph to identify":"Fotografia da riconoscere";
 const opts=shuffle([d,...shuffle(D.destinations.filter(x=>x.id!==d.id)).slice(0,3)]);
 $("#quiz-options").innerHTML=opts.map(o=>`<button class="g-btn g-option" data-id="${o.id}">${name(o)}</button>`).join("");
 $("#quiz-status").textContent=`${T.score}: ${quizScore}/${quizTotal}`;
 document.querySelectorAll("#quiz-options button").forEach(b=>b.onclick=()=>{quizTotal++;const ok=b.dataset.id===d.id;if(ok)quizScore++;
  document.querySelectorAll("#quiz-options button").forEach(x=>{x.disabled=true;if(x.dataset.id===d.id)x.classList.add("correct")});
  if(!ok)b.classList.add("wrong");
  $("#quiz-status").textContent=`${ok?T.correct:T.wrong}. ${T.reveal} ${name(d)}, ${country(d)} (${d.year}). ${alt(d)} — ${T.score}: ${quizScore}/${quizTotal}`;
  track("gioco-quiz",{esito:ok?"corretto":"sbagliato",destinazione:d.id});});}
let hunt=null,hints=0;
function newHunt(){hunt=pick(D.destinations);hints=0;$("#hunt-img").src=P+hunt.cover;$("#hunt-img").alt=alt(hunt);
 $("#hunt-status").textContent=EN?"Tap the photograph where the described detail is.":"Tocca la fotografia dove si trova il dettaglio descritto.";
 $("#hunt-clue").textContent=alt(hunt);document.querySelectorAll(".hunt .mark").forEach(x=>x.remove());}
$("#hunt-box").addEventListener("click",e=>{if(!hunt)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 const m=document.createElement("span");m.className="mark";m.style.left=(x*100)+"%";m.style.top=(y*100)+"%";e.currentTarget.appendChild(m);
 const ok=x>.28&&x<.72&&y>.22&&y<.78;$("#hunt-status").textContent=ok?`${T.found}: ${name(hunt)} — ${alt(hunt)}`:T.try;track("gioco-dettaglio",{esito:ok?"trovato":"tentativo"});});
$("#hunt-hint").onclick=()=>{hints++;$("#hunt-status").textContent=`${T.hint}: ${name(hunt)}, ${country(hunt)}, ${hunt.year}.`;track("gioco-dettaglio-indizio");};
let duelPool=[],duelRound=0,duelWins={};
function startDuel(){duelPool=shuffle(D.destinations).slice(0,8);duelRound=0;duelWins={};nextDuel();}
function nextDuel(){if(duelPool.length<2){const win=Object.entries(duelWins).sort((a,b)=>b[1]-a[1])[0];
  $("#duel").innerHTML=win?`<p class="g-status">${T.winner}: ${name(D.destinations.find(d=>d.id===win[0]))}</p>`:"";
  $("#duel-ranking").innerHTML=Object.entries(duelWins).sort((a,b)=>b[1]-a[1]).map(([id,n])=>`<li>${name(D.destinations.find(d=>d.id===id))}: ${n}</li>`).join("");
  track("gioco-voto-finale");return;}
 const[a,b]=duelPool;duelRound++;$("#duel-status").textContent=`${T.round} ${duelRound}`;
 $("#duel").innerHTML=[a,b].map(d=>`<button data-id="${d.id}" aria-label="${name(d)}"><img src="${P+d.cover}" alt="${alt(d)}"><span>${name(d)}, ${country(d)}</span></button>`).join("");
 document.querySelectorAll("#duel button").forEach(btn=>btn.onclick=()=>{const win=D.destinations.find(d=>d.id===btn.dataset.id);
  duelWins[win.id]=(duelWins[win.id]||0)+1;duelPool=duelPool.slice(2);if(duelPool.length)duelPool.push(win);else duelPool=[win];
  if(duelPool.length===1){const other=pick(D.destinations.filter(d=>d.id!==win.id));duelPool.push(other);}
  track("gioco-voto",{destinazione:win.id});nextDuel();});}
function buildRoute(){const mood=$("#route-mood").value,time=+$("#route-time").value,chapter=$("#route-chapter").value;
 let pool=D.destinations.filter(d=>(!chapter||(D.chapters[chapter]||[]).includes(d.id))&&(!mood||d.palette===mood));
 if(pool.length<time)pool=D.destinations.filter(d=>!chapter||(D.chapters[chapter]||[]).includes(d.id));
 const route=shuffle(pool).slice(0,time);
 $("#route-result").innerHTML=`<h3>${T.route}</h3><div class="route-list">`+route.map(d=>`<a href="${EN?d.id+".html":"../"+d.id+".html"}"><img src="${P+d.cover}" alt=""><div><strong>${name(d)}</strong><br>${country(d)} · ${d.year}<br><span class="g-muted">${alt(d)}</span></div></a>`).join("")+"</div>";
 track("gioco-percorso",{atmosfera:mood||"tutte",capitolo:chapter||"tutti",tappe:time});}
let baDest=null;
function newBA(){baDest=pick(D.destinations);$("#ba-color").src=P+baDest.cover;$("#ba-gray").src=P+baDest.cover;
 $("#ba-title").textContent=`${name(baDest)}, ${country(baDest)} (${baDest.year})`;setBA(50);}
function setBA(v){$("#ba-gray").style.clipPath=`inset(0 ${100-v}% 0 0)`;$("#ba-range").value=v;}
let puzzleDest=null,puzzleSize=3,puzzleOrder=[],puzzleMoves=0,puzzleSel=null;
function newPuzzle(){puzzleDest=pick(D.destinations);puzzleSize=+$("#puzzle-size").value;puzzleMoves=0;puzzleSel=null;
 puzzleOrder=shuffle([...Array(puzzleSize*puzzleSize).keys()]);renderPuzzle();
 $("#puzzle-title").textContent=`${name(puzzleDest)}, ${country(puzzleDest)}`;}
function renderPuzzle(){const box=$("#puzzle");box.style.gridTemplateColumns=`repeat(${puzzleSize},1fr)`;
 box.innerHTML=puzzleOrder.map((tile,i)=>{const x=tile%puzzleSize,y=Math.floor(tile/puzzleSize);
  return `<button data-i="${i}" aria-label="${EN?"Tile":"Tessera"} ${i+1}" style="background-image:url('${P+puzzleDest.cover}');background-size:${puzzleSize*100}% ${puzzleSize*100}%;background-position:${puzzleSize===1?0:x/(puzzleSize-1)*100}% ${puzzleSize===1?0:y/(puzzleSize-1)*100}%"></button>`}).join("");
 $("#puzzle-status").textContent=`${T.moves}: ${puzzleMoves}`;
 box.querySelectorAll("button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(puzzleSel===null){puzzleSel=i;b.style.outline="3px solid #ffd34d";return;}
  [puzzleOrder[puzzleSel],puzzleOrder[i]]=[puzzleOrder[i],puzzleOrder[puzzleSel]];puzzleSel=null;puzzleMoves++;renderPuzzle();
  if(puzzleOrder.every((v,j)=>v===j)){$("#puzzle-status").textContent=`${T.solved} — ${T.moves}: ${puzzleMoves}`;track("gioco-puzzle-completato",{pezzi:puzzleSize*puzzleSize});}});}
function renderPoll(){const saved=localStorage.getItem("lorfab-next-destination");
 $("#poll-options").innerHTML=D.poll.map(o=>`<div><button class="g-btn" data-poll="${o.id}" aria-pressed="${saved===o.id}">${EN?o.en:o.it}</button>${saved===o.id?`<div class="poll-bar"><i style="width:100%"></i></div><p>${T.voted}. ${T.local}</p>`:""}</div>`).join("");
 document.querySelectorAll("[data-poll]").forEach(b=>b.onclick=()=>{localStorage.setItem("lorfab-next-destination",b.dataset.poll);renderPoll();track("gioco-sondaggio",{scelta:b.dataset.poll});});}
$("#quiz-next").onclick=newQuiz;$("#hunt-next").onclick=newHunt;$("#duel-restart").onclick=startDuel;
$("#route-build").onclick=buildRoute;$("#ba-next").onclick=newBA;$("#ba-range").oninput=e=>setBA(+e.target.value);
$("#puzzle-new").onclick=newPuzzle;$("#puzzle-size").onchange=newPuzzle;
newQuiz();newHunt();startDuel();buildRoute();newBA();newPuzzle();renderPoll();
})();
