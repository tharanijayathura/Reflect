'use client';

import { useEffect, useReducer, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { useWishlist } from '@/lib/wishlist-context';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';

type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredSize: string;
  address: string;
  city: string;
  district: string;
  postalCode: string;
};

type SavedOrder = {
  id: string;
  date: string;
  total: number;
  status: string;
  address: string;
  items: { name: string; size: string; color: string; quantity: number; price: number }[];
};

type TabKey = 'profile' | 'orders' | 'address';

const DEFAULT_PROFILE: ProfileData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  preferredSize: 'M',
  address: '',
  city: '',
  district: '',
  postalCode: '',
};

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const DISTRICTS = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara',
  'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa',
  'Ampara', 'Trincomalee', 'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa',
  'Badulla', 'Moneragala', 'Ratnapura', 'Kegalle',
];

type AccountState = {
  profile: ProfileData;
  orders: SavedOrder[];
};

type AccountAction =
  | { type: 'LOAD'; payload: AccountState }
  | { type: 'UPDATE_FIELD'; field: keyof ProfileData; value: string };

function accountReducer(state: AccountState, action: AccountAction): AccountState {
  switch (action.type) {
    case 'LOAD':
      return action.payload;
    case 'UPDATE_FIELD':
      return { ...state, profile: { ...state.profile, [action.field]: action.value } };
    default:
      return state;
  }
}

