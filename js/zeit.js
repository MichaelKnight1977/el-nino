// Beschriftung der Monate im Zeitfenster (Index 0 = Juni Jahr 0).
import { t } from './i18n.js';
import { ZEITFENSTER } from './modell.js';

export function monatsText(index, jahr0, { kurz = false } = {}) {
  const m = ZEITFENSTER[index];
  const name = t(`monat.${kurz ? 'kurz' : 'lang'}.${m}`);
  const jahrIndex = index >= 7 ? 1 : 0;
  if (jahr0 != null) return `${name} ${jahr0 + jahrIndex}`;
  return kurz ? name : t('zeit.ohneJahr', { monat: name, jahr: jahrIndex + 1 });
}
