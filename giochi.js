(function(){
"use strict";
const D=window.GAMES_DATA||{destinations:[]}, EN=document.documentElement.lang==="en", P=EN?"../":"";
if(!Array.isArray(D.poll)||!D.poll.length)D.poll=[{id:"bilbao",it:"Bilbao, Spagna",en:"Bilbao, Spain"},{id:"sofia",it:"Sofia, Bulgaria",en:"Sofia, Bulgaria"},{id:"lubiana",it:"Lubiana, Slovenia",en:"Ljubljana, Slovenia"},{id:"bologna",it:"Bologna, Italia",en:"Bologna, Italy"}];
const T=EN?{score:"Score",correct:"Correct",wrong:"Not quite",reveal:"It was",round:"Round",choose:"Choose the photograph you prefer",chosen:"You chose",winner:"Your LorFab favourite",route:"Your route",moves:"Moves",solved:"Puzzle complete",shuffle:"Shuffle",tile:"Tile",selected:"Tile selected: choose another tile to swap",voted:"Your choice on this device",local:"Local only: no global votes are collected.",pollPick:"Select a destination"}
:{score:"Punteggio",correct:"Esatto",wrong:"Non è questo",reveal:"Era",round:"Turno",choose:"Scegli la fotografia che preferisci",chosen:"Hai scelto",winner:"La tua foto LorFab preferita",route:"Il tuo percorso",moves:"Mosse",solved:"Puzzle completato",shuffle:"Mescola",tile:"Tessera",selected:"Tessera selezionata: scegli un'altra tessera per scambiarle",voted:"La tua scelta su questo dispositivo",local:"Solo locale: nessun voto globale viene raccolto.",pollPick:"Seleziona una destinazione"};
const $=s=>document.querySelector(s), name=d=>EN?d.name_en:d.name, country=d=>EN?d.country_en:d.country, alt=d=>EN?d.alt_en:d.alt;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const track=(n,data)=>{try{window.__lorfabTrack&&window.__lorfabTrack(n,data||{})}catch(e){}};
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const store={get(){try{return localStorage.getItem("lorfab-next-destination")}catch(e){return this.v||null}},set(v){this.v=v;try{localStorage.setItem("lorfab-next-destination",v)}catch(e){}}};
let quizScore=0,quizTotal=0,quizAnswered=false;
function newQuiz(){const d=pick(D.destinations);quizAnswered=false;
 const next=$("#quiz-next");next.disabled=true;next.setAttribute("aria-disabled","true");
 $("#quiz-img").src=P+d.cover;$("#quiz-img").alt=EN?"Photograph to identify":"Fotografia da riconoscere";
 const opts=shuffle([d,...shuffle(D.destinations.filter(x=>x.id!==d.id)).slice(0,3)]);
 $("#quiz-options").innerHTML=opts.map(o=>`<button type="button" class="g-btn g-option" data-id="${esc(o.id)}">${esc(name(o))}</button>`).join("");
 $("#quiz-status").textContent=`${T.score}: ${quizScore}/${quizTotal}`;
 document.querySelectorAll("#quiz-options button").forEach(b=>b.onclick=()=>{if(quizAnswered)return;quizAnswered=true;quizTotal++;const ok=b.dataset.id===d.id;if(ok)quizScore++;
  document.querySelectorAll("#quiz-options button").forEach(x=>{x.disabled=true;if(x.dataset.id===d.id)x.classList.add("correct")});
  if(!ok)b.classList.add("wrong");
  $("#quiz-status").textContent=`${ok?T.correct:T.wrong}. ${T.reveal} ${name(d)}, ${country(d)} (${d.year}). ${alt(d)} — ${T.score}: ${quizScore}/${quizTotal}`;
  next.disabled=false;next.removeAttribute("aria-disabled");
  track("gioco-quiz",{esito:ok?"corretto":"sbagliato",destinazione:d.id});});}
let duelPool=[],duelRound=0,duelWins={},duelBusy=false;
function renderRanking(){$("#duel-ranking").innerHTML=Object.entries(duelWins).sort((a,b)=>b[1]-a[1]).map(([id,n])=>{const d=D.destinations.find(x=>x.id===id);return d?`<li>${esc(name(d))}: ${n}</li>`:""}).join("");}
function startDuel(){duelPool=shuffle(D.destinations).slice(0,8);duelRound=0;duelWins={};duelBusy=false;$("#duel-result").textContent="";renderRanking();nextDuel();}
function nextDuel(){duelBusy=false;
 if(duelPool.length<2){const win=Object.entries(duelWins).sort((a,b)=>b[1]-a[1])[0];
  const d=win&&D.destinations.find(x=>x.id===win[0]);
  $("#duel-status").textContent=d?`${T.winner}: ${name(d)}`:"";
  $("#duel-result").textContent=d?`${T.winner}: ${name(d)}, ${country(d)}`:"";
  $("#duel-board").innerHTML="";renderRanking();track("gioco-voto-finale");return;}
 const[a,b]=duelPool;duelRound++;
 $("#duel-status").textContent=`${T.round} ${duelRound} — ${T.choose}`;
 $("#duel-board").innerHTML=[a,b].map(d=>`<button type="button" data-id="${esc(d.id)}" aria-pressed="false" aria-label="${esc(name(d))}"><img src="${esc(P+d.cover)}" alt="${esc(alt(d))}"><span>${esc(name(d))}, ${esc(country(d))}</span></button>`).join("");
 document.querySelectorAll("#duel-board button").forEach(btn=>btn.onclick=()=>{if(duelBusy)return;duelBusy=true;
  const win=D.destinations.find(d=>d.id===btn.dataset.id);if(!win)return;
  btn.classList.add("chosen");btn.setAttribute("aria-pressed","true");
  document.querySelectorAll("#duel-board button").forEach(x=>{x.disabled=true;if(x!==btn)x.classList.add("dim")});
  duelWins[win.id]=(duelWins[win.id]||0)+1;renderRanking();
  $("#duel-status").textContent=`${T.chosen}: ${name(win)}, ${country(win)}`;
  duelPool=duelPool.slice(2);if(duelPool.length)duelPool.push(win);else duelPool=[win];
  if(duelPool.length===1){const other=pick(D.destinations.filter(d=>d.id!==win.id));duelPool.push(other);}
  track("gioco-voto",{destinazione:win.id});
  setTimeout(nextDuel,700);});}
function buildRoute(){const mood=$("#route-mood").value,time=+$("#route-time").value,chapter=$("#route-chapter").value;
 let pool=D.destinations.filter(d=>(!chapter||((D.chapters||{})[chapter]||[]).includes(d.id))&&(!mood||d.palette===mood));
 if(pool.length<time)pool=D.destinations.filter(d=>!chapter||((D.chapters||{})[chapter]||[]).includes(d.id));
 const route=shuffle(pool).slice(0,time);
 $("#route-result").innerHTML=`<h3>${T.route}</h3><div class="route-list">`+route.map(d=>`<a href="${esc(d.id)}.html"><img src="${esc(P+d.cover)}" alt=""><div><strong>${esc(name(d))}</strong><br>${esc(country(d))} · ${d.year}<br><span class="g-muted">${esc(alt(d))}</span></div></a>`).join("")+"</div>";
 track("gioco-percorso",{atmosfera:mood||"tutte",capitolo:chapter||"tutti",tappe:time});}
let baDest=null;
function newBA(){baDest=pick(D.destinations);$("#ba-color").src=P+baDest.cover;$("#ba-gray").src=P+baDest.cover;
 $("#ba-color").alt=alt(baDest);$("#ba-gray").alt="";
 $("#ba-title").textContent=`${name(baDest)}, ${country(baDest)} (${baDest.year})`;setBA(50);}
function setBA(v){v=Math.max(0,Math.min(100,+v||0));$("#ba-gray").style.clipPath=`inset(0 ${100-v}% 0 0)`;
 $("#ba-range").value=v;const h=$("#ba-handle");if(h)h.style.left=v+"%";}
let puzzleDest=null,puzzleSize=3,puzzleOrder=[],puzzleMoves=0,puzzleSel=null;
function shuffledOrder(){let o;do{o=shuffle([...Array(puzzleSize*puzzleSize).keys()]);}while(o.every((v,j)=>v===j));return o;}
function newPuzzle(){puzzleDest=pick(D.destinations);puzzleSize=+$("#puzzle-size").value;puzzleMoves=0;puzzleSel=null;
 puzzleOrder=shuffledOrder();renderPuzzle();
 $("#puzzle-title").textContent=`${name(puzzleDest)}, ${country(puzzleDest)} (${puzzleSize*puzzleSize} ${EN?"pieces":"pezzi"})`;}
function shufflePuzzle(){if(!puzzleDest){newPuzzle();return;}puzzleMoves=0;puzzleSel=null;puzzleOrder=shuffledOrder();renderPuzzle();}
function renderPuzzle(){const box=$("#puzzle-board");if(!box||!puzzleDest)return;
 box.style.gridTemplateColumns=`repeat(${puzzleSize},minmax(0,1fr))`;
 box.innerHTML=puzzleOrder.map((tile,i)=>{const x=tile%puzzleSize,y=Math.floor(tile/puzzleSize);
  return `<button type="button" data-i="${i}" class="${puzzleSel===i?"selected":""}" aria-pressed="${puzzleSel===i}" aria-label="${T.tile} ${i+1}" style="background-image:url('${esc(P+puzzleDest.cover)}');background-size:${puzzleSize*100}% ${puzzleSize*100}%;background-position:${x/(puzzleSize-1)*100}% ${y/(puzzleSize-1)*100}%"></button>`}).join("");
 const solved=puzzleOrder.every((v,j)=>v===j);
 $("#puzzle-status").textContent=solved&&puzzleMoves?`${T.solved} — ${T.moves}: ${puzzleMoves}`:`${T.moves}: ${puzzleMoves}${puzzleSel!==null?" — "+T.selected:""}`;
 box.querySelectorAll("button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(puzzleSel===null){puzzleSel=i;renderPuzzle();return;}
  if(puzzleSel===i){puzzleSel=null;renderPuzzle();return;}
  [puzzleOrder[puzzleSel],puzzleOrder[i]]=[puzzleOrder[i],puzzleOrder[puzzleSel]];puzzleSel=null;puzzleMoves++;renderPuzzle();
  if(puzzleOrder.every((v,j)=>v===j))track("gioco-puzzle-completato",{pezzi:puzzleSize*puzzleSize});});}
function renderPoll(){const saved=store.get();
 $("#poll-options").innerHTML=D.poll.map(o=>`<div><button type="button" class="g-btn" data-poll="${esc(o.id)}" aria-pressed="${saved===o.id}">${esc(EN?o.en:o.it)}</button>${saved===o.id?`<div class="poll-bar"><i style="width:100%"></i></div>`:""}</div>`).join("");
 const st=$("#poll-status");if(st){const chosen=D.poll.find(o=>o.id===saved);
  st.textContent=chosen?`${T.voted}: ${EN?chosen.en:chosen.it}. ${T.local}`:`${T.pollPick}. ${T.local}`;}
 document.querySelectorAll("[data-poll]").forEach(b=>b.onclick=()=>{store.set(b.dataset.poll);renderPoll();track("gioco-sondaggio",{scelta:b.dataset.poll});});}
$("#quiz-next").onclick=()=>{if(quizAnswered)newQuiz();};
$("#duel-restart").onclick=startDuel;
$("#route-build").onclick=buildRoute;$("#ba-next").onclick=newBA;$("#ba-range").oninput=e=>setBA(+e.target.value);
$("#puzzle-new").onclick=newPuzzle;$("#puzzle-shuffle").onclick=shufflePuzzle;$("#puzzle-restart").onclick=newPuzzle;
$("#puzzle-size").onchange=newPuzzle;
newQuiz();startDuel();buildRoute();newBA();newPuzzle();renderPoll();
})();
