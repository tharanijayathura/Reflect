'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';

const FREE_SHIPPING_MIN = 3000;

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  const shipping = cartTotal >= FREE_SHIPPING_MIN ? 0 : 350;
  const total = cartTotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_MIN - cartTotal);
  const progress = Math.min(100, Math.round((cartTotal / FREE_SHIPPING_MIN) * 100));

  if (items.length === 0) {
    return (
      <main className="cart-empty-page">
        <div className="cart-empty-card">
          <span className="cart-empty-icon">
            <ShoppingBagOutlinedIcon style={{ fontSize: '2.6rem' }} />
          </span>
          <span className="cart-empty-kicker">Your Shopping Bag</span>
          <h1>Your bag is empty</h1>
          <p>Explore our cotton essentials for men, women, and unisex fits — delivered island-wide with Cash on Delivery.</p>
          <div className="cart-empty-actions">
            <Link href="/products" className="cart-empty-primary">
              Shop All T-Shirts <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
            </Link>
            <div className="cart-empty-links">
              <Link href="/products?category=men">Men</Link>
              <Link href="/products?category=women">Women</Link>
              <Link href="/products?category=unisex">Unisex</Link>
            </div>
          </div>
        </div>

        <style>{`
          .cart-empty-page {
            min-height: 82vh;
            display: flex; align-items: center; justify-content: center;
            padding: 48px 18px;
            background: var(--warm-cream, #fff8e5);
            font-family: "Helvetica Neue", Arial, sans-serif;
          }
          .cart-empty-card {
            max-width: 480px; width: 100%; text-align: center;
            padding: 52px 32px; border-radius: 32px;
            background: #fff;
            border: 1px solid var(--border, #f2df9a);
            box-shadow: 0 20px 50px rgba(52, 38, 9, 0.08);
          }
          .cart-empty-icon {
            width: 82px; height: 82px; border-radius: 50%;
            display: inline-flex; align-items: center; justify-content: center;
            background: var(--hero-yellow, #ffd84d);
            color: var(--c-navy, #171526);
            margin-bottom: 20px;
          }
          .cart-empty-kicker {
            display: block;
            font-size: 0.62rem; font-weight: 800; letter-spacing: 0.2em;
            text-transform: uppercase; color: var(--accent, #e45b2a); margin-bottom: 8px;
          }
          .cart-empty-card h1 {
            font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif;
            font-size: 1.9rem; font-weight: 900; letter-spacing: -0.05em;
            text-transform: uppercase; color: var(--c-navy, #171526); margin-bottom: 12px;
          }
          .cart-empty-card p {
            font-size: 0.92rem; line-height: 1.65; color: var(--c-slate, #706b68); margin-bottom: 28px;
          }
          .cart-empty-primary {
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            width: 100%; padding: 15px 24px; border-radius: 100px;
            background: var(--c-navy, #171526); color: #fff;
            font-size: 0.7rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
            text-decoration: none; transition: background 0.25s ease;
          }
          .cart-empty-primary:hover { background: var(--accent, #e45b2a); }
          .cart-empty-links {
            display: flex; justify-content: center; gap: 10px; margin-top: 16px;
          }
          .cart-empty-links a {
            padding: 8px 16px; border-radius: 100px;
            background: var(--warm-cream, #fff8e5);
            border: 1px solid var(--border, #f2df9a);
            color: var(--c-navy, #171526);
            font-size: 0.64rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
            text-decoration: none;
          }
          .cart-empty-links a:hover { background: var(--hero-yellow, #ffd84d); }
        `}</style>
      </main>
    );
  }

  return (
    <main className="cart">
      {/* Header */}
      <section className="cart-hero">
        <div className="cart-container cart-hero-inner">
          <div>
            <span className="cart-kicker">
              <span className="cart-dot" />
              Shopping Bag
            </span>
            <h1 className="cart-title">
              Your <span>Cart</span> ({cartCount})
            </h1>
          </div>

          {/* Free Shipping Progress */}
          <div className="cart-ship-box">
            <div className="cart-ship-text">
              <LocalShippingOutlinedIcon style={{ fontSize: '1.1rem' }} />
              {remaining === 0 ? (
                <span>You&apos;ve unlocked <strong>Free Islandwide Delivery!</strong></span>
              ) : (
                <span>Add <strong>Rs. {remaining.toLocaleString()}</strong> more for free delivery</span>
              )}
            </div>
            <div className="cart-ship-bar">
              <div className={`cart-ship-fill ${remaining === 0 ? 'is-done' : ''}`} style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="cart-container cart-body">
        <div className="cart-layout">
          {/* Items Column */}
          <div className="cart-items">
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="cart-item">
                <Link href={`/products/${item.slug}`} className="cart-item-img">
                  <Image src={item.image} alt={item.name} fill sizes="120px" style={{ objectFit: 'cover' }} />
                </Link>

                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <div>
                      <Link href={`/products/${item.slug}`} className="cart-item-name">
                        {item.name}
                      </Link>
                      <div className="cart-item-tags">
                        <span className="cart-tag-size">Size {item.size}</span>
                        <span className="cart-tag-color">{item.color}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(item.productId, item.size, item.color)}
                      aria-label={`Remove ${item.name}`}
                      title="Remove item"
                    >
                      <DeleteOutlineRoundedIcon style={{ fontSize: '1.15rem' }} />
                    </button>
                  </div>

                  <div className="cart-item-bottom">
                    <div className="cart-qty">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <strong className="cart-item-price">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </strong>
                  </div>
                </div>
              </div>
            ))}

            <Link href="/products" className="cart-continue">
              <ArrowBackRoundedIcon style={{ fontSize: '1rem' }} /> Continue Shopping
            </Link>
          </div>

          {/* Dark Navy Order Summary */}
          <aside className="cart-summary">
            <h2 className="cart-sum-title">Order Summary</h2>

            <div className="cart-sum-items">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="cart-sum-row">
                  <span>{item.name} ×{item.quantity}</span>
                  <b>Rs. {(item.price * item.quantity).toLocaleString()}</b>
                </div>
              ))}
            </div>

            <div className="cart-sum-calc">
              <div className="cart-sum-row">
                <span>Subtotal</span>
                <b>Rs. {cartTotal.toLocaleString()}</b>
              </div>
              <div className="cart-sum-row">
                <span>Shipping</span>
                <b className={shipping === 0 ? 'is-free' : ''}>
                  {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                </b>
              </div>
            </div>

            <div className="cart-sum-total">
              <span>Total</span>
              <strong>Rs. {total.toLocaleString()}</strong>
            </div>

            <div className="cart-cod-pill">
              <PaymentsOutlinedIcon style={{ fontSize: '1.05rem' }} />
              <span>Cash on Delivery available</span>
            </div>

            <Link href="/checkout" className="cart-checkout">
              Proceed to Checkout <ArrowForwardRoundedIcon style={{ fontSize: '1.05rem' }} />
            </Link>
          </aside>
        </div>
      </div>

      <style>{`
        .cart {
          --ct-navy: var(--c-navy, #171526);
          --ct-orange: var(--accent, #e45b2a);
          --ct-yellow: var(--hero-yellow, #ffd84d);
          --ct-cream: var(--warm-cream, #fff8e5);
          --ct-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --ct-sans: "Helvetica Neue", Arial, sans-serif;
          min-height: 100vh;
          background: var(--ct-cream);
          font-family: var(--ct-sans);
          padding-bottom: 96px;
        }
        .cart-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

        .cart-hero {
          background: linear-gradient(135deg, #fff4cf 0%, #fffdf7 100%);
          border-bottom: 1px solid var(--border, #f2df9a);
          padding: 52px 0 40px;
        }
        .cart-hero-inner {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
        }
        .cart-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 5px 13px; border-radius: 100px;
          background: #fff; border: 1px solid var(--border, #f2df9a);
          color: var(--ct-navy);
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 12px;
        }
        .cart-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ct-orange); }
        .cart-title {
          font-family: var(--ct-display);
          font-size: clamp(2rem, 4.4vw, 3.4rem);
          font-weight: 900; letter-spacing: -0.06em; line-height: 0.96;
          text-transform: uppercase; color: var(--ct-navy);
        }
        .cart-title span { color: var(--ct-orange); }

        .cart-ship-box {
          min-width: 280px; max-width: 380px; flex: 1;
          padding: 16px 20px; border-radius: 20px;
          background: #fff; border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 8px 24px rgba(52, 38, 9, 0.05);
        }
        .cart-ship-text {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.8rem; color: var(--c-slate, #706b68); margin-bottom: 10px;
        }
        .cart-ship-text svg { color: var(--ct-orange); }
        .cart-ship-text strong { color: var(--ct-navy); }
        .cart-ship-bar {
          height: 7px; border-radius: 100px;
          background: var(--ct-cream); overflow: hidden;
        }
        .cart-ship-fill {
          height: 100%; border-radius: 100px;
          background: linear-gradient(90deg, var(--ct-yellow), var(--ct-orange));
          transition: width 0.4s ease;
        }
        .cart-ship-fill.is-done { background: #10b981; }

        /* Body */
        .cart-body { padding-top: 36px; }
        .cart-layout {
          display: grid; grid-template-columns: 1.35fr 0.75fr; gap: 32px; align-items: start;
        }
        .cart-items { display: flex; flex-direction: column; gap: 16px; }
        .cart-item {
          display: flex; gap: 20px; padding: 18px;
          border-radius: 24px; background: #fff;
          border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 8px 24px rgba(52, 38, 9, 0.05);
        }
        .cart-item-img {
          position: relative; width: 108px; height: 130px;
          border-radius: 16px; overflow: hidden;
          background: var(--ct-cream); flex-shrink: 0;
        }
        .cart-item-info { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
        .cart-item-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .cart-item-name {
          display: block; text-decoration: none;
          font-family: var(--ct-display);
          font-size: 1.05rem; font-weight: 900; letter-spacing: -0.03em;
          text-transform: uppercase; color: var(--ct-navy); margin-bottom: 8px;
        }
        .cart-item-name:hover { color: var(--ct-orange); }
        .cart-item-tags { display: flex; gap: 8px; flex-wrap: wrap; }
        .cart-tag-size {
          padding: 4px 10px; border-radius: 100px;
          background: var(--ct-navy); color: var(--ct-yellow);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
        }
        .cart-tag-color {
          padding: 4px 10px; border-radius: 100px;
          background: var(--ct-cream); border: 1px solid var(--border, #f2df9a);
          color: var(--ct-navy);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;
        }
        .cart-remove {
          width: 36px; height: 36px; border-radius: 10px;
          border: 1px solid var(--border, #f2df9a);
          background: var(--ct-cream); color: var(--c-slate, #706b68);
          display: inline-flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all 0.2s ease; flex-shrink: 0;
        }
        .cart-remove:hover { background: #fee2e2; border-color: #fecaca; color: #ef4444; }

        .cart-item-bottom {
          display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
        }
        .cart-qty {
          display: inline-flex; align-items: center;
          border-radius: 12px; overflow: hidden;
          border: 1.5px solid var(--border, #f2df9a);
          background: var(--ct-cream);
        }
        .cart-qty button {
          width: 34px; height: 34px; border: none; background: transparent;
          color: var(--ct-navy); font-size: 1.05rem; font-weight: 700; cursor: pointer;
        }
        .cart-qty span {
          min-width: 34px; text-align: center;
          font-family: var(--ct-display); font-size: 0.85rem; color: var(--ct-navy);
        }
        .cart-item-price {
          font-family: var(--ct-display);
          font-size: 1.15rem; font-weight: 900; color: var(--ct-orange);
        }

        .cart-continue {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 10px 0; width: fit-content;
          font-size: 0.7rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--ct-navy); text-decoration: none;
        }
        .cart-continue:hover { color: var(--ct-orange); }

        /* Dark Summary */
        .cart-summary {
          position: sticky; top: 96px;
          padding: 30px; border-radius: 28px;
          background: var(--ct-navy); color: #fff;
          box-shadow: 0 22px 54px rgba(23, 21, 38, 0.2);
        }
        .cart-sum-title {
          font-family: var(--ct-display);
          font-size: 1.25rem; font-weight: 900; letter-spacing: -0.04em;
          text-transform: uppercase; color: var(--ct-yellow);
          margin-bottom: 22px;
        }
        .cart-sum-items, .cart-sum-calc {
          display: flex; flex-direction: column; gap: 11px;
          padding-bottom: 18px; margin-bottom: 18px;
          border-bottom: 1px solid rgba(255, 253, 247, 0.12);
        }
        .cart-sum-row {
          display: flex; justify-content: space-between; gap: 12px;
          font-size: 0.86rem; color: rgba(255, 253, 247, 0.72);
        }
        .cart-sum-row b { color: #fff; font-weight: 700; flex-shrink: 0; }
        .cart-sum-row b.is-free { color: #34d399; }

        .cart-sum-total {
          display: flex; justify-content: space-between; align-items: baseline;
          margin-bottom: 20px;
        }
        .cart-sum-total span {
          font-size: 0.74rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: rgba(255, 253, 247, 0.7);
        }
        .cart-sum-total strong {
          font-family: var(--ct-display);
          font-size: 1.65rem; font-weight: 900; color: var(--ct-yellow);
        }

        .cart-cod-pill {
          display: flex; align-items: center; gap: 8px;
          padding: 11px 14px; border-radius: 14px;
          background: rgba(255, 216, 77, 0.1);
          border: 1px solid rgba(255, 216, 77, 0.25);
          color: var(--ct-yellow);
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;
          margin-bottom: 16px;
        }

        .cart-checkout {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          width: 100%; padding: 16px; border-radius: 16px;
          background: var(--ct-yellow); color: var(--ct-navy);
          font-size: 0.74rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 12px 26px rgba(255, 216, 77, 0.28);
          transition: background 0.25s ease, color 0.25s ease, transform 0.2s ease;
        }
        .cart-checkout:hover { background: var(--ct-orange); color: #fff; transform: translateY(-2px); }

        @media (max-width: 920px) {
          .cart-layout { grid-template-columns: 1fr; }
          .cart-summary { position: static; }
        }
        @media (max-width: 540px) {
          .cart-container { padding: 0 14px; }
          .cart-hero { padding: 36px 0 28px; }
          .cart-item { padding: 12px; gap: 14px; border-radius: 18px; }
          .cart-item-img { width: 86px; height: 108px; border-radius: 12px; }
          .cart-item-name { font-size: 0.9rem; }
          .cart-item-price { font-size: 1rem; }
          .cart-summary { padding: 22px 18px; border-radius: 22px; }
        }
      `}</style>
    </main>
  );
}
