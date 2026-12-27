'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { categories, products } from '@/lib/data';

const frames = ['#ffd84d', '#e45b2a', '#171526'];

export default function CategoriesPreview() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const countFor = (slug: string) => products.filter((p) => p.category === slug).length;

  const handleScroll = () => {
    const el = rowRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const scrollToCard = (index: number) => {
    const el = rowRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(categories.length - 1, index));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  return (
    <section className="shopcat">
      <div className="shopcat-container">
        {/* Header */}
        <div className="shopcat-header">
          <div className="shopcat-head-left">
            <span className="shopcat-kicker">
              <span className="shopcat-kicker-dot" />
              Collections
            </span>
            <h2 className="shopcat-title">
              Shop by
              <br />
              <span className="shopcat-title-outline">Category</span>
            </h2>
          </div>

          <div className="shopcat-head-right">
            <p className="shopcat-sub">Three collections. One easy way to dress well every day.</p>
            <div className="shopcat-pills">
              {categories.map((c) => (
                <Link key={c.slug} href={`/categories#${c.slug}`} className="shopcat-pill">
                  {c.slug} <span>{countFor(c.slug)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Arch cards — desktop accordion / mobile swipe carousel */}
        <div ref={rowRef} onScroll={handleScroll} className="shopcat-row">
          {categories.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/categories#${cat.slug}`}
              className={`shopcat-card ${i === activeIndex ? 'is-current' : ''}`}
              style={{ ['--frame' as string]: frames[i % frames.length] }}
            >
              <div className="shopcat-arch">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 960px) 52vw, 34vw"
                  className="shopcat-img"
                  style={{ objectPosition: cat.slug === 'unisex' ? 'center 22%' : 'center 28%' }}
                />
                <div className="shopcat-shade" />

                <span className="shopcat-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="shopcat-vertical" aria-hidden>{cat.slug}</span>

                <div className="shopcat-info">
                  <span className="shopcat-count">{countFor(cat.slug)} styles</span>
                  <h3 className="shopcat-name">{cat.title}</h3>
                  <p className="shopcat-desc">{cat.description}</p>
                  <div className="shopcat-cta">
                    <span className="shopcat-cta-text">
                      Explore <ArrowForwardRoundedIcon style={{ fontSize: '0.95rem' }} />
                    </span>
                    <span className="shopcat-go" aria-hidden>
                      <ArrowOutwardRoundedIcon style={{ fontSize: '1.15rem' }} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile / Tablet swipe controls */}
        <div className="shopcat-swipe-bar" aria-label="Category carousel controls">
          <button
            type="button"
            className="shopcat-swipe-btn"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous category"
          >
            <ArrowBackRoundedIcon style={{ fontSize: '1.05rem' }} />
          </button>

          <div className="shopcat-swipe-mid">
            <div className="shopcat-dots" role="tablist" aria-label="Select category slide">
              {categories.map((c, i) => (
                <button
                  key={c.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={`View ${c.title}`}
                  onClick={() => scrollToCard(i)}
                  className={`shopcat-dot ${i === activeIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>
            <span className="shopcat-swipe-hint">
              Swipe · {String(activeIndex + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            className="shopcat-swipe-btn"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex === categories.length - 1}
            aria-label="Next category"
          >
            <ArrowForwardRoundedIcon style={{ fontSize: '1.05rem' }} />
          </button>
        </div>
      </div>

      <style>{`
        .shopcat {
          --s-navy: var(--c-navy, #171526);
          --s-orange: var(--accent, #e45b2a);
          --s-yellow: var(--hero-yellow, #ffd84d);
          --s-cream: var(--warm-cream, #fff8e5);
          --s-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --s-sans: "Helvetica Neue", Arial, sans-serif;
          position: relative;
          overflow: hidden;
          padding: 96px 24px 104px;
          background: var(--s-cream);
          font-family: var(--s-sans);
        }
        /* soft yellow band behind the cards */
        .shopcat::before {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 46%;
          background:
            radial-gradient(circle at 15% 100%, rgba(228, 91, 42, 0.14) 0, transparent 40%),
            linear-gradient(to bottom, rgba(255, 216, 77, 0) 0%, rgba(255, 216, 77, 0.35) 100%);
          pointer-events: none;
        }
        .shopcat-container { position: relative; max-width: 1280px; margin: 0 auto; }

        /* Header */
        .shopcat-header {
          display: flex; justify-content: space-between; align-items: flex-end;
          gap: 32px; margin-bottom: 52px;
        }
        .shopcat-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          margin-bottom: 18px;
          padding: 6px 15px;
          border-radius: 100px;
          background: #fff;
          border: 1px solid var(--border, #f2df9a);
          color: var(--s-navy);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.21em; text-transform: uppercase;
        }
        .shopcat-kicker-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--s-orange);
          box-shadow: 0 0 0 4px rgba(228, 91, 42, 0.18);
        }
        .shopcat-title {
          font-family: var(--s-display);
          font-size: clamp(2.6rem, 6.4vw, 5.4rem);
          font-weight: 900;
          letter-spacing: -0.07em;
          line-height: 0.88;
          text-transform: uppercase;
          color: var(--s-navy);
        }
        .shopcat-title-outline {
          color: transparent;
          -webkit-text-stroke: 2px var(--s-navy);
          background: linear-gradient(transparent 62%, var(--s-yellow) 62%, var(--s-yellow) 90%, transparent 90%);
          padding-right: 0.08em;
        }
        .shopcat-head-right {
          display: flex; flex-direction: column; align-items: flex-end; gap: 18px;
          max-width: 380px; text-align: right;
        }
        .shopcat-sub {
          font-family: var(--s-display);
          font-size: 0.78rem; font-weight: 800;
          letter-spacing: 0.13em; line-height: 1.55;
          text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .shopcat-pills { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
        .shopcat-pill {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 8px 8px 16px;
          border-radius: 100px;
          background: #fff;
          border: 1px solid rgba(23, 21, 38, 0.12);
          color: var(--s-navy);
          font-size: 0.62rem; font-weight: 800;
          letter-spacing: 0.18em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .shopcat-pill span {
          min-width: 24px; height: 24px; padding: 0 6px;
          border-radius: 100px;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--s-yellow);
          color: var(--s-navy);
          letter-spacing: 0;
          font-size: 0.66rem;
        }
        .shopcat-pill:hover { background: var(--s-navy); color: #fff; border-color: var(--s-navy); }

        /* Row of arches — hovered card expands */
        .shopcat-row { display: flex; gap: 20px; height: 560px; }
        .shopcat-card {
          flex: 1 1 0;
          min-width: 0;
          display: block;
          padding: 8px;
          border-radius: 50% 50% 34px 34px / 210px 210px 34px 34px;
          background: var(--frame);
          text-decoration: none;
          box-shadow: 0 18px 44px rgba(23, 21, 38, 0.14);
          transition: flex-grow 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.45s ease, box-shadow 0.5s ease;
        }
        .shopcat-arch {
          position: relative;
          width: 100%; height: 100%;
          border-radius: 50% 50% 28px 28px / 202px 202px 28px 28px;
          overflow: hidden;
          background: var(--s-navy);
          isolation: isolate;
        }
        .shopcat-img { object-fit: cover; z-index: -2; transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .shopcat-shade {
          position: absolute; inset: 0; z-index: -1;
          background: linear-gradient(to top, rgba(23, 21, 38, 0.92) 0%, rgba(23, 21, 38, 0.35) 40%, rgba(23, 21, 38, 0) 65%);
        }

        .shopcat-index {
          position: absolute; top: 34px; left: 50%;
          transform: translateX(-50%);
          width: 48px; height: 48px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: var(--s-yellow);
          color: var(--s-navy);
          font-family: var(--s-display);
          font-size: 0.85rem; font-weight: 900;
          box-shadow: 0 6px 18px rgba(23, 21, 38, 0.25);
        }
        .shopcat-vertical {
          position: absolute;
          top: 50%; right: 14px;
          transform: translateY(-50%) rotate(180deg);
          writing-mode: vertical-rl;
          font-family: var(--s-display);
          font-size: clamp(2.4rem, 4vw, 3.6rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 253, 247, 0.6);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .shopcat-info {
          position: absolute; left: 0; right: 0; bottom: 0;
          padding: 24px 24px 22px;
        }
        .shopcat-count {
          display: inline-block;
          margin-bottom: 10px;
          padding: 5px 11px;
          border-radius: 100px;
          background: rgba(255, 253, 247, 0.16);
          border: 1px solid rgba(255, 253, 247, 0.3);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #fff;
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
        }
        .shopcat-name {
          font-family: var(--s-display);
          font-size: clamp(1.4rem, 2.3vw, 2rem);
          font-weight: 900;
          letter-spacing: -0.055em;
          line-height: 0.98;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 10px;
        }
        .shopcat-desc {
          font-size: 0.88rem;
          line-height: 1.55;
          color: rgba(255, 253, 247, 0.78);
          margin-bottom: 16px;
        }
        .shopcat-cta { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .shopcat-cta-text {
          display: inline-flex; align-items: center; gap: 6px;
          color: var(--s-yellow);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.18em; text-transform: uppercase;
          transition: gap 0.3s ease;
        }
        .shopcat-go {
          width: 46px; height: 46px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: #fff;
          color: var(--s-navy);
          transition: background 0.35s ease, color 0.35s ease, transform 0.35s ease;
        }

        .shopcat-card:hover .shopcat-img { transform: scale(1.06); }
        .shopcat-card:hover .shopcat-go { background: var(--s-orange); color: #fff; transform: rotate(45deg); }
        .shopcat-card:hover .shopcat-cta-text { gap: 10px; }

        /* Swipe controls hidden on desktop */
        .shopcat-swipe-bar { display: none; }

        /* Desktop with a mouse: accordion expand + reveal description */
        @media (hover: hover) and (min-width: 961px) {
          .shopcat-card:hover { flex-grow: 1.55; transform: translateY(-8px); box-shadow: 0 28px 60px rgba(228, 91, 42, 0.25); }
          .shopcat-card:hover .shopcat-vertical { opacity: 1; }
          .shopcat-desc {
            max-height: 0; opacity: 0; margin-bottom: 0; overflow: hidden;
            transition: max-height 0.5s ease, opacity 0.4s ease, margin 0.4s ease;
          }
          .shopcat-card:hover .shopcat-desc { max-height: 90px; opacity: 1; margin-bottom: 16px; }
        }

        /* Tablet + mobile: tactile swipe carousel */
        @media (max-width: 960px) {
          .shopcat { padding: 72px 0 68px; }
          .shopcat-header { flex-direction: column; align-items: flex-start; padding: 0 24px; margin-bottom: 32px; }
          .shopcat-head-right { align-items: flex-start; text-align: left; max-width: 100%; }
          .shopcat-pills { justify-content: flex-start; }

          .shopcat-row {
            height: auto;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            padding: 10px 22vw 24px;
            gap: 16px;
            scrollbar-width: none;
          }
          .shopcat-row::-webkit-scrollbar { display: none; }

          .shopcat-card {
            flex: 0 0 56vw;
            height: 490px;
            scroll-snap-align: center;
            scroll-snap-stop: always;
            transform: scale(0.93);
            opacity: 0.78;
          }
          .shopcat-card.is-current {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 22px 48px rgba(23, 21, 38, 0.22);
          }

          /* Swipe controls bar */
          .shopcat-swipe-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            max-width: 340px;
            margin: 6px auto 0;
            padding: 0 20px;
          }
          .shopcat-swipe-btn {
            width: 42px; height: 42px; border-radius: 50%;
            display: inline-flex; align-items: center; justify-content: center;
            background: var(--s-navy);
            color: #fff;
            border: none;
            cursor: pointer;
            transition: background 0.2s ease, opacity 0.2s ease, transform 0.2s ease;
          }
          .shopcat-swipe-btn:active:not(:disabled) { transform: scale(0.94); }
          .shopcat-swipe-btn:disabled {
            opacity: 0.28;
            cursor: default;
          }
          .shopcat-swipe-mid {
            display: flex; flex-direction: column; align-items: center; gap: 7px;
          }
          .shopcat-dots {
            display: flex; align-items: center; gap: 7px;
          }
          .shopcat-dot {
            width: 8px; height: 8px; border-radius: 100px;
            border: none; padding: 0;
            background: rgba(23, 21, 38, 0.22);
            cursor: pointer;
            transition: width 0.3s ease, background 0.3s ease;
          }
          .shopcat-dot.is-active {
            width: 28px;
            background: var(--s-orange);
          }
          .shopcat-swipe-hint {
            font-size: 0.58rem; font-weight: 800;
            letter-spacing: 0.2em; text-transform: uppercase;
            color: var(--c-slate, #706b68);
          }
        }

        @media (max-width: 640px) {
          .shopcat { padding: 56px 0 60px; }
          .shopcat-header { padding: 0 18px; gap: 18px; margin-bottom: 24px; }
          .shopcat-title-outline { -webkit-text-stroke-width: 1.5px; }

          .shopcat-row {
            gap: 12px;
            padding: 8px 10vw 22px;
          }
          .shopcat-card {
            flex: 0 0 80vw;
            height: 440px;
            padding: 6px;
            border-radius: 50% 50% 28px 28px / 170px 170px 28px 28px;
          }
          .shopcat-arch {
            border-radius: 50% 50% 22px 22px / 164px 164px 22px 22px;
          }
          .shopcat-index { top: 24px; width: 42px; height: 42px; font-size: 0.78rem; }
          .shopcat-info { padding: 20px 18px 18px; }
          .shopcat-name { font-size: 1.45rem; }
          .shopcat-desc { font-size: 0.83rem; margin-bottom: 14px; }
          .shopcat-go { width: 42px; height: 42px; }
        }
      `}</style>
    </section>
  );
}
