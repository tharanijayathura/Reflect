'use client';
import Image from 'next/image';
import Link from 'next/link';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { featuredProducts, type Product } from '@/lib/data';

const swatches: Record<string, string> = {
  black: '#171526', white: '#ffffff', olive: '#6b7a3a', stone: '#c9bfae', navy: '#1f2a52',
  charcoal: '#3b3a40', grey: '#9a9aa0', gray: '#9a9aa0', beige: '#e8d9bf', cream: '#fff3d6',
  sand: '#d8c3a0', pink: '#f4b6c2', blush: '#f2c6c2', lavender: '#c9b8f0', blue: '#4a78c2',
  'sky blue': '#9cc8ec', green: '#3f8f5b', sage: '#a8b89a', red: '#d23a2c', maroon: '#7a1f2b',
  brown: '#7a5233', mustard: '#e0a526', yellow: '#ffd84d', orange: '#e45b2a', lilac: '#c8a2d8',
};
const swatch = (name: string) => swatches[name.toLowerCase()] ?? '#c9bfae';
const rs = (n: number) => `Rs. ${n.toLocaleString()}`;
const discount = (p: Product) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

export default function FeaturedGrid() {
  const [main, ...rest] = featuredProducts;
  const side = rest.slice(0, 3);

  return (
    <section className="feat-section">
      <div className="feat-wordmark" aria-hidden>FEATURED</div>

      <div className="feat-container">
        {/* Header */}
        <div className="feat-header">
          <div>
            <span className="feat-kicker">
              <span className="feat-kicker-dot" />
              Handpicked for You
            </span>
            <h2 className="feat-title">
              Featured <span className="feat-title-accent">Pieces</span>
            </h2>
          </div>
          <div className="feat-header-side">
            <p className="feat-sub">Our most-loved tees this season — curated for comfort &amp; style.</p>
            <Link href="/products" className="feat-viewall">
              View all <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div className="feat-grid">
          {/* Spotlight card */}
          {main && (
            <Link href={`/products/${main.slug}`} className="feat-main">
              <Image
                src={main.image}
                alt={main.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="feat-main-img"
              />
              <div className="feat-main-shade" />

              <div className="feat-main-top">
                {main.badge && <span className="feat-badge feat-badge--yellow">{main.badge}</span>}
                {discount(main) > 0 && <span className="feat-off">-{discount(main)}%</span>}
              </div>

              <div className="feat-main-panel">
                <div className="feat-main-meta">
                  <span className="feat-cat">{main.category} · {main.fit}</span>
                  <span className="feat-rating feat-rating--light">
                    <StarRoundedIcon style={{ fontSize: '0.95rem' }} /> {main.rating}
                    <em>({main.reviews})</em>
                  </span>
                </div>
                <h3 className="feat-main-name">{main.name}</h3>
                <div className="feat-main-bottom">
                  <div className="feat-price feat-price--light">
                    <strong>{rs(main.price)}</strong>
                    {main.oldPrice && <s>{rs(main.oldPrice)}</s>}
                  </div>
                  <span className="feat-shop">
                    Shop now <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Product cards */}
          {side.map((p, i) => (
            <Link key={p.id} href={`/products/${p.slug}`} className="feat-card">
              <div className="feat-card-media">
                <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw" className="feat-card-img" />
                <span className="feat-card-num">{String(i + 2).padStart(2, '0')}</span>
                {p.badge && <span className="feat-badge">{p.badge}</span>}
                <span className="feat-card-go" aria-hidden>
                  <ArrowOutwardRoundedIcon style={{ fontSize: '1.1rem' }} />
                </span>
              </div>
              <div className="feat-card-info">
                <div className="feat-card-row">
                  <span className="feat-cat feat-cat--dark">{p.category}</span>
                  <span className="feat-rating">
                    <StarRoundedIcon style={{ fontSize: '0.9rem' }} /> {p.rating}
                  </span>
                </div>
                <h3 className="feat-card-name">{p.name}</h3>
                <div className="feat-card-row">
                  <div className="feat-price">
                    <strong>{rs(p.price)}</strong>
                    {p.oldPrice && <s>{rs(p.oldPrice)}</s>}
                  </div>
                  <div className="feat-swatches">
                    {p.colors.slice(0, 3).map((c) => (
                      <span key={c} title={c} style={{ background: swatch(c) }} />
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {/* Promo tile */}
          <Link href="/products" className="feat-promo">
            <span className="feat-promo-kicker">New drop · 2026</span>
            <p className="feat-promo-title">
              Find your<br />perfect<br /><span>fit.</span>
            </p>
            <span className="feat-promo-cta">
              Explore all <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
            </span>
            <span className="feat-promo-ring" aria-hidden />
          </Link>
        </div>
      </div>

      <style>{`
        .feat-section {
          --f-navy: var(--c-navy, #171526);
          --f-orange: var(--accent, #e45b2a);
          --f-yellow: var(--hero-yellow, #ffd84d);
          --f-cream: var(--warm-cream, #fff8e5);
          --f-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --f-sans: "Helvetica Neue", Arial, sans-serif;
          position: relative;
          overflow: hidden;
          padding: 96px 24px;
          background: var(--bg-soft, #fff4cf);
          font-family: var(--f-sans);
        }
        .feat-wordmark {
          position: absolute;
          top: 34px; left: 50%;
          transform: translateX(-50%);
          font-family: var(--f-display);
          font-size: clamp(5rem, 15vw, 15rem);
          font-weight: 900;
          letter-spacing: -0.095em;
          line-height: 0.8;
          white-space: nowrap;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(23, 21, 38, 0.07);
          pointer-events: none;
          user-select: none;
        }
        .feat-container { position: relative; max-width: 1280px; margin: 0 auto; }

        /* Header */
        .feat-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 28px; margin-bottom: 44px;
        }
        .feat-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          margin-bottom: 16px;
          padding: 6px 15px;
          border-radius: 100px;
          background: #fff;
          border: 1px solid var(--border, #f2df9a);
          color: var(--f-navy);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.21em; text-transform: uppercase;
        }
        .feat-kicker-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--f-orange);
          box-shadow: 0 0 0 4px rgba(228, 91, 42, 0.18);
        }
        .feat-title {
          font-family: var(--f-display);
          font-size: clamp(2.3rem, 5.4vw, 4.4rem);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.95;
          text-transform: uppercase;
          color: var(--f-navy);
        }
        .feat-title-accent {
          position: relative;
          display: inline-block;
          color: var(--f-orange);
          isolation: isolate;
        }
        .feat-title-accent::after {
          content: '';
          position: absolute;
          left: -2px; right: -2px; bottom: 0.05em;
          height: 0.24em;
          border-radius: 4px;
          background: var(--f-yellow);
          z-index: -1;
        }
        .feat-header-side {
          display: flex; flex-direction: column; align-items: flex-end; gap: 16px;
          max-width: 340px; text-align: right;
        }
        .feat-sub {
          font-family: var(--f-display);
          font-size: 0.78rem; font-weight: 800;
          letter-spacing: 0.13em; line-height: 1.55;
          text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .feat-viewall {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 22px;
          border-radius: 100px;
          background: var(--f-navy);
          color: #fff;
          font-size: 0.66rem; font-weight: 800;
          letter-spacing: 0.14em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s ease, transform 0.25s ease;
        }
        .feat-viewall:hover { background: var(--f-orange); transform: translateY(-2px); }

        /* Grid */
        .feat-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr 1fr;
          grid-template-rows: auto auto;
          gap: 20px;
        }

        /* Shared bits */
        .feat-badge {
          position: absolute; top: 14px; left: 14px; z-index: 2;
          padding: 5px 11px;
          border-radius: 100px;
          background: var(--f-navy);
          color: #fff;
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
        }
        .feat-badge--yellow { position: static; background: var(--f-yellow); color: var(--f-navy); }
        .feat-off {
          padding: 5px 11px;
          border-radius: 100px;
          background: var(--f-orange);
          color: #fff;
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.1em;
        }
        .feat-cat {
          font-size: 0.6rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(255, 253, 247, 0.75);
        }
        .feat-cat--dark { color: var(--c-slate, #706b68); }
        .feat-rating {
          display: inline-flex; align-items: center; gap: 2px;
          font-size: 0.74rem; font-weight: 800;
          color: var(--f-navy);
        }
        .feat-rating svg { color: #f5a623; }
        .feat-rating em { font-style: normal; font-weight: 600; opacity: 0.7; margin-left: 3px; }
        .feat-rating--light { color: #fff; }
        .feat-price { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
        .feat-price strong {
          font-family: var(--f-display);
          font-size: 1rem; font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--f-orange);
        }
        .feat-price s { font-size: 0.78rem; color: var(--c-slate, #706b68); }
        .feat-price--light strong { font-size: 1.35rem; color: var(--f-yellow); }
        .feat-price--light s { color: rgba(255, 253, 247, 0.55); }

        /* Spotlight */
        .feat-main {
          grid-row: span 2;
          position: relative;
          min-height: 600px;
          border-radius: 30px;
          overflow: hidden;
          text-decoration: none;
          background: var(--f-navy);
          box-shadow: 0 20px 50px rgba(23, 21, 38, 0.18);
          isolation: isolate;
        }
        .feat-main-img { object-fit: cover; z-index: -2; transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .feat-main:hover .feat-main-img { transform: scale(1.05); }
        .feat-main-shade {
          position: absolute; inset: 0; z-index: -1;
          background: linear-gradient(to top, rgba(23, 21, 38, 0.85) 0%, rgba(23, 21, 38, 0.2) 45%, rgba(23, 21, 38, 0) 70%);
        }
        .feat-main-top {
          position: absolute; top: 22px; left: 22px; right: 22px;
          display: flex; justify-content: space-between; align-items: center;
        }
        .feat-main-panel {
          position: absolute; left: 18px; right: 18px; bottom: 18px;
          padding: 22px 22px 20px;
          border-radius: 22px;
          background: rgba(23, 21, 38, 0.45);
          border: 1px solid rgba(255, 253, 247, 0.16);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }
        .feat-main-meta { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 8px; }
        .feat-main-name {
          font-family: var(--f-display);
          font-size: clamp(1.6rem, 2.8vw, 2.3rem);
          font-weight: 900;
          letter-spacing: -0.055em;
          line-height: 1;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 16px;
        }
        .feat-main-bottom { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
        .feat-shop {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 12px 20px;
          border-radius: 100px;
          background: var(--f-yellow);
          color: var(--f-navy);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.15em; text-transform: uppercase;
          transition: background 0.3s ease, color 0.3s ease, gap 0.3s ease;
        }
        .feat-main:hover .feat-shop { background: var(--f-orange); color: #fff; gap: 10px; }

        /* Product card */
        .feat-card {
          display: flex; flex-direction: column;
          padding: 10px;
          border-radius: 26px;
          background: #fff;
          text-decoration: none;
          border: 1px solid rgba(242, 223, 154, 0.7);
          box-shadow: 0 10px 28px rgba(52, 38, 9, 0.06);
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease, border-color 0.4s ease;
        }
        .feat-card:hover {
          transform: translateY(-6px);
          border-color: rgba(228, 91, 42, 0.35);
          box-shadow: 0 22px 46px rgba(228, 91, 42, 0.16);
        }
        .feat-card-media {
          position: relative;
          aspect-ratio: 1 / 1;
          border-radius: 18px;
          overflow: hidden;
          background: var(--f-cream);
        }
        .feat-card-img { object-fit: cover; transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .feat-card:hover .feat-card-img { transform: scale(1.07); }
        .feat-card-num {
          position: absolute; right: 12px; top: 6px; z-index: 1;
          font-family: var(--f-display);
          font-size: 2.6rem; font-weight: 900;
          letter-spacing: -0.09em; line-height: 1;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.95);
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
        }
        .feat-card-go {
          position: absolute; right: 12px; bottom: 12px; z-index: 2;
          width: 40px; height: 40px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: #fff;
          color: var(--f-navy);
          box-shadow: 0 6px 16px rgba(23, 21, 38, 0.15);
          transform: translateY(8px) scale(0.85);
          opacity: 0;
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .feat-card:hover .feat-card-go {
          opacity: 1; transform: none;
          background: var(--f-orange); color: #fff;
        }
        .feat-card-info { padding: 14px 8px 6px; display: flex; flex-direction: column; gap: 8px; }
        .feat-card-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .feat-card-name {
          font-family: var(--f-display);
          font-size: 1.02rem; font-weight: 900;
          letter-spacing: -0.04em; line-height: 1.15;
          text-transform: uppercase;
          color: var(--f-navy);
        }
        .feat-swatches { display: flex; }
        .feat-swatches span {
          width: 14px; height: 14px; border-radius: 50%;
          border: 2px solid #fff;
          box-shadow: 0 0 0 1px rgba(23, 21, 38, 0.15);
          margin-left: -4px;
        }

        /* Promo tile */
        .feat-promo {
          position: relative;
          overflow: hidden;
          display: flex; flex-direction: column; justify-content: space-between;
          padding: 26px;
          border-radius: 26px;
          background: var(--f-yellow);
          color: var(--f-navy);
          text-decoration: none;
          isolation: isolate;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.4s ease;
        }
        .feat-promo:hover { transform: translateY(-6px); }
        .feat-promo-kicker {
          font-size: 0.6rem; font-weight: 800;
          letter-spacing: 0.21em; text-transform: uppercase;
        }
        .feat-promo-title {
          margin: 18px 0;
          font-family: var(--f-display);
          font-size: clamp(1.9rem, 3vw, 2.7rem);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.92;
          text-transform: uppercase;
        }
        .feat-promo-title span { color: var(--f-orange); }
        .feat-promo-cta {
          align-self: flex-start;
          display: inline-flex; align-items: center; gap: 6px;
          padding: 12px 18px;
          border-radius: 100px;
          background: var(--f-navy);
          color: #fff;
          font-size: 0.62rem; font-weight: 800;
          letter-spacing: 0.15em; text-transform: uppercase;
          transition: gap 0.3s ease, background 0.3s ease;
        }
        .feat-promo:hover .feat-promo-cta { gap: 10px; background: var(--f-orange); }
        .feat-promo-ring {
          position: absolute;
          right: -70px; bottom: -70px;
          width: 220px; height: 220px;
          border-radius: 50%;
          border: 34px solid rgba(228, 91, 42, 0.16);
          z-index: -1;
          transition: transform 0.6s ease;
        }
        .feat-promo:hover .feat-promo-ring { transform: scale(1.15); }

        /* Tablet */
        @media (max-width: 1024px) {
          .feat-header { flex-direction: column; align-items: flex-start; }
          .feat-header-side { align-items: flex-start; text-align: left; max-width: 100%; }
          .feat-grid { grid-template-columns: 1fr 1fr; }
          .feat-main { grid-row: auto; grid-column: span 2; min-height: 480px; }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .feat-section { padding: 64px 16px; }
          .feat-wordmark { top: 22px; font-size: 24vw; }
          .feat-header { margin-bottom: 28px; gap: 18px; }
          .feat-grid { gap: 12px; }
          .feat-main { min-height: 420px; border-radius: 24px; }
          .feat-main-panel { left: 12px; right: 12px; bottom: 12px; padding: 16px; border-radius: 18px; }
          .feat-main-name { font-size: 1.45rem; margin-bottom: 12px; }
          .feat-price--light strong { font-size: 1.1rem; }
          .feat-shop { padding: 10px 14px; }

          .feat-card { padding: 7px; border-radius: 20px; }
          .feat-card-media { border-radius: 14px; }
          .feat-card-num { font-size: 1.8rem; right: 8px; top: 4px; }
          .feat-card-info { padding: 10px 4px 4px; gap: 6px; }
          .feat-card-name { font-size: 0.82rem; }
          .feat-card-row:last-child { flex-direction: column; align-items: flex-start; gap: 6px; }
          .feat-price strong { font-size: 0.86rem; }
          .feat-price s { font-size: 0.68rem; }
          .feat-badge { top: 8px; left: 8px; font-size: 0.5rem; padding: 4px 8px; }
          .feat-card-go { opacity: 1; transform: none; width: 32px; height: 32px; right: 8px; bottom: 8px; }
          .feat-card:hover { transform: none; }

          .feat-promo { padding: 18px; border-radius: 20px; }
          .feat-promo-title { font-size: 1.6rem; margin: 12px 0; }
          .feat-promo-cta { padding: 10px 13px; font-size: 0.55rem; }
          .feat-promo-ring { width: 150px; height: 150px; border-width: 24px; right: -50px; bottom: -50px; }
        }
      `}</style>
    </section>
  );
}
