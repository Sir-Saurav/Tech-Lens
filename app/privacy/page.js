import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = { title: "Privacy Policy — GadgetLens" };

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <section className="section" style={{ borderTop: "none", paddingTop: 48 }}>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <h1 className="display" style={{ fontSize: 32, marginBottom: 24 }}>
            Privacy Policy
          </h1>
          <p style={{ marginBottom: 16, color: "var(--ink-soft)" }}>
            This is placeholder text — replace with your actual privacy
            policy before launch. At minimum, cover: what data you collect
            (analytics, cookies), how affiliate links work, whether you use
            any advertising/tracking scripts, and how visitors can contact
            you with questions.
          </p>
          <p style={{ color: "var(--ink-soft)" }}>
            If you serve visitors in the EU/UK or California, you likely
            need GDPR/CCPA-compliant language here — consider a proper
            privacy-policy generator or legal review rather than relying on
            generic template text alone.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
