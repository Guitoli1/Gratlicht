# Gratlicht

Sonne und Mond überm Berg: Gratlicht zeigt, wann Sonne und Mond an einem Ort wirklich über den Bergen auf- und untergehen, nicht nur über einem flachen Horizont.

**App öffnen:** https://guitoli1.github.io/Gratlicht/

## Was die App zeigt

- „Was lohnt sich?“: die nächsten 7 Tage auf einen Blick, mit Alpenglühen, dunklen Nächten, Vollmond am Grat und Himmelsereignissen, bewertet nach der Wolkenvorhersage
- Panorama mit Berghorizont, Bahnen von Sonne und Mond, Mondphase und Licht zu Datum und Uhrzeit
- Auf- und Untergangszeiten über den Bergen, im Vergleich zum flachen Horizont
- Dämmerung, blaue und goldene Stunde (nach Sonnenstand, ohne Berge)
- Nachthimmel mit Sternen, Sternbildern, Milchstraße und Planeten, dazu die dunkle Zeit der Nacht und das galaktische Zentrum
- Sonnenlicht und Schatten auf den Bergen, dazu das Alpenglühen: welche Gipfel zuerst und zuletzt Sonne haben
- Termin-Finder: Gipfel im Panorama antippen und sehen, wann Sonne, Mond oder Milchstraße dort steht, mit Eintrag für den Kalender
- Standort-Suche: Gipfel wählen und auf der Karte sehen, von wo aus Sonne oder Mond genau dahinter steht
- Karte mit Sonne und Schatten der Berge zu jeder Uhrzeit
- Himmelsereignisse der nächsten 13 Monate, geprüft mit dem Berghorizont: Finsternisse, Sternschnuppen, Begegnungen von Mond und Planeten
- Wolken nach der Wettervorhersage im Panorama: tiefe, mittlere und hohe Wolken in der vorhergesagten Menge, mit gedämpftem Licht auf den Bergen, unter „Bild“ abschaltbar
- Nebelmeer nach der Wettervorhersage: Obergrenze für die nächsten 7 Tage, im Panorama zu sehen, sobald für die gewählte Uhrzeit Nebel vorhergesagt ist. Unter „Bild“ lässt sich Nebel in beliebiger Höhe auch simulieren
- Mit der Drohne über den Nebel: Orte im Umkreis von 10 bis 40 km, die über dem vorhergesagten oder angenommenen Nebel liegen und freien Blick darauf haben, mit Parkplatz in der Nähe, Luftbild, Route und dem Blick aus 100 m Höhe im Panorama
- „Von hier fliegen“: öffnet Ort, Zeit und Blickrichtung in der Schwester-App [Gratflug](https://guitoli1.github.io/Gratflug/) mit der Vorschau aus der Drohne, Licht auf dem Motiv und Wind in Flughöhe. Zu finden unter „Bild“ und bei jedem Ort über dem Nebel
- Kamera-Ansicht (nur auf dem Handy über https): Bahnen von Sonne, Mond und Milchstraße, Grat und Gipfel im Live-Bild, dazu ein Foto mit den eingezeichneten Bahnen
- Bildideen: Ort, Zeit, Blick, Brennweite und Notiz merken, mit Wolken-Chance und Kalendereintrag
- Aufbruchszeit aus Gehzeit, Anfahrt und Aufbauzeit, mit Hinweis zur Stirnlampe
- Wetter am Standort in seiner Höhe: Temperatur, Wind, Böen, Niederschlag, Schneefallgrenze, Dunst und Saharastaub
- Polarlicht-Hinweis für die nächsten 3 Nächte
- Panorama als Bild speichern oder teilen
- Überflüge der Raumstation ISS für 10 Tage, geprüft mit Bergen und Erdschatten, mit Bahn im Panorama
- Kamera-Rahmen: Bildausschnitt am Vollformat für 14 bis 600 mm, hoch und quer
- Belichtungshilfe: Startwerte für Landschaft, Sterne, Mond und Finsternisse passend zu Kamera, Brennweite und Blende, dazu Abstand und Bildzahl für Zeitraffer
- Jahresübersicht: für jeden Tag, wann die Sonne über den Bergen steht und in welcher Zeit gar keine Sonne kommt
- Gipfelnamen im Panorama
- Wolkenvorhersage für Sonnenaufgang, Sonnenuntergang und Nacht (bis 16 Tage)
- Favoriten, gespeichert nur im jeweiligen Browser
- Offline-Modus: Einmal mit Empfang geöffnete Favoriten gehen auch ohne Netz
- Schwenken: Das Panorama folgt der Bewegung des Handys
- Karte, Ortssuche und eigener Standort

Unter dem Panorama teilen sich die Angaben auf fünf Bereiche auf: **Zeiten**, **Planen**, **Wetter**, **Bild** und **Nacht**.

Im Ordner `data` liegen Höhendaten für Standorte in 47–48° N, 11–12° O (rund um Innsbruck). Für andere Orte lädt die App Geländekacheln aus dem Netz. Sind sie nicht erreichbar, steht das in der App, und die Zeiten gelten dann für einen flachen Horizont.

## Mit GitHub Pages veröffentlichen

1. `index.html`, `sw.js`, `manifest.json`, `README.md` und die Ordner `data` und `icons` samt Inhalt ins Hauptverzeichnis des Repositorys hochladen. Datei- und Ordnernamen nicht ändern, auch nicht die Groß- und Kleinschreibung.
2. Im Repository **Settings → Pages** öffnen, als Quelle **Deploy from a branch** wählen, dann den Branch (meist `main`) und den Ordner `/ (root)`, und speichern.
3. Kurz warten, dann die Adresse oben öffnen.

Ein Doppelklick auf `index.html` reicht nicht für alles: Der Browser lädt dann den Ordner `data` nicht, und Sterne, Sternbilder und Milchstraße fehlen.

## Internet und Daten

Die App lädt die Rechenbibliothek von jsDelivr, die Schrift von Google Fonts, Geländekacheln von Amazon S3, Gipfelnamen von GitHub, Wolken- und Nebelvorhersage von Open-Meteo, Wetter am Standort und Dunst (Open-Meteo), die Sichtweite vom Deutschen Wetterdienst über Bright Sky, die Polarlicht-Vorhersage von NOAA SWPC, die Bahndaten der ISS von CelesTrak (ersatzweise von Where the ISS at? oder TLE API), Ortssuchen von Nominatim und, nur auf Knopfdruck, Aussichtspunkte und Parkplätze von Overpass (OpenStreetMap, ersatzweise overpass.private.coffee). Diese Dienste sehen dabei die übliche Verbindung, die angefragten Kacheln, die Koordinaten des Ortes und den Suchtext. Bewegungsdaten des Handys bleiben im Browser. Der zuletzt gewählte Ort, die Einstellungen und die Offline-Daten bleiben im Browser gespeichert. Der Knopf „Google Kalender“ übergibt Titel, Zeit und Koordinaten des Termins an Google, die Kalenderdatei entsteht nur auf deinem Gerät.

## Ohne Empfang nutzen

Öffne die App und jeden gewünschten Favoriten einmal mit Empfang. Ein Tipp auf den Ortsnamen zeigt, welche Favoriten offline bereit sind. Gespeichert werden Gelände, Gipfelnamen, die letzte Wolken- und Nebelvorhersage und die Bahn der ISS, grob 10 MB je Ort. Neben den Favoriten bleiben die sechs zuletzt geöffneten Orte erhalten.

Leg die App dafür am besten auf den Startbildschirm. Browser dürfen gespeicherte Daten von Webseiten nach längerer Pause löschen, Safari tut das nach etwa einer Woche ohne Besuch. Auf dem iPhone hat die App auf dem Startbildschirm einen eigenen Speicher: Favoriten aus Safari erscheinen dort nicht, also erst ablegen, dann Favoriten merken.

## Genauigkeit

- Rechne typischerweise mit ±1 bis 2 Minuten, bei flach streifender Bahn oder nahen Hindernissen auch mehr.
- Das mitgelieferte Höhenmodell hat etwa 25 bis 50 m Raster in der Nähe und bis 400 m in der Ferne. Scharfe Grate sind leicht abgerundet, Hänge und Häuser näher als etwa 300 m nur grob erfasst. Dort hilft nur der Blick vor Ort.
- Die Lichtbrechung der Luft hängt vom Wetter ab, gerechnet wird mit Durchschnittswerten.
- Wie viele Sterne zu sehen sind, ist eine Schätzung für klare Luft. Sind Wolken vorhergesagt, verdecken sie im Bild die Sterne entsprechend. Menge und Höhe der Wolken stammen aus der Vorhersage, Form und Lage sind erfunden.
- Die Chancen unter „Was lohnt sich?“ schätzen nur, ob die Wolken mitspielen. Für tiefes Licht zählt auch die Bewölkung 60 km in Richtung der Sonne.
- Die Nebelobergrenze ist aus Feuchte und Temperatur weniger Höhenstufen geschätzt, Fehler von 200 m und mehr sind normal. Dazu schätzt die App die Untergrenze: Hängt die Schicht über deinem Standort, gilt sie als tiefe Wolken und nicht als Nebel am Boden, und das Panorama bleibt frei. Als Gegenprobe dient der Deutsche Wetterdienst: Meldet die nächste Station (bis 40 km, ähnliche Höhe) gute Sicht, gilt am Boden kein Nebel, auch wenn das Wettermodell ihn sieht. Für die nächsten Tage zählt die Sicht aus der DWD-Punktvorhersage, aber nur, wenn sie eindeutig ist (über 15 km). Nebel in engen Tälern kennt das Wettermodell oft nicht. Das Bild zeigt eine glatte Nebeldecke ohne Bergschatten.
- Die Kamera-Ansicht braucht einmal Ausrichten von Hand, der Kompass im Handy liegt oft einige Grad daneben. Sie rechnet für den gewählten Standort, nicht für den Ort des Handys. Das Kamerabild bleibt auf dem Gerät.
- Bildideen liegen nur im Browser. Wer die Browserdaten löscht, löscht auch sie.
- Die Schneefallgrenze ist grob: Nullgradgrenze minus 300 m. Die Gehzeit folgt der Faustregel DIN 33466 (4 km/h, 300 m Aufstieg oder 500 m Abstieg je Stunde) ohne Pausen.
- Beim Polarlicht ist die nötige Stärke (Kp) aus der geomagnetischen Breite geschätzt.
- Die ISS ändert öfter ihre Bahn. In den ersten Tagen stimmen die Zeiten meist auf wenige Sekunden, danach können sie um Minuten abweichen. Die Helligkeit ist ein Richtwert.
- Die Belichtungswerte sind Startwerte für klaren Himmel. Mach bei wichtigen Aufnahmen eine Belichtungsreihe. Der Eintrag „S1R II“ rechnet mit 4,4 µm Pixelabstand und passt auch für andere Vollformatkameras mit 44 bis 47 Megapixeln.

## Sicherheit

Bei einer Sonnenfinsternis nie ohne geprüfte Sonnenfinsternis-Brille zur Sonne schauen, auch nicht durch Sucher, Fernglas oder Teleobjektiv. Die Kamera braucht einen Sonnenfilter. Die Standort-Suche kennt weder Wege noch Privatgrund, Absturzgelände oder Wetter.

## Quellen und Lizenzen

- **Höhendaten in der Nähe:** AW3D30, Originaldaten bereitgestellt von JAXA, © JAXA; umgerechnet und gerundet
- **Höhendaten in der Ferne:** [© Mapterhorn](https://mapterhorn.com/attribution) aus Copernicus DEM GLO-30 (© DLR e.V. 2010–2014 und © Airbus Defence and Space GmbH 2014–2018, bereitgestellt unter COPERNICUS von der Europäischen Union und der ESA, alle Rechte vorbehalten) und amtlichen Geländemodellen, Liste und Lizenzen dort; umgerechnet und gerundet
- **Weltweite Geländekacheln:** [Tilezen/Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- **Ortssuche:** © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende (Nominatim)
- **Berechnung von Sonne, Mond und Planeten:** [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT)
- **Sterne, Sternbilder, Milchstraße:** [d3-celestial](https://github.com/ofrohn/d3-celestial), © 2015 Olaf Frohn (BSD-3-Clause), Lizenztext in `data/LICENSE-d3-celestial.txt`
- **Gipfelnamen:** © OpenStreetMap-Mitwirkende, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), aufbereitet von [caelis-landmarks](https://github.com/Dazix/caelis-landmarks); `data/peaks.json` ist ein gefilterter Auszug daraus und steht ebenfalls unter der ODbL
- **Wetter, Wolken und Nebel:** [Open-Meteo.com](https://open-meteo.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), kostenlos für nicht kommerzielle Nutzung
- **Sichtweite, Temperatur und Taupunkt der Stationen:** Quelle [Deutscher Wetterdienst](https://www.dwd.de/), abgerufen über [Bright Sky](https://brightsky.dev/)
- **Dunst und Staub:** Copernicus-Atmosphärendienst [CAMS](https://atmosphere.copernicus.eu/) über Open-Meteo
- **Polarlicht:** Kp-Vorhersage von [NOAA SWPC](https://www.swpc.noaa.gov/)
- **Raumstation ISS:** Bahndaten von [CelesTrak](https://celestrak.org/), ersatzweise [Where the ISS at?](https://wheretheiss.at/) und [TLE API](https://tle.ivanstanojevic.me/); Bahnrechnung (SGP4) mit [satellite.js](https://github.com/shashwatak/satellite-js) (MIT)
- **Sternschnuppen:** Zeitpunkte, Radianten und Raten nach dem [IMO Meteor Shower Calendar 2027](https://imo.net/files/meteor-shower/cal2027.pdf)
- **Belichtung:** Sterne nach der NPF-Regel von Frédéric Michaud (Société Astronomique du Havre), Finsternisse nach den Belichtungstabellen von Fred Espenak, Tages- und Dämmerungslicht nach P. M. Janiczek und J. A. DeYoung, [USNO Circular 171](https://apps.dtic.mil/sti/pdfs/AD1112511.pdf)
