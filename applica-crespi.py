import re,shutil,json
from pathlib import Path
root=Path.cwd(); CAP={'_LFB1947.jpg': ["Ponte ad arco sull'Adda a Crespi d'Adda", "Arch bridge over the Adda at Crespi d'Adda"], '_LFB1949.jpg': ["L'Adda tra gli alberi spogli a Crespi", 'The Adda among bare trees at Crespi'], '_LFB1952.jpg': ["Finestra neogotica su facciata a Crespi d'Adda", "Neo-Gothic window on a facade at Crespi d'Adda"], '_LFB1954-Modifica.jpg': ['Viale alberato verso il cimitero di Crespi d’Adda', "Tree-lined avenue towards the cemetery of Crespi d'Adda"], '_LFB1957.jpg': ['Rudere in pietra tra gli alberi a Crespi', 'Stone ruin among trees at Crespi'], '_LFB1958.jpg': ['Ciminiere della fabbrica di Crespi tra gli alberi', 'Factory chimneys of Crespi among trees'], '_LFB1960.jpg': ['Finestra in un muro di pietra a Crespi', 'Window in a stone wall at Crespi'], '_LFB1962.jpg': ["Fabbrica di Crespi d'Adda dal prato", "Crespi d'Adda factory from the lawn"], '_LFB1963.jpg': ["Facciata della fabbrica di Crespi d'Adda", "Facade of the Crespi d'Adda factory"], '_LFB1964.jpg': ['Ciminiera e centrale della fabbrica di Crespi', 'Chimney and power plant of the Crespi factory'], '_LFB1965.jpg': ['Struttura idrica circolare di Crespi, in bianco e nero', 'Circular water structure of Crespi, in black and white'], '_LFB1966.jpg': ['Ciminiera di Crespi in controluce', 'Crespi chimney against the light'], '_LFB1969-Pano.jpg': ["Panorama del villaggio operaio di Crespi d'Adda", "Panorama of the Crespi d'Adda workers' village"], '_LFB1972.jpg': ["Barche ormeggiate sull'Adda a Trezzo", 'Boats moored on the Adda at Trezzo'], '_LFB1973.jpg': ["Riflessi nell'Adda a Trezzo sull'Adda", "Reflections in the Adda at Trezzo sull'Adda"], '_LFB1977.jpg': ["Borgo e campanile di Trezzo sull'Adda", "Village and bell tower of Trezzo sull'Adda"], '_LFB1978.jpg': ["Uccello acquatico sull'Adda a Trezzo", 'Water bird on the Adda at Trezzo'], '_LFB1980.jpg': ["Anatre sull'Adda a Trezzo", 'Ducks on the Adda at Trezzo'], '_LFB1981.jpg': ["Tre anatre in fila sull'Adda a Trezzo", 'Three ducks in a row on the Adda at Trezzo']}
for rel,idx in [("crespi.html",0),("en/crespi.html",1)]:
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
  if dest.get("id")=="crespi": dest.setdefault("descrizioni_foto",{}).update({k:v[0] for k,v in CAP.items()}); dest.setdefault("descrizioni_foto_en",{}).update({k:v[1] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8")
print("crespi fatto")
