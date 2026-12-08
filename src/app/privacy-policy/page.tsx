import "@/styles/legal.css";

import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLdScriptProps } from "@/lib/structured-data";
import { LegalPageLayout, type LegalTocItem } from "@/components/compliance";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "SRM Global Hospitals Website Policies, Terms & Conditions and FAQs covering online appointment policy, privacy policy, terms & conditions, frequently asked questions, and contact & grievance.",
  path: "/privacy-policy",
});

const TOC: LegalTocItem[] = [
  { id: "scope", label: "1. Scope" },
  { id: "policy-statement", label: "2. Policy Statement" },
  { id: "online-appointment-policy", label: "3. Online Appointment Policy" },
  { id: "privacy-policy", label: "4. Privacy Policy" },
  { id: "terms-and-conditions", label: "5. Terms & Conditions" },
  { id: "frequently-asked-questions", label: "6. Frequently Asked Questions" },
  { id: "contact-grievance", label: "7. Contact & Grievance" },
];

const FAQS = [
  {
    question: "What is Online Appointment?",
    answer:
      "It enables patients to request appointments with doctors through the official SRM Global Hospitals website.",
  },
  {
    question: "Is an appointment mandatory?",
    answer:
      "Appointments are recommended to facilitate smoother patient flow and reduce waiting time.",
  },
  {
    question: "Can I pay online?",
    answer: "Where available, secure online payment options may be used.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "Appointments can be requested online or through the hospital\u2019s official appointment desk.",
  },
  {
    question: "What information is required?",
    answer:
      "Basic identification, contact information and patient details such as previous medical history may be required.",
  },
  {
    question: "What are the benefits of online appointments?",
    answer:
      "Reduced waiting time, convenient scheduling and faster registration.",
  },
  {
    question: "What if I do not receive confirmation?",
    answer: "Please contact the hospital\u2019s appointment support team.",
  },
  {
    question: "Can I cancel my appointment?",
    answer: "Yes, subject to the hospital\u2019s cancellation policy.",
  },
  {
    question: "Can I reschedule?",
    answer: "Yes, subject to availability.",
  },
  {
    question: "How is my information protected?",
    answer:
      "Appropriate administrative and technical safeguards are implemented to protect personal information.",
  },
  {
    question: "Does the website provide medical advice?",
    answer: "No. It provides general healthcare information only.",
  },
  {
    question: "Who should I contact for support?",
    answer:
      "Please contact SRM Global Hospitals through the official contact details published on the website.",
  },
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
        subtitle="Website Policies, Terms & Conditions and FAQs"
        currentPath="/privacy-policy"
        toc={TOC}
      >
        <section id="scope" className="legal-section">
          <h2>1. Scope</h2>
          <p>
            This policy establishes the guidelines governing the online
            appointment services, website usage and related digital services
            offered by SRM Global Hospitals. It aims to provide a transparent
            framework for patients and website users regarding appointments,
            patient registration, online payments, cancellations, refunds,
            privacy and acceptable use of the website.
          </p>
        </section>

        <section id="policy-statement" className="legal-section">
          <h2>2. Policy Statement</h2>
          <p>
            SRM Global Hospitals is committed to providing a secure, efficient
            and patient-friendly online experience. The hospital endeavours to
            ensure that appointment booking, communication, digital services and
            patient information are handled responsibly while maintaining
            confidentiality and compliance with applicable laws.
          </p>
        </section>

        <section id="online-appointment-policy" className="legal-section">
          <h2>3. Online Appointment Policy</h2>

          <h3>Appointment Booking</h3>
          <p>
            Appointments may be requested through the official website. Existing
            patients are encouraged to use their UHID (Unique Health
            Identification number) wherever applicable to enable retrieval of
            previous records. Successful appointment requests are acknowledged
            through the registered communication details.
          </p>

          <h3>Existing Patients</h3>
          <p>
            Patients with an existing UHID should use the same identifier for
            future appointments to maintain continuity of care and ensure
            accurate retrieval of previous records.
          </p>

          <h3>Appointment Confirmation</h3>
          <p>
            Appointment requests are subject to confirmation based on consultant
            availability. The hospital may contact the patient if any change is
            required.
          </p>

          <h3>Rescheduling</h3>
          <p>
            Appointments may be rescheduled before the scheduled consultation,
            subject to consultant availability and the same would be duly
            intimated to the patient. Requests received after the scheduled time
            may not be accommodated.
          </p>

          <h3>Online Payments</h3>
          <p>
            Where online payment facilities are provided, transactions are
            processed through secure payment gateway partners. Payment
            information is processed directly by the gateway and is not stored
            by SRM Global Hospitals.
          </p>

          <h3>Payment Security</h3>
          <p>
            While secure technologies are used, internet-based transactions
            involve inherent risks. Users should ensure that payment details are
            entered only through secure devices and trusted networks.
          </p>

          <h3>Cancellation &amp; Refund</h3>
          <p>
            Eligible cancellations may be considered in accordance with the
            hospital&rsquo;s prevailing cancellation policy. Any eligible refund
            will be processed through the original mode of payment within the
            applicable processing timeline.
          </p>
        </section>

        <section id="privacy-policy" className="legal-section">
          <h2>4. Privacy Policy</h2>

          <h3>Information Collected</h3>
          <p>
            The hospital may collect personal details, appointment information,
            demographic information, health information such as previous medical
            history, communication preferences, browser information, cookies and
            technical logs. The Users shall duly provide all relevant
            information, especially their previous medical history and shall
            ensure the accuracy of the information.
          </p>

          <h3>Purpose</h3>
          <p>
            Information is used to process appointment requests, communicate with
            patients, improve healthcare services, maintain operational records,
            enhance website functionality and comply with applicable legal
            requirements.
          </p>

          <h3>Information Sharing</h3>
          <p>
            Information may be shared only with authorized hospital personnel,
            technology partners supporting hospital operations or statutory
            authorities where required by law.
          </p>

          <h3>Cookies</h3>
          <p>
            Cookies and analytics tools may be used to improve website
            performance, understand visitor behaviour and enhance user
            experience.
          </p>

          <h3>Security</h3>
          <p>
            Administrative, technical and physical safeguards are implemented to
            protect patient information from unauthorized access, misuse or
            disclosure.
          </p>

          <h3>Retention</h3>
          <p>
            Information is retained only for as long as reasonably necessary for
            healthcare, operational and regulatory purposes.
          </p>

          <h3>Policy Updates</h3>
          <p>
            The hospital reserves the right to modify this policy periodically.
          </p>
        </section>

        <section id="terms-and-conditions" className="legal-section">
          <h2>5. Terms &amp; Conditions</h2>

          <h3>Conditions of Use</h3>
          <p>
            Users must be at least 18 years of age. Parent or legal guardian
            shall use the website on behalf of the children where applicable.
            The website shall be used only for lawful purposes.
          </p>

          <h3>Medical Disclaimer</h3>
          <p>
            Information published on the website is for informational purposes
            only and should not replace professional medical consultation,
            diagnosis or treatment. During emergencies, users should immediately
            contact emergency services or visit the nearest emergency
            department.
          </p>

          <h3>User Responsibilities</h3>
          <p>
            Users are responsible for providing accurate information,
            safeguarding login credentials and maintaining copies of important
            medical records where required.
          </p>

          <h3>Feedback</h3>
          <p>
            The hospital may invite feedback regarding services. Submission of
            feedback is voluntary and may be moderated.
          </p>

          <h3>Third Party Services</h3>
          <p>
            The website may integrate external services such as payment gateways
            or maps. Their use may also be subject to the policies of those
            service providers.
          </p>

          <h3>Content Ownership</h3>
          <p>
            All website content including text, graphics, logos, icons, images
            and software is the intellectual property of SRM Global Hospitals
            unless otherwise stated. Unauthorized reproduction or commercial use
            is strictly prohibited and any violation may lead to legal
            repurcussions.
          </p>

          <h3>Limitation of Liability</h3>
          <p>
            Although reasonable efforts are taken to maintain accurate
            information and website availability, SRM Global Hospitals does not
            guarantee uninterrupted access or error-free operation of the
            website.
          </p>

          <h3>Termination</h3>
          <p>
            The hospital may suspend or terminate access where there is misuse of
            the website, fraudulent activity, breach of these terms or any
            activity prejudicial to the interests of the hospital.
          </p>

          <h3>Governing Law</h3>
          <p>These terms shall be governed by the applicable laws of India.</p>
        </section>

        <section id="frequently-asked-questions" className="legal-section">
          <h2>6. Frequently Asked Questions</h2>
          {FAQS.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>

        <section id="contact-grievance" className="legal-section">
          <h2>7. Contact &amp; Grievance</h2>
          <p>
            For queries relating to appointments, privacy, website usage or
            grievances, users may contact SRM Global Hospitals through the
            official contact details available on the hospital website. The
            hospital will make reasonable efforts to respond within an
            appropriate timeframe.
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
}
