import json, re, shutil
from pathlib import Path
root=Path.cwd()
# trova cartella sito: contiene lodi.html
if not (root/'lodi.html').exists():
    for p in [root/'lorfabphotos', Path.home()/'lorfabphotos']:
        if (p/'lodi.html').exists(): root=p; break
CAP={
'IMG_3191.jpg':('Campanile di San Rocco tra gli alberi spogli','Bell tower of San Rocco among bare trees'),
'IMG_3303.jpg':("Murales sui piloni del ponte della tangenziale, vicino all'Adda",'Murals on the ring-road bridge pillars, near the Adda'),
'IMG_3318.jpg':("Pioppeto nella golena dell'Adda",'Poplar grove in the Adda floodplain'),
'IMG_3664.jpg':("Ciclabile per Boffalora d'Adda di notte",'Cycle path to Boffalora d\'Adda at night'),
'_DSC0561.jpg':('Facciata di San Francesco con le bifore a cielo aperto','Facade of San Francesco with its open-air twin windows'),
'_DSC0587.jpg':('Portici di Piazza della Vittoria','Arcades of Piazza della Vittoria'),
'_DSC0606.jpg':('Lampione in controluce al tramonto sulla ciclabile per Boffalora','Street lamp against the sunset on the Boffalora cycle path'),
'_LFB0700.jpg':('Interno di San Francesco','Interior of San Francesco'),
'_LFB0704.jpg':('Torrione del Castello Visconteo con la bandiera di Lodi','Torrione of the Visconti Castle with the flag of Lodi'),
'_LFB0804.jpg':('Parco del Pulignano al tramonto','Pulignano Park at sunset'),
'_LFB0817.jpg':("Ponte Napoleone Bonaparte sull'Adda",'Napoleone Bonaparte Bridge over the Adda'),
'_LFB0839.jpg':('Interno di San Francesco','Interior of San Francesco'),
'_LFB0840.jpg':('Interno di San Francesco','Interior of San Francesco'),
'_LFB0852.jpg':('Ferrovia al crepuscolo','Railway at dusk'),
'_LFB0869.jpg':("Skyline di Lodi dall'Adda al tramonto",'Lodi skyline from the Adda at sunset'),
'_LFB0901.jpg':("Ponte Napoleone Bonaparte sull'Adda",'Napoleone Bonaparte Bridge over the Adda'),
'_LFB0914.jpg':("Ponte in mattoni rossi sull'acqua",'Red-brick bridge over the water'),
'_LFB0920.jpg':("Sentiero nei pressi dell'ospedale",'Path near the hospital'),
'_LFB0929.jpg':('Campanile di San Rocco al tramonto','Bell tower of San Rocco at sunset'),
'_LFB0952.jpg':("Quattro barche ormeggiate sull'Adda",'Four boats moored on the Adda'),
'_LFB1693.jpg':('Parco del Pulignano al tramonto','Pulignano Park at sunset'),
'_LFB1935.jpg':("Ponte Napoleone Bonaparte di notte, riflessi sull'Adda",'Napoleone Bonaparte Bridge at night, reflections on the Adda'),
'_LFB1982.jpg':('Parco del Pulignano al tramonto','Pulignano Park at sunset')}
def patch_html(path,idx):
    if not path.exists(): print('manca',path); return
    shutil.copy(path,str(path)+'.bak-didascalie')
    h=path.read_text(encoding='utf-8')
    for fn,caps in CAP.items():
        for fn in [fn,fn.replace("%20"," ").replace("%28","(").replace("%29",")")]:
            cap=caps[idx].replace('"','&quot;')
            h=re.sub(r'(<img[^>]+src="[^"]*'+re.escape(fn)+r'"[^>]*alt=")[^"]*(")',r'\g<1>'+cap+r'\g<2>',h)
            h=re.sub(r'(<img[^>]+alt=")[^"]*("[^>]*src="[^"]*'+re.escape(fn)+r'")',r'\g<1>'+cap+r'\g<2>',h)
    path.write_text(h,encoding='utf-8'); print('aggiornato',path)
