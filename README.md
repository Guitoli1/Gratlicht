# Gratlicht

Sonne und Mond überm Berg: Gratlicht zeigt, wann Sonne und Mond an einem Ort wirklich über den Bergen auf- und untergehen, nicht nur über einem flachen Horizont.

**App öffnen:** https://guitoli1.github.io/Gratlicht/

## Was die App zeigt

- Panorama mit Berghorizont, Bahnen von Sonne und Mond, Mondphase und Licht zu Datum und Uhrzeit
- Auf- und Untergangszeiten über den Bergen, im Vergleich zum flachen Horizont
- Dämmerung, blaue und goldene Stunde (nach Sonnenstand, ohne Berge)
- Nachthimmel mit Sternen, Sternbildern, Milchstraße und Planeten, dazu die dunkle Zeit der Nacht und das galaktische Zentrum
- Termin-Finder: Gipfel im Panorama antippen und sehen, wann Sonne oder Mond genau dort steht
- Kamera-Rahmen: Bildausschnitt am Vollformat für 14 bis 600 mm, hoch und quer
- Gipfelnamen im Panorama
- Wolkenvorhersage für Sonnenaufgang, Sonnenuntergang und Nacht (bis 16 Tage)
- Favoriten, gespeichert nur im jeweiligen Browser
- Schwenken: Das Panorama folgt der Bewegung des Handys
- Karte, Ortssuche und eigener Standort

Im Ordner `data` liegen Höhendaten für Standorte in 47–48° N, 11–12° O (rund um Innsbruck). Für andere Orte lädt die App Geländekacheln aus dem Netz. Sind sie nicht erreichbar, steht das in der App, und die Zeiten gelten dann für einen flachen Horizont.

## Mit GitHub Pages veröffentlichen

1. `index.html`, `manifest.json`, `README.md` und die Ordner `data` und `icons` samt Inhalt ins Hauptverzeichnis des Repositorys hochladen. Datei- und Ordnernamen nicht ändern, auch nicht die Groß- und Kleinschreibung.
2. Im Repository **Settings → Pages** öffnen, als Quelle **Deploy from a branch** wählen, dann den Branch (meist `main`) und den Ordner `/ (root)`, und speichern.
3. Kurz warten, dann die Adresse oben öffnen.

Ein Doppelklick auf `index.html` reicht nicht für alles: Der Browser lädt dann den Ordner `data` nicht, und Sterne, Sternbilder und Milchstraße fehlen.

## Internet und Daten

Die App lädt die Rechenbibliothek von jsDelivr, die Schrift von Google Fonts, Geländekacheln von Amazon S3, Gipfelnamen von GitHub, die Wolkenvorhersage von Open-Meteo und Ortssuchen von Nominatim (OpenStreetMap). Diese Dienste sehen dabei die übliche Verbindung, die angefragten Kacheln, die Koordinaten des Ortes und den Suchtext. Bewegungsdaten des Handys bleiben im Browser. Der zuletzt gewählte Ort und die Einstellungen bleiben im Browser gespeichert.

## Genauigkeit

- Rechne typischerweise mit ±1 bis 2 Minuten, bei flach streifender Bahn oder nahen Hindernissen auch mehr.
- Das mitgelieferte Höhenmodell hat etwa 25 bis 50 m Raster in der Nähe und bis 400 m in der Ferne. Scharfe Grate sind leicht abgerundet, Hänge und Häuser näher als etwa 300 m nur grob erfasst. Dort hilft nur der Blick vor Ort.
- Die Lichtbrechung der Luft hängt vom Wetter ab, gerechnet wird mit Durchschnittswerten.
- Wie viele Sterne zu sehen sind, ist eine Schätzung für klare Luft. Wolken kennt die App nicht.

## Quellen und Lizenzen

- **Höhendaten in der Nähe:** AW3D30, Originaldaten bereitgestellt von JAXA, © JAXA; umgerechnet und gerundet
- **Höhendaten in der Ferne:** [© Mapterhorn](https://mapterhorn.com/attribution) aus Copernicus DEM GLO-30 (© DLR e.V. 2010–2014 und © Airbus Defence and Space GmbH 2014–2018, bereitgestellt unter COPERNICUS von der Europäischen Union und der ESA, alle Rechte vorbehalten) und amtlichen Geländemodellen, Liste und Lizenzen dort; umgerechnet und gerundet
- **Weltweite Geländekacheln:** [Tilezen/Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- **Ortssuche:** © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende (Nominatim)
- **Berechnung von Sonne, Mond und Planeten:** [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT)
- **Sterne, Sternbilder, Milchstraße:** [d3-celestial](https://github.com/ofrohn/d3-celestial), © 2015 Olaf Frohn (BSD-3-Clause), Lizenztext in `data/LICENSE-d3-celestial.txt`
- **Gipfelnamen:** © OpenStreetMap-Mitwirkende, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), aufbereitet von [caelis-landmarks](https://github.com/Dazix/caelis-landmarks); `data/peaks.json` ist ein gefilterter Auszug daraus und steht ebenfalls unter der ODbL
- **Wolken:** [Open-Meteo.com](https://open-meteo.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), kostenlos für nicht kommerzielle Nutzung
