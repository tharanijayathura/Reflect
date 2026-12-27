'use client';

import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { categories, products } from '@/lib/data';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

const COLLECTION_MODES = ['men', 'women', 'unisex'] as const;

export default function CategoriesPage() {
  return (
    <main className="cats">
      {/* Editorial Hero */}
      <section className="cats-hero">
        <div className="cats-hero-glow" aria-hidden />
        <div className="cats-hero-wm" aria-hidden>COLLECTIONS</div>

        <div className="cats-container cats-hero-inner">
          <div>
            <span className="cats-kicker">
              <span className="cats-dot" />
              Curated Lookbook
            </span>
            <h1 className="cats-title">
              T-Shirt <span className="cats-title-hl">Categories</span>
            </h1>
            <p className="cats-sub">
              Three distinct collections crafted for men, women, and everyone in between. Jump straight to your style.
            </p>
          </div>

          <div className="cats-jump">
            {categories.map((c, idx) => {
              const count = products.filter((p) => p.category === c.slug).length;
              return (
                <a key={c.slug} href={`#${c.slug}`} className="cats-jump-pill">
                  <em>0{idx + 1}</em>
                  <span>{c.slug}</span>
                  <b>{count}</b>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collection Sections */}
      <div className="cats-container cats-sections">
        {categories.map((category, idx) => {
          const catProducts = products.filter((p) => p.category === category.slug);
          const mode = COLLECTION_MODES[idx % COLLECTION_MODES.length];
          const isReversed = idx % 2 === 1;

          return (
            <section key={category.slug} id={category.slug} className="cats-block">
              {/* Distinct Collection Banner */}
              <div className={`cats-banner cats-banner--${mode} ${isReversed ? 'is-reversed' : ''}`}>
                <div className="cats-banner-copy">
                  <div className="cats-banner-meta">
                    <span className="cats-banner-num">0{idx + 1}</span>
                    <span className="cats-banner-count">{catProducts.length} styles</span>
                  </div>
                  <h2 className="cats-banner-title">{category.title}</h2>
                  <p className="cats-banner-desc">{category.description}</p>
                  <Link href={`/products?category=${category.slug}`} className="cats-banner-cta">
                    Shop {category.slug} <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
                  </Link>
                </div>

                <div className="cats-banner-media">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 55vw"
                    className="cats-banner-img"
                    style={{ objectPosition: category.slug === 'unisex' ? 'center 22%' : 'center 30%' }}
                  />
                  <div className="cats-banner-shade" />
                </div>
              </div>

              {/* Products Grid */}
              <div className="cats-products">
                <div className="cats-products-head">
                  <span>{catProducts.length} pieces in {category.title}</span>
                  <Link href={`/products?category=${category.slug}`}>
                    View all {category.slug} <ArrowForwardRoundedIcon style={{ fontSize: '0.9rem' }} />
                  </Link>
                </div>
                <div className="cats-grid">
                  {catProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <style>{`
        .cats {
          --c-na: var(--c-navy, #171526);
          --c-or: var(--accent, #e45b2a);
          --c-ye: var(--hero-yellow, #ffd84d);
          --c-cr: var(--warm-cream, #fff8e5);
          --c-disp: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --c-sans: "Helvetica Neue", Arial, sans-serif;
          min-height: 100vh;
          background: var(--c-cr);
          font-family: var(--c-sans);
          padding-bottom: 96px;
        }
        .cats-container { max-width: 1320px; margin: 0 auto; padding: 0 24px; }

        /* Hero */
        .cats-hero {
          position: relative;
          overflow: hidden;
          background: var(--c-na);
          color: #fff;
          padding: 72px 0 64px;
          border-bottom: 5px solid var(--c-ye);
        }
        .cats-hero-glow {
          position: absolute; top: -160px; right: -120px;
          width: 460px; height: 460px; border-radius: 50%;
          background: radial-gradient(circle, rgba(228, 91, 42, 0.34), transparent 70%);
          pointer-events: none;
        }
        .cats-hero-wm {
          position: absolute; left: 50%; bottom: -26px; transform: translateX(-50%);
          font-family: var(--c-disp);
          font-size: clamp(4rem, 13vw, 12rem);
          font-weight: 900; letter-spacing: -0.08em; line-height: 0.8;
          color: transparent; -webkit-text-stroke: 1.5px rgba(255, 216, 77, 0.08);
          white-space: nowrap; pointer-events: none; user-select: none;
        }
        .cats-hero-inner {
          position: relative; z-index: 1;
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 32px; flex-wrap: wrap;
        }
        .cats-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 14px; border-radius: 100px;
          background: rgba(255, 216, 77, 0.14);
          border: 1px solid rgba(255, 216, 77, 0.3);
          color: var(--c-ye);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 16px;
        }
        .cats-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c-ye); }
        .cats-title {
          font-family: var(--c-disp);
          font-size: clamp(2.4rem, 5.4vw, 4.4rem);
          font-weight: 900; letter-spacing: -0.065em; line-height: 0.94;
          text-transform: uppercase; color: #fff; margin-bottom: 14px;
        }
        .cats-title-hl {
          display: inline-block; padding: 2px 12px;
          border-radius: 10px; background: var(--c-ye); color: var(--c-na);
          transform: rotate(-1.2deg);
        }
        .cats-sub { max-width: 500px; font-size: 0.96rem; line-height: 1.65; color: rgba(255, 253, 247, 0.72); }

        .cats-jump { display: flex; gap: 10px; flex-wrap: wrap; }
        .cats-jump-pill {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 10px 12px 10px 16px; border-radius: 100px;
          background: rgba(255, 253, 247, 0.08);
          border: 1px solid rgba(255, 253, 247, 0.18);
          color: #fff; text-decoration: none;
          font-size: 0.66rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .cats-jump-pill em { font-style: normal; color: var(--c-ye); font-family: var(--c-disp); }
        .cats-jump-pill b {
          min-width: 24px; height: 24px; padding: 0 6px; border-radius: 100px;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--c-ye); color: var(--c-na); letter-spacing: 0; font-size: 0.65rem;
        }
        .cats-jump-pill:hover { background: var(--c-or); border-color: var(--c-or); }

        /* Blocks */
        .cats-sections { display: flex; flex-direction: column; gap: 64px; padding-top: 56px; }
        .cats-block { scroll-margin-top: 96px; }

        .cats-banner {
          display: grid; grid-template-columns: 1fr 1.25fr;
          border-radius: 30px; overflow: hidden;
          min-height: 350px;
          box-shadow: 0 20px 50px rgba(23, 21, 38, 0.12);
          margin-bottom: 28px;
        }
        .cats-banner.is-reversed { grid-template-columns: 1.25fr 1fr; }
        .cats-banner.is-reversed .cats-banner-copy { order: 2; }
        .cats-banner.is-reversed .cats-banner-media { order: 1; }

        .cats-banner--men { background: var(--c-na); color: #fff; }
        .cats-banner--women { background: linear-gradient(135deg, #ffe2cf 0%, #fff4cf 100%); color: var(--c-na); }
        .cats-banner--unisex { background: var(--c-ye); color: var(--c-na); }

        .cats-banner-copy {
          padding: 48px 44px;
          display: flex; flex-direction: column; justify-content: center;
        }
        .cats-banner-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
        .cats-banner-num {
          width: 38px; height: 38px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--c-ye); color: var(--c-na);
          font-family: var(--c-disp); font-size: 0.78rem; font-weight: 900;
        }
        .cats-banner--unisex .cats-banner-num { background: var(--c-na); color: var(--c-ye); }
        .cats-banner-count {
          padding: 5px 12px; border-radius: 100px;
          background: rgba(23, 21, 38, 0.08);
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase;
        }
        .cats-banner--men .cats-banner-count { background: rgba(255, 253, 247, 0.12); color: var(--c-ye); }

        .cats-banner-title {
          font-family: var(--c-disp);
          font-size: clamp(1.9rem, 3.4vw, 2.9rem);
          font-weight: 900; letter-spacing: -0.055em; line-height: 0.98;
          text-transform: uppercase; margin-bottom: 14px;
        }
        .cats-banner-desc {
          font-size: 0.95rem; line-height: 1.65; opacity: 0.78;
          max-width: 380px; margin-bottom: 26px;
        }
        .cats-banner-cta {
          display: inline-flex; align-items: center; gap: 8px;
          width: fit-content;
          padding: 13px 24px; border-radius: 100px;
          background: var(--c-na); color: #fff;
          font-size: 0.66rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .cats-banner--men .cats-banner-cta { background: var(--c-ye); color: var(--c-na); }
        .cats-banner-cta:hover { background: var(--c-or); color: #fff; transform: translateY(-2px); }

        .cats-banner-media { position: relative; min-height: 320px; overflow: hidden; }
        .cats-banner-img { object-fit: cover; transition: transform 0.8s ease; }
        .cats-banner:hover .cats-banner-img { transform: scale(1.04); }
        .cats-banner-shade {
          position: absolute; inset: 0;
          background: linear-gradient(to right, rgba(23, 21, 38, 0.35) 0%, transparent 45%);
        }
        .cats-banner.is-reversed .cats-banner-shade {
          background: linear-gradient(to left, rgba(23, 21, 38, 0.2) 0%, transparent 45%);
        }

        /* Products grid */
        .cats-products-head {
          display: flex; align-items: center; justify-content: space-between;
          gap: 12px; margin-bottom: 18px;
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .cats-products-head a {
          display: inline-flex; align-items: center; gap: 5px;
          color: var(--c-or); text-decoration: none;
        }
        .cats-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
        }

        @media (max-width: 1100px) { .cats-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 860px) {
          .cats-banner, .cats-banner.is-reversed { grid-template-columns: 1fr; min-height: auto; border-radius: 24px; }
          .cats-banner .cats-banner-media, .cats-banner.is-reversed .cats-banner-media { order: -1; min-height: 240px; }
          .cats-banner .cats-banner-copy, .cats-banner.is-reversed .cats-banner-copy { order: 1; padding: 28px 24px; }
          .cats-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
        }
        @media (max-width: 540px) {
          .cats-container { padding: 0 14px; }
          .cats-hero { padding: 48px 0 42px; }
          .cats-sections { gap: 44px; padding-top: 36px; }
          .cats-grid { gap: 10px; }
        }
      `}</style>
    </main>
  );
}
