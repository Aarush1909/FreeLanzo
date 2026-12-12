// Portfolio URLs are user-provided, not endorsed or verified by FreeLanzo.
export function safeExternalUrl(value) {
  if (typeof value !== "string" || value.length > 500 || !/^https:\/\//i.test(value) || /[\s\\]/.test(value)) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
