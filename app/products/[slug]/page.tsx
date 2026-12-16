import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";
import { getProduct, productGroups, products } from "../catalog";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product not found | TrustLens" };
  }

  return {
    title: `${product.name} | TrustLens`,
    description: product.intro,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="site-shell product-shell">
      <SiteHeader />
      <main>
        <Suspense fallback={<ProductPageFallback />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}

function ProductPageFallback() {
  return (
    <section className="product-hero">
      <div className="container product-hero-grid">
        <div className="product-hero-copy">
          <p className="product-category">TrustLens / Product</p>
          <h1>Healthcare, designed to work together.</h1>
          <p className="product-intro">
            Explore how TrustLens products connect people, providers,
            laboratories and health systems.
          </p>
        </div>
        <aside className="product-summary-card">
          <span className="summary-label">Built for</span>
          <h2>Connected healthcare teams and communities</h2>
        </aside>
      </div>
    </section>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts =
    productGroups
      .find((group) => group.label === product.group)
      ?.products.filter((item) => item.slug !== product.slug)
      .slice(0, 3) ?? [];

  return (
    <>
      <section className="product-hero">
        <div className="container product-hero-grid">
          <div className="product-hero-copy">
            <div className="product-breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>{product.group}</span>
            </div>
            <p className="product-category">{product.group} / TrustLens</p>
            <h1>{product.headline}</h1>
            <p className="product-intro">{product.intro}</p>
            <div className="product-actions">
              <a
                className="button button-plum"
                href={`mailto:hello@trustlens.ai?subject=${encodeURIComponent(`TrustLens ${product.name}`)}`}
              >
                Discuss {product.name} <span aria-hidden="true">↗</span>
              </a>
              <Link className="button button-text" href="/#platform">
                Explore the ecosystem <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>

          <aside
            className="product-summary-card"
            aria-label={`${product.name} overview`}
          >
            <div className="summary-card-top">
              <span className="summary-mark">t.</span>
              <span className="proposal-badge">
                <i /> Proposed direction
              </span>
            </div>
            <span className="summary-label">Built for</span>
            <h2>{product.audience}</h2>
            <div className="summary-divider" />
            <span className="summary-label">Product group</span>
            <p>{product.group}</p>
            <div className="summary-note">
              <span aria-hidden="true">✳</span>
              <p>
                Designed to connect with the wider TrustLens healthcare
                ecosystem.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="product-capabilities">
        <div className="container product-content-grid">
          <div className="product-section-heading">
            <span className="section-kicker">What it is designed to do</span>
            <h2>Purpose-built for real healthcare workflows.</h2>
            <p>
              Each TrustLens product is planned around a defined audience and
              use case, with integration and governance considered from the
              start.
            </p>
          </div>
          <div className="capability-list">
            {product.capabilities.map((capability, index) => (
              <article className="capability-item" key={capability}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{capability}</h3>
                <b aria-hidden="true">↗</b>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-responsibility">
        <div className="container responsibility-card">
          <div className="responsibility-icon" aria-hidden="true">
            ✳
          </div>
          <div>
            <span className="section-kicker">Built with responsibility</span>
            <h2>Clear boundaries matter.</h2>
            <p>{product.responsibility}</p>
          </div>
          <Link href="/#safety">
            Our approach to trust and safety <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="related-products">
          <div className="container">
            <div className="related-heading">
              <div>
                <span className="section-kicker">Explore the ecosystem</span>
                <h2>More from {product.group}</h2>
              </div>
              <Link href="/">
                Back to TrustLens <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="related-grid">
              {relatedProducts.map((item) => (
                <Link
                  className="related-card"
                  href={`/products/${item.slug}`}
                  key={item.slug}
                >
                  <span>{item.group}</span>
                  <h3>{item.name}</h3>
                  <p>{item.intro}</p>
                  <b aria-hidden="true">↗</b>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
