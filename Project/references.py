"""Generate a private reference list without embedding any files in the recap."""
from pathlib import Path
from urllib.parse import quote
import re
root=Path(__file__).resolve().parent
directory=root.parent/'Character References'
rows=['# Character references','','Ormus.png depicts Omuru. Other names follow the filenames.','']
for p in sorted(directory.rglob('*')):
    if p.suffix.lower() not in {'.png','.jpg','.jpeg','.heic','.webp','.avif','.gif'}:continue
    name=p.stem.removeprefix('ExU_-_').replace('_',' ')
    name={'ratchet':'Ratchet', 'Ormus':'Omuru'}.get(name,name)
    if re.fullmatch(r'(image|img|screenshot|untitled)([ 0-9()-]*)',name,re.I):
        name='Unassigned' if p.parent==directory else p.parent.name
    rows.append(f'- **{name}** · [{p.name}]({quote(str(Path("..")/p.relative_to(root.parent)))})')
(root/'References.md').write_text('\n'.join(rows)+'\n')
