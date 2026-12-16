(function(){
  var overlay=null,input=null,results=null,index=null,lastFocus=null;
  var EN=document.documentElement.lang==='en';
  var T=EN?{label:'Search places and photographs',ph:'Search Petra, brutalism, Lodi...',hint:'Search destinations, places and photo descriptions.',close:'Close search',loading:'Loading the archive...',none:'No results. Try a place or a theme.',unavailable:'Search index unavailable.',copied:'Link copied',copy:'Copy link',install:'Install app'}:{label:'Cerca luoghi e foto',ph:'Cerca Petra, brutalismo, Lodi...',hint:'Cerca tra destinazioni, luoghi e descrizioni delle foto.',close:'Chiudi ricerca',loading:'Carico l\u2019archivio...',none:'Nessun risultato. Prova con un luogo o un tema.',unavailable:'Indice non disponibile.',copied:'Link copiato',copy:'Copia link',install:'Installa app'};
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function build(){
    overlay=document.createElement('div');overlay.className='search-overlay';overlay.hidden=true;
    overlay.innerHTML='<div class="search-panel" role="dialog" aria-modal="true" aria-label="'+T.label+'"><div class="search-head"><input type="search" placeholder="'+T.ph+'" aria-label="'+T.label+'"><button class="search-close" type="button" aria-label="'+T.close+'">&times;</button></div><p class="search-hint">'+T.hint+'</p><ul class="search-results"></ul></div>';
    document.body.appendChild(overlay);
    input=overlay.querySelector('input');results=overlay.querySelector('.search-results');
    overlay.addEventListener('click',function(e){if(e.target===overlay)close();});
    overlay.querySelector('.search-close').addEventListener('click',close);
    input.addEventListener('input',render);
  }
  function open(){
    if(!overlay)build();
    lastFocus=document.activeElement;overlay.hidden=false;input.value='';render();input.focus();
    if(!index){fetch(EN?'search-index.json':'search-index.json').then(function(r){return r.json();}).then(function(d){index=d;render();}).catch(function(){results.innerHTML='<li class="search-hint">'+T.unavailable+'</li>';});}
  }
  function close(){if(overlay)overlay.hidden=true;if(lastFocus)lastFocus.focus();}
  function render(){
    if(!results)return;
    var q=norm(input.value).split(/\s+/).filter(Boolean);
    if(!index){results.innerHTML='<li class="search-hint">'+T.loading+'</li>';return;}
    var hits=index.filter(function(e){var t=norm(e.t+' '+e.meta+' '+e.txt);return q.every(function(w){return t.indexOf(w)>-1;});}).slice(0,12);
    if(!hits.length){results.innerHTML='<li class="search-hint">'+T.none+'</li>';return;}
    results.innerHTML=hits.map(function(e){
      return '<li><a href="'+e.u+'">'+(e.img?'<img src="'+e.img+'" alt="" loading="lazy">':'')+'<span><strong>'+e.t+'</strong><span>'+e.meta+'</span></span></a></li>';
    }).join('');
  }
  document.addEventListener('click',function(e){
    if(e.target.closest('.search-btn')){open();}
    var copy=e.target.closest('[data-copy-link]');
    if(copy){var url=copy.getAttribute('data-copy-link');
      if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){copy.textContent=T.copied;setTimeout(function(){copy.textContent=T.copy;},1800);});}
    }
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  // Behold: script statico in home; qui solo rete di sicurezza senza duplicati
  if(document.querySelector('behold-widget') &&
     !document.querySelector('script[src="https://w.behold.so/widget.js"]')){
    var s=document.createElement('script');s.src='https://w.behold.so/widget.js';s.type='module';
    document.head.appendChild(s);
  }

  // PWA v39: service worker (solo stesso dominio; esterni mai in cache)
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(function(){});
    });
  }
  var deferredPrompt=null,installBtn=null;
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferredPrompt=e;
    if(!installBtn){
      installBtn=document.createElement('button');
      installBtn.type='button';installBtn.className='install-btn';
      installBtn.textContent=T.install;
      installBtn.addEventListener('click',function(){
        if(!deferredPrompt)return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function(){deferredPrompt=null;installBtn.hidden=true;});
      });
      document.body.appendChild(installBtn);
    }
    installBtn.hidden=false;
  });
  window.addEventListener('appinstalled',function(){if(installBtn)installBtn.hidden=true;});
})();
