"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { Route } from "next";
import {
  acceptAllCookies,
  OPEN_COOKIE_SETTINGS_EVENT,
  rejectNonEssentialCookies,
  saveConsentPreferences,
  useCookieConsent,
  type CookieConsentPreferences,
} from "@/lib/consent";

const subscribeNoop = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

export default function CookieConsentManager() {
  const isMounted = useIsMounted();
  const consent = useCookieConsent();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [draft, setDraft] = useState<CookieConsentPreferences>({
    analytics: false,
    marketing: false,
    thirdParty: false,
  });

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOpenSettings = () => {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setDraft({
        analytics: consent.analytics,
        marketing: consent.marketing,
        thirdParty: consent.thirdParty,
      });
      setIsSettingsOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(
        OPEN_COOKIE_SETTINGS_EVENT,
        handleOpenSettings,
      );
    };
  }, [consent.analytics, consent.marketing, consent.thirdParty]);

  useEffect(() => {
    if (!isSettingsOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSettingsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isSettingsOpen]);

  if (!isMounted) {
    return null;
  }

  const openFromBanner = () => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setDraft({
      analytics: consent.analytics,
      marketing: consent.marketing,
      thirdParty: consent.thirdParty,
    });
    setIsSettingsOpen(true);
  };

  const handleAcceptAll = () => {
    acceptAllCookies();
    setIsSettingsOpen(false);
  };

  const handleRejectNonEssential = () => {
    rejectNonEssentialCookies();
    setIsSettingsOpen(false);
  };

  const handleSavePreferences = () => {
    saveConsentPreferences(draft);
    setIsSettingsOpen(false);
  };

  return (
    <>
      {!consent.decided && !isSettingsOpen && (
        <aside
          className="srm-cookie-banner"
          role="region"
          aria-label="Cookie consent banner"
        >
          <div className="srm-cookie-banner-eyebrow">
            Privacy &amp; Cookie Preferences
          </div>
          <h2 className="srm-cookie-banner-title">
            Your privacy matters at SRM Global Hospitals
          </h2>
          <p className="srm-cookie-banner-desc">
            We use strictly necessary cookies to store your privacy selection and
            keep core site functions working. Optional analytics and third-party
            embeds (such as interactive maps and testimonial videos) remain off
            unless you opt in.
          </p>
          <div className="srm-cookie-banner-links">
            <Link href={"/cookie-policy" as Route}>Cookie Policy</Link>
            <Link href={"/privacy-policy" as Route}>Privacy Policy</Link>
          </div>
          <div className="srm-cookie-banner-actions">
            <button
              type="button"
              className="srm-cookie-btn srm-cookie-btn-primary"
              onClick={handleAcceptAll}
            >
              Accept All
            </button>
            <button
              type="button"
              className="srm-cookie-btn srm-cookie-btn-secondary"
              onClick={handleRejectNonEssential}
            >
              Reject Non-Essential
            </button>
            <button
              type="button"
              className="srm-cookie-btn srm-cookie-btn-ghost"
              onClick={openFromBanner}
            >
              Cookie Settings
            </button>
          </div>
        </aside>
      )}

      {isSettingsOpen && (
        <div
          className="srm-cookie-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsSettingsOpen(false);
            }
          }}
        >
          <div
            ref={modalRef}
            className="srm-cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="srm-cookie-modal-title"
          >
            <div className="srm-cookie-modal-header">
              <div>
                <h2
                  id="srm-cookie-modal-title"
                  className="srm-cookie-modal-title"
                >
                  Cookie Settings
                </h2>
                <p className="srm-cookie-modal-subtitle">
                  Manage your preferences for non-essential cookies and
                  third-party embeds. You can modify or withdraw consent at any
                  time.
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="srm-cookie-modal-close"
                aria-label="Close cookie settings"
                onClick={() => setIsSettingsOpen(false)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="srm-cookie-modal-body">
              <div className="srm-cookie-category">
                <div className="srm-cookie-category-head">
                  <h3 className="srm-cookie-category-name">
                    Strictly Necessary Cookies
                  </h3>
                  <span className="srm-cookie-badge-active">Always Active</span>
                </div>
                <p className="srm-cookie-category-desc">
                  Essential for core website navigation, security, and saving
                  your cookie consent selection (first-party preference cookie{" "}
                  <code>srm_cookie_consent</code>). These cannot be disabled.
                </p>
              </div>

              <div className="srm-cookie-category">
                <div className="srm-cookie-category-head">
                  <label
                    htmlFor="srm-consent-analytics"
                    className="srm-cookie-category-name"
                  >
                    Analytics Cookies
                  </label>
                  <span className="srm-cookie-switch">
                    <input
                      id="srm-consent-analytics"
                      type="checkbox"
                      role="switch"
                      aria-checked={draft.analytics}
                      checked={draft.analytics}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          analytics: e.target.checked,
                        }))
                      }
                    />
                    <span
                      className="srm-cookie-switch-track"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <p className="srm-cookie-category-desc">
                  Controls aggregated page performance and traffic insights via
                  Vercel Web Analytics. Does not load before your consent.
                </p>
              </div>

              <div className="srm-cookie-category">
                <div className="srm-cookie-category-head">
                  <label
                    htmlFor="srm-consent-marketing"
                    className="srm-cookie-category-name"
                  >
                    Marketing Cookies
                    <span className="srm-cookie-badge-unused">
                      Currently Not Active
                    </span>
                  </label>
                  <span className="srm-cookie-switch">
                    <input
                      id="srm-consent-marketing"
                      type="checkbox"
                      role="switch"
                      aria-checked={draft.marketing}
                      checked={draft.marketing}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          marketing: e.target.checked,
                        }))
                      }
                    />
                    <span
                      className="srm-cookie-switch-track"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <p className="srm-cookie-category-desc">
                  Reserved for future approved hospital outreach or advertising
                  measurement. No advertising pixels or marketing trackers are
                  currently deployed on this website.
                </p>
              </div>

              <div className="srm-cookie-category">
                <div className="srm-cookie-category-head">
                  <label
                    htmlFor="srm-consent-third-party"
                    className="srm-cookie-category-name"
                  >
                    Third-Party Tracking &amp; Embeds
                  </label>
                  <span className="srm-cookie-switch">
                    <input
                      id="srm-consent-third-party"
                      type="checkbox"
                      role="switch"
                      aria-checked={draft.thirdParty}
                      checked={draft.thirdParty}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          thirdParty: e.target.checked,
                        }))
                      }
                    />
                    <span
                      className="srm-cookie-switch-track"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <p className="srm-cookie-category-desc">
                  Allows loading external Google Maps embeds on the Contact page
                  and YouTube video testimonial thumbnails/embeds on the
                  homepage. When off, direct links and address details remain
                  available without contacting those providers.
                </p>
              </div>
            </div>

            <div className="srm-cookie-modal-footer">
              <Link
                href={"/cookie-policy" as Route}
                onClick={() => setIsSettingsOpen(false)}
                style={{
                  fontSize: "13px",
                  color: "var(--brand-deep)",
                  fontWeight: 600,
                  textDecoration: "underline",
                }}
              >
                Read Cookie Policy
              </Link>
              <div className="srm-cookie-modal-footer-actions">
                <button
                  type="button"
                  className="srm-cookie-btn srm-cookie-btn-secondary"
                  onClick={handleRejectNonEssential}
                >
                  Reject Non-Essential
                </button>
                <button
                  type="button"
                  className="srm-cookie-btn srm-cookie-btn-ghost"
                  onClick={handleSavePreferences}
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  className="srm-cookie-btn srm-cookie-btn-primary"
                  onClick={handleAcceptAll}
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
