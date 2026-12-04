// Kleines Testgerüst für Browser und JavaScriptCore-CLI.
const faelle = [];

export function test(name, fn) {
  faelle.push({ name, fn });
}

export function gleich(ist, soll, meldung = '') {
  if (!Object.is(ist, soll)) {
    throw new Error(`${meldung} erwartet ${JSON.stringify(soll)}, erhalten ${JSON.stringify(ist)}`.trim());
  }
}

export function nahe(ist, soll, toleranz, meldung = '') {
  if (!(Math.abs(ist - soll) <= toleranz)) {
    throw new Error(`${meldung} erwartet ${soll} ± ${toleranz}, erhalten ${ist}`.trim());
  }
}

export function wahr(bedingung, meldung = 'Bedingung nicht erfüllt') {
  if (!bedingung) throw new Error(meldung);
}

export async function fuehreAus(ausgabe) {
  let fehler = 0;
  for (const { name, fn } of faelle) {
    try {
      await fn();
      ausgabe(`ok – ${name}`);
    } catch (e) {
      fehler += 1;
      ausgabe(`FEHLGESCHLAGEN: ${name} – ${e && e.message ? e.message : e}`);
    }
  }
  ausgabe(fehler === 0 ? `ALLE BESTANDEN (${faelle.length})` : `${fehler} VON ${faelle.length} FEHLGESCHLAGEN`);
  return fehler;
}
