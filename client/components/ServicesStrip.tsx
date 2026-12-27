'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import AssignmentReturnOutlinedIcon from '@mui/icons-material/AssignmentReturnOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';

const steps = [
  {
    number: '01',
    badge: 'Fast & Tracked',
    title: 'Free Islandwide Delivery',
    description:
      'Complimentary shipping on all orders over Rs. 3,000. Real-time door-to-door tracking with instant SMS and WhatsApp notifications across Sri Lanka.',
    icon: LocalShippingOutlinedIcon,
    highlights: ['Free over Rs. 3,000', '2–4 Business Days', 'Real-time Tracking'],
    image: '/images/t01.png',
    stat: { value: '2–4', label: 'Day delivery' },
  },
  {
    number: '02',
    badge: 'Zero Risk',
    title: 'Cash on Delivery',
    description:
      'Shop with 100% confidence. No card details or advance payments needed—simply inspect and settle when your courier hands over your package.',
    icon: PaymentsOutlinedIcon,
    highlights: ['Pay Upon Arrival', 'No Card Required', 'Islandwide COD'],
    image: '/images/t02.png',
    stat: { value: '0', label: 'Advance payment' },
  },
  {
    number: '03',
    badge: 'Hassle-Free',
    title: '7-Day Easy Returns',
    description:
      'Didn’t fit or want another style? Enjoy our smooth 7-day doorstep pickup exchange with zero hidden fees and no questions asked.',
    icon: AssignmentReturnOutlinedIcon,
    highlights: ['7-Day Exchange', 'Home Pickup', 'Instant Size Swaps'],
    image: '/images/t03.png',
    stat: { value: '7', label: 'Day returns' },
  },
  {
    number: '04',
    badge: 'Built to Last',
    title: 'Premium Quality Craft',
    description:
      'Engineered from 100% combed heavyweight cotton with reinforced neck ribbing and colorfast dyes that retain their shape and softness wash after wash.',
    icon: WorkspacePremiumOutlinedIcon,
    highlights: ['100% Combed Cotton', 'Pre-Shrunk', 'Shape-Retaining Collar'],
    image: '/images/t04.png',
    stat: { value: '100%', label: 'Combed cotton' },
  },
];

const ticker = ['Free delivery over Rs. 3,000', 'Cash on delivery', '7-day easy returns', '100% combed cotton', 'Islandwide shipping', 'Doorstep tracking'];

