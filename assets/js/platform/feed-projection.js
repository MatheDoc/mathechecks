const LERNBEREICH_ALIASES = {
  "differentialrechnung-ganzrationaler-funktionen": ["differentialrechnung"],
  "zufallsexperimente-und-wahrscheinlichkeiten": ["zufallsexperimente"],
};

const contentMetaPromiseByKey = new Map();

// Didaktische Kettenreihenfolge je Check (siehe docs/plattform/feed.md).
export const FEED_STEP_ORDER = {
  training: 1,
  test: 2,
  recall: 3,
  feynman: 4,
};

export const FEED_STEP_META = {
  training: {
    moduleKey: "training",
    type: "training",
    icon: "🏋️",
    iconStyle: "background:var(--mt-training-soft, var(--accent-soft));color:var(--mt-training, var(--accent));",
    badgeType: "training",
    badgeLabel: "Training",
    description: "Starte mit der nächsten Trainingsaufgabe für diesen Check.",
  },
  recall: {
    moduleKey: "recall",
    type: "recall",
    icon: "🧠",
    iconStyle: "background:var(--mt-recall-soft, var(--amber-soft));color:var(--mt-recall, var(--amber));",
    badgeType: "recall",
    badgeLabel: "Recall",
    description: "Prüfe jetzt, ob du die Kernideen aus dem Check abrufen kannst.",
  },
  feynman: {
    moduleKey: "feynman",
    type: "feynman",
    icon: "🎓",
    iconStyle: "background:var(--mt-feynman-soft, var(--teal-soft));color:var(--mt-feynman, var(--teal));",
    badgeType: "feynman",
    badgeLabel: "Feynman",
    description: "Erkläre den Check jetzt in eigenen Worten.",
  },
  test: {
    moduleKey: "test",
    type: "test",
    icon: "🎯",
    iconStyle: "background:var(--mt-test-soft, var(--accent-soft));color:var(--mt-test, var(--accent));",
    badgeType: "test",
    badgeLabel: "Test",
    description: "Beantworte die 10 Testfragen zu diesem Check.",
  },
};

const START_FEED_META = {
  moduleKey: "start",
  type: "start",
  icon: "🏠",
  iconStyle: "background:var(--accent-soft);color:var(--accent);",
  badgeType: "start",
  badgeLabel: "Übersicht",
  description: "",
};

