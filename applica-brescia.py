import re,shutil,json
from pathlib import Path
root=Path.cwd(); CAP={'IMG_3896.jpg': ["Torre dell'Orologio e portici in Piazza della Loggia a Brescia", 'Clock Tower and arcades in Piazza della Loggia, Brescia'], 'IMG_3899.jpg': ['Orologio astronomico in Piazza della Loggia a Brescia', 'Astronomical clock in Piazza della Loggia, Brescia'], 'IMG_3900.jpg': ['Statua della Bella Italia a Brescia', 'Statue of Bella Italia in Brescia'], 'IMG_3904.jpg': ['Manifesto storico in Piazza della Loggia a Brescia', 'Historic poster in Piazza della Loggia, Brescia'], 'IMG_3919.jpg': ['Palazzo della Loggia a Brescia', 'Palazzo della Loggia in Brescia'], 'IMG_3924.jpg': ['Scarpe appese a un ramo a Brescia', 'Shoes hanging from a branch in Brescia'], 'IMG_3925.jpg': ['Panorama di Brescia dal Castello', 'Panorama of Brescia from the Castle'], 'IMG_3929.jpg': ['Cabina elettrica colorata a Brescia', 'Colourful electricity substation in Brescia'], 'IMG_3934.jpg': ['Interno del Duomo Vecchio di Brescia', 'Interior of the Old Cathedral of Brescia'], 'IMG_3935.jpg': ['Banchi in legno nel Duomo Vecchio di Brescia', 'Wooden pews in the Old Cathedral of Brescia'], 'IMG_3936.jpg': ['Dipinto sacro nel Duomo di Brescia', 'Sacred painting in Brescia Cathedral'], 'IMG_3938.jpg': ['Cripta con crocifisso nel Duomo Vecchio di Brescia', 'Crypt with crucifix in the Old Cathedral of Brescia'], 'IMG_3941.jpg': ['Cupola affrescata dal basso a Brescia', 'Frescoed dome from below in Brescia'], 'IMG_3944.jpg': ['Cupola con occhio dipinto a Brescia', 'Dome with painted eye in Brescia'], 'IMG_3946.jpg': ['Statua nel Duomo di Brescia', 'Statue in Brescia Cathedral'], 'IMG_3951.jpg': ['Capitolium, tempio romano di Brescia, in bianco e nero', 'Capitolium, Roman temple of Brescia, in black and white'], 'IMG_3954.jpg': ['Colonne del Capitolium di Brescia', 'Columns of the Capitolium of Brescia'], 'IMG_3963.jpg': ['Ingresso del Cimitero Vantiniano di Brescia', 'Entrance to the Vantiniano Cemetery in Brescia'], 'IMG_3964.jpg': ['Tempio del Cimitero Vantiniano tra i cipressi', 'Temple of the Vantiniano Cemetery among cypresses'], 'IMG_3966.jpg': ['Lapidi al Cimitero Vantiniano di Brescia', 'Gravestones at the Vantiniano Cemetery in Brescia'], 'IMG_3967.jpg': ['Porta di una cappella al Cimitero Vantiniano', 'Door of a chapel at the Vantiniano Cemetery'], 'IMG_3978.jpg': ["Tramonto sul Lago d'Iseo", 'Sunset over Lake Iseo'], 'IMG_3981.jpg': ["Sole al tramonto sul Lago d'Iseo", 'Setting sun over Lake Iseo'], 'IMG_3985.jpg': ["Tramonto dorato sul Lago d'Iseo", 'Golden sunset over Lake Iseo'], 'IMG_3989.jpg': ["Ultima luce sul Lago d'Iseo", 'Last light over Lake Iseo']}
for rel,idx in [("brescia.html",0),("en/brescia.html",1)]:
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
  if dest.get("id")=="brescia": dest.setdefault("descrizioni_foto",{}).update({k:v[0] for k,v in CAP.items()}); dest.setdefault("descrizioni_foto_en",{}).update({k:v[1] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8")
print("brescia fatto")
