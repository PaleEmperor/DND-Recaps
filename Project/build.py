"""Compile one offline chronicle. Reads approved sessions only."""
import base64, json, re, mimetypes
from pathlib import Path
src=Path(__file__).resolve().parent
root=src.parent
languages=['en','de','fi']
def data(path):
    return 'data:'+mimetypes.guess_type(path.name)[0]+';base64,'+base64.b64encode(path.read_bytes()).decode()

def parse(path):
    text=path.read_text(encoding='utf-8-sig').strip()
    parts=re.split(r'^## +',text,flags=re.M)
    if not parts[0].startswith('# ') or len(parts)<2:
        raise ValueError(f'{path.name} needs a # chapter title and ## scene headings')
    pages=[]
    for part in parts[1:]:
        heading,_,body=part.strip().partition('\n')
        m=re.fullmatch(r'\[([^\]]+)\]\s+(.+)',heading.strip())
        if not m or not body.strip():
            raise ValueError(f'{path.name}: expected ## [art] Title followed by text, found {heading}')
        pages.append([m[1],m[2],body.strip()])
    return [parts[0].strip()[2:],pages]

def collect():
    sessions={}
    for path in sorted((root/'Sessions').glob('*.md')):
        m=re.fullmatch(r'(\d+)(?:[ -]+[^.]*)?(?:\.(en|de|fi))?',path.stem)
        if not m: raise ValueError(f'Use a numbered session file, for example 001.md. Found {path.name}')
        n,lang=int(m[1]),m[2] or 'en'
        variants=sessions.setdefault(n,{})
        if lang in variants: raise ValueError(f'Duplicate session {n}, {lang}')
        variants[lang]=parse(path)
    if not sessions:
        sample=json.loads((src/'preview.json').read_text())
        return {lang:[[*sample[lang],[[page[0],*page[i+1]] for page in sample['pages']]]] for i,lang in enumerate(languages)}
    shared=[lang for lang in languages if all(lang in variants for variants in sessions.values())]
    if not shared: raise ValueError('Provide at least one common language across all sessions')
    return {lang:[[title,'',pages] for _,variants in sorted(sessions.items()) for title,pages in [variants[lang]]] for lang in shared}

def build():
    chapters=collect()
    portraits={}
    for volumes in chapters.values():
        for _,_,pages in volumes:
            for art,*_ in pages:
                if art.startswith('portrait:'):
                    name=art[9:]
                    if not name or Path(name).name!=name or ':' in name: raise ValueError('Invalid portrait name')
                    candidates=[p for p in (src/'Portraits').iterdir() if p.stem.casefold()==name.casefold() and p.suffix.lower() in ('.png','.jpg','.jpeg','.webp') and not p.is_symlink()]
                    if len(candidates)!=1: raise ValueError(f'Expected one approved portrait of {name} in Project/Portraits')
                    portraits[name]=data(candidates[0])
                elif not re.fullmatch(r'mantle|frost|lock|bath|easel|chaperone|keys|banquet|broth|descent|vintage|mirage|snoring|sight|bones|hoard|current|talons|alarm|embersFight|pursuitVault|standoff|inferno|downstroke|lastEmbers|stillField|runeAnchor|morra|runeRisk|runeShot|recede|trophy|wayOut|twoFronts|vespers|quay|road|tavern|lodgingManor|infiltration|job|gate|windowWay|corridor|swoop|chamber|search|plan|pressWall|breakWall|gap|coffer|departure|drinks|lodging|threshold|memory|touch|commission|supper|trial|opposite|after|rest|prayer|daybreak|fair|cloth|ask|puzzle|arms|excuse|cards|contest|advice|victory|raid|hoist|rescue|visitor|mansion|castle|contract|belfry|dungeon|bell|codex|varkesh|roll:(?:[1-9]|1\d|20)',art):
                    raise ValueError('Unknown scene '+art)
    payload=json.dumps(dict(chapters=chapters,portraits=portraits),ensure_ascii=False).replace('<','\\u003c')
    scripts='\n'.join((src/f).read_text() for f in ['art.js','nicodranas.js','temple.js','manor.js','journey.js','atelier.js','cellar.js','soundtrack.js','player.js'])
    scripts=scripts.replace('MOBILE_CODE',(src/'mobile.js').read_text())
    html=(src/'template.html').read_text().replace('MOBILE_CSS',(src/'style.css').read_text()).replace('PAPER_CODE',scripts)
    music={p.stem:p for p in (src/'Suite').glob('*.mp3')}
    music.update(ricochet=src/'ricochet.wav',strike=src/'strike.wav',piano=src/'piano.wav',caw=src/'caw.wav',breath=src/'breath.wav',turn=src/'paper.wav',chime=src/'spark.wav',bop=src/'bop.wav',bell=src/'bell.mp3',hinge=src/'hinge.mp3')
    html=html.replace('AUDIO_DATA',json.dumps({key:data(path).split(',')[1] for key,path in music.items()}))
    for font in (src/'Fonts').glob('*.woff2'):
        html=html.replace(font.name,data(font))
    for license in (src/'Fonts').glob('*.txt'):
        html=html.replace('</body>','<!-- '+license.read_text().replace('--','–')+' -->\n</body>')
    html=html.replace('fibre.png',data(src/'fibre.png'))
    html=html.replace('</body>', '<!-- FluidR3 GM instruments\n'+(src/'Music/FluidR3.txt').read_text()+'-->\n</body>')
    html=html.replace('BOOK_DATA',payload)
    dest=root/('START HERE.html' if (root/'START HERE.html').exists() else 'index.html')
    tmp=dest.with_suffix('.tmp')
    tmp.write_text(html,encoding='utf-8')
    tmp.replace(dest)
    if dest.name != 'index.html': (root/'index.html').write_bytes(dest.read_bytes())
    print(dest, list(chapters), len(next(iter(chapters.values()))),'chapter(s)')
if __name__=='__main__': build()
