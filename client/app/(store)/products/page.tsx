'use client';

import { Suspense, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';

type Category = 'all' | 'men' | 'women' | 'unisex';
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

const CATEGORY_THEMES: Record<
  Category,
  {
    kicker: string;
    title: string;
    accent: string;
    subtitle: string;
    watermark: string;
    image?: string;
    variant: 'all' | 'men' | 'women' | 'unisex';
  }
> = {
  all: {
    kicker: 'Complete Collection',
    title: 'All',
    accent: 'T-Shirts',
    subtitle: 'Every cut, weight, and colorway from Reflect Fashion — crafted for daily comfort.',
    watermark: 'REFLECT',
    variant: 'all',
  },
  men: {
    kicker: "Men's Edit · 01",
    title: "Men's",
    accent: 'Collection',
    subtitle: 'Structured shoulders, heavyweight cotton, and clean silhouettes built for everyday movement.',
    watermark: 'MEN',
    image: '/images/Category2.png',
    variant: 'men',
  },
  women: {
    kicker: "Women's Edit · 02",
    title: "Women's",
    accent: 'Collection',
    subtitle: 'Soft silhouettes, breathable cotton drapes, and versatile neutrals made to style effortlessly.',
    watermark: 'WOMEN',
    image: '/images/Category1.png',
    variant: 'women',
  },
  unisex: {
    kicker: 'Unisex Edit · 03',
    title: 'Unisex',
    accent: 'Essentials',
    subtitle: 'Relaxed oversized cuts and easy proportions designed for everybody, every day.',
    watermark: 'UNISEX',
    image: '/images/Category3.png',
    variant: 'unisex',
  },
};

function isCategory(value: string | null): value is Category {
  return value === 'all' || value === 'men' || value === 'women' || value === 'unisex';
}

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get('category');
  const activeCategory: Category = isCategory(paramCategory) ? paramCategory : 'all';

  const [sort, setSort] = useState<SortOption>('default');
  const [search, setSearch] = useState('');

  const handleCategoryChange = (cat: Category) => {
    const url = cat === 'all' ? '/products' : `/products?category=${cat}`;
    router.push(url, { scroll: false });
  };

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.fit.toLowerCase().includes(q) ||
          p.colors.some((c) => c.toLowerCase().includes(q))
      );
    }

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, sort, search]);

  const counts = useMemo(
    () => ({
      all: products.length,
      men: products.filter((p) => p.category === 'men').length,
      women: products.filter((p) => p.category === 'women').length,
      unisex: products.filter((p) => p.category === 'unisex').length,
    }),
    []
  );

  const tabs: { key: Category; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'men', label: "Men's", count: counts.men },
    { key: 'women', label: "Women's", count: counts.women },
    { key: 'unisex', label: 'Unisex', count: counts.unisex },
  ];

  const theme = CATEGORY_THEMES[activeCategory];

  return (
    <main className="shop">
      {/* Distinct Editorial Hero per Category */}
      <section className={`shop-hero shop-hero--${theme.variant}`}>
        <div className="shop-hero-wm" aria-hidden>
          {theme.watermark}
        </div>

        <div className="shop-container shop-hero-inner">
          <div className="shop-hero-copy">
            <span className="shop-kicker">
              <span className="shop-kicker-dot" />
              {theme.kicker}
            </span>
            <h1 className="shop-title">
              {theme.title} <span className="shop-title-accent">{theme.accent}</span>
            </h1>
            <p className="shop-sub">{theme.subtitle}</p>
          </div>

          {theme.image ? (
            <div className="shop-hero-thumb">
              <Image
                src={theme.image}
                alt={`${theme.title} ${theme.accent}`}
                fill
                sizes="(max-width: 768px) 160px, 240px"
                className="shop-hero-thumb-img"
                priority
              />
              <span className="shop-hero-count">{counts[activeCategory]} styles</span>
            </div>
          ) : (
            <div className="shop-hero-stats">
              <div className="shop-stat">
                <strong>{counts.all}</strong>
                <span>Total Styles</span>
              </div>
              <div className="shop-stat">
                <strong>3</strong>
                <span>Collections</span>
              </div>
              <div className="shop-stat">
                <strong>COD</strong>
                <span>Islandwide</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Filter & Search Toolbar */}
      <div className="shop-toolbar-wrap">
        <div className="shop-container shop-toolbar">
          {/* Category Pills */}
          <div className="shop-tabs" role="tablist" aria-label="Filter by category">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === tab.key}
                onClick={() => handleCategoryChange(tab.key)}
                className={`shop-tab ${activeCategory === tab.key ? 'is-active' : ''}`}
              >
                {tab.label} <span>{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Search + Sort */}
          <div className="shop-controls">
            <div className="shop-search">
              <SearchRoundedIcon className="shop-search-icon" style={{ fontSize: '1.1rem' }} />
              <input
                type="text"
                placeholder="Search tees, colors, fits..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="shop-search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <CloseRoundedIcon style={{ fontSize: '0.95rem' }} />
                </button>
              )}
            </div>

            <div className="shop-sort">
              <TuneRoundedIcon style={{ fontSize: '1rem' }} />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label="Sort products"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results & Product Grid */}
      <div className="shop-container shop-body">
        <div className="shop-results-bar">
          <p>
            Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'piece' : 'pieces'}
            {activeCategory !== 'all' ? ` in ${theme.title}` : ''}
            {search.trim() ? ` matching “${search.trim()}”` : ''}
          </p>
          {(search || activeCategory !== 'all' || sort !== 'default') && (
            <button
              type="button"
              className="shop-reset"
              onClick={() => {
                setSearch('');
                setSort('default');
                handleCategoryChange('all');
              }}
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="shop-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="shop-empty">
            <span className="shop-empty-icon">
              <SearchRoundedIcon style={{ fontSize: '2.2rem' }} />
            </span>
            <h3>No T-shirts match that filter</h3>
            <p>Try another keyword, color, or switch back to all collections.</p>
            <button
              type="button"
              className="shop-empty-btn"
              onClick={() => {
                setSearch('');
                handleCategoryChange('all');
              }}
            >
              Show All T-Shirts
            </button>
          </div>
        )}
      </div>

      <style>{`
        .shop {
          --sh-navy: var(--c-navy, #171526);
          --sh-orange: var(--accent, #e45b2a);
          --sh-yellow: var(--hero-yellow, #ffd84d);
          --sh-cream: var(--warm-cream, #fff8e5);
          --sh-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --sh-sans: "Helvetica Neue", Arial, sans-serif;
          min-height: 100vh;
          background: var(--sh-cream);
          font-family: var(--sh-sans);
          padding-bottom: 96px;
        }
        .shop-container { max-width: 1320px; margin: 0 auto; padding: 0 24px; }

        /* Hero base + 4 distinct category moods */
        .shop-hero {
          position: relative;
          overflow: hidden;
          padding: 64px 0 56px;
          transition: background 0.35s ease, color 0.35s ease;
        }
        .shop-hero--all {
          background: linear-gradient(135deg, #fff4cf 0%, #fffdf7 100%);
          color: var(--sh-navy);
          border-bottom: 1px solid var(--border, #f2df9a);
        }
        .shop-hero--men {
          background: var(--sh-navy);
          color: #fff;
        }
        .shop-hero--women {
          background: linear-gradient(135deg, #ffe5d4 0%, #fff4cf 65%, #fffdf7 100%);
          color: var(--sh-navy);
          border-bottom: 1px solid rgba(228, 91, 42, 0.22);
        }
        .shop-hero--unisex {
          background: var(--sh-yellow);
          color: var(--sh-navy);
        }

        .shop-hero-wm {
          position: absolute;
          right: -12px; bottom: -26px;
          font-family: var(--sh-display);
          font-size: clamp(5.5rem, 16vw, 15rem);
          font-weight: 900;
          letter-spacing: -0.09em;
          line-height: 0.8;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(23, 21, 38, 0.08);
          pointer-events: none;
          user-select: none;
        }
        .shop-hero--men .shop-hero-wm {
          -webkit-text-stroke-color: rgba(255, 216, 77, 0.1);
        }

        .shop-hero-inner {
          position: relative; z-index: 1;
          display: flex; align-items: center; justify-content: space-between;
          gap: 32px; flex-wrap: wrap;
        }
        .shop-hero-copy { max-width: 660px; }

        .shop-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 14px; border-radius: 100px;
          background: #fff;
          border: 1px solid rgba(23, 21, 38, 0.12);
          color: var(--sh-navy);
          font-size: 0.62rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 16px;
        }
        .shop-hero--men .shop-kicker {
          background: rgba(255, 216, 77, 0.14);
          border-color: rgba(255, 216, 77, 0.3);
          color: var(--sh-yellow);
        }
        .shop-kicker-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--sh-orange);
        }
        .shop-hero--men .shop-kicker-dot { background: var(--sh-yellow); }

        .shop-title {
          font-family: var(--sh-display);
          font-size: clamp(2.4rem, 5.4vw, 4.4rem);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.94;
          text-transform: uppercase;
          margin-bottom: 14px;
        }
        .shop-title-accent { color: var(--sh-orange); }
        .shop-hero--men .shop-title-accent { color: var(--sh-yellow); }
        .shop-hero--unisex .shop-title-accent {
          display: inline-block;
          padding: 0 12px;
          background: var(--sh-navy);
          color: var(--sh-yellow);
          border-radius: 10px;
        }

        .shop-sub {
          font-size: 0.98rem; line-height: 1.65;
          opacity: 0.78; max-width: 520px;
        }

        /* Hero right side: stats or arch preview */
        .shop-hero-stats {
          display: flex; gap: 12px; flex-wrap: wrap;
        }
        .shop-stat {
          min-width: 112px;
          padding: 16px 18px;
          border-radius: 20px;
          background: #fff;
          border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 10px 24px rgba(52, 38, 9, 0.06);
          display: flex; flex-direction: column; gap: 4px;
        }
        .shop-stat strong {
          font-family: var(--sh-display);
          font-size: 1.55rem; font-weight: 900;
          letter-spacing: -0.04em; color: var(--sh-orange); line-height: 1;
        }
        .shop-stat span {
          font-size: 0.58rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase; color: var(--c-slate, #706b68);
        }

        .shop-hero-thumb {
          position: relative;
          width: 180px; height: 220px;
          border-radius: 90px 90px 24px 24px;
          overflow: hidden;
          border: 5px solid var(--sh-yellow);
          box-shadow: 0 18px 40px rgba(23, 21, 38, 0.22);
          flex-shrink: 0;
        }
        .shop-hero--unisex .shop-hero-thumb { border-color: var(--sh-navy); }
        .shop-hero--women .shop-hero-thumb { border-color: var(--sh-orange); }
        .shop-hero-thumb-img { object-fit: cover; object-position: center 25%; }
        .shop-hero-count {
          position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%);
          padding: 4px 11px; border-radius: 100px;
          background: rgba(23, 21, 38, 0.82); color: var(--sh-yellow);
          font-size: 0.56rem; font-weight: 800; letter-spacing: 0.16em;
          text-transform: uppercase; white-space: nowrap;
        }

        /* Toolbar */
        .shop-toolbar-wrap {
          background: rgba(255, 253, 247, 0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border, #f2df9a);
          padding: 16px 0;
          position: sticky; top: 0; z-index: 20;
        }
        .shop-toolbar {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap;
        }
        .shop-tabs {
          display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none;
        }
        .shop-tabs::-webkit-scrollbar { display: none; }
        .shop-tab {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 9px 14px; border-radius: 100px;
          border: 1.5px solid var(--border, #f2df9a);
          background: #fff;
          color: var(--sh-navy);
          font-family: var(--sh-sans);
          font-size: 0.66rem; font-weight: 800;
          letter-spacing: 0.15em; text-transform: uppercase;
          cursor: pointer; white-space: nowrap; flex-shrink: 0;
          transition: all 0.2s ease;
        }
        .shop-tab span {
          padding: 2px 7px; border-radius: 100px;
          background: var(--sh-cream);
          font-size: 0.62rem; letter-spacing: 0;
        }
        .shop-tab.is-active {
          background: var(--sh-navy); border-color: var(--sh-navy); color: #fff;
        }
        .shop-tab.is-active span { background: var(--sh-yellow); color: var(--sh-navy); }

        .shop-controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; flex: 1; justify-content: flex-end; }
        .shop-search {
          position: relative; flex: 1; min-width: 200px; max-width: 300px;
        }
        .shop-search-icon {
          position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
          color: var(--c-slate, #706b68); pointer-events: none;
        }
        .shop-search input {
          width: 100%; height: 40px;
          padding: 0 34px 0 38px;
          border-radius: 100px;
          border: 1.5px solid var(--border, #f2df9a);
          background: #fff; color: var(--sh-navy);
          font-size: 0.84rem; outline: none;
          transition: border-color 0.2s ease;
        }
        .shop-search input:focus { border-color: var(--sh-orange); }
        .shop-search-clear {
          position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
          background: none; border: none; color: var(--c-slate, #706b68);
          display: flex; cursor: pointer; padding: 2px;
        }

        .shop-sort {
          display: inline-flex; align-items: center; gap: 6px;
          height: 40px; padding: 0 14px;
          border-radius: 100px;
          border: 1.5px solid var(--border, #f2df9a);
          background: #fff; color: var(--sh-navy);
        }
        .shop-sort select {
          border: none; background: transparent; color: var(--sh-navy);
          font-size: 0.78rem; font-weight: 700; outline: none; cursor: pointer;
        }

        /* Body */
        .shop-body { padding-top: 32px; }
        .shop-results-bar {
          display: flex; align-items: center; justify-content: space-between;
          gap: 12px; margin-bottom: 24px;
          font-size: 0.82rem; color: var(--c-slate, #706b68);
        }
        .shop-results-bar strong { color: var(--sh-navy); }
        .shop-reset {
          background: none; border: none; padding: 0;
          color: var(--sh-orange); font-size: 0.72rem; font-weight: 800;
          letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer;
          text-decoration: underline;
        }

        .shop-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        /* Empty */
        .shop-empty {
          text-align: center;
          padding: 72px 24px;
          border-radius: 28px;
          background: #fff;
          border: 1px solid var(--border, #f2df9a);
        }
        .shop-empty-icon {
          width: 68px; height: 68px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--sh-cream); color: var(--sh-orange);
          margin-bottom: 16px;
        }
        .shop-empty h3 {
          font-family: var(--sh-display);
          font-size: 1.35rem; text-transform: uppercase; color: var(--sh-navy); margin-bottom: 8px;
        }
        .shop-empty p { font-size: 0.9rem; color: var(--c-slate, #706b68); margin-bottom: 22px; }
        .shop-empty-btn {
          padding: 12px 24px; border-radius: 100px; border: none;
          background: var(--sh-navy); color: #fff;
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          cursor: pointer;
        }

        @media (max-width: 1120px) { .shop-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 820px) {
          .shop-hero { padding: 44px 0 36px; }
          .shop-hero-thumb { width: 132px; height: 162px; }
          .shop-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
          .shop-controls { width: 100%; justify-content: stretch; }
          .shop-search { max-width: none; }
        }
        @media (max-width: 540px) {
          .shop-container { padding: 0 14px; }
          .shop-hero-thumb { display: none; }
          .shop-hero-stats { gap: 8px; }
          .shop-stat { min-width: 92px; padding: 12px 14px; }
          .shop-grid { gap: 10px; }
          .shop-toolbar-wrap { padding: 12px 0; }
        }
      `}</style>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<main style={{ minHeight: '100vh', background: 'var(--warm-cream, #fff8e5)' }} />}>
      <ProductsContent />
    </Suspense>
  );
}
