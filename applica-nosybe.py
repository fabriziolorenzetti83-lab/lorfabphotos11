import re,shutil,json
from pathlib import Path
root=Path.cwd(); CAP={'IMG_0101.jpg': ['Lemure aggrappato a un tronco a Nosy Be', 'Lemur clinging to a trunk in Nosy Be'], 'IMG_0240.jpg': ['Spiaggia e isolotti a Nosy Be con bassa marea', 'Beach and islets in Nosy Be at low tide'], 'IMG_0301.jpg': ['Tramonto sulle isole da Mont Passot, Nosy Be', 'Sunset over the islands from Mont Passot, Nosy Be'], 'IMG_0307.jpg': ['Tramonto sul mare di Nosy Be', 'Sunset over the sea in Nosy Be'], 'IMG_0393.jpg': ['Lemure tra le foglie a Nosy Be', 'Lemur among the leaves in Nosy Be'], 'IMG_0404.jpg': ['Piccolo lemure notturno su un albero a Nosy Be', 'Small nocturnal lemur on a tree in Nosy Be'], 'IMG_0446.jpg': ['Sole al tramonto sul mare di Nosy Be', 'Setting sun over the sea in Nosy Be'], 'IMG_0458.jpg': ['Barca al tramonto sul mare di Nosy Be', 'Boat at sunset on the sea in Nosy Be'], 'IMG_0475.jpg': ['Nuvole dorate al tramonto a Nosy Be', 'Golden clouds at sunset in Nosy Be'], 'IMG_0535.jpg': ["Lingua di sabbia di Nosy Iranja dall'alto", 'Sandbar of Nosy Iranja from above'], 'IMG_0539.jpg': ['Nosy Iranja e la sua lingua di sabbia', 'Nosy Iranja and its sandbar'], 'IMG_0582.jpg': ['Camaleonte arancione tra le foglie a Nosy Be', 'Orange chameleon among leaves in Nosy Be'], 'IMG_0584.jpg': ['Camaleonte verde tra i rami a Nosy Be', 'Green chameleon among branches in Nosy Be'], 'IMG_0587.jpg': ['Case a cupola abbandonate a Hell-Ville, Nosy Be', 'Abandoned dome houses in Hell-Ville, Nosy Be'], 'IMG_0589.jpg': ['Spiaggia di Nosy Be con bassa marea', 'Nosy Be beach at low tide'], 'IMG_0679.jpg': ['Lemuri tra gli alberi a Nosy Be', 'Lemurs among the trees in Nosy Be'], 'IMG_0736.jpg': ['Lemure nero seduto su una roccia a Nosy Be', 'Black lemur sitting on a rock in Nosy Be'], 'IMG_0739.jpg': ['Lemure nero tra le foglie a Nosy Be', 'Black lemur among the leaves in Nosy Be'], 'IMG_0763.jpg': ['Reti da pesca stese sulla spiaggia a Nosy Be', 'Fishing nets spread on the beach in Nosy Be'], 'IMG_0813.jpg': ['Piroga sulla spiaggia a Nosy Be', 'Pirogue on the beach in Nosy Be'], 'IMG_0817.jpg': ['Grande conchiglia sulla sabbia di Nosy Be', 'Large shell on the sand in Nosy Be']}
for rel,idx in [("nosybe.html",0),("en/nosybe.html",1)]:
 p=root/rel
 if not p.exists(): continue
 shutil.copy(p,str(p)+".bak-didascalie"); h=p.read_text(encoding="utf-8")
 for fn,caps in CAP.items():
  for fn in [fn,fn.replace("%20"," ").replace("%28","(").replace("%29",")")]:
   h=re.sub(r"(<img[^>]+src=\"[^\"]*"+re.escape(fn)+r"\"[^>]*alt=\")[^\"]*(\")",r"\g<1>"+caps[idx]+r"\g<2>",h)
   h=re.sub(r"(<img[^>]+alt=\")[^\"]*(\"[^>]*src=\"[^\"]*"+re.escape(fn)+r"\")",r"\g<1>"+caps[idx]+r"\g<2>",h)
 p.write_text(h,encoding="utf-8"); print("aggiornato",p)
vj=root/"viaggi.json"
if vj.exists():
 d=json.loads(vj.read_text(encoding="utf-8"))
 for dest in d:
  if dest.get("id")=="nosybe": dest.setdefault("descrizioni_foto",{}).update({k:v[0] for k,v in CAP.items()}); dest.setdefault("descrizioni_foto_en",{}).update({k:v[1] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8")
print("nosybe fatto")
