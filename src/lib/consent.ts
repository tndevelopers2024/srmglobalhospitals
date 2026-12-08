"use client";

import { useSyncExternalStore } from "react";

export const CONSENT_COOKIE_NAME = "srm_cookie_consent";
export const CONSENT_STORAGE_KEY = "srm_cookie_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

export const CONSENT_UPDATED_EVENT = "srm:consent-updated";
export const OPEN_COOKIE_SETTINGS_EVENT = "srm:open-cookie-settings";

export type CookieConsentPreferences = {
  analytics: boolean;
  marketing: boolean;
  thirdParty: boolean;
};

export type CookieConsentState = {
  version: number;
  decided: boolean;
  updatedAt: string;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  thirdParty: boolean;
};

export const DEFAULT_CONSENT: CookieConsentState = Object.freeze({
  version: CONSENT_VERSION,
  decided: false,
  updatedAt: "",
  necessary: true,
  analytics: false,
  marketing: false,
  thirdParty: false,
});

let cachedRaw: string | null = null;
let cachedState: CookieConsentState = DEFAULT_CONSENT;

function parseConsentString(raw: string | null): CookieConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      parsed.version !== CONSENT_VERSION
    ) {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      decided: Boolean(parsed.decided),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      thirdParty: Boolean(parsed.thirdParty),
    };
  } catch {
    return null;
  }
}

function readRawFromCookie(): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${CONSENT_COOKIE_NAME}=`;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      try {
        return decodeURIComponent(part.slice(prefix.length));
      } catch {
        return null;
      }
    }
  }
  return null;
}

function readRawFromStorage(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeRawToCookie(serialized: string, maxAge = CONSENT_MAX_AGE_SECONDS): void {
  if (typeof document === "undefined") return;
  const secureFlag =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
    serialized,
  )}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secureFlag}`;
}

export function getConsentSnapshot(): CookieConsentState {
  if (typeof window === "undefined") return DEFAULT_CONSENT;

  const raw = readRawFromCookie() ?? readRawFromStorage();
  if (raw === cachedRaw) {
    return cachedState;
  }

  cachedRaw = raw;
  const parsed = parseConsentString(raw);
  cachedState = parsed ?? DEFAULT_CONSENT;
  return cachedState;
}

function getServerSnapshot(): CookieConsentState {
  return DEFAULT_CONSENT;
}

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const handleUpdate = () => callback();
  window.addEventListener(CONSENT_UPDATED_EVENT, handleUpdate);
  window.addEventListener("storage", handleUpdate);

  return () => {
    window.removeEventListener(CONSENT_UPDATED_EVENT, handleUpdate);
    window.removeEventListener("storage", handleUpdate);
  };
}

export function useCookieConsent(): CookieConsentState {
  return useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerSnapshot,
  );
}

const subscribeNoop = () => () => {};

/**
 * Hydration-safe hook: matches `DEFAULT_CONSENT` during SSR and initial hydration,
 * then resolves to the visitor's persisted consent state on the client.
 */
export function useHydratedConsent(): {
  mounted: boolean;
  consent: CookieConsentState;
} {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const consent = useCookieConsent();
  return {
    mounted,
    consent: mounted ? consent : DEFAULT_CONSENT,
  };
}

export function saveConsentPreferences(
  prefs: CookieConsentPreferences,
): CookieConsentState {
  const next: CookieConsentState = {
    version: CONSENT_VERSION,
    decided: true,
    updatedAt: new Date().toISOString(),
    necessary: true,
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    thirdParty: Boolean(prefs.thirdParty),
  };

  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedState = next;

  writeRawToCookie(serialized);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
    } catch {
      // Storage may be restricted in private browsing; cookie remains authoritative.
    }
    window.dispatchEvent(new CustomEvent(CONSENT_UPDATED_EVENT, { detail: next }));
  }

  return next;
}

export function acceptAllCookies(): CookieConsentState {
  return saveConsentPreferences({
    analytics: true,
    marketing: true,
    thirdParty: true,
  });
}

export function rejectNonEssentialCookies(): CookieConsentState {
  return saveConsentPreferences({
    analytics: false,
    marketing: false,
    thirdParty: false,
  });
}

export function resetConsentPreferences(): void {
  cachedRaw = null;
  cachedState = DEFAULT_CONSENT;
  writeRawToCookie("", 0);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Ignore storage access restrictions.
    }
    window.dispatchEvent(
      new CustomEvent(CONSENT_UPDATED_EVENT, { detail: DEFAULT_CONSENT }),
    );
  }
}

export function openCookiePreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
