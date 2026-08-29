import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = { title: "About — GadgetLens" };

export default function AboutPage() {
  return (
    <>
      <Header />
      <section className="section" style={{ borderTop: "none", paddingTop: 48 }}>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <h1 className="display" style={{ fontSize: 32, marginBottom: 24 }}>
            About GadgetLens
          </h1>
          <p style={{ marginBottom: 16, color: "var(--ink-soft)" }}>
            Replace this placeholder with a real author/team bio, your
            actual testing process in more depth, and how long you've been
            reviewing gadgets. Google's quality systems and readers both
            weigh this page — a vague or generic About page is a common
            reason review sites lose reader (and search) trust.
          </p>
          <p style={{ color: "var(--ink-soft)" }}>
            Mention who is behind GadgetLens, why you started it, and link
            to your YouTube channels here.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
