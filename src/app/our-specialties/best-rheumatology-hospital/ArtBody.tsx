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
          <Link href="/">HOME</Link> <span className="sep">/</span> <Link href="/#specialties">OUR SPECIALTIES</Link> <span className="sep">/</span> <span>RHEUMATOLOGY</span>
        </div>

        <h1 className="hero-title">Rheumatology</h1>

        <p className="hero-desc">
          Recognized as the best rheumatology hospital in Chengalpattu, our rheumatologists and arthritis specialists provide comprehensive autoimmune disease treatment, from rheumatoid arthritis treatment and lupus treatment to gout treatment and ankylosing spondylitis treatment, delivered by a dedicated rheumatology department.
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
            src="/images/specialties/rheumatology/hero-spec.avif"
            alt="rheumatology Department - SRM Global Hospitals"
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
        <div className="stat-value">2</div>
        <div className="stat-label">Rheumatology Specialists</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div className="stat-value">Advanced</div>
        <div className="stat-label">Diagnostic &amp; Imaging Tools</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2" ry="2"/><path d="M9 14l2 2 4-4"/></svg>
        </div>
        <div className="stat-value">Comprehensive</div>
        <div className="stat-label">Rheumatic &amp; Autoimmune Care</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div className="stat-value">Multidisciplinary</div>
        <div className="stat-label">Collaborative Care Team</div>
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
      <h2 className="section-title">Comprehensive Rheumatic and Autoimmune Care in Chengalpattu</h2>
      <p>The Rheumatology department at SRM Global Hospitals is dedicated to providing comprehensive care for patients with rheumatic diseases, autoimmune disorders, and musculoskeletal conditions. Led by a team of experienced rheumatologists, the department offers personalized treatment plans tailored to each patient's unique needs, focusing on symptom management, disease modification, and improving overall quality of life.</p>
      <p>With a multidisciplinary approach, the Rheumatology department at SRM Global Hospitals collaborates closely with other specialties such as orthopedics, physiotherapy, and immunology to provide integrated care for conditions including rheumatoid arthritis, osteoarthritis, lupus, ankylosing spondylitis, and gout, using advanced diagnostic techniques to accurately diagnose and monitor rheumatic diseases and enable timely, targeted interventions.</p>
    </div>
    <div className="about-img reveal">
      <div className="img-placeholder">
        <Image
          src="/images/specialties/rheumatology/dept-1.avif"
          alt="Rheumatology Clinic / Consultation - SRM Global Hospitals"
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
      <p className="section-desc">Expert diagnosis and management across the full spectrum of rheumatic, autoimmune, and musculoskeletal conditions.</p>
    </div>
    <div className="conditions-grid">
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/rheumatoid-arthritis.png" alt="Rheumatoid Arthritis" width={32} height={32} />
        </div>
        <h4>Rheumatoid Arthritis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/osteoarthritis.png" alt="Osteoarthritis" width={32} height={32} />
        </div>
        <h4>Osteoarthritis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/systemic-lupus-erythematosus-sle.png" alt="Systemic Lupus Erythematosus (SLE)" width={32} height={32} />
        </div>
        <h4>Systemic Lupus Erythematosus (SLE)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/sjogrens-syndrome.png" alt="Sjögren's Syndrome" width={32} height={32} />
        </div>
        <h4>Sjögren's Syndrome</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/ankylosing-spondylitis.png" alt="Ankylosing Spondylitis" width={32} height={32} />
        </div>
        <h4>Ankylosing Spondylitis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/psoriatic-arthritis.png" alt="Psoriatic Arthritis" width={32} height={32} />
        </div>
        <h4>Psoriatic Arthritis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/gout.png" alt="Gout" width={32} height={32} />
        </div>
        <h4>Gout</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/fibromyalgia.png" alt="Fibromyalgia" width={32} height={32} />
        </div>
        <h4>Fibromyalgia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/polymyalgia-rheumatica.png" alt="Polymyalgia Rheumatica" width={32} height={32} />
        </div>
        <h4>Polymyalgia Rheumatica</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/giant-cell-arteritis.png" alt="Giant Cell Arteritis" width={32} height={32} />
        </div>
        <h4>Giant Cell Arteritis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/reactive-arthritis.png" alt="Reactive Arthritis" width={32} height={32} />
        </div>
        <h4>Reactive Arthritis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/juvenile-idiopathic-arthritis.png" alt="Juvenile Idiopathic Arthritis" width={32} height={32} />
        </div>
        <h4>Juvenile Idiopathic Arthritis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/systemic-sclerosis-scleroderma.png" alt="Systemic Sclerosis (Scleroderma)" width={32} height={32} />
        </div>
        <h4>Systemic Sclerosis (Scleroderma)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/vasculitis.png" alt="Vasculitis" width={32} height={32} />
        </div>
        <h4>Vasculitis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/rheumatology/rheumatology-icons/myositis.png" alt="Myositis" width={32} height={32} />
        </div>
        <h4>Myositis</h4>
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
      <p className="section-desc">A combination of medication, physical therapy, and monitoring to manage rheumatic disease and preserve joint function.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2" ry="2"/><path d="M9 14l2 2 4-4"/></svg>
        </div>
        <h4>Rheumatoid Arthritis Treatment</h4>
        <p>Disease-modifying anti-rheumatic drugs and biologics to control inflammation and slow the progression of rheumatoid arthritis.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Lupus Treatment</h4>
        <p>Comprehensive lupus treatment combining immune-modulating medication with regular monitoring to manage flares and protect organ function.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/></svg>
        </div>
        <h4>Gout Treatment</h4>
        <p>Medication management and lifestyle modifications to control uric acid levels and prevent recurrent gout flares.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v6"/><path d="M12 16v6"/><path d="M5 9l7-2 7 2"/><path d="M5 15l7 2 7-2"/></svg>
        </div>
        <h4>Ankylosing Spondylitis Treatment</h4>
        <p>A combination of medication and physical therapy to reduce spinal inflammation, ease stiffness, and preserve mobility.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="5" r="2"/><path d="M6 21l3-9 3 3 3-3 3 9"/><path d="M12 8v4"/></svg>
        </div>
        <h4>Fibromyalgia Treatment</h4>
        <p>An individualized combination of medication, physical therapy, and lifestyle modifications to manage widespread pain and fatigue.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h4>Diagnostic Monitoring &amp; Joint Injections</h4>
        <p>Blood tests, imaging studies such as X-rays, ultrasound, and MRI, and joint injections used to diagnose and manage disease activity over time.</p>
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
      <h2 className="section-title">Our Rheumatology Specialists</h2>
    </div>
    <div className="doctors-grid">
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/rheumatology/dr-panchapakesan.png" alt="Dr. C. Panchapakesan" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. C. Panchapakesan</h4>
          <p className="doctor-qualification">MBBS, MD</p>
          <p>Senior Consultant, Rheumatology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/rheumatology/dr-aravindan-a.png" alt="Dr. Aravindhan. A" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Aravindhan. A</h4>
          <p className="doctor-qualification">MBBS, MD, DM</p>
          <p>Senior Consultant, Rheumatology</p>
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
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2" ry="2"/><path d="M9 14l2 2 4-4"/></svg>
        </div>
        <h4>Expert Rheumatologists</h4>
        <p>Our rheumatology department is led by a team of experienced rheumatologists who specialize in the diagnosis and treatment of a wide range of rheumatic diseases, equipped to provide personalized and effective care for each patient.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Comprehensive Care</h4>
        <p>Comprehensive care for rheumatoid arthritis, osteoarthritis, lupus, gout, vasculitis, and other autoimmune and inflammatory conditions, from diagnosis through ongoing management with tailored care plans.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h4>Advanced Treatment Modalities</h4>
        <p>A range of advanced treatment modalities including disease-modifying anti-rheumatic drugs, biologics, corticosteroids, physical therapy, lifestyle modifications, and joint injections.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
        </div>
        <h4>Multidisciplinary Approach</h4>
        <p>We collaborate closely with orthopedic surgeons, physical therapists, occupational therapists, and pain management specialists to address every aspect of your condition.</p>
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
      <h2 className="section-title">Ready to Manage Your Joint and Autoimmune Health?</h2>
      <p>Schedule a consultation with our rheumatologists for rheumatoid arthritis treatment, lupus treatment, gout treatment, or ankylosing spondylitis treatment. As the best rheumatology hospital in Chengalpattu, we combine advanced treatment modalities with a personalized care plan for every patient.</p>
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
      <p className="section-desc">Find answers to common questions about our rheumatology services.</p>
    </div>
    <div className="faq-list">
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          When should I see a rheumatologist?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Consider seeing a rheumatologist if you have persistent joint pain, swelling, or stiffness, especially in the morning, or symptoms suggesting an autoimmune condition such as unexplained fatigue, skin rashes, or fever alongside joint symptoms.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is the difference between rheumatoid arthritis and osteoarthritis?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Rheumatoid arthritis is an autoimmune disease where the body's immune system attacks the joints, while osteoarthritis is a degenerative condition caused by wear and tear on joint cartilage over time. Rheumatoid arthritis treatment and osteoarthritis management differ accordingly.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          Can lupus be managed effectively?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Yes. With the right lupus treatment, including medication management and regular monitoring, most patients can control flares, protect organ function, and lead a good quality of life.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What triggers a gout flare and how is it treated?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Gout flares are triggered by elevated uric acid levels, often linked to diet, alcohol, or certain medications. Gout treatment combines medication to relieve acute flares with long-term therapy and lifestyle changes to prevent recurrence.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What does ankylosing spondylitis treatment involve?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Ankylosing spondylitis treatment combines anti-inflammatory medication or biologics with physical therapy and regular exercise to reduce spinal inflammation, ease stiffness, and preserve mobility and posture.</div>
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
    <div className="sticky-cta-text">Have a joint pain or autoimmune concern?</div>
    <div className="sticky-cta-actions">
      <a href="#appointment" className="btn-primary">Book Appointment</a>
      <a href="tel:+919644496444" className="btn-call">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>+91 96444 96444</span>
      </a>
    </div>
  </div>
</div>
    </>
  );
}
