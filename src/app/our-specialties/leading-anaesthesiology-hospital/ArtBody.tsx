"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FormPrivacyConsent, HealthcareNotice } from "@/components/compliance";

export default function ArtBody() {
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  const [consentError, setConsentError] = useState("");

  const heroRef = useRef<HTMLElement>(null);

  // Sticky CTA reveal on hero scroll exit
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStickyVisible(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // Reveal animations
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.classList.add("in");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

    const toggleFaq = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const item = el.parentElement;
    if (!item) return;
    const answer = item.querySelector<HTMLElement>(".faq-answer");
    const isOpen = item.classList.contains("open");

    // Close all
    document.querySelectorAll(".faq-item.open").forEach((i) => {
      i.classList.remove("open");
      const ans = i.querySelector<HTMLElement>(".faq-answer");
      if (ans) ans.style.maxHeight = "";
    });

    // Open clicked if it was closed
    if (!isOpen && answer) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasConsented) {
      setConsentError("Please confirm your privacy consent before submitting.");
      return;
    }
    setConsentError("");
    setFormSubmitted(true);
  };

  return (
    <>
<section className="hero" id="hero" ref={heroRef}>
  <div className="wrap">
    <div className="hero-inner">
      <div className="hero-content reveal">
        <div className="hero-breadcrumb">
          <Link href="/">HOME</Link> <span className="sep">/</span> <Link href="/#specialties">OUR SPECIALTIES</Link> <span className="sep">/</span> <span>ANAESTHESIOLOGY</span>
        </div>
        

        
        <h1 className="hero-title">Department of<br />Anaesthesiology</h1>
        
        <p className="hero-desc">
          Recognized as the best anaesthesiology hospital in Chengalpattu, our Anaesthesiology Department delivers comprehensive anaesthesia services, from general anaesthesia specialists to regional anaesthesia and a dedicated pain management clinic, ensuring every patient's safety and comfort before, during, and after surgery.
        </p>



        <div className="hero-ctas">
          <a href="#appointment" className="btn-primary">
            Book an Appointment
          </a>
          <a href="tel:+919644496444" className="btn-secondary">
            Call Now
          </a>
        </div>
      </div>
      
      <div className="hero-image-layer reveal">
        <div className="image-wrapper">
          <Image
            src="/images/specialties/anaesthesiology/hero-spec.avif"
            alt="Anaesthesiology Department - SRM Global Hospitals"
            fill
            style={{ objectFit: "cover", objectPosition: "80% center" }}
            priority
          />
        </div>
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     2. QUICK STATS BAR
     ════════════════════════════════════════════════  */}
<section className="stats-bar reveal">
  <div className="wrap">
    <div className="stats-grid">
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div className="stat-value">9+</div>
        <div className="stat-label">Anaesthesiology Specialists</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div className="stat-value">Advanced</div>
        <div className="stat-label">Anaesthesia Workstations &amp; Monitors</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div className="stat-value">24/7</div>
        <div className="stat-label">Critical Care &amp; ICU Support</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <div className="stat-value">Comprehensive</div>
        <div className="stat-label">Pain Management Care</div>
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     3. ABOUT THE DEPARTMENT
     ════════════════════════════════════════════════  */}
<section className="about" id="about">
  <div className="wrap">
    <div className="about-text reveal">
      <div className="section-label">About the Department</div>
      <h2 className="section-title">Comprehensive Anaesthesia Services in Chengalpattu</h2>
      <p>SRM Global Hospitals, recognized as the best anaesthesiology hospital in Chengalpattu, is home to an Anaesthesiology Department staffed by some of the region's most experienced anaesthesia services specialists. Equipped with advanced anaesthesia workstations, patient monitors, fiber-optic bronchoscopes, and video laryngoscopes, our team ensures the precise and safe administration of general anaesthesia, regional anaesthesia, and sedation for every kind of surgical procedure.</p>
      <p>From a thorough pre-operative assessment to managing anaesthesia for high-risk surgeries such as bariatric procedures, laparoscopy, thyroidectomy, and complex craniotomies, our general anaesthesia specialists work closely with our surgical, critical care, and pain management clinic teams to deliver safe, seamless perioperative care, including epidural anaesthesia and spinal anaesthesia for labour, orthopaedic, and abdominal procedures.</p>
    </div>
    <div className="about-img reveal">
      <div className="img-placeholder">
        <Image
          src="/images/specialties/anaesthesiology/dept-spec.avif"
          alt="Anaesthesia Workstation / Consultation - SRM Global Hospitals"
          fill
          style={{ objectFit: "cover", borderRadius: "var(--radius)" }}
        />
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     4. CONDITIONS WE TREAT
     ════════════════════════════════════════════════  */}
