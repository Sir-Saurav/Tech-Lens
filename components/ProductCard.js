import Link from "next/link";
import ApertureScore from "./ApertureScore";

export default function ProductCard({ product }) {
  return (
    <Link href={`/reviews/${product.slug}`} className="p-card" style={{ display: "block" }}>
      <div className="p-thumb">
        <span className="cat">{product.category}</span>
      </div>
      <div className="p-body">
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <div className="p-foot">
          <span className="price">{product.price}</span>
          <ApertureScore score={product.score} size="sm" />
        </div>
      </div>
    </Link>
  );
}
