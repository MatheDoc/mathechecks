function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeTagName(tagName) {
  const value = String(tagName || "span").toLowerCase();
  return /^[a-z][a-z0-9-]*$/.test(value) ? value : "span";
}

function normalizeClassName(parts) {
  return parts
    .filter((part) => typeof part === "string" && part.trim())
    .join(" ")
    .trim();
}

export function formatCheckNumber(rawNumber, fallback = "-") {
  const numeric = Number(rawNumber);
  if (Number.isFinite(numeric)) {
    return String(numeric).padStart(2, "0");
  }
  const text = String(rawNumber || "").trim();
  return text || fallback;
}

export function buildCheckBadgeText(numberText, prefix = "Check") {
  const nummer = String(numberText || "").trim();
  const pre = String(prefix || "").trim();
  if (!nummer) return pre;
  if (!pre) return nummer;
  return `${pre} ${nummer}`;
}

function renderCheckBadgeMarkup({ badgeClassName, badgeText, prefix, numberText }) {
  const pre = String(prefix || "").trim();
  const nummer = String(numberText || "").trim();

  return `<span class="${escapeHtml(badgeClassName)}" aria-label="${escapeHtml(badgeText)}">${pre ? `<span class="check-card__badge-prefix">${escapeHtml(pre)}</span>` : ""
    }${nummer ? `<span class="check-card__badge-number">${escapeHtml(nummer)}</span>` : ""}</span>`;
}

export function renderCheckMetaRowMarkup({
  numberText,
  titleText,
  prefix = "Check",
  tone = "",
  rowClass = "",
  badgeClass = "",
  titleClass = "",
  titleTag = "span",
}) {
  const tagName = sanitizeTagName(titleTag);
  const rowClassName = normalizeClassName(["check-card__header-left", rowClass]);
  const toneBadgeClass = tone ? `check-card__badge--${tone}` : "";
  const toneTitleClass = tone ? `check-card__title--${tone}` : "";
  const badgeClassName = normalizeClassName(["check-card__badge", toneBadgeClass, badgeClass]);
  const titleClassName = normalizeClassName(["check-card__title", toneTitleClass, titleClass]);
  const badgeText = buildCheckBadgeText(numberText, prefix);
  const badgeMarkup = renderCheckBadgeMarkup({ badgeClassName, badgeText, prefix, numberText });

  return `<div class="${escapeHtml(rowClassName)}">${badgeMarkup}<${tagName} class="${escapeHtml(titleClassName)}">${escapeHtml(
    titleText || ""
  )}</${tagName}></div>`;
}

export function createCheckMetaRowNode(options) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = renderCheckMetaRowMarkup(options);
  return wrapper.firstElementChild;
}

/* ─── Quote-Abzeichen im Kartenkopf (Training, Test, Recall, Feynman) ─── */

// Kurzer Tooltip: was die Zahl ist bzw. warum noch „–“ dasteht (Quote nur mit Konto, docs/glossary.md).
function rateBadgeLabel(name, rate) {
  return rate === null || !Number.isFinite(rate)
    ? `${name}: noch keine (mit Konto, nach dem ersten Versuch)`
    : `${name}: ${Math.round(rate)}\u00a0% (jüngste Versuche zählen stärker)`;
}

export function renderRateBadgeMarkup(name) {
  const label = escapeHtml(rateBadgeLabel(name, null));
  return `<span class="check-card__rate-badge" data-rate-name="${escapeHtml(name)}" title="${label}" aria-label="${label}">–</span>`;
}

/** Setzt die Quote im Abzeichen. rate = Zahl (0–100) oder null. */
export function updateRateBadge(badgeEl, rate) {
  if (!badgeEl) return;
  const hasRate = rate !== null && Number.isFinite(rate);
  badgeEl.textContent = hasRate ? `${Math.round(rate)}\u00a0%` : "–";
  if (hasRate) badgeEl.setAttribute("data-has-rate", "true");
  else badgeEl.removeAttribute("data-has-rate");
  const label = rateBadgeLabel(badgeEl.dataset.rateName || "Quote", hasRate ? rate : null);
  badgeEl.title = label;
  badgeEl.setAttribute("aria-label", label);
}
