import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = { title: "Affiliate Disclosure — GadgetLens" };

export default function DisclosurePage() {
  return (
    <>
      <Header />
      <section className="section" style={{ borderTop: "none", paddingTop: 48 }}>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <h1 className="display" style={{ fontSize: 32, marginBottom: 24 }}>
            Affiliate Disclosure
          </h1>
          <p style={{ marginBottom: 16, color: "var(--ink-soft)" }}>
            GadgetLens is a participant in the Amazon Associates Program, an
            affiliate advertising program designed to provide a means for
            sites to earn advertising fees by linking to Amazon.com and
            affiliated sites.
          </p>
          <p style={{ marginBottom: 16, color: "var(--ink-soft)" }}>
            When you click a product link on this site and make a qualifying
            purchase, we may earn a small commission at no additional cost
            to you.
          </p>
          <p style={{ color: "var(--ink-soft)" }}>
            This never affects which products we choose to test, or the
            score we give them. Our verdicts are based on hands-on testing,
            documented on video, independent of any commission relationship.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
