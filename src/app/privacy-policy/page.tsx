import "@/styles/legal.css";

import Link from "next/link";
import type { Route } from "next";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLdScriptProps } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import {
  LegalPageLayout,
  PrivacyRightsHelper,
  type LegalTocItem,
} from "@/components/compliance";

export const metadata = createMetadata({
  title: "Privacy Policy (Draft)",
  description:
    "Draft Privacy Policy and DPDP Act, 2023 compliance framework for SRM Global Hospitals Pvt Ltd covering visitor data, patient appointment enquiries, third-party integrations, and data principal rights.",
  path: "/privacy-policy",
});

const TOC: LegalTocItem[] = [
  { id: "overview", label: "1. Overview & Entity Details" },
  { id: "data-distinction", label: "2. Visitor Data vs. Sensitive Patient Information" },
  { id: "what-we-collect", label: "3. Information Collected Through This Website" },
  { id: "purpose", label: "4. Purpose & Lawful Basis of Processing" },
  { id: "storage-security", label: "5. Storage, Security & Breach Notification" },
  { id: "third-parties", label: "6. Third-Party Services & External Portals" },
  { id: "sharing", label: "7. Data Sharing & Disclosure" },
  { id: "cookies", label: "8. Cookies & Tracking Technologies" },
  { id: "retention", label: "9. Data Retention Practices" },
  { id: "dpdp-rights", label: "10. Your Rights Under India's DPDP Act, 2023" },
  { id: "children", label: "11. Children's Data & Parental Consent" },
  { id: "patient-stories", label: "12. Patient Testimonials, Photos & Clinical Records" },
  { id: "contact-grievance", label: "13. Privacy Enquiries & Grievance Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        {...jsonLdScriptProps(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        )}
      />
      <LegalPageLayout
        title="Privacy Policy"
        subtitle="Draft privacy notice explaining how SRM Global Hospitals collects, uses, protects, and manages visitor information and patient appointment enquiry data, aligned with India's Digital Personal Data Protection Act, 2023 (pending management and legal counsel sign-off)."
        currentPath="/privacy-policy"
        toc={TOC}
      >
        <section id="overview" className="legal-section">
          <h2>1. Overview &amp; Data Fiduciary Details</h2>
          <p>
            This draft Privacy Policy applies to the website operated for{" "}
            <strong>{siteConfig.legalName}</strong> (Mahatma Gandhi Road,
            Potheri, SRM Nagar, Kattankulathur, Tamil Nadu 603203, India). It has
            been prepared from an audit of the existing website&apos;s forms,
            integrations, and client-side behavior, and remains a draft subject
            to formal legal review and approval by hospital management.
          </p>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT / LEGAL COUNSEL:
              Confirm legal entity registration details (CIN / clinical
              establishment registration), effective date, and applicable
              commencement status of the Digital Personal Data Protection Act,
              2023 and its Rules.]
            </span>
          </p>
        </section>

        <section id="data-distinction" className="legal-section">
          <h2>
            2. General Website Visitor Data vs. Sensitive Patient Information
          </h2>
          <p>
            Because SRM Global Hospitals operates both a public informational
            website and clinical care intake channels, we distinguish between
            two categories of information:
          </p>
          <ul>
            <li>
              <strong>General Website Visitor Information:</strong> Technical
              request headers handled by hosting infrastructure, device viewport
              or browser metadata, your stored cookie consent selection, and
              optional aggregated page performance telemetry (strictly only if
              you opt into Analytics cookies). General browsing does not require
              you to identify yourself or share health details.
            </li>
            <li>
              <strong>
                Patient, Appointment &amp; Health-Related Enquiry Information:
              </strong>{" "}
              Personal and health-context details that you voluntarily enter
              into appointment booking forms, contact enquiry forms, specialty
              or Centre of Excellence callback forms, or international patient
              desk forms (for example, name, phone number, email address,
              preferred specialty or doctor, preferred consultation date, and
              optional query text).
            </li>
          </ul>
          <div className="legal-callout">
            <strong>Confidentiality Notice:</strong> Do not submit medical
            emergencies, detailed diagnostic reports, prescriptions, or
            sensitive clinical documents through general website enquiry fields
            or external chat links. For emergencies, call{" "}
            <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
              {siteConfig.contact.emergencyPhoneDisplay}
            </a>{" "}
            or visit the Emergency Department directly.
          </div>
        </section>

        <section id="what-we-collect" className="legal-section">
          <h2>3. Information Collected Through This Website</h2>
          <p>
            Based on the verified website codebase, personal information is
            collected only when you intentionally submit a form or initiate a
            direct communication channel:
          </p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Channel / Route</th>
                  <th>Fields Collected</th>
                  <th>Verified Technical Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Book an Appointment (<code>/book-an-appointment/</code>)
                  </td>
                  <td>
                    Name, email, speciality, optional doctor preference, phone,
                    preferred appointment date
                  </td>
                  <td>
                    Submits via HTTPS POST to{" "}
                    <code>srmglobalhospitals.com/admin/front-end/save.php</code>{" "}
                    only after unchecked privacy consent is ticked.
                  </td>
                </tr>
                <tr>
                  <td>
                    Contact Us Appointment Form (<code>/contact-us/</code>)
                  </td>
                  <td>
                    Name, email, mobile number, specialty, preferred appointment
                    date
                  </td>
                  <td>
                    Submits via HTTPS POST to{" "}
                    <code>srmglobalhospitals.com/admin/front-end/save.php</code>{" "}
                    only after unchecked privacy consent is ticked.
                  </td>
                </tr>
                <tr>
                  <td>
                    Specialty &amp; Centre of Excellence Callback Forms (
                    <code>/our-specialties/*</code>, <code>/centre-for-*</code>,{" "}
                    <code>/institute-of-*</code>,{" "}
                    <code>/pediatric-centre-of-excellence/</code>)
                  </td>
                  <td>
                    Full name (or parent name), phone number, optional
                    department/message, preferred date
                  </td>
                  <td>
                    Currently displays client-side confirmation only.{" "}
                    <span className="legal-placeholder">
                      [CONFIRMATION REQUIRED FROM IT: Connect to approved backend
                      API or confirm interim routing before go-live.]
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    International Patient Desk Form (
                    <code>/international-hospital/</code>)
                  </td>
                  <td>
                    Full name, country of origin, WhatsApp/phone, email,
                    specialty, brief medical query
                  </td>
                  <td>
                    Currently displays client-side confirmation only.{" "}
                    <span className="legal-placeholder">
                      [CONFIRMATION REQUIRED FROM IT: Connect to encrypted
                      international desk intake endpoint before go-live.]
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    Careers Application Form (<code>/careers/doctors/</code>,{" "}
                    <code>/careers/hospital-staff/</code>)
                  </td>
                  <td>
                    Position, experience, full name, phone, email,
                    qualification, current employer, optional CV file metadata
                    and note
                  </td>
                  <td>
                    Currently simulates local submission confirmation only.{" "}
                    <span className="legal-placeholder">
                      [CONFIRMATION REQUIRED FROM HR / IT: Confirm secure HR
                      intake endpoint and CV storage workflow.]
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            No online payment gateway, credit/debit card form, or Aadhaar/ID
            upload form exists on this website.
          </p>
        </section>

        <section id="purpose" className="legal-section">
          <h2>4. Purpose &amp; Lawful Basis of Processing</h2>
          <p>
            Information collected via this website is limited to what is
            necessary for the stated purpose:
          </p>
          <ul>
            <li>
              <strong>Outpatient Appointment &amp; Callback Coordination:</strong>{" "}
              To contact you, confirm doctor availability, and coordinate
              requested outpatient or specialty consultations.
            </li>
            <li>
              <strong>International Patient Facilitation:</strong> To respond to
              overseas treatment enquiries, share pre-admission estimates, and
              coordinate travel or visa support letters when requested.
            </li>
            <li>
              <strong>Recruitment &amp; Credential Review:</strong> To evaluate
              medical or hospital staff applications submitted through the
              Careers pages.
            </li>
            <li>
              <strong>Website Operation &amp; Consent-Based Analytics:</strong>{" "}
              To remember your cookie consent choice and, only if you opt in,
              measure aggregated site performance without storing clinical data.
            </li>
          </ul>
          <p>
            Where consent is the basis of processing under the Digital Personal
            Data Protection Act, 2023, consent checkboxes are kept unchecked by
            default and are accompanied by notice of purpose and withdrawal
            rights.
          </p>
        </section>

        <section id="storage-security" className="legal-section">
          <h2>5. Storage, Security &amp; Data Breach Practices</h2>
          <p>
            This website enforces HTTPS transport security headers (including
            HSTS, Content Security Policy, <code>X-Content-Type-Options</code>,
            and <code>Referrer-Policy</code>) in <code>next.config.ts</code> and
            avoids passing personal or patient data in URL query parameters,
            client browser logs, or public APIs.
          </p>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL IT &amp; MANAGEMENT: Document
              exact backend database/HIS hosting location in India, encryption
              at rest, access controls, role-based permissions for{" "}
              <code>save.php</code> / hospital CRM, any third-party security
              audits, and the internal incident-response &amp; CERT-In / Data
              Protection Board breach notification procedure.]
            </span>
          </p>
        </section>

        <section id="third-parties" className="legal-section">
          <h2>6. Third-Party Service Providers &amp; External Portals</h2>
          <p>
            An audit of the live codebase identified the following external
            integrations and outbound services:
          </p>
          <ul>
            <li>
              <strong>Vercel Hosting &amp; Vercel Web Analytics:</strong>{" "}
              Website hosting and optional aggregated traffic telemetry (
              <code>@vercel/analytics/react</code>), which is disabled by default
              and loads only if you opt into Analytics cookies.
            </li>
            <li>
              <strong>
                Legacy Appointment Endpoint (
                <code>srmglobalhospitals.com/admin/front-end/save.php</code>):
              </strong>{" "}
              Receives form submissions from the main appointment and contact
              forms.{" "}
              <span className="legal-placeholder">
                [CONFIRMATION REQUIRED FROM IT: Confirm ownership, server
                location, and retention controls for this endpoint.]
              </span>
            </li>
            <li>
              <strong>External Online Registration Portal:</strong> Header
              links route to{" "}
              <code>
                srmglobalhospital.srmist.edu.in/docapponline/DocApp/tLoginAuth.html
              </code>{" "}
              when clicked, which is governed by that portal&apos;s security and
              hospital intake controls.
            </li>
            <li>
              <strong>Google Maps &amp; YouTube Embeds (Consent-Gated):</strong>{" "}
              Interactive maps on Contact Us and YouTube patient testimonial
              videos (<code>youtube-nocookie.com</code>) are blocked before
              Third-Party Embed consent is granted.
            </li>
            <li>
              <strong>WhatsApp Click-to-Chat &amp; Partner Links:</strong>{" "}
              Clicking WhatsApp links (<code>wa.me</code> /{" "}
              <code>api.whatsapp.com</code>) or external links such as{" "}
              <code>srmrehab.com</code> takes you outside this website to
              third-party platforms governed by their own privacy policies.
            </li>
            <li>
              <strong>Other Hospital Processors:</strong>{" "}
              <span className="legal-placeholder">
                [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT: List any email
                relays, SMS/WhatsApp Business API providers, cloud storage, or
                HIS/EMR vendors processing website enquiries.]
              </span>
            </li>
          </ul>
        </section>

        <section id="sharing" className="legal-section">
          <h2>7. Data Sharing &amp; Disclosure Practices</h2>
          <p>
            SRM Global Hospitals does not sell personal or patient information.
            Enquiry details may be shared internally with authorized hospital
            scheduling, clinical coordination, international desk, insurance/TPA
            facilitation, or HR personnel strictly on a need-to-know basis, or
            disclosed where required by Indian law, court order, or statutory
            health authority.
          </p>
        </section>

        <section id="cookies" className="legal-section">
          <h2>8. Cookies &amp; Tracking Technologies</h2>
          <p>
            Essential first-party storage (<code>srm_cookie_consent</code>) is
            used solely to remember your privacy preference. Non-essential
            analytics and third-party embeds never load before consent. Full
            details are set out in our{" "}
            <Link href={"/cookie-policy" as Route}>Cookie Policy</Link>.
          </p>
        </section>

        <section id="retention" className="legal-section">
          <h2>9. Data Retention Practices</h2>
          <p>
            Personal information should be retained only for as long as needed to
            fulfill the purpose for which it was collected or as mandated by
            applicable Indian healthcare and statutory record-keeping laws.
          </p>
          <p>
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT &amp; LEGAL
              COUNSEL: Specify exact retention schedules for unconfirmed web
              appointment enquiries, international patient enquiries, career
              applications/CVs, and confirmed clinical/medical records in line
              with Indian clinical establishment regulations.]
            </span>
          </p>
        </section>

        <section id="dpdp-rights" className="legal-section">
          <h2>10. Your Rights Under India&apos;s DPDP Act, 2023</h2>
          <p>
            Subject to applicable provisions and commencement of the Digital
            Personal Data Protection Act, 2023 (and rules notified thereunder,
            to be verified with legal counsel), individuals (Data Principals)
            generally have the right to:
          </p>
          <ul>
            <li>
              <strong>Access Information:</strong> Obtain confirmation and a
              summary of personal data processed and sharing identities where
              applicable under law.
            </li>
            <li>
              <strong>Correction, Completion &amp; Updating:</strong> Request
              correction of inaccurate or incomplete contact or booking details.
            </li>
            <li>
              <strong>Erasure / Deletion:</strong> Request deletion of personal
              data where consent is withdrawn or the specified purpose is no
              longer served, unless retention is required by Indian law
              (including clinical record retention obligations).
            </li>
            <li>
              <strong>Withdraw Consent:</strong> Withdraw consent at any time
              with as much ease as it was given; withdrawal does not affect
              prior lawful processing or statutory obligations.
            </li>
            <li>
              <strong>Grievance Redressal &amp; Nomination:</strong> Escalate
              unresolved privacy concerns and nominate another person to
              exercise rights in accordance with applicable rules.
            </li>
          </ul>

          <PrivacyRightsHelper />
        </section>

        <section id="children" className="legal-section">
          <h2>11. Children&apos;s Personal Data &amp; Parental Consent</h2>
          <p>
            Under the DPDP Act, 2023, processing the personal data of a child
            (an individual under 18 years of age) requires verifiable consent of
            the parent or lawful guardian, and prohibits tracking, behavioral
            monitoring, or targeted advertising directed at children.
          </p>
          <ul>
            <li>
              All appointment, paediatric (including{" "}
              <Link href={"/pediatric-centre-of-excellence" as Route}>
                Pediatric Centre of Excellence
              </Link>{" "}
              and paediatric specialty pages), and enquiry forms require a
              parent or lawful guardian to submit and provide consent for a
              minor&apos;s data.
            </li>
            <li>
              This website does not deploy behavioral advertising or tracking
              targeting children.
            </li>
            <li>
              <span className="legal-placeholder">
                [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT &amp; LEGAL
                COUNSEL: Confirm verifiable parental consent verification flow
                during registration/admission for paediatric patients.]
              </span>
            </li>
          </ul>
        </section>

        <section id="patient-stories" className="legal-section">
          <h2>12. Patient Testimonials, Photos &amp; Clinical Images</h2>
          <p>
            Patient stories, quotes, photographs, and video testimonials
            published on this website require explicit prior written
            authorization from the patient (or parent/lawful guardian where
            applicable).{" "}
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT: Confirm archived
              written patient consent forms are maintained for all published
              testimonials, clinical images, and videos.]
            </span>
          </p>
        </section>

        <section id="contact-grievance" className="legal-section">
          <h2>13. Privacy Enquiries &amp; Grievance Contact Mechanism</h2>
          <p>
            For questions about this draft policy, consent withdrawal, or
            access/correction/deletion requests, please contact:
          </p>
          <div className="legal-callout">
            <strong>{siteConfig.legalName}</strong>
            <br />
            Mahatma Gandhi Road, Potheri, SRM Nagar, Kattankulathur, Tamil Nadu
            603203, India
            <br />
            Email:{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            <br />
            Phone:{" "}
            <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
              {siteConfig.contact.emergencyPhoneDisplay}
            </a>
            <br />
            <br />
            <span className="legal-placeholder">
              [CONFIRMATION REQUIRED FROM HOSPITAL MANAGEMENT: Insert name,
              designation, dedicated email, and contact address of the
              appointed Grievance Officer / Data Protection contact before
              publication.]
            </span>
          </div>
        </section>
      </LegalPageLayout>
    </>
  );
}