<section className="conditions" id="conditions">
  <div className="wrap">
    <div className="conditions-header reveal">
      <div className="section-label">What We Offer</div>
      <h2 className="section-title">Anaesthesia Services We Provide</h2>
      <p className="section-desc">Comprehensive anaesthesia and pain management services tailored to every patient and procedure.</p>
    </div>
    <div className="conditions-grid">
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/General-anesthesia.png" alt="General Anaesthesia" width={32} height={32} />
        </div>
        <h4>General Anaesthesia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Regional-anesthesia.png" alt="Regional Anaesthesia" width={32} height={32} />
        </div>
        <h4>Regional Anaesthesia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Sedation.png" alt="Sedation" width={32} height={32} />
        </div>
        <h4>Sedation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Pain-management.png" alt="Pain management" width={32} height={32} />
        </div>
        <h4>Pain management</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Epidural-anesthesia.png" alt="Epidural anesthesia" width={32} height={32} />
        </div>
        <h4>Epidural anesthesia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Spinal-anesthesia.png" alt="Spinal anesthesia" width={32} height={32} />
        </div>
        <h4>Spinal anesthesia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Local-anesthesia.png" alt="Local anesthesia" width={32} height={32} />
        </div>
        <h4>Local anesthesia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-different-surgeries.png" alt="Anesthesia for different surgeries" width={32} height={32} />
        </div>
        <h4>Anesthesia for different surgeries</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-labor-and-delivery.png" alt="Anesthesia for labor and delivery" width={32} height={32} />
        </div>
        <h4>Anesthesia for labor and delivery</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-critical-care.png" alt="Anesthesia for critical care" width={32} height={32} />
        </div>
        <h4>Anesthesia for critical care</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-Pediatric-Patients.png" alt="Anesthesia for pediatric patients" width={32} height={32} />
        </div>
        <h4>Anesthesia for pediatric patients</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-outpatient-procedures.png" alt="Anesthesia for outpatient procedures" width={32} height={32} />
        </div>
        <h4>Anesthesia for outpatient procedures</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-trauma-patients.png" alt="Anesthesia for trauma patients" width={32} height={32} />
        </div>
        <h4>Anesthesia for trauma patients</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-cardiac-surgeries.png" alt="Anesthesia for cardiac surgeries" width={32} height={32} />
        </div>
        <h4>Anesthesia for cardiac surgeries</h4>
      </div>

      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/anaesthesiology/anaesthesiology-icons/Anesthesia-for-neurosurgeries.png" alt="Anesthesia for neurosurgeries" width={32} height={32} />
        </div>
        <h4>Anesthesia for neurosurgeries</h4>
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     5. KEY TREATMENTS
     ════════════════════════════════════════════════  */}
