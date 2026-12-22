import re, shutil, json
from pathlib import Path
root=Path.cwd()
CAP={
'IMG_1000.jpg':('Tre archi dell’Alhambra aperti sui giardini','Three arches of the Alhambra opening onto the gardens'),
'IMG_1387.jpg':('Via di Granada con luminarie natalizie','Street in Granada with Christmas lights'),
'IMG_1477.jpg':('Alhambra sulla collina tra i cipressi','The Alhambra on the hill among cypress trees'),
'IMG_1479.jpg':('Panorama di Granada dall’Alhambra','View over Granada from the Alhambra'),
'IMG_1481.jpg':('Alhambra con la Sierra Nevada sullo sfondo','The Alhambra with the Sierra Nevada in the background'),
'IMG_1507.jpg':('Battente bronzeo del Palazzo di Carlo V all’Alhambra','Bronze door knocker of the Palace of Charles V at the Alhambra'),
'IMG_1512.jpg':('Cortile circolare del Palazzo di Carlo V all’Alhambra','Circular courtyard of the Palace of Charles V at the Alhambra'),
'IMG_1545.jpg':('Cielo incorniciato dai tetti dell’Alhambra','Sky framed by the roofs of the Alhambra'),
'IMG_1574.jpg':('Dettaglio di stucchi nasridi all’Alhambra','Detail of Nasrid stucco work at the Alhambra'),
'IMG_1608.jpg':('Mura e torri dell’Alhambra','Walls and towers of the Alhambra'),
'IMG_1629.jpg':('Arco dell’Alhambra aperto sulla città','Arch of the Alhambra opening onto the city'),
'IMG_1636.jpg':('Case bianche dell’Albaicín a Granada','White houses of the Albaicín in Granada')}
for rel,idx in [('granada.html',0),('en/granada.html',1)]:
    p=root/rel
    if not p.exists(): print('manca',p); continue
    shutil.copy(p,str(p)+'.bak-didascalie'); h=p.read_text(encoding='utf-8')
    for fn,caps in CAP.items():
        for fn in [fn,fn.replace("%20"," ").replace("%28","(").replace("%29",")")]:
            h=re.sub(r'(<img[^>]+src="[^"]*'+re.escape(fn)+r'"[^>]*alt=")[^"]*(")',r'\g<1>'+caps[idx]+r'\g<2>',h)
            h=re.sub(r'(<img[^>]+alt=")[^"]*("[^>]*src="[^"]*'+re.escape(fn)+r'")',r'\g<1>'+caps[idx]+r'\g<2>',h)
    p.write_text(h,encoding='utf-8'); print('aggiornato',p)
vj=root/'viaggi.json'
if vj.exists():
    d=json.loads(vj.read_text(encoding='utf-8'))
    for dest in d:
        if dest.get('id')=='granada': dest.setdefault('descrizioni_foto',{}).update({k:v[0] for k,v in CAP.items()})
    vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
print('Fatto. Ora commit e push.')
