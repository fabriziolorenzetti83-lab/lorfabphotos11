import re,shutil,json
from pathlib import Path
root=Path.cwd()
CAP={
'IMG_4736.jpg':('Finestra aperta sulle colline dell’Oltrepò da Bozzola','Open window over the Oltrepò hills from Bozzola'),
'IMG_4745.jpg':('Dettaglio di un trattore Fiat 455 C Super a Bozzola','Detail of a Fiat 455 C Super tractor in Bozzola'),
'_LFB1338.jpg':('Casa in pietra di Bozzola di notte, in bianco e nero','Stone house in Bozzola at night, in black and white'),
'_LFB1346.jpg':('Calanchi di Rossone','Badlands of Rossone'),
'_LFB1347.jpg':('Campo dorato appena mietuto, si intravede Casa Stanga','Golden harvested field, Casa Stanga in the distance'),
'_LFB1351.jpg':('Stoppie dorate in primo piano a Bozzola','Golden stubble in the foreground in Bozzola'),
'_LFB1357.jpg':('Nuvole notturne illuminate sopra le colline di Bozzola','Illuminated night clouds over the Bozzola hills'),
'_LFB1443.jpg':('Verso Valverde, con Milano all’orizzonte','Towards Valverde, with Milan on the horizon'),
'_LFB1470.jpg':('Via Lattea sopra le colline di Bozzola','Milky Way over the Bozzola hills'),
'_LFB2429-HDR.jpg':('Tramonto sulle colline, si intravede Zavattarello','Sunset over the hills, Zavattarello in the distance'),
'_LFB2445-HDR.jpg':('Sole nascente sulle colline, si intravede Zavattarello','Rising sun over the hills, Zavattarello in the distance'),
'_LFB3232.jpg':('Strada tortuosa tra campi e boschi verso Bozzola','Winding road through fields and woods towards Bozzola'),
'_LFB3235.jpg':('Vecchi rimorchi tra l’erba sulle colline di Bozzola','Old trailers in the grass on the Bozzola hills'),
'_LFB3241.jpg':('Cartello per Bozzola davanti alle colline verdi','Sign for Bozzola in front of the green hills')}
for rel,idx in [('bozzola.html',0),('en/bozzola.html',1)]:
 p=root/rel
 if not p.exists(): continue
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
  if dest.get('id')=='bozzola': dest.setdefault('descrizioni_foto',{}).update({k:v[0] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
print('Bozzola fatto')
