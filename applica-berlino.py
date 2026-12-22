import re,shutil,json
from pathlib import Path
root=Path.cwd(); CAP={'IMG_4281.jpg': ['Facciata del Duomo di Berlino', 'Facade of Berlin Cathedral'], 'IMG_4285.jpg': ['Mosaico del Duomo di Berlino', 'Mosaic of Berlin Cathedral'], 'IMG_4296.jpg': ['Fernsehturm, la torre della televisione di Berlino', 'Fernsehturm, Berlin television tower'], 'IMG_4299.jpg': ['Orologio mondiale di Alexanderplatz con la Fernsehturm', 'World clock at Alexanderplatz with the Fernsehturm'], 'IMG_4301.jpg': ['Palazzo con scritta Stop Wars a Berlino', 'Building with Stop Wars sign in Berlin'], 'IMG_4304.jpg': ['Street art con gorilla a Berlino', 'Street art with gorilla in Berlin'], 'IMG_4319.jpg': ['Murale East Side Gallery a Berlino', 'East Side Gallery mural in Berlin'], 'IMG_4323.jpg': ['Murale East Side Gallery a Berlino', 'East Side Gallery mural in Berlin'], 'IMG_4327.jpg': ['Il bacio tra Honecker e Breznev, East Side Gallery', 'The kiss between Honecker and Brezhnev, East Side Gallery'], 'IMG_4328.jpg': ['Murale East Side Gallery a Berlino', 'East Side Gallery mural in Berlin'], 'IMG_4340.jpg': ['Murale Nothing is permanent, East Side Gallery', 'Nothing is permanent mural, East Side Gallery'], 'IMG_4358.jpg': ['Cupola della Cattedrale francese sul Gendarmenmarkt', 'Dome of the French Cathedral on Gendarmenmarkt'], 'IMG_4363.jpg': ['Garitta del Checkpoint Charlie a Berlino', 'Checkpoint Charlie guard house in Berlin'], 'IMG_4365.jpg': ['Cartello US Army Checkpoint Charlie', 'US Army Checkpoint Charlie sign'], 'IMG_4380.jpg': ["Memoriale dell'Olocausto a Berlino", 'Holocaust Memorial in Berlin'], 'IMG_4381.jpg': ["Cielo tra le stele del Memoriale dell'Olocausto", 'Sky among the stelae of the Holocaust Memorial'], 'IMG_4383.jpg': ["Stele del Memoriale dell'Olocausto a Berlino", 'Stelae of the Holocaust Memorial in Berlin'], 'IMG_4390.jpg': ['Potsdamer Platz di sera a Berlino', 'Potsdamer Platz in the evening in Berlin'], 'IMG_4408.jpg': ['Chiesa della Memoria Kaiser Wilhelm a Berlino', 'Kaiser Wilhelm Memorial Church in Berlin'], 'IMG_4428.jpg': ['Reichstag, sede del Parlamento tedesco a Berlino', 'Reichstag, seat of the German Parliament in Berlin'], 'IMG_4435.jpg': ["Pista dell'ex aeroporto di Tempelhof a Berlino", 'Runway of the former Tempelhof airport in Berlin'], 'IMG_4436.jpg': ["Terminal dell'ex aeroporto di Tempelhof", 'Terminal of the former Tempelhof airport'], 'IMG_4438.jpg': ['Pista di Tempelhof a Berlino', 'Tempelhof runway in Berlin'], 'IMG_4447.jpg': ['Fernsehturm e Duomo di Berlino al tramonto', 'Fernsehturm and Berlin Cathedral at sunset'], 'IMG_4451.jpg': ['Porta di Brandeburgo a Berlino', 'Brandenburg Gate in Berlin'], 'IMG_4455.jpg': ["Memoriale dell'Olocausto in bianco e nero", 'Holocaust Memorial in black and white']}
for rel,idx in [("berlino.html",0),("en/berlino.html",1)]:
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
  if dest.get("id")=="berlino": dest.setdefault("descrizioni_foto",{}).update({k:v[0] for k,v in CAP.items()}); dest.setdefault("descrizioni_foto_en",{}).update({k:v[1] for k,v in CAP.items()})
 vj.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8")
print("berlino fatto")
