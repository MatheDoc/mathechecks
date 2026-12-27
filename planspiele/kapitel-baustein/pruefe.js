/* Gemeinsamer Teil der Logikprüfungen (Deno). Lädt kern.js und die logik.js eines Kapitels ohne Browser. */
const lies = u => Deno.readTextFileSync(u);
/* const { Kern, P } = lade(import.meta.url), weitere Skripte dazwischen: lade(import.meta.url, '../velotec-gemeinsam/kosten.js') */
export const lade = (url, ...mehr) => new Function('module', lies(new URL('./kern.js', import.meta.url)) + mehr.concat('./logik.js').map(d => lies(new URL(d, url))).join('\n') + '\nreturn { Kern, P: module.exports };')({});
/* muster: zusätzliche Fehler in Texten, etwa falsche Einzahl */
export function pruefer(muster = /$^/) {
  const fehler = [], ok = (b, t) => { if (!b && fehler.push(t) && fehler.length < 25) console.log('FEHLER', t); };
  const textOk = (t, wo) => { const s = [t].flat(9).join(' | '); ok(!/undefined|NaN|null|Infinity|\+-|--|\[object|(?<!\\)\b(approx|cdot|d?frac)\b|(?<![\\\w])approx|\}approx/.test(s) && !muster.test(s), wo + ': ' + s); };
  const schluss = roh => { if (Deno.args[0]) Deno.writeTextFileSync(Deno.args[0], JSON.stringify(roh)); if (fehler.length) Deno.exit(1); };
  return { fehler, ok, textOk, schluss };
}
