"""Bereitet die Kartenumrisse für daten/karte.js auf.

Eingabe: geoBoundaries ADM1 (vereinfacht) für Peru und Ecuador in daten/roh/.
Ausgabe: daten/karte.js mit Regionen der Simulation, Nachbarflächen und einer Fläche 'meer'.
Aufruf: python3 -I skripte/karte_aufbereiten.py <peru.geojson> <ecuador.geojson> <ausgabe.js>
"""
import json
import sys

AUSSCHNITT = (-82.2, -9.2, -77.4, 1.6)  # lon_min, lat_min, lon_max, lat_max
IDS = {
    'Tumbes': 'tumbes', 'Piura': 'piura', 'Lambayeque': 'lambayeque', 'La Libertad': 'la_libertad',
    'El Oro': 'el_oro', 'Guayas': 'guayas', 'Manabi': 'manabi', 'Manabí': 'manabi',
}
TOLERANZ = 0.012  # Grad, Douglas-Peucker


def abstand(p, a, b):
    (x, y), (x1, y1), (x2, y2) = p, a, b
    dx, dy = x2 - x1, y2 - y1
    if dx == 0 and dy == 0:
        return ((x - x1) ** 2 + (y - y1) ** 2) ** 0.5
    t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)))
    return ((x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2) ** 0.5


def vereinfache(punkte, tol):
    if len(punkte) < 3:
        return punkte
    stapel = [(0, len(punkte) - 1)]
    behalten = {0, len(punkte) - 1}
    while stapel:
        a, b = stapel.pop()
        maxd, idx = 0, None
        for i in range(a + 1, b):
            d = abstand(punkte[i], punkte[a], punkte[b])
            if d > maxd:
                maxd, idx = d, i
        if idx is not None and maxd > tol:
            behalten.add(idx)
            stapel += [(a, idx), (idx, b)]
    return [punkte[i] for i in sorted(behalten)]


def im_ausschnitt(ring):
    x0, y0, x1, y1 = AUSSCHNITT
    return any(x0 - 1 <= x <= x1 + 1 and y0 - 1 <= y <= y1 + 1 for x, y in ring)


def polygone(geom):
    if geom['type'] == 'Polygon':
        return [geom['coordinates']]
    return geom['coordinates']


def bearbeite(feature, land):
    name = feature['properties'].get('shapeName')
    if name == 'Galápagos':
        return None
    neue = []
    for poly in polygone(feature['geometry']):
        aussen = poly[0]
        if not im_ausschnitt(aussen):
            continue
        ring = [[round(x, 3), round(y, 3)] for x, y in vereinfache(aussen, TOLERANZ)]
        if len(ring) >= 4:
            neue.append([ring])
    if not neue:
        return None
    eigenschaften = {'land': land, 'name': name}
    if name in IDS:
        eigenschaften['id'] = IDS[name]
    return {'type': 'Feature', 'properties': eigenschaften, 'geometry': {'type': 'MultiPolygon', 'coordinates': neue}}


def main(peru, ecuador, ausgabe):
    features = []
    x0, y0, x1, y1 = AUSSCHNITT
    # Meer als Rechteck des Ausschnitts (gegen den Uhrzeigersinn für d3-geo: außen im Uhrzeigersinn)
    features.append({'type': 'Feature', 'properties': {'id': 'meer'},
                     'geometry': {'type': 'Polygon', 'coordinates': [[[x0, y0], [x0, y1], [x1, y1], [x1, y0], [x0, y0]]]}})
    for pfad, land in ((peru, 'PE'), (ecuador, 'EC')):
        with open(pfad, encoding='utf-8') as f:
            daten = json.load(f)
        for feat in daten['features']:
            neu = bearbeite(feat, land)
            if neu:
                features.append(neu)
    text = json.dumps({'type': 'FeatureCollection', 'features': features}, ensure_ascii=False, separators=(',', ':'))
    with open(ausgabe, 'w', encoding='utf-8') as f:
        f.write('// Vereinfachte Umrisse Nordperu und Ecuador. Quelle: geoBoundaries gbOpen ADM1 (gemeinfrei). Erzeugt mit skripte/karte_aufbereiten.py\n')
        f.write('export const AUSSCHNITT = ' + json.dumps(list(AUSSCHNITT)) + ';\n')
        f.write('export const KARTE = ' + text + ';\n')
    print(len(features), 'Flächen,', len(text) // 1024, 'KB')


if __name__ == '__main__':
    main(*sys.argv[1:4])
