import Link from "next/link";

export default function Header() {
  return (
    <header className="site">
      <div className="wrap nav">
        <Link href="/" className="logo">
          <span className="mark"></span> GadgetLens
        </Link>
        <nav className="links">
          <Link href="/reviews">Reviews</Link>
          <Link href="/#videos">Videos</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#how-we-test">How We Test</Link>
        </nav>
        <Link href="/reviews" className="nav-cta">
          Latest Verdict
        </Link>
      </div>
    </header>
  );
}
