'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { useWishlist } from '@/lib/wishlist-context';
import type { Product } from '@/lib/data';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';

const SWATCH_MAP: Record<string, string> = {
  black: '#171526', white: '#ffffff', olive: '#6b7a3a', stone: '#c9bfae', navy: '#1f2a52',
  charcoal: '#3b3a40', grey: '#9a9aa0', gray: '#9a9aa0', beige: '#e8d9bf', cream: '#fff3d6',
  sand: '#d8c3a0', pink: '#f4b6c2', blush: '#f2c6c2', rose: '#d98a9a', lavender: '#c9b8f0',
  blue: '#4a78c2', 'light blue': '#9cc8ec', 'sky blue': '#9cc8ec', sky: '#7dd3fc',
  green: '#3f8f5b', sage: '#a8b89a', red: '#d23a2c', maroon: '#7a1f2b', burgundy: '#6e2234',
  brown: '#7a5233', mustard: '#e0a526', yellow: '#ffd84d', orange: '#e45b2a', lilac: '#c8a2d8',
  milk: '#faf9f6', ecru: '#f0e9d2', tan: '#d4a96a', slate: '#64748b', terracotta: '#c2693c',
  'powder pink': '#fce7f3', mint: '#a7f3d0', 'baby blue': '#bfdbfe', 'forest green': '#14532d',
  peach: '#fed7aa', 'vintage black': '#1c1b22', 'washed navy': '#283d5e', 'faded green': '#4a6741',
};

