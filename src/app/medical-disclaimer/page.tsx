import "@/styles/legal.css";

import Link from "next/link";
import type { Route } from "next";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLdScriptProps } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import { LegalPageLayout, type LegalTocItem } from "@/components/compliance";

export const metadata = createMetadata({
  title: "Medical Disclaimer (Draft)",
  description:
    "Medical disclaimer for SRM Global Hospitals educational health content, specialty pages, patient stories, emergency guidance, and treatment outcome limitations.",
  path: "/medical-disclaimer",
});

const TOC: LegalTocItem[] = [
  { id: "educational-purpose", label: "1. Informational & Educational Purpose Only" },
  { id: "no-substitute", label: "2. Not a Substitute for Medical Consultation" },
  { id: "no-self-diagnosis", label: "3. No Self-Diagnosis or Self-Treatment" },
  { id: "qualified-care", label: "4. Consult Qualified Healthcare Professionals" },
  { id: "outcomes-vary", label: "5. Individual Outcomes Vary — No Guarantees" },
  { id: "emergencies", label: "6. Emergency Medical Situations" },
  { id: "testimonials-media", label: "7. Testimonials, Clinical Content & Consent" },
  { id: "contact", label: "8. Clinical & Disclaimer Enquiries" },
];

export default function MedicalDisclaimerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        {...jsonLdScriptProps(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Medical Disclaimer", path: "/medical-disclaimer" },
          ]),
        )}
      />
      <LegalPageLayout
        title="Medical Disclaimer"
        subtitle="Important clinical notices governing the use of educational health articles, specialty pages, diagnostic summaries, and patient stories across the SRM Global Hospitals website."
        currentPath="/medical-disclaimer"
        toc={TOC}
      >
        <section id="educational-purpose" className="legal-section">
          <h2>1. General Informational &amp; Educational Purpose Only</h2>
          <p>
            All medical and health-related content published on this website —
            including Health Library blog articles (<code>/blogs/</code> and{" "}
            <code>/blog/*</code>), specialty department pages (
            <code>/our-specialties/*</code>), Centres of Excellence pages, doctor
            profiles, and FAQs — is intended solely for general informational
            and educational awareness.
          </p>
        </section>

        <section id="no-substitute" className="legal-section">
          <h2>2. Not a Substitute for Professional Medical Consultation</h2>
          <p>
            Website content does not constitute personalized medical advice,
            diagnosis, prescription, or clinical recommendation, and must not be
            treated as a substitute for direct evaluation by a qualified
            physician or specialist who has examined your medical history,
            clinical findings, and diagnostic tests.
          </p>
        </section>

        <section id="no-self-diagnosis" className="legal-section">
          <h2>3. Do Not Use Online Information for Self-Diagnosis or Treatment</h2>
          <p>
            You must not use information read on this website to diagnose any
            health condition, start, modify, or discontinue any medication,
            therapy, or rehabilitation program, or delay seeking in-person
            medical care.
          </p>
        </section>

        <section id="qualified-care" className="legal-section">
          <h2>4. Medical Decisions Must Involve Qualified Professionals</h2>
          <p>
            Every medical, surgical, diagnostic, or rehabilitation decision
            should be made in consultation with appropriately qualified and
            registered healthcare professionals after reviewing your individual
            symptoms, risk profile, comorbidities, and investigation reports.
          </p>
        </section>

        <section id="outcomes-vary" className="legal-section">
          <h2>5. Individual Treatment Outcomes Vary — No Guarantees</h2>
          <p>
            Clinical procedures, surgical interventions, recovery timelines, and
            diagnostic pathways carry individualized benefits and risks.{" "}
            <strong>
              Individual treatment outcomes vary from patient to patient, and
              SRM Global Hospitals makes no guarantee or promise regarding cure,
              recovery speed, surgical success, or specific clinical results.
            </strong>
          </p>
          <p>
            Any historical case counts, departmental metrics, or media coverage
            referenced on the site reflect past institutional activity or third
            party news reports and do not predict or guarantee outcomes for any
            individual patient.{" "}
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL CLINICAL GOVERNANCE &amp;
              LEGAL COUNSEL: Verify all specialty statistics, success rates, and
              clinical claims across pages for compliance with Indian medical
              advertising norms.]
            </span>
          </p>
        </section>

        <section id="emergencies" className="legal-section">
          <h2>6. Emergency Medical Situations</h2>
          <div className="legal-callout legal-callout--emergency">
            <strong>Medical Emergency Warning:</strong> If you or someone with
            you is experiencing chest pain, breathing difficulty, sudden weakness
            or stroke symptoms, severe trauma, heavy bleeding, seizures, high
            fever in an infant, or any life-threatening emergency,{" "}
            <strong>
              do not rely on website forms, emails, or WhatsApp messages
            </strong>
            . Call our 24/7 Emergency Helpline immediately at{" "}
            <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
              {siteConfig.contact.emergencyPhoneDisplay}
            </a>{" "}
            or go directly to the nearest emergency medical facility.
          </div>
        </section>

        <section id="testimonials-media" className="legal-section">
          <h2>7. Patient Testimonials, Stories &amp; Clinical Content</h2>
          <p>
            Written patient stories and video testimonials featured on this
            website represent individual personal accounts and are published
            subject to patient or parent/guardian authorization as described in
            our <Link href={"/privacy-policy" as Route}>Privacy Policy</Link>.
            They do not guarantee that other patients will experience identical
            clinical results.
          </p>
        </section>

        <section id="contact" className="legal-section">
          <h2>8. Clinical &amp; Disclaimer Enquiries</h2>
          <p>
            To schedule an evaluation with a specialist, use{" "}
            <Link href={"/book-an-appointment" as Route}>
              Book an Appointment
            </Link>{" "}
            or contact {siteConfig.legalName} at{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>{" "}
            or{" "}
            <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
              {siteConfig.contact.emergencyPhoneDisplay}
            </a>
            .
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
}
