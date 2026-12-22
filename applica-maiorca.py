import re,shutil,json
from pathlib import Path
root=Path.cwd(); CAP={'_LFB1507.jpg': ['Mura e albero a Palma di Maiorca', 'Walls and tree in Palma de Mallorca'], '_LFB1510.jpg': ['Faro sulla costa di Maiorca al tramonto', 'Lighthouse on the Mallorca coast at sunset'], '_LFB1514.jpg': ['Arco e lampione a Palma, in bianco e nero', 'Arch and street lamp in Palma, in black and white'], '_LFB1516-Pano.jpg': ['Porto di Palma di Maiorca al crepuscolo', 'Port of Palma de Mallorca at dusk'], '_LFB1519.jpg': ['Portale gotico della cattedrale di Palma', 'Gothic portal of Palma Cathedral'], '_LFB1521%20-%20Copia.jpg': ['Statua e bandiera spagnola a Maiorca', 'Statue and Spanish flag in Mallorca'], '_LFB1521.jpg': ['Statua e bandiera spagnola a Maiorca', 'Statue and Spanish flag in Mallorca'], '_LFB1522.jpg': ['Archi rampanti della cattedrale di Palma dal basso', 'Flying buttresses of Palma Cathedral from below'], '_LFB1523.jpg': ['Faro bianco a Maiorca', 'White lighthouse in Mallorca'], '_LFB1525.jpg': ['Costa rocciosa e mare a Maiorca', 'Rocky coast and sea in Mallorca'], '_LFB1531-Pano.jpg': ["Panorama dell'interno di Maiorca verso il mare", 'Panorama of inland Mallorca towards the sea'], '_LFB1534.jpg': ['Monumento sul Puig de Sant Salvador, Maiorca', 'Monument on Puig de Sant Salvador, Mallorca'], '_LFB1535-Pano.jpg': ["Colline verdi dell'interno di Maiorca", 'Green hills of inland Mallorca'], '_LFB1540.jpg': ['Croce sulla collina tra gli alberi a Maiorca', 'Cross on the hill among trees in Mallorca'], '_LFB1541.jpg': ['Croce sul Puig de Sant Salvador e pianura di Maiorca', 'Cross on Puig de Sant Salvador and Mallorca plain'], '_LFB1542.jpg': ['Arco con croce e panorama dal Sant Salvador', 'Arch with cross and panorama from Sant Salvador'], '_LFB1543.jpg': ['Arco con croce sul Sant Salvador, Maiorca', 'Arch with cross on Sant Salvador, Mallorca'], '_LFB1544.jpg': ['Collina con croce e pianura di Maiorca', 'Hill with cross and Mallorca plain'], '_LFB1546.jpg': ['Monumento del Sant Salvador sopra la costa di Maiorca', 'Sant Salvador monument above the Mallorca coast'], '_LFB1555.jpg': ['Cortile con colonne a Palma di Maiorca', 'Courtyard with columns in Palma de Mallorca'], '_LFB1561.jpg': ['Cattedrale di Palma in bianco e nero', 'Palma Cathedral in black and white'], '_LFB1566.jpg': ['Facciata della cattedrale di Palma', 'Facade of Palma Cathedral'], '_LFB1567.jpg': ['Portale scolpito della cattedrale di Palma', 'Carved portal of Palma Cathedral'], '_LFB1578-Pano.jpg': ['Cattedrale di Palma dalle mura sul mare', 'Palma Cathedral from the sea walls']}
for rel,idx in [("maiorca.html",0),("en/maiorca.html",1)]:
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
  if dest.get("id")=="maiorca": dest.setdefault("descrizioni_foto",{}).update({k:v[0] for k,v in CAP.items()}); dest.setdefault("descrizioni_foto_en",{}).update({k:v[1] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8")
print("maiorca fatto")
