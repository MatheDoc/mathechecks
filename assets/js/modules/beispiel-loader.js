function getBeispielContext(check) {
  const nummer = String(Number(check?.Nummer) || 0).padStart(2, "0");
  const sammlung = String(check?.Sammlung || "").trim();
  const gebiet = String(check?.Gebiet || "").trim();
  const lernbereich = String(check?.Lernbereich || "").trim();

  if (!sammlung || !gebiet || !lernbereich) return null;
  return { nummer, sammlung, gebiet, lernbereich };
}

function buildBeispielUrl(context) {
  return `/lernbereiche/${context.gebiet}/${context.lernbereich}/beispiele/${context.nummer}-${context.sammlung}.html`;
}

export async function fetchBeispielHtml(check, cache = null) {
  const context = getBeispielContext(check);
  if (!context) return "";

  const cacheKey = `${context.gebiet}/${context.lernbereich}/${context.nummer}-${context.sammlung}`;
  if (cache?.has(cacheKey)) return cache.get(cacheKey);

  try {
    const response = await fetch(buildBeispielUrl(context));
    if (response.ok) {
      const html = (await response.text()).trim();
      if (html) {
        if (cache) cache.set(cacheKey, html);
        return html;
      }
    }
  } catch {
    // Kein Beispiel erreichbar: leer zurückgeben.
  }

  if (cache) cache.set(cacheKey, "");
  return "";
}