export default function AccountPage() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [savedNotice, setSavedNotice] = useState(false);
  const [state, dispatch] = useReducer(accountReducer, {
    profile: DEFAULT_PROFILE,
    orders: [],
  });

  useEffect(() => {
    try {
      const rawProfile = localStorage.getItem('reflect-profile');
      const rawOrders = localStorage.getItem('reflect-orders');
      const parsedProfile = rawProfile ? { ...DEFAULT_PROFILE, ...JSON.parse(rawProfile) } : DEFAULT_PROFILE;
      const parsedOrders = rawOrders && Array.isArray(JSON.parse(rawOrders)) ? JSON.parse(rawOrders) : [];
      dispatch({ type: 'LOAD', payload: { profile: parsedProfile, orders: parsedOrders } });
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem('reflect-profile', JSON.stringify(state.profile));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2400);
    } catch {
      // ignore storage errors
    }
  };

  const { profile, orders } = state;
  const displayName = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Reflect Member';
  const initials =
    ((profile.firstName?.[0] || '') + (profile.lastName?.[0] || '')).toUpperCase() || 'RF';

  return (
    <main className="acc">
      {/* Dark Editorial Profile Hero */}
      <section className="acc-hero">
        <div className="acc-glow" aria-hidden />
        <div className="acc-container acc-hero-inner">
          <div className="acc-identity">
            <div className="acc-avatar">{initials}</div>
            <div>
              <span className="acc-kicker">My Account</span>
              <h1 className="acc-name">{displayName}</h1>
              <p className="acc-meta">
                {profile.email || 'Save your details below for faster Cash on Delivery checkout'}
              </p>
            </div>
          </div>

          <div className="acc-stats">
            <Link href="/cart" className="acc-stat">
              <ShoppingBagOutlinedIcon style={{ fontSize: '1.15rem' }} />
              <div>
                <strong>{cartCount}</strong>
                <span>In Bag</span>
              </div>
            </Link>
            <Link href="/wishlist" className="acc-stat">
              <FavoriteBorderRoundedIcon style={{ fontSize: '1.15rem' }} />
              <div>
                <strong>{wishlistCount}</strong>
                <span>Wishlist</span>
              </div>
            </Link>
            <button type="button" onClick={() => setActiveTab('orders')} className="acc-stat">
              <LocalShippingOutlinedIcon style={{ fontSize: '1.15rem' }} />
              <div>
                <strong>{orders.length}</strong>
                <span>Orders</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="acc-container acc-body">
        <div className="acc-layout">
          {/* Sidebar Tabs */}
          <aside className="acc-nav">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`acc-nav-btn ${activeTab === 'profile' ? 'is-active' : ''}`}
            >
              <PersonOutlineRoundedIcon style={{ fontSize: '1.15rem' }} />
              <span>Profile Details</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('address')}
              className={`acc-nav-btn ${activeTab === 'address' ? 'is-active' : ''}`}
            >
              <LocationOnOutlinedIcon style={{ fontSize: '1.15rem' }} />
              <span>Delivery Address</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`acc-nav-btn ${activeTab === 'orders' ? 'is-active' : ''}`}
            >
              <LocalShippingOutlinedIcon style={{ fontSize: '1.15rem' }} />
              <span>Order History</span>
              {orders.length > 0 && <em>{orders.length}</em>}
            </button>

            <div className="acc-nav-divider" />

            <Link href="/wishlist" className="acc-nav-link">
              <FavoriteBorderRoundedIcon style={{ fontSize: '1.1rem' }} />
              <span>Saved Wishlist</span>
              <ArrowForwardRoundedIcon style={{ fontSize: '0.95rem', marginLeft: 'auto' }} />
            </Link>
            <Link href="/cart" className="acc-nav-link">
              <ShoppingBagOutlinedIcon style={{ fontSize: '1.1rem' }} />
              <span>Shopping Bag</span>
              <ArrowForwardRoundedIcon style={{ fontSize: '0.95rem', marginLeft: 'auto' }} />
            </Link>
          </aside>

          {/* Main Panel */}
          <div className="acc-panel">
            {activeTab === 'profile' && (
              <form onSubmit={handleSave} className="acc-card">
                <div className="acc-card-head">
                  <div>
                    <span className="acc-card-kicker">Personal Info</span>
                    <h2>Profile Details</h2>
                  </div>
                  {savedNotice && (
                    <span className="acc-saved">
                      <CheckRoundedIcon style={{ fontSize: '0.95rem' }} /> Saved
                    </span>
                  )}
                </div>

                <div className="acc-fields">
                  <div className="acc-field">
                    <label>First Name</label>
                    <input
                      value={profile.firstName}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'firstName', value: e.target.value })}
                      placeholder="Kasun"
                    />
                  </div>
                  <div className="acc-field">
                    <label>Last Name</label>
                    <input
                      value={profile.lastName}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'lastName', value: e.target.value })}
                      placeholder="Perera"
                    />
                  </div>
                  <div className="acc-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'email', value: e.target.value })}
                      placeholder="kasun@example.com"
                    />
                  </div>
                  <div className="acc-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'phone', value: e.target.value })}
                      placeholder="077 123 4567"
                    />
                  </div>

                  <div className="acc-field acc-field--full">
                    <label>Preferred T-Shirt Size</label>
                    <div className="acc-sizes">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => dispatch({ type: 'UPDATE_FIELD', field: 'preferredSize', value: s })}
                          className={`acc-size ${profile.preferredSize === s ? 'is-selected' : ''}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="acc-card-foot">
                  <p>Saved on this device to auto-fill your checkout details.</p>
                  <button type="submit" className="acc-save-btn">
                    Save Profile
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'address' && (
              <form onSubmit={handleSave} className="acc-card">
                <div className="acc-card-head">
                  <div>
                    <span className="acc-card-kicker">Islandwide Shipping</span>
                    <h2>Default Delivery Address</h2>
                  </div>
                  {savedNotice && (
                    <span className="acc-saved">
                      <CheckRoundedIcon style={{ fontSize: '0.95rem' }} /> Saved
                    </span>
                  )}
                </div>

                <div className="acc-fields">
                  <div className="acc-field acc-field--full">
                    <label>Street Address</label>
                    <input
                      value={profile.address}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'address', value: e.target.value })}
                      placeholder="No. 45, Temple Road, Colombo 7"
                    />
                  </div>
                  <div className="acc-field">
                    <label>City</label>
                    <input
                      value={profile.city}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'city', value: e.target.value })}
                      placeholder="Colombo"
                    />
                  </div>
                  <div className="acc-field">
                    <label>District</label>
                    <select
                      value={profile.district}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'district', value: e.target.value })}
                    >
                      <option value="">Select District</option>
                      {DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="acc-field">
                    <label>Postal Code</label>
                    <input
                      value={profile.postalCode}
                      onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'postalCode', value: e.target.value })}
                      placeholder="00700"
                    />
                  </div>
                </div>

                <div className="acc-card-foot">
                  <p>This address automatically pre-fills on the Checkout page.</p>
                  <button type="submit" className="acc-save-btn">
                    Save Address
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'orders' && (
              <div className="acc-card">
                <div className="acc-card-head">
                  <div>
                    <span className="acc-card-kicker">Purchases</span>
                    <h2>Order History</h2>
                  </div>
                </div>

                {orders.length > 0 ? (
                  <div className="acc-orders">
                    {orders.map((order) => (
                      <div key={order.id} className="acc-order">
                        <div className="acc-order-top">
                          <div>
                            <strong>{order.id}</strong>
                            <span>{order.date}</span>
                          </div>
                          <span className="acc-order-status">{order.status}</span>
                        </div>

                        <div className="acc-order-items">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="acc-order-item">
                              <span>{item.name} ({item.size}, {item.color}) ×{item.quantity}</span>
                              <b>Rs. {(item.price * item.quantity).toLocaleString()}</b>
                            </div>
                          ))}
                        </div>

                        <div className="acc-order-foot">
                          <span className="acc-order-addr">
                            <PaymentsOutlinedIcon style={{ fontSize: '0.95rem' }} />
                            COD · {order.address}
                          </span>
                          <strong>Rs. {order.total.toLocaleString()}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="acc-orders-empty">
                    <span className="acc-orders-icon">
                      <LocalShippingOutlinedIcon style={{ fontSize: '2rem' }} />
                    </span>
                    <h3>No orders placed yet</h3>
                    <p>Once you place a Cash on Delivery order, it will appear right here with its Order ID and summary.</p>
                    <Link href="/products" className="acc-shop-btn">
                      Start Shopping <ArrowForwardRoundedIcon style={{ fontSize: '1rem' }} />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .acc {
          --a-navy: var(--c-navy, #171526);
          --a-orange: var(--accent, #e45b2a);
          --a-yellow: var(--hero-yellow, #ffd84d);
          --a-cream: var(--warm-cream, #fff8e5);
          --a-display: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          --a-sans: "Helvetica Neue", Arial, sans-serif;
          min-height: 100vh;
          background: var(--a-cream);
          font-family: var(--a-sans);
          padding-bottom: 96px;
        }
        .acc-container { max-width: 1240px; margin: 0 auto; padding: 0 24px; }

        /* Hero */
        .acc-hero {
          position: relative; overflow: hidden;
          background: var(--a-navy); color: #fff;
          padding: 56px 0 48px;
          border-bottom: 4px solid var(--a-yellow);
        }
        .acc-glow {
          position: absolute; top: -150px; right: -100px;
          width: 440px; height: 440px; border-radius: 50%;
          background: radial-gradient(circle, rgba(228, 91, 42, 0.34), transparent 70%);
          pointer-events: none;
        }
        .acc-hero-inner {
          position: relative; z-index: 1;
          display: flex; align-items: center; justify-content: space-between;
          gap: 28px; flex-wrap: wrap;
        }
        .acc-identity { display: flex; align-items: center; gap: 20px; }
        .acc-avatar {
          width: 74px; height: 74px; border-radius: 22px;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, var(--a-yellow), var(--a-orange));
          color: var(--a-navy);
          font-family: var(--a-display); font-size: 1.7rem; font-weight: 900;
          box-shadow: 0 14px 32px rgba(228, 91, 42, 0.35);
          flex-shrink: 0;
        }
        .acc-kicker {
          display: inline-block;
          font-size: 0.6rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--a-yellow); margin-bottom: 6px;
        }
        .acc-name {
          font-family: var(--a-display);
          font-size: clamp(1.6rem, 3.6vw, 2.6rem);
          font-weight: 900; letter-spacing: -0.05em; line-height: 1;
          text-transform: uppercase; color: #fff; margin-bottom: 6px;
        }
        .acc-meta { font-size: 0.88rem; color: rgba(255, 253, 247, 0.68); }

        .acc-stats { display: flex; gap: 10px; flex-wrap: wrap; }
        .acc-stat {
          display: inline-flex; align-items: center; gap: 12px;
          padding: 12px 18px; border-radius: 18px;
          background: rgba(255, 253, 247, 0.06);
          border: 1px solid rgba(255, 253, 247, 0.14);
          color: #fff; text-decoration: none; cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .acc-stat:hover { background: rgba(255, 216, 77, 0.14); border-color: rgba(255, 216, 77, 0.4); }
        .acc-stat svg { color: var(--a-yellow); }
        .acc-stat div { display: flex; flex-direction: column; text-align: left; }
        .acc-stat strong { font-family: var(--a-display); font-size: 1.15rem; line-height: 1; }
        .acc-stat span {
          margin-top: 3px; font-size: 0.56rem; font-weight: 800;
          letter-spacing: 0.16em; text-transform: uppercase; color: rgba(255, 253, 247, 0.65);
        }

        /* Layout */
        .acc-body { padding-top: 40px; }
        .acc-layout { display: grid; grid-template-columns: 270px 1fr; gap: 28px; align-items: start; }

        /* Sidebar */
        .acc-nav {
          display: flex; flex-direction: column; gap: 8px;
          padding: 16px; border-radius: 26px;
          background: #fff; border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 10px 28px rgba(52, 38, 9, 0.05);
        }
        .acc-nav-btn, .acc-nav-link {
          display: flex; align-items: center; gap: 10px;
          width: 100%; padding: 13px 15px; border-radius: 14px;
          border: none; background: transparent;
          color: var(--a-navy); text-decoration: none;
          font-family: var(--a-sans);
          font-size: 0.72rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;
          cursor: pointer; transition: background 0.2s ease, color 0.2s ease;
        }
        .acc-nav-btn:hover, .acc-nav-link:hover { background: var(--a-cream); }
        .acc-nav-btn.is-active { background: var(--a-navy); color: var(--a-yellow); }
        .acc-nav-btn em {
          margin-left: auto; font-style: normal;
          padding: 2px 8px; border-radius: 100px;
          background: var(--a-orange); color: #fff; font-size: 0.64rem;
        }
        .acc-nav-divider { height: 1px; background: var(--border, #f2df9a); margin: 6px 4px; }

        /* Main Card */
        .acc-card {
          padding: 34px; border-radius: 28px;
          background: #fff; border: 1px solid var(--border, #f2df9a);
          box-shadow: 0 12px 32px rgba(52, 38, 9, 0.05);
        }
        .acc-card-head {
          display: flex; align-items: flex-start; justify-content: space-between;
          gap: 16px; margin-bottom: 26px;
        }
        .acc-card-kicker {
          display: block; font-size: 0.6rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase; color: var(--a-orange); margin-bottom: 6px;
        }
        .acc-card-head h2 {
          font-family: var(--a-display);
          font-size: 1.45rem; letter-spacing: -0.04em; text-transform: uppercase; color: var(--a-navy);
        }
        .acc-saved {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 6px 13px; border-radius: 100px;
          background: #dcfce7; color: #15803d;
          font-size: 0.64rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
        }

        .acc-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .acc-field { display: flex; flex-direction: column; gap: 7px; }
        .acc-field--full { grid-column: 1 / -1; }
        .acc-field label {
          font-size: 0.64rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--c-slate, #706b68);
        }
        .acc-field input, .acc-field select {
          width: 100%; padding: 13px 15px; border-radius: 12px;
          border: 1.5px solid var(--border, #f2df9a);
          background: var(--a-cream); color: var(--a-navy);
          font-size: 0.9rem; outline: none; transition: border-color 0.2s ease, background 0.2s ease;
        }
        .acc-field input:focus, .acc-field select:focus { border-color: var(--a-orange); background: #fff; }

        .acc-sizes { display: flex; gap: 8px; flex-wrap: wrap; }
        .acc-size {
          min-width: 48px; height: 42px; padding: 0 12px; border-radius: 12px;
          border: 1.5px solid var(--border, #f2df9a);
          background: var(--a-cream); color: var(--a-navy);
          font-family: var(--a-display); font-size: 0.8rem; cursor: pointer;
        }
        .acc-size.is-selected { background: var(--a-navy); border-color: var(--a-navy); color: var(--a-yellow); }

        .acc-card-foot {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap;
          margin-top: 28px; padding-top: 22px;
          border-top: 1px solid var(--border, #f2df9a);
        }
        .acc-card-foot p { font-size: 0.8rem; color: var(--c-slate, #706b68); }
        .acc-save-btn {
          padding: 13px 26px; border-radius: 100px; border: none;
          background: var(--a-navy); color: #fff;
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          cursor: pointer; transition: background 0.25s ease;
        }
        .acc-save-btn:hover { background: var(--a-orange); }

        /* Orders */
        .acc-orders { display: flex; flex-direction: column; gap: 16px; }
        .acc-order {
          padding: 20px; border-radius: 20px;
          background: var(--a-cream); border: 1px solid var(--border, #f2df9a);
        }
        .acc-order-top {
          display: flex; justify-content: space-between; align-items: center; gap: 12px;
          margin-bottom: 14px;
        }
        .acc-order-top strong {
          display: block; font-family: var(--a-display); font-size: 0.95rem; color: var(--a-navy);
        }
        .acc-order-top span { font-size: 0.75rem; color: var(--c-slate, #706b68); }
        .acc-order-status {
          padding: 5px 12px; border-radius: 100px;
          background: var(--a-navy); color: var(--a-yellow) !important;
          font-size: 0.58rem !important; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
        }
        .acc-order-items {
          display: flex; flex-direction: column; gap: 6px;
          padding: 12px 0; border-top: 1px solid var(--border, #f2df9a);
          border-bottom: 1px solid var(--border, #f2df9a);
          margin-bottom: 12px;
        }
        .acc-order-item {
          display: flex; justify-content: space-between; gap: 10px;
          font-size: 0.85rem; color: var(--a-navy);
        }
        .acc-order-foot {
          display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;
        }
        .acc-order-addr {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 0.78rem; color: var(--c-slate, #706b68);
        }
        .acc-order-addr svg { color: var(--a-orange); }
        .acc-order-foot strong {
          font-family: var(--a-display); font-size: 1.05rem; color: var(--a-orange);
        }

        .acc-orders-empty { text-align: center; padding: 36px 16px; }
        .acc-orders-icon {
          width: 66px; height: 66px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--a-yellow); color: var(--a-navy); margin-bottom: 16px;
        }
        .acc-orders-empty h3 {
          font-family: var(--a-display); font-size: 1.25rem; text-transform: uppercase;
          color: var(--a-navy); margin-bottom: 8px;
        }
        .acc-orders-empty p {
          max-width: 380px; margin: 0 auto 22px;
          font-size: 0.88rem; line-height: 1.6; color: var(--c-slate, #706b68);
        }
        .acc-shop-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 24px; border-radius: 100px;
          background: var(--a-navy); color: #fff;
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none;
        }
        .acc-shop-btn:hover { background: var(--a-orange); }

        @media (max-width: 900px) {
          .acc-layout { grid-template-columns: 1fr; }
          .acc-nav { flex-direction: row; overflow-x: auto; scrollbar-width: none; padding: 10px; }
          .acc-nav::-webkit-scrollbar { display: none; }
          .acc-nav-btn { width: auto; white-space: nowrap; flex-shrink: 0; }
          .acc-nav-divider, .acc-nav-link { display: none; }
        }
        @media (max-width: 600px) {
          .acc-container { padding: 0 14px; }
          .acc-hero { padding: 38px 0 32px; }
          .acc-avatar { width: 58px; height: 58px; border-radius: 16px; font-size: 1.35rem; }
          .acc-card { padding: 22px 18px; border-radius: 22px; }
          .acc-fields { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
