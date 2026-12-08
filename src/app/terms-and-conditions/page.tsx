import "@/styles/legal.css";

import Link from "next/link";
import type { Route } from "next";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLdScriptProps } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import { LegalPageLayout, type LegalTocItem } from "@/components/compliance";

export const metadata = createMetadata({
  title: "Terms & Conditions (Draft)",
  description:
    "Draft Terms and Conditions for use of the SRM Global Hospitals website, outpatient appointment requests, cancellation information, intellectual property, and liability disclaimers.",
  path: "/terms-and-conditions",
});

const TOC: LegalTocItem[] = [
  { id: "acceptance", label: "1. Website Usage Terms" },
  { id: "medical-disclaimer", label: "2. Medical Information Disclaimer" },
  { id: "appointments", label: "3. Doctor Appointment Booking Terms" },
  { id: "cancellation", label: "4. Cancellation & Rescheduling Information" },
  { id: "billing", label: "5. Online Payments & Billing Disclosure" },
  { id: "ip", label: "6. Content Ownership & Intellectual Property" },
  { id: "liability", label: "7. Limitation of Liability" },
  { id: "external-links", label: "8. External Website Links & Portals" },
  { id: "availability", label: "9. Website Availability & Updates" },
  { id: "governing-law", label: "10. Governing Law & Queries Contact" },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        {...jsonLdScriptProps(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms-and-conditions" },
          ]),
        )}
      />
      <LegalPageLayout
        title="Terms & Conditions"
        subtitle="Draft terms governing access to and use of the SRM Global Hospitals website, online appointment requests, external portals, and hospital content (pending management and legal review)."
        currentPath="/terms-and-conditions"
        toc={TOC}
      >
        <section id="acceptance" className="legal-section">
          <h2>1. Website Usage Terms</h2>
          <p>
            By accessing or using this website operated for{" "}
            <strong>{siteConfig.legalName}</strong>, you agree to use the site
            solely for lawful informational purposes, hospital service
            enquiries, appointment scheduling requests, or recruitment
            applications. You must not attempt unauthorized access, automated
            scraping of clinical content, interference with form endpoints, or
            submission of false, misleading, or third-party data without
            authority.
          </p>
        </section>

        <section id="medical-disclaimer" className="legal-section">
          <h2>2. Medical Information Disclaimer</h2>
          <p>
            All articles, specialty descriptions, diagnostic test summaries, FAQ
            answers, and patient stories on this website are provided for
            general educational and informational purposes only and do not
            constitute medical advice, clinical diagnosis, or a treatment
            prescription. Please read our full{" "}
            <Link href={"/medical-disclaimer" as Route}>
              Medical Disclaimer
            </Link>{" "}
            before acting on any health information.
          </p>
        </section>

        <section id="appointments" className="legal-section">
          <h2>3. Doctor Appointment Booking Terms</h2>
          <ul>
            <li>
              <strong>Request Subject to Confirmation:</strong> Submitting an
              appointment form on <code>/book-an-appointment/</code>,{" "}
              <code>/contact-us/</code>, specialty pages, Centres of Excellence,
              or the International Desk submits an enquiry/scheduling request
              and does not guarantee an immediate or confirmed slot.
            </li>
            <li>
              <strong>No Doctor-Patient Relationship Online:</strong> Submitting
              a request or reading website material does not establish a
              doctor-patient relationship until an in-person or authorized
              clinical consultation occurs.
            </li>
            <li>
              <strong>Doctor &amp; Slot Availability:</strong> Specialist
              schedules may change due to emergency surgeries, critical care
              duties, or clinical exigencies; hospital scheduling staff will
              confirm or offer an alternative slot.
            </li>
            <li>
              <strong>Emergency Exclusion:</strong> Online appointment forms are
              never monitored for acute emergencies. Call{" "}
              <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
                {siteConfig.contact.emergencyPhoneDisplay}
              </a>{" "}
              or visit our Emergency Department immediately for urgent medical
              conditions.
            </li>
          </ul>
        </section>

        <section id="cancellation" className="legal-section">
          <h2>4. Appointment Cancellation &amp; Rescheduling Information</h2>
          <p>
            To reschedule or cancel a confirmed outpatient consultation or
            health package request, please contact the hospital appointment desk
            as early as possible at{" "}
            <a href={`tel:${siteConfig.contact.phone}`}>
              {siteConfig.contact.phoneDisplay}
            </a>
            ,{" "}
            <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
              {siteConfig.contact.emergencyPhoneDisplay}
            </a>
            , or{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            .
          </p>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT: Insert official
              minimum notice period for outpatient / diagnostic / health-checkup
              cancellations or rescheduling and any hospital no-show policy.]
            </span>
          </p>
        </section>

        <section id="billing" className="legal-section">
          <h2>5. Online Payments &amp; Billing Disclosure</h2>
          <p>
            This website does not presently process online payments, e-commerce
            checkouts, or online fee collections. Hospital billing, diagnostic
            charges, cashless TPA/insurance pre-authorization, and government
            scheme billing are handled directly at the hospital or through
            authorized clinical billing desks.
          </p>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED IF ONLINE PAYMENTS ARE ADDED LATER: Before
              enabling any online consultation fee or health-package payment
              gateway, publish approved payment terms, refund/cancellation rules,
              applicable GST/tax disclosures, and payment gateway disclosures.]
            </span>
          </p>
        </section>

        <section id="ip" className="legal-section">
          <h2>6. Website Content Ownership &amp; Intellectual Property</h2>
          <p>
            Unless otherwise stated, text, clinical articles, layout elements,
            brand marks, hospital photography, and custom graphics on this
            website belong to or are licensed to{" "}
            <strong>{siteConfig.legalName}</strong> / SRM Group. You may view
            and print material for personal, non-commercial informational use
            only, provided copyright and medical disclaimer notices remain
            intact. Republishing, commercial scraping, or framing without prior
            written consent is prohibited.
          </p>
        </section>

        <section id="liability" className="legal-section">
          <h2>7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable Indian law, SRM Global
            Hospitals Pvt Ltd provides this website on an &ldquo;as is&rdquo;
            and &ldquo;as available&rdquo; basis and does not warrant
            uninterrupted operation or error-free technical availability.
            Neither the hospital nor its directors, clinicians, or staff shall
            be liable for indirect, incidental, or consequential damages arising
            from reliance on website articles, temporary form transmission
            errors, or third-party website links.
          </p>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM LEGAL COUNSEL: Review limitation of
              liability and indemnity wording under Indian Contract Act and
              applicable consumer/healthcare laws.]
            </span>
          </p>
        </section>

        <section id="external-links" className="legal-section">
          <h2>8. External Website Links &amp; Third-Party Portals</h2>
          <p>
            This website contains outbound links to external resources,
            including the Online Registration portal (
            <code>srmglobalhospital.srmist.edu.in</code>), SRM Rehab (
            <code>srmrehab.com</code>), WhatsApp click-to-chat, social media
            channels, news coverage, Google Maps, and YouTube. SRM Global
            Hospitals is not responsible for the uptime, content, or privacy
            practices of independent third-party domains.
          </p>
        </section>

        <section id="availability" className="legal-section">
          <h2>9. Website Availability &amp; Policy Updates</h2>
          <p>
            We may update website information, doctor directories, specialty
            content, or these Terms &amp; Conditions at any time to reflect
            hospital service updates or legal requirements.
          </p>
        </section>

        <section id="governing-law" className="legal-section">
          <h2>10. Governing Law &amp; Contact Information</h2>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM LEGAL COUNSEL: Confirm governing law
              of the Republic of India and exclusive court jurisdiction (e.g.,
              Chengalpattu / Chennai, Tamil Nadu).]
            </span>
          </p>
          <div className="legal-callout">
            <strong>Questions regarding these Terms:</strong>
            <br />
            {siteConfig.legalName}, Mahatma Gandhi Road, Potheri, SRM Nagar,
            Kattankulathur, Tamil Nadu 603203, India
            <br />
            Email:{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>{" "}
            | Phone:{" "}
            <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
              {siteConfig.contact.emergencyPhoneDisplay}
            </a>
          </div>
        </section>
      </LegalPageLayout>
    </>
  );
}
