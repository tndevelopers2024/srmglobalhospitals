import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { HeaderTop, SiteHeader, SiteFooter } from "@/components/layout";
import { siteConfig } from "@/lib/site";

export interface LegalTocItem {
  id: string;
  label: string;
}

export interface LegalPageLayoutProps {
  title: string;
  eyebrow?: string;
  subtitle: string;
  currentPath:
    | "/privacy-policy"
    | "/terms-and-conditions"
    | "/medical-disclaimer"
    | "/cookie-policy";
  toc: LegalTocItem[];
  children: ReactNode;
}

const LEGAL_NAV: Array<{ href: Route; label: string; path: string }> = [
  { href: "/privacy-policy" as Route, label: "Privacy Policy", path: "/privacy-policy" },
  {
    href: "/terms-and-conditions" as Route,
    label: "Terms & Conditions",
    path: "/terms-and-conditions",
  },
  {
    href: "/medical-disclaimer" as Route,
    label: "Medical Disclaimer",
    path: "/medical-disclaimer",
  },
  { href: "/cookie-policy" as Route, label: "Cookie Policy", path: "/cookie-policy" },
];

export default function LegalPageLayout({
  title,
  eyebrow = "Legal & Compliance",
  subtitle,
  currentPath,
  toc,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <HeaderTop />
      <SiteHeader />
      <main id="main-content" className="legal-page">
        <header className="legal-hero">
          <div className="container">
            <nav className="legal-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Legal &amp; Policies</span>
              <span aria-hidden="true">/</span>
              <span>{title}</span>
            </nav>
            <span className="legal-eyebrow">{eyebrow}</span>
            <h1 className="legal-title">{title}</h1>
            <p className="legal-subtitle">{subtitle}</p>
            <div className="legal-meta-strip">
              <span>Entity: {siteConfig.legalName}</span>
              <span>Status: Draft Pending Legal &amp; Management Sign-Off</span>
              <span>
                Enquiries:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  style={{ color: "#7dd3fc", textDecoration: "underline" }}
                >
                  {siteConfig.contact.email}
                </a>
              </span>
            </div>

            <div className="legal-draft-banner" role="note">
              <strong>Draft Legal Notice — Requires Review &amp; Approval:</strong>{" "}
              This document has been prepared as a compliance draft based on a
              technical audit of the SRM Global Hospitals website. Items marked{" "}
              <code>[CONFIRMATION REQUIRED]</code> contain operational, retention,
              or designated officer details that must be verified and approved in
              writing by hospital management and qualified Indian legal counsel
              before formal publication.
            </div>
          </div>
        </header>

        <div className="legal-main">
          <div className="container">
            <div className="legal-shell">
              <aside className="legal-sidebar" aria-label="Document navigation">
                <div className="legal-side-card">
                  <h2 className="legal-side-heading">On this page</h2>
                  <ul className="legal-toc-list">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="legal-side-card">
                  <h2 className="legal-side-heading">Legal &amp; Policies</h2>
                  <ul className="legal-nav-list">
                    {LEGAL_NAV.map((item) => (
                      <li key={item.path}>
                        <Link
                          href={item.href}
                          className={
                            currentPath === item.path ? "active" : undefined
                          }
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="legal-side-card">
                  <h2 className="legal-side-heading">Hospital Contact</h2>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: "#334155",
                      margin: "0 0 8px",
                    }}
                  >
                    <strong>{siteConfig.legalName}</strong>
                    <br />
                    Mahatma Gandhi Road, Potheri, SRM Nagar, Kattankulathur,
                    Tamil Nadu 603203, India
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: "#334155",
                      margin: 0,
                    }}
                  >
                    Email:{" "}
                    <a href={`mailto:${siteConfig.contact.email}`}>
                      {siteConfig.contact.email}
                    </a>
                    <br />
                    Phone:{" "}
                    <a href={`tel:${siteConfig.contact.emergencyPhone}`}>
                      {siteConfig.contact.emergencyPhoneDisplay}
                    </a>
                  </p>
                </div>
              </aside>

              <article className="legal-content">{children}</article>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
