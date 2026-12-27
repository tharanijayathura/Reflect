'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect, useReducer } from 'react';
import { useCart } from '@/lib/cart-context';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  postalCode: string;
  notes: string;
};

const DISTRICTS = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara',
  'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa',
  'Ampara', 'Trincomalee', 'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa',
  'Badulla', 'Moneragala', 'Ratnapura', 'Kegalle',
];

const INITIAL_FORM: FormState = {
  firstName: '', lastName: '', email: '', phone: '',
  address: '', city: '', district: '', postalCode: '', notes: '',
};

type FormAction =
  | { type: 'PREFILL'; payload: Partial<FormState> }
  | { type: 'SET_FIELD'; field: keyof FormState; value: string };

function formReducer(state: FormState, action: FormAction): FormState {
  if (action.type === 'PREFILL') return { ...state, ...action.payload };
  return { ...state, [action.field]: action.value };
}

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const [form, dispatchForm] = useReducer(formReducer, INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [orderId] = useState(() => `RF-${Date.now().toString().slice(-6)}`);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('reflect-profile');
      if (!raw) return;
      const saved = JSON.parse(raw);
      dispatchForm({
        type: 'PREFILL',
        payload: {
          firstName: saved.firstName || '',
          lastName: saved.lastName || '',
          email: saved.email || '',
          phone: saved.phone || '',
          address: saved.address || '',
          city: saved.city || '',
          district: saved.district || '',
          postalCode: saved.postalCode || '',
        },
      });
    } catch {
      // ignore storage errors
    }
  }, []);

  const shipping = cartTotal >= 3000 ? 0 : 350;
  const total = cartTotal + shipping;

  const validate = (): boolean => {
    const errs: Partial<FormState> = {};
    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';
    if (!form.email.trim() || !form.email.includes('@')) errs.email = 'Valid email required';
    if (!form.phone.trim() || form.phone.length < 9) errs.phone = 'Valid phone required';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.district.trim()) errs.district = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    dispatchForm({ type: 'SET_FIELD', field, value });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    if (!validate()) return;
    setConfirmedTotal(total);
    setPlacing(true);
    try {
      const existingRaw = localStorage.getItem('reflect-orders');
      const existing = existingRaw && Array.isArray(JSON.parse(existingRaw)) ? JSON.parse(existingRaw) : [];
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('en-LK', { year: 'numeric', month: 'short', day: 'numeric' }),
        total,
        status: 'Confirmed · COD',
        address: `${form.address}, ${form.city}, ${form.district}`,
        items: items.map((i) => ({
          name: i.name,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
          price: i.price,
        })),
      };
      localStorage.setItem('reflect-orders', JSON.stringify([newOrder, ...existing]));
    } catch {
      // ignore storage errors
    }
    setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      clearCart();
    }, 1200);
  };

  // Order placed confirmation screen
  if (placed) {
    return (
      <main className="chk-done-page">
        <div className="chk-done-card">
          <div className="chk-done-icon">
            <CheckRoundedIcon style={{ fontSize: '2.5rem' }} />
          </div>
          <span className="chk-done-id">Order ID · {orderId}</span>
          <h1>Order Confirmed!</h1>
          <p className="chk-done-lead">
            Thank you, <strong>{form.firstName}</strong>. Your Reflect Fashion order is locked in and getting ready to ship.
          </p>

          <div className="chk-done-details">
            <div>
              <LocalShippingOutlinedIcon style={{ fontSize: '1.15rem' }} />
              <span>
                <strong>Delivering to</strong>
                {form.address}, {form.city}, {form.district}
              </span>
            </div>
            <div>
              <PaymentsOutlinedIcon style={{ fontSize: '1.15rem' }} />
              <span>
                <strong>Cash on Delivery</strong>
                Pay Rs. {confirmedTotal.toLocaleString()} when your courier arrives (2–4 business days)
              </span>
            </div>
          </div>

          <Link href="/products" className="chk-done-cta">
            Continue Shopping <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
          </Link>
        </div>

        <style>{`
          .chk-done-page {
            min-height: 85vh;
            display: flex; align-items: center; justify-content: center;
            padding: 48px 18px;
            background: var(--c-navy, #171526);
            font-family: "Helvetica Neue", Arial, sans-serif;
          }
          .chk-done-card {
            max-width: 540px; width: 100%; text-align: center;
            padding: 52px 36px; border-radius: 32px;
            background: rgba(255, 253, 247, 0.05);
            border: 1px solid rgba(255, 216, 77, 0.28);
            color: #fff;
            box-shadow: 0 28px 70px rgba(0, 0, 0, 0.35);
          }
          .chk-done-icon {
            width: 78px; height: 78px; border-radius: 50%;
            display: inline-flex; align-items: center; justify-content: center;
            background: var(--hero-yellow, #ffd84d);
            color: var(--c-navy, #171526);
            margin-bottom: 20px;
          }
          .chk-done-id {
            display: inline-block;
            padding: 6px 16px; border-radius: 100px;
            background: rgba(228, 91, 42, 0.2);
            border: 1px solid rgba(228, 91, 42, 0.45);
            color: var(--hero-yellow, #ffd84d);
            font-size: 0.68rem; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase;
            margin-bottom: 16px;
          }
          .chk-done-card h1 {
            font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif;
            font-size: clamp(1.8rem, 4vw, 2.5rem);
            letter-spacing: -0.05em; text-transform: uppercase; margin-bottom: 12px;
          }
          .chk-done-lead {
            font-size: 0.94rem; line-height: 1.65; color: rgba(255, 253, 247, 0.72); margin-bottom: 28px;
          }
          .chk-done-lead strong { color: #fff; }
          .chk-done-details {
            text-align: left; display: flex; flex-direction: column; gap: 14px;
            padding: 20px; border-radius: 20px;
            background: rgba(255, 253, 247, 0.06);
            border: 1px solid rgba(255, 253, 247, 0.1);
            margin-bottom: 28px;
          }
          .chk-done-details > div { display: flex; gap: 12px; align-items: flex-start; }
          .chk-done-details svg { color: var(--hero-yellow, #ffd84d); margin-top: 2px; flex-shrink: 0; }
          .chk-done-details span {
            display: flex; flex-direction: column; gap: 2px;
            font-size: 0.85rem; color: rgba(255, 253, 247, 0.74); line-height: 1.5;
          }
          .chk-done-details strong {
            font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; color: #fff;
          }
          .chk-done-cta {
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            padding: 15px 28px; border-radius: 100px;
            background: var(--hero-yellow, #ffd84d); color: var(--c-navy, #171526);
            font-size: 0.72rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
            text-decoration: none; transition: background 0.25s ease, color 0.25s ease;
          }
          .chk-done-cta:hover { background: var(--accent, #e45b2a); color: #fff; }
        `}</style>
      </main>
    );
  }

  return (
    <main className="chk">
      {/* Dark Header + Step Indicator */}
      <section className="chk-hero">
        <div className="chk-container chk-hero-inner">
          <div>
            <span className="chk-kicker">
              <LockOutlinedIcon style={{ fontSize: '0.88rem' }} />
              Secure Checkout
            </span>
            <h1 className="chk-title">
              Complete Your <span>Order</span>
            </h1>
          </div>

          <div className="chk-steps" aria-label="Checkout progress">
            <Link href="/cart" className="chk-step is-done"><em>01</em> Bag</Link>
            <span className="chk-step-sep" />
            <span className="chk-step is-active"><em>02</em> Delivery</span>
            <span className="chk-step-sep" />
            <span className="chk-step"><em>03</em> Done</span>
          </div>
        </div>
      </section>

      <div className="chk-container chk-body">
        <div className="chk-layout">
          {/* Left Form */}
          <form ref={formRef} onSubmit={(e) => { e.preventDefault(); handlePlaceOrder(); }} className="chk-form">
            {/* Step 1: Delivery Details */}
            <div className="chk-card">
              <div className="chk-card-head">
                <span className="chk-num">01</span>
                <h2>Delivery Details</h2>
              </div>

              <div className="chk-fields">
                <div className="chk-field">
                  <label>First Name *</label>
                  <input
                    value={form.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    placeholder="Kasun"
                    className={errors.firstName ? 'is-err' : ''}
                  />
                  {errors.firstName && <small>{errors.firstName}</small>}
                </div>

                <div className="chk-field">
                  <label>Last Name *</label>
                  <input
                    value={form.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    placeholder="Perera"
                    className={errors.lastName ? 'is-err' : ''}
                  />
                  {errors.lastName && <small>{errors.lastName}</small>}
                </div>

                <div className="chk-field chk-field--full">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="kasun@example.com"
                    className={errors.email ? 'is-err' : ''}
                  />
                  {errors.email && <small>{errors.email}</small>}
                </div>

                <div className="chk-field chk-field--full">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="077 123 4567"
                    className={errors.phone ? 'is-err' : ''}
                  />
                  {errors.phone && <small>{errors.phone}</small>}
                </div>

                <div className="chk-field chk-field--full">
                  <label>Street Address *</label>
                  <input
                    value={form.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="No. 45, Temple Road, Colombo 7"
                    className={errors.address ? 'is-err' : ''}
                  />
                  {errors.address && <small>{errors.address}</small>}
                </div>

                <div className="chk-field">
                  <label>City *</label>
                  <input
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    placeholder="Colombo"
                    className={errors.city ? 'is-err' : ''}
                  />
                  {errors.city && <small>{errors.city}</small>}
                </div>

                <div className="chk-field">
                  <label>District *</label>
                  <select
                    value={form.district}
                    onChange={(e) => handleChange('district', e.target.value)}
                    className={errors.district ? 'is-err' : ''}
                  >
                    <option value="">Select District</option>
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  {errors.district && <small>{errors.district}</small>}
                </div>

                <div className="chk-field">
                  <label>Postal Code</label>
                  <input
                    value={form.postalCode}
                    onChange={(e) => handleChange('postalCode', e.target.value)}
                    placeholder="00700"
                  />
                </div>

                <div className="chk-field chk-field--full">
                  <label>Order Notes (Optional)</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    placeholder="Any special delivery instructions..."
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="chk-card">
              <div className="chk-card-head">
                <span className="chk-num">02</span>
                <h2>Payment Method</h2>
              </div>

              <div className="chk-cod-box">
                <span className="chk-cod-radio" aria-hidden><span /></span>
                <div>
                  <strong>
                    <PaymentsOutlinedIcon style={{ fontSize: '1.1rem' }} /> Cash on Delivery
                  </strong>
                  <p>Pay when your order arrives. No card or advance payment needed — settle directly with the courier.</p>
                </div>
              </div>
            </div>
          </form>

          {/* Right Dark Summary */}
          <aside className="chk-summary">
            <h2 className="chk-sum-title">Order Summary</h2>

            {items.length > 0 ? (
              <div className="chk-sum-items">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="chk-sum-item">
                    <div className="chk-sum-thumb">
                      <Image src={item.image} alt={item.name} fill sizes="64px" style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="chk-sum-meta">
                      <strong>{item.name}</strong>
                      <span>{item.size} · {item.color} · ×{item.quantity}</span>
                    </div>
                    <b>Rs. {(item.price * item.quantity).toLocaleString()}</b>
                  </div>
                ))}
              </div>
            ) : (
              <div className="chk-sum-empty">
                <p>Your bag is empty.</p>
                <Link href="/products">
                  Browse T-Shirts <ArrowForwardRoundedIcon style={{ fontSize: '0.9rem' }} />
                </Link>
              </div>
            )}

            <div className="chk-sum-calc">
              <div className="chk-sum-row">
                <span>Subtotal</span>
                <b>Rs. {cartTotal.toLocaleString()}</b>
              </div>
              <div className="chk-sum-row">
                <span>Shipping</span>
                <b className={shipping === 0 ? 'is-free' : ''}>{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</b>
              </div>
            </div>

            <div className="chk-sum-total">
              <span>Total (COD)</span>
              <strong>Rs. {total.toLocaleString()}</strong>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={placing || items.length === 0}
              className="chk-place"
            >
              {placing ? (
                'Placing Order...'
              ) : items.length === 0 ? (
                'Add Items to Cart'
              ) : (
                <>
                  <LocalShippingOutlinedIcon style={{ fontSize: '1.1rem' }} /> Place Order (Cash on Delivery)
                </>
              )}
            </button>

            <p className="chk-terms">
              By placing your order, you agree to our <Link href="/terms">Terms &amp; Conditions</Link>.
            </p>
          </aside>
        </div>
      </div>

      <style>{`
        .chk {
          --ck-navy: var(--c-navy, #171526);
          --ck-orange: var(--accent, #e45b2a);
          --ck-yellow: var(--hero-yellow, #ffd84d);
          --ck-cream: var(--warm-cream, #fff8e5);
          --ck-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --ck-sans: "Helvetica Neue", Arial, sans-serif;
          min-height: 100vh;
          background: var(--ck-cream);
          font-family: var(--ck-sans);
          padding-bottom: 96px;
        }
        .chk-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

        .chk-hero {
          background: var(--ck-navy); color: #fff;
          padding: 52px 0 44px;
          border-bottom: 4px solid var(--ck-yellow);
        }
        .chk-hero-inner {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
        }
        .chk-kicker {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 14px; border-radius: 100px;
          background: rgba(255, 216, 77, 0.14);
          border: 1px solid rgba(255, 216, 77, 0.3);
          color: var(--ck-yellow);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase;
          margin-bottom: 14px;
        }
        .chk-title {
          font-family: var(--ck-display);
          font-size: clamp(2rem, 4.4vw, 3.2rem);
          font-weight: 900; letter-spacing: -0.06em; line-height: 0.96;
          text-transform: uppercase; color: #fff;
        }
        .chk-title span { color: var(--ck-yellow); }

        .chk-steps { display: flex; align-items: center; gap: 10px; }
        .chk-step {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 0.66rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: rgba(255, 253, 247, 0.45); text-decoration: none;
        }
        .chk-step em { font-style: normal; font-family: var(--ck-display); }
        .chk-step.is-done { color: rgba(255, 253, 247, 0.8); }
        .chk-step.is-active {
          padding: 7px 14px; border-radius: 100px;
          background: var(--ck-yellow); color: var(--ck-navy);
        }
        .chk-step-sep { width: 20px; height: 1px; background: rgba(255, 253, 247, 0.25); }

        /* Body */
        .chk-body { padding-top: 36px; }
        .chk-layout {
          display: grid; grid-template-columns: 1.25fr 0.8fr; gap: 32px; align-items: start;
        }
        .chk-form { display: flex; flex-direction: column; gap: 22px; }
        .chk-card {
          padding: 32px; border-radius: 28px;
          background: #fff; border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 10px 30px rgba(52, 38, 9, 0.05);
        }
        .chk-card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
        .chk-num {
          width: 36px; height: 36px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--ck-yellow); color: var(--ck-navy);
          font-family: var(--ck-display); font-size: 0.78rem; font-weight: 900;
        }
        .chk-card-head h2 {
          font-family: var(--ck-display);
          font-size: 1.2rem; font-weight: 900; letter-spacing: -0.03em;
          text-transform: uppercase; color: var(--ck-navy);
        }

        .chk-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .chk-field { display: flex; flex-direction: column; gap: 7px; }
        .chk-field--full { grid-column: 1 / -1; }
        .chk-field label {
          font-size: 0.64rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .chk-field input, .chk-field select, .chk-field textarea {
          width: 100%; padding: 13px 15px; border-radius: 12px;
          border: 1.5px solid var(--border, #f2df9a);
          background: var(--ck-cream); color: var(--ck-navy);
          font-family: inherit; font-size: 0.9rem; outline: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .chk-field input:focus, .chk-field select:focus, .chk-field textarea:focus {
          border-color: var(--ck-orange); background: #fff;
        }
        .chk-field input.is-err, .chk-field select.is-err { border-color: #ef4444; }
        .chk-field small { font-size: 0.72rem; font-weight: 700; color: #ef4444; }

        .chk-cod-box {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 20px; border-radius: 18px;
          background: var(--ck-cream);
          border: 2px solid var(--ck-orange);
        }
        .chk-cod-radio {
          width: 22px; height: 22px; border-radius: 50%;
          border: 2px solid var(--ck-orange); background: var(--ck-orange);
          display: inline-flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-top: 2px;
        }
        .chk-cod-radio span { width: 8px; height: 8px; border-radius: 50%; background: #fff; }
        .chk-cod-box strong {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: var(--ck-display);
          font-size: 0.95rem; text-transform: uppercase; color: var(--ck-navy); margin-bottom: 4px;
        }
        .chk-cod-box strong svg { color: var(--ck-orange); }
        .chk-cod-box p { font-size: 0.85rem; line-height: 1.55; color: var(--c-slate, #706b68); }

        /* Dark Summary */
        .chk-summary {
          position: sticky; top: 96px;
          padding: 30px; border-radius: 28px;
          background: var(--ck-navy); color: #fff;
          box-shadow: 0 22px 54px rgba(23, 21, 38, 0.2);
        }
        .chk-sum-title {
          font-family: var(--ck-display);
          font-size: 1.25rem; font-weight: 900; letter-spacing: -0.04em;
          text-transform: uppercase; color: var(--ck-yellow); margin-bottom: 20px;
        }
        .chk-sum-items {
          display: flex; flex-direction: column; gap: 14px;
          padding-bottom: 18px; margin-bottom: 18px;
          border-bottom: 1px solid rgba(255, 253, 247, 0.12);
        }
        .chk-sum-item { display: flex; align-items: center; gap: 12px; }
        .chk-sum-thumb {
          position: relative; width: 52px; height: 62px;
          border-radius: 10px; overflow: hidden; background: rgba(255, 255, 255, 0.08); flex-shrink: 0;
        }
        .chk-sum-meta { flex: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .chk-sum-meta strong { font-size: 0.84rem; color: #fff; line-height: 1.25; }
        .chk-sum-meta span { font-size: 0.72rem; color: rgba(255, 253, 247, 0.58); }
        .chk-sum-item b { font-size: 0.88rem; color: var(--ck-yellow); flex-shrink: 0; }

        .chk-sum-empty {
          text-align: center; padding: 18px 0 22px; margin-bottom: 18px;
          border-bottom: 1px solid rgba(255, 253, 247, 0.12);
        }
        .chk-sum-empty p { font-size: 0.86rem; color: rgba(255, 253, 247, 0.6); margin-bottom: 8px; }
        .chk-sum-empty a {
          display: inline-flex; align-items: center; gap: 5px;
          color: var(--ck-yellow); font-size: 0.72rem; font-weight: 800;
          letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none;
        }

        .chk-sum-calc {
          display: flex; flex-direction: column; gap: 10px;
          padding-bottom: 16px; margin-bottom: 16px;
          border-bottom: 1px solid rgba(255, 253, 247, 0.12);
        }
        .chk-sum-row {
          display: flex; justify-content: space-between;
          font-size: 0.86rem; color: rgba(255, 253, 247, 0.72);
        }
        .chk-sum-row b { color: #fff; }
        .chk-sum-row b.is-free { color: #34d399; }

        .chk-sum-total {
          display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 20px;
        }
        .chk-sum-total span {
          font-size: 0.74rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          color: rgba(255, 253, 247, 0.7);
        }
        .chk-sum-total strong {
          font-family: var(--ck-display); font-size: 1.6rem; color: var(--ck-yellow);
        }

        .chk-place {
          width: 100%; padding: 16px; border-radius: 16px; border: none;
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          background: var(--ck-yellow); color: var(--ck-navy);
          font-family: var(--ck-sans);
          font-size: 0.72rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 12px 26px rgba(255, 216, 77, 0.28);
          transition: background 0.25s ease, color 0.25s ease, transform 0.2s ease;
        }
        .chk-place:hover:not(:disabled) { background: var(--ck-orange); color: #fff; transform: translateY(-2px); }
        .chk-place:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; }

        .chk-terms {
          margin-top: 12px; text-align: center;
          font-size: 0.72rem; color: rgba(255, 253, 247, 0.5); line-height: 1.5;
        }
        .chk-terms a { color: rgba(255, 253, 247, 0.78); text-decoration: underline; }

        @media (max-width: 920px) {
          .chk-layout { grid-template-columns: 1fr; }
          .chk-summary { position: static; }
        }
        @media (max-width: 600px) {
          .chk-container { padding: 0 14px; }
          .chk-hero { padding: 36px 0 30px; }
          .chk-card { padding: 22px 18px; border-radius: 22px; }
          .chk-fields { grid-template-columns: 1fr; }
          .chk-summary { padding: 22px 18px; border-radius: 22px; }
        }
      `}</style>
    </main>
  );
}
