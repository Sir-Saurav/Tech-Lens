import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col">
            <div className="logo" style={{ marginBottom: 10 }}>
              <span className="mark"></span> GadgetLens
            </div>
            <p style={{ fontSize: 13.5, color: "var(--ink-soft)", maxWidth: 220 }}>
              Video-tested gadget reviews. We test it before we recommend it.
            </p>
          </div>
          <div className="foot-col">
            <h5>Categories</h5>
            <Link href="/reviews?category=smart-home">Smart Home</Link>
            <Link href="/reviews?category=laptops">Laptops</Link>
            <Link href="/reviews?category=cameras">Cameras</Link>
            <Link href="/reviews?category=audio">Audio</Link>
          </div>
          <div className="foot-col">
            <h5>Site</h5>
            <Link href="/#how-we-test">How We Test</Link>
            <Link href="/#videos">All Videos</Link>
            <Link href="/about">About</Link>
          </div>
          <div className="foot-col">
            <h5>Legal</h5>
            <Link href="/disclosure">Affiliate Disclosure</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} GadgetLens. All rights reserved.</span>
          <span className="mono">gadgetlens.store</span>
        </div>
      </div>
    </footer>
  );
}
