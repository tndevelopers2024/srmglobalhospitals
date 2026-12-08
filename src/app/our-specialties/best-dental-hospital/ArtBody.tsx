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
          <Link href="/">HOME</Link> <span className="sep">/</span> <Link href="/#specialties">OUR SPECIALTIES</Link> <span className="sep">/</span> <span>DENTAL/OMFS</span>
        </div>

        <h1 className="hero-title">Department of Dental &amp; Oral and Maxillofacial Surgery</h1>

        <p className="hero-desc">
          Recognized as the best dental and oral surgery hospital in Chengalpattu, our Dental/OMFS team combines oral and maxillofacial surgery, dental implants, and wisdom tooth removal with advanced jaw surgery expertise, delivered by experienced dental surgery specialists for every stage of oral health.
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
            src="/images/specialties/dental-omfs/hero-spec1.avif"
            alt="dental-omfs Department - SRM Global Hospitals"
            fill
            style={{ objectFit: "cover", objectPosition: "top center" }}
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
        <div className="stat-value">Experienced</div>
        <div className="stat-label">Dental &amp; OMFS Specialists</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div className="stat-value">Advanced</div>
        <div className="stat-label">Digital Imaging &amp; Surgical Suites</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div className="stat-value">24/7</div>
        <div className="stat-label">Emergency &amp; Trauma Dental Care</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <div className="stat-value">Comprehensive</div>
        <div className="stat-label">Dental &amp; OMFS Care</div>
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
      <h2 className="section-title">Comprehensive Dental &amp; Oral and Maxillofacial Surgery in Chengalpattu</h2>
      <p>SRM Global Hospitals, recognized as the best dental and oral surgery hospital in Chengalpattu, brings together dentists, oral surgeons, orthodontists, endodontists, and prosthodontists under one Dental &amp; OMFS department. From routine dental procedures such as cleanings and fillings to complex oral and maxillofacial surgery for facial trauma and oral cancers, our team is equipped with advanced diagnostic imaging, surgical suites, and dental laboratories to deliver accurate diagnosis and effective treatment.</p>
      <p>Our dental surgery specialists offer dental implants, wisdom tooth removal, jaw surgery, orthodontic treatment, and impacted tooth extraction alongside advanced procedures such as cleft palate surgery, TMJ treatment, and dental trauma treatment. We work closely with our critical care and reconstructive surgery teams to provide patient-centered, comprehensive care that improves both oral health and overall well-being.</p>
    </div>
    <div className="about-img reveal">
      <div className="img-placeholder">
        <Image
          src="/images/specialties/dental-omfs/dept-spec.avif"
          alt="Dental Surgical Suite / Consultation - SRM Global Hospitals"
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
      <div className="section-label">What We Treat</div>
      <h2 className="section-title">Conditions We Treat</h2>
      <p className="section-desc">Expert diagnosis and treatment across the full range of dental and oral and maxillofacial conditions.</p>
    </div>
    <div className="conditions-grid">
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/tooth-extraction.png" alt="Tooth Extraction" width={32} height={32} />
        </div>
        <h4>Tooth Extraction</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/dental-implants.png" alt="Dental Implants" width={32} height={32} />
        </div>
        <h4>Dental Implants</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/orthognathic-surgery.png" alt="Orthognathic Surgery" width={32} height={32} />
        </div>
        <h4>Orthognathic Surgery</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/jw-fractures.png" alt="Jaw Fractures" width={32} height={32} />
        </div>
        <h4>Jaw Fractures</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/wisdom-teeth-removal.png" alt="Wisdom Teeth Removal" width={32} height={32} />
        </div>
        <h4>Wisdom Teeth Removal</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/temporomandibular-joint-disorders.png" alt="Temporomandibular Joint Disorders" width={32} height={32} />
        </div>
        <h4>Temporomandibular Joint Disorders</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/fcial-trauma.png" alt="Facial Trauma" width={32} height={32} />
        </div>
        <h4>Facial Trauma</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/cleft-lip-and-palate-repair.png" alt="Cleft Lip and Palate Repair" width={32} height={32} />
        </div>
        <h4>Cleft Lip and Palate Repair</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/oral-cancer-surgery.png" alt="Oral Cancer Surgery" width={32} height={32} />
        </div>
        <h4>Oral Cancer Surgery</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/bone-grafting.png" alt="Bone Grafting" width={32} height={32} />
        </div>
        <h4>Bone Grafting</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/facial-reconstruction.png" alt="Facial Reconstruction" width={32} height={32} />
        </div>
        <h4>Facial Reconstruction</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/salivary-gland-disorders.png" alt="Salivary Gland Disorders" width={32} height={32} />
        </div>
        <h4>Salivary Gland Disorders</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/dental-infections.png" alt="Dental Infections" width={32} height={32} />
        </div>
        <h4>Dental Infections</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/oral-pathology.png" alt="Oral Pathology" width={32} height={32} />
        </div>
        <h4>Oral Pathology</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/dental-omfs/dental-omfs-icons/sleep-apnea-surgery.png" alt="Sleep Apnea Surgery" width={32} height={32} />
        </div>
        <h4>Sleep Apnea Surgery</h4>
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
      <h2 className="section-title">Key Treatments &amp; Procedures</h2>
      <p className="section-desc">Advanced dental and oral and maxillofacial procedures delivered by experienced dental surgery specialists.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/></svg>
        </div>
        <h4>Dental Implants</h4>
        <p>Permanent, natural-looking dental implants that restore missing teeth, chewing function, and confident smiles.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>
        </div>
        <h4>Wisdom &amp; Impacted Tooth Extraction</h4>
        <p>Safe surgical removal of wisdom teeth and impacted teeth to relieve pain, crowding, and infection risk.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
        </div>
        <h4>Jaw Surgery (Orthognathic Surgery)</h4>
        <p>Corrective jaw surgery to realign the jaw and bite, improving facial balance, chewing, and breathing.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
        </div>
        <h4>TMJ Treatment</h4>
        <p>Diagnosis and treatment of temporomandibular joint disorders to relieve jaw pain, clicking, and restricted movement.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
        </div>
        <h4>Cleft Lip and Palate Surgery</h4>
        <p>Reconstructive surgery for cleft lip and palate to restore appearance, speech, and normal feeding function.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg>
        </div>
        <h4>Orthodontic Treatment</h4>
        <p>Braces and orthodontic care to correct misaligned teeth and bites for a healthier, straighter smile.</p>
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
      <h2 className="section-title">Our Dental &amp; OMFS Team</h2>
    </div>
    <div className="doctors-grid">
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/dental-omfs/dr-siva-shankar.png" alt="Dr. S. Siva Shankar" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. S. Siva Shankar</h4>
          <p>Consultant, Dental</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo">Doctor Photo Placeholder</div>
        <div className="doctor-info">
          <h4>Dr. [Doctor Name]</h4>
          <p>Consultant, Oral &amp; Maxillofacial Surgery</p>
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
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Expertise</h4>
        <p>Our team comprises highly skilled dental specialists and oral and maxillofacial surgeons, equipped to handle everything from routine dental care to complex surgical procedures.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h4>State-of-the-Art Facilities</h4>
        <p>Advanced dental facilities equipped with digital imaging systems and minimally invasive surgical techniques for accurate diagnosis and effective treatment.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Comprehensive Dental Services</h4>
        <p>From routine check-ups and restorative procedures to dental implants and oral and maxillofacial surgery, our multidisciplinary approach delivers personalized treatment plans.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <h4>Patient-Centered Care</h4>
        <p>We prioritize your comfort, safety, and well-being, taking time to listen to your concerns and ensure you feel confident throughout your dental journey.</p>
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
      <h2 className="section-title">Ready for a Healthier Smile?</h2>
      <p>Schedule a consultation with our dental surgery specialists for implants, wisdom tooth removal, orthodontic treatment, or oral and maxillofacial surgery. As the best dental and oral surgery hospital in Chengalpattu, we are here to restore your smile and confidence.</p>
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
      <p className="section-desc">Find answers to common questions about our dental and oral and maxillofacial surgery services.</p>
    </div>
    <div className="faq-list">
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is oral and maxillofacial surgery?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Oral and maxillofacial surgery is a surgical specialty that treats conditions of the mouth, jaws, and face. It covers procedures such as wisdom tooth removal, jaw surgery, facial trauma treatment, cleft lip and palate repair, and reconstructive surgery after injury or disease.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          How do I know if I need dental implants?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Dental implants are recommended for patients with one or more missing teeth who want a permanent, natural-looking replacement. During a consultation, our specialists assess your jawbone density and gum health with imaging to confirm you are a suitable candidate for implant placement.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          When should an impacted wisdom tooth be removed?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Removal is usually recommended when an impacted wisdom tooth causes pain, infection, crowding, or damage to neighboring teeth. Many impacted teeth are identified on a routine dental X-ray before symptoms appear, so early evaluation helps prevent complications.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is TMJ treatment and what does it involve?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">TMJ treatment addresses disorders of the temporomandibular joint that cause jaw pain, clicking, or restricted movement. Care typically starts with conservative options such as bite splints, physiotherapy, and medication, and progresses to jaw surgery only in severe or persistent cases.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What happens during dental trauma treatment after an injury?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Dental trauma treatment provides prompt care for injuries such as broken, loosened, or knocked-out teeth and facial trauma. Depending on severity, treatment may include splinting, root canal therapy, repositioning of teeth, or reconstructive and orthognathic surgery for more serious facial injuries.</div>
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
    <div className="sticky-cta-text">Need dental or oral surgery care?</div>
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