export default function ServicesStrip() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Highlight the step that sits in the middle of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = steps[active];

  return (
    <section className="door">
      <div className="door-glow door-glow--a" aria-hidden />
      <div className="door-glow door-glow--b" aria-hidden />

      <div className="door-container">
        {/* Header */}
        <div className="door-header">
          <span className="door-kicker">
            <span className="door-kicker-dot" />
            Reflect Experience
          </span>
          <h2 className="door-title">
            Good things, all the way <span className="door-title-hl">to your door.</span>
          </h2>
          <p className="door-sub">The little details that make shopping with Reflect feel effortless — from browsing to unboxing.</p>
        </div>

        <div className="door-body">
          {/* Sticky visual (desktop) */}
          <div className="door-visual-col">
            <div className="door-visual">
              {steps.map((s, i) => (
                <Image
                  key={s.number}
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="520px"
                  className={`door-visual-img ${i === active ? 'is-active' : ''}`}
                />
              ))}
              <div className="door-visual-shade" />

              <span key={`n-${active}`} className="door-visual-num">{current.number}</span>

              <div className="door-visual-stat" key={`s-${active}`}>
                <strong>{current.stat.value}</strong>
                <span>{current.stat.label}</span>
              </div>

              <div className="door-visual-progress">
                {steps.map((s, i) => (
                  <span key={s.number} className={i <= active ? 'on' : ''} />
                ))}
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="door-steps">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.number}
                  data-index={i}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className={`door-step ${i === active ? 'is-active' : ''}`}
                >
                  {/* inline image for mobile/tablet */}
                  <div className="door-step-media">
                    <Image src={s.image} alt={s.title} fill sizes="92vw" className="door-step-media-img" />
                    <span className="door-step-media-num">{s.number}</span>
                  </div>

                  <div className="door-step-head">
                    <span className="door-step-icon">
                      <Icon style={{ fontSize: '1.4rem' }} />
                    </span>
                    <span className="door-step-badge">{s.badge}</span>
                    <span className="door-step-count">
                      {s.number} <em>/ 04</em>
                    </span>
                  </div>

                  <h3 className="door-step-title">{s.title}</h3>
                  <p className="door-step-desc">{s.description}</p>

                  <ul className="door-step-list">
                    {s.highlights.map((h) => (
                      <li key={h}>
                        <CheckRoundedIcon style={{ fontSize: '0.9rem' }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="door-ticker" aria-hidden>
        <div className="door-ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>
              {t} <AutoAwesomeRoundedIcon style={{ fontSize: '0.9rem' }} />
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .door {
          --d-navy: var(--c-navy, #171526);
          --d-orange: var(--accent, #e45b2a);
          --d-yellow: var(--hero-yellow, #ffd84d);
          --d-cream: var(--c-white, #fffdf7);
          --d-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --d-sans: "Helvetica Neue", Arial, sans-serif;
          position: relative;
          overflow: clip; /* clip (not hidden) so the sticky image keeps working */
          padding: 100px 0 0;
          background: var(--d-navy);
          color: var(--d-cream);
          font-family: var(--d-sans);
        }
        .door-glow { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(20px); }
        .door-glow--a { width: 560px; height: 560px; top: -220px; right: -160px; background: radial-gradient(circle, rgba(228, 91, 42, 0.35), transparent 70%); }
        .door-glow--b { width: 520px; height: 520px; bottom: 40px; left: -220px; background: radial-gradient(circle, rgba(255, 216, 77, 0.2), transparent 70%); }
        .door-container { position: relative; max-width: 1200px; margin: 0 auto; padding: 0 24px; }

        /* Header */
        .door-header { max-width: 760px; margin: 0 auto 72px; text-align: center; display: flex; flex-direction: column; align-items: center; }
        .door-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          margin-bottom: 20px;
          padding: 6px 15px;
          border-radius: 100px;
          background: rgba(255, 253, 247, 0.06);
          border: 1px solid rgba(255, 253, 247, 0.16);
          color: var(--d-yellow);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.21em; text-transform: uppercase;
        }
        .door-kicker-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--d-yellow);
          animation: doorPulse 2s ease-in-out infinite;
        }
        @keyframes doorPulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(255, 216, 77, 0.2); }
          50% { box-shadow: 0 0 0 8px rgba(255, 216, 77, 0.05); }
        }
        .door-title {
          font-family: var(--d-display);
          font-size: clamp(2.2rem, 5vw, 4rem);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.96;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 20px;
        }
        .door-title-hl {
          display: inline-block;
          padding: 0 0.14em;
          margin-top: 0.08em;
          background: var(--d-yellow);
          color: var(--d-navy);
          border-radius: 0.12em;
          transform: rotate(-1.5deg);
        }
        .door-sub {
          max-width: 540px;
          font-family: var(--d-display);
          font-size: clamp(0.74rem, 1.1vw, 0.88rem);
          font-weight: 800;
          letter-spacing: 0.14em;
          line-height: 1.6;
          text-transform: uppercase;
          color: rgba(255, 253, 247, 0.6);
        }

        /* Body: sticky visual + steps */
        .door-body { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
        .door-visual-col { position: sticky; top: 110px; }
        .door-visual {
          position: relative;
          height: min(560px, 72vh);
          border-radius: 32px;
          overflow: hidden;
          background: #0e0d18;
          border: 1px solid rgba(255, 253, 247, 0.1);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35);
        }
        .door-visual-img {
          object-fit: cover;
          opacity: 0;
          transform: scale(1.08);
          transition: opacity 0.7s ease, transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .door-visual-img.is-active { opacity: 1; transform: scale(1); }
        .door-visual-shade {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(23, 21, 38, 0.85) 0%, rgba(23, 21, 38, 0.1) 50%, rgba(23, 21, 38, 0.35) 100%);
        }
        .door-visual-num {
          position: absolute; top: 18px; left: 26px;
          font-family: var(--d-display);
          font-size: clamp(6rem, 11vw, 9.5rem);
          font-weight: 900;
          letter-spacing: -0.095em;
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 2px rgba(255, 253, 247, 0.9);
          animation: doorIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .door-visual-stat {
          position: absolute; left: 22px; bottom: 22px;
          display: flex; flex-direction: column;
          padding: 16px 22px;
          border-radius: 20px;
          background: var(--d-yellow);
          color: var(--d-navy);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.25);
          animation: doorIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .door-visual-stat strong {
          font-family: var(--d-display);
          font-size: 2rem; font-weight: 900;
          letter-spacing: -0.06em; line-height: 1;
        }
        .door-visual-stat span {
          margin-top: 6px;
          font-size: 0.6rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
        }
        @keyframes doorIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        .door-visual-progress {
          position: absolute; right: 22px; bottom: 30px;
          display: flex; gap: 6px;
        }
        .door-visual-progress span {
          width: 26px; height: 5px; border-radius: 5px;
          background: rgba(255, 253, 247, 0.3);
          transition: background 0.4s ease, width 0.4s ease;
        }
        .door-visual-progress span.on { background: var(--d-orange); }

        /* Steps */
        .door-steps { display: flex; flex-direction: column; gap: 22px; padding: 6vh 0 12vh; }
        .door-step {
          position: relative;
          padding: 30px 30px 28px;
          border-radius: 26px;
          background: rgba(255, 253, 247, 0.03);
          border: 1px solid rgba(255, 253, 247, 0.08);
          opacity: 0.4;
          transform: scale(0.97);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.5s ease, border-color 0.5s ease;
        }
        .door-step.is-active {
          opacity: 1;
          transform: none;
          background: rgba(255, 253, 247, 0.07);
          border-color: rgba(255, 216, 77, 0.35);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
        }
        .door-step::before {
          content: '';
          position: absolute; left: 0; top: 28px; bottom: 28px;
          width: 4px; border-radius: 4px;
          background: linear-gradient(to bottom, var(--d-yellow), var(--d-orange));
          transform: scaleY(0);
          transition: transform 0.5s ease;
        }
        .door-step.is-active::before { transform: scaleY(1); }

        .door-step-media { display: none; }

        .door-step-head { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
        .door-step-icon {
          width: 50px; height: 50px; border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255, 253, 247, 0.08);
          color: var(--d-yellow);
          transition: background 0.4s ease, color 0.4s ease, box-shadow 0.4s ease;
        }
        .door-step.is-active .door-step-icon {
          background: linear-gradient(135deg, var(--d-orange), #f0a12c);
          color: #fff;
          box-shadow: 0 10px 24px rgba(228, 91, 42, 0.4);
        }
        .door-step-badge {
          padding: 5px 11px;
          border-radius: 100px;
          background: rgba(255, 216, 77, 0.12);
          color: var(--d-yellow);
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
        }
        .door-step-count {
          margin-left: auto;
          font-family: var(--d-display);
          font-size: 0.9rem; font-weight: 900;
          letter-spacing: -0.02em;
          color: #fff;
        }
        .door-step-count em { font-style: normal; color: rgba(255, 253, 247, 0.4); }
        .door-step-title {
          font-family: var(--d-display);
          font-size: clamp(1.4rem, 2.3vw, 1.95rem);
          font-weight: 900;
          letter-spacing: -0.05em;
          line-height: 1.02;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 12px;
        }
        .door-step-desc {
          font-size: 0.94rem;
          line-height: 1.7;
          color: rgba(255, 253, 247, 0.68);
          margin-bottom: 18px;
        }
        .door-step-list { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px; }
        .door-step-list li {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 13px;
          border-radius: 100px;
          background: rgba(255, 253, 247, 0.06);
          border: 1px solid rgba(255, 253, 247, 0.1);
          color: #fff;
          font-size: 0.6rem; font-weight: 800;
          letter-spacing: 0.13em; text-transform: uppercase;
        }
        .door-step-list li svg { color: var(--d-yellow); }

        /* Ticker */
        .door-ticker {
          position: relative;
          margin-top: 40px;
          padding: 18px 0;
          background: var(--d-yellow);
          color: var(--d-navy);
          overflow: hidden;
          transform: rotate(-1.2deg) scale(1.03);
          transform-origin: center;
        }
        .door-ticker-track {
          display: flex; gap: 36px;
          width: max-content;
          animation: doorTicker 28s linear infinite;
        }
        .door-ticker-track span {
          display: inline-flex; align-items: center; gap: 36px;
          font-family: var(--d-display);
          font-size: 0.95rem; font-weight: 900;
          letter-spacing: 0.06em; text-transform: uppercase;
          white-space: nowrap;
        }
        .door-ticker-track span svg { color: var(--d-orange); }
        @keyframes doorTicker { to { transform: translateX(-50%); } }

        @media (prefers-reduced-motion: reduce) {
          .door-ticker-track, .door-kicker-dot, .door-visual-num, .door-visual-stat { animation: none; }
        }

        /* Tablet & mobile: stack, inline images, everything visible */
        @media (max-width: 960px) {
          .door { padding-top: 72px; }
          .door-header { margin-bottom: 44px; }
          .door-body { grid-template-columns: 1fr; gap: 0; }
          .door-visual-col { display: none; }
          .door-steps { padding: 0; gap: 18px; }
          .door-step { opacity: 1; transform: none; padding: 12px 12px 24px; }
          .door-step::before { display: none; }
          .door-step-media {
            display: block;
            position: relative;
            height: 220px;
            margin-bottom: 20px;
            border-radius: 18px;
            overflow: hidden;
          }
          .door-step-media-img { object-fit: cover; }
          .door-step-media-num {
            position: absolute; left: 16px; bottom: 6px;
            font-family: var(--d-display);
            font-size: 4.6rem; font-weight: 900;
            letter-spacing: -0.095em; line-height: 1;
            color: transparent;
            -webkit-text-stroke: 2px #fff;
            text-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
          }
          .door-step-head, .door-step-title, .door-step-desc, .door-step-list { margin-left: 12px; margin-right: 12px; }
        }
        @media (max-width: 540px) {
          .door { padding-top: 60px; }
          .door-container { padding: 0 16px; }
          .door-step-media { height: 180px; }
          .door-step-media-num { font-size: 3.6rem; }
          .door-step-icon { width: 44px; height: 44px; border-radius: 14px; }
          .door-step-title { font-size: 1.3rem; }
          .door-step-desc { font-size: 0.88rem; }
          .door-step-list li { font-size: 0.54rem; padding: 6px 10px; }
          .door-ticker { padding: 13px 0; }
          .door-ticker-track span { font-size: 0.75rem; gap: 24px; }
          .door-ticker-track { gap: 24px; }
        }
      `}</style>
    </section>
  );
}
