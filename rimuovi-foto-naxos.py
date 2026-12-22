from pathlib import Path
import shutil
root=Path.cwd(); dest=root/'_foto-rimosse'; dest.mkdir(exist_ok=True)
for fn in ['_LFB1220.jpg','_LFB1221.jpg']:
 p=root/'viaggi'/'naxos'/fn
 if p.exists(): shutil.move(str(p),str(dest/fn)); print('rimossa',fn)
 else: print('non trovata',fn)
