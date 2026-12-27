'use client';

import React, { createContext, useCallback, useContext, useEffect, useReducer, useRef } from 'react';

type WishlistState = { ids: number[] };

type WishlistAction =
  | { type: 'LOAD'; payload: number[] }
  | { type: 'TOGGLE'; payload: number }
  | { type: 'CLEAR' };

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case 'LOAD':
      return { ids: action.payload };
    case 'TOGGLE':
      return {
        ids: state.ids.includes(action.payload)
          ? state.ids.filter((id) => id !== action.payload)
          : [action.payload, ...state.ids],
      };
    case 'CLEAR':
      return { ids: [] };
    default:
      return state;
  }
}

type WishlistContextType = {
  ids: number[];
  wishlistCount: number;
  isWishlisted: (productId: number) => boolean;
  toggleWishlist: (productId: number) => void;
  clearWishlist: () => void;
};

const STORAGE_KEY = 'reflect-wishlist';
const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, { ids: [] });
  const loadedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          dispatch({ type: 'LOAD', payload: parsed.filter((n): n is number => typeof n === 'number') });
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      loadedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!loadedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ids));
    } catch {
      // ignore storage errors
    }
  }, [state.ids]);

  const isWishlisted = useCallback((productId: number) => state.ids.includes(productId), [state.ids]);
  const toggleWishlist = useCallback((productId: number) => dispatch({ type: 'TOGGLE', payload: productId }), []);
  const clearWishlist = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  return (
    <WishlistContext.Provider
      value={{ ids: state.ids, wishlistCount: state.ids.length, isWishlisted, toggleWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
