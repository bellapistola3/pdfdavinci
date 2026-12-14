/**
 * Privacy-respecting event hook.
 * No vendor script is loaded until the owner sets NEXT_PUBLIC_PLAUSIBLE_DOMAIN
 * and the visitor has allowed analytics. File names, sizes, page counts and
 * document text are never accepted by this function.
 */

type EventName =
  | 'tool_view'
  | 'file_selected'
  | 'tool_started'
  | 'tool_succeeded'
  | 'tool_failed'
  | 'download_clicked'
  | 'chain_clicked'
  | 'lang_switch'
  | 'consent_choice';

const ALLOWED = new Set(['tool', 'count', 'ms', 'from', 'to', 'choice', 'lang']);

export function track(event: EventName, props: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  const safe: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!ALLOWED.has(key)) continue;
    if (typeof value === 'string' && value.length > 40) continue;
    safe[key] = value;
  }

  let analyticsAllowed = false;
  try {
    const saved = window.localStorage.getItem('pdfdavinci_consent_v1');
    if (saved) analyticsAllowed = Boolean(JSON.parse(saved).analytics);
  } catch {
    analyticsAllowed = false;
  }
  if (!analyticsAllowed) return;

  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausible = (window as Window & { plausible?: (name: string, options?: { props: Record<string, string | number> }) => void }).plausible;
  if (domain && typeof plausible === 'function') {
    plausible(event, { props: safe });
  }
}
