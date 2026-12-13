import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyCode = 'GBP' | 'EUR' | 'USD' | 'PLN';

export type PriceMap = Record<CurrencyCode, number>;

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  shortLabel: string;
  flag: string;
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: 'GBP', symbol: '£', label: 'GBP (£)', shortLabel: '£ GBP', flag: '🇬🇧' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', shortLabel: '€ EUR', flag: '🇪🇺' },
  { code: 'USD', symbol: '$', label: 'USD ($)', shortLabel: '$ USD', flag: '🇺🇸' },
  { code: 'PLN', symbol: 'zł', label: 'PLN (zł)', shortLabel: 'zł PLN', flag: '🇵🇱' },
];

export function formatCurrencyAmount(amount: number, currency: CurrencyCode): string {
  const hasDecimals = amount % 1 !== 0;
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  });

  if (currency === 'PLN') {
    return `${formatted} zł`;
  }
  const symbol = currency === 'EUR' ? '€' : currency === 'USD' ? '$' : '£';
  return `${symbol}${formatted}`;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amount: number) => string;
  pickPrice: (prices: PriceMap) => number;
  formatFromMap: (prices: PriceMap) => string;
  meta: CurrencyMeta;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'GBP',
  setCurrency: () => {},
  formatPrice: (amount: number) => formatCurrencyAmount(amount, 'GBP'),
  pickPrice: (prices: PriceMap) => prices.GBP,
  formatFromMap: (prices: PriceMap) => formatCurrencyAmount(prices.GBP, 'GBP'),
  meta: CURRENCIES[0],
});

const STORAGE_KEY = 'denthouse_currency';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>('GBP');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (saved && ['GBP', 'EUR', 'USD', 'PLN'].includes(saved)) {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Ignore storage write errors
      }
    }
  };

  const meta = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const value: CurrencyContextValue = {
    currency,
    setCurrency,
    formatPrice: (amount: number) => formatCurrencyAmount(amount, currency),
    pickPrice: (prices: PriceMap) => prices[currency],
    formatFromMap: (prices: PriceMap) => formatCurrencyAmount(prices[currency], currency),
    meta,
  };

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export const useCurrency = () => useContext(CurrencyContext);
