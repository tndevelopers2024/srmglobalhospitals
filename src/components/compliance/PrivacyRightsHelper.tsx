"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";

type RequestType =
  | "Access to Personal Data"
  | "Correction / Updating of Personal Data"
  | "Erasure / Deletion of Personal Data"
  | "Withdrawal of Consent"
  | "Parent / Guardian Inquiry for Minor's Data"
  | "General Privacy Grievance";

export default function PrivacyRightsHelper() {
  const [requestType, setRequestType] = useState<RequestType>(
    "Access to Personal Data",
  );
  const [requesterName, setRequesterName] = useState("");
  const [contactChannel, setContactChannel] = useState("");
  const [details, setDetails] = useState("");
  const [preparedBody, setPreparedBody] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handlePrepare = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const bodyText = [
      `Privacy / DPDP Act Request Type: ${requestType}`,
      `Requester Name: ${requesterName.trim()}`,
      `Preferred Reply Contact (Email or Phone): ${contactChannel.trim()}`,
      `Request Details (without sensitive medical reports): ${details.trim() || "N/A"}`,
      "",
      "Submitted via SRM Global Hospitals Privacy Rights Request Helper.",
    ].join("\n");
    setPreparedBody(bodyText);
    setCopied(false);
  };

  const mailtoHref = preparedBody
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        `[Privacy Request] ${requestType} - SRM Global Hospitals`,
      )}&body=${encodeURIComponent(preparedBody)}`
    : undefined;

  const handleCopy = async () => {
    if (!preparedBody || typeof navigator === "undefined") return;
    try {
      await navigator.clipboard.writeText(preparedBody);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="legal-interactive-box">
      <h3 style={{ marginTop: 0 }}>Prepare a Privacy / Data Rights Request</h3>
      <p style={{ fontSize: "14px", marginBottom: "14px" }}>
        Use this client-side helper to compose a structured access, correction,
        deletion, or consent-withdrawal request addressed to{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>
          {siteConfig.contact.email}
        </a>
        . Nothing entered here is transmitted to external trackers or stored in
        the URL. Please avoid pasting detailed clinical records.
      </p>

      <form onSubmit={handlePrepare}>
        <div className="legal-interactive-grid">
          <div className="legal-field">
            <label htmlFor="dpdp-request-type">Request Type *</label>
            <select
              id="dpdp-request-type"
              value={requestType}
              onChange={(e) => setRequestType(e.target.value as RequestType)}
            >
              <option value="Access to Personal Data">
                Access to Personal Data
              </option>
              <option value="Correction / Updating of Personal Data">
                Correction / Updating of Personal Data
              </option>
              <option value="Erasure / Deletion of Personal Data">
                Erasure / Deletion of Personal Data
              </option>
              <option value="Withdrawal of Consent">
                Withdrawal of Consent
              </option>
              <option value="Parent / Guardian Inquiry for Minor's Data">
                Parent / Guardian Inquiry for Minor&apos;s Data
              </option>
              <option value="General Privacy Grievance">
                General Privacy Grievance
              </option>
            </select>
          </div>

          <div className="legal-field">
            <label htmlFor="dpdp-requester-name">Your Full Name *</label>
            <input
              id="dpdp-requester-name"
              type="text"
              required
              placeholder="Full name (or parent/guardian name)"
              value={requesterName}
              onChange={(e) => setRequesterName(e.target.value)}
            />
          </div>
        </div>

        <div className="legal-field" style={{ marginBottom: "14px" }}>
          <label htmlFor="dpdp-contact">
            Email or Phone Used Previously *
          </label>
          <input
            id="dpdp-contact"
            type="text"
            required
            placeholder="Email address or mobile number to identify your request"
            value={contactChannel}
            onChange={(e) => setContactChannel(e.target.value)}
          />
        </div>

        <div className="legal-field">
          <label htmlFor="dpdp-details">
            Summary of Request (Do not include sensitive medical reports)
          </label>
          <textarea
            id="dpdp-details"
            rows={3}
            placeholder="Describe which form or interaction this relates to and the action requested..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </div>

        <div className="legal-interactive-actions">
          <button
            type="submit"
            className="srm-cookie-btn srm-cookie-btn-primary"
          >
            Prepare Request Message
          </button>
          {mailtoHref && (
            <a
              href={mailtoHref}
              className="srm-cookie-btn srm-cookie-btn-secondary"
            >
              Open in Email App
            </a>
          )}
          {preparedBody && (
            <button
              type="button"
              className="srm-cookie-btn srm-cookie-btn-ghost"
              onClick={handleCopy}
            >
              {copied ? "Copied to Clipboard" : "Copy Request Text"}
            </button>
          )}
        </div>
      </form>

      {preparedBody && (
        <pre
          style={{
            marginTop: "14px",
            padding: "12px",
            background: "#ffffff",
            border: "1px solid var(--rule)",
            borderRadius: "8px",
            fontSize: "12.5px",
            whiteSpace: "pre-wrap",
            color: "#1e293b",
          }}
        >
          {preparedBody}
        </pre>
      )}
    </div>
  );
}