patch_html(root/'lodi.html',0); patch_html(root/'en'/'lodi.html',1)
# descrizioni-foto.json
p=root/'descrizioni-foto.json'
if p.exists():
    d=json.loads(p.read_text(encoding='utf-8')); d.setdefault('lodi',{}).update({k:v[0] for k,v in CAP.items()})
    p.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
# lightbox: didascalia + exif, hover anteprima
lb=root/'lightbox.js'
if lb.exists():
    s=lb.read_text(encoding='utf-8')
    s=s.replace("""  function captionFor(i) {
    var fig = imgs[i].closest('figure');
    var cap = fig ? fig.querySelector('figcaption') : null;
    if (cap && cap.textContent.trim()) return cap.textContent.trim();
    return imgs[i].alt || '';
  }""","""  function captionFor(i) {
    var fig = imgs[i].closest('figure');
    var cap = fig ? fig.querySelector('figcaption') : null;
    var exif = cap ? cap.textContent.trim() : '';
    var alt = imgs[i].alt || '';
    if (alt && exif && alt !== exif) return alt + ' — ' + exif;
    return alt || exif;
  }""")
    if 'plb-hover-caption' not in s:
        s=s.replace("  imgs.forEach(function (im, i) {","""  imgs.forEach(function (im) {
    var fig = im.closest('figure');
    if (fig && im.alt && !fig.querySelector('.plb-hover-caption')) {
      fig.classList.add('plb-has-hover');
      var hc = document.createElement('span');
      hc.className = 'plb-hover-caption';
      hc.textContent = im.alt;
      fig.appendChild(hc);
    }
  });
  imgs.forEach(function (im, i) {""")
    lb.write_text(s,encoding='utf-8'); print('lightbox aggiornato')
css=root/'plugin.css'
if css.exists():
    s=css.read_text(encoding='utf-8')
    if 'plb-hover-caption' not in s:
        s+="""
/* Anteprima didascalia al passaggio del mouse */
.static-gallery figure.plb-has-hover{position:relative;overflow:hidden}
.plb-hover-caption{position:absolute;left:0;right:0;bottom:0;padding:26px 14px 10px;color:#fff;font-weight:600;font-size:15px;line-height:1.35;background:linear-gradient(transparent,rgba(0,0,0,.78));opacity:0;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease;pointer-events:none}
.static-gallery figure.plb-has-hover:hover .plb-hover-caption,.static-gallery figure.plb-has-hover:focus-within .plb-hover-caption{opacity:1;transform:none}
.plb-zoomable{cursor:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2732%27%20height%3D%2732%27%20viewBox%3D%270%200%2032%2032%27%3E%3Ccircle%20cx%3D%2713%27%20cy%3D%2713%27%20r%3D%278%27%20fill%3D%27rgba%280%2C0%2C0%2C.25%29%27%20stroke%3D%27white%27%20stroke-width%3D%272.5%27/%3E%3Cline%20x1%3D%2719%27%20y1%3D%2719%27%20x2%3D%2727%27%20y2%3D%2727%27%20stroke%3D%27white%27%20stroke-width%3D%273.5%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E") 13 13,zoom-in}
"""
        css.write_text(s,encoding='utf-8'); print('css aggiornato')
    s=css.read_text(encoding='utf-8')
    if 'cursor:url' not in s:
        css.write_text(s+'\n.plb-zoomable{cursor:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2732%27%20height%3D%2732%27%20viewBox%3D%270%200%2032%2032%27%3E%3Ccircle%20cx%3D%2713%27%20cy%3D%2713%27%20r%3D%278%27%20fill%3D%27rgba%280%2C0%2C0%2C.25%29%27%20stroke%3D%27white%27%20stroke-width%3D%272.5%27/%3E%3Cline%20x1%3D%2719%27%20y1%3D%2719%27%20x2%3D%2727%27%20y2%3D%2727%27%20stroke%3D%27white%27%20stroke-width%3D%273.5%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E") 13 13,zoom-in}\n',encoding='utf-8'); print('cursore lente aggiunto')
print('Fatto. Ora commit e push.')