<section className="treatments" id="treatments">
  <div className="wrap">
    <div className="treatments-header reveal">
      <div className="section-label">Our Treatments</div>
      <h2 className="section-title">Key Anaesthesia Procedures &amp; Services</h2>
      <p className="section-desc">Advanced anaesthesia and pain management procedures delivered by experienced anaesthesiology specialists.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </div>
        <h4>Pre-Operative Assessment</h4>
        <p>Detailed pre-anaesthesia evaluation of medical history, airway, and risk factors to plan the safest anaesthesia approach for your surgery.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
        </div>
        <h4>Regional Anaesthesia &amp; Nerve Blocks</h4>
        <p>Ultrasound-guided regional anaesthesia and peripheral nerve blocks that numb targeted areas while keeping patients comfortable.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="2" x2="12" y2="22"/><circle cx="12" cy="12" r="3"/></svg>
        </div>
        <h4>Spinal &amp; Epidural Anaesthesia</h4>
        <p>Precise spinal and epidural anaesthesia for lower-body surgeries, labour and delivery, and postoperative pain relief.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M12.59 19.41A2 2 0 1 0 14 16H2"/><path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"/></svg>
        </div>
        <h4>Sedation Services</h4>
        <p>Monitored sedation for endoscopy, minor procedures, and anxious patients, tailored to the depth of comfort each case requires.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Post-Operative Pain Management</h4>
        <p>Multidisciplinary acute and chronic pain management through our dedicated pain management clinic, using medication, nerve blocks, and therapy.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <h4>Anaesthesia for High-Risk &amp; Complex Surgeries</h4>
        <p>Specialized anaesthesia support for bariatric, cardiac, neurosurgical, and paediatric procedures, backed by 24/7 critical care.</p>
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     6. OUR DOCTORS
     ════════════════════════════════════════════════  */}
<section className="doctors" id="doctors">
  <div className="wrap">
    <div className="doctors-header reveal">
      <div className="section-label">Meet Our Experts</div>
      <h2 className="section-title">Our Anaesthesiologists</h2>
    </div>
    <div className="doctors-grid">
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/anaesthesiology/dr-varun.png" alt="Dr. Varun. C" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Varun. C</h4>
          <p>Senior Consultant, Anaesthesiology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/anaesthesiology/dr-sheerabdhi.png" alt="Dr. Ksheerabdhi" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Ksheerabdhi</h4>
          <p>Consultant, Anaesthesiology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
     </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     7. WHY CHOOSE US
     ════════════════════════════════════════════════  */}
<section className="why-choose reveal">
  <div className="wrap">
    <div className="why-choose-header">
      <div className="section-label">Why SRM Global</div>
      <h2 className="section-title">Why Choose Us</h2>
    </div>
    <div className="why-grid">
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h4>Advanced Technology &amp; Equipment</h4>
        <p>Cutting-edge anaesthesia workstations, fiber optic bronchoscopes, and video laryngoscopes for the highest standards of anaesthesia administration.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Specialized Anaesthesiology Team</h4>
        <p>Our anaesthesia specialists manage high-risk surgeries such as bariatric procedures, laparoscopy, thyroidectomy, and complex craniotomies.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Patient-Centric, Safety-First Care</h4>
        <p>Focused on patient safety and comfort, our dedicated team ensures a smooth and successful surgical experience.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
        </div>
        <h4>Pain Management Expertise</h4>
        <p>Our experienced team excels in acute and chronic pain management, utilizing various treatment modalities including ultrasound-guided blocks.</p>
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     8. APPOINTMENT CTA
     ════════════════════════════════════════════════  */}
