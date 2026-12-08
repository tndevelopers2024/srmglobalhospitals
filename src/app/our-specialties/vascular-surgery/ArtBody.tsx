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
          <Link href="/">HOME</Link> <span className="sep">/</span> <Link href="/#specialties">OUR SPECIALTIES</Link> <span className="sep">/</span> <span>VASCULAR SURGERY</span>
        </div>

        <h1 className="hero-title">Vascular Surgery</h1>

        <p className="hero-desc">
          At SRM Global Hospitals, our vascular surgery department provides exceptional care for patients with a wide range of vascular conditions affecting the arteries, veins, and lymphatic system, led by a team of highly skilled vascular surgeons offering comprehensive diagnostic evaluations, innovative treatments, and personalized care plans.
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
            src="/images/specialties/vascular-surgery/hero-spec.avif"
            alt="vascular-surgery Department - SRM Global Hospitals"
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
        <div className="stat-label">Vascular &amp; Endovascular Surgeons</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M12.59 19.41A2 2 0 1 0 14 16H2"/><path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"/></svg>
        </div>
        <div className="stat-value">Minimally Invasive</div>
        <div className="stat-label">Endovascular Procedures</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div className="stat-value">Comprehensive</div>
        <div className="stat-label">Vascular Diagnostic Care</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div className="stat-value">Multidisciplinary</div>
        <div className="stat-label">Patient-Centered Care Team</div>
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
      <h2 className="section-title">Comprehensive Vascular Surgery Care in Chengalpattu</h2>
      <p>At SRM Global Hospitals, the Vascular Surgery department is dedicated to providing exceptional care for patients with a wide range of vascular conditions. Led by a team of highly skilled vascular surgeons, the department offers comprehensive diagnostic evaluations, innovative treatments, and personalized care plans to address conditions affecting the arteries, veins, and lymphatic system.</p>
      <p>From minimally invasive endovascular procedures to complex open surgeries, the Vascular Surgery team at SRM Global Hospitals utilizes state-of-the-art techniques and advanced technologies to deliver optimal outcomes for patients. The department is supported by a multidisciplinary team of specialists, including interventional radiologists, cardiologists, vascular nurses, and rehabilitation therapists, ensuring a holistic approach to patient care.</p>
    </div>
    <div className="about-img reveal">
      <div className="img-placeholder">
        <Image
          src="/images/specialties/vascular-surgery/dept.avif"
          alt="Vascular Surgery Operating Theatre - SRM Global Hospitals"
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
      <p className="section-desc">Comprehensive diagnosis and treatment for conditions affecting the arteries, veins, and lymphatic system.</p>
    </div>
    <div className="conditions-grid">
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/peripheral-arterial-disease-pad.png" alt="Peripheral Arterial Disease (PAD)" width={32} height={32} />
        </div>
        <h4>Peripheral Arterial Disease (PAD)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/aneurysms-aortic-peripheral.png" alt="Aneurysms (Aortic, Peripheral)" width={32} height={32} />
        </div>
        <h4>Aneurysms (Aortic, Peripheral)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/deep-vein-thrombosis-dvt.png" alt="Deep Vein Thrombosis (DVT)" width={32} height={32} />
        </div>
        <h4>Deep Vein Thrombosis (DVT)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/varicose-veins.png" alt="Varicose Veins" width={32} height={32} />
        </div>
        <h4>Varicose Veins</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/carotid-artery-disease.png" alt="Carotid Artery Disease" width={32} height={32} />
        </div>
        <h4>Carotid Artery Disease</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/thoracic-outlet-syndrome.png" alt="Thoracic Outlet Syndrome" width={32} height={32} />
        </div>
        <h4>Thoracic Outlet Syndrome</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/renal-artery-stenosis.png" alt="Renal Artery Stenosis" width={32} height={32} />
        </div>
        <h4>Renal Artery Stenosis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/raynauds-disease.png" alt="Raynaud's Disease" width={32} height={32} />
        </div>
        <h4>Raynaud's Disease</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/chronic-venous-insufficiency.png" alt="Chronic Venous Insufficiency" width={32} height={32} />
        </div>
        <h4>Chronic Venous Insufficiency</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/lymphedema.png" alt="Lymphedema" width={32} height={32} />
        </div>
        <h4>Lymphedema</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/vascular-trauma.png" alt="Vascular Trauma" width={32} height={32} />
        </div>
        <h4>Vascular Trauma</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/aortoiliac-occlusive-disease.png" alt="Aortoiliac Occlusive Disease" width={32} height={32} />
        </div>
        <h4>Aortoiliac Occlusive Disease</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/mesenteric-ischemia.png" alt="Mesenteric Ischemia" width={32} height={32} />
        </div>
        <h4>Mesenteric Ischemia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/thromboangiitis-obliterans-buergers-disease.png" alt="Thromboangiitis Obliterans (Buerger's Disease)" width={32} height={32} />
        </div>
        <h4>Thromboangiitis Obliterans (Buerger's Disease)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/vascular-surgery/vascular-surgery-icons/venous-ulcers.png" alt="Venous Ulcers" width={32} height={32} />
        </div>
        <h4>Venous Ulcers</h4>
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
      <p className="section-desc">A full spectrum of treatment options, from non-invasive imaging to minimally invasive endovascular procedures and complex open surgery.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>
        </div>
        <h4>Non-Invasive Vascular Imaging</h4>
        <p>Advanced diagnostic imaging techniques to accurately assess blood flow and vascular health without the need for invasive procedures.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <h4>Angioplasty &amp; Stenting</h4>
        <p>Minimally invasive endovascular procedures that open narrowed or blocked arteries, restoring healthy blood flow with a faster recovery.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Endovascular Aneurysm Repair</h4>
        <p>Minimally invasive repair of aortic and peripheral aneurysms through small incisions, reducing recovery time and surgical risk.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h4>Endovascular Procedures</h4>
        <p>Catheter-based minimally invasive techniques used to diagnose and treat a wide range of vascular conditions with precision.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2" ry="2"/><path d="M9 14l2 2 4-4"/></svg>
        </div>
        <h4>Complex Open Vascular Surgery</h4>
        <p>Surgical reconstruction and repair for complex vascular conditions that require an open surgical approach for the best outcome.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Multidisciplinary Vascular Care</h4>
        <p>Coordinated treatment planning with interventional radiologists, cardiologists, and vascular medicine experts for integrated, comprehensive care.</p>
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
      <h2 className="section-title">Our Vascular Surgery Specialists</h2>
    </div>
    <div className="doctors-grid">
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/vascular-surgery/dr-karthick-kalaiselvan.png" alt="Dr. Karthik Kalaiselvan" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Karthik Kalaiselvan</h4>
          <p className="doctor-qualification">MBBS, MS, DNB</p>
          <p>Consultant, Vascular Surgery</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/vascular-surgery/dr-arun-ezhilarasan.png" alt="Dr. Arun Ezhilarasan" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Arun Ezhilarasan</h4>
          <p className="doctor-qualification">MBBS, MS, MCh</p>
          <p>Consultant, Vascular &amp; Endovascular Surgeon</p>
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
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
        </div>
        <h4>Specialised Vascular Surgeons</h4>
        <p>At SRM Global Hospitals, our vascular surgery department is led by a team of highly skilled and experienced vascular surgeons. They specialize in treating conditions affecting the arteries, veins, and lymphatic system, ensuring you receive the highest standard of care.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        </div>
        <h4>Comprehensive Vascular Care</h4>
        <p>Whether you are dealing with peripheral artery disease, carotid artery disease, aortic aneurysms, venous insufficiency, or any other vascular condition, our team provides comprehensive care from diagnosis through to recovery.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Multidisciplinary Approach</h4>
        <p>Our vascular surgery team collaborates closely with other specialists, including interventional radiologists, cardiologists, and vascular medicine experts, to provide integrated and multidisciplinary care.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <h4>Minimally Invasive Techniques</h4>
        <p>Whenever possible, we utilize minimally invasive techniques such as angioplasty, stenting, and endovascular repair to treat vascular conditions with shorter recovery times and reduced risk of complications.</p>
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
      <h2 className="section-title">Ready to Address Your Vascular Health Concerns?</h2>
      <p>Schedule a consultation with our vascular surgeons for varicose veins treatment, peripheral artery disease, or a minimally invasive endovascular procedure. As a trusted vascular surgery hospital in Chengalpattu, we combine specialized expertise with a personalized care plan for every patient.</p>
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
      <p className="section-desc">Find answers to common questions about our vascular surgery services.</p>
    </div>
    <div className="faq-list">
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What are the warning signs of peripheral artery disease?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Peripheral artery disease often causes leg pain or cramping while walking, numbness, or slow-healing wounds on the feet or legs. Our vascular surgeons diagnose PAD using non-invasive vascular imaging before recommending treatment.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          When is varicose vein treatment necessary?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Varicose vein treatment is generally recommended when veins cause persistent pain, swelling, skin changes, or venous ulcers, rather than for cosmetic reasons alone. Our team can advise on the most suitable minimally invasive option.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is the difference between angioplasty and open vascular surgery?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Angioplasty is a minimally invasive endovascular procedure that opens narrowed or blocked arteries using a catheter, while open vascular surgery involves a surgical incision to repair or bypass the affected vessel. Our surgeons recommend the approach best suited to your condition.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          How is deep vein thrombosis (DVT) treated?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">DVT treatment typically begins with blood-thinning medication to prevent clot growth, with minimally invasive procedures considered for more severe cases. Prompt diagnosis and treatment help reduce the risk of complications such as pulmonary embolism.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          Is an aortic aneurysm always an emergency?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Not always. Smaller aortic aneurysms are often monitored regularly with imaging, while larger or rapidly growing aneurysms may need endovascular or open surgical repair. Your vascular surgeon will recommend the right monitoring or treatment plan based on its size and growth rate.</div>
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
    <div className="sticky-cta-text">Dealing with a vascular health concern?</div>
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
