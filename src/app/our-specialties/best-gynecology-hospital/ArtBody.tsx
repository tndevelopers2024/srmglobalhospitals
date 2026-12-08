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
          <Link href="/">HOME</Link> <span className="sep">/</span> <Link href="/#specialties">OUR SPECIALTIES</Link> <span className="sep">/</span> <span>OBSTETRICS &AMP; GYNECOLOGY</span>
        </div>

        <h1 className="hero-title">Department of Obstetrics &amp; Gynecology</h1>

        <p className="hero-desc">
          Recognized as the best obstetrics and gynecology hospital in Chengalpattu, our gynecologists and obstetricians provide expert pregnancy care, from normal delivery and C-section to laparoscopic gynaecology surgery, infertility treatment, and high-risk pregnancy management at our dedicated maternity hospital.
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
            src="/images/specialties/obstetrics-gynecology/hero-spec1.avif"
            alt="obstetrics-gynecology Department - SRM Global Hospitals"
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
        <div className="stat-value">15</div>
        <div className="stat-label">Obstetrics &amp; Gynecology Specialists</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <div className="stat-value">Cutting-Edge</div>
        <div className="stat-label">Diagnostic &amp; Radiological Facilities</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div className="stat-value">Expert</div>
        <div className="stat-label">High-Risk Obstetrics Management</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <div className="stat-value">Comprehensive</div>
        <div className="stat-label">Care Across Women's Health Subspecialties</div>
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
      <h2 className="section-title">Comprehensive Women's Health Care in Chengalpattu</h2>
      <p>At SRM Global Hospitals Pvt Ltd, our Obstetrics and Gynaecology department encompasses a comprehensive healthcare specialty with a focus on two vital subspecialties. Obstetrics emphasizes the nuances of pregnancy, childbirth, and the postpartum phase, ensuring the well-being of both mother and child, while Gynaecology delves into the intricate sphere of female reproductive organs.</p>
      <p>As the best obstetrics and gynecology hospital in Chengalpattu, our subspecialties contribute to a holistic approach to women's health, including High-Risk Obstetrics, Reproductive Endocrinology and Infertility, Family Planning, and Pelvic Medicine and Reconstructive Surgery.</p>
    </div>
    <div className="about-img reveal">
      <div className="img-placeholder">
        <Image
          src="/images/specialties/obstetrics-gynecology/dept.avif"
          alt="Obstetrics & Gynecology Clinic / Consultation - SRM Global Hospitals"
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
      <p className="section-desc">Expert diagnosis and management across the full spectrum of obstetric and gynecological conditions.</p>
    </div>
    <div className="conditions-grid">
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/pregnancy-care.png" alt="Normal Pregnancy Care" width={32} height={32} />
        </div>
        <h4>Normal Pregnancy Care</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/highRisk-pregnancy.png" alt="High-Risk Pregnancy" width={32} height={32} />
        </div>
        <h4>High-Risk Pregnancy</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/gestational-diabetes.png" alt="Gestational Diabetes Mellitus (GDM)" width={32} height={32} />
        </div>
        <h4>Gestational Diabetes Mellitus (GDM)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/preeclampsia.png" alt="Pregnancy-Induced Hypertension (PIH) & Pre-eclampsia" width={32} height={32} />
        </div>
        <h4>Pregnancy-Induced Hypertension (PIH) &amp; Pre-eclampsia</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/multiple-pregnancy.png" alt="Multiple Pregnancies (Twins or Higher)" width={32} height={32} />
        </div>
        <h4>Multiple Pregnancies (Twins or Higher)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/pregnancy-loss.png" alt="Recurrent Pregnancy Loss" width={32} height={32} />
        </div>
        <h4>Recurrent Pregnancy Loss</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/ectopic-pregnancy.png" alt="Ectopic Pregnancy" width={32} height={32} />
        </div>
        <h4>Ectopic Pregnancy</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/menstrual_disorder.png" alt="Menstrual Disorders" width={32} height={32} />
        </div>
        <h4>Menstrual Disorders</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/polycystic-ovary-syndrome-pcos.png" alt="Polycystic Ovary Syndrome (PCOS)" width={32} height={32} />
        </div>
        <h4>Polycystic Ovary Syndrome (PCOS)</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/endometriosis.png" alt="Endometriosis" width={32} height={32} />
        </div>
        <h4>Endometriosis</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/fibroids.png" alt="Uterine Fibroids" width={32} height={32} />
        </div>
        <h4>Uterine Fibroids</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/ovarian-cysts.png" alt="Ovarian Cysts" width={32} height={32} />
        </div>
        <h4>Ovarian Cysts</h4>
      </div>
      <div className="condition-card reveal">
        <div className="condition-icon">
          <Image src="/images/specialties/obstetrics-gynecology/obstetrics-gynecology-icons/menopause-management.png" alt="Menopause and Hormonal Changes" width={32} height={32} />
        </div>
        <h4>Menopause and Hormonal Changes</h4>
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
      <h2 className="section-title">Key Treatments &amp; Services</h2>
      <p className="section-desc">Comprehensive obstetric and gynecological procedures delivered with precision and compassionate care.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Normal Delivery</h4>
        <p>Supportive, personalized care through normal delivery, with our maternity team guiding mothers through every stage of labor.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2" ry="2"/><path d="M9 14l2 2 4-4"/></svg>
        </div>
        <h4>C-Section</h4>
        <p>Safe, well-monitored C-section delivery performed by our obstetric team when a caesarean birth is medically indicated.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h4>Laparoscopic Gynaecology Surgery</h4>
        <p>Minimally invasive laparoscopic gynaecology surgery for fibroids, cysts, and other gynecological conditions, with faster recovery.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Infertility Treatment</h4>
        <p>Personalized infertility treatment through our Reproductive Endocrinology and Infertility subspecialty, tailored to each couple's needs.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h4>High-Risk Pregnancy Management</h4>
        <p>Close monitoring and specialized care for high-risk pregnancy cases, including multiple pregnancies, IUGR, and gestational diabetes.</p>
      </div>
      <div className="treatment-card reveal">
        <div className="treatment-card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        </div>
        <h4>Family Planning Services</h4>
        <p>Comprehensive family planning counseling and services, helping women and couples make informed reproductive health decisions.</p>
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
      <h2 className="section-title">Our Obstetrics &amp; Gynecology Specialists</h2>
    </div>
    <div className="doctors-grid">
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-rk-vidhyalakshmi.png" alt="Dr. R.K. Vidhyalakshmi" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. R.K. Vidhyalakshmi</h4>
          <p className="doctor-qualification">MBBS, DGO, FICOG</p>
          <p>Senior Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-p-mathumathi.png" alt="Dr. P. Mathumathi" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. P. Mathumathi</h4>
          <p className="doctor-qualification">MBBS, DGO, MD, DNB, FICOG</p>
          <p>Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-harini-sivamani.png" alt="Dr. Karini Sivamani" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Karini Sivamani</h4>
          <p className="doctor-qualification">MBBS, DGO, DNB, FICOG, FMAS</p>
          <p>Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-prithiv-raj.png" alt="Dr. Prithiv Raj. O G" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Prithiv Raj. O G</h4>
          <p className="doctor-qualification">MBBS, MS</p>
          <p>Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-sahana.png" alt="Dr. Sahana. M" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Sahana. M</h4>
          <p className="doctor-qualification">MS, DNB</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-karthiga-prabhu.png" alt="Dr. Karthiga Prabhu. J" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Karthiga Prabhu. J</h4>
          <p className="doctor-qualification">MBBS, MS, FICOG, CIMP</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-shanmuga-priya.png" alt="Dr. C. Shanmuga Priya" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. C. Shanmuga Priya</h4>
          <p className="doctor-qualification">MBBS, MD, DGO</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-anuradha.png" alt="Dr. Anuradha. M" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Anuradha. M</h4>
          <p className="doctor-qualification">MBBS, MS, FICOG, FIAOG</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-sajeetha-kumari.png" alt="Dr. Sajeetha Kumari. R" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Sajeetha Kumari. R</h4>
          <p className="doctor-qualification">MBBS, MS, DGO, FICOG, FMAS</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-swarnalatha.png" alt="Dr. M. Swarnalatha" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. M. Swarnalatha</h4>
          <p className="doctor-qualification">MBBS, MS, FICOG</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-maithayee-sen.png" alt="Dr. Maithayee Isen" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Maithayee Isen</h4>
          <p className="doctor-qualification">MBBS, MD, FICOG</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-vinodhini.png" alt="Dr. Vinodhini. S" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Vinodhini. S</h4>
          <p className="doctor-qualification">MBBS, MS, DNB</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-uma-maheswari.png" alt="Dr. Uma Maheswari. S" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Uma Maheswari. S</h4>
          <p className="doctor-qualification">MBBS, DGO, DNB</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-shakthimani.png" alt="Dr. S.M. Shakthimani" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. S.M. Shakthimani</h4>
          <p className="doctor-qualification">MBBS, MS, DGO</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-hamsathvani.png" alt="Dr. Hamsathvani. I" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Hamsathvani. I</h4>
          <p className="doctor-qualification">MBBS, MS</p>
          <p>Visiting Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
      <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-susmitha-sree.png" alt="Dr. Susmitha Shree. P" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Susmitha Shree. P</h4>
          <p className="doctor-qualification">MBBS, MS</p>
          <p>Junior Consultant, Obstetrics &amp; Gynecology</p>
          <a href="#appointment" className="btn-primary">Book Appointment</a>
        </div>
      </div>
        <div className="doctor-card reveal">
        <div className="doctor-photo"><Image src="/images/specialties/obstetrics-gynecology/dr-monisha.png" alt="Dr. Monisha Ramesh Kumar" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} /></div>
        <div className="doctor-info">
          <h4>Dr. Monisha Ramesh Kumar</h4>
          <p className="doctor-qualification">MBBS, MS</p>
          <p>Registrar</p>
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
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
        <h4>Comprehensive Care</h4>
        <p>Our Obstetrics and Gynaecology services cover the entire spectrum of women's health, ensuring thorough and personalized care.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h4>Expertise in Subspecialities</h4>
        <p>With specialists in various subspecialties, we provide targeted and advanced care for specific women's health concerns.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h4>High-Risk Obstetrics Management</h4>
        <p>Our expertise extends to managing high-risk obstetric cases, including multiple pregnancies, IUGR, gestational diabetes, and more.</p>
      </div>
      <div className="why-item">
        <div className="why-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
        </div>
        <h4>Patient-Centric Approach</h4>
        <p>We prioritize patient comfort and well-being, offering a supportive environment for women throughout their healthcare journey.</p>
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
      <h2 className="section-title">Ready to Take the Next Step in Your Women's Health Journey?</h2>
      <p>Schedule a consultation with our gynecologist or obstetrician for pregnancy care, infertility treatment, or a routine women's health check. As the best obstetrics and gynecology hospital in Chengalpattu, we combine advanced care with a personalized plan for every patient.</p>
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
      <p className="section-desc">Find answers to common questions about our obstetrics and gynecology services.</p>
    </div>
    <div className="faq-list">
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          When should I see a gynecologist or obstetrician?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">You should see a gynecologist or obstetrician for routine women's health checkups, irregular periods, pelvic pain, pregnancy care, or if you are trying to conceive and want to discuss fertility.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What is the difference between a normal delivery and a C-section?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">A normal delivery is a vaginal birth that progresses naturally, while a C-section is a surgical delivery performed when it is safer for mother or baby. Our obstetric team recommends the right approach based on your specific pregnancy.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What does laparoscopic gynaecology surgery involve?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Laparoscopic gynaecology surgery uses small incisions and a camera to treat conditions such as fibroids, cysts, and endometriosis, typically resulting in less pain and a faster recovery than open surgery.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          When should a couple consider infertility treatment?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">Couples who have been trying to conceive for over a year without success, or longer than six months if the woman is over 35, should consider consulting our team for infertility treatment.</div>
        </div>
      </div>
      <div className="faq-item reveal">
        <div className="faq-question" onClick={toggleFaq}>
          What makes a pregnancy high-risk?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div className="faq-answer">
          <div className="faq-answer-inner">A pregnancy may be considered high-risk due to factors such as multiple pregnancies, gestational diabetes, pre-eclampsia, or a pre-existing health condition, all of which call for closer monitoring through high-risk pregnancy management.</div>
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
    <div className="sticky-cta-text">Have a women's health concern?</div>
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
