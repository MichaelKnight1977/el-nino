import { test, gleich, wahr } from './pruefer.js';
import { MESSREIHEN } from '../daten/messreihen.js';
import { KENNZAHLEN } from '../daten/kennzahlen.js';
import { REGIONEN } from '../daten/regionen.js';

const IDS = REGIONEN.map((r) => r.id);

const EREIGNISSE = ['1982_83', '1997_98', '2017', '2023', '2026'];

test('Messreihen passen', () => {
  for (const e of EREIGNISSE) {
    const m = MESSREIHEN[e];
    wahr(m, `${e} fehlt`);
    gleich(m.monate.length, 18, `${e} monate`);
    gleich(m.sstAnomalie.length, 18, `${e} sst`);
    for (const [region, reihe] of Object.entries(m.regen)) {
      wahr(IDS.includes(region), `${e}: unbekannte Region ${region}`);
      gleich(reihe.length, 18, `${e}.${region} regen`);
    }
    wahr(m.quellen.length >= 1, `${e} quellen`);
    wahr(m.monate[0].endsWith('-06'), `${e} beginnt nicht im Juni`);
  }
});

test('2026 endet bei Messung', () => {
  const s = MESSREIHEN['2026'].sstAnomalie;
  const letzter = s.findLastIndex((x) => x !== null);
  wahr(letzter >= 0 && letzter < 17, `letzter Messmonat ${letzter}`);
  for (let i = letzter + 1; i < 18; i++) gleich(s[i], null, `Index ${i}`);
});

test('Kennzahlen stimmen überein', () => {
  for (const e of EREIGNISSE) {
    const max = Math.max(...MESSREIHEN[e].sstAnomalie.filter((x) => x !== null));
    wahr(Math.abs(max - KENNZAHLEN[e].sstSpitze) <= 0.5, `${e}: ${max} statt ${KENNZAHLEN[e].sstSpitze}`);
  }
});

test('Folgen je Land', () => {
  for (const e of EREIGNISSE) {
    for (const f of MESSREIHEN[e].folgen) {
      wahr(['PE', 'EC'].includes(f.land), `${e} land ${f.land}`);
      for (const k of ['betroffene', 'obdachlose', 'haeuser', 'bruecken', 'tote', 'dengue']) {
        wahr(f[k] === null || (Number.isFinite(f[k]) && f[k] >= 0), `${e}.${f.land}.${k}`);
      }
    }
  }
});

test('Quellen zweisprachig', () => {
  for (const e of EREIGNISSE) {
    for (const q of MESSREIHEN[e].quellen) {
      wahr(q && typeof q.de === 'string' && q.de.trim() && typeof q.es === 'string' && q.es.trim(), `${e}: ${JSON.stringify(q).slice(0, 60)}`);
    }
  }
});

test('Regen je Region belegt', () => {
  gleich(MESSREIHEN['2017'].regen.piura[9], 481.0, 'Piura März 2017');
  gleich(MESSREIHEN['1997_98'].regen.guayas[8], 795.2, 'Guayaquil Februar 1998');
});

test('Regensummen passen ins Zeitfenster', () => {
  for (const e of EREIGNISSE) {
    for (const s of MESSREIHEN[e].regenSummen) {
      wahr(IDS.includes(s.region), `${e}: ${s.region}`);
      const von = MESSREIHEN[e].monate.indexOf(s.von);
      const bis = MESSREIHEN[e].monate.indexOf(s.bis);
      wahr(von >= 0 && bis > von && s.mm > 0, `${e}.${s.region} ${s.von}–${s.bis}`);
    }
  }
});

test('Betroffene je Region', () => {
  for (const e of EREIGNISSE) {
    for (const [region, n] of Object.entries(MESSREIHEN[e].betroffene)) {
      wahr(IDS.includes(region) && Number.isFinite(n) && n > 0, `${e}.${region}`);
    }
  }
  gleich(MESSREIHEN['2017'].betroffene.piura, 464974);
});

test('1982/83: Messwerte belegt', () => {
  gleich(MESSREIHEN['1982_83'].regen.piura[9], 427.1, 'Piura-Miraflores März 1983');
  gleich(MESSREIHEN['1982_83'].regen.la_libertad[9], 1.3, 'Trujillo März 1983');
  gleich(MESSREIHEN['1982_83'].betroffene.lambayeque, 130350);
  wahr(MESSREIHEN['1982_83'].untergrenze.includes('piura'), 'damnificados als Untergrenze');
});

test('2026: Zwischenstände vom Dezember', () => {
  const m = MESSREIHEN['2026'];
  gleich(m.regen.piura[6], 443.9, 'Piura-Miraflores 1.–23. Dezember 2026');
  const ec = m.folgen.find((f) => f.land === 'EC');
  gleich(ec.betroffene + ec.obdachlose, 369209, 'SNGR SitRep 165, personas impactadas');
  for (const region of Object.keys(m.betroffene)) wahr(m.untergrenze.includes(region), `${region}: Zwischenstand ist Untergrenze`);
  gleich(m.betroffene.guayas, 78608);
});
