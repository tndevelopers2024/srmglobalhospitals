"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { Route } from "next";
import { siteConfig } from "@/lib/site";
import { openCookiePreferences } from "@/lib/consent";

export default function SiteFooter() {
  const pathname = usePathname();
  const footerBottomRef = useRef<HTMLDivElement>(null);
  const [hasStickyBar, setHasStickyBar] = useState(false);
  const [stickyHeight, setStickyHeight] = useState(60);

  useEffect(() => {
    let ticking = false;

    const getStickyElements = () => {
      return document.querySelectorAll<HTMLElement>(".sticky-bar, .sticky-cta");
    };

    const detectSticky = () => {
      const els = getStickyElements();
      if (els.length > 0) {
        setHasStickyBar(true);
        let maxH = 0;
        els.forEach((el) => {
          if (el.offsetHeight > maxH) maxH = el.offsetHeight;
        });
        if (maxH > 0) setStickyHeight(maxH);
      } else {
        setHasStickyBar(false);
      }
    };

    detectSticky();
    const t1 = setTimeout(detectSticky, 200);
    const t2 = setTimeout(detectSticky, 600);

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const footerBottom = footerBottomRef.current;
          const els = getStickyElements();
          const floatingCta = document.querySelector<HTMLElement>(".floating-cta");

          if (footerBottom && els.length > 0) {
            const rect = footerBottom.getBoundingClientRect();
            const winH = window.innerHeight;

            if (rect.top < winH) {
              const overlap = Math.max(0, winH - rect.top);
              els.forEach((el) => {
                el.style.bottom = `${overlap}px`;
                // Ensure sticky bar stays visible when docked in footer
                if (el.classList.contains("sticky-bar")) {
                  el.classList.add("visible");
                } else if (el.classList.contains("sticky-cta")) {
                  el.classList.add("show");
                  el.classList.add("visible");
                }
              });
              if (floatingCta) {
                floatingCta.style.bottom = `${overlap + 28}px`;
              }
            } else {
              els.forEach((el) => {
                el.style.bottom = "0px";
              });
              if (floatingCta) {
                floatingCta.style.bottom = "";
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      detectSticky();
      onScroll();
    }, { passive: true });

    onScroll();

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      const els = getStickyElements();
      els.forEach((el) => {
        el.style.bottom = "";
      });
      const floatingCta = document.querySelector<HTMLElement>(".floating-cta");
      if (floatingCta) {
        floatingCta.style.bottom = "";
      }
    };
  }, [pathname]);

  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link href="/" className="brand footer-brand" aria-label="SRM Global Hospitals">
              <img src="/images/srm-logo-final.png" alt="SRM Global Hospitals" className="brand-logo" />{" "}
            </Link>{" "}
            <p>A 200-bed super speciality hospital in Chengalpattu, Chennai. Seven centres of excellence, AI-assisted patient monitoring, and dedicated international patient services.</p>{" "}
            <div style={{ margin: "14px 0 16px" }}>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13.5px",
                  color: "#e2e8f0",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                {siteConfig.contact.email}
              </a>
            </div>{" "}
            <div className="footer-social">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>{" "}
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
                </svg>
              </a>{" "}
              <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>{" "}
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
                </svg>
              </a>{" "}
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48L15.5 11.75z" />
                </svg>
              </a>{" "}
            </div>{" "}
          </div>{" "}
          <div className="footer-col">
            <h4>Care</h4>{" "}
            <ul>
              <li>
                <Link href="/#coe">Clinical Excellence</Link>
              </li>{" "}
              <li>
                <Link href="/#specialties">Specialties</Link>
              </li>{" "}
              <li>
                <Link href="/best-doctors">Doctors</Link>
              </li>{" "}
              <li>
                <Link href="/contact-us#book-appointment">Health Packages</Link>
              </li>{" "}
              <li>
                <Link href={"/international-hospital" as Route}>International Patients</Link>
              </li>{" "}
              <li>
                <Link href="/services">Hospital Services</Link>
              </li>{" "}
              <li>
                <Link href="/clinical-excellence/emergency-and-critical-care">Emergency</Link>
              </li>{" "}
              <li>
                <Link href="https://srmrehab.com/" target="empty">SRM Rehab</Link>
              </li>{" "}
            </ul>{" "}
          </div>{" "}
          <div className="footer-col">
            <h4>Patients &amp; Visitors</h4>{" "}
            <ul>
              <li>
                <Link href={"/book-an-appointment" as Route}>Book an Appointment</Link>
              </li>{" "}
              <li>
                <Link href="/#insurance">Insurance &amp; Cashless</Link>
              </li>{" "}
              <li>
                <Link href="/contact-us#contact-details">Admissions</Link>
              </li>{" "}
              <li>
                <Link href="/contact-us#hospital-location">Visitor Information</Link>
              </li>{" "}
              <li>
                <Link href="/contact-us#contact-details">Medical Records</Link>
              </li>{" "}
              <li>
                <Link href="/#stories">Patient Stories</Link>
              </li>{" "}
            </ul>{" "}
          </div>{" "}
          <div className="footer-col">
            <h4>About SRM</h4>{" "}
            <ul>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>{" "}
              <li>
                <Link href="/leadership-team">Leadership Team</Link>
              </li>{" "}
              <li>
                <Link href="/#quality">Quality &amp; Accreditation</Link>
              </li>{" "}
              <li>
                <Link href="/careers">Careers</Link>
              </li>{" "}
              <li>
                <Link href={"/careers/doctors" as Route}>Doctor Careers</Link>
              </li>{" "}
              <li>
                <Link href={"/careers/hospital-staff" as Route}>Staff Careers</Link>
              </li>{" "}
              <li>
                <Link href="/in-the-media">Newsroom</Link>
              </li>{" "}
              <li>
                <Link href="/blogs">Insights Blog</Link>
              </li>{" "}
              <li>
                <Link href={"/contact-us" as Route}>Contact Us</Link>
              </li>{" "}
            </ul>{" "}
          </div>{" "}
          <div className="footer-col">
            <h4>Legal &amp; Policies</h4>{" "}
            <ul>
              <li>
                <Link href={"/privacy-policy" as Route}>Privacy Policy</Link>
              </li>{" "}
              <li>
                <Link href={"/terms-and-conditions" as Route}>Terms &amp; Conditions</Link>
              </li>{" "}
              <li>
                <Link href={"/cookie-policy" as Route}>Cookie Policy</Link>
              </li>{" "}
              <li>
                <Link href={"/medical-disclaimer" as Route}>Medical Disclaimer</Link>
              </li>{" "}
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={openCookiePreferences}
                >
                  Cookie Preferences
                </button>
              </li>{" "}
            </ul>{" "}
          </div>{" "}
        </div>{" "}
        <div
          className="footer-sticky-spacer"
          style={{ height: hasStickyBar ? `${stickyHeight + 16}px` : 0 }}
        />{" "}
        <div className="footer-bottom" ref={footerBottomRef}>
          <div>©️ 2026 SRM Global Hospitals (A part of SRM Group). All Rights Reserved.</div>{" "}
          <div className="footer-bottom-links">
            <Link href={"/privacy-policy" as Route}>Privacy Policy</Link>{" "}
            <Link href={"/medical-disclaimer" as Route}>Medical Disclaimer</Link>{" "}
            <a href="/sitemap.xml">Sitemap</a>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}
