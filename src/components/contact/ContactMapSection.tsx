"use client";

import {
  openCookiePreferences,
  saveConsentPreferences,
  useHydratedConsent,
} from "@/lib/consent";

const MAPS_EXTERNAL_URL =
  "https://www.google.com/maps/search/?api=1&query=SRM+Global+Hospitals+Potheri+Kattankulathur";

export default function ContactMapSection() {
  const { mounted, consent } = useHydratedConsent();

  return (
    <div className="contact-map-card" id="hospital-location">
      <div className="contact-map-frame-wrapper">
        {mounted && consent.thirdParty ? (
          <iframe
            loading="lazy"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.823970188229!2d80.04541807491434!3d12.822996387478918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f769375a3f4f%3A0x4cb1f924f10a9298!2sSRM%20Global%20Hospitals!5e1!3m2!1sen!2sin!4v1791520835763!5m2!1sen!2sin"
            title="SRM Global Hospitals Location Map"
            aria-label="SRM Global Hospitals Map"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="srm-embed-consent-card">
            <div className="srm-embed-consent-icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="srm-embed-consent-title">
              Interactive Google Map Disabled by Cookie Settings
            </h3>
            <p className="srm-embed-consent-text">
              SRM Global Hospitals Pvt Ltd, Mahatma Gandhi Rd, Potheri, SRM
              Nagar, Kattankulathur, Tamil Nadu 603 203. Loading the interactive
              map sends technical request data to Google Maps.
            </p>
            <div className="srm-embed-consent-actions">
              <button
                type="button"
                className="srm-cookie-btn srm-cookie-btn-primary"
                onClick={() =>
                  saveConsentPreferences({
                    analytics: consent.analytics,
                    marketing: consent.marketing,
                    thirdParty: true,
                  })
                }
              >
                Enable &amp; Load Map
              </button>
              <button
                type="button"
                className="srm-cookie-btn srm-cookie-btn-secondary"
                onClick={openCookiePreferences}
              >
                Cookie Settings
              </button>
              <a
                href={MAPS_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="srm-cookie-btn srm-cookie-btn-ghost"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
