import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ApertureScore from "../../../components/ApertureScore";
import products, { getProductBySlug } from "../../../data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} Review — GadgetLens`,
    description: product.verdict
  };
}

function verdictWord(score) {
  if (score >= 9) return "Exceptional";
  if (score >= 8) return "Excellent";
  if (score >= 7) return "Good";
  if (score >= 5) return "Average";
  return "Below Average";
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <>
      <Header />
      <section className="section" style={{ borderTop: "none", paddingTop: 40 }}>
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link> / <Link href="/reviews">Reviews</Link> /{" "}
            {product.name}
          </div>

          <div className="detail-grid">
            <div className="detail-media">
              <span className="mono" style={{ color: "var(--ink-soft)", fontSize: 13 }}>
                Product image
              </span>
            </div>

            <div className="detail-info">
              <span className="cat-tag">{product.category} · Tested by {product.channel}</span>
              <h1 className="display">{product.name}</h1>

              <div className="detail-score-row">
                <ApertureScore score={product.score} size="lg" />
                <div>
                  <div className="verdict-label">Our verdict</div>
                  <div className="verdict-word">{verdictWord(product.score)}</div>
                </div>
              </div>

              <div className="detail-price mono">{product.price}</div>

              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="btn-primary"
                style={{ width: "100%", textAlign: "center" }}
              >
                Check Price on Amazon
              </a>
              <p style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 10 }}>
                As an Amazon Associate, GadgetLens earns from qualifying purchases.
              </p>
            </div>
          </div>

          {product.youtubeId ? (
            <div className="video-embed">
              <iframe
                width="100%"
                height="100%"
                style={{ borderRadius: 10 }}
                src={`https://www.youtube.com/embed/${product.youtubeId}`}
                title={`${product.name} review video`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="video-embed">
              <span className="mono" style={{ fontSize: 13, opacity: 0.6 }}>
                Video coming soon
              </span>
            </div>
          )}

          <p style={{ fontSize: 16, maxWidth: 720, marginBottom: 40 }}>
            {product.verdict}
          </p>

          <div className="pros-cons">
            <div className="pc-box pros">
              <h4>What we liked</h4>
              <ul>
                {product.pros.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="pc-box cons">
              <h4>What we didn't</h4>
              <ul>
                {product.cons.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3 style={{ fontSize: 20, marginBottom: 16 }}>Tested specs</h3>
          <table className="spec-table">
            <tbody>
              {product.specs.map(([label, value], i) => (
                <tr key={i}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Footer />
    </>
  );
}
