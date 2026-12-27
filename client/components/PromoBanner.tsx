'use client';

import Image from 'next/image';
import Link from 'next/link';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

export default function PromoBanner() {
  return (
    <section className="promo-section">
      <div className="promo-container">
        <div className="promo-card">
          <div className="promo-glow promo-glow--a" aria-hidden />
          <div className="promo-glow promo-glow--b" aria-hidden />
          <div className="promo-watermark" aria-hidden>30%</div>

          {/* Copy side */}
          <div className="promo-copy">
            <span className="promo-kicker">
              <LocalOfferRoundedIcon style={{ fontSize: '0.88rem' }} />
              Limited Time Offer
            </span>

            <h2 className="promo-title">
              UP TO <span className="promo-title-num">30% OFF</span>
              <br />
              <span className="promo-title-hl">SELECT STYLES</span>
            </h2>

            <p className="promo-desc">
              Shop our sale collection and save on premium T-shirts. All orders delivered island-wide with cash on delivery.
            </p>

            <div className="promo-actions">
              <Link href="/products" className="promo-cta">
                Shop the Sale <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
              </Link>
              <Link href="/categories" className="promo-sec">
                Browse All
              </Link>
            </div>

            <div className="promo-perks">
              <span>
                <PaymentsOutlinedIcon style={{ fontSize: '1rem' }} />
                Cash on delivery — pay when it arrives
              </span>
              <span>
                <LocalShippingOutlinedIcon style={{ fontSize: '1rem' }} />
                Island-wide delivery
              </span>
            </div>
          </div>

          {/* Visual side */}
          <div className="promo-visual">
            <Image
              src="/images/gg.png"
              alt="Promotional banner — Reflect Fashion Sale"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="promo-img"
            />
            <div className="promo-shade" />

            {/* Floating stamp */}
            <div className="promo-stamp" aria-hidden>
              <span className="promo-stamp-top">SAVE UP TO</span>
              <strong>30%</strong>
              <span className="promo-stamp-bot">OFF</span>
            </div>

            <div className="promo-tag">
              <span className="promo-tag-dot" />
              Season Sale · 2026
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .promo-section {
          --p-navy: var(--c-navy, #171526);
          --p-orange: var(--accent, #e45b2a);
          --p-yellow: var(--hero-yellow, #ffd84d);
          --p-cream: var(--c-white, #fffdf7);
          --p-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --p-sans: "Helvetica Neue", Arial, sans-serif;
          padding: 80px 24px 96px;
          background: var(--bg-soft, #fff4cf);
          font-family: var(--p-sans);
        }
        .promo-container { max-width: 1280px; margin: 0 auto; }

        .promo-card {
          position: relative;
          display: grid;
          grid-template-columns: 1.08fr 1fr;
          border-radius: 34px;
          overflow: hidden;
          background: var(--p-navy);
          color: var(--p-cream);
          box-shadow: 0 28px 70px rgba(23, 21, 38, 0.24);
          min-height: 500px;
          isolation: isolate;
        }
        .promo-glow {
          position: absolute; border-radius: 50%; pointer-events: none; filter: blur(18px); z-index: 0;
        }
        .promo-glow--a {
          width: 440px; height: 440px; top: -180px; left: -140px;
          background: radial-gradient(circle, rgba(228, 91, 42, 0.42), transparent 70%);
        }
        .promo-glow--b {
          width: 380px; height: 380px; bottom: -180px; left: 26%;
          background: radial-gradient(circle, rgba(255, 216, 77, 0.22), transparent 70%);
        }
        .promo-watermark {
          position: absolute;
          bottom: -24px; left: 26px;
          font-family: var(--p-display);
          font-size: clamp(7rem, 15vw, 13rem);
          font-weight: 900;
          letter-spacing: -0.09em;
          line-height: 0.85;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 253, 247, 0.06);
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* Copy side */
        .promo-copy {
          position: relative; z-index: 2;
          padding: 60px 52px 54px 60px;
          display: flex; flex-direction: column; justify-content: center;
        }
        .promo-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          width: fit-content;
          margin-bottom: 22px;
          padding: 7px 15px;
          border-radius: 100px;
          background: rgba(255, 216, 77, 0.14);
          border: 1px solid rgba(255, 216, 77, 0.32);
          color: var(--p-yellow);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
        }
        .promo-title {
          font-family: var(--p-display);
          font-size: clamp(2.1rem, 4.2vw, 3.6rem);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.98;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 22px;
        }
        .promo-title-num {
          background: linear-gradient(90deg, var(--p-orange), var(--p-yellow));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .promo-title-hl {
          display: inline-block;
          margin-top: 8px;
          padding: 4px 14px 5px;
          border-radius: 10px;
          background: var(--p-yellow);
          color: var(--p-navy);
          transform: rotate(-1.4deg);
        }
        .promo-desc {
          font-size: 0.98rem;
          line-height: 1.7;
          color: rgba(255, 253, 247, 0.72);
          max-width: 430px;
          margin-bottom: 32px;
        }

        .promo-actions {
          display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
        }
        .promo-cta {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 15px 28px;
          border-radius: 100px;
          background: var(--p-yellow);
          color: var(--p-navy);
          font-size: 0.68rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 12px 28px rgba(255, 216, 77, 0.28);
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease, gap 0.25s ease;
        }
        .promo-cta:hover {
          background: var(--p-orange);
          color: #fff;
          transform: translateY(-2px);
          gap: 12px;
        }
        .promo-sec {
          display: inline-flex; align-items: center;
          padding: 15px 26px;
          border-radius: 100px;
          background: rgba(255, 253, 247, 0.06);
          border: 1px solid rgba(255, 253, 247, 0.22);
          color: #fff;
          font-size: 0.68rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
        }
        .promo-sec:hover {
          border-color: var(--p-yellow);
          background: rgba(255, 216, 77, 0.12);
          transform: translateY(-2px);
        }

        .promo-perks {
          display: flex; flex-wrap: wrap; gap: 10px 22px;
          margin-top: 32px;
          padding-top: 22px;
          border-top: 1px solid rgba(255, 253, 247, 0.1);
        }
        .promo-perks span {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 0.74rem; font-weight: 700;
          color: rgba(255, 253, 247, 0.72);
        }
        .promo-perks svg { color: var(--p-yellow); }

        /* Visual side */
        .promo-visual {
          position: relative;
          min-height: 440px;
          overflow: hidden;
        }
        .promo-img {
          object-fit: cover;
          transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .promo-card:hover .promo-img { transform: scale(1.04); }
        .promo-shade {
          position: absolute; inset: 0;
          background: linear-gradient(to right, rgba(23, 21, 38, 0.88) 0%, rgba(23, 21, 38, 0.18) 38%, rgba(23, 21, 38, 0.05) 100%);
        }

        .promo-stamp {
          position: absolute; top: 28px; right: 28px;
          width: 112px; height: 112px;
          border-radius: 50%;
          background: linear-gradient(145deg, var(--p-orange), #f08a24);
          border: 3px dashed rgba(255, 253, 247, 0.7);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          color: #fff;
          box-shadow: 0 16px 36px rgba(228, 91, 42, 0.45);
          transform: rotate(10deg);
          animation: promoFloat 3.6s ease-in-out infinite;
        }
        .promo-stamp-top {
          font-size: 0.48rem; font-weight: 800; letter-spacing: 0.16em; opacity: 0.9;
        }
        .promo-stamp strong {
          font-family: var(--p-display);
          font-size: 1.85rem; font-weight: 900;
          letter-spacing: -0.05em; line-height: 1;
          margin: 2px 0;
        }
        .promo-stamp-bot {
          font-size: 0.56rem; font-weight: 800; letter-spacing: 0.22em;
        }
        @keyframes promoFloat {
          0%, 100% { transform: rotate(10deg) translateY(0); }
          50% { transform: rotate(10deg) translateY(-8px); }
        }

        .promo-tag {
          position: absolute; right: 24px; bottom: 24px;
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 14px;
          border-radius: 100px;
          background: rgba(23, 21, 38, 0.65);
          border: 1px solid rgba(255, 253, 247, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #fff;
          font-size: 0.6rem; font-weight: 800;
          letter-spacing: 0.18em; text-transform: uppercase;
        }
        .promo-tag-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--p-yellow);
        }

        @media (prefers-reduced-motion: reduce) {
          .promo-stamp { animation: none; }
        }

        /* Tablet */
        @media (max-width: 960px) {
          .promo-card { grid-template-columns: 1fr; min-height: auto; border-radius: 28px; }
          .promo-visual { order: -1; min-height: 300px; }
          .promo-shade {
            background: linear-gradient(to top, rgba(23, 21, 38, 0.9) 0%, rgba(23, 21, 38, 0.15) 55%, rgba(23, 21, 38, 0) 100%);
          }
          .promo-copy { padding: 36px 32px 40px; }
        }

        /* Mobile */
        @media (max-width: 540px) {
          .promo-section { padding: 56px 16px 68px; }
          .promo-card { border-radius: 24px; }
          .promo-visual { min-height: 240px; }
          .promo-stamp { width: 88px; height: 88px; top: 16px; right: 16px; }
          .promo-stamp strong { font-size: 1.45rem; }
          .promo-stamp-top { font-size: 0.42rem; }
          .promo-tag { right: 16px; bottom: 16px; font-size: 0.54rem; padding: 6px 11px; }
          .promo-copy { padding: 28px 20px 30px; }
          .promo-title-hl { padding: 3px 10px 4px; }
          .promo-desc { font-size: 0.9rem; margin-bottom: 24px; }
          .promo-actions { width: 100%; }
          .promo-cta, .promo-sec { flex: 1 1 auto; justify-content: center; padding: 13px 18px; font-size: 0.62rem; }
          .promo-perks { margin-top: 24px; padding-top: 18px; gap: 8px 16px; }
        }
      `}</style>
    </section>
  );
}
