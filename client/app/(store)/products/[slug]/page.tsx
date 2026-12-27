import { notFound } from 'next/navigation';
import ProductDetails from '@/components/ProductDetails';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

type ProductPageProps = {
  params: Promise<{ slug: string }> | { slug: string };
};

function resolveSlug(params: ProductPageProps['params']) {
  return params instanceof Promise ? params.then((value) => value.slug) : params.slug;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const slug = await resolveSlug(params);
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} | Reflect Fashion`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const slug = await resolveSlug(params);
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main style={{ minHeight: '100vh', background: 'var(--warm-cream, #fff8e5)' }}>
      <ProductDetails product={product} />

      {related.length > 0 && (
        <section className="rel-section">
          <div className="rel-container">
            <span className="rel-kicker">You May Also Like</span>
            <h2 className="rel-title">
              Related <span>T-Shirts</span>
            </h2>
            <div className="rel-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
          <style>{`
            .rel-section {
              padding: 64px 0 88px;
              background: var(--bg-soft, #fff4cf);
              border-top: 1px solid var(--border, #f2df9a);
            }
            .rel-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
            .rel-kicker {
              display: inline-block;
              padding: 5px 13px; border-radius: 100px;
              background: #fff; border: 1px solid var(--border, #f2df9a);
              color: var(--accent, #e45b2a);
              font-family: "Helvetica Neue", Arial, sans-serif;
              font-size: 0.62rem; font-weight: 800;
              letter-spacing: 0.2em; text-transform: uppercase;
              margin-bottom: 12px;
            }
            .rel-title {
              font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif;
              font-size: clamp(1.7rem, 3.6vw, 2.8rem);
              font-weight: 900; letter-spacing: -0.055em; line-height: 1;
              text-transform: uppercase; color: var(--c-navy, #171526);
              margin-bottom: 28px;
            }
            .rel-title span { color: var(--accent, #e45b2a); }
            .rel-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
            @media (max-width: 1024px) { .rel-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; } }
            @media (max-width: 540px) {
              .rel-container { padding: 0 14px; }
              .rel-grid { gap: 10px; }
            }
          `}</style>
        </section>
      )}
    </main>
  );
}
