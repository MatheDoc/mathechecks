// Gesprochene Antworten: Zugang prüfen, aufnehmen, auswerten lassen (Aufbau: karteikarten/README.md, „Sprechen“).
// Die KI hört die Aufnahme selbst, der Browser erkennt hier keinen Text.
import { getSupabaseClient, getSupabaseRuntimeConfig } from "/assets/js/platform/supabase-client.js?v=20261221-blatt";

const { url, anonKey } = getSupabaseRuntimeConfig();
const ADRESSE = `${url.replace(/\/+$/, "")}/functions/v1/karte-hoeren`;
const ZEITLIMIT = 15000;
const RATE = 16000;
const STILLE = 0.01;                             // lauteste Stelle darunter: Es hat niemand gesprochen
export const HOECHSTDAUER = 60000;

const token = async () => (await (await getSupabaseClient())?.auth.getSession())?.data?.session?.access_token;

// "ok" | "gast" | "aus"
export async function zugang() {
  if (!url || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return "aus";
  try {
    return (await token()) ? "ok" : "gast";
  } catch {
    return "aus";
  }
}

/* ───────── Aufnehmen ───────── */

// beiPegel bekommt laufend die Lautstärke von 0 bis 1. Wirft, wenn es kein Mikrofon gibt oder es nicht erlaubt ist.
// Das Mikrofon ist nur während der Antwort offen, damit die Anzeige des Browsers stimmt.
export async function nimmAuf(beiPegel) {
  const strom = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const ctx = new AudioContext();
  const messer = ctx.createAnalyser();
  messer.fftSize = 1024;
  ctx.createMediaStreamSource(strom).connect(messer);
  const werte = new Float32Array(messer.fftSize);
  const stuecke = [];
  const rekorder = new MediaRecorder(strom);
  rekorder.ondataavailable = (e) => stuecke.push(e.data);
  const gestoppt = new Promise((ok) => { rekorder.onstop = ok; });

  let bild = 0;
  const miss = () => {
    messer.getFloatTimeDomainData(werte);
    const laut = Math.sqrt(werte.reduce((s, w) => s + w * w, 0) / werte.length);
    beiPegel(Math.min(1, Math.sqrt(laut) * 1.8));  // Wurzel: auch leises Sprechen bewegt die Anzeige
    bild = requestAnimationFrame(miss);
  };
  rekorder.start();
  miss();

  const beende = async () => {
    cancelAnimationFrame(bild);
    if (rekorder.state !== "inactive") rekorder.stop();
    await gestoppt;
    strom.getTracks().forEach((t) => t.stop());
    void ctx.close();
  };
  return {
    abbrechen: () => void beende(),
    // null, wenn nichts zu hören war
    async fertig() {
      await beende();
      return alsWav(new Blob(stuecke, { type: rekorder.mimeType }));
    },
  };
}

// 16 kHz, mono, 16 Bit: unabhängig vom Aufnahmeformat des Browsers
async function alsWav(blob) {
  const roh = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(await blob.arrayBuffer());
  const kanaele = Array.from({ length: roh.numberOfChannels }, (_, i) => roh.getChannelData(i));
  const laenge = Math.min(roh.length, (HOECHSTDAUER / 1000) * RATE);
  const v = new DataView(new ArrayBuffer(44 + laenge * 2));
  const schreib = (pos, text) => [...text].forEach((c, i) => v.setUint8(pos + i, c.charCodeAt(0)));
  schreib(0, "RIFF"); v.setUint32(4, 36 + laenge * 2, true); schreib(8, "WAVEfmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  schreib(36, "data"); v.setUint32(40, laenge * 2, true);
  let spitze = 0;
  for (let i = 0; i < laenge; i++) {
    const w = Math.max(-1, Math.min(1, kanaele.reduce((s, k) => s + k[i], 0) / kanaele.length));
    spitze = Math.max(spitze, Math.abs(w));
    v.setInt16(44 + i * 2, w * 32767, true);
  }
  return spitze < STILLE ? null : new Blob([v], { type: "audio/wav" });
}

const alsBase64 = (blob) => new Promise((ok, nein) => {
  const leser = new FileReader();
  leser.onload = () => ok(leser.result.split(",")[1]);
  leser.onerror = nein;
  leser.readAsDataURL(blob);
});

/* ───────── Auswerten ───────── */

// Ergebnis: { gehoert, gewusst, grund } oder { fehler: "limit" | "konto" | "ausfall" }
export async function pruefe({ frage, erwartet, ton }) {
  const abbruch = new AbortController();
  const uhr = setTimeout(() => abbruch.abort(), ZEITLIMIT);
  try {
    const zugriff = await token();
    if (!zugriff) return { fehler: "konto" };
    const antwort = await fetch(ADRESSE, {
      method: "POST",
      headers: { Authorization: `Bearer ${zugriff}`, apikey: anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ frage, erwartet, ton: await alsBase64(ton) }),
      signal: abbruch.signal,
    });
    const daten = await antwort.json();
    if (antwort.ok && typeof daten.gewusst === "boolean") return daten;
    return { fehler: daten.error === "daily-limit" ? "limit" : antwort.status === 401 ? "konto" : "ausfall" };
  } catch {
    return { fehler: "ausfall" };
  } finally {
    clearTimeout(uhr);
  }
}
