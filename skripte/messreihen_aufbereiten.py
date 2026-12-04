"""Erzeugt daten/messreihen.js aus der NOAA-CPC-Tabelle und recherchierten Einzelwerten.

Aufruf: python3 -I skripte/messreihen_aufbereiten.py <sstoi.indices> <ausgabe.js>
Regen und Folgen stammen aus Berichten (siehe daten/QUELLEN.md) und stehen unten im Skript.
"""
import json
import sys

EREIGNISSE = {'1997_98': 1997, '2017': 2016, '2023': 2022, '2026': 2026}

# Monatsregen je Region (Station), mm. Nur belegte Monate. Quellen: daten/QUELLEN.md
# Piura: Miraflores/Piura-Stadt. Guayas: Guayaquil. El Oro: Machala. Manabí: Portoviejo.
REGEN = {
    '1997_98': {
        'piura': {'1998-02': 412.2},
        'guayas': {'1997-11': 549.4, '1998-02': 795.2},
        'el_oro': {'1997-11': 390.8, '1998-02': 700.6},
        'manabi': {'1997-11': 157.0, '1998-03': 460.2},
    },
    '2017': {
        'piura': {'2017-01': 78.6, '2017-02': 205.0, '2017-03': 481.0},
    },
}

# Gemessene Regensummen über mehrere Monate, mm
REGEN_SUMMEN = {
    '1997_98': [
        {'region': 'piura', 'von': '1997-12', 'bis': '1998-04', 'mm': 1802},
        {'region': 'tumbes', 'von': '1997-09', 'bis': '1998-04', 'mm': 3200},
        {'region': 'lambayeque', 'von': '1997-09', 'bis': '1998-04', 'mm': 380},
    ],
    # SENAMHI-Karte Jan–Mär 2017, abgelesen: ungefähre Werte
    '2017': [
        {'region': 'tumbes', 'von': '2017-01', 'bis': '2017-03', 'mm': 750, 'ungefaehr': True},
        {'region': 'la_libertad', 'von': '2017-01', 'bis': '2017-03', 'mm': 300, 'ungefaehr': True},
    ],
}

# Gemessene Abweichung der Meerestemperatur direkt an der Küste, °C, als Spanne über mehrere Monate.
# bis None: nur Untergrenze bekannt
KUESTE_SST = {
    '1997_98': [{'region': 'piura', 'von': '1997-12', 'bis': '1998-04', 'min': 8.0, 'max': None}],
    '2017': [{'region': 'piura', 'von': '2017-02', 'bis': '2017-03', 'min': 5.0, 'max': 6.0}],
}

# Regionen, deren Meldung nur eine Untergrenze ist
UNTERGRENZE = {'1997_98': ['tumbes', 'piura', 'lambayeque', 'la_libertad']}

# Betroffene je Region (afectados + damnificados), Personen
BETROFFENE = {
    '1997_98': {'tumbes': 32055, 'piura': 120637, 'lambayeque': 152305, 'la_libertad': 72306,
                'el_oro': 7577, 'guayas': 36492, 'manabi': 26135},
    '2017': {'tumbes': 75084, 'piura': 464974, 'lambayeque': 182955, 'la_libertad': 466144},
    '2023': {'el_oro': 2355, 'guayas': 48012, 'manabi': 13635},
}

# Zerstörte oder unbewohnbare Häuser je Region (INDECI). 1997/98 ohne eigene Kategorie
# „inhabitable“, 2017 schließt „destruidas“ unbewohnbare ein, 2023 destruida + inhabitable
HAEUSER = {
    '1997_98': {'tumbes': 478, 'piura': 13672, 'lambayeque': 14500, 'la_libertad': 11500},
    '2017': {'tumbes': 313, 'piura': 21412, 'lambayeque': 10051, 'la_libertad': 19151},
    '2023': {'tumbes': 121, 'piura': 8243, 'lambayeque': 8296, 'la_libertad': 4186},
}

# Zerstörte Brücken je Region (Fußgänger- und Fahrzeugbrücken). Quellen: daten/QUELLEN.md
BRUECKEN = {
    '1997_98': {'tumbes': 2, 'piura': 9, 'lambayeque': 51, 'la_libertad': 31},
    '2017': {'tumbes': 0, 'piura': 27, 'lambayeque': 63, 'la_libertad': 38},
    '2023': {'tumbes': 0, 'piura': 89, 'lambayeque': 0, 'la_libertad': 18},
}