function parseJsonScript(id, fallback) {
  try {
    return JSON.parse(document.getElementById(id)?.textContent || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function normalizeKey(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function stripTrailingPeriod(text) {
  return String(text || "").trim().replace(/[.。]\s*$/, "");
}

function buildGebietMeta(gebiete) {
  return Object.fromEntries(
    (Array.isArray(gebiete) ? gebiete : []).map((gebiet) => [gebiet.key, {
      group: gebiet.name,
      order: Number.isFinite(Number(gebiet.order)) ? Number(gebiet.order) : 999,
      icon: gebiet.icon,
      iconBg: gebiet.icon_bg,
      iconColor: gebiet.icon_color,
      color: gebiet.chip_color,
    }]),
  );
}

function buildCheckIndex(checks) {
  const index = new Map();

  const add = (rawKey, check) => {
    const key = normalizeKey(rawKey);
    if (!key || !check?.id) return;

    if (!index.has(key)) {
      index.set(key, []);
    }

    const list = index.get(key);
    if (!list.some((entry) => entry.id === check.id)) {
      list.push(check);
    }
  };

  (Array.isArray(checks) ? checks : []).forEach((entry) => {
    const checkId = String(entry?.check_id || "").trim();
    const label = String(entry?.["Ich kann"] || "").trim();
    const shortTitle = String(entry?.Schlagwort || "").trim();
    const numberValue = Number(entry?.Nummer);
    if (!checkId || !label) return;

    const check = {
      id: checkId,
      label,
      shortTitle,
      number: Number.isFinite(numberValue) ? numberValue : null,
    };

    add(entry?.Lernbereich, check);
    add(entry?.LernbereichAnzeigename, check);
  });

  return index;
}

function buildLernbereicheFromData(checks, gebiete, lernbereicheSource) {
  const gebietMeta = buildGebietMeta(gebiete);
  const checkIndex = buildCheckIndex(checks);
  const grouped = new Map();

  (Array.isArray(lernbereicheSource) ? lernbereicheSource : []).forEach((lernbereich) => {
    const meta = gebietMeta[lernbereich.gebiet];
    if (!meta) return;

    if (!grouped.has(lernbereich.gebiet)) {
      grouped.set(lernbereich.gebiet, {
        group: meta.group,
        order: meta.order,
        icon: meta.icon,
        iconBg: meta.iconBg,
        iconColor: meta.iconColor,
        items: [],
      });
    }

    const candidates = [
      lernbereich.slug,
      lernbereich.name,
      ...(LERNBEREICH_ALIASES[lernbereich.slug] || []),
    ]
      .map(normalizeKey)
      .filter(Boolean);

    const checksById = new Map();
    candidates.forEach((candidate) => {
      (checkIndex.get(candidate) || []).forEach((check) => {
        if (!checksById.has(check.id)) {
          checksById.set(check.id, check);
        }
      });
    });

    grouped.get(lernbereich.gebiet).items.push({
      id: lernbereich.slug,
      name: lernbereich.name,
      gebietKey: lernbereich.gebiet,
      gebietOrder: meta.order,
      color: meta.color,
      didacticOrder: lernbereich.didactic_order ?? null,
      checks: Array.from(checksById.values()),
    });
  });

  return Array.from(grouped.values())
    .map((group) => ({
      ...group,
      items: [...group.items].sort((left, right) => {
        const leftOrder = Number.isFinite(Number(left.didacticOrder)) ? Number(left.didacticOrder) : 999;
        const rightOrder = Number.isFinite(Number(right.didacticOrder)) ? Number(right.didacticOrder) : 999;
        if (leftOrder !== rightOrder) return leftOrder - rightOrder;
        return String(left.name || "").localeCompare(String(right.name || ""), "de");
      }),
    }))
    .sort((left, right) => {
      if (left.order !== right.order) return left.order - right.order;
      return String(left.group || "").localeCompare(String(right.group || ""), "de");
    });
}

function buildCheckMetaById(lernbereiche) {
  const map = new Map();

  lernbereiche.forEach((group) => {
    group.items.forEach((lb) => {
      lb.checks.forEach((check) => {
        if (map.has(check.id)) return;
        map.set(check.id, {
          checkId: check.id,
          label: check.label,
          shortTitle: check.shortTitle,
          number: check.number,
          lernbereichId: lb.id,
          lernbereichName: lb.name,
          gebietKey: lb.gebietKey,
          groupName: group.group,
        });
      });
    });
  });

  return map;
}

function buildLernbereichMetaById(lernbereiche) {
  const map = new Map();

  lernbereiche.forEach((group) => {
    group.items.forEach((lb) => {
      if (map.has(lb.id)) return;
      map.set(lb.id, {
        lernbereichId: lb.id,
        lernbereichName: lb.name,
        gebietKey: lb.gebietKey,
        groupName: group.group,
      });
    });
  });

  return map;
}

export function buildFeedContentMetaFromLernbereiche(lernbereiche) {
  return {
    checkMetaById: buildCheckMetaById(lernbereiche),
    lernbereichMetaById: buildLernbereichMetaById(lernbereiche),
  };
}

export async function loadFeedContentMeta({
  checksUrl = "/checks.json",
  gebieteScriptId,
  lernbereicheScriptId,
} = {}) {
  const cacheKey = `${checksUrl}|${gebieteScriptId || ""}|${lernbereicheScriptId || ""}`;
  if (!contentMetaPromiseByKey.has(cacheKey)) {
    contentMetaPromiseByKey.set(cacheKey, (async () => {
      const gebiete = parseJsonScript(gebieteScriptId, []);
      const lernbereicheSource = parseJsonScript(lernbereicheScriptId, []);

      let checks = [];
      const response = await fetch(checksUrl, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`checks.json konnte nicht geladen werden (${response.status})`);
      }
      checks = await response.json();

      const lernbereiche = buildLernbereicheFromData(checks, gebiete, lernbereicheSource);
      return buildFeedContentMetaFromLernbereiche(lernbereiche);
    })());
  }

  return contentMetaPromiseByKey.get(cacheKey);
}

export function formatCheckIndexLabel(checkMeta) {
  const number = Number(checkMeta?.number);
  return Number.isFinite(number) && number > 0 ? `${number}.` : "";
}

export function formatCheckShortTitle(checkMeta) {
  const shortTitle = String(checkMeta?.shortTitle || "").trim();
  return shortTitle || stripTrailingPeriod(checkMeta?.label || "");
}

function formatCompactCheckTitle(checkMeta) {
  const shortTitle = formatCheckShortTitle(checkMeta);
  const number = Number(checkMeta?.number);
  return Number.isFinite(number) && number > 0 ? `${number} ${shortTitle}` : shortTitle;
}

function buildModuleHref(gebietKey, lernbereichId, moduleKey, params = null) {
  const query = params ? `?${params.toString()}` : "";
  const base = `/lernbereiche/${encodeURIComponent(gebietKey)}/${encodeURIComponent(lernbereichId)}/`;
  // Feed-Schritt „start“ führt auf die Übersicht des Lernbereichs (Ordner-URL).
  if (moduleKey === "start") return `${base}${query}`;
  return `${base}${moduleKey}.html${query}`;
}

function buildCheckActionHref(checkMeta, stepKey) {
  const stepMeta = FEED_STEP_META[stepKey];
  if (!checkMeta || !stepMeta?.moduleKey) return "";

  return buildModuleHref(
    checkMeta.gebietKey,
    checkMeta.lernbereichId,
    stepMeta.moduleKey,
    new URLSearchParams({ check_id: checkMeta.checkId }),
  );
}

async function loadActiveSession(supabase) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("learning_sessions")
    .select("id, started_at")
    .eq("status", "active")
    .order("started_at", { ascending: false })
    .limit(1);

  if (error) throw error;
  return Array.isArray(data) ? data[0] || null : null;
}

async function loadFeedRecommendation(supabase, sessionId) {
  if (!supabase || !sessionId) return null;

  const { data, error } = await supabase.rpc("get_feed_recommendation", {
    p_session_id: sessionId,
  });

  if (error) throw error;
  return Array.isArray(data) ? data[0] || null : null;
}


function createFeedItem({
  kind,
  type,
  href,
  activityKey,
  icon,
  iconStyle,
  titleText,
  checkIndexLabel = "",
  checkKeyword = "",
  lernbereichText = "",
  descText,
  badges,
  primaryBadge,
}) {
  return {
    kind,
    type,
    href,
    activityKey,
    icon,
    iconStyle,
    titleText,
    checkIndexLabel,
    checkKeyword,
    lernbereichText,
    descText,
    badges,
    primaryBadge,
  };
}

function buildCheckFeedItem(contentMeta, entry) {
  const stepKey = String(entry?.activity_type || "").trim();
  const stepMeta = FEED_STEP_META[stepKey];
  const checkMeta = contentMeta?.checkMetaById?.get(entry?.check_id);
  if (!stepMeta || !checkMeta) return null;

  const href = buildCheckActionHref(checkMeta, stepKey);
  if (!href) return null;

  const primaryBadge = { label: stepMeta.badgeLabel, type: stepMeta.badgeType };
  return createFeedItem({
    kind: "check",
    type: stepMeta.type,
    href,
    activityKey: `check:${checkMeta.checkId}:${stepKey}`,
    icon: stepMeta.icon,
    iconStyle: stepMeta.iconStyle,
    titleText: formatCompactCheckTitle(checkMeta),
    checkIndexLabel: formatCheckIndexLabel(checkMeta),
    checkKeyword: formatCheckShortTitle(checkMeta),
    lernbereichText: checkMeta.lernbereichName || "",
    descText: "",
    badges: [primaryBadge],
    primaryBadge,
  });
}

function buildLernbereichFeedItem(contentMeta, entry) {
  const lernbereichMeta = contentMeta?.lernbereichMetaById?.get(entry?.lernbereich_slug);
  const activityType = String(entry?.activity_type || "").trim();
  if (!lernbereichMeta || activityType !== "start") return null;

  const primaryBadge = { label: START_FEED_META.badgeLabel, type: START_FEED_META.badgeType };
  return createFeedItem({
    kind: "session-activity",
    type: activityType,
    href: buildModuleHref(lernbereichMeta.gebietKey, lernbereichMeta.lernbereichId, activityType),
    activityKey: entry.activity_key,
    icon: START_FEED_META.icon,
    iconStyle: START_FEED_META.iconStyle,
    titleText: lernbereichMeta.lernbereichName,
    descText: "",
    badges: [primaryBadge],
    primaryBadge,
  });
}

function buildRecommendationFeedItem(contentMeta, recommendation) {
  if (!recommendation?.activity_key) return null;
  return recommendation.check_id
    ? buildCheckFeedItem(contentMeta, recommendation)
    : buildLernbereichFeedItem(contentMeta, recommendation);
}

export async function loadFeedAttentionSummary({ supabase } = {}) {
  if (!supabase) {
    return { overdueCount: 0, dueCount: 0, totalCount: 0 };
  }

  const activeSession = await loadActiveSession(supabase);
  let overdueCount = 0;
  let dueCount = 0;

  if (activeSession?.id) {
    // Badge = Tagesziel minus heute erledigte Session-Aktivitäten (serverseitig, Europe/Berlin).
    const { data, error } = await supabase.rpc("feed_attention_summary", {
      p_session_id: activeSession.id,
    });
    if (error) throw error;

    const summaryRow = Array.isArray(data) ? data[0] || null : data || null;
    overdueCount = Math.max(0, Number(summaryRow?.overdue_count) || 0);
    dueCount = Math.max(0, Number(summaryRow?.due_count) || 0);
  }

  return {
    overdueCount,
    dueCount,
    totalCount: overdueCount + dueCount,
  };
}

export async function loadFeedProjection({
  supabase,
  contentMeta,
  limit = Infinity,
} = {}) {
  if (!supabase || !contentMeta) {
    return { activeSession: null, items: [], source: "empty" };
  }

  const activeSession = await loadActiveSession(supabase);
  let items = [];
  let source = "empty";

  if (activeSession?.id) {
    const recommendation = await loadFeedRecommendation(supabase, activeSession.id);
    const currentItem = buildRecommendationFeedItem(contentMeta, recommendation);
    if (currentItem) {
      items = [currentItem];
      source = "session";
    }
  }

  return {
    activeSession,
    items: items.slice(0, limit),
    source,
  };
}
