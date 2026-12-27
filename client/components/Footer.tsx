'use client';

import Link from 'next/link';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import AssignmentReturnOutlinedIcon from '@mui/icons-material/AssignmentReturnOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';

const shopLinks = [
  { href: '/products', label: 'All T-Shirts' },
  { href: '/categories', label: 'Categories' },
  { href: '/products?category=men', label: "Men's" },
  { href: '/products?category=women', label: "Women's" },
  { href: '/products?category=unisex', label: 'Unisex' },
];

const supportLinks = [
  { href: '/contact', label: 'Contact Us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/shipping', label: 'Shipping Info' },
  { href: '/returns', label: 'Returns' },
];

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/about', label: 'About Us' },
];

const trustItems = [
  { icon: LocalShippingOutlinedIcon, text: 'Free Delivery over Rs. 3,000' },
  { icon: PaymentsOutlinedIcon, text: 'Cash on Delivery' },
  { icon: AssignmentReturnOutlinedIcon, text: '7-Day Easy Returns' },
  { icon: WorkspacePremiumOutlinedIcon, text: 'Premium Quality' },
];

const linkGroups = [
  { title: 'Shop', links: shopLinks },
  { title: 'Support', links: supportLinks },
  { title: 'Legal', links: legalLinks },
];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-glow ft-glow--a" aria-hidden />
      <div className="ft-glow ft-glow--b" aria-hidden />

      {/* Trust Strip */}
      <div className="ft-trust">
        <div className="ft-container ft-trust-row">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.text} className="ft-trust-item">
                <span className="ft-trust-icon">
                  <Icon style={{ fontSize: '1.05rem' }} />
                </span>
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="ft-container ft-main">
        <div className="ft-grid">
          {/* Brand Column */}
          <div className="ft-brand">
            <Link href="/" className="ft-logo">
              <span className="ft-logo-mark">R</span>
              <span className="ft-logo-text">
                <strong>REFLECT</strong>
                <small>FASHION</small>
              </span>
            </Link>

            <p className="ft-tagline">
              Premium quality T-shirts crafted for comfort and style. Serving Sri Lanka with fast island-wide delivery and cash on delivery.
            </p>

            <div className="ft-cod">
              <PaymentsOutlinedIcon style={{ fontSize: '1rem' }} />
              <span>Cash on Delivery Available</span>
            </div>
          </div>

          {/* Link Columns */}
          <div className="ft-cols">
            {linkGroups.map((group) => (
              <div key={group.title} className="ft-col">
                <h4 className="ft-col-title">{group.title}</h4>
                <ul className="ft-links">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="ft-link">
                        <span>{link.label}</span>
                        <ArrowOutwardRoundedIcon className="ft-link-arrow" style={{ fontSize: '0.85rem' }} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Giant Editorial Wordmark */}
      <div className="ft-wordmark-wrap" aria-hidden>
        <div className="ft-wordmark">REFLECT</div>
      </div>

      {/* Bottom Bar */}
      <div className="ft-bottom">
        <div className="ft-container ft-bottom-row">
          <p>© {new Date().getFullYear()} Reflect Fashion. All rights reserved.</p>
          <p className="ft-made">
            Proudly Sri Lankan · Made with <FavoriteRoundedIcon style={{ fontSize: '0.9rem', color: 'var(--accent, #e45b2a)' }} />
          </p>
        </div>
      </div>

      <style>{`
        .ft {
          --ft-navy: var(--c-navy, #171526);
          --ft-orange: var(--accent, #e45b2a);
          --ft-yellow: var(--hero-yellow, #ffd84d);
          --ft-cream: var(--c-white, #fffdf7);
          --ft-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --ft-sans: "Helvetica Neue", Arial, sans-serif;
          position: relative;
          overflow: hidden;
          background: var(--ft-navy);
          color: var(--ft-cream);
          font-family: var(--ft-sans);
        }
        .ft-glow {
          position: absolute; border-radius: 50%; pointer-events: none; filter: blur(22px);
        }
        .ft-glow--a {
          width: 480px; height: 480px; top: -180px; right: -160px;
          background: radial-gradient(circle, rgba(228, 91, 42, 0.24), transparent 70%);
        }
        .ft-glow--b {
          width: 420px; height: 420px; bottom: -160px; left: -140px;
          background: radial-gradient(circle, rgba(255, 216, 77, 0.16), transparent 70%);
        }
        .ft-container {
          position: relative; z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Trust strip */
        .ft-trust {
          position: relative; z-index: 1;
          background: rgba(255, 253, 247, 0.03);
          border-top: 1px solid rgba(255, 253, 247, 0.08);
          border-bottom: 1px solid rgba(255, 253, 247, 0.08);
          padding: 18px 0;
        }
        .ft-trust-row {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px 28px; flex-wrap: wrap;
        }
        .ft-trust-item {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 0.68rem; font-weight: 800;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(255, 253, 247, 0.8);
        }
        .ft-trust-icon {
          width: 32px; height: 32px; border-radius: 10px;
          display: inline-flex; align-items: center; justify-content: center;
          background: rgba(255, 216, 77, 0.12);
          border: 1px solid rgba(255, 216, 77, 0.25);
          color: var(--ft-yellow);
          flex-shrink: 0;
        }

        /* Main grid */
        .ft-main { padding-top: 68px; padding-bottom: 48px; }
        .ft-grid {
          display: grid;
          grid-template-columns: 1.25fr 1.75fr;
          gap: 56px;
          align-items: start;
        }

        .ft-logo {
          display: inline-flex; align-items: center; gap: 12px;
          text-decoration: none;
          margin-bottom: 22px;
        }
        .ft-logo-mark {
          width: 46px; height: 46px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, var(--ft-orange), var(--ft-yellow));
          color: var(--ft-navy);
          font-family: var(--ft-display);
          font-size: 1.35rem; font-weight: 900;
          box-shadow: 0 10px 26px rgba(228, 91, 42, 0.35);
          flex-shrink: 0;
        }
        .ft-logo-text { display: flex; flex-direction: column; }
        .ft-logo-text strong {
          font-family: var(--ft-display);
          font-size: 1.2rem; font-weight: 900;
          letter-spacing: 0.08em; line-height: 1.05;
          color: #fff;
        }
        .ft-logo-text small {
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.28em;
          color: var(--ft-yellow);
          margin-top: 2px;
        }

        .ft-tagline {
          font-size: 0.92rem; line-height: 1.7;
          color: rgba(255, 253, 247, 0.62);
          max-width: 340px;
          margin-bottom: 24px;
        }
        .ft-cod {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 10px 18px;
          border-radius: 100px;
          background: rgba(255, 216, 77, 0.1);
          border: 1px solid rgba(255, 216, 77, 0.3);
          color: var(--ft-yellow);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase;
        }

        /* Link columns */
        .ft-cols {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }
        .ft-col-title {
          font-family: var(--ft-display);
          font-size: 0.72rem; font-weight: 900;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--ft-yellow);
          margin-bottom: 20px;
        }
        .ft-links {
          list-style: none; padding: 0; margin: 0;
          display: flex; flex-direction: column; gap: 12px;
        }
        .ft-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 0.9rem; font-weight: 600;
          color: rgba(255, 253, 247, 0.68);
          text-decoration: none;
          transition: color 0.22s ease, transform 0.22s ease;
        }
        .ft-link-arrow {
          opacity: 0;
          transform: translate(-4px, 4px);
          color: var(--ft-orange);
          transition: opacity 0.22s ease, transform 0.22s ease;
        }
        .ft-link:hover {
          color: #fff;
          transform: translateX(3px);
        }
        .ft-link:hover .ft-link-arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        /* Giant wordmark */
        .ft-wordmark-wrap {
          position: relative; z-index: 1;
          overflow: hidden;
          padding: 8px 16px 0;
          user-select: none;
          pointer-events: none;
        }
        .ft-wordmark {
          font-family: var(--ft-display);
          font-size: clamp(4.2rem, 16vw, 15.5rem);
          font-weight: 900;
          letter-spacing: -0.085em;
          line-height: 0.78;
          text-align: center;
          white-space: nowrap;
          background: linear-gradient(
            180deg,
            rgba(255, 216, 77, 0.28) 0%,
            rgba(228, 91, 42, 0.18) 52%,
            rgba(228, 91, 42, 0.02) 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255, 216, 77, 0.1);
          margin-bottom: -0.06em;
        }

        /* Bottom bar */
        .ft-bottom {
          position: relative; z-index: 1;
          border-top: 1px solid rgba(255, 253, 247, 0.1);
          padding: 20px 0;
        }
        .ft-bottom-row {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 10px 20px;
          font-size: 0.78rem;
          color: rgba(255, 253, 247, 0.48);
        }
        .ft-made {
          display: inline-flex; align-items: center; gap: 5px;
        }

        /* Tablet */
        @media (max-width: 960px) {
          .ft-grid { grid-template-columns: 1fr; gap: 44px; }
          .ft-main { padding-top: 52px; padding-bottom: 36px; }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .ft-container { padding: 0 18px; }
          .ft-trust { padding: 16px 0; }
          .ft-trust-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
          .ft-trust-item { font-size: 0.58rem; letter-spacing: 0.1em; gap: 8px; }
          .ft-trust-icon { width: 28px; height: 28px; border-radius: 8px; }
          .ft-cols { grid-template-columns: 1fr 1fr; gap: 28px 20px; }
          .ft-col:last-child { grid-column: span 2; }
          .ft-col:last-child .ft-links { flex-direction: row; flex-wrap: wrap; gap: 10px 20px; }
          .ft-wordmark { font-size: 21vw; }
          .ft-bottom-row { justify-content: center; text-align: center; font-size: 0.72rem; }
        }
      `}</style>
    </footer>
  );
}
