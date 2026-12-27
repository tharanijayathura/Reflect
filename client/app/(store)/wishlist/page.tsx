'use client';

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { useWishlist } from '@/lib/wishlist-context';
import { products } from '@/lib/data';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

export default function WishlistPage() {
  const { ids, clearWishlist } = useWishlist();

  const savedProducts = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  const recommended = products
    .filter((p) => !ids.includes(p.id))
    .slice(0, 4);

  return (
    <main className="wl">
      {/* Editorial Hero */}
      <section className="wl-hero">
        <div className="wl-hero-glow" aria-hidden />
        <div className="wl-hero-wm" aria-hidden>WISHLIST</div>

        <div className="wl-container wl-hero-inner">
          <div>
            <span className="wl-kicker">
              <FavoriteRoundedIcon style={{ fontSize: '0.88rem' }} />
              Saved Favorites
            </span>
            <h1 className="wl-title">
              Your <span>Wishlist</span>
            </h1>
            <p className="wl-sub">
              Keep track of the tees you love. Pick a size and move any piece straight to your bag whenever you&apos;re ready.
            </p>
          </div>

          <div className="wl-hero-actions">
            <div className="wl-count-pill">
              <strong>{savedProducts.length}</strong>
              <span>{savedProducts.length === 1 ? 'Saved Piece' : 'Saved Pieces'}</span>
            </div>
            {savedProducts.length > 0 && (
              <button type="button" onClick={clearWishlist} className="wl-clear">
                <DeleteOutlineRoundedIcon style={{ fontSize: '1rem' }} />
                Clear all
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Saved Items or Empty State */}
      <div className="wl-container wl-body">
        {savedProducts.length > 0 ? (
          <div className="wl-grid">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="wl-empty">
            <span className="wl-empty-icon">
              <FavoriteRoundedIcon style={{ fontSize: '2.2rem' }} />
            </span>
            <h2>No saved T-shirts yet</h2>
            <p>
              Tap the heart icon on any product to save it here for later. Your saved picks stay right on your device.
            </p>
            <div className="wl-empty-actions">
              <Link href="/products" className="wl-empty-primary">
                Explore All T-Shirts <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
              </Link>
              <div className="wl-empty-cats">
                <Link href="/products?category=men">Men</Link>
                <Link href="/products?category=women">Women</Link>
                <Link href="/products?category=unisex">Unisex</Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recommended Picks */}
      {recommended.length > 0 && (
        <section className="wl-rec">
          <div className="wl-container">
            <div className="wl-rec-head">
              <div>
                <span className="wl-rec-kicker">Curated For You</span>
                <h2 className="wl-rec-title">
                  You Might <span>Love</span>
                </h2>
              </div>
              <Link href="/products" className="wl-rec-all">
                View all <ArrowForwardRoundedIcon style={{ fontSize: '0.95rem' }} />
              </Link>
            </div>
            <div className="wl-grid">
              {recommended.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        .wl {
          --w-navy: var(--c-navy, #171526);
          --w-orange: var(--accent, #e45b2a);
          --w-yellow: var(--hero-yellow, #ffd84d);
          --w-cream: var(--warm-cream, #fff8e5);
          --w-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --w-sans: "Helvetica Neue", Arial, sans-serif;
          min-height: 100vh;
          background: var(--w-cream);
          font-family: var(--w-sans);
        }
        .wl-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

        .wl-hero {
          position: relative; overflow: hidden;
          background: var(--w-navy); color: #fff;
          padding: 64px 0 54px;
          border-bottom: 4px solid var(--w-yellow);
        }
        .wl-hero-glow {
          position: absolute; top: -150px; right: -100px;
          width: 440px; height: 440px; border-radius: 50%;
          background: radial-gradient(circle, rgba(228, 91, 42, 0.34), transparent 70%);
          pointer-events: none;
        }
        .wl-hero-wm {
          position: absolute; right: -10px; bottom: -26px;
          font-family: var(--w-display);
          font-size: clamp(4.5rem, 13vw, 12rem);
          font-weight: 900; letter-spacing: -0.08em; line-height: 0.8;
          color: transparent; -webkit-text-stroke: 1.5px rgba(255, 216, 77, 0.08);
          pointer-events: none; user-select: none;
        }
        .wl-hero-inner {
          position: relative; z-index: 1;
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
        }
        .wl-kicker {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 14px; border-radius: 100px;
          background: rgba(255, 216, 77, 0.14);
          border: 1px solid rgba(255, 216, 77, 0.3);
          color: var(--w-yellow);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 14px;
        }
        .wl-title {
          font-family: var(--w-display);
          font-size: clamp(2.2rem, 5vw, 3.8rem);
          font-weight: 900; letter-spacing: -0.06em; line-height: 0.96;
          text-transform: uppercase; color: #fff; margin-bottom: 12px;
        }
        .wl-title span { color: var(--w-yellow); }
        .wl-sub { max-width: 520px; font-size: 0.95rem; line-height: 1.65; color: rgba(255, 253, 247, 0.72); }

        .wl-hero-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .wl-count-pill {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 10px 18px; border-radius: 100px;
          background: rgba(255, 253, 247, 0.08);
          border: 1px solid rgba(255, 253, 247, 0.18);
        }
        .wl-count-pill strong {
          font-family: var(--w-display); font-size: 1.15rem; color: var(--w-yellow);
        }
        .wl-count-pill span {
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: rgba(255, 253, 247, 0.78);
        }
        .wl-clear {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 11px 16px; border-radius: 100px;
          background: rgba(239, 68, 68, 0.16);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          font-size: 0.64rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          cursor: pointer; transition: background 0.2s ease, color 0.2s ease;
        }
        .wl-clear:hover { background: #ef4444; color: #fff; }

        /* Body */
        .wl-body { padding-top: 44px; padding-bottom: 64px; }
        .wl-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

        /* Empty state */
        .wl-empty {
          max-width: 520px; margin: 12px auto;
          text-align: center; padding: 52px 32px;
          border-radius: 30px; background: #fff;
          border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 16px 40px rgba(52, 38, 9, 0.06);
        }
        .wl-empty-icon {
          width: 74px; height: 74px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--w-yellow); color: var(--w-orange);
          margin-bottom: 18px;
        }
        .wl-empty h2 {
          font-family: var(--w-display);
          font-size: 1.5rem; letter-spacing: -0.04em; text-transform: uppercase;
          color: var(--w-navy); margin-bottom: 10px;
        }
        .wl-empty p { font-size: 0.92rem; line-height: 1.65; color: var(--c-slate, #706b68); margin-bottom: 26px; }
        .wl-empty-primary {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          width: 100%; padding: 14px 24px; border-radius: 100px;
          background: var(--w-navy); color: #fff;
          font-size: 0.7rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none; transition: background 0.25s ease;
        }
        .wl-empty-primary:hover { background: var(--w-orange); }
        .wl-empty-cats { display: flex; justify-content: center; gap: 10px; margin-top: 14px; }
        .wl-empty-cats a {
          padding: 8px 16px; border-radius: 100px;
          background: var(--w-cream); border: 1px solid var(--border, #f2df9a);
          color: var(--w-navy);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none;
        }
        .wl-empty-cats a:hover { background: var(--w-yellow); }

        /* Recommended */
        .wl-rec {
          padding: 64px 0 88px;
          background: var(--bg-soft, #fff4cf);
          border-top: 1px solid var(--border, #f2df9a);
        }
        .wl-rec-head {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 16px; flex-wrap: wrap; margin-bottom: 28px;
        }
        .wl-rec-kicker {
          display: inline-block; padding: 5px 13px; border-radius: 100px;
          background: #fff; border: 1px solid var(--border, #f2df9a);
          color: var(--w-orange);
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 10px;
        }
        .wl-rec-title {
          font-family: var(--w-display);
          font-size: clamp(1.7rem, 3.6vw, 2.6rem);
          font-weight: 900; letter-spacing: -0.055em; line-height: 1;
          text-transform: uppercase; color: var(--w-navy);
        }
        .wl-rec-title span { color: var(--w-orange); }
        .wl-rec-all {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 11px 20px; border-radius: 100px;
          background: var(--w-navy); color: #fff;
          font-size: 0.64rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase;
          text-decoration: none;
        }
        .wl-rec-all:hover { background: var(--w-orange); }

        @media (max-width: 1100px) { .wl-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 820px) { .wl-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; } }
        @media (max-width: 540px) {
          .wl-container { padding: 0 14px; }
          .wl-hero { padding: 44px 0 38px; }
          .wl-grid { gap: 10px; }
          .wl-empty { padding: 36px 20px; border-radius: 22px; }
        }
      `}</style>
    </main>
  );
}
