import re,shutil,json
from pathlib import Path
root=Path.cwd(); CAP={'IMG_4001.jpg': ['Cabina telefonica e cassetta postale rosse a Londra', 'Red phone box and post box in London'], 'IMG_4006.jpg': ['Tower Bridge e HMS Belfast sul Tamigi', 'Tower Bridge and HMS Belfast on the Thames'], 'IMG_4027.jpg': ['Statua della Britannia a Londra', 'Statue of Britannia in London'], 'IMG_4036.jpg': ['Insegna di Carnaby Street a Londra', 'Carnaby Street sign in London'], 'IMG_4057.jpg': ['London Eye e Westminster sul Tamigi', 'London Eye and Westminster on the Thames'], 'IMG_4060.jpg': ['Finestra murata con piccioni a Londra, in bianco e nero', 'Bricked-up window with pigeons in London, in black and white'], 'IMG_4063.jpg': ['Westminster e Big Ben dal Tamigi', 'Westminster and Big Ben from the Thames'], 'IMG_4064.jpg': ['London Eye sul Tamigi', 'London Eye on the Thames'], 'IMG_4065.jpg': ['Elizabeth Tower, il Big Ben, in bianco e nero', 'Elizabeth Tower, Big Ben, in black and white'], 'IMG_4110.jpg': ['Fontane a raso in una piazza di Londra', 'Ground-level fountains in a London square'], 'IMG_4116.jpg': ['Case colorate e murales a Camden, Londra', 'Colourful houses and murals in Camden, London'], 'IMG_4122.jpg': ['Attraversamento arcobaleno a Camden, Londra', 'Rainbow crossing in Camden, London'], 'IMG_4136.jpg': ['Skyline di Londra con la BT Tower', 'London skyline with the BT Tower'], 'IMG_4146.jpg': ['Scale mobili della metropolitana di Londra, in bianco e nero', 'London Underground escalators, in black and white'], 'IMG_4151.jpg': ['The Shard e un aereo nel cielo di Londra', 'The Shard and a plane in the London sky'], 'IMG_4152.jpg': ["St Paul's oltre il Millennium Bridge", "St Paul's beyond the Millennium Bridge"], 'IMG_4171.jpg': ["St Paul's illuminata di notte", "St Paul's illuminated at night"], 'IMG_4175-Migliorato-NR.jpg': ['Via di Londra di notte, in bianco e nero', 'London street at night, in black and white'], 'IMG_4185-Migliorato-NR.jpg': ['Tower Bridge illuminato di notte sul Tamigi', 'Tower Bridge illuminated at night on the Thames']}
for rel,idx in [("londra.html",0),("en/londra.html",1)]:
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
  if dest.get("id")=="londra": dest.setdefault("descrizioni_foto",{}).update({k:v[0] for k,v in CAP.items()}); dest.setdefault("descrizioni_foto_en",{}).update({k:v[1] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8")
print("londra fatto")
