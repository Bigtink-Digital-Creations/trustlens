import Link from "next/link";
import { productGroups } from "../products/catalog";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-connect">
          <span>Connect with TrustLens</span>
          <div className="footer-socials" aria-label="Contact TrustLens">
            <a href="mailto:hello@trustlens.ai" aria-label="Email TrustLens">✉</a>
            <a href="mailto:hello@trustlens.ai?subject=TrustLens%20partnership" aria-label="Ask about a partnership">↗</a>
            <a href="mailto:hello@trustlens.ai?subject=TrustLens%20research" aria-label="Ask about research collaboration">✳</a>
            <a href="mailto:hello@trustlens.ai?subject=TrustLens%20clinical%20pilot" aria-label="Ask about a clinical pilot">＋</a>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand-block">
            <Link className="brand footer-brand" href="/" aria-label="TrustLens home">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M16 3 27 7v8c0 7.2-4.6 12.5-11 15-6.4-2.5-11-7.8-11-15V7l11-4Z" />
                  <path d="m10 16 4 4 8-9" />
                </svg>
              </span>
              <span>trustlens<span className="brand-period">.</span></span>
            </Link>
            <h2>Make a clearer<br />picture of care.</h2>
            <a className="footer-cta" href="mailto:hello@trustlens.ai">
              Talk to our team <span aria-hidden="true">↗</span>
            </a>
          </div>

          {productGroups.map((group) => (
            <div className="footer-column" key={group.label}>
              <strong>{group.label}</strong>
              {group.products.map((product) => (
                <Link href={`/products/${product.slug}`} key={product.slug}>
                  {product.name}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 TrustLens AI. All rights reserved.</span>
          <p>Product directions are proposed; clinical use requires appropriate review and authorisation.</p>
          <a href="mailto:hello@trustlens.ai">Contact ↗</a>
        </div>
      </div>

      <div className="footer-wordmark-wrap" aria-hidden="true">
        <div className="footer-wordmark">
          {"trustlens".split("").map((letter, index) => (
            <span className="wordmark-letter" key={`${letter}-${index}`}>{letter}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