FOLGEN = {
    '1997_98': [
        {'land': 'PE', 'betroffene': None, 'obdachlose': 549000, 'haeuser': 47409, 'bruecken': 344, 'tote': 366, 'dengue': None},
        {'land': 'EC', 'betroffene': 63896, 'obdachlose': 29655, 'haeuser': None, 'bruecken': None, 'tote': 292, 'dengue': None},
    ],
    '2017': [
        {'land': 'PE', 'betroffene': 1454051, 'obdachlose': 285453, 'haeuser': 66093, 'bruecken': 449, 'tote': 162, 'dengue': 64431},
    ],
    '2023': [
        {'land': 'PE', 'betroffene': 377199, 'obdachlose': 65289, 'haeuser': 17934, 'bruecken': 292, 'tote': 99, 'dengue': 222620},
        {'land': 'EC', 'betroffene': 134087, 'obdachlose': None, 'haeuser': 620, 'bruecken': 63, 'tote': 37, 'dengue': None},
    ],
    '2026': [
        {'land': 'EC', 'betroffene': 73295, 'obdachlose': 41454, 'haeuser': 98, 'bruecken': None, 'tote': 27, 'dengue': None},
    ],
}

QUELLEN = {
    '1997_98': [
        {'de': 'NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)', 'es': 'NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)'},
        {'de': 'INDECI über Rocha 1998 und INDECI-Dokumentation: rund 549.000 damnificados, 366–374 Tote',
         'es': 'INDECI, citado por Rocha 1998 y documentación de INDECI: unos 549,000 damnificados, 366–374 fallecidos'},
        {'de': 'Zerstörte Häuser je Region und 47.409 für Peru: INDECI, Compendio Estadístico de Emergencias 1998, Abschnitt 3.4 (Nov 1997–Jun 1998)',
         'es': 'Viviendas destruidas por región y 47,409 para el Perú: INDECI, Compendio Estadístico de Emergencias 1998, sección 3.4 (nov 1997–jun 1998)'},
        {'de': 'Zerstörte Brücken je Region und 344 für Peru (alle Brücken, auch Fußgängerbrücken): INDECI, Compendio Estadístico 1998, Cuadro consolidado 1997-1998. Nur Straßenbrücken: 59 (MTC). Piura: mindestens 9 eingestürzte Brücken laut CAF, Band Peru, Cuadro V.3.3-2 (INDECI nennt 0)',
         'es': 'Puentes destruidos por región y 344 para el Perú (todos los puentes, también peatonales): INDECI, Compendio Estadístico 1998, Cuadro consolidado 1997-1998. Solo puentes viales: 59 (MTC). Piura: al menos 9 puentes colapsados según CAF, volumen Perú, Cuadro V.3.3-2 (INDECI indica 0)'},
        {'de': 'OPS/WHO, Crónicas de desastres El Niño 1997–1998, Kap. 10 (Defensa Civil Ecuador): Betroffene je Provinz, 292 Tote',
         'es': 'OPS/OMS, Crónicas de desastres El Niño 1997–1998, cap. 10 (Defensa Civil Ecuador): afectados por provincia, 292 fallecidos'},
        {'de': 'Betroffene je Region Peru: INDECI (über Rocha, El Meganiño 1997-98) und PREDES (über Tapia 2004), jeweils der höhere Wert, eher Untergrenze',
         'es': 'Afectados por región en el Perú: INDECI (según Rocha, El Meganiño 1997-98) y PREDES (según Tapia 2004), se usa el valor mayor, más bien un mínimo'},
        {'de': 'Regen Piura Dez–Apr 1.802 mm: Takahashi 2004, Annales Geophysicae 22. Februar 1998 412 mm: OPS/WHO Crónicas, Kap. 4. Tumbes und Chiclayo Sep–Apr: SENAMHI über Rocha',
         'es': 'Lluvia en Piura dic–abr 1,802 mm: Takahashi 2004, Annales Geophysicae 22. Febrero de 1998 412 mm: OPS/OMS Crónicas, cap. 4. Tumbes y Chiclayo sep–abr: SENAMHI según Rocha'},
        {'de': 'Meer vor Paita Dez 1997–Apr 1998 über 29 °C, Abweichung über +8 °C: Takahashi 2004, Annales Geophysicae 22',
         'es': 'Mar frente a Paita dic 1997–abr 1998 sobre 29 °C, anomalía mayor a +8 °C: Takahashi 2004, Annales Geophysicae 22'},
        {'de': 'Regen Guayaquil, Machala, Portoviejo: INAMHI über CAF, El Fenómeno El Niño 1997-1998, Band Ecuador',
         'es': 'Lluvia en Guayaquil, Machala, Portoviejo: INAMHI según CAF, El Fenómeno El Niño 1997-1998, volumen Ecuador'},
    ],
    '2017': [
        {'de': 'NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)', 'es': 'NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)'},
        {'de': 'Zerstörte Häuser je Region: INDECI, Boletín Estadístico N°07 (Stand 04.07.2017). „Destruidas“ schließt 2017 unbewohnbare Häuser ein (IOM DTM, April 2018)',
         'es': 'Viviendas destruidas por región: INDECI, Boletín Estadístico N°07 (al 04/07/2017). En 2017 «destruidas» incluye las inhabitables (OIM DTM, abril de 2018)'},
        {'de': 'Zerstörte Brücken je Region: INDECI, Boletín Estadístico N°07, S. 15 (Stand 04.07.2017)',
         'es': 'Puentes destruidos por región: INDECI, Boletín Estadístico N°07, p. 15 (al 04/07/2017)'},
        {'de': 'Regen Piura Januar–März 2017: MDPI Remote Sensing 14(4):824', 'es': 'Lluvia en Piura enero–marzo de 2017: MDPI Remote Sensing 14(4):824'},
        {'de': 'Meer vor Paita und Talara Feb–Mär 2017: +5 bis +6 °C (ENFEN, Informe Técnico Extraordinario 001-2017)',
         'es': 'Mar frente a Paita y Talara feb–mar 2017: +5 a +6 °C (ENFEN, Informe Técnico Extraordinario 001-2017)'},
        {'de': 'Regensummen Tumbes und La Libertad Jan–Mär 2017: SENAMHI, Monitoreo de lluvias en el norte, aus der Karte abgelesen (ungefähr)',
         'es': 'Lluvia acumulada en Tumbes y La Libertad ene–mar 2017: SENAMHI, Monitoreo de lluvias en el norte, leída del mapa (aproximada)'},
        {'de': 'INDECI, Boletín Estadístico N°07 (Stand 04.07.2017): Betroffene und damnificados je Region und für Peru, 449 Brücken. INDECI August 2017: 162 Tote, 66.093 zerstörte Häuser, 64.431 Dengue-Fälle',
         'es': 'INDECI, Boletín Estadístico N°07 (al 04/07/2017): afectados y damnificados por región y para el Perú, 449 puentes. INDECI agosto de 2017: 162 fallecidos, 66,093 viviendas destruidas, 64,431 casos de dengue'},
    ],
    '2023': [
        {'de': 'NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)', 'es': 'NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)'},
        {'de': 'COEN 24.04.2023 (über Infobae): 377.199 Betroffene, 65.289 damnificados, 99 Tote, 292 Brücken. INDECI über EFE 17.04.2023: 6.107 zerstörte und 11.827 unbewohnbare Häuser, zusammen 17.934',
         'es': 'COEN 24/04/2023 (según Infobae): 377,199 afectados, 65,289 damnificados, 99 fallecidos, 292 puentes. INDECI según EFE 17/04/2023: 6,107 viviendas destruidas y 11,827 inhabitables, en total 17,934'},
        {'de': 'Zerstörte und unbewohnbare Häuser je Region: INDECI Informes de Emergencia 1429 (Tumbes, 26.04.), 1720 (Piura, 19.05.), 1444 (Lambayeque, 26.04.2023). La Libertad: COER über Andina, 23.03.2023',
         'es': 'Viviendas destruidas e inhabitables por región: INDECI Informes de Emergencia 1429 (Tumbes, 26/04), 1720 (Piura, 19/05), 1444 (Lambayeque, 26/04/2023). La Libertad: COER según Andina, 23/03/2023'},
        {'de': 'Zerstörte Brücken je Region (Fußgänger- und Fahrzeugbrücken): INDECI Informes de Emergencia 1770 (Tumbes, 23.05.), 1812 (Piura, Stand 24.05.), 1728 (Lambayeque, 19.05.), 1803 (La Libertad, Stand 19.05.2023)',
         'es': 'Puentes destruidos por región (peatonales y vehiculares): INDECI Informes de Emergencia 1770 (Tumbes, 23/05), 1812 (Piura, al 24/05), 1728 (Lambayeque, 19/05), 1803 (La Libertad, al 19/05/2023)'},
        {'de': 'Betroffene je Provinz Ecuador: SNGR SitRep 119 (01.01.–26.12.2023, ganzes Jahr)',
         'es': 'Afectados por provincia en Ecuador: SNGR SitRep 119 (01/01–26/12/2023, todo el año)'},
        {'de': 'Ecuador: 63 zerstörte Brücken (davon El Oro 10, Guayas 0, Manabí 1), SNGR SitRep 119 (01.01.–26.12.2023, ganzes Jahr)',
         'es': 'Ecuador: 63 puentes destruidos (El Oro 10, Guayas 0, Manabí 1), SNGR SitRep 119 (01/01–26/12/2023, todo el año)'},
        {'de': 'CDC MMWR 73(4): 222.620 Dengue-Fälle in Peru bis 29.07.2023', 'es': 'CDC MMWR 73(4): 222,620 casos de dengue en el Perú hasta el 29/07/2023'},
        {'de': 'SGR Ecuador SITREP 111 (01.01.–12.07.2023): 134.087 Betroffene, 37 Tote, 620 zerstörte Häuser',
         'es': 'SGR Ecuador SITREP 111 (01/01–12/07/2023): 134,087 afectados, 37 fallecidos, 620 viviendas destruidas'},
    ],
    '2026': [
        {'de': 'NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020), Stand November 2026', 'es': 'NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020), a noviembre de 2026'},
        {'de': 'SNGR Ecuador über El Mercurio (29.08.–24.11.2026): 73.295 Betroffene, 41.454 damnificados, 27 Tote, 98 zerstörte Häuser',
         'es': 'SNGR Ecuador, según El Mercurio (29/08–24/11/2026): 73,295 afectados, 41,454 damnificados, 27 fallecidos, 98 viviendas destruidas'},
        {'de': 'Peru: noch keine Gesamtzahl. ENFEN Comunicado Oficial N° 21-2026 vom 30.11.2026',
         'es': 'Perú: aún no hay cifra consolidada. ENFEN Comunicado Oficial N° 21-2026 del 30/11/2026'},
    ],
}


