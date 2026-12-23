const MAX_SHARED_OPTIONS = 12;

/**
 * Builds a shareable URL containing the current option labels as ?options=A,B,C.
 */
export function buildShareUrl(options) {
  if (typeof window === 'undefined') return '';

  const labels = options
    .map((item) => (typeof item === 'string' ? item : item.label))
    .map((label) => label.trim())
    .filter(Boolean)
    .slice(0, MAX_SHARED_OPTIONS);

  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  if (labels.length === 0) {
    return baseUrl;
  }

  const encoded = labels.map((label) => encodeURIComponent(label)).join(',');
  return `${baseUrl}?options=${encoded}`;
}

/**
 * Extracts and sanitizes option labels from the current URL query string.
 */
export function getOptionsFromUrl() {
  if (typeof window === 'undefined') return [];

  const search = window.location.search;
  if (!search) return [];

  // Parse raw 'options' segment so literal commas separate items while %2C stays intact
  const rawMatch = search.match(/[?&]options=([^&]*)/);
  if (!rawMatch || !rawMatch[1]) return [];

  const rawValue = rawMatch[1].replace(/\+/g, ' ');
  const seen = new Set();
  const parsed = [];

  for (const part of rawValue.split(',')) {
    let decoded = '';
    try {
      decoded = decodeURIComponent(part).trim();
    } catch {
      decoded = part.trim();
    }

    if (!decoded) continue;
    const normalized = decoded.toLowerCase();
    if (seen.has(normalized)) continue;

    seen.add(normalized);
    parsed.push(decoded);

    if (parsed.length >= MAX_SHARED_OPTIONS) break;
  }

  return parsed;
}

/**
 * Copies the generated share URL to the clipboard with a fallback for older contexts.
 */
export async function copyShareUrl(options) {
  const url = buildShareUrl(options);
  if (!url) return false;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return url;
    } catch {
      // Fallback below
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = url;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    return url;
  } finally {
    document.body.removeChild(textarea);
  }
}
