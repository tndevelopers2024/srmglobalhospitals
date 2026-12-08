"use client";

import { Analytics } from "@vercel/analytics/react";
import { useHydratedConsent } from "@/lib/consent";

/**
 * Renders Vercel Web Analytics only after the visitor has explicitly opted into
 * optional Analytics cookies via the consent manager.
 */
export default function ConsentAwareAnalytics() {
  const { mounted, consent } = useHydratedConsent();

  if (!mounted || !consent.decided || !consent.analytics) {
    return null;
  }

  return <Analytics />;
}
