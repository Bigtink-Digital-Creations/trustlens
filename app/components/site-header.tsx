import Link from "next/link";
import { productGroups } from "../products/catalog";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="TrustLens home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M16 3 27 7v8c0 7.2-4.6 12.5-11 15-6.4-2.5-11-7.8-11-15V7l11-4Z" />
              <path d="m10 16 4 4 8-9" />
            </svg>
          </span>
          <span>trustlens<span className="brand-period">.</span></span>
        </Link>

        <div className="nav-links" aria-label="Product categories">
          {productGroups.map((group) => (
            <details className="nav-dropdown" key={group.label}>
              <summary>
                {group.label}
                <span aria-hidden="true">⌄</span>
              </summary>
              <div className="dropdown-panel">
                <div className="dropdown-panel-inner">
                  <span className="dropdown-kicker">{group.label} at TrustLens</span>
                  {group.products.map((product) => (
                    <Link href={`/products/${product.slug}`} key={product.slug}>
                      <span>{product.name}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>

        <details className="mobile-nav">
          <summary aria-label="Open product menu">
            <span className="mobile-menu-icon" aria-hidden="true"><i /><i /><i /></span>
            <span>Menu</span>
          </summary>
          <div className="mobile-menu-panel">
            {productGroups.map((group) => (
              <section key={group.label}>
                <h2>{group.label}</h2>
                {group.products.map((product) => (
                  <Link href={`/products/${product.slug}`} key={product.slug}>
                    {product.name}
                  </Link>
                ))}
              </section>
            ))}
          </div>
        </details>

        <Link className="nav-cta" href="/#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