const getSwatch = (c: string) => SWATCH_MAP[c.toLowerCase()] ?? '#c9bfae';

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(product.id);
  const [selectedSize, setSelectedSize] = useState('');
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!selectedSize) {
      router.push(`/products/${product.slug}`);
      return;
    }
    setAdding(true);
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: selectedSize,
      color: product.colors[0],
      quantity: 1,
      slug: product.slug,
    });
    setTimeout(() => {
      setAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    }, 280);
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;
  const altImage = product.images?.[1];

  return (
    <article className="pcard">
      {/* Media */}
      <Link href={`/products/${product.slug}`} className="pcard-media">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 25vw"
          className="pcard-img pcard-img--main"
        />
        {altImage && altImage !== product.image && (
          <Image
            src={altImage}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 25vw"
            className="pcard-img pcard-img--alt"
          />
        )}

        <div className="pcard-top">
          {product.badge && <span className="pcard-badge">{product.badge}</span>}
          {discount && <span className="pcard-off">-{discount}%</span>}
        </div>

        <span className="pcard-rating">
          <StarRoundedIcon style={{ fontSize: '0.88rem' }} />
          {product.rating}
        </span>

        <button
          type="button"
          className={`pcard-wish ${saved ? 'is-saved' : ''}`}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
        >
          {saved ? <FavoriteRoundedIcon style={{ fontSize: '1rem' }} /> : <FavoriteBorderRoundedIcon style={{ fontSize: '1rem' }} />}
        </button>
      </Link>

      {/* Body */}
      <div className="pcard-body">
        <div className="pcard-meta">
          <span className="pcard-cat">{product.category}</span>
          <div className="pcard-swatches" aria-label="Colors">
            {product.colors.slice(0, 3).map((c) => (
              <span key={c} title={c} style={{ background: getSwatch(c) }} />
            ))}
          </div>
        </div>

        <Link href={`/products/${product.slug}`} className="pcard-title-link">
          <h3 className="pcard-title">{product.name}</h3>
        </Link>

        <div className="pcard-price">
          <strong>Rs. {product.price.toLocaleString()}</strong>
          {product.oldPrice && <s>Rs. {product.oldPrice.toLocaleString()}</s>}
        </div>

        {/* Quick size pills */}
        <div className="pcard-sizes" aria-label="Quick select size">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size === selectedSize ? '' : size)}
              className={`pcard-size ${selectedSize === size ? 'is-selected' : ''}`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="pcard-actions">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`pcard-add ${added ? 'is-added' : ''}`}
          >
            {adding ? (
              'Adding...'
            ) : added ? (
              <>
                <CheckRoundedIcon style={{ fontSize: '0.95rem' }} /> Added
              </>
            ) : selectedSize ? (
              <>
                <ShoppingBagOutlinedIcon style={{ fontSize: '0.9rem' }} /> Add · {selectedSize}
              </>
            ) : (
              'Select Size'
            )}
          </button>
          <Link href={`/products/${product.slug}`} className="pcard-go" title="View product" aria-label={`View ${product.name}`}>
            <ArrowOutwardRoundedIcon style={{ fontSize: '1rem' }} />
          </Link>
        </div>
      </div>

      <style>{`
        .pcard {
          --pc-navy: var(--c-navy, #171526);
          --pc-orange: var(--accent, #e45b2a);
          --pc-yellow: var(--hero-yellow, #ffd84d);
          --pc-cream: var(--warm-cream, #fff8e5);
          --pc-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --pc-sans: "Helvetica Neue", Arial, sans-serif;
          display: flex;
          flex-direction: column;
          padding: 10px;
          border-radius: 24px;
          background: #fff;
          border: 1px solid rgba(242, 223, 154, 0.8);
          box-shadow: 0 8px 24px rgba(52, 38, 9, 0.05);
          font-family: var(--pc-sans);
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .pcard:hover {
          transform: translateY(-5px);
          border-color: rgba(228, 91, 42, 0.38);
          box-shadow: 0 20px 44px rgba(228, 91, 42, 0.14);
        }

        .pcard-media {
          position: relative;
          display: block;
          aspect-ratio: 4 / 5;
          border-radius: 16px;
          overflow: hidden;
          background: var(--pc-cream);
          flex-shrink: 0;
        }
        .pcard-img {
          object-fit: cover;
          transition: transform 0.75s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.45s ease;
        }
        .pcard-img--alt { opacity: 0; }
        .pcard:hover .pcard-img--main { transform: scale(1.06); }
        .pcard:hover .pcard-img--alt { opacity: 1; transform: scale(1.04); }

        .pcard-top {
          position: absolute; top: 10px; left: 10px; right: 10px; z-index: 2;
          display: flex; justify-content: space-between; align-items: center; gap: 6px;
        }
        .pcard-badge {
          padding: 4px 10px; border-radius: 100px;
          background: var(--pc-navy); color: #fff;
          font-size: 0.56rem; font-weight: 800; letter-spacing: 0.15em; text-transform: uppercase;
        }
        .pcard-off {
          margin-left: auto;
          padding: 4px 9px; border-radius: 100px;
          background: var(--pc-orange); color: #fff;
          font-size: 0.58rem; font-weight: 800; letter-spacing: 0.06em;
        }
        .pcard-rating {
          position: absolute; bottom: 10px; left: 10px; z-index: 2;
          display: inline-flex; align-items: center; gap: 3px;
          padding: 4px 9px; border-radius: 100px;
          background: rgba(255, 253, 247, 0.92);
          backdrop-filter: blur(8px);
          color: var(--pc-navy);
          font-size: 0.68rem; font-weight: 800;
          box-shadow: 0 4px 12px rgba(23, 21, 38, 0.1);
        }
        .pcard-rating svg { color: #f5a623; }
        .pcard-wish {
          position: absolute; bottom: 10px; right: 10px; z-index: 3;
          width: 34px; height: 34px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: rgba(255, 253, 247, 0.92);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(23, 21, 38, 0.1);
          color: var(--pc-navy); cursor: pointer;
          box-shadow: 0 4px 12px rgba(23, 21, 38, 0.12);
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .pcard-wish:hover { transform: scale(1.08); color: var(--pc-orange); }
        .pcard-wish.is-saved { background: var(--pc-orange); border-color: var(--pc-orange); color: #fff; }

        .pcard-body {
          padding: 14px 6px 4px;
          display: flex; flex-direction: column; flex: 1; gap: 8px;
        }
        .pcard-meta {
          display: flex; align-items: center; justify-content: space-between; gap: 8px;
        }
        .pcard-cat {
          font-size: 0.58rem; font-weight: 800; letter-spacing: 0.18em;
          text-transform: uppercase; color: var(--c-slate, #706b68);
        }
        .pcard-swatches { display: flex; }
        .pcard-swatches span {
          width: 13px; height: 13px; border-radius: 50%;
          border: 2px solid #fff;
          box-shadow: 0 0 0 1px rgba(23, 21, 38, 0.16);
          margin-left: -3px;
        }

        .pcard-title-link { text-decoration: none; }
        .pcard-title {
          font-family: var(--pc-display);
          font-size: 0.96rem; font-weight: 900;
          letter-spacing: -0.035em; line-height: 1.18;
          text-transform: uppercase;
          color: var(--pc-navy);
          transition: color 0.2s ease;
        }
        .pcard:hover .pcard-title { color: var(--pc-orange); }

        .pcard-price {
          display: flex; align-items: baseline; gap: 7px; flex-wrap: wrap;
        }
        .pcard-price strong {
          font-family: var(--pc-display);
          font-size: 1rem; font-weight: 900;
          letter-spacing: -0.02em; color: var(--pc-orange);
        }
        .pcard-price s { font-size: 0.74rem; color: var(--c-slate, #706b68); }

        .pcard-sizes {
          display: flex; gap: 5px; flex-wrap: wrap;
          margin-top: auto;
          padding-top: 4px;
        }
        .pcard-size {
          min-width: 30px; height: 28px; padding: 0 7px;
          border-radius: 8px;
          border: 1px solid var(--border, #f2df9a);
          background: var(--pc-cream);
          color: var(--pc-navy);
          font-size: 0.66rem; font-weight: 800;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .pcard-size:hover { border-color: var(--pc-navy); }
        .pcard-size.is-selected {
          background: var(--pc-navy);
          border-color: var(--pc-navy);
          color: var(--pc-yellow);
        }

        .pcard-actions {
          display: flex; gap: 7px; margin-top: 4px;
        }
        .pcard-add {
          flex: 1;
          display: inline-flex; align-items: center; justify-content: center; gap: 6px;
          height: 38px; padding: 0 12px;
          border-radius: 12px; border: none;
          background: var(--pc-navy); color: #fff;
          font-family: var(--pc-sans);
          font-size: 0.64rem; font-weight: 800;
          letter-spacing: 0.14em; text-transform: uppercase;
          cursor: pointer;
          transition: background 0.22s ease, color 0.22s ease;
        }
        .pcard-add:hover { background: var(--pc-orange); }
        .pcard-add.is-added { background: #10b981; color: #fff; }
        .pcard-go {
          width: 38px; height: 38px; border-radius: 12px;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--pc-cream);
          border: 1px solid var(--border, #f2df9a);
          color: var(--pc-navy);
          text-decoration: none;
          flex-shrink: 0;
          transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease;
        }
        .pcard-go:hover { background: var(--pc-yellow); border-color: var(--pc-yellow); }

        @media (max-width: 540px) {
          .pcard { padding: 7px; border-radius: 18px; }
          .pcard:hover { transform: none; }
          .pcard-media { border-radius: 12px; }
          .pcard-badge, .pcard-off { font-size: 0.5rem; padding: 3px 7px; }
          .pcard-rating { font-size: 0.6rem; padding: 3px 7px; }
          .pcard-body { padding: 10px 3px 3px; gap: 6px; }
          .pcard-title { font-size: 0.8rem; }
          .pcard-price strong { font-size: 0.86rem; }
          .pcard-price s { font-size: 0.66rem; }
          .pcard-size { min-width: 26px; height: 24px; font-size: 0.58rem; padding: 0 5px; }
          .pcard-add { height: 34px; font-size: 0.56rem; letter-spacing: 0.1em; padding: 0 8px; }
          .pcard-go { width: 34px; height: 34px; }
        }
      `}</style>
    </article>
  );
}
