"use client";

import {
  openCookiePreferences,
  rejectNonEssentialCookies,
  useCookieConsent,
} from "@/lib/consent";

export default function CookiePolicyControls() {
  const consent = useCookieConsent();

  return (
    <div className="legal-interactive-box">
      <h3 style={{ marginTop: 0 }}>Your Current Cookie Preferences</h3>
      <p style={{ fontSize: "14px", marginBottom: "14px" }}>
        {consent.decided
          ? `Last updated: ${
              consent.updatedAt
                ? new Date(consent.updatedAt).toLocaleString()
                : "Saved"
            }.`
          : "You have not saved a cookie preference yet; all optional categories remain disabled by default."}
      </p>

      <div className="legal-status-grid">
        <div className="legal-status-pill">
          <span>Strictly Necessary</span>
          <span className="srm-cookie-badge-active">Always Active</span>
        </div>
        <div className="legal-status-pill">
          <span>Analytics (Vercel)</span>
          <strong>{consent.analytics ? "Enabled" : "Disabled"}</strong>
        </div>
        <div className="legal-status-pill">
          <span>Marketing (None Active)</span>
          <strong>{consent.marketing ? "Enabled" : "Disabled"}</strong>
        </div>
        <div className="legal-status-pill">
          <span>Third-Party Embeds</span>
          <strong>{consent.thirdParty ? "Enabled" : "Disabled"}</strong>
        </div>
      </div>

      <div className="legal-interactive-actions">
        <button
          type="button"
          className="srm-cookie-btn srm-cookie-btn-primary"
          onClick={openCookiePreferences}
        >
          Manage Cookie Preferences
        </button>
        <button
          type="button"
          className="srm-cookie-btn srm-cookie-btn-secondary"
          onClick={() => rejectNonEssentialCookies()}
        >
          Withdraw Non-Essential Consent
        </button>
      </div>
    </div>
  );
}
