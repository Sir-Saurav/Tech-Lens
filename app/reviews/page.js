import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import products from "../../data/products";

export const metadata = {
  title: "All Reviews — GadgetLens"
};

export default function ReviewsPage() {
  return (
    <>
      <Header />
      <section className="section" style={{ borderTop: "none", paddingTop: 48 }}>
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">All verdicts</h2>
          </div>
          <div className="grid-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
