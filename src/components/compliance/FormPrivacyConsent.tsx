"use client";

import { useId } from "react";
import Link from "next/link";
import type { Route } from "next";

export interface FormPrivacyConsentProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  purpose: string;
  variant?: "light" | "dark";
  isPediatric?: boolean;
  isCareer?: boolean;
  error?: string;
}

/**
 * Unchecked-by-default DPDP Act consent checkbox + concise purpose/minor/emergency
 * disclosure for patient, appointment, international desk, and recruitment forms.
 */
export default function FormPrivacyConsent({
  checked,
  onChange,
  purpose,
  variant = "light",
  isPediatric = false,
  isCareer = false,
  error,
}: FormPrivacyConsentProps) {
  const checkboxId = useId();
  const metaId = useId();
  const errorId = useId();

  return (
    <div
      className={`srm-form-consent${
        variant === "dark" ? " srm-form-consent--dark" : ""
      }`}
    >
      <div className="srm-form-consent-row">
        <input
          id={checkboxId}
          type="checkbox"
          required
          aria-required="true"
          aria-describedby={error ? `${metaId} ${errorId}` : metaId}
          aria-invalid={error ? "true" : undefined}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="srm-form-consent-checkbox"
        />
        <label htmlFor={checkboxId} className="srm-form-consent-label">
          I consent to SRM Global Hospitals collecting and using the details I
          provide {purpose}, in accordance with the{" "}
          <Link href={"/privacy-policy" as Route}>Privacy Policy</Link>
          {!isCareer && (
            <>
              {" "}
              and{" "}
              <Link href={"/medical-disclaimer" as Route}>
                Medical Disclaimer
              </Link>
            </>
          )}
          .{" "}
          {isPediatric ? (
            <strong>
              Parent/guardian confirmation: for a child under 18 years, I
              confirm I am the parent or lawful guardian providing consent.
            </strong>
          ) : !isCareer ? (
            <span>
              For patients under 18, a parent or lawful guardian must submit this
              enquiry.
            </span>
          ) : null}
        </label>
      </div>

      <p id={metaId} className="srm-form-consent-meta">
        {isCareer
          ? "Please share only recruitment-relevant details. Consent may be withdrawn by contacting the hospital per our Privacy Policy."
          : "Do not submit medical emergencies or sensitive clinical reports here. For emergencies call +91 96444 96444. You may withdraw consent or request access/correction/deletion per our Privacy Policy."}
      </p>

      {error && (
        <p id={errorId} className="srm-form-consent-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
