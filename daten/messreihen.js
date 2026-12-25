// Gemessene Werte je Ereignis. Erzeugt mit skripte/messreihen_aufbereiten.py. Quellen: daten/QUELLEN.md
export const MESSREIHEN = {
 "1982_83": {
  "monate": [
   "1982-06",
   "1982-07",
   "1982-08",
   "1982-09",
   "1982-10",
   "1982-11",
   "1982-12",
   "1983-01",
   "1983-02",
   "1983-03",
   "1983-04",
   "1983-05",
   "1983-06",
   "1983-07",
   "1983-08",
   "1983-09",
   "1983-10",
   "1983-11"
  ],
  "sstAnomalie": [
   -0.29,
   0.24,
   0.85,
   1.33,
   1.8,
   2.78,
   2.89,
   2.3,
   1.55,
   1.73,
   2.37,
   3.26,
   4.03,
   3.85,
   2.88,
   1.58,
   1.11,
   0.38
  ],
  "sstVor": [
   -0.72,
   -1.38,
   -1.16,
   -0.62
  ],
  "sstNach": [
   0.11,
   -0.16,
   -0.87,
   -0.88
  ],
  "regen": {
   "piura": [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    324.5,
    161.7,
    427.1,
    741.7,
    687.3,
    19.1,
    null,
    null,
    null,
    null,
    null
   ],
   "tumbes": [
    null,
    null,
    null,
    null,
    null,
    null,
    16.3,
    329.5,
    352.0,
    207.3,
    502.4,
    491.0,
    115.8,
    null,
    null,
    null,
    null,
    null
   ],
   "lambayeque": [
    null,
    null,
    null,
    null,
    null,
    null,
    1.0,
    118.1,
    2.0,
    86.4,
    88.9,
    15.0,
    8.4,
    null,
    null,
    null,
    null,
    null
   ],
   "la_libertad": [
    null,
    null,
    null,
    null,
    null,
    null,
    0.0,
    0.5,
    0.8,
    1.3,
    3.0,
    1.5,
    0.5,
    null,
    null,
    null,
    null,
    null
   ]
  },
  "regenSummen": [],
  "betroffene": {
   "tumbes": 36580,
   "piura": 172104,
   "lambayeque": 130350,
   "la_libertad": 97285
  },
  "haeuser": {},
  "bruecken": {},
  "untergrenze": [
   "tumbes",
   "piura",
   "lambayeque",
   "la_libertad"
  ],
  "kuesteSst": [
   {
    "region": "la_libertad",
    "von": "1983-05",
    "bis": "1983-05",
    "min": 9.6,
    "max": 9.6
   }
  ],
  "folgen": [
   {
    "land": "PE",
    "betroffene": null,
    "obdachlose": 1267720,
    "haeuser": 98000,
    "bruecken": 51,
    "tote": 512,
    "dengue": null
   }
  ],
  "quellen": [
   {
    "de": "NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)",
    "es": "NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)"
   },
   {
    "de": "Nicht in der Kalibrierung: unabhängiger Test des Modells",
    "es": "No incluido en el ajuste: prueba independiente del modelo"
   },
   {
    "de": "Regen Piura Jan–Mär 1983: SENAMHI Miraflores über Tesén 2017, Tesis UDEP, Anexo C. Apr–Jun und übrige Regionen: Flughafenstationen nach GSOD-Meldungen (tutiempo.net)",
    "es": "Lluvia en Piura ene–mar 1983: SENAMHI Miraflores según Tesén 2017, tesis UDEP, anexo C. Abr–jun y demás regiones: estaciones de aeropuerto según reportes GSOD (tutiempo.net)"
   },
   {
    "de": "Meer vor Puerto Chicama Mai 1983: +9,6 °C (Yglesias-González et al. 2023, PLOS One 18(9))",
    "es": "Mar frente a Puerto Chicama mayo de 1983: +9.6 °C (Yglesias-González et al. 2023, PLOS One 18(9))"
   },
   {
    "de": "Damnificados je Region: INDECI über CENEPRED, Escenario de riesgo FEN 2015-2016, Anexo 3. Peru gesamt 1.267.720 einschließlich der Dürre im Süden",
    "es": "Damnificados por región: INDECI según CENEPRED, Escenario de riesgo FEN 2015-2016, anexo 3. Perú total 1,267,720 incluida la sequía en el sur"
   },
   {
    "de": "Peru gesamt: 512 Tote, 98.000 zerstörte Häuser, 51 zerstörte Brücken (French und Mechler 2017, IIASA, Table 3, nach CEPAL, CAF und INDECI). Ganzes Land, Brücken vermutlich nur Straßenbrücken",
    "es": "Perú total: 512 fallecidos, 98,000 viviendas destruidas, 51 puentes destruidos (French y Mechler 2017, IIASA, tabla 3, según CEPAL, CAF e INDECI). Todo el país, puentes probablemente solo viales"
   }
  ]
 },
 "1997_98": {
  "monate": [
   "1997-06",
   "1997-07",
   "1997-08",
   "1997-09",
   "1997-10",
   "1997-11",
   "1997-12",
   "1998-01",
   "1998-02",
   "1998-03",
   "1998-04",
   "1998-05",
   "1998-06",
   "1998-07",
   "1998-08",
   "1998-09",
   "1998-10",
   "1998-11"
  ],
  "sstAnomalie": [
   2.79,
   3.59,
   3.71,
   3.63,
   3.57,
   3.73,
   3.73,
   2.88,
   1.91,
   1.91,
   2.34,
   2.84,
   1.92,
   1.64,
   1.12,
   0.53,
   0.79,
   -0.17
  ],
  "sstVor": [
   -0.45,
   0.23,
   0.8,
   1.83
  ],
  "sstNach": [
   0.24,
   -0.69,
   -0.42,
   0.01
  ],
  "regen": {
   "piura": [
    null,
    null,
    null,
    null,
    null,
    8.9,
    150.6,
    594.4,
    412.2,
    430.8,
    100.8,
    6.1,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "tumbes": [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    181.4,
    0.3,
    null,
    null,
    null,
    null,
    null
   ],
   "lambayeque": [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    1.0,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "la_libertad": [
    null,
    null,
    null,
    null,
    null,
    6.1,
    null,
    4.6,
    10.7,
    16.0,
    0.0,
    0.0,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "guayas": [
    null,
    null,
    null,
    null,
    null,
    549.4,
    null,
    null,
    795.2,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ],
   "el_oro": [
    null,
    null,
    null,
    null,
    null,
    390.8,
    null,
    null,
    700.6,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ],
   "manabi": [
    null,
    null,
    null,
    null,
    null,
    157.0,
    null,
    null,
    null,
    460.2,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  },
  "regenSummen": [
   {
    "region": "piura",
    "von": "1997-12",
    "bis": "1998-04",
    "mm": 1802
   },
   {
    "region": "tumbes",
    "von": "1997-09",
    "bis": "1998-04",
    "mm": 3200
   },
   {
    "region": "lambayeque",
    "von": "1997-09",
    "bis": "1998-04",
    "mm": 380
   }
  ],
  "betroffene": {
   "tumbes": 32055,
   "piura": 120637,
   "lambayeque": 152305,
   "la_libertad": 72306,
   "el_oro": 7577,
   "guayas": 36492,
   "manabi": 26135
  },
  "haeuser": {
   "tumbes": 478,
   "piura": 13672,
   "lambayeque": 14500,
   "la_libertad": 11500
  },
  "bruecken": {
   "tumbes": 2,
   "piura": 9,
   "lambayeque": 51,
   "la_libertad": 31
  },
  "untergrenze": [
   "tumbes",
   "piura",
   "lambayeque",
   "la_libertad"
  ],
  "kuesteSst": [
   {
    "region": "piura",
    "von": "1997-12",
    "bis": "1998-04",
    "min": 8.0,
    "max": null
   },
   {
    "region": "la_libertad",
    "von": "1998-01",
    "bis": "1998-01",
    "min": 8.2,
    "max": 9.2
   }
  ],
  "folgen": [
   {
    "land": "PE",
    "betroffene": null,
    "obdachlose": 549000,
    "haeuser": 47409,
    "bruecken": 344,
    "tote": 366,
    "dengue": null
   },
   {
    "land": "EC",
    "betroffene": 63896,
    "obdachlose": 29655,
    "haeuser": null,
    "bruecken": null,
    "tote": 292,
    "dengue": null
   }
  ],
  "quellen": [
   {
    "de": "NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)",
    "es": "NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)"
   },
   {
    "de": "INDECI über Rocha 1998 und INDECI-Dokumentation: rund 549.000 damnificados, 366–374 Tote",
    "es": "INDECI, citado por Rocha 1998 y documentación de INDECI: unos 549,000 damnificados, 366–374 fallecidos"
   },
   {
    "de": "Zerstörte Häuser je Region und 47.409 für Peru: INDECI, Compendio Estadístico de Emergencias 1998, Abschnitt 3.4 (Nov 1997–Jun 1998)",
    "es": "Viviendas destruidas por región y 47,409 para el Perú: INDECI, Compendio Estadístico de Emergencias 1998, sección 3.4 (nov 1997–jun 1998)"
   },
   {
    "de": "Zerstörte Brücken je Region und 344 für Peru (alle Brücken, auch Fußgängerbrücken): INDECI, Compendio Estadístico 1998, Cuadro consolidado 1997-1998. Nur Straßenbrücken: 59 (MTC). Piura: mindestens 9 eingestürzte Brücken laut CAF, Band Peru, Cuadro V.3.3-2 (INDECI nennt 0)",
    "es": "Puentes destruidos por región y 344 para el Perú (todos los puentes, también peatonales): INDECI, Compendio Estadístico 1998, Cuadro consolidado 1997-1998. Solo puentes viales: 59 (MTC). Piura: al menos 9 puentes colapsados según CAF, volumen Perú, Cuadro V.3.3-2 (INDECI indica 0)"
   },
   {
    "de": "OPS/WHO, Crónicas de desastres El Niño 1997–1998, Kap. 10 (Defensa Civil Ecuador): Betroffene je Provinz, 292 Tote",
    "es": "OPS/OMS, Crónicas de desastres El Niño 1997–1998, cap. 10 (Defensa Civil Ecuador): afectados por provincia, 292 fallecidos"
   },
   {
    "de": "Betroffene je Region Peru: INDECI (über Rocha, El Meganiño 1997-98) und PREDES (über Tapia 2004), jeweils der höhere Wert, eher Untergrenze",
    "es": "Afectados por región en el Perú: INDECI (según Rocha, El Meganiño 1997-98) y PREDES (según Tapia 2004), se usa el valor mayor, más bien un mínimo"
   },
   {
    "de": "Regen Piura Dez–Apr 1.802 mm: Takahashi 2004, Annales Geophysicae 22. Februar 1998 412 mm: OPS/WHO Crónicas, Kap. 4. Tumbes und Chiclayo Sep–Apr: SENAMHI über Rocha",
    "es": "Lluvia en Piura dic–abr 1,802 mm: Takahashi 2004, Annales Geophysicae 22. Febrero de 1998 412 mm: OPS/OMS Crónicas, cap. 4. Tumbes y Chiclayo sep–abr: SENAMHI según Rocha"
   },
   {
    "de": "Meer vor Paita Dez 1997–Apr 1998 über 29 °C, Abweichung über +8 °C: Takahashi 2004, Annales Geophysicae 22",
    "es": "Mar frente a Paita dic 1997–abr 1998 sobre 29 °C, anomalía mayor a +8 °C: Takahashi 2004, Annales Geophysicae 22"
   },
   {
    "de": "Regen Guayaquil, Machala, Portoviejo: INAMHI über CAF, El Fenómeno El Niño 1997-1998, Band Ecuador",
    "es": "Lluvia en Guayaquil, Machala, Portoviejo: INAMHI según CAF, El Fenómeno El Niño 1997-1998, volumen Ecuador"
   }
  ]
 },
 "2017": {
  "monate": [
   "2016-06",
   "2016-07",
   "2016-08",
   "2016-09",
   "2016-10",
   "2016-11",
   "2016-12",
   "2017-01",
   "2017-02",
   "2017-03",
   "2017-04",
   "2017-05",
   "2017-06",
   "2017-07",
   "2017-08",
   "2017-09",
   "2017-10",
   "2017-11"
  ],
  "sstAnomalie": [
   0.37,
   0.39,
   0.4,
   0.59,
   0.48,
   0.26,
   0.42,
   1.07,
   1.14,
   1.83,
   0.77,
   0.35,
   -0.03,
   -0.32,
   -0.28,
   -0.71,
   -1.07,
   -1.12
  ],
  "sstVor": [
   1.01,
   1.11,
   0.45,
   0.44
  ],
  "sstNach": [
   -1.22,
   -0.74,
   -0.49,
   -0.75
  ],
  "regen": {
   "piura": [
    null,
    null,
    null,
    null,
    null,
    null,
    0.8,
    78.6,
    205.0,
    481.0,
    20.1,
    4.1,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "tumbes": [
    null,
    null,
    null,
    null,
    null,
    null,
    5.1,
    null,
    null,
    null,
    94.0,
    56.4,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "lambayeque": [
    null,
    null,
    null,
    null,
    null,
    null,
    0.3,
    1.0,
    53.1,
    null,
    2.3,
    0.5,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "la_libertad": [
    null,
    null,
    null,
    null,
    null,
    null,
    0.0,
    0.3,
    3.1,
    null,
    0.3,
    0.0,
    0.0,
    null,
    null,
    null,
    null,
    null
   ]
  },
  "regenSummen": [
   {
    "region": "tumbes",
    "von": "2017-01",
    "bis": "2017-03",
    "mm": 750,
    "ungefaehr": true
   }
  ],
  "betroffene": {
   "tumbes": 75084,
   "piura": 464974,
   "lambayeque": 182955,
   "la_libertad": 466144
  },
  "haeuser": {
   "tumbes": 313,
   "piura": 21412,
   "lambayeque": 10051,
   "la_libertad": 19151
  },
  "bruecken": {
   "tumbes": 0,
   "piura": 27,
   "lambayeque": 63,
   "la_libertad": 38
  },
  "untergrenze": [],
  "kuesteSst": [
   {
    "region": "piura",
    "von": "2017-02",
    "bis": "2017-03",
    "min": 5.0,
    "max": 6.0
   },
   {
    "region": "la_libertad",
    "von": "2017-02",
    "bis": "2017-02",
    "min": 4.7,
    "max": 5.7
   }
  ],
  "folgen": [
   {
    "land": "PE",
    "betroffene": 1454051,
    "obdachlose": 285453,
    "haeuser": 66093,
    "bruecken": 449,
    "tote": 162,
    "dengue": 64431
   }
  ],
  "quellen": [
   {
    "de": "NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)",
    "es": "NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)"
   },
   {
    "de": "Zerstörte Häuser je Region: INDECI, Boletín Estadístico N°07 (Stand 04.07.2017). „Destruidas“ schließt 2017 unbewohnbare Häuser ein (IOM DTM, April 2018)",
    "es": "Viviendas destruidas por región: INDECI, Boletín Estadístico N°07 (al 04/07/2017). En 2017 «destruidas» incluye las inhabitables (OIM DTM, abril de 2018)"
   },
   {
    "de": "Zerstörte Brücken je Region: INDECI, Boletín Estadístico N°07, S. 15 (Stand 04.07.2017)",
    "es": "Puentes destruidos por región: INDECI, Boletín Estadístico N°07, p. 15 (al 04/07/2017)"
   },
   {
    "de": "Regen Piura Januar–März 2017: MDPI Remote Sensing 14(4):824",
    "es": "Lluvia en Piura enero–marzo de 2017: MDPI Remote Sensing 14(4):824"
   },
   {
    "de": "Meer vor Paita und Talara Feb–Mär 2017: +5 bis +6 °C (ENFEN, Informe Técnico Extraordinario 001-2017)",
    "es": "Mar frente a Paita y Talara feb–mar 2017: +5 a +6 °C (ENFEN, Informe Técnico Extraordinario 001-2017)"
   },
   {
    "de": "Regensummen Tumbes und La Libertad Jan–Mär 2017: SENAMHI, Monitoreo de lluvias en el norte, aus der Karte abgelesen (ungefähr)",
    "es": "Lluvia acumulada en Tumbes y La Libertad ene–mar 2017: SENAMHI, Monitoreo de lluvias en el norte, leída del mapa (aproximada)"
   },
   {
    "de": "INDECI, Boletín Estadístico N°07 (Stand 04.07.2017): Betroffene und damnificados je Region und für Peru, 449 Brücken. INDECI August 2017: 162 Tote, 66.093 zerstörte Häuser, 64.431 Dengue-Fälle",
    "es": "INDECI, Boletín Estadístico N°07 (al 04/07/2017): afectados y damnificados por región y para el Perú, 449 puentes. INDECI agosto de 2017: 162 fallecidos, 66,093 viviendas destruidas, 64,431 casos de dengue"
   }
  ]
 },
 "2023": {
  "monate": [
   "2022-06",
   "2022-07",
   "2022-08",
   "2022-09",
   "2022-10",
   "2022-11",
   "2022-12",
   "2023-01",
   "2023-02",
   "2023-03",
   "2023-04",
   "2023-05",
   "2023-06",
   "2023-07",
   "2023-08",
   "2023-09",
   "2023-10",
   "2023-11"
  ],
  "sstAnomalie": [
   -1.41,
   -1.16,
   -0.57,
   -1.12,
   -1.81,
   -1.36,
   -0.3,
   -0.24,
   0.71,
   1.52,
   2.45,
   2.02,
   2.63,
   3.21,
   3.3,
   2.82,
   2.46,
   2.22
  ],
  "sstVor": [
   -1.43,
   -0.66,
   -1.42,
   -1.42
  ],
  "sstNach": [
   1.41,
   0.83,
   0.92,
   0.28
  ],
  "regen": {
   "piura": [
    null,
    null,
    null,
    null,
    null,
    null,
    1.0,
    0.0,
    0.0,
    null,
    null,
    0.0,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "tumbes": [
    null,
    null,
    null,
    null,
    null,
    null,
    0.0,
    0.0,
    null,
    null,
    null,
    0.0,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "lambayeque": [
    null,
    null,
    null,
    null,
    null,
    null,
    1.0,
    3.1,
    1.5,
    null,
    0.5,
    0.3,
    0.0,
    null,
    null,
    null,
    null,
    null
   ],
   "la_libertad": [
    null,
    null,
    null,
    null,
    null,
    null,
    0.0,
    0.3,
    1.0,
    5.8,
    0.0,
    0.0,
    0.0,
    null,
    null,
    null,
    null,
    null
   ]
  },
  "regenSummen": [],
  "betroffene": {
   "el_oro": 2355,
   "guayas": 48012,
   "manabi": 13635
  },
  "haeuser": {
   "tumbes": 121,
   "piura": 8243,
   "lambayeque": 8296,
   "la_libertad": 4186
  },
  "bruecken": {
   "tumbes": 0,
   "piura": 89,
   "lambayeque": 0,
   "la_libertad": 18
  },
  "untergrenze": [],
  "kuesteSst": [
   {
    "region": "la_libertad",
    "von": "2023-03",
    "bis": "2023-05",
    "min": 4.3,
    "max": 5.3
   }
  ],
  "folgen": [
   {
    "land": "PE",
    "betroffene": 377199,
    "obdachlose": 65289,
    "haeuser": 17934,
    "bruecken": 292,
    "tote": 99,
    "dengue": 222620
   },
   {
    "land": "EC",
    "betroffene": 134087,
    "obdachlose": null,
    "haeuser": 620,
    "bruecken": 63,
    "tote": 37,
    "dengue": null
   }
  ],
  "quellen": [
   {
    "de": "NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020)",
    "es": "NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020)"
   },
   {
    "de": "COEN 24.04.2023 (über Infobae): 377.199 Betroffene, 65.289 damnificados, 99 Tote, 292 Brücken. INDECI über EFE 17.04.2023: 6.107 zerstörte und 11.827 unbewohnbare Häuser, zusammen 17.934",
    "es": "COEN 24/04/2023 (según Infobae): 377,199 afectados, 65,289 damnificados, 99 fallecidos, 292 puentes. INDECI según EFE 17/04/2023: 6,107 viviendas destruidas y 11,827 inhabitables, en total 17,934"
   },
   {
    "de": "Zerstörte und unbewohnbare Häuser je Region: INDECI Informes de Emergencia 1429 (Tumbes, 26.04.), 1720 (Piura, 19.05.), 1444 (Lambayeque, 26.04.2023). La Libertad: COER über Andina, 23.03.2023",
    "es": "Viviendas destruidas e inhabitables por región: INDECI Informes de Emergencia 1429 (Tumbes, 26/04), 1720 (Piura, 19/05), 1444 (Lambayeque, 26/04/2023). La Libertad: COER según Andina, 23/03/2023"
   },
   {
    "de": "Zerstörte Brücken je Region (Fußgänger- und Fahrzeugbrücken): INDECI Informes de Emergencia 1770 (Tumbes, 23.05.), 1812 (Piura, Stand 24.05.), 1728 (Lambayeque, 19.05.), 1803 (La Libertad, Stand 19.05.2023)",
    "es": "Puentes destruidos por región (peatonales y vehiculares): INDECI Informes de Emergencia 1770 (Tumbes, 23/05), 1812 (Piura, al 24/05), 1728 (Lambayeque, 19/05), 1803 (La Libertad, al 19/05/2023)"
   },
   {
    "de": "Betroffene je Provinz Ecuador: SNGR SitRep 119 (01.01.–26.12.2023, ganzes Jahr)",
    "es": "Afectados por provincia en Ecuador: SNGR SitRep 119 (01/01–26/12/2023, todo el año)"
   },
   {
    "de": "Ecuador: 63 zerstörte Brücken (davon El Oro 10, Guayas 0, Manabí 1), SNGR SitRep 119 (01.01.–26.12.2023, ganzes Jahr)",
    "es": "Ecuador: 63 puentes destruidos (El Oro 10, Guayas 0, Manabí 1), SNGR SitRep 119 (01/01–26/12/2023, todo el año)"
   },
   {
    "de": "CDC MMWR 73(4): 222.620 Dengue-Fälle in Peru bis 29.07.2023",
    "es": "CDC MMWR 73(4): 222,620 casos de dengue en el Perú hasta el 29/07/2023"
   },
   {
    "de": "SGR Ecuador SITREP 111 (01.01.–12.07.2023): 134.087 Betroffene, 37 Tote, 620 zerstörte Häuser",
    "es": "SGR Ecuador SITREP 111 (01/01–12/07/2023): 134,087 afectados, 37 fallecidos, 620 viviendas destruidas"
   }
  ]
 },
 "2026": {
  "monate": [
   "2026-06",
   "2026-07",
   "2026-08",
   "2026-09",
   "2026-10",
   "2026-11",
   "2026-12",
   "2027-01",
   "2027-02",
   "2027-03",
   "2027-04",
   "2027-05",
   "2027-06",
   "2027-07",
   "2027-08",
   "2027-09",
   "2027-10",
   "2027-11"
  ],
  "sstAnomalie": [
   2.83,
   3.56,
   4.08,
   4.69,
   5.25,
   5.68,
   null,
   null,
   null,
   null,
   null,
   null,
   null,
   null,
   null,
   null,
   null,
   null
  ],
  "sstVor": [
   0.92,
   1.29,
   1.52,
   1.81
  ],
  "sstNach": [
   null,
   null,
   null,
   null
  ],
  "regen": {
   "piura": [
    null,
    null,
    null,
    null,
    null,
    null,
    443.9,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  },
  "regenSummen": [],
  "betroffene": {
   "piura": 40000,
   "el_oro": 20069,
   "guayas": 78608,
   "manabi": 66664
  },
  "haeuser": {},
  "bruecken": {},
  "untergrenze": [
   "piura",
   "el_oro",
   "guayas",
   "manabi"
  ],
  "kuesteSst": [],
  "folgen": [
   {
    "land": "EC",
    "betroffene": 185757,
    "obdachlose": 183452,
    "haeuser": 362,
    "bruecken": 22,
    "tote": 89,
    "dengue": null
   }
  ],
  "quellen": [
   {
    "de": "NOAA CPC, Niño-1+2-Index (OISST, Basis 1991–2020), Stand November 2026",
    "es": "NOAA CPC, índice Niño 1+2 (OISST, base 1991–2020), a noviembre de 2026"
   },
   {
    "de": "Dezember 2026: vorläufige Wochenwerte von NOAA CPC (2., 9. und 16.12.): +6,4 / +6,4 / +6,0 °C",
    "es": "Diciembre de 2026: valores semanales preliminares de NOAA CPC (2, 9 y 16/12): +6.4 / +6.4 / +6.0 °C"
   },
   {
    "de": "SNGR Ecuador, SitRep 165 (29.08.–24.12.2026), ganzes Land: 185.757 Betroffene, 183.452 damnificados, 89 Tote, 362 zerstörte Häuser, 22 zerstörte Brücken. Je Provinz: El Oro 20.069, Guayas 78.608, Manabí 66.664",
    "es": "SNGR Ecuador, SitRep 165 (29/08–24/12/2026), todo el país: 185,757 afectados, 183,452 damnificados, 89 fallecidos, 362 viviendas destruidas, 22 puentes destruidos. Por provincia: El Oro 20,069, Guayas 78,608, Manabí 66,664"
   },
   {
    "de": "Regen Piura 1.–23. Dezember 2026: 443,9 mm, Station Miraflores (SENAMHI über Crónica Viva und La República, 23.12.2026). Zwischenstand, der Monat ist nicht zu Ende. Dezember 1997 dort: 165,0 mm",
    "es": "Lluvia en Piura del 1 al 23 de diciembre de 2026: 443.9 mm, estación Miraflores (SENAMHI según Crónica Viva y La República, 23/12/2026). Valor parcial, el mes no ha terminado. Diciembre de 1997 allí: 165.0 mm"
   },
   {
    "de": "Region Piura: etwas mehr als 40.000 Betroffene und damnificados, 6 Tote, vorläufig (INDECI Piura über Altavoz, 23.12.2026). Peru gesamt: noch keine Gesamtzahl",
    "es": "Región Piura: algo más de 40,000 afectados y damnificados, 6 fallecidos, preliminar (INDECI Piura según Altavoz, 23/12/2026). Perú total: aún no hay cifra consolidada"
   },
   {
    "de": "Verlauf „laut ENFEN“: Comunicado Oficial N° 22-2026 vom 14.12.2026 (über Cosmos)",
    "es": "Evolución «según ENFEN»: Comunicado Oficial N° 22-2026 del 14/12/2026 (según Cosmos)"
   }
  ]
 }
};
