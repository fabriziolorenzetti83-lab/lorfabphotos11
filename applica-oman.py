import re, shutil, json
from pathlib import Path
root=Path.cwd()
CAP={
'00001408.jpg':('Gatto accanto a un’auto con targa omanita a Salalah','Cat next to a car with an Omani plate in Salalah'),
'00001493.jpg':('Moschea del Sultano Qaboos a Salalah','Sultan Qaboos Mosque in Salalah'),
'00001511.jpg':('Via di Salalah con negozi e insegne','Street in Salalah with shops and signs'),
'00001541.jpg':('Fuoristrada sulla pista desertica, visto dall’auto','Off-road vehicle on the desert track, seen from the car'),
'00001544.jpg':('Dune dell’Empty Quarter','Dunes of the Empty Quarter'),
'00001554.jpg':('Creste di dune increspate nell’Empty Quarter','Rippled dune crests in the Empty Quarter'),
'00001558.jpg':('Sabbia increspata sulle dune dell’Empty Quarter al tramonto','Rippled sand on the Empty Quarter dunes at sunset'),
'00001559.jpg':('Dune dorate dell’Empty Quarter verso l’orizzonte','Golden dunes of the Empty Quarter towards the horizon'),
'00001582.jpg':('Tenda nell’Empty Quarter di notte','Tent in the Empty Quarter at night'),
'00001590.jpg':('Dromedario sulla pianura pietrosa','Dromedary on the stony plain')}
for rel,idx in [('oman.html',0),('en/oman.html',1)]:
    p=root/rel
    if not p.exists(): print('manca',p); continue
    shutil.copy(p,str(p)+'.bak-didascalie'); h=p.read_text(encoding='utf-8')
    for fn,caps in CAP.items():
        for fn in [fn,fn.replace("%20"," ").replace("%28","(").replace("%29",")")]:
            cap=caps[idx]
            h=re.sub(r'(<img[^>]+src="[^"]*'+re.escape(fn)+r'"[^>]*alt=")[^"]*(")',r'\g<1>'+cap+r'\g<2>',h)
            h=re.sub(r'(<img[^>]+alt=")[^"]*("[^>]*src="[^"]*'+re.escape(fn)+r'")',r'\g<1>'+cap+r'\g<2>',h)
    p.write_text(h,encoding='utf-8'); print('aggiornato',p)
# viaggi.json descrizioni_foto oman
vj=root/'viaggi.json'
if vj.exists():
    d=json.loads(vj.read_text(encoding='utf-8'))
    for dest in d:
        if dest.get('id')=='oman':
            dest.setdefault('descrizioni_foto',{}).update({k:v[0] for k,v in CAP.items()})
    vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8'); print('viaggi.json aggiornato')
print('Fatto. Ora commit e push.')
