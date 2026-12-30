export const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
export const attributionKeys = [
  ...campaignKeys,
  "entry_path",
  "referring_host",
  "form_path",
] as const;
type Attribution = Partial<Record<(typeof attributionKeys)[number], string>>;
const storageKey = "gll.entry.v1";

export function trackingAllowed() {
  return (
    navigator.doNotTrack !== "1" &&
    !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
  );
}

function safeLabel(value: string | null) {
  if (!value || !/^[a-z0-9 _.-]{1,100}$/i.test(value) || /\d{9,}/.test(value)) return "";
  return value.trim();
}

export function leadSource(): Attribution {
  if (!trackingAllowed()) return {};
  const path = /^\/[a-z0-9/-]{0,118}$/i.test(location.pathname) ? location.pathname : "/";
  const query = new URLSearchParams(location.search);
  const entry: Attribution = { entry_path: path };
  for (const key of campaignKeys) {
    const value = safeLabel(query.get(key));
    if (value) entry[key] = value;
  }
  if (query.has("gclid")) {
    entry.utm_source ||= "google";
    entry.utm_medium ||= "cpc";
  }
  if (query.has("fbclid")) entry.utm_source ||= "facebook";
  try {
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host !== location.hostname && safeLabel(host)) entry.referring_host = host;
    }
  } catch {
    /* Ignore a malformed referrer. */
  }
  try {
    const previous: Attribution = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    if (
      !entry.utm_source &&
      !entry.utm_campaign &&
      (!entry.referring_host || entry.referring_host === previous?.referring_host) &&
      previous?.entry_path &&
      /^\/[a-z0-9/-]{0,118}$/i.test(previous.entry_path)
    ) {
      entry.entry_path = previous.entry_path;
      for (const key of [...campaignKeys, "referring_host"] as const) {
        const value = safeLabel(previous[key] || "");
        if (value) entry[key] = value;
      }
    }
  } catch {
    /* Storage can be disabled. The form still works. */
  }
  if (!entry.utm_source && entry.referring_host) {
    entry.utm_source = /(^|\.)instagram\.com$/.test(entry.referring_host)
      ? "instagram"
      : entry.referring_host;
    entry.utm_medium ||= "referral";
  }
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(entry));
  } catch {
    /* Private browsing */
  }
  return { ...entry, form_path: path };
}
