'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { useWishlist } from '@/lib/wishlist-context';
import type { Product } from '@/lib/data';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AssignmentReturnOutlinedIcon from '@mui/icons-material/AssignmentReturnOutlined';

const COLOR_MAP: Record<string, string> = {
  Black: '#171526', White: '#f8f8f8', Grey: '#9ca3af', Gray: '#9ca3af', Olive: '#6b7c45',
  Navy: '#1e3a5f', Cream: '#f5f0e0', Rose: '#d98a9a', Blush: '#f2c6c2', Sand: '#c8a87a',
  Charcoal: '#374151', Milk: '#faf9f6', Stone: '#a8a29e', 'Light Blue': '#bfdbfe',
  Burgundy: '#7f1d1d', 'Sky Blue': '#7dd3fc', Sky: '#7dd3fc', Ecru: '#f0e9d2',
  Tan: '#d4a96a', Slate: '#64748b', Lavender: '#c4b5fd', Terracotta: '#c2693c',
  Sage: '#7c9b74', 'Powder Pink': '#fce7f3', Mint: '#a7f3d0', 'Baby Blue': '#bfdbfe',
  Beige: '#d4c5b0', 'Forest Green': '#14532d', Peach: '#fed7aa',
  'Vintage Black': '#111', 'Washed Navy': '#1e3a5f', 'Faded Green': '#4a6741',
};

