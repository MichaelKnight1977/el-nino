// Ersatz für DOM und localStorage, nur wenn die Umgebung keine hat (JavaScriptCore-CLI).
if (typeof globalThis.document === 'undefined') {
  const html = { lang: 'de' };
  globalThis.document = {
    documentElement: html,
    querySelectorAll: () => [],
  };
}
if (typeof globalThis.localStorage === 'undefined') {
  const speicher = new Map();
  globalThis.localStorage = {
    getItem: (k) => (speicher.has(k) ? speicher.get(k) : null),
    setItem: (k, v) => { speicher.set(k, String(v)); },
    removeItem: (k) => { speicher.delete(k); },
  };
}
