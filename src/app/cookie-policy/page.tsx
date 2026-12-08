import "@/styles/legal.css";

import Link from "next/link";
import type { Route } from "next";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLdScriptProps } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import {
  CookiePolicyControls,
  LegalPageLayout,
  type LegalTocItem,
} from "@/components/compliance";

export const metadata = createMetadata({
  title: "Cookie Policy (Draft)",
  description:
    "Draft Cookie Policy detailing essential cookies, consent-gated analytics, third-party map and video embeds, retention periods, and preference management for SRM Global Hospitals.",
  path: "/cookie-policy",
});

const TOC: LegalTocItem[] = [
  { id: "what-are-cookies", label: "1. What Cookies & Browser Storage Are" },
  { id: "consent-controls", label: "2. Manage or Withdraw Your Cookie Consent" },
  { id: "categories", label: "3. Cookie Categories Used on This Website" },
  { id: "inventory", label: "4. Verified Cookies, Storage & Third-Party Services" },
  { id: "browser-controls", label: "5. Managing Cookies in Your Browser" },
  { id: "contact", label: "6. Cookie & Privacy Enquiries" },
];

export default function CookiePolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        {...jsonLdScriptProps(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Cookie Policy", path: "/cookie-policy" },
          ]),
        )}
      />
      <LegalPageLayout
        title="Cookie Policy"
        subtitle="Draft cookie and tracking notice explaining essential storage, consent-gated Vercel Web Analytics, third-party embeds, and how you can accept, reject, or withdraw consent at any time."
        currentPath="/cookie-policy"
        toc={TOC}
      >
        <section id="what-are-cookies" className="legal-section">
          <h2>1. What Cookies &amp; Browser Storage Are</h2>
          <p>
            Cookies and browser local storage are small data files placed on
            your device to remember preferences and support website features.
            Non-essential cookies, optional analytics scripts, and third-party
            media/map embeds are disabled on this website until you give
            explicit consent.
          </p>
        </section>

        <section id="consent-controls" className="legal-section">
          <h2>2. Manage or Withdraw Your Cookie Consent</h2>
          <p>
            You can review your current selections, update individual categories,
            or withdraw all non-essential consent at any time below or via the{" "}
            <strong>Cookie Preferences</strong> link in the website footer.
          </p>
          <CookiePolicyControls />
        </section>

        <section id="categories" className="legal-section">
          <h2>3. Cookie Categories Explained</h2>
          <ul>
            <li>
              <strong>Strictly Necessary Cookies (Always Active):</strong>{" "}
              Required for essential site behavior and saving your privacy
              consent decision. Core hospital browsing, phone links, and appointment
              forms continue to function without optional cookies.
            </li>
            <li>
              <strong>Analytics Cookies (Optional — Off Before Consent):</strong>{" "}
              Controls loading of Vercel Web Analytics (
              <code>@vercel/analytics/react</code>), which measures aggregated
              page views and performance vitals only after you opt in.
            </li>
            <li>
              <strong>
                Marketing &amp; Advertising Cookies (Optional — Currently Not
                Active):
              </strong>{" "}
              This website does <strong>not</strong> currently load Google Ads,
              Meta Pixel, or third-party advertising trackers. This category
              remains disabled by default and is included solely for transparent
              future governance if approved by management.
            </li>
            <li>
              <strong>
                Third-Party Tracking &amp; External Embeds (Optional — Off
                Before Consent):
              </strong>{" "}
              Controls loading of external Google Maps embeds on{" "}
              <code>/contact-us/</code> and YouTube privacy-enhanced video
              thumbnails/players (<code>youtube-nocookie.com</code> /{" "}
              <code>i.ytimg.com</code>) on the homepage.
            </li>
          </ul>
        </section>

        <section id="inventory" className="legal-section">
          <h2>4. Verified Cookies, Storage &amp; Third-Party Services</h2>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Name / Service</th>
                  <th>Category</th>
                  <th>Purpose</th>
                  <th>Retention / Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>srm_cookie_consent</code> (Cookie &amp; LocalStorage)
                  </td>
                  <td>Strictly Necessary</td>
                  <td>
                    Stores your cookie consent choices and decision timestamp so
                    preferences persist across visits.
                  </td>
                  <td>Up to 180 days (or until cleared/withdrawn)</td>
                </tr>
                <tr>
                  <td>
                    Vercel Web Analytics (<code>va.vercel-scripts.com</code>)
                  </td>
                  <td>Analytics (Optional)</td>
                  <td>
                    Aggregated, cookieless/privacy-focused traffic and web
                    vitals measurement when opted in.
                  </td>
                  <td>
                    Loaded only after consent.{" "}
                    <span className="legal-placeholder">
                      [CONFIRMATION REQUIRED: Verify Vercel Analytics plan
                      retention settings with IT.]
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>Google Maps Interactive Embed</td>
                  <td>Third-Party Embeds (Optional)</td>
                  <td>
                    Displays the interactive hospital location map on{" "}
                    <code>/contact-us/</code> when enabled.
                  </td>
                  <td>
                    Blocked before consent; subject to Google&apos;s cookie and
                    retention terms once enabled.
                  </td>
                </tr>
                <tr>
                  <td>
                    YouTube Privacy-Enhanced Video (
                    <code>youtube-nocookie.com</code> / <code>i.ytimg.com</code>
                    )
                  </td>
                  <td>Third-Party Embeds (Optional)</td>
                  <td>
                    Loads patient testimonial video thumbnails and embedded
                    playback on the homepage when enabled.
                  </td>
                  <td>
                    Blocked before consent; subject to Google/YouTube cookie
                    terms once enabled.
                  </td>
                </tr>
                <tr>
                  <td>Marketing / Advertising Pixels</td>
                  <td>Marketing (Optional)</td>
                  <td>None currently installed or active on this website.</td>
                  <td>Not active.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Note: Clicking external outbound links such as WhatsApp (
            <code>wa.me</code>), Online Registration (
            <code>srmglobalhospital.srmist.edu.in</code>), or SRM Rehab (
            <code>srmrehab.com</code>) navigates you away from this website to
            external sites governed by their own cookie and privacy policies.
          </p>
        </section>

        <section id="browser-controls" className="legal-section">
          <h2>5. Managing Cookies in Your Browser</h2>
          <p>
            In addition to our on-site Cookie Settings panel, you can block or
            delete cookies directly through your browser&apos;s privacy settings
            (Chrome, Safari, Firefox, Edge). Clearing site cookies will also
            reset your saved <code>srm_cookie_consent</code> choice and display
            the consent banner again on your next visit.
          </p>
        </section>

        <section id="contact" className="legal-section">
          <h2>6. Cookie &amp; Privacy Enquiries</h2>
          <p>
            For questions about cookies or tracking technologies, review our{" "}
            <Link href={"/privacy-policy" as Route}>Privacy Policy</Link> or
            contact {siteConfig.legalName} at{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
}