<section className="appointment" id="appointment">
  <div className="wrap">
    <div className="appt-text reveal">
      <div className="section-label">Get in Touch</div>
      <h2 className="section-title">Ready for Safe, Comfortable Anaesthesia Care?</h2>
      <p>Schedule a pre-operative assessment or consultation with our anaesthesiology and pain management clinic specialists. As the best anaesthesiology hospital in Chengalpattu, we're here to make your surgery safe and your recovery comfortable.</p>
      <div className="appt-phone">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <a href="tel:+919644496444">+91 96444 96444</a>
      </div>
    </div>
    <div className="appt-form reveal">
      <h3>Book an Appointment</h3>
      {formSubmitted ? (
            <div style={{ textAlign: "center", padding: "30px 10px" }}>
              <div style={{ width: "60px", height: "60px", margin: "0 auto 16px", borderRadius: "50%", background: "#e8f9ee", color: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 style={{ color: "#16a34a", marginBottom: "8px" }}>Appointment Request Received</h3>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Thank you! Our consultation team will contact you shortly to confirm your slot.
              </p>
              <button
                type="button"
                className="btn-primary"
                style={{ marginTop: "20px" }}
                onClick={() => {
                  setFormSubmitted(false);
                  setHasConsented(false);
                  setConsentError("");
                }}
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit}>
        <div className="form-group">
          <input type="text" placeholder="Full Name" required />
        </div>
        <div className="form-row">
          <div className="form-group">
            <input type="tel" placeholder="Phone Number" required />
          </div>
          <div className="form-group">
            <input type="date" required />
          </div>
        </div>
        <div className="form-group">
          <textarea placeholder="Your Message (optional)"></textarea>
        </div>
        <FormPrivacyConsent
          checked={hasConsented}
          onChange={(checked) => {
            setHasConsented(checked);
            if (checked) setConsentError("");
          }}
          purpose="to contact you and coordinate your requested appointment"
          error={consentError}
        />
        <button type="submit" className="btn-primary">
          Submit Appointment Request
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </form>
          )}
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     9. FAQ
     ════════════════════════════════════════════════  */}
<section className="faq" id="faq">
  <div className="wrap">
    <div className="faq-header reveal">
      <div className="section-label">Have Questions?</div>
      <h2 className="section-title">Frequently Asked Questions</h2>
      <p className="section-desc">Find answers to common questions about our anaesthesiology services.</p>
    </div>
    <div className="faq-list">
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What happens during a pre-operative assessment?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">A pre-operative assessment involves a detailed review of your medical history, current medications, allergies, and an examination of your airway and overall fitness for anaesthesia. Based on this evaluation and any necessary investigations, our anaesthesiology specialists decide the safest and most suitable anaesthesia plan for your specific surgery.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is the difference between spinal and epidural anaesthesia?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Spinal anaesthesia is a single injection into the fluid around the spinal cord that produces a fast, dense block, commonly used for lower-body and orthopaedic surgeries. Epidural anaesthesia uses a thin catheter placed near the spinal nerves, allowing a slower, adjustable, and longer-lasting block, frequently used for labour and delivery and for extended post-surgical pain relief.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          Is general anaesthesia safe?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Yes. General anaesthesia administered by qualified anaesthesiology specialists using modern anaesthesia workstations and continuous monitoring is very safe for the vast majority of patients. Your anaesthesiologist reviews your health history beforehand and monitors your vital signs throughout the procedure to manage any risks promptly.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What are sedation services and when are they used?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Sedation services help patients stay calm and comfortable during procedures such as endoscopy, minor surgeries, or dental work, without the need for full general anaesthesia. Sedation can range from minimal (relaxed but awake) to deep sedation, and is continuously monitored by our anaesthesiology team throughout the procedure.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          How is the right anaesthesia chosen for my surgery?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">The choice of anaesthesia for surgery depends on the type and duration of the procedure, your overall health, and your personal preference. These factors are discussed during your pre-operative assessment, and your anaesthesiologist will recommend general, regional, spinal or epidural anaesthesia, or local anaesthesia with sedation, whichever is safest and most appropriate for you.</div>
        </div>
      </div>
    </div>
  </div>
</section>

{/*  ════════════════════════════════════════════════
     10. STICKY CTA
     ════════════════════════════════════════════════  */}
<div style={{ background: "var(--paper)", paddingBottom: "40px" }}>
  <div className="wrap">
    <HealthcareNotice variant="educational" />
  </div>
</div>

<div className={`sticky-cta ${isStickyVisible ? "show" : ""}`} id="stickyCta">
  <div className="wrap">
    <div className="sticky-cta-text">Need anaesthesia or pain management support?</div>
    <div className="sticky-cta-actions">
      <a href="#appointment" className="btn-primary">Book Appointment</a>
      <a href="tel:+919644496444" className="btn-call">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>+91 96444 96444</span>
      </a>
    </div>
  </div>
</div>

{/*  ════════════════════════════════════════════════
     FOOTER
     ════════════════════════════════════════════════  */}

    </>
  );
}
