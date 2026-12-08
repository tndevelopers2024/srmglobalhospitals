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
          <Link href="/">HOME</Link> <span className="sep">/</span> <Link href="/#specialties">OUR SPECIALTIES</Link> <span className="sep">/</span> <span>PHYSICAL MEDICINE AND REHABILITATION</span>
        </div>

        <h1 className="hero-title">Leading Physical Medicine And Rehabilitation Hospital</h1>

        <p className="hero-desc">
          The Physical Medicine and Rehabilitation department at SRM Global Hospitals is dedicated to restoring and enhancing the functional independence of individuals affected by disabilities, injuries, or illness, with personalized treatment plans in stroke rehabilitation, spinal cord injury rehabilitation, orthopedic rehabilitation, and sports injury rehabilitation.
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
            src="/images/specialties/physical-medicine-rehabilitation/hero-spec.avif"
            alt="physical-medicine-rehabilitation Department - SRM Global Hospitals"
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
        <div className="stat-value">Expert</div>
        <div className="stat-label">Rehabilitation Specialists</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div className="stat-value">Advanced</div>
        <div className="stat-label">Rehabilitation Facilities &amp; Equipment</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2" ry="2"/><path d="M9 14l2 2 4-4"/></svg>
        </div>
        <div className="stat-value">Personalized</div>
        <div className="stat-label">Treatment Plans for Every Patient</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div className="stat-value">Multidisciplinary</div>
        <div className="stat-label">Team Approach to Rehabilitation</div>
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
      <h2 className="section-title">Comprehensive Rehabilitation Care in Chengalpattu</h2>
      <p>The Physical Medicine and Rehabilitation department at SRM Global Hospitals is dedicated to restoring and enhancing the functional abilities of individuals affected by disabilities or injuries. Led by a team of dedicated therapists, the department focuses on comprehensive rehabilitation strategies aimed at improving physical functionality and overall quality of life.</p>
      <p>Our team of rehabilitation medicine specialists, occupational therapists, physical therapists, and speech-language pathologists work collaboratively to develop individualized treatment plans that address a wide range of conditions, including musculoskeletal injuries, neurological disorders, and chronic pain management, helping patients recovering from injury, illness, or surgery achieve optimal functional independence.</p>
    </div>
    <div className="about-img reveal">
      <div className="img-placeholder">
        <Image
          src="/images/specialties/physical-medicine-rehabilitation/dept-1.avif"
          alt="Physical Medicine and Rehabilitation Clinic - SRM Global Hospitals"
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
      <p className="section-desc">Comprehensive rehabilitation programs to restore function, mobility, and independence for every patient.</p>
    </div>
    <div className="conditions-grid">
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/stroke-rehabilitation.png" alt="Stroke Rehabilitation" width={32} height={32} />
        </div>
        <h4>Stroke Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/spinal-cord-injury-rehabilitation.png" alt="Spinal Cord Injury Rehabilitation" width={32} height={32} />
        </div>
        <h4>Spinal Cord Injury Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/traumatic-brain-injury-rehabilitation.png" alt="Traumatic Brain Injury Rehabilitation" width={32} height={32} />
        </div>
        <h4>Traumatic Brain Injury Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/amputation-rehabilitation.png" alt="Amputation Rehabilitation" width={32} height={32} />
        </div>
        <h4>Amputation Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/orthopedic-rehabilitation.png" alt="Orthopedic Rehabilitation" width={32} height={32} />
        </div>
        <h4>Orthopedic Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/sports-injury-rehabilitation.png" alt="Sports Injury Rehabilitation" width={32} height={32} />
        </div>
        <h4>Sports Injury Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/chronic-pain-management.png" alt="Chronic Pain Management" width={32} height={32} />
        </div>
        <h4>Chronic Pain Management</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/neurological-rehabilitation.png" alt="Neurological Rehabilitation" width={32} height={32} />
        </div>
        <h4>Neurological Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/cardiac-rehabilitation.png" alt="Cardiac Rehabilitation" width={32} height={32} />
        </div>
        <h4>Cardiac Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/pulmonary-rehabilitation.png" alt="Pulmonary Rehabilitation" width={32} height={32} />
        </div>
        <h4>Pulmonary Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/geriatric-rehabilitation.png" alt="Geriatric Rehabilitation" width={32} height={32} />
        </div>
        <h4>Geriatric Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/pediatric-rehabilitation.png" alt="Pediatric Rehabilitation" width={32} height={32} />
        </div>
        <h4>Pediatric Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/vocational-rehabilitation.png" alt="Vocational Rehabilitation" width={32} height={32} />
        </div>
        <h4>Vocational Rehabilitation</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/assistive-device-training.png" alt="Assistive Device Training" width={32} height={32} />
        </div>
        <h4>Assistive Device Training</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/physical-medicine-rehabilitation/physical-medicine-rehabilitation-icons/gait-and-balance-training.png" alt="Gait and Balance Training" width={32} height={32} />
        </div>
        <h4>Gait and Balance Training</h4>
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
      <p className="section-desc">A multidisciplinary combination of therapies and modalities tailored to each patient's recovery goals.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
        </div>
        <h4>Physical Therapy</h4>
        <p>Targeted exercises and manual techniques to rebuild strength, mobility, and function after injury, surgery, or illness.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v9"/><path d="M6 15l-1.5-1.5a2 2 0 0 0-3 2.6l4.4 5.5c1 1.2 2.4 2.4 4.6 2.4h4a5 5 0 0 0 5-5v-6a2 2 0 1 0-4 0"/></svg>
        </div>
        <h4>Occupational Therapy</h4>
        <p>Training in daily living skills and fine motor tasks to help patients regain independence at home and at work.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
        </div>
        <h4>Speech-Language Therapy</h4>
        <p>Support for swallowing, speech, and communication difficulties following stroke, traumatic brain injury, or neurological conditions.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="5" r="2"/><path d="M6 21l3-9 3 3 3-3 3 9"/><path d="M12 8v4"/></svg>
        </div>
        <h4>Manual Therapy &amp; Therapeutic Exercise</h4>
        <p>Hands-on manual therapy combined with progressive therapeutic exercise programs to relieve pain and restore movement.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <h4>Electrical Stimulation &amp; Modalities</h4>
        <p>Electrical stimulation and other advanced modalities used alongside therapy to reduce pain and support muscle recovery.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12c1.5-4 3.5-4 5 0s3.5 4 5 0 3.5-4 5 0 3.5 4 5 0"/></svg>
        </div>
        <h4>Aquatic Therapy</h4>
        <p>Water-based therapeutic exercise that reduces joint stress while building strength, balance, and endurance.</p>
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
      <div className="section-label">Meet Our Expert</div>
      <h2 className="section-title">Our Physical Medicine and Rehabilitation Team</h2>
    </div>
    <div className="doctors-grid doctors-grid-three">
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/physical-medicine-rehabilitation/dr-karthikeyan-r.png" alt="Dr. Karthikeyan. P" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Karthikeyan. P</h4>
          <p className="doctor-qualification">MBBS, PG, MD (PMR)</p>
          <p>Chief Consultant, Physical Medicine &amp; Rehabilitation</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>

      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/physical-medicine-rehabilitation/dr-Jishnu-p.png" alt="Dr. Jishnu P" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Jishnu P</h4>
          <p className="doctor-qualification">MBBS, MD(Physical Medical and Rehabilitation), DNB</p>
          <p>Specialist in Physical Medicine &amp; Rehabilitation</p>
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
        <h4>Expert Care</h4>
        <p>SRM PMR department is led by a team of expert rehabilitation specialists dedicated to helping individuals recover from injuries, surgeries, or chronic conditions and improve their quality of life.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Multidisciplinary Team Approach</h4>
        <p>Our rehabilitation team collaborates closely with physicians, physical therapists, occupational therapists, speech-language pathologists, and social workers so every aspect of recovery is addressed.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20l9-5-9-5-9 5 9 5z"/><path d="M12 10L3 5l9-5 9 5-9 5z"/><path d="M3 15l9 5 9-5"/></svg>
        </div>
        <h4>Personalized Treatment Plans</h4>
        <p>We tailor treatment plans to each patient's specific goals, whether regaining mobility, improving strength, or enhancing overall function.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h4>Advanced Techniques</h4>
        <p>Manual therapy, therapeutic exercises, assistive devices, electrical stimulation, aquatic therapy, and other advancements ensure effective and innovative treatment.</p>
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
      <h2 className="section-title">Ready to Begin Your Recovery Journey?</h2>
      <p>Schedule a consultation with our rehabilitation specialists for stroke rehabilitation, spinal cord injury rehabilitation, sports injury rehabilitation, or chronic pain management. As a leading physical medicine and rehabilitation hospital, we combine multidisciplinary expertise with a personalized treatment plan for every patient.</p>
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
      <p className="section-desc">Find answers to common questions about our physical medicine and rehabilitation services.</p>
    </div>
    <div className="faq-list">
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What does a Physical Medicine and Rehabilitation specialist treat?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">A PMR specialist treats a wide range of conditions affecting movement and function, including stroke, spinal cord injury, traumatic brain injury, amputation, sports injuries, and chronic pain, using non-surgical rehabilitation methods.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          When should I start rehabilitation after a stroke or injury?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Rehabilitation is generally most effective when started as early as safely possible after a stroke, injury, or surgery, since early intervention helps maximize recovery of function and independence.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is the difference between physical therapy and occupational therapy?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Physical therapy focuses on restoring movement, strength, and mobility, while occupational therapy helps patients regain the skills needed for daily activities at home and work. Our team often combines both for comprehensive recovery.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          How long does a rehabilitation program typically take?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Duration varies depending on the condition and each patient's goals and abilities, ranging from a few weeks for a sports injury to several months for stroke or spinal cord injury rehabilitation.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          Can rehabilitation help with chronic pain management?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Yes. A combination of manual therapy, therapeutic exercise, and modalities such as electrical stimulation can significantly reduce chronic pain and improve daily function.</div>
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
    <div className="sticky-cta-text">Recovering from an injury or surgery?</div>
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
