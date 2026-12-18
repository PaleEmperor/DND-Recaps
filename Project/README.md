# Campaign chronicle

Open **START HERE.html** at the top level. It works offline. Tap or use the arrow keys to turn a page. Go back to the cover to change languages or sessions.

## Adding a game

Keep your original notes in **Session Notes** and your art in **Character References**. These two folders are for preparing the story. The build skips them. Named art can guide future paper designs. The player only includes portraits deliberately placed in **Project/Portraits** and explicitly used in a chapter.

For a finished session, save a UTF-8 Markdown file in **Sessions** named `001.md` or `001.en.md`. A chapter has a single title and one or more pages. For example, a fictional session could look like this.

```md
# The Missing Key

## [castle] The gate
We arrived at the gate with three keys and no idea which one worked.

## [roll:1] A small setback
We now have two keys.
```

Add optional matching files such as `001.de.md` and `001.fi.md`. The cover offers languages available across every chapter. Number future games 002, 003 and so on. Run the following from the campaign folder to rebuild the single HTML file with Python 3.

```sh
python3 Project/build.py
```

Choose an illustration inside each pair of square brackets. Available scenes include `codex`, `castle`, `contract`, `belfry`, `dungeon`, `bell`, `roll:1` through `roll:20` and the existing `varkesh` medallion. For a character token, save approved art as `Project/Portraits/Name.png` and use `[portrait:Name]`. JPEG and WebP also work. The artwork appears in a circular frame. Custom paper scenes can be added in art.js and registered in build.py.

The sample story lives in preview.json and disappears automatically when finished chapters exist. The score is included.

## Sitzung 1 · Torten und Schatten

Die deutsche Fassung liegt in Sessions/001.de.md. Die Papierfiguren und Hafenszenen stehen in Project/nicodranas.js. Die Datei Ormus.png gehört zu Omuru, Valette_Renaux.png zu Valette Renaux. Die übrigen Referenzen bleiben im lokalen Ordner. Das erste Kapitel nutzt eigene Papierformen. 


## Kapitel 2 · Unter Raben

Die Fortsetzung liegt in Sessions/002.de.md. Die Figuren aus nicodranas.js spielen in der Tempelkulisse aus temple.js. Kapitel 3 steht in Sessions/003.de.md. Die Szenen liegen in manor.js, das Türgeräusch erzeugt manor.py. Kapitel 4 liegt in Sessions/004.de.md. Die Papierkulissen stehen in cellar.js, die Geräusche erzeugt effects.py. Das nächste Kapitel bekommt die Nummer 005.

## Musik und Darstellung

Die vier synchronen Stimmen in Suite teilen sich 24 Takte bei 90 Schlägen pro Minute. soundtrack.js mischt sie passend zur Szene, ohne beim Blättern neu anzusetzen. Bei breakWall tritt die Musik hinter das Geräusch der berstenden Wand zurück. Die älteren Einzelstücke unter Music sind im Archiv und werden nicht eingebettet. atelier.js zeichnet Licht, Maßwerk, Hafen und die nächtliche Außenansicht. Die Wegszenen vespers und quay stehen in journey.js.

Für eine neue Vertonung aus dem Projektordner `python3 orchestra.py /Pfad/zu/FluidR3_GM.sf2` ausführen. Dafür werden NumPy, SciPy, TinySoundFont und FFmpeg benötigt. Das normale Erstellen der HTML-Datei mit build.py benötigt nur Python 3. Die Schriftarten Almendra und Alegreya sowie die Hinweise zu FluidR3 sind in der Offline-Datei enthalten.
