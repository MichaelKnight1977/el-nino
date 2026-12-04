import './umgebung.js';
import { TESTMODULE } from './alle.js';
import { fuehreAus } from './pruefer.js';

let ladefehler = 0;
for (const pfad of TESTMODULE) {
  try {
    await import(pfad);
  } catch (e) {
    ladefehler += 1;
    print(`FEHLGESCHLAGEN: Laden ${pfad} – ${e && e.message ? e.message : e}`);
  }
}
const fehler = await fuehreAus((z) => print(z));
if (fehler + ladefehler > 0) throw new Error('Tests fehlgeschlagen');
