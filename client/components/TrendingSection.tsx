'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import WhatshotRoundedIcon from '@mui/icons-material/WhatshotRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { trendingProducts, type Product } from '@/lib/data';

const swatches: Record<string, string> = {
  black: '#171526', white: '#ffffff', olive: '#6b7a3a', stone: '#c9bfae', navy: '#1f2a52',
  charcoal: '#3b3a40', grey: '#9a9aa0', gray: '#9a9aa0', beige: '#e8d9bf', cream: '#fff3d6',
  sand: '#d8c3a0', pink: '#f4b6c2', blush: '#f2c6c2', rose: '#d98a9a', lavender: '#c9b8f0',
  blue: '#4a78c2', 'light blue': '#9cc8ec', 'sky blue': '#9cc8ec', green: '#3f8f5b',
  sage: '#a8b89a', red: '#d23a2c', maroon: '#7a1f2b', burgundy: '#6e2234', brown: '#7a5233',
  mustard: '#e0a526', yellow: '#ffd84d', orange: '#e45b2a', lilac: '#c8a2d8',
};

const swatch = (name: string) => swatches[name.toLowerCase()] ?? '#c9bfae';
const rs = (n: number) => `Rs. ${n.toLocaleString()}`;
const discount = (p: Product) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

export default function TrendingSection() {
  const [filter, setFilter] = useState<string>('all');

  const availableCategories = Array.from(new Set(trendingProducts.map((p) => p.category)));
  const items = filter === 'all' ? trendingProducts : trendingProducts.filter((p) => p.category === filter);

  return (
    <section className="trnd-section">
      <div className="trnd-container">
        {/* Header */}
        <div className="trnd-header">
          <div>
            <span className="trnd-kicker">
              <WhatshotRoundedIcon style={{ fontSize: '0.95rem' }} />
              Hot Right Now
            </span>
            <h2 className="trnd-title">
              Trending <span className="trnd-title-accent">T-Shirts</span>
            </h2>
          </div>

          <div className="trnd-controls">
            <div className="trnd-tabs" role="tablist" aria-label="Filter trending T-shirts">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`trnd-tab ${filter === 'all' ? 'is-active' : ''}`}
              >
                All <span>{trendingProducts.length}</span>
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`trnd-tab ${filter === cat ? 'is-active' : ''}`}
                >
                  {cat} <span>{trendingProducts.filter((p) => p.category === cat).length}</span>
                </button>
              ))}
            </div>

            <Link href="/products" className="trnd-viewall">
              View All <ArrowForwardRoundedIcon style={{ fontSize: '0.95rem' }} />
            </Link>
          </div>
        </div>

        {/* Product Grid */}
        <div className="trnd-grid">
          {items.map((product) => {
            const off = discount(product);
            const hoverImg = product.images?.[1];
            return (
              <article key={product.id} className="trnd-card">
                <Link href={`/products/${product.slug}`} className="trnd-media">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
                    className="trnd-img trnd-img--main"
                  />
                  {hoverImg && hoverImg !== product.image && (
                    <Image
                      src={hoverImg}
                      alt={`${product.name} alternate view`}
                      fill
                      sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
                      className="trnd-img trnd-img--alt"
                    />
                  )}

                  {/* Top badges */}
                  <div className="trnd-badges">
                    {product.badge && <span className="trnd-badge">{product.badge}</span>}
                    {off > 0 && <span className="trnd-off">-{off}%</span>}
                  </div>

                  {/* Rating pill */}
                  <span className="trnd-rating">
                    <StarRoundedIcon style={{ fontSize: '0.88rem' }} />
                    {product.rating}
                  </span>

                  {/* Hover slide-up bar */}
                  <span className="trnd-quick">
                    View Options <ArrowOutwardRoundedIcon style={{ fontSize: '0.95rem' }} />
                  </span>
                </Link>

                <div className="trnd-info">
                  <div className="trnd-meta">
                    <span className="trnd-cat">{product.category}</span>
                    <span className="trnd-fit">{product.fit}</span>
                  </div>

                  <Link href={`/products/${product.slug}`} className="trnd-name-link">
                    <h3 className="trnd-name">{product.name}</h3>
                  </Link>

                  <div className="trnd-bottom">
                    <div className="trnd-price">
                      <strong>{rs(product.price)}</strong>
                      {product.oldPrice && <s>{rs(product.oldPrice)}</s>}
                    </div>
                    <div className="trnd-swatches" aria-label="Available colors">
                      {product.colors.slice(0, 3).map((c) => (
                        <span key={c} title={c} style={{ background: swatch(c) }} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .trnd-section {
          --t-navy: var(--c-navy, #171526);
          --t-orange: var(--accent, #e45b2a);
          --t-yellow: var(--hero-yellow, #ffd84d);
          --t-cream: var(--warm-cream, #fff8e5);
          --t-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --t-sans: "Helvetica Neue", Arial, sans-serif;
          position: relative;
          overflow: hidden;
          padding: 96px 24px;
          background: var(--c-white, #fffdf7);
          font-family: var(--t-sans);
        }
        .trnd-section::before {
          content: '';
          position: absolute;
          top: -180px; left: -160px;
          width: 480px; height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 216, 77, 0.28), transparent 70%);
          pointer-events: none;
        }
        .trnd-container { position: relative; max-width: 1280px; margin: 0 auto; }

        /* Header */
        .trnd-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          margin-bottom: 44px;
        }
        .trnd-kicker {
          display: inline-flex; align-items: center; gap: 7px;
          margin-bottom: 14px;
          padding: 6px 14px;
          border-radius: 100px;
          background: var(--accent-bg, #ffe1ce);
          color: var(--t-orange);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
        }
        .trnd-title {
          font-family: var(--t-display);
          font-size: clamp(2.2rem, 5vw, 4rem);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.95;
          text-transform: uppercase;
          color: var(--t-navy);
        }
        .trnd-title-accent {
          position: relative;
          display: inline-block;
          color: var(--t-orange);
          isolation: isolate;
        }
        .trnd-title-accent::after {
          content: '';
          position: absolute;
          left: -2px; right: -2px; bottom: 0.05em;
          height: 0.24em;
          border-radius: 4px;
          background: var(--t-yellow);
          z-index: -1;
        }

        .trnd-controls {
          display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
        }
        .trnd-tabs {
          display: inline-flex; align-items: center; gap: 4px;
          padding: 5px;
          border-radius: 100px;
          background: var(--t-cream);
          border: 1px solid var(--border, #f2df9a);
        }
        .trnd-tab {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 8px 14px;
          border-radius: 100px;
          border: none;
          background: transparent;
          color: var(--c-slate, #706b68);
          font-family: var(--t-sans);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .trnd-tab span {
          padding: 2px 7px;
          border-radius: 100px;
          background: rgba(23, 21, 38, 0.08);
          font-size: 0.6rem;
          letter-spacing: 0;
        }
        .trnd-tab.is-active {
          background: var(--t-navy);
          color: #fff;
        }
        .trnd-tab.is-active span {
          background: var(--t-yellow);
          color: var(--t-navy);
        }
        .trnd-viewall {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 12px 20px;
          border-radius: 100px;
          background: var(--t-navy);
          color: #fff;
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.15em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s ease, transform 0.25s ease;
        }
        .trnd-viewall:hover { background: var(--t-orange); transform: translateY(-2px); }

        /* Grid */
        .trnd-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        /* Card */
        .trnd-card {
          display: flex; flex-direction: column;
          padding: 10px;
          border-radius: 26px;
          background: #fff;
          border: 1px solid rgba(242, 223, 154, 0.75);
          box-shadow: 0 8px 26px rgba(52, 38, 9, 0.05);
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease, border-color 0.4s ease;
        }
        .trnd-card:hover {
          transform: translateY(-6px);
          border-color: rgba(228, 91, 42, 0.35);
          box-shadow: 0 22px 46px rgba(228, 91, 42, 0.14);
        }

        .trnd-media {
          position: relative;
          display: block;
          aspect-ratio: 4 / 5;
          border-radius: 18px;
          overflow: hidden;
          background: var(--t-cream);
        }
        .trnd-img {
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.5s ease;
        }
        .trnd-img--alt { opacity: 0; }
        .trnd-card:hover .trnd-img--main { transform: scale(1.06); }
        .trnd-card:hover .trnd-img--alt { opacity: 1; transform: scale(1.04); }

        .trnd-badges {
          position: absolute; top: 12px; left: 12px; right: 12px;
          display: flex; justify-content: space-between; align-items: center; gap: 6px;
          z-index: 2;
        }
        .trnd-badge {
          padding: 5px 10px;
          border-radius: 100px;
          background: var(--t-navy);
          color: #fff;
          font-size: 0.56rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
        }
        .trnd-off {
          margin-left: auto;
          padding: 5px 9px;
          border-radius: 100px;
          background: var(--t-orange);
          color: #fff;
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.08em;
        }

        .trnd-rating {
          position: absolute; bottom: 12px; left: 12px; z-index: 2;
          display: inline-flex; align-items: center; gap: 3px;
          padding: 5px 10px;
          border-radius: 100px;
          background: rgba(255, 253, 247, 0.92);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: var(--t-navy);
          font-size: 0.7rem; font-weight: 800;
          box-shadow: 0 4px 12px rgba(23, 21, 38, 0.1);
          transition: opacity 0.3s ease;
        }
        .trnd-rating svg { color: #f5a623; }

        .trnd-quick {
          position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 3;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          padding: 11px 14px;
          border-radius: 14px;
          background: var(--t-yellow);
          color: var(--t-navy);
          font-size: 0.62rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
          box-shadow: 0 10px 24px rgba(23, 21, 38, 0.2);
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.25s ease, color 0.25s ease;
        }
        .trnd-card:hover .trnd-quick { opacity: 1; transform: none; }
        .trnd-card:hover .trnd-quick:hover { background: var(--t-orange); color: #fff; }
        .trnd-card:hover .trnd-rating { opacity: 0; }

        /* Card info */
        .trnd-info { padding: 14px 8px 6px; display: flex; flex-direction: column; gap: 7px; flex: 1; }
        .trnd-meta {
          display: flex; justify-content: space-between; align-items: center; gap: 8px;
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .trnd-fit {
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
          opacity: 0.8;
        }
        .trnd-name-link { text-decoration: none; }
        .trnd-name {
          font-family: var(--t-display);
          font-size: 0.98rem; font-weight: 900;
          letter-spacing: -0.035em; line-height: 1.18;
          text-transform: uppercase;
          color: var(--t-navy);
          transition: color 0.2s ease;
        }
        .trnd-card:hover .trnd-name { color: var(--t-orange); }

        .trnd-bottom {
          margin-top: auto;
          padding-top: 6px;
          display: flex; justify-content: space-between; align-items: center; gap: 8px;
        }
        .trnd-price { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; }
        .trnd-price strong {
          font-family: var(--t-display);
          font-size: 1rem; font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--t-orange);
        }
        .trnd-price s { font-size: 0.74rem; color: var(--c-slate, #706b68); }

        .trnd-swatches { display: flex; }
        .trnd-swatches span {
          width: 14px; height: 14px; border-radius: 50%;
          border: 2px solid #fff;
          box-shadow: 0 0 0 1px rgba(23, 21, 38, 0.16);
          margin-left: -4px;
        }

        /* Responsive */
        @media (max-width: 1120px) {
          .trnd-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 820px) {
          .trnd-section { padding: 72px 18px; }
          .trnd-header { flex-direction: column; align-items: flex-start; margin-bottom: 32px; }
          .trnd-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
        }
        @media (max-width: 540px) {
          .trnd-section { padding: 60px 14px; }
          .trnd-controls { width: 100%; justify-content: space-between; }
          .trnd-tab { padding: 7px 11px; font-size: 0.58rem; }
          .trnd-viewall { padding: 10px 15px; font-size: 0.58rem; }
          .trnd-grid { gap: 10px; }
          .trnd-card { padding: 7px; border-radius: 20px; }
          .trnd-card:hover { transform: none; }
          .trnd-media { border-radius: 14px; }
          .trnd-badges { top: 8px; left: 8px; right: 8px; }
          .trnd-badge, .trnd-off { font-size: 0.5rem; padding: 4px 7px; }
          .trnd-rating { bottom: 8px; left: 8px; font-size: 0.62rem; padding: 4px 8px; }
          .trnd-quick { display: none; }
          .trnd-card:hover .trnd-rating { opacity: 1; }
          .trnd-info { padding: 10px 4px 4px; gap: 5px; }
          .trnd-fit { display: none; }
          .trnd-name { font-size: 0.82rem; }
          .trnd-bottom { flex-direction: column; align-items: flex-start; gap: 6px; }
          .trnd-price strong { font-size: 0.86rem; }
          .trnd-price s { font-size: 0.66rem; }
        }
      `}</style>
    </section>
  );
}
