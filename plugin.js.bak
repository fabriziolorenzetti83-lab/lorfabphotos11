/* LORFAB-PLUGIN v105 */
(function(){
  var overlay=null,input=null,results=null,index=null,lastFocus=null;
  var EN=document.documentElement.lang==='en'||/^\/en(\/|$)/.test(location.pathname);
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
    if(!index){fetch(EN?((/\/en\//.test(location.pathname)?'':'en/')+'search-index.json'):'search-index.json').then(function(r){return r.json();}).then(function(d){index=d;render();}).catch(function(){results.innerHTML='<li class="search-hint">'+T.unavailable+'</li>';});}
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
      if(navigator.clipboard){var label=copy.querySelector('.share-text')||copy;navigator.clipboard.writeText(url).then(function(){label.textContent=T.copied;setTimeout(function(){label.textContent=T.copy;},1800);});}
    }
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  // Behold: script statico in home; qui solo rete di sicurezza senza duplicati
  if(document.querySelector('behold-widget') &&
     !document.querySelector('script[src="https://w.behold.so/widget.js"]')){
    var s=document.createElement('script');s.src='https://w.behold.so/widget.js';s.type='module';
    document.head.appendChild(s);
  }

  // PWA v40: service worker (solo stesso dominio; esterni mai in cache)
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

/* v41: eventi Umami (nessun dato personale), filtri, sorpresa */
(function(){
  function track(nome,dati){try{if(window.umami&&window.umami.track)window.umami.track(nome,dati||{});}catch(e){}}
  window.__lorfabTrack=track;
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');var b=e.target.closest('button');
    if(a&&/instagram\.com/.test(a.href))track('clic-instagram');
    if(a&&a.closest('.share-row'))track('condivisione',{canale:(a.className.match(/share-(\w+)/)||[])[1]||'link'});
    if(b&&b.hasAttribute('data-copy-link'))track('condivisione',{canale:'copia-link'});
    if(a&&a.closest('.lang-switch'))track('cambio-lingua',{verso:a.textContent.trim()});
    var dest=e.target.closest('[data-dest]');
    if(dest)track('destinazione-aperta',{destinazione:dest.getAttribute('data-dest')});
    if(a&&a.closest('.search-results'))track('ricerca-risultato');
    if(e.target.closest('.search-btn'))track('ricerca-aperta');
    var img=e.target.closest('.static-gallery figure img,.static-hero');
    if(img)track('foto-ingrandita',{pagina:location.pathname});
    if(b&&b.classList.contains('install-btn'))track('installa-pwa-clic');
    var sur=e.target.closest('[data-sorpresa]');
    if(sur){
      var cards=Array.prototype.slice.call(document.querySelectorAll('.archivio-card'));
      if(cards.length){var c=cards[Math.floor(Math.random()*cards.length)];
        track('destinazione-casuale',{destinazione:c.getAttribute('data-dest')});
        location.href=c.getAttribute('href');}
    }
  });
  /* v88: newsletter nativa IT/EN (matita dentro il pulsante, allineata);
     invio a Brevo, fallback iframe originale se l'invio fallisce */
  var nlFrame=document.querySelector('.newsletter-frame');
  if(nlFrame&&!nlFrame.querySelector('.newsletter-form')){
    var nlIframe=nlFrame.querySelector('iframe');
    var nlSrc=nlIframe?nlIframe.src:'';
    var nlEn=document.documentElement.lang==='en'||/^\/en(\/|$)/.test(location.pathname);
    var nlT=nlEn?{titolo:"Don't miss the next shots, stay connected!",sotto:"You'll get an email only when a new trip is uploaded. No spam.",ph:'Your email',consenso:'I agree to receive your emails and confirm I have read the <a href="privacy.html">privacy notice</a>.',bottone:'Subscribe',ok:'Check your email and confirm your subscription.',err:'Subscription failed: please try again with the form below.',invio:'Sending...'}
      :{titolo:'Per non perderti i prossimi scatti, resta collegato!',sotto:'Riceverai una email solo quando verrà caricato un nuovo viaggio. Niente spam.',ph:'La tua email',consenso:'Accetto di ricevere le tue email e confermo di aver letto l\'informativa sulla <a href="privacy.html">privacy</a>.',bottone:'Iscriviti',ok:'Controlla la tua email e conferma l\'iscrizione.',err:'Iscrizione non riuscita: riprova dal modulo qui sotto.',invio:'Invio...'};
    var nlForm=document.createElement('form');
    nlForm.className='newsletter-form';nlForm.method='post';
    nlForm.action=nlSrc.replace('/v2/serve/','/serve/');
    nlForm.innerHTML='<p class="newsletter-form-title">'+nlT.titolo+'</p>'
      +'<p class="newsletter-form-sub">'+nlT.sotto+'</p>'
      +'<label class="newsletter-form-label">Email<input type="email" name="EMAIL" required autocomplete="email" placeholder="'+nlT.ph+'"></label>'
      +'<label class="newsletter-form-consent"><input type="checkbox" name="OPT_IN" value="1" required><span>'+nlT.consenso+'</span></label>'
      +'<input type="hidden" name="locale" value="'+(nlEn?'en':'it')+'">'
      +'<input type="hidden" name="html_type" value="simple">'
      +'<input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">'
      +'<button type="submit" class="newsletter-submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="m15 5 4 4"/></svg><span>'+nlT.bottone+'</span></button>'
      +'<p class="newsletter-form-msg" role="status" aria-live="polite"></p>';
    if(nlIframe)nlIframe.remove();
    nlFrame.appendChild(nlForm);
    var nlVisto=false;
    nlForm.addEventListener('pointerenter',function(){if(!nlVisto){nlVisto=true;track('newsletter-interazione');}});
    nlForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      var btn=nlForm.querySelector('.newsletter-submit'),msg=nlForm.querySelector('.newsletter-form-msg');
      btn.disabled=true;btn.querySelector('span').textContent=nlT.invio;msg.textContent='';
      var dati=new URLSearchParams(new FormData(nlForm));
      fetch(nlForm.action+'?isAjax=1',{method:'POST',body:dati,headers:{'Content-Type':'application/x-www-form-urlencoded'}})
        .then(function(r){return r.text().then(function(t){var d=null;try{d=JSON.parse(t);}catch(e){}return{ok:r.ok,data:d};});})
        .then(function(res){
          if(res.ok&&(!res.data||res.data.success!==false)){
            msg.textContent=nlT.ok;track('newsletter-iscrizione');
            btn.querySelector('span').textContent=nlT.bottone;
          }else{throw new Error('brevo');}
        })
        .catch(function(){
          msg.textContent=nlT.err;btn.disabled=false;
          btn.querySelector('span').textContent=nlT.bottone;
          if(nlSrc&&!nlFrame.querySelector('iframe')){
            var f=document.createElement('iframe');
            f.title=nlEn?'Subscribe to the LorFab Photos newsletter':'Iscrizione alla newsletter LorFab Photos';
            f.src=nlSrc;f.width='560';f.height='460';f.setAttribute('scrolling','no');
            nlFrame.appendChild(f);
          }
        });
    });
  }
  var cercaTimer=null;
  document.addEventListener('input',function(e){
    if(e.target.matches('.search-panel input[type="search"]')){
      clearTimeout(cercaTimer);
      cercaTimer=setTimeout(function(){
        if(e.target.value.trim().length>=3)track('ricerca',{lunghezza:e.target.value.trim().length});
      },900);
    }
  });
  window.addEventListener('appinstalled',function(){track('installa-pwa-completata');});
  document.querySelectorAll('[data-archivio]').forEach(function(box){
    var cards=Array.prototype.slice.call(box.querySelectorAll('.archivio-card,[data-filtrabile]'));
    var vuoto=box.querySelector('.archivio-vuoto');
    function applica(){
      var cap=box.querySelector('[data-filtro="capitolo"]').value;
      var paese=box.querySelector('[data-filtro="paese"]').value;
      var anno=box.querySelector('[data-filtro="anno"]').value;
      var visibili=0;
      cards.forEach(function(c){
        var ok=(!cap||(c.getAttribute('data-capitoli')||'').split(' ').indexOf(cap)>-1)
          &&(!paese||c.getAttribute('data-paese')===paese)
          &&(!anno||c.getAttribute('data-anno')===anno);
        var li=c.closest('li')||c;li.hidden=!ok;if(ok)visibili++;
      });
      if(vuoto)vuoto.hidden=visibili>0;
      track('filtro-archivio',{capitolo:cap||'tutti',paese:paese||'tutti',anno:anno||'tutti',risultati:visibili});
    }
    box.querySelectorAll('select[data-filtro]').forEach(function(s){
      s.addEventListener('change',applica);});
  });
})();

/* Diari di viaggio «Segui le mie tracce» v76: anteprima sfogliabile + scarica, IT/EN */
(function(){
  var GUIDE=[['yerevan','Yerevan','am'],['sarajevo-srebrenica','Sarajevo e Srebrenica','ba'],['berlino','Berlino','de'],['giordania','Giordania','jo'],['atene','Atene','gr'],['corfu','Corfù','gr'],['naxos','Naxos','gr'],['paros','Paros','gr'],['rodi','Rodi','gr'],['bozzola','Bozzola','it'],['brescia','Brescia','it'],['crespi','Crespi d’Adda','it'],['lodi','Lodi','it'],['milano','Milano','it'],['pizzighettone','Pizzighettone','it'],['pristina','Pristina','xk'],['nosybe','Nosy Be','mg'],['oman','Oman','om'],['cracovia','Cracovia','pl'],['londra','Londra','gb'],['praga','Praga','cz'],['granada','Granada','es'],['lanzarote','Lanzarote','es'],['maiorca','Maiorca','es'],['malaga','Malaga','es'],['siviglia','Siviglia','es'],['istanbul','Istanbul','tr'],['uzbekistan','Uzbekistan','uz']];
  var GUIDE_EN={lodi:'Lodi',atene:'Athens',cracovia:'Krakow',giordania:'Jordan',istanbul:'Istanbul',praga:'Prague',pristina:'Pristina','sarajevo-srebrenica':'Sarajevo and Srebrenica',siviglia:'Seville',uzbekistan:'Uzbekistan',yerevan:'Yerevan',lanzarote:'Lanzarote',corfu:'Corfu',malaga:'Malaga',londra:'London',berlino:'Berlin',oman:'Oman',granada:'Granada',nosybe:'Nosy Be',brescia:'Brescia',crespi:'Crespi d’Adda',pizzighettone:'Pizzighettone',milano:'Milan',bozzola:'Bozzola',naxos:'Naxos',rodi:'Rhodes',paros:'Paros',maiorca:'Majorca'};
  var EN=document.documentElement.lang==='en'||/^\/en(\/|$)/.test(location.pathname);
  var path=location.pathname.replace(/\/+$/,'');
  var file=path.split('/').pop()||'index.html';
  var prefix=EN?'../':'';
  var T=EN?{preview:'Preview',download:'Download',close:'Close preview',open:'Open in new tab',
    title:'Travel diary',sub:'Only places I photographed: what you are looking at, the legend, and a verified unusual fact. Preview it here or download the PDF.',
    banner:'Free travel diary in English with my photographs, legends and unusual facts.',
    aria:'Free travel diaries'}
    :{preview:'Anteprima',download:'Scarica',close:'Chiudi anteprima',open:'Apri in nuova scheda',
    title:'Diario di viaggio',sub:'Solo luoghi che ho fotografato: cosa stai guardando, la leggenda distinta dai fatti, e un fatto insolito verificato. Sfoglialo qui o scarica il PDF.',
    banner:'Diario di viaggio gratuito con le mie foto, leggende e fatti insoliti.',
    aria:'Diari di viaggio gratuiti'};
  function pdf(id){return prefix+'guide/'+(EN?'travel-diary-':'diario-di-viaggio-')+id+'.pdf';}
  function name(g){return EN?(GUIDE_EN[g[0]]||g[1]):g[1];}
  function track(id,what){try{if(window.umami)umami.track(what,{destinazione:id,lingua:EN?'en':'it'});}catch(e){}}
  var EYE='<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var DL='<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M6 11l6 6 6-6"/><path d="M4 21h16"/></svg>';
  function actions(id){
    return '<span class="guida-actions">'+
      '<button type="button" class="guida-btn guida-btn-preview" data-diario-preview="'+id+'">'+EYE+T.preview+'</button>'+
      '<a class="guida-btn guida-btn-download" data-guida-pdf="'+id+'" href="'+pdf(id)+'" download>'+DL+T.download+'</a></span>';
  }
  /* Viewer anteprima: PDF sfogliabile in pagina, senza scaricare */
  var viewer=null,lastFocus=null;
  function buildViewer(){
    viewer=document.createElement('div');viewer.className='diario-viewer';viewer.hidden=true;
    viewer.innerHTML='<div class="diario-viewer-panel" role="dialog" aria-modal="true" aria-label="'+T.title+'">'+
      '<div class="diario-viewer-head"><strong class="diario-viewer-title"></strong>'+
      '<span class="diario-viewer-tools">'+
      '<a class="guida-btn guida-btn-download diario-viewer-dl" href="#" download>'+DL+T.download+'</a>'+
      '<a class="guida-btn diario-viewer-open" href="#" target="_blank" rel="noopener">'+T.open+'</a>'+
      '<button type="button" class="diario-viewer-close" aria-label="'+T.close+'">&times;</button></span></div>'+
      '<iframe class="diario-viewer-frame" title="'+T.title+'"></iframe></div>';
    document.body.appendChild(viewer);
    viewer.addEventListener('click',function(e){if(e.target===viewer)closeViewer();});
    viewer.querySelector('.diario-viewer-close').addEventListener('click',closeViewer);
  }
  function openViewer(id){
    var g=GUIDE.filter(function(x){return x[0]===id;})[0];if(!g)return;
    if(!viewer)buildViewer();
    lastFocus=document.activeElement;
    viewer.querySelector('.diario-viewer-title').textContent=T.title+' · '+name(g);
    var url=pdf(id);
    viewer.querySelector('.diario-viewer-frame').src=url+'#toolbar=0&navpanes=0&view=FitH';
    var dl=viewer.querySelector('.diario-viewer-dl');dl.href=url;dl.setAttribute('data-guida-pdf',id);
    viewer.querySelector('.diario-viewer-open').href=url;
    viewer.hidden=false;document.body.classList.add('diario-viewer-open');
    viewer.querySelector('.diario-viewer-close').focus();
    track(id,'anteprima-diario');
  }
  function closeViewer(){
    if(!viewer)return;viewer.hidden=true;
    viewer.querySelector('.diario-viewer-frame').src='about:blank';
    document.body.classList.remove('diario-viewer-open');
    if(lastFocus)lastFocus.focus();
  }
  document.addEventListener('click',function(e){
    var p=e.target.closest('[data-diario-preview]');
    if(p){openViewer(p.getAttribute('data-diario-preview'));return;}
    var a=e.target.closest('[data-guida-pdf]');if(a)track(a.getAttribute('data-guida-pdf'),'scarica-diario');
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&viewer&&!viewer.hidden)closeViewer();});
  /* v118: Diari rimossi dalla home (restano pagina Diari e banner
     sulle destinazioni). Su index nessuna sezione guide. */
  if(file==='index.html'||file===''||path===''||(EN&&(file==='en'||/\/en$/.test(path)))){
    var oldSec=document.getElementById('guide-pdf');if(oldSec)oldSec.remove();
    return;
    var news=document.getElementById('newsletter');
    var main=document.querySelector('main');
    if(main){
      var sec=document.createElement('section');
      sec.className='guide-pdf';sec.id='guide-pdf';
      sec.setAttribute('aria-label',T.aria);
      var cards=GUIDE.map(function(g){
        var flag=g[0]==='lodi'?'<img src="'+prefix+'assets/bandiera-lodi.svg" alt="" width="30" height="20" loading="lazy" style="border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.25);vertical-align:-4px;margin-right:9px">':g[2]?'<img src="'+prefix+'flags/'+g[2]+'.png" alt="" width="30" height="20" loading="lazy" style="border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.25);vertical-align:-4px;margin-right:9px">':'';
        return '<div class="guida-card"><span class="guida-card-nome">'+flag+name(g)+'</span>'+actions(g[0])+'</div>';
      }).join('');
      sec.innerHTML='<p class="guide-pdf-eyebrow">'+(EN?'Follow my traces':'Segui le mie tracce')+'</p>'+
        '<h2 class="guide-pdf-title">'+T.title+'</h2>'+
        '<p class="guide-pdf-sub">'+T.sub+'</p>'+
        '<div class="guide-pdf-grid">'+cards+'</div>';
      if(news&&news.parentNode===main)main.insertBefore(sec,news);else main.appendChild(sec);
    }
    return;
  }
  /* Pagina destinazione: banner anteprima + scarica dopo il titolo */
  var id=file.replace(/\.html$/,'');
  var found=GUIDE.filter(function(g){return g[0]===id;})[0];
  document.querySelectorAll('.guida-banner').forEach(function(x){x.remove();});
  if(found&&document.querySelector('.static-main')){
    var b=document.createElement('div');b.className='guida-banner';
    b.innerHTML='<div class="guida-banner-txt"><strong>'+T.title+' · '+name(found)+'</strong>'+
      '<span>'+T.banner+'</span></div>'+actions(id);
    var title=document.querySelector('.static-title');
    if(title&&title.parentNode)title.parentNode.insertBefore(b,title.nextSibling);
  }
})();

