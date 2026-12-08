import Link from "next/link";
import type { Route } from "next";

export interface HealthcareNoticeProps {
  variant?: "educational" | "testimonial";
  dark?: boolean;
  className?: string;
}

export default function HealthcareNotice({
  variant = "educational",
  dark = false,
  className = "",
}: HealthcareNoticeProps) {
  return (
    <aside
      className={`srm-healthcare-notice${
        dark ? " srm-healthcare-notice--dark" : ""
      }${className ? ` ${className}` : ""}`}
      aria-label={
        variant === "testimonial"
          ? "Patient testimonial and privacy notice"
          : "Medical information disclaimer"
      }
    >
      {variant === "testimonial" ? (
        <p style={{ margin: 0 }}>
          <strong>Patient Privacy &amp; Outcome Notice:</strong> Patient
          stories and video testimonials reflect individual experiences shared
          subject to patient/guardian authorization. Treatment outcomes vary by
          clinical condition and do not guarantee similar results.{" "}
          <Link href={"/medical-disclaimer" as Route}>Medical Disclaimer</Link>{" "}
          · <Link href={"/privacy-policy" as Route}>Privacy Policy</Link>
        </p>
      ) : (
        <p style={{ margin: 0 }}>
          <strong>Educational Health Information:</strong> Content on this page
          is provided for general educational purposes only and is not a
          substitute for professional medical advice, diagnosis, or treatment.
          Individual outcomes vary. For medical emergencies, call{" "}
          <a href="tel:+919644496444">+91 96444 96444</a> or visit the nearest
          emergency department.{" "}
          <Link href={"/medical-disclaimer" as Route}>
            Read Medical Disclaimer
          </Link>
        </p>
      )}
    </aside>
  );
}