def lies_sst(pfad):
    werte = {}
    with open(pfad, encoding='utf-8') as f:
        for zeile in f:
            teile = zeile.split()
            if len(teile) < 4 or not teile[0].isdigit():
                continue
            werte[f'{int(teile[0])}-{int(teile[1]):02d}'] = float(teile[3])
    return werte


def fenster(jahr0):
    monate = []
    for i in range(18):
        m = 6 + i
        jahr = jahr0 + (m - 1) // 12
        monate.append(f'{jahr}-{(m - 1) % 12 + 1:02d}')
    return monate


def rand(jahr0):
    # je vier Monate vor und nach dem Zeitfenster, für den Regler „Zeitpunkt“
    vor = [f'{jahr0}-{m:02d}' for m in (2, 3, 4, 5)]
    nach = [f'{jahr0 + 1}-12'] + [f'{jahr0 + 2}-{m:02d}' for m in (1, 2, 3)]
    return vor, nach


def main(sst_pfad, ausgabe):
    sst = lies_sst(sst_pfad)
    daten = {}
    for ereignis, jahr0 in EREIGNISSE.items():
        monate = fenster(jahr0)
        regen = REGEN.get(ereignis, {})
        daten[ereignis] = {
            'monate': monate,
            'sstAnomalie': [sst.get(m) for m in monate],
            'sstVor': [sst.get(m) for m in rand(jahr0)[0]],
            'sstNach': [sst.get(m) for m in rand(jahr0)[1]],
            'regen': {region: [werte.get(m) for m in monate] for region, werte in regen.items()},
            'regenSummen': REGEN_SUMMEN.get(ereignis, []),
            'betroffene': BETROFFENE.get(ereignis, {}),
            'haeuser': HAEUSER.get(ereignis, {}),
            'bruecken': BRUECKEN.get(ereignis, {}),
            'untergrenze': UNTERGRENZE.get(ereignis, []),
            'kuesteSst': KUESTE_SST.get(ereignis, []),
            'folgen': FOLGEN[ereignis],
            'quellen': QUELLEN[ereignis],
        }
    with open(ausgabe, 'w', encoding='utf-8') as f:
        f.write('// Gemessene Werte je Ereignis. Erzeugt mit skripte/messreihen_aufbereiten.py. Quellen: daten/QUELLEN.md\n')
        f.write('export const MESSREIHEN = ' + json.dumps(daten, ensure_ascii=False, indent=1) + ';\n')
    print('geschrieben:', ausgabe)


if __name__ == '__main__':
    main(*sys.argv[1:3])