/* v72: icona SVG accanto a ogni bottone/punto menu + bandiere cliccabili */
(function(){
  var EN=document.documentElement.lang==='en'||/^\/en(\/|$)/.test(location.pathname);
  var P={
    pin:'<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.7 2.6 4 5.6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.6-4-9s1.3-6.4 4-9z"/>',
    home:'<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    download:'<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>',
    pencil:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="m15 5 4 4"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    camera:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"/>',
    shield:'<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    arrow:'<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
    play:'<path d="M7 4.5v15l13-7.5z"/>',
    pause:'<path d="M8 5v14"/><path d="M16 5v14"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="1"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>',
    check:'<path d="m4 12.5 5 5L20 6.5"/>',
    shuffle:'<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
    refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    puzzle:'<path d="M9 4a2 2 0 1 1 4 0h4v4a2 2 0 1 0 0 4v4h-4a2 2 0 1 0-4 0H5v-4a2 2 0 1 0 0-4V4z"/>',
    heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    route:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h1"/>',
    palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1" fill="currentColor" stroke="none"/><path d="M12 21c4 0 9-2.5 9-7"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    headphones:'<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    eye:'<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>',
    image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 19 5-5 3 3 3-3 3 3"/>',
    layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    sparkles:'<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    chevL:'<path d="m14 6-6 6 6 6"/>',
    chevR:'<path d="m10 6 6 6-6 6"/>',
    landmark:'<path d="M3 21h18"/><path d="M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9"/><path d="m2 12 10-7 10 7z"/>',
    flame:'<path d="M12 3s5 4.5 5 9.5A5 5 0 0 1 7 12.5C7 8 12 3 12 3z"/><path d="M12 21a3 3 0 0 1-3-3c0-2 3-4.5 3-4.5s3 2.5 3 4.5a3 3 0 0 1-3 3z"/>',
    building:'<rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
    contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
    grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    message:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
    flag:'<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    install:'<path d="M12 3v10"/><path d="m7 9 5 5 5-5"/><path d="M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    game:'<path d="M7 8h10a5 5 0 0 1 4.9 6.2l-.7 2.6a2.5 2.5 0 0 1-4.3 1.2L15 16H9l-1.9 2a2.5 2.5 0 0 1-4.3-1.2l-.7-2.6A5 5 0 0 1 7 8z"/><path d="M7.5 11v4M5.5 13h4"/><circle cx="16" cy="11.5" r=".7" fill="currentColor" stroke="none"/><circle cx="18.2" cy="13.7" r=".7" fill="currentColor" stroke="none"/>',
    waves:'<path d="M2 8c3-3 6-3 9 0s6 3 9 0"/><path d="M2 14c3-3 6-3 9 0s6 3 9 0"/><path d="M2 20c3-3 6-3 9 0s6 3 9 0"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-3.8 3.9-6 8-6s7.4 2.2 8 6"/>'
  };
  function svg(name,cls){
    return '<svg class="'+(cls||'ui-ico')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(P[name]||P.pin)+'</svg>';
  }
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();}
  function pick(el,text){
    var cls=' '+(el.className&&el.className.baseVal!==undefined?'':el.className||'')+' ';
    var href=el.getAttribute&&el.getAttribute('href')||'';
    var t=norm(text);
    if(el.closest('.flag-links'))return 'pin';
    if(cls.indexOf(' guida-card ') > -1||cls.indexOf(' guida-banner-btn ') > -1)return 'download';
    if(/instagram/.test(href)||/instagram|@lorfab/.test(t))return 'camera';
    if(/newsletter/.test(href)||t==='newsletter')return 'mail';
    if(/privacy/.test(href)||t==='privacy')return 'shield';
    if(/le mie puntine|my pins|vedi le puntine|see my pins|torna alle puntine|back to my pins/.test(t))return 'pin';if(/mondo\.html|globe|mappamondo/.test(href)||/mappamondo|^globe$|pin sul globo|pins on the globe|torna al globo|back to the globe/.test(t))return 'pin';
    if(/esperienza|experience/.test(href)||/immergiti|immerse|viaggio guidato|guided/.test(t))return 'waves';
    if(/giochi|games/.test(href)||/giochi|^games$|gioca|play again/.test(t))return 'game';
    if(/bio\.html/.test(href)||t==='bio')return 'user';
    if(/index\.html|^\.\/$|^\.\.\/$/.test(href)&&/home|parti|start/.test(t))return 'home';
    if(/iscriviti|subscribe/.test(t))return 'pencil';
    if(/scarica|download/.test(t))return 'download';
    if(/condividi|share/.test(t))return 'share';
    if(/copia link|copy link|link copiato|link copied/.test(t))return 'copy';
    if(/installa|install/.test(t))return 'install';
    if(/rotte|routes/.test(t))return 'route';
    if(/^(mondo|world|europa|europe|italia|italy|asia|africa)$/.test(t))return 'globe';
    if(/maps/.test(t))return 'map';
    if(/cartolina|postcard/.test(t))return 'image';
    if(/ascolta|listen|storie da ascoltare|stories/.test(t))return 'headphones';
    if(/dettaglio|detail|riconosci|recognise|recognize/.test(t))return 'eye';
    if(/sorprendimi|surprise/.test(t))return 'sparkles';
    if(/archivio|archive|timeline/.test(t))return 'clock';
    if(/colori|colour|color|atmosfera|palette|bianco e nero|black and white|contrasto/.test(t))return 'palette';
    if(/icone|icons/.test(t))return 'landmark';
    if(/memoria|memory/.test(t))return 'flame';
    if(/decadentismo|decadentism/.test(t))return 'building';
    if(/indovina|guess/.test(t))return 'pin';
    if(/preferita|favourite|favorite/.test(t))return 'heart';
    if(/percorso|route|itinerary/.test(t))return 'route';
    if(/puzzle/.test(t))return 'puzzle';
    if(/dove andresti|where would/.test(t))return 'compass';
    if(/prossimo|next|continua|continue|avanti/.test(t))return 'arrow';
    if(/precedente|previous|indietro|back/.test(t))return 'chevL';
    if(/fine|finish|chiudi|close/.test(t))return 'x';
    if(/mescola|shuffle/.test(t))return 'shuffle';
    if(/ricomincia|nuovo|new |again|restart/.test(t))return 'refresh';
    if(/crea|create/.test(t))return 'sparkles';
    if(/altra fotografia|another photograph|altra foto/.test(t))return 'image';
    if(/dimmelo|tell me|scrivimi|message me/.test(t))return 'message';
    if(/entra|enter|apri|open|vedi|see|guarda/.test(t))return 'arrow';
    if(/tutti|all/.test(t))return 'grid';
    if(el.closest('.palette,.colori,.exp-palette')||cls.indexOf('palette')>-1)return 'palette';
    if(el.closest('[data-poll]')||el.hasAttribute&&el.hasAttribute('data-poll'))return 'compass';
    if(el.closest('.quiz-options,#quiz-options')||cls.indexOf('g-option')>-1)return 'pin';
    return 'pin';
  }
  var SKIP='.toolbar-nav,.tb-menu,.lang-switch,.brand-logo,.share-row,.search-results,.cluster-list,.flag-name';
  function enhance(root){
    (root||document).querySelectorAll('a,button').forEach(function(el){
      if(el.dataset.uiIcon)return;
      if(el.closest(SKIP))return;
      if(el.querySelector('svg,img')){el.dataset.uiIcon='1';return;}
      var text=(el.textContent||'').replace(/\s+/g,' ').trim();
      var aria=el.getAttribute('aria-label')||'';
      if(!text&&!aria)return;
      // Pulsanti solo-simbolo: sostituisci il glifo con SVG
      if(/^[✕×‹›▶❚■→←✦\s]+$/.test(text)){
        var name=/[‹←]/.test(text)?'chevL':/[›→]/.test(text)?'chevR':/▶/.test(text)?'play':/❚/.test(text)?'pause':/■/.test(text)?'stop':'x';
        el.innerHTML=svg(name);el.dataset.uiIcon='1';return;
      }
      if(!text)return;
      // Togli glifi decorativi iniziali (✦ ▶ ■ →) sostituiti dall'icona
      var first=el.firstChild;
      if(first&&first.nodeType===3)first.nodeValue=first.nodeValue.replace(/^\s*[✦▶■→]+\s*/,'');
      el.insertAdjacentHTML('afterbegin',svg(pick(el,text)));
      el.classList.add('has-ui-icon');
      el.dataset.uiIcon='1';
    });
    // Etichette filtri: icona accanto al nome del filtro
    document.querySelectorAll('.filtri label').forEach(function(l){
      if(l.dataset.uiIcon)return;l.dataset.uiIcon='1';
      l.insertAdjacentHTML('afterbegin',svg('layers','ui-ico ui-ico-label'));
    });
  }
  function flagLinks(){
    document.querySelectorAll('.flag-card').forEach(function(card){
      var frame=card.querySelector('.flag-frame');
      var first=card.querySelector('.flag-links a');
      if(!frame||!first||frame.tagName==='A')return;
      var a=document.createElement('a');
      a.className=frame.className+' flag-link';
      a.href=first.getAttribute('href');
      var dest=first.getAttribute('data-dest');
      if(dest)a.setAttribute('data-dest',dest);
      var name=(card.querySelector('.flag-name')||{}).textContent||'';
      var city=(first.textContent||'').trim();
      a.setAttribute('aria-label',(EN?'Open ':'Apri ')+city+(name?' ('+name.trim()+')':''));
      a.title=city;
      frame.parentNode.replaceChild(a,frame);
      a.appendChild(frame.firstChild);
      a.dataset.uiIcon='1';
    });
  }
  function run(){flagLinks();enhance(document);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var timer=null;
  new MutationObserver(function(muts){
    var relevant=muts.some(function(m){return m.addedNodes&&m.addedNodes.length;});
    if(!relevant)return;
    clearTimeout(timer);timer=setTimeout(run,120);
  }).observe(document.body,{childList:true,subtree:true});
})();
