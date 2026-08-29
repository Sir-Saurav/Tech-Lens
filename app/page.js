import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import ApertureScore from "../components/ApertureScore";
import products from "../data/products";

export default function HomePage() {
  const featured = products[3]; // Osmo Pocket 3 as the hero feature
  const latest = products.slice(0, 3);

  return (
    <>
      <Header />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Video-tested · Not spec-sheet guessed</div>
            <h1 className="hero-head display">
              We put it through
              <br />
              the <span className="accent">lens</span> before it
              <br />
              goes in your cart.
            </h1>
            <p className="hero-sub">
              Every product on GadgetLens is unboxed, used, and scored on
              camera first. No AI-written filler, no copy-pasted spec sheets
              — real verdicts, with the video to prove it.
            </p>
            <div className="hero-actions">
              <a href="#videos" className="btn-primary">
                Watch Latest Review
              </a>
              <a href="/reviews" className="btn-secondary">
                Browse Verdicts
              </a>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-thumb">
              <div className="play"></div>
            </div>
            <div className="feature-body">
              <div className="tag">
                Just Tested · {featured.category}
              </div>
              <h3>{featured.name}</h3>
              <div className="feature-row">
                <span style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>
                  {featured.summary}
                </span>
                <ApertureScore score={featured.score} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="videos">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">Latest verdicts</h2>
            <a href="/reviews" className="see-all">
              View all →
            </a>
          </div>
          <div className="grid-3">
            {latest.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how-we-test">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">How we test</h2>
          </div>
          <div className="steps">
            <div className="step">
              <div className="num mono">01 / SOURCE</div>
              <h4>We buy or receive the unit</h4>
              <p>Every product is physically in hand before we form an opinion on it.</p>
            </div>
            <div className="step">
              <div className="num mono">02 / USE</div>
              <h4>Real conditions, on camera</h4>
              <p>Battery life, build quality, and performance filmed as it happens.</p>
            </div>
            <div className="step">
              <div className="num mono">03 / SCORE</div>
              <h4>Rated on the aperture scale</h4>
              <p>A 0–10 score across performance, value, and reliability.</p>
            </div>
            <div className="step">
              <div className="num mono">04 / PUBLISH</div>
              <h4>Video and verdict, together</h4>
              <p>The full test video sits right next to the written breakdown.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="trust-strip">
            <p>
              <strong>Independent affiliate disclosure:</strong> GadgetLens
              earns a commission on qualifying purchases made through links
              on this site. It never affects which products we choose to
              test or how we score them.
            </p>
            <a href="/disclosure" className="btn-secondary" style={{ whiteSpace: "nowrap" }}>
              Read our policy
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
