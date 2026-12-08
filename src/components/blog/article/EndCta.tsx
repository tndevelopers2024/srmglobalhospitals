import { HealthcareNotice } from "@/components/compliance";

export default function EndCta() {
  return (
    <>
      <div style={{ maxWidth: "1080px", margin: "28px auto 0", padding: "0 var(--gutter)" }}>
        <HealthcareNotice variant="educational" />
      </div>
      <section className="end-cta">
        <div className="end-cta-inner">
          <div>
            <h2>Reading is good. Talking to a specialist is better.</h2>{" "}
            <p>If anything in this article resonates with what you or a family member is experiencing, get a clinical opinion.</p>{" "}
          </div>{" "}
          <div className="end-cta-actions">
            <a href="tel:+919644496444" className="btn btn-outline">Call +91 96444 96444</a>{" "}
            <a href="#" className="btn btn-primary">Book Appointment</a>{" "}
          </div>{" "}
        </div>{" "}
      </section>
    </>
  );
}
