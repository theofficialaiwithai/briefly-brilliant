// Phase A: the kit is gated on screen only. Nothing is saved or emailed until Phase B,
// so keep VITE_FREE_KIT off in production until then.
export const FREE_KIT_ENABLED = import.meta.env.VITE_FREE_KIT === "true";

export const OPEN_MATCHES = 3;

const LEAD_KEY = "kitLead";

export type KitLead = { email: string; followUps: boolean };

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function saveKitLead(lead: KitLead) {
  try {
    sessionStorage.setItem(LEAD_KEY, JSON.stringify(lead));
  } catch {
    /* no-op */
  }
}

export function loadKitLead(): KitLead | null {
  try {
    const raw = sessionStorage.getItem(LEAD_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.email === "string" ? { email: parsed.email, followUps: Boolean(parsed.followUps) } : null;
  } catch {
    return null;
  }
}

export function clearKitLead() {
  try {
    sessionStorage.removeItem(LEAD_KEY);
  } catch {
    /* no-op */
  }
}

export function isGated(
  matchCount: number,
  signedIn: boolean,
  lead: KitLead | null,
  enabled: boolean = FREE_KIT_ENABLED,
) {
  return enabled && !signedIn && !lead && matchCount > OPEN_MATCHES;
}

export function splitMatches<T>(items: T[], gated: boolean): { open: T[]; locked: T[] } {
  return gated
    ? { open: items.slice(0, OPEN_MATCHES), locked: items.slice(OPEN_MATCHES) }
    : { open: items, locked: [] };
}