export default function ProductDetails({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(product.id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'description' | 'fabric' | 'shipping'>('description');

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  const commitItem = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      quantity,
      slug: product.slug,
    });
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size to continue');
      return;
    }
    setError('');
    setAdding(true);
    commitItem();
    setTimeout(() => {
      setAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 2600);
    }, 350);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setError('Please select a size to buy now');
      return;
    }
    setError('');
    commitItem();
    router.push('/checkout');
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const tabContent = {
    description: product.description,
    fabric: `Fabric: ${product.fabric}\nFit: ${product.fit}\nSKU: ${product.sku}`,
    shipping: 'Free delivery on orders over Rs. 3,000. Standard delivery takes 2–4 business days island-wide. Cash on delivery available with 7-day easy returns.',
  };

  return (
    <section className="pd">
      <div className="pd-container">
        {/* Breadcrumb */}
        <nav className="pd-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category}`}>{product.category}</Link>
          <span>/</span>
          <strong>{product.name}</strong>
        </nav>

        <div className="pd-grid">
          {/* Gallery */}
          <div className="pd-gallery">
            {images.length > 1 && (
              <div className="pd-thumbs">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`pd-thumb ${activeImage === i ? 'is-active' : ''}`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image src={img} alt={`${product.name} view ${i + 1}`} fill sizes="80px" style={{ objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}

            <div className="pd-stage">
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                style={{ objectFit: 'cover' }}
                priority
              />
              <div className="pd-stage-badges">
                {product.badge && <span className="pd-badge">{product.badge}</span>}
                {discount && <span className="pd-off">-{discount}% OFF</span>}
              </div>
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="pd-panel">
            <div className="pd-panel-top">
              <span className="pd-cat-pill">{product.category} · {product.fit}</span>
              <button
                type="button"
                className={`pd-wish-btn ${saved ? 'is-saved' : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                {saved ? <FavoriteRoundedIcon style={{ fontSize: '1.05rem' }} /> : <FavoriteBorderRoundedIcon style={{ fontSize: '1.05rem' }} />}
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <h1 className="pd-title">{product.name}</h1>

            <div className="pd-rating">
              <div className="pd-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star}>
                    {star <= Math.round(product.rating) ? (
                      <StarRoundedIcon style={{ fontSize: '1.15rem' }} />
                    ) : (
                      <StarBorderRoundedIcon style={{ fontSize: '1.15rem', opacity: 0.35 }} />
                    )}
                  </span>
                ))}
              </div>
              <span className="pd-rating-text">
                <strong>{product.rating}</strong> ({product.reviews} reviews)
              </span>
            </div>

            <div className="pd-price-box">
              <strong className="pd-price">Rs. {product.price.toLocaleString()}</strong>
              {product.oldPrice && <s className="pd-old">Rs. {product.oldPrice.toLocaleString()}</s>}
              {discount && <span className="pd-save">Save {discount}%</span>}
            </div>

            {/* Size */}
            <div className="pd-block">
              <div className="pd-block-head">
                <span>Size {selectedSize ? `— ${selectedSize}` : ''}</span>
                <small>SKU: {product.sku}</small>
              </div>
              <div className="pd-sizes">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size === selectedSize ? '' : size);
                      setError('');
                    }}
                    className={`pd-size ${selectedSize === size ? 'is-selected' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {error && <p className="pd-error">{error}</p>}
            </div>

            {/* Color */}
            <div className="pd-block">
              <div className="pd-block-head">
                <span>Color — <b>{selectedColor}</b></span>
              </div>
              <div className="pd-colors">
                {product.colors.map((color) => {
                  const hex = COLOR_MAP[color] || '#888';
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      title={color}
                      aria-label={`Select color ${color}`}
                      className={`pd-color ${selectedColor === color ? 'is-selected' : ''}`}
                      style={{ background: hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Quantity + CTAs */}
            <div className="pd-buy-row">
              <div className="pd-qty" aria-label="Quantity">
                <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity((q) => q + 1)}>+</button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`pd-add ${added ? 'is-added' : ''}`}
              >
                {adding ? (
                  'Adding...'
                ) : added ? (
                  <>
                    <CheckRoundedIcon style={{ fontSize: '1.05rem' }} /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBagOutlinedIcon style={{ fontSize: '1.05rem' }} /> Add to Cart
                  </>
                )}
              </button>
            </div>

            <button type="button" onClick={handleBuyNow} className="pd-buy-now">
              <BoltRoundedIcon style={{ fontSize: '1.1rem' }} /> Buy Now — Cash on Delivery
            </button>

            {/* Trust pills */}
            <div className="pd-trust">
              <div>
                <PaymentsOutlinedIcon style={{ fontSize: '1.1rem' }} />
                <span>Cash on Delivery</span>
              </div>
              <div>
                <LocalShippingOutlinedIcon style={{ fontSize: '1.1rem' }} />
                <span>Free over Rs. 3,000</span>
              </div>
              <div>
                <AssignmentReturnOutlinedIcon style={{ fontSize: '1.1rem' }} />
                <span>7-Day Returns</span>
              </div>
            </div>

            {/* Segmented Tabs */}
            <div className="pd-tabs">
              <div className="pd-tab-list" role="tablist">
                {(['description', 'fabric', 'shipping'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pd-tab ${activeTab === tab ? 'is-active' : ''}`}
                  >
                    {tab === 'fabric' ? 'Fabric & Fit' : tab}
                  </button>
                ))}
              </div>
              <p className="pd-tab-body">{tabContent[activeTab]}</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pd {
          --pd-navy: var(--c-navy, #171526);
          --pd-orange: var(--accent, #e45b2a);
          --pd-yellow: var(--hero-yellow, #ffd84d);
          --pd-cream: var(--warm-cream, #fff8e5);
          --pd-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --pd-sans: "Helvetica Neue", Arial, sans-serif;
          padding: 28px 0 80px;
          background: var(--pd-cream);
          font-family: var(--pd-sans);
        }
        .pd-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

        .pd-crumb {
          display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
          margin-bottom: 24px;
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .pd-crumb a { color: var(--c-slate, #706b68); text-decoration: none; }
        .pd-crumb a:hover { color: var(--pd-orange); }
        .pd-crumb strong { color: var(--pd-navy); }

        .pd-grid {
          display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 48px; align-items: start;
        }

        /* Gallery */
        .pd-gallery { display: flex; gap: 14px; position: sticky; top: 96px; }
        .pd-thumbs { display: flex; flex-direction: column; gap: 10px; }
        .pd-thumb {
          position: relative; width: 74px; height: 88px;
          border-radius: 14px; overflow: hidden;
          border: 2px solid transparent; padding: 0;
          background: #fff; cursor: pointer; flex-shrink: 0;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .pd-thumb.is-active { border-color: var(--pd-orange); transform: scale(1.03); }

        .pd-stage {
          flex: 1; position: relative; aspect-ratio: 4 / 5;
          border-radius: 28px; overflow: hidden;
          background: #fff;
          border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 20px 50px rgba(23, 21, 38, 0.1);
        }
        .pd-stage-badges {
          position: absolute; top: 16px; left: 16px; right: 16px;
          display: flex; justify-content: space-between; align-items: center; gap: 8px;
        }
        .pd-badge {
          padding: 6px 13px; border-radius: 100px;
          background: var(--pd-navy); color: var(--pd-yellow);
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
        }
        .pd-off {
          margin-left: auto;
          padding: 6px 12px; border-radius: 100px;
          background: var(--pd-orange); color: #fff;
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.1em;
        }

        /* Panel */
        .pd-panel {
          background: #fff;
          border: 1px solid var(--border, #f2df9a);
          border-radius: 30px;
          padding: 36px;
          box-shadow: 0 14px 40px rgba(52, 38, 9, 0.06);
        }
        .pd-panel-top {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          margin-bottom: 14px;
        }
        .pd-cat-pill {
          display: inline-block;
          padding: 5px 12px; border-radius: 100px;
          background: var(--pd-cream);
          border: 1px solid var(--border, #f2df9a);
          color: var(--pd-orange);
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase;
        }
        .pd-wish-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 100px;
          border: 1px solid var(--border, #f2df9a);
          background: var(--pd-cream); color: var(--pd-navy);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s ease;
        }
        .pd-wish-btn:hover { border-color: var(--pd-orange); color: var(--pd-orange); }
        .pd-wish-btn.is-saved { background: var(--pd-orange); border-color: var(--pd-orange); color: #fff; }
        .pd-title {
          font-family: var(--pd-display);
          font-size: clamp(1.7rem, 3vw, 2.5rem);
          font-weight: 900; letter-spacing: -0.055em; line-height: 1;
          text-transform: uppercase; color: var(--pd-navy);
          margin-bottom: 14px;
        }
        .pd-rating { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
        .pd-stars { display: flex; color: #f5a623; }
        .pd-rating-text { font-size: 0.84rem; color: var(--c-slate, #706b68); }
        .pd-rating-text strong { color: var(--pd-navy); }

        .pd-price-box {
          display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap;
          padding-bottom: 22px; margin-bottom: 22px;
          border-bottom: 1px solid var(--border, #f2df9a);
        }
        .pd-price {
          font-family: var(--pd-display);
          font-size: 2rem; font-weight: 900; letter-spacing: -0.04em; color: var(--pd-orange);
        }
        .pd-old { font-size: 1.05rem; color: var(--c-slate, #706b68); }
        .pd-save {
          padding: 4px 11px; border-radius: 100px;
          background: var(--pd-yellow); color: var(--pd-navy);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
        }

        .pd-block { margin-bottom: 22px; }
        .pd-block-head {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 10px;
          font-size: 0.66rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .pd-block-head b { color: var(--pd-navy); }
        .pd-block-head small { font-size: 0.62rem; opacity: 0.75; }

        .pd-sizes { display: flex; gap: 8px; flex-wrap: wrap; }
        .pd-size {
          min-width: 52px; height: 46px; padding: 0 14px;
          border-radius: 12px;
          border: 1.5px solid var(--border, #f2df9a);
          background: var(--pd-cream);
          color: var(--pd-navy);
          font-family: var(--pd-display);
          font-size: 0.85rem; font-weight: 900;
          cursor: pointer; transition: all 0.18s ease;
        }
        .pd-size:hover { border-color: var(--pd-navy); }
        .pd-size.is-selected { background: var(--pd-navy); border-color: var(--pd-navy); color: var(--pd-yellow); }
        .pd-error { margin-top: 8px; font-size: 0.78rem; font-weight: 700; color: #ef4444; }

        .pd-colors { display: flex; gap: 10px; flex-wrap: wrap; }
        .pd-color {
          width: 36px; height: 36px; border-radius: 50%;
          border: 2px solid rgba(23, 21, 38, 0.18);
          cursor: pointer; transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .pd-color.is-selected {
          border: 3px solid #fff;
          box-shadow: 0 0 0 2.5px var(--pd-orange);
          transform: scale(1.08);
        }

        .pd-buy-row { display: flex; gap: 10px; margin-bottom: 10px; }
        .pd-qty {
          display: inline-flex; align-items: center;
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid var(--border, #f2df9a);
          background: var(--pd-cream);
        }
        .pd-qty button {
          width: 42px; height: 50px; border: none; background: transparent;
          color: var(--pd-navy); font-size: 1.15rem; font-weight: 700; cursor: pointer;
        }
        .pd-qty span {
          min-width: 38px; text-align: center;
          font-family: var(--pd-display); font-size: 0.95rem; color: var(--pd-navy);
        }

        .pd-add {
          flex: 1; height: 52px; border-radius: 14px; border: none;
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          background: var(--pd-navy); color: #fff;
          font-family: var(--pd-sans);
          font-size: 0.72rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          cursor: pointer; transition: background 0.25s ease, transform 0.2s ease;
        }
        .pd-add:hover { background: var(--pd-orange); transform: translateY(-1px); }
        .pd-add.is-added { background: #10b981; }

        .pd-buy-now {
          width: 100%; height: 52px; border-radius: 14px; border: none;
          display: inline-flex; align-items: center; justify-content: center; gap: 7px;
          background: var(--pd-yellow); color: var(--pd-navy);
          font-family: var(--pd-sans);
          font-size: 0.72rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          cursor: pointer; margin-bottom: 22px;
          box-shadow: 0 10px 24px rgba(255, 216, 77, 0.35);
          transition: background 0.25s ease, color 0.25s ease, transform 0.2s ease;
        }
        .pd-buy-now:hover { background: var(--pd-orange); color: #fff; transform: translateY(-1px); }

        .pd-trust {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
          margin-bottom: 24px;
        }
        .pd-trust div {
          display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px;
          padding: 12px 8px; border-radius: 14px;
          background: var(--pd-cream);
          border: 1px solid var(--border, #f2df9a);
          color: var(--pd-navy);
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase;
        }
        .pd-trust svg { color: var(--pd-orange); }

        .pd-tab-list {
          display: flex; gap: 6px;
          padding: 5px; border-radius: 14px;
          background: var(--pd-cream); margin-bottom: 16px;
        }
        .pd-tab {
          flex: 1; padding: 9px 10px; border-radius: 10px; border: none;
          background: transparent; color: var(--c-slate, #706b68);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s ease;
        }
        .pd-tab.is-active { background: var(--pd-navy); color: var(--pd-yellow); }
        .pd-tab-body {
          font-size: 0.9rem; line-height: 1.75; color: var(--c-slate, #706b68); white-space: pre-line;
        }

        @media (max-width: 960px) {
          .pd-grid { grid-template-columns: 1fr; gap: 28px; }
          .pd-gallery { position: static; flex-direction: column-reverse; }
          .pd-thumbs { flex-direction: row; overflow-x: auto; scrollbar-width: none; }
          .pd-thumbs::-webkit-scrollbar { display: none; }
          .pd-thumb { width: 66px; height: 76px; }
        }
        @media (max-width: 540px) {
          .pd { padding: 18px 0 60px; }
          .pd-container { padding: 0 14px; }
          .pd-panel { padding: 22px 18px; border-radius: 22px; }
          .pd-stage { border-radius: 20px; }
          .pd-price { font-size: 1.65rem; }
          .pd-trust { grid-template-columns: 1fr; }
          .pd-trust div { flex-direction: row; justify-content: flex-start; padding: 10px 14px; }
        }
      `}</style>
    </section>
  );
}